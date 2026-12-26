/* Puts GridCalc's own sheets into the book's chapters.
   <div data-gc="c7"></div>        the sheets listed for c7 in sheets.js
   <div data-gc-pad="..."></div>   a box to type any GridCalc formula; examples separated by |
   engine.js and sheets.js load only when a reader gets near one of them. */
{
const css=document.createElement('style');
css.textContent=`
.gcs{border:2px solid var(--ink);margin:1.4rem 0;font-size:14px}
.gcs>.gh{background:var(--ink);color:var(--bg);padding:.5rem .8rem;font-weight:700}
.gcs details{border-top:1px solid var(--line)}
.gcs summary{padding:.7rem .8rem;min-height:44px;cursor:pointer;font-weight:700}
.gcs summary small{font-weight:400;color:var(--soft)}
.gcs summary:focus-visible,.gcs input:focus-visible,.gcs button:focus-visible{outline:3px solid var(--dist);outline-offset:-3px}
.gcs .gr{display:grid;grid-template-columns:minmax(0,1fr) 8.5rem 4.6rem;gap:.6rem;align-items:center;padding:.3rem .8rem;border-top:1px solid var(--line);min-height:44px}
.gcs .gr>*{min-width:0;overflow-wrap:anywhere}
.gcs input{font:16px "Roboto Mono",monospace;width:100%;min-height:40px;padding:0 .5rem;border:1.5px solid #999;border-radius:0;background:#fff8d6;color:#141414;text-align:right}
.gcs input[aria-invalid=true]{border-color:#e5484d}
.gcs output{font-weight:700;text-align:right}
.gcs .gu{font-size:12px;color:var(--soft)}
.gcs .gn{padding:.6rem .8rem;font-size:12px;color:var(--soft);border-top:1px solid var(--line);margin:0}
.gcs .gp{padding:.8rem;display:grid;gap:.6rem}
.gcs .gp input{text-align:left}
.gcs .gp output{text-align:left;font-size:18px;min-height:1.5em;overflow-wrap:anywhere}
.gcs .gp button{font:13px "Roboto Mono",monospace;min-height:44px;padding:.3rem .6rem;border:1.5px solid #999;background:transparent;color:inherit;cursor:pointer;margin:0 .4rem .4rem 0}
@media(max-width:480px){.gcs .gr{grid-template-columns:minmax(0,1fr) 6.6rem 3.4rem;gap:.4rem;padding-inline:.6rem}}`;
document.head.append(css);

const base=new URL('.',document.currentScript.src).href;
const add=f=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=base+f;s.onload=ok;s.onerror=()=>no(Error(f));document.head.append(s)});
let ready;
const load=()=>ready=ready||Promise.all([add('engine.js'),add('sheets.js')]);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
// Four significant figures: more would claim accuracy the inputs don't have.
const show=v=>{const G=window.GridCalcEngine;if(v===null||v===undefined)return '';if(typeof v==='number'&&Number.isFinite(v)){const n=Number(v.toPrecision(4));return n&&(Math.abs(n)>=1e7||Math.abs(n)<1e-4)?n.toExponential():G.formatValue(n)}return G.formatValue(v)};
let uid=0;

const sheetUI=(host,groups)=>{
  const G=window.GridCalcEngine;
  host.append(el('div','gh','GridCalc'));
  let first=true;
  for(const g of groups){
    const sheet=G.makeSheet('S'),at={},outs=[],rows=g.sections.flatMap(s=>s.rows);
    rows.forEach((r,i)=>{if(r[1])at[r[1]]='B'+(i+1)});
    const put=(i,raw)=>{sheet.cells[G.cellKey(i,1)]={raw}};
    const calc=()=>{const v=G.recalc([sheet]);for(const [i,o] of outs)o.textContent=show(G.readValue(v,'S',i,1));return v};
    let i=0;
    for(const s of g.sections){
      const d=el('details');d.open=first;first=false;
      const h=el('summary','',s.title+' ');if(s.ref)h.append(el('small','','Shigley '+s.ref));d.append(h);
      for(const [kind,,label,value,unit] of s.rows){
        const n=i++,row=el('div','gr'),l=el('label'),id='gc'+(++uid);
        l.innerHTML=label;l.htmlFor=id; // labels come from sheets.js, already escaped
        let f;
        if(kind==='in'){
          put(n,value);f=el('input');f.value=value;f.autocomplete='off';f.spellcheck=false;f.setAttribute('autocapitalize','off');
          f.addEventListener('input',()=>{
            const t=f.value.trim();
            put(n,t===''||Number.isFinite(Number(t))?t:'='+t.replace(/^=/,''));
            const got=G.readValue(calc(),'S',n,1);
            f.setAttribute('aria-invalid',String(typeof got!=='number'));
          });
        }else{put(n,'='+value.replace(/\{(\w+)\}/g,(m,k)=>at[k]));f=el('output');outs.push([n,f])}
        f.id=id;row.append(l,f,el('span','gu',unit==='—'?'':unit));d.append(row);
      }
      host.append(d);
    }
    calc();
  }
  host.append(el('p','gn','Yellow boxes are yours to change, and they take formulas like 2*pi()*40. Everything else recalculates.'));
};

const padUI=(host,examples)=>{
  const G=window.GridCalcEngine,sheet=G.makeSheet('S'),id='gc'+(++uid);
  host.append(el('div','gh','GridCalc'));
  const p=el('div','gp'),l=el('label','','Type a formula'),f=el('input'),o=el('output'),b=el('div');
  l.htmlFor=f.id=id;f.autocomplete='off';f.spellcheck=false;f.setAttribute('autocapitalize','off');o.setAttribute('for',id);
  const run=()=>{const t=f.value.trim().replace(/^=/,'');if(!t){o.textContent='';return}sheet.cells[G.cellKey(0,0)]={raw:'='+t};o.textContent='= '+show(G.readValue(G.recalc([sheet]),'S',0,0))};
  f.addEventListener('input',run);
  for(const x of examples){const c=el('button','',x);c.type='button';c.onclick=()=>{f.value=x;run()};b.append(c)}
  f.value=examples[0];p.append(l,f,o,b);host.append(p);run();
};

const start=host=>load().then(()=>{
  host.classList.add('gcs');host.textContent='';
  if(host.dataset.gcPad)padUI(host,host.dataset.gcPad.split('|'));
  else sheetUI(host,window.GridCalcSheets[host.dataset.gc]);
}).catch(e=>{host.textContent='The calculator could not load. The link below opens GridCalc itself.';console.error(e)});

const hosts=document.querySelectorAll('[data-gc],[data-gc-pad]');
if('IntersectionObserver' in window){
  const near=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){near.unobserve(e.target);start(e.target)}},{rootMargin:'900px'});
  hosts.forEach(h=>near.observe(h));
}else hosts.forEach(start);
}
