/* GridCalc's Shigley sheets, by book chapter. Row: [kind, name, label, value or formula, unit]. {name} points at another row of the same sheet. */
window.GridCalcSheets={
truss:[
{sheet:4,sections:[
{title:"Columns",ref:"§4–12, §4–13",rows:[
  ["in","E","E","207000","MPa"],
  ["in","A","Area, A","300","mm²"],
  ["in","I","I","24850","mm⁴"],
  ["in","lc","Column length, lc","800","mm"],
  ["in","C","End-condition constant, C","1","—"],
  ["in","Sy","Yield strength, Sy","380","MPa"],
  ["out","rg","Radius of gyration k = √(I/A)","sqrt({I}/{A})","mm"],
  ["out","sr","Slenderness ratio l/k","{lc}/{rg}","—"],
  ["out","sr1","Transition slenderness (l/k)₁ = √(2π²CE/Sy)","sqrt(2*pi()^2*{C}*{E}/{Sy})","—"],
  ["out","Peuler","Euler critical load P<sub>cr</sub> = Cπ<sup>2</sup>EI/l<sup>2</sup>","{C}*pi()^2*{E}*{I}/{lc}^2","N"],
  ["out","Pjohn","Johnson parabolic P<sub>cr</sub>/A = S<sub>y</sub> - (S<sub>y</sub>·(l/k)/(2π))<sup>2</sup>/(C E)","{Sy}-({Sy}*{sr}/(2*pi()))^2/({C}*{E})","MPa"],
  ["out","Pcrit","Governing critical load","if({sr}>{sr1},{Peuler},{Pjohn}*{A})","N"],
  ["out","","Which formula applies","if({sr}>{sr1},\"Euler (long column)\",\"Johnson (intermediate)\")",""],
  ["in","Papp","Applied load, Papp","40000","N"],
  ["out","","Factor of safety n = P<sub>cr</sub> / P","{Pcrit}/{Papp}","—"]
]}
]}
],
c2:[
{sheet:3,sections:[
{title:"Simple stresses",ref:"§3–9, §3–10, §3–11",rows:[
  ["in","F","Axial force, F","12000","N"],
  ["in","A","Area, A","300","mm²"],
  ["out","","Axial stress σ = F/A","{F}/{A}","MPa"],
  ["in","M","Bending moment, M","150000","N·mm"],
  ["in","c","Distance to fibre, c","15","mm"],
  ["in","I","Second moment of area, I","24850","mm⁴"],
  ["out","sBend","Bending stress σ = M c / I","{M}*{c}/{I}","MPa"],
  ["in","T","Torque, T","120000","N·mm"],
  ["in","r","Radius, r","15","mm"],
  ["in","J","Polar second moment, J","49700","mm⁴"],
  ["out","tTor","Torsional shear τ = T r / J","{T}*{r}/{J}","MPa"]
]},
{title:"Section properties — solid and hollow round",ref:"",rows:[
  ["in","d","Outer diameter, d","30","mm"],
  ["in","di","Inner diameter, di (0 for solid)","0","mm"],
  ["out","","Area A = π(d<sup>2</sup> - di<sup>2</sup>)/4","pi()*({d}^2-{di}^2)/4","mm²"],
  ["out","Iround","I = π(d⁴ − di⁴)/64","pi()*({d}^4-{di}^4)/64","mm⁴"],
  ["out","","J = π(d⁴ − di⁴)/32","pi()*({d}^4-{di}^4)/32","mm⁴"],
  ["out","","Section modulus Z = 2I/d","2*{Iround}/{d}","mm³"]
]},
{title:"Transverse shear",ref:"§3–11",rows:[
  ["in","V","Shear force, V","5000","N"],
  ["out","","Max τ, rectangle = 3V/(2A)","3*{V}/(2*{A})","MPa"],
  ["out","","Max τ, solid round = 4V/(3A)","4*{V}/(3*{A})","MPa"],
  ["out","","Max τ, hollow thin round = 2V/A","2*{V}/{A}","MPa"]
]},
{title:"Plane stress transformation",ref:"§3–6",rows:[
  ["in","sx","σx","80","MPa"],
  ["in","sy","σy","-30","MPa"],
  ["in","txy","τxy","40","MPa"],
  ["out","s1","σ1 (max principal)","({sx}+{sy})/2+sqrt((({sx}-{sy})/2)^2+{txy}^2)","MPa"],
  ["out","s2","σ2 (min in-plane principal)","({sx}+{sy})/2-sqrt((({sx}-{sy})/2)^2+{txy}^2)","MPa"],
  ["out","","τmax (in plane)","sqrt((({sx}-{sy})/2)^2+{txy}^2)","MPa"],
  ["out","","Principal angle φp","0.5*atan2(2*{txy},{sx}-{sy})","rad"],
  ["out","","Principal angle φp","0.5*atan2(2*{txy},{sx}-{sy})*180/pi()","deg"],
  ["out","s3","σ3 for plane stress","0","MPa"],
  ["out","","Absolute τmax = (σ1−σ3)/2","(max({s1},{s2},{s3})-min({s1},{s2},{s3}))/2","MPa"],
  ["out","","von Mises σ' = √(σ<sub>x</sub><sup>2</sup>-σ<sub>x</sub>σ<sub>y</sub>+σ<sub>y</sub><sup>2</sup>+3τ<sub>xy</sub><sup>2</sup>)","sqrt({sx}^2-{sx}*{sy}+{sy}^2+3*{txy}^2)","MPa"]
]},
{title:"Cylindrical pressure vessels",ref:"§3–14",rows:[
  ["in","pi_","Internal pressure, pi","10","MPa"],
  ["in","ri","Inner radius, ri","50","mm"],
  ["in","ro","Outer radius, ro","60","mm"],
  ["out","","Thin wall: tangential σ<sub>t</sub> = pd/(2t)","{pi_}*({ri}+{ro})/(2*({ro}-{ri}))","MPa"],
  ["out","","Thin wall: longitudinal σ<sub>l</sub> = pd/(4t)","{pi_}*({ri}+{ro})/(4*({ro}-{ri}))","MPa"],
  ["out","","Thick wall: σt at bore = p<sub>i</sub>(ro<sup>2</sup>+ri<sup>2</sup>)/(ro<sup>2</sup>-ri<sup>2</sup>)","{pi_}*({ro}^2+{ri}^2)/({ro}^2-{ri}^2)","MPa"],
  ["out","","Thick wall: σr at bore = -p<sub>i</sub>","-{pi_}","MPa"]
]},
{title:"Hertz contact",ref:"§3–19",rows:[
  ["in","Fc","Contact force, Fc","300","N"],
  ["in","d1","Sphere 1 diameter, d1","20","mm"],
  ["in","d2","Sphere 2 diameter, d2 (0 = flat)","0","mm"],
  ["in","E1","E1","207000","MPa"],
  ["in","E2","E2","207000","MPa"],
  ["in","nu1","ν1","0.292","—"],
  ["in","nu2","ν2","0.292","—"],
  ["out","aH","Contact radius a (spheres)","(3*{Fc}/8*((1-{nu1}^2)/{E1}+(1-{nu2}^2)/{E2})/(if({d1}=0,0,1/{d1})+if({d2}=0,0,1/{d2})))^(1/3)","mm"],
  ["out","pmax","Max contact pressure p<sub>max</sub> = 3F/(2πa<sup>2</sup>)","3*{Fc}/(2*pi()*{aH}^2)","MPa"],
  ["out","","Max shear below surface ≈ 0.3·pmax","0.3*{pmax}","MPa"]
]}
]}
],
dyn:[
{sheet:16,sections:[
{title:"Flywheels",ref:"§16–12",rows:[
  ["in","wm","Mean angular speed, ωm","200","rad/s"],
  ["in","Cs","Coefficient of speed fluctuation, Cs","0.05","—"],
  ["in","dE","Energy fluctuation, E2−E1","1500","J"],
  ["out","Ireq","Required inertia I = E/(C<sub>s</sub>·ω<sub>m</sub><sup>2</sup>)","{dE}/({Cs}*{wm}^2)","kg·m²"],
  ["out","","Rim mass for radius r m = I/r<sup>2</sup>","{Ireq}/0.25^2","kg"],
  ["out","","ω1 (fastest)","{wm}*(1+{Cs}/2)","rad/s"],
  ["out","","ω2 (slowest)","{wm}*(1-{Cs}/2)","rad/s"]
]}
]}
],
c3:[
{sheet:2,sections:[
{title:"Engineering vs true stress and strain",ref:"§2–1, §2–2",rows:[
  ["in","P","Load, P","25000","N"],
  ["in","A0","Original area, A0","80","mm²"],
  ["in","Ai","Instantaneous area, A","62","mm²"],
  ["in","l0","Original length, l0","50","mm"],
  ["in","delta","Elongation, δ","0.4","mm"],
  ["out","sEng","Engineering stress σ = P/A0","{P}/{A0}","MPa"],
  ["out","eEng","Engineering strain ε = δ/l0","{delta}/{l0}","—"],
  ["out","","True stress σ<sub>t</sub> = P/A","{P}/{Ai}","MPa"],
  ["out","","True strain ε<sub>t</sub> = ln(A0/A)","ln({A0}/{Ai})","—"]
]},
{title:"Elastic constants",ref:"§2–2",rows:[
  ["in","E","Young's modulus, E","207000","MPa"],
  ["in","nu","Poisson's ratio, ν","0.292","—"],
  ["out","G","Shear modulus G = E / [2(1+ν)]","{E}/(2*(1+{nu}))","MPa"],
  ["out","","Bulk modulus K = E / [3(1-2ν)]","{E}/(3*(1-2*{nu}))","MPa"],
  ["out","","Axial strain from stress ε = σ/E","{sEng}/{E}","—"]
]},
{title:"Hardness correlations",ref:"§2–7",rows:[
  ["in","HB","Brinell hardness, HB","200","—"],
  ["out","","Steel Sut ≈ 3.41·HB","3.41*{HB}","MPa"],
  ["out","","Steel Sut ≈ 0.495·HB","0.495*{HB}","kpsi"],
  ["out","","Cast iron Sut ≈ 1.58·HB − 86","1.58*{HB}-86","MPa"]
]},
{title:"Material selection indices",ref:"§2–19",rows:[
  ["in","rho","Density, ρ","7850","kg/m³"],
  ["in","Smat","Strength, S","420","MPa"],
  ["out","","Specific strength S/ρ","{Smat}/{rho}","MPa·m³/kg"],
  ["out","","Specific stiffness E/ρ","{E}/{rho}","MPa·m³/kg"],
  ["out","","Light stiff beam E^(1/2)/ρ","{E}^0.5/{rho}",""],
  ["out","","Light strong beam S^(2/3)/ρ","{Smat}^(2/3)/{rho}",""]
]}
]}
],
c4:[
{sheet:4,sections:[
{title:"Beam deflections",ref:"Table A–9",rows:[
  ["in","F","Load, F","1000","N"],
  ["out","","Cantilever, end load: y<sub>max</sub> = F l<sup>3</sup> /(3 E I)","{F}*{l}^3/(3*{E}*{I})","mm"],
  ["out","","Cantilever, end load: k = 3 E I / l<sup>3</sup>","3*{E}*{I}/{l}^3","N/mm"],
  ["out","","Simply supported, centre load: y<sub>max</sub> = F l<sup>3</sup> /(48 E I)","{F}*{l}^3/(48*{E}*{I})","mm"],
  ["out","","Simply supported, centre load: k = 48 E I / l<sup>3</sup>","48*{E}*{I}/{l}^3","N/mm"],
  ["in","w","Distributed load, w","5","N/mm"],
  ["out","","Simply supported, uniform: y<sub>max</sub> = 5 w l<sup>4</sup> /(384 E I)","5*{w}*{l}^4/(384*{E}*{I})","mm"],
  ["out","","Fixed–fixed, uniform: y<sub>max</sub> = w l<sup>4</sup> /(384 E I)","{w}*{l}^4/(384*{E}*{I})","mm"]
]},
{title:"Spring rates",ref:"§4–2",rows:[
  ["in","l","Length, l","500","mm"],
  ["in","A","Area, A","300","mm²"],
  ["in","E","E","207000","MPa"],
  ["in","G","G","79300","MPa"],
  ["in","J","J","49700","mm⁴"],
  ["in","I","I","24850","mm⁴"],
  ["out","","Axial k = A E / l","{A}*{E}/{l}","N/mm"],
  ["out","","Torsional k = G J / l","{G}*{J}/{l}","N·mm/rad"]
]}
]}
],
c5:[
{sheet:1,sections:[
{title:"Design factor and factor of safety",ref:"§1–10",rows:[
  ["in","S","Loss-of-function strength, S","420","MPa"],
  ["in","sigma","Induced stress, σ","150","MPa"],
  ["out","n","Design factor n = S / σ","{S}/{sigma}",""]
]}
]},
{sheet:5,sections:[
{title:"Stress state",ref:"",rows:[
  ["in","sx","σx","70","MPa"],
  ["in","sy","σy","-20","MPa"],
  ["in","txy","τxy","35","MPa"],
  ["out","s1","σ1","({sx}+{sy})/2+sqrt((({sx}-{sy})/2)^2+{txy}^2)","MPa"],
  ["out","s2","σ2 (in-plane)","({sx}+{sy})/2-sqrt((({sx}-{sy})/2)^2+{txy}^2)","MPa"],
  ["out","s3","σ3","0","MPa"],
  ["out","sA","σA (largest principal)","max({s1},{s2},{s3})","MPa"],
  ["out","sC","σC (smallest principal)","min({s1},{s2},{s3})","MPa"]
]},
{title:"Material",ref:"",rows:[
  ["in","Sy","Yield strength, Sy","300","MPa"],
  ["in","Sut","Ultimate tensile, Sut","420","MPa"],
  ["in","Suc","Ultimate compressive, Suc (positive)","420","MPa"]
]},
{title:"Ductile materials",ref:"",rows:[
  ["out","vm","von Mises stress σ' = √(σ<sub>x</sub><sup>2</sup>-σ<sub>x</sub>σ<sub>y</sub>+σ<sub>y</sub><sup>2</sup>+3τ<sub>xy</sub><sup>2</sup>)","sqrt({sx}^2-{sx}*{sy}+{sy}^2+3*{txy}^2)","MPa"],
  ["out","","DE factor of safety n = S<sub>y</sub>/σ'","{Sy}/{vm}","—"],
  ["out","","MSS factor of safety n = S<sub>y</sub>/(σ<sub>A</sub>-σ<sub>C</sub>)","{Sy}/({sA}-{sC})","—"],
  ["out","","Shear yield strength S<sub>sy</sub> = 0.577·S<sub>y</sub> (DE)","0.577*{Sy}","MPa"],
  ["out","","Shear yield strength S<sub>sy</sub> = 0.5·S<sub>y</sub> (MSS)","0.5*{Sy}","MPa"],
  ["out","","Ductile Coulomb–Mohr n = 1/(σ<sub>A</sub>/S<sub>yt</sub> - σ<sub>C</sub>/S<sub>yc</sub>)","1/({sA}/{Sy}-{sC}/{Suc})","—"]
]},
{title:"Brittle materials",ref:"",rows:[
  ["out","","Maximum-normal-stress n = S<sub>ut</sub>/σ<sub>A</sub> (σ<sub>A</sub> &gt; 0)","if({sA}>0,{Sut}/{sA},{Suc}/abs({sC}))","—"],
  ["out","","Brittle Coulomb–Mohr n","if({sA}>=0,if({sC}>=0,{Sut}/{sA},1/({sA}/{Sut}-{sC}/{Suc})),{Suc}/abs({sC}))","—"],
  ["out","","Modified Mohr n","if({sA}>=0,if({sC}>=0,{Sut}/{sA},if(abs({sC}/{sA})<=1,{Sut}/{sA},1/(({Suc}-{Sut})*{sA}/({Suc}*{Sut})-{sC}/{Suc}))),{Suc}/abs({sC}))","—"]
]},
{title:"Linear-elastic fracture mechanics",ref:"§5–12",rows:[
  ["in","sLE","Nominal stress, σ","100","MPa"],
  ["in","aC","Crack length, a","3","mm"],
  ["in","beta","Geometry factor, β","1.12","—"],
  ["in","KIc","Fracture toughness, KIc","50","MPa·√m"],
  ["out","KI","Stress intensity K<sub>I</sub> = βσ√(πa)","{beta}*{sLE}*sqrt(pi()*{aC}/1000)","MPa·√m"],
  ["out","","Factor of safety n = K<sub>Ic</sub> / K<sub>I</sub>","{KIc}/{KI}","—"],
  ["out","","Critical crack length a<sub>c</sub> = (K<sub>Ic</sub>/(βσ))<sup>2</sup>/π","({KIc}/({beta}*{sLE}))^2/pi()*1000","mm"]
]},
{title:"Stress concentration",ref:"§3–13",rows:[
  ["in","Kt","Theoretical factor, Kt","2.1","—"],
  ["in","s0","Nominal stress, σ0","80","MPa"],
  ["out","","Peak stress σ<sub>max</sub> = K<sub>t</sub> σ<sub>0</sub>","{Kt}*{s0}","MPa"]
]}
]}
],
c6:[
{sheet:6,sections:[
{title:"Fluctuating stress",ref:"§6–12, §6–14",rows:[
  ["in","smax","Max stress, σmax","180","MPa"],
  ["in","smin","Min stress, σmin","-40","MPa"],
  ["out","sm","Midrange σ<sub>m</sub> = (σ<sub>max</sub>+σ<sub>min</sub>)/2","({smax}+{smin})/2","MPa"],
  ["out","sa","Alternating σ<sub>a</sub> = |σ<sub>max</sub>-σ<sub>min</sub>|/2","abs({smax}-{smin})/2","MPa"],
  ["out","","Stress ratio R = σ<sub>min</sub>/σ<sub>max</sub>","{smin}/{smax}","—"],
  ["out","","Amplitude ratio A = σ<sub>a</sub>/σ<sub>m</sub>","{sa}/{sm}","—"]
]},
{title:"Failure criteria — factor of safety",ref:"Table 6–7",rows:[
  ["out","","Modified Goodman nf","1/({sa}/{Se}+{sm}/{Sut})","—"],
  ["out","","Gerber nf","0.5*({Sut}/{sm})^2*({sa}/{Se})*(-1+sqrt(1+(2*{sm}*{Se}/({Sut}*{sa}))^2))","—"],
  ["out","","ASME-elliptic nf","sqrt(1/(({sa}/{Se})^2+({sm}/{Sy})^2))","—"],
  ["out","","Soderberg nf","1/({sa}/{Se}+{sm}/{Sy})","—"],
  ["out","","First-cycle yield ny = S<sub>y</sub>/(σ<sub>a</sub>+σ<sub>m</sub>)","{Sy}/({sa}+{sm})","—"]
]},
{title:"Endurance limit of the test specimen",ref:"§6–8",rows:[
  ["in","Sut","Ultimate tensile strength, Sut","690","MPa"],
  ["in","Sy","Yield strength, Sy","580","MPa"],
  ["out","Sep","S'e = 0.5·Sut, capped at 700 MPa","min(0.5*{Sut},700)","MPa"]
]},
{title:"Marin factors",ref:"§6–9",rows:[
  ["in","ka_a","Surface: a","4.51","—"],
  ["in","ka_b","Surface: b","-0.265","—"],
  ["out","ka","ka = a·Sut^b","{ka_a}*{Sut}^{ka_b}","—"],
  ["in","dfat","Diameter (or equivalent de), d","32","mm"],
  ["out","kb","kb (bending/torsion, mm)","if({dfat}<=51,({dfat}/7.62)^-0.107,1.51*{dfat}^-0.157)","—"],
  ["out","","de, non-rotating round = 0.370·d","0.370*{dfat}","mm"],
  ["in","hR","Rectangle h","6","mm"],
  ["in","bR","Rectangle b","40","mm"],
  ["out","","de, rectangle = 0.808·√(h·b)","0.808*sqrt({hR}*{bR})","mm"],
  ["in","kc","kc (1 bending, 0.85 axial, 0.59 torsion)","1","—"],
  ["in","TC","Operating temperature","20","°C"],
  ["out","kd","kd (fourth-order fit, Eq. 6–27)","0.975+0.432e-3*({TC}*9/5+32)-0.115e-5*({TC}*9/5+32)^2+0.104e-8*({TC}*9/5+32)^3-0.595e-12*({TC}*9/5+32)^4","—"],
  ["in","Rel","Reliability, R","0.99","—"],
  ["out","ke","ke = 1 − 0.08·za","1-0.08*normsinv({Rel})","—"],
  ["in","kf","kf (miscellaneous effects)","1","—"],
  ["out","Se","Se = ka·kb·kc·kd·ke·kf·S'e","{ka}*{kb}*{kc}*{kd}*{ke}*{kf}*{Sep}","MPa"]
]},
{title:"Finite life: the S–N line",ref:"§6–10",rows:[
  ["in","f","Fatigue strength fraction, f","0.9","—"],
  ["out","aSN","a = (f·Sut)² / Se","({f}*{Sut})^2/{Se}","MPa"],
  ["out","bSN","b = −(1/3)·log10(f·Sut/Se)","-(1/3)*log10({f}*{Sut}/{Se})","—"],
  ["in","sarev","Reversed stress, σa (for life)","260","MPa"],
  ["out","","Life N = (σ<sub>a</sub>/a)<sup>1/b</sup>","({sarev}/{aSN})^(1/{bSN})","cycles"],
  ["in","Ntarget","Target life, N","100000","cycles"],
  ["out","Sf","Strength at that life S<sub>f</sub> = a·N<sup>b</sup>","{aSN}*{Ntarget}^{bSN}","MPa"]
]},
{title:"Notch sensitivity",ref:"§6–11",rows:[
  ["in","Kt","Theoretical Kt","1.85","—"],
  ["in","q","Notch sensitivity, q","0.85","—"],
  ["out","Kf","Kf = 1 + q(Kt − 1)","1+{q}*({Kt}-1)","—"]
]},
{title:"Combined loading — von Mises components",ref:"§6–14",rows:[
  ["in","sxa","Alternating bending σxa","94","MPa"],
  ["in","txya","Alternating torsion τxya","26","MPa"],
  ["in","sxm","Midrange bending σxm","0","MPa"],
  ["in","txym","Midrange torsion τxym","0","MPa"],
  ["out","","σ'a = √(σxa² + 3τxya²)","sqrt({sxa}^2+3*{txya}^2)","MPa"],
  ["out","","σ'm = √(σxm² + 3τxym²)","sqrt({sxm}^2+3*{txym}^2)","MPa"]
]},
{title:"Cumulative damage — Miner's rule",ref:"§6–15",rows:[
  ["in","n1","n1 cycles at σ1","20000","cycles"],
  ["in","N1","N1 life at σ1","100000","cycles"],
  ["in","n2","n2 cycles at σ2","50000","cycles"],
  ["in","N2","N2 life at σ2","500000","cycles"],
  ["in","n3","n3 cycles at σ3","0","cycles"],
  ["in","N3","N3 life at σ3","1000000","cycles"],
  ["out","D","Damage Σ n/N","{n1}/{N1}+{n2}/{N2}+{n3}/{N3}","—"],
  ["out","","Remaining life fraction","1-{D}","—"],
  ["out","","Verdict","if({D}>=1,\"Failed by Miner's rule\",\"Survives\")",""]
]}
]}
],
c7:[
{sheet:7,sections:[
{title:"Loads and material",ref:"",rows:[
  ["in","Ma","Alternating moment, Ma","150000","N·mm"],
  ["in","Mm","Midrange moment, Mm","0","N·mm"],
  ["in","Ta","Alternating torque, Ta","0","N·mm"],
  ["in","Tm","Midrange torque, Tm","120000","N·mm"],
  ["in","Se","Endurance limit, Se","165","MPa"],
  ["in","Sut","Ultimate strength, Sut","690","MPa"],
  ["in","Sy","Yield strength, Sy","580","MPa"],
  ["in","Kf","Kf (bending)","2.07","—"],
  ["in","Kfs","Kfs (torsion)","1.61","—"],
  ["in","nT","Target factor of safety, n","2","—"]
]},
{title:"Diameter from the DE-Goodman criterion",ref:"§7–4",rows:[
  ["out","Ag","A = √[4(Kf·Ma)² + 3(Kfs·Ta)²]","sqrt(4*({Kf}*{Ma})^2+3*({Kfs}*{Ta})^2)",""],
  ["out","Bg","B = √[4(Kf·Mm)² + 3(Kfs·Tm)²]","sqrt(4*({Kf}*{Mm})^2+3*({Kfs}*{Tm})^2)",""],
  ["out","dDE","d = {16n/π · (A/Se + B/Sut)}^(1/3)","(16*{nT}/pi()*({Ag}/{Se}+{Bg}/{Sut}))^(1/3)","mm"]
]},
{title:"Factor of safety for a chosen diameter",ref:"",rows:[
  ["in","d","Chosen diameter, d","35","mm"],
  ["out","sa","σ'a = (16/πd³)·A","16/(pi()*{d}^3)*{Ag}","MPa"],
  ["out","sm","σ'm = (16/πd³)·B","16/(pi()*{d}^3)*{Bg}","MPa"],
  ["out","","DE-Goodman nf","1/({sa}/{Se}+{sm}/{Sut})","—"],
  ["out","","DE-Gerber nf","0.5*({Sut}/{sm})^2*({sa}/{Se})*(-1+sqrt(1+(2*{sm}*{Se}/({Sut}*{sa}))^2))","—"],
  ["out","","DE-ASME elliptic nf","sqrt(1/(({sa}/{Se})^2+({sm}/{Sy})^2))","—"],
  ["out","","First-cycle yield ny = S<sub>y</sub>/(σ'a+σ'm)","{Sy}/({sa}+{sm})","—"]
]},
{title:"Keys",ref:"§7–7",rows:[
  ["in","Tk","Transmitted torque, Tk","120000","N·mm"],
  ["in","wk","Key width, w","10","mm"],
  ["in","hk","Key height, h","8","mm"],
  ["in","Lk","Key length, L","40","mm"],
  ["out","Fk","Surface force F = 2T/d","2*{Tk}/{d}","N"],
  ["out","tauk","Shear stress τ = F/(w·L)","{Fk}/({wk}*{Lk})","MPa"],
  ["out","sigk","Bearing stress σ = 2F/(h·L)","2*{Fk}/({hk}*{Lk})","MPa"],
  ["out","","n, shear (DE)","0.577*{Sy}/{tauk}","—"],
  ["out","","n, bearing","{Sy}/{sigk}","—"]
]}
]}
],
c8:[
{sheet:8,sections:[
{title:"Preload and static strength",ref:"§8–6 … §8–9",rows:[
  ["in","Sp","Proof strength, Sp","600","MPa"],
  ["in","preF","Reused connection? 0.75, else 0.90","0.75","—"],
  ["out","Fp","Proof load F<sub>p</sub> = At·S<sub>p</sub>","{At}*{Sp}","N"],
  ["out","Fi","Preload Fi","{preF}*{Fp}","N"],
  ["in","Kt","Torque coefficient, K","0.2","—"],
  ["out","","Tightening torque T = K·F<sub>i</sub>·d","{Kt}*{Fi}*{d}","N·mm"],
  ["in","Pext","External load per bolt, P","9000","N"],
  ["out","Fb","Bolt load F<sub>b</sub> = C·P + F<sub>i</sub>","{Cj}*{Pext}+{Fi}","N"],
  ["out","Fm","Member load F<sub>m</sub> = (1-C)·P - F<sub>i</sub>","(1-{Cj})*{Pext}-{Fi}","N"],
  ["out","","Yielding factor np = S<sub>p</sub>·At/(C·P+F<sub>i</sub>)","{Sp}*{At}/({Cj}*{Pext}+{Fi})","—"],
  ["out","","Load factor nL = (S<sub>p</sub>·At - F<sub>i</sub>)/(C·P)","({Sp}*{At}-{Fi})/({Cj}*{Pext})","—"],
  ["out","","Separation factor n0 = F<sub>i</sub>/[P(1-C)]","{Fi}/({Pext}*(1-{Cj}))","—"]
]},
{title:"Joint stiffness",ref:"§8–4, §8–5",rows:[
  ["in","d","Bolt nominal diameter, d","12","mm"],
  ["in","At","Tensile stress area, At","84.3","mm²"],
  ["in","grip","Grip length, l","30","mm"],
  ["in","Eb","Bolt E","207000","MPa"],
  ["in","Em","Member E","207000","MPa"],
  ["out","kb","Bolt stiffness kb ≈ At·E/l","{At}*{Eb}/{grip}","N/mm"],
  ["out","km","Member stiffness km (Wileman)","0.5774*pi()*{Em}*{d}/(2*ln(5*(0.5774*{grip}+0.5*{d})/(0.5774*{grip}+2.5*{d})))","N/mm"],
  ["out","Cj","Joint constant C = k<sub>b</sub>/(k<sub>b</sub>+k<sub>m</sub>)","{kb}/({kb}+{km})","—"]
]},
{title:"Fatigue of a tension joint",ref:"§8–11",rows:[
  ["in","Pmax","Pmax","9000","N"],
  ["in","Pmin","Pmin","0","N"],
  ["in","Seb","Se (bolt)","129","MPa"],
  ["in","Sutb","Sut (bolt)","830","MPa"],
  ["out","sab","σa = C(Pmax−Pmin)/(2At)","{Cj}*({Pmax}-{Pmin})/(2*{At})","MPa"],
  ["out","smb","σm = C(Pmax+Pmin)/(2At) + Fi/At","{Cj}*({Pmax}+{Pmin})/(2*{At})+{Fi}/{At}","MPa"],
  ["out","sib","σi = Fi/At","{Fi}/{At}","MPa"],
  ["out","","Goodman nf = S<sub>e</sub>(S<sub>ut</sub>-σ<sub>i</sub>)/(S<sub>ut</sub>·σ<sub>a</sub> + S<sub>e</sub>(σ<sub>m</sub>-σ<sub>i</sub>))","{Seb}*({Sutb}-{sib})/({Sutb}*{sab}+{Seb}*({smb}-{sib}))","—"]
]},
{title:"Bolts in shear",ref:"§8–12",rows:[
  ["in","Vb","Shear force, Vb","8000","N"],
  ["in","nb","Number of bolts","4","—"],
  ["in","As","Bolt shear area (shank or At)","113","mm²"],
  ["in","tp","Plate thickness, t","10","mm"],
  ["out","","Bolt shear τ = V/(n·A)","{Vb}/({nb}*{As})","MPa"],
  ["out","","Bearing σ<sub>b</sub> = V/(n·d·t)","{Vb}/({nb}*{d}*{tp})","MPa"]
]},
{title:"Power screws",ref:"§8–2",rows:[
  ["in","dm","Mean thread diameter, dm","30","mm"],
  ["in","Lps","Lead, L","6","mm"],
  ["in","Fps","Load, Fps","6000","N"],
  ["in","fps","Thread friction, f","0.08","—"],
  ["in","fc","Collar friction, fc","0.08","—"],
  ["in","dc","Mean collar diameter, dc","40","mm"],
  ["in","alpha","Thread half-angle, α (0 square, 14.5 Acme)","0","deg"],
  ["out","ca","cos α","cos({alpha}*pi()/180)","—"],
  ["out","TR","Raising torque TR","{Fps}*{dm}/2*(({Lps}+pi()*{fps}*{dm}/{ca})/(pi()*{dm}-{fps}*{Lps}/{ca}))+{Fps}*{fc}*{dc}/2","N·mm"],
  ["out","","Lowering torque TL","{Fps}*{dm}/2*((pi()*{fps}*{dm}/{ca}-{Lps})/(pi()*{dm}+{fps}*{Lps}/{ca}))+{Fps}*{fc}*{dc}/2","N·mm"],
  ["out","","Self-locking when π·f·dm &gt; L","if(pi()*{fps}*{dm}>{Lps},\"Self-locking\",\"Overhauls\")",""],
  ["out","","Efficiency e = F·L/(2π·T<sub>R</sub>)","{Fps}*{Lps}/(2*pi()*{TR})","—"]
]}
]}
],
c9:[
{sheet:9,sections:[
{title:"Fillet weld basics",ref:"§9–2",rows:[
  ["in","h","Weld leg, h","8","mm"],
  ["in","l","Weld length, l","100","mm"],
  ["in","F","Load, F","40000","N"],
  ["out","t","Throat t = 0.707·h","0.707*{h}","mm"],
  ["out","A","Throat area A = 0.707·h·l","0.707*{h}*{l}","mm²"],
  ["out","tprime","Direct shear τ = F/A","{F}/{A}","MPa"]
]},
{title:"Allowable stress",ref:"§9–5, §9–6",rows:[
  ["in","Exx","Electrode strength, Exx","480","MPa"],
  ["out","tall","Allowable shear τ<sub>all</sub> = 0.30·Exx","0.30*{Exx}","MPa"],
  ["out","","Factor of safety","{tall}/{tres}","—"],
  ["out","","Minimum leg for the load h = F/(0.707·l·τ<sub>all</sub>)","{F}/(0.707*{l}*{tall})","mm"]
]},
{title:"Torsion on a weld group",ref:"§9–3",rows:[
  ["in","rarm","Moment arm to centroid, r","120","mm"],
  ["in","rmax","Distance centroid→farthest point, rmax","70","mm"],
  ["in","Ju","Unit polar second moment, Ju","180000","mm³"],
  ["out","Tw","Torque T = F·r","{F}*{rarm}","N·mm"],
  ["out","Jw","J = 0.707·h·Ju","0.707*{h}*{Ju}","mm⁴"],
  ["out","tdblprime","Secondary shear τ'' = T·rmax/J","{Tw}*{rmax}/{Jw}","MPa"],
  ["out","tres","Resultant (perpendicular components)","sqrt({tprime}^2+{tdblprime}^2)","MPa"]
]},
{title:"Bending on a weld group",ref:"§9–4",rows:[
  ["in","Mw","Bending moment, Mw","3000000","N·mm"],
  ["in","Iu","Unit second moment, Iu","83333","mm³"],
  ["in","cw","Distance to extreme fibre, cw","50","mm"],
  ["out","Iw","I = 0.707·h·Iu","0.707*{h}*{Iu}","mm⁴"],
  ["out","sw","Nominal normal stress σ = M·c/I","{Mw}*{cw}/{Iw}","MPa"],
  ["out","","Combine with shear τ<sub>max</sub> = √((σ/2)<sup>2</sup> + τ<sup>2</sup>)","sqrt(({sw}/2)^2+{tprime}^2)","MPa"]
]}
]}
],
c10:[
{sheet:10,sections:[
{title:"Helical compression spring geometry",ref:"§10–1 … §10–4",rows:[
  ["in","d","Wire diameter, d","3","mm"],
  ["in","D","Mean coil diameter, D","24","mm"],
  ["in","Nt","Total coils, Nt","12","—"],
  ["in","endLoss","End type: squared&amp;ground = 2, plain = 0","2","—"],
  ["in","G","Shear modulus, G","79300","MPa"],
  ["out","C","Spring index C = D/d","{D}/{d}","—"],
  ["out","Na","Active coils N<sub>a</sub> = N<sub>t</sub> - ends","{Nt}-{endLoss}","—"],
  ["out","","Outer diameter OD = D + d","{D}+{d}","mm"],
  ["out","Ls","Solid length Ls = d·N<sub>t</sub> (squared &amp; ground)","{d}*{Nt}","mm"]
]},
{title:"Stress and rate",ref:"",rows:[
  ["in","F","Force, F","150","N"],
  ["out","KB","Bergsträsser factor K<sub>B</sub> = (4C+2)/(4C-3)","(4*{C}+2)/(4*{C}-3)","—"],
  ["out","","Wahl factor KW = (4C-1)/(4C-4) + 0.615/C","(4*{C}-1)/(4*{C}-4)+0.615/{C}","—"],
  ["out","tau","Shear stress τ = K<sub>B</sub>·8FD/(πd<sup>3</sup>)","{KB}*8*{F}*{D}/(pi()*{d}^3)","MPa"],
  ["out","k","Spring rate k = d<sup>4</sup>G/(8D<sup>3</sup>N<sub>a</sub>)","{d}^4*{G}/(8*{D}^3*{Na})","N/mm"],
  ["out","y","Deflection y = F/k","{F}/{k}","mm"]
]},
{title:"Material strength",ref:"§10–6",rows:[
  ["in","Am","A (Sut = A/d^m)","1783","MPa·mmᵐ"],
  ["in","mm","m","0.190","—"],
  ["out","Sut","Ultimate S<sub>ut</sub> = A/d<sup>m</sup>","{Am}/{d}^{mm}","MPa"],
  ["in","ssyF","Ssy fraction of Sut (0.45 typical)","0.45","—"],
  ["out","Ssy","Torsional yield Ssy","{ssyF}*{Sut}","MPa"],
  ["out","","Static factor of safety ns = S<sub>sy</sub>/τ","{Ssy}/{tau}","—"]
]},
{title:"Stability and frequency",ref:"§10–5, §10–8",rows:[
  ["in","L0","Free length, L0","60","mm"],
  ["in","alphaEnd","End condition, α (0.5 both ends fixed/flat)","0.5","—"],
  ["out","L0cr","Critical free length for buckling L0,cr = 2.63·D/α","2.63*{D}/{alphaEnd}","mm"],
  ["out","","Buckling check","if({L0}<{L0cr},\"Stable\",\"Will buckle — guide or shorten it\")",""],
  ["in","rho","Density, ρ","7.85e-6","kg/mm³"]
]},
{title:"Fatigue of springs",ref:"§10–9",rows:[
  ["in","Fmax","Fmax","150","N"],
  ["in","Fmin","Fmin","40","N"],
  ["out","Fa","Fa = (Fmax−Fmin)/2","({Fmax}-{Fmin})/2","N"],
  ["out","Fm","Fm = (Fmax+Fmin)/2","({Fmax}+{Fmin})/2","N"],
  ["out","taua","τa = KB·8FaD/(πd³)","{KB}*8*{Fa}*{D}/(pi()*{d}^3)","MPa"],
  ["out","taum","τm = KB·8FmD/(πd³)","{KB}*8*{Fm}*{D}/(pi()*{d}^3)","MPa"],
  ["in","Ssa","Ssa (Zimmerli, unpeened)","241","MPa"],
  ["in","Ssm","Ssm (Zimmerli)","379","MPa"],
  ["out","Ssu","Ssu ≈ 0.67·Sut","0.67*{Sut}","MPa"],
  ["out","Sse","Se from Gerber (Eq. 10–29)","{Ssa}/(1-({Ssm}/{Ssu})^2)","MPa"],
  ["out","","Goodman fatigue factor nf","1/({taua}/{Sse}+{taum}/{Ssu})","—"]
]}
]}
],
vib:[
{sheet:19,sections:[
{title:"Vibration — natural frequency",ref:"§19–10",rows:[
  ["in","I","Second moment, I","24850","mm⁴"],
  ["in","E","E","207000","MPa"],
  ["in","L","Length, L","800","mm"],
  ["in","k","Stiffness, k","50000","N/m"],
  ["in","mass","Mass, mass","12","kg"],
  ["out","wn","ωn = √(k/m)","sqrt({k}/{mass})","rad/s"],
  ["out","","fn = ωn/2π","{wn}/(2*pi())","Hz"],
  ["in","rho","Beam density, ρ","7850","kg/m³"],
  ["in","A","Beam area, A","300","mm²"],
  ["out","mlen","Mass per unit length m'","{rho}*{A}/1e6","kg/m"],
  ["out","wb","Simply supported beam, 1st mode ω = (π/L)<sup>2</sup>√(EI/m')","(pi()/({L}/1000))^2*sqrt({E}*1e6*{I}/1e12/{mlen})","rad/s"],
  ["out","","First bending frequency","{wb}/(2*pi())","Hz"],
  ["out","","Cantilever, 1st mode ω = 3.516·√(EI/(m'L<sup>4</sup>))","3.516*sqrt({E}*1e6*{I}/1e12/({mlen}*({L}/1000)^4))","rad/s"]
]}
]}
],
c11:[
{sheet:11,sections:[
{title:"Load–life at rated reliability",ref:"§11–3",rows:[
  ["in","a","Bearing type: 3 = ball, 3.333 = roller","3","—"],
  ["in","C10","Catalogue rating, C10","26000","N"],
  ["in","L10","Rating life, L10","1e6","rev"],
  ["in","FD","Design radial load, FD","3000","N"],
  ["out","Lrev","Life at that load L = L10(C<sub>10</sub>/FD)<sup>a</sup>","{L10}*({C10}/{FD})^{a}","rev"],
  ["in","n","Speed","1200","rev/min"],
  ["out","","Life in hours","{Lrev}/({n}*60)","h"]
]},
{title:"Life, load and reliability — Weibull",ref:"§11–4, §11–5",rows:[
  ["in","LD","Desired life, LD","5e7","rev"],
  ["in","RD","Desired reliability, RD","0.98","—"],
  ["in","x0","Weibull x0","0.02","—"],
  ["in","theta","Weibull θ","4.459","—"],
  ["in","bw","Weibull b","1.483","—"],
  ["in","af","Application factor, af","1","—"],
  ["out","xD","Dimensionless life xD = LD/L10","{LD}/{L10}","—"],
  ["out","C10req","Required rating C<sub>10</sub> = af·FD·{xD/[x0+(θ-x0)(ln(1/R))<sup>1/b</sup>]}<sup>1/a</sup>","{af}*{FD}*({xD}/({x0}+({theta}-{x0})*(ln(1/{RD}))^(1/{bw})))^(1/{a})","N"],
  ["out","","Is the catalogue bearing adequate?","if({C10}>={C10req},\"Yes\",\"No — choose a larger bearing\")",""],
  ["out","","Reliability of the chosen bearing at LD","exp(-(({xD}*({FD}/{C10})^{a}-{x0})/({theta}-{x0}))^{bw})","—"]
]},
{title:"Combined radial and thrust load",ref:"§11–6",rows:[
  ["in","Fr","Radial load, Fr","3000","N"],
  ["in","Fa","Thrust load, Fa","1000","N"],
  ["in","V","Rotation factor, V (1 inner, 1.2 outer)","1","—"],
  ["in","X2","X2","0.56","—"],
  ["in","Y2","Y2","1.63","—"],
  ["in","e","Ratio e","0.34","—"],
  ["out","ratio","Fa/(V·Fr)","{Fa}/({V}*{Fr})","—"],
  ["out","Fe","Equivalent load Fe","if({ratio}<={e},{V}*{Fr},{X2}*{V}*{Fr}+{Y2}*{Fa})","N"],
  ["out","","Life on the equivalent load","{L10}*({C10}/{Fe})^{a}","rev"]
]},
{title:"Variable loading",ref:"§11–7",rows:[
  ["in","F1","F1","3000","N"],
  ["in","t1","Fraction of time at F1","0.4","—"],
  ["in","F2","F2","1500","N"],
  ["in","t2","Fraction of time at F2","0.6","—"],
  ["out","","Equivalent steady load Feq = [Σti·F<sub>i</sub><sup>a</sup>]<sup>1/a</sup>","({t1}*{F1}^{a}+{t2}*{F2}^{a})^(1/{a})","N"]
]}
]},
{sheet:12,sections:[
{title:"Geometry and load",ref:"",rows:[
  ["in","r","Journal radius, r","25","mm"],
  ["in","c","Radial clearance, c","0.025","mm"],
  ["in","l","Bearing length, l","50","mm"],
  ["in","W","Radial load, W","2200","N"],
  ["in","N","Speed, N","30","rev/s"],
  ["in","mu","Viscosity, μ","0.05","Pa·s"],
  ["out","P","Unit load P = W/(2·r·l)","{W}/(2*{r}*{l})","MPa"],
  ["out","rc","Clearance ratio r/c","{r}/{c}","—"],
  ["out","","l/d ratio","{l}/(2*{r})","—"]
]},
{title:"Petroff and Sommerfeld",ref:"§12–3, §12–7",rows:[
  ["out","fPet","Petroff friction f = 2π<sup>2</sup>(μN/P)(r/c)","2*pi()^2*({mu}*{N}/({P}*1e6))*{rc}","—"],
  ["out","S","Sommerfeld number S = (r/c)<sup>2</sup>·μN/P","{rc}^2*{mu}*{N}/({P}*1e6)","—"],
  ["out","","Petroff torque T = 4π<sup>2</sup>μN l r<sup>3</sup>/c","4*pi()^2*{mu}*{N}*({l}/1000)*({r}/1000)^3/({c}/1000)","N·m"],
  ["out","","Friction power loss H = 2π·N·T","2*pi()*{N}*4*pi()^2*{mu}*{N}*({l}/1000)*({r}/1000)^3/({c}/1000)","W"]
]},
{title:"Trumpler design limits",ref:"§12–7",rows:[
  ["in","h0","Minimum film thickness from chart, h0","0.008","mm"],
  ["out","","h0 ≥ 0.005 mm + 0.00004·d?","if({h0}>=0.005+0.00004*2*{r},\"Meets Trumpler\",\"Film too thin\")",""],
  ["out","","Eccentricity ratio ε = 1 - h0/c","1-{h0}/{c}","—"]
]}
]}
],
c12:[
{sheet:13,sections:[
{title:"Spur gear geometry",ref:"§13–2, §13–5",rows:[
  ["in","m","Module, m","4","mm"],
  ["in","Np","Pinion teeth, Np","18","—"],
  ["in","Ng","Gear teeth, Ng","54","—"],
  ["in","phi","Pressure angle, φ","20","deg"],
  ["out","dp","Pinion pitch diameter d<sub>p</sub> = m·N<sub>p</sub>","{m}*{Np}","mm"],
  ["out","dg","Gear pitch diameter dg = m·N<sub>g</sub>","{m}*{Ng}","mm"],
  ["out","","Centre distance C = (d<sub>p</sub>+dg)/2","({dp}+{dg})/2","mm"],
  ["out","mG","Gear ratio m<sub>G</sub> = N<sub>g</sub>/N<sub>p</sub>","{Ng}/{Np}","—"],
  ["out","","Circular pitch p = π·m","pi()*{m}","mm"],
  ["out","","Diametral pitch P = 1/m","1/{m}","1/mm"],
  ["out","adden","Addendum a = 1·m","{m}","mm"],
  ["out","","Dedendum b = 1.25·m","1.25*{m}","mm"],
  ["out","","Base circle db = d·cos φ","{dp}*cos({phi}*pi()/180)","mm"]
]},
{title:"Spur gear forces",ref:"§13–14",rows:[
  ["in","H","Transmitted power, H","10","kW"],
  ["in","np","Pinion speed, np","1200","rev/min"],
  ["out","V","Pitch-line velocity V = π·d<sub>p</sub>·np/60000","pi()*{dp}*{np}/60000","m/s"],
  ["out","Wt","Tangential load W<sub>t</sub> = 1000·H/V","1000*{H}/{V}","N"],
  ["out","","Radial load W<sub>r</sub> = W<sub>t</sub>·tan φ","{Wt}*tan({phi}*pi()/180)","N"],
  ["out","","Total load W = W<sub>t</sub>/cos φ","{Wt}/cos({phi}*pi()/180)","N"],
  ["out","","Pinion torque T = 9550·H/np","9550*{H}/{np}","N·m"]
]},
{title:"Contact ratio and interference",ref:"§13–6, §13–7",rows:[
  ["out","rap","Pinion outside radius rap","{dp}/2+{adden}","mm"],
  ["out","rag","Gear outside radius rag","{dg}/2+{adden}","mm"],
  ["out","","Contact ratio mc","(sqrt({rap}^2-({dp}/2*cos({phi}*pi()/180))^2)+sqrt({rag}^2-({dg}/2*cos({phi}*pi()/180))^2)-({dp}+{dg})/2*sin({phi}*pi()/180))/(pi()*{m}*cos({phi}*pi()/180))","—"]
]},
{title:"Helical gears",ref:"§13–10, §13–16",rows:[
  ["in","psi","Helix angle, ψ","30","deg"],
  ["in","phin","Normal pressure angle, φn","20","deg"],
  ["out","phit","Transverse pressure angle φ<sub>t</sub> = atan(tan φ<sub>n</sub> / cos ψ)","atan(tan({phin}*pi()/180)/cos({psi}*pi()/180))*180/pi()","deg"],
  ["out","","Transverse module mt = mn/cos ψ","{m}/cos({psi}*pi()/180)","mm"],
  ["out","","Axial (thrust) load W<sub>a</sub> = W<sub>t</sub>·tan ψ","{Wt}*tan({psi}*pi()/180)","N"],
  ["out","","Radial load W<sub>r</sub> = W<sub>t</sub>·tan φ<sub>t</sub>","{Wt}*tan({phit}*pi()/180)","N"]
]},
{title:"Worm gearing",ref:"§13–11, §13–17",rows:[
  ["in","Nw","Worm threads, Nw","2","—"],
  ["in","Ngw","Worm-gear teeth, Ngw","60","—"],
  ["in","dw","Worm pitch diameter, dw","50","mm"],
  ["in","px","Axial pitch, px","12.566","mm"],
  ["in","fw","Coefficient of friction, fw","0.03","—"],
  ["out","Lw","Lead L = px·N<sub>w</sub>","{px}*{Nw}","mm"],
  ["out","lambda","Lead angle λ = atan(L/(π·dw))","atan({Lw}/(pi()*{dw}))*180/pi()","deg"],
  ["out","","Ratio m<sub>G</sub> = N<sub>g</sub>/N<sub>w</sub>","{Ngw}/{Nw}","—"],
  ["out","","Efficiency e = (cos φ<sub>n</sub> - f·tan λ)/(cos φ<sub>n</sub> + f·cot λ)","(cos({phin}*pi()/180)-{fw}*tan({lambda}*pi()/180))/(cos({phin}*pi()/180)+{fw}/tan({lambda}*pi()/180))","—"]
]}
]},
{sheet:14,sections:[
{title:"Load and geometry",ref:"",rows:[
  ["in","Wt","Tangential load, Wt","1500","N"],
  ["in","m","Module, m","4","mm"],
  ["in","F","Face width, F","40","mm"]
]},
{title:"Lewis bending equation",ref:"§14–1",rows:[
  ["in","Y","Lewis form factor, Y","0.309","—"],
  ["out","","Lewis stress σ = W<sub>t</sub>/(F·m·Y)","{Wt}/({F}*{m}*{Y})","MPa"]
]}
]}
],
c13:[
{sheet:17,sections:[
{title:"Flat and round belts",ref:"§17–2",rows:[
  ["in","dsm","Small pulley diameter, dsm","150","mm"],
  ["in","dlg","Large pulley diameter, dlg","400","mm"],
  ["in","Cd","Centre distance, Cd","1200","mm"],
  ["in","fb","Coefficient of friction, fb","0.8","—"],
  ["in","nsm","Speed of small pulley, nsm","1200","rev/min"],
  ["out","phiw","Wrap angle on small pulley φ = π- 2·asin((D-d)/(2C))","pi()-2*asin(({dlg}-{dsm})/(2*{Cd}))","rad"],
  ["out","","Belt length L ≈ 2C + π(D+d)/2 + (D−d)²/(4C)","2*{Cd}+pi()*({dlg}+{dsm})/2+({dlg}-{dsm})^2/(4*{Cd})","mm"],
  ["out","Vb","Belt speed V = π·d·n/60000","pi()*{dsm}*{nsm}/60000","m/s"],
  ["in","Fc","Centrifugal tension, Fc","20","N"],
  ["in","F1","Tight-side tension, F1","900","N"],
  ["out","F2","Slack side from the capstan equation F2 = F<sub>c</sub> + (F1-F<sub>c</sub>)/e<sup>fφ</sup>","{Fc}+({F1}-{Fc})/exp({fb}*{phiw})","N"],
  ["out","","Transmitted power H = (F1-F2)·V","({F1}-{F2})*{Vb}","W"],
  ["out","","Torque on small pulley T = (F1-F2)·d/2","({F1}-{F2})*{dsm}/2000","N·m"],
  ["out","","Initial tension F<sub>i</sub> = (F1+F2)/2 - F<sub>c</sub>","({F1}+{F2})/2-{Fc}","N"]
]},
{title:"V belts",ref:"§17–3",rows:[
  ["in","Htab","Tabulated power per belt, Htab","3.5","kW"],
  ["in","K1","Angle correction, K1","0.95","—"],
  ["in","K2","Length correction, K2","1.0","—"],
  ["in","Ksv","Service factor, Ks","1.2","—"],
  ["in","Hd","Design power, Hd","12","kW"],
  ["out","Ha","Allowable power per belt Ha = K1·K2·Htab","{K1}*{K2}*{Htab}","kW"],
  ["out","","Belts required Nb = K<sub>s</sub>·Hd/Ha","roundup({Ksv}*{Hd}/{Ha},0)","belts"]
]},
{title:"Roller chain",ref:"§17–5",rows:[
  ["in","p","Chain pitch, p","12.7","mm"],
  ["in","N1","Driving sprocket teeth, N1","17","—"],
  ["in","N2","Driven sprocket teeth, N2","51","—"],
  ["in","n1","Sprocket speed, n1","700","rev/min"],
  ["out","D1","Pitch diameter D = p/sin(π/N)","{p}/sin(pi()/{N1})","mm"],
  ["out","","Chain velocity V = p·N1·n1/60000","{p}*{N1}*{n1}/60000","m/s"],
  ["out","","Ratio","{N2}/{N1}","—"],
  ["out","","Chordal speed variation ΔV/V = (1/cos(π/N) - 1)","1/cos(pi()/{N1})-1","—"],
  ["in","K2c","Number of strands correction, K2c","1","—"],
  ["in","Htab2","Tabulated power, Htab2","4","kW"],
  ["out","","Allowable power Ha = K1·K2·Htab","{K2c}*{Htab2}","kW"]
]},
{title:"Wire rope",ref:"§17–6",rows:[
  ["in","dr","Rope diameter, dr","12","mm"],
  ["in","Dr","Sheave diameter, Dr","500","mm"],
  ["in","Er","Rope modulus, Er","83000","MPa"],
  ["in","dw","Wire diameter, dw","0.8","mm"],
  ["in","Am","Metal area, Am","48","mm²"],
  ["out","sb","Bending stress σ<sub>b</sub> = Er·dw/Dr","{Er}*{dw}/{Dr}","MPa"],
  ["out","","Equivalent bending load F<sub>b</sub> = σ<sub>b</sub>·Am","{sb}*{Am}","N"],
  ["out","","D/d ratio","{Dr}/{dr}","—"]
]}
]},
{sheet:16,sections:[
{title:"Disc clutch — uniform wear and uniform pressure",ref:"§16–5",rows:[
  ["in","D","Outer diameter, D","250","mm"],
  ["in","dI","Inner diameter, dI","150","mm"],
  ["in","f","Coefficient of friction, f","0.3","—"],
  ["in","Fa","Axial force, Fa","5000","N"],
  ["in","Nsurf","Number of friction surfaces, N","2","—"],
  ["out","Tw","Uniform wear T = f·F·N·(D+d)/4","{f}*{Fa}*{Nsurf}*({D}+{dI})/4/1000","N·m"],
  ["out","","Uniform pressure T = f·F·N·(D<sup>3</sup>-d<sup>3</sup>)/(3(D<sup>2</sup>-d<sup>2</sup>))","{f}*{Fa}*{Nsurf}*({D}^3-{dI}^3)/(3*({D}^2-{dI}^2))/1000","N·m"],
  ["out","","Max pressure (uniform wear) pa = 2F/(π·d·(D-d))","2*{Fa}/(pi()*{dI}*({D}-{dI}))","MPa"],
  ["out","","Optimum inner diameter d = D/√3","{D}/sqrt(3)","mm"]
]},
{title:"Cone clutch",ref:"§16–7",rows:[
  ["in","alphaC","Cone half-angle, α","12","deg"],
  ["out","","T = f·F·(D+d)/(4·sin α)","{f}*{Fa}*({D}+{dI})/(4*sin({alphaC}*pi()/180))/1000","N·m"]
]},
{title:"Band brake",ref:"§16–4",rows:[
  ["in","theta","Wrap angle, θ","270","deg"],
  ["in","rb","Drum radius, rb","150","mm"],
  ["in","P2","Slack-side tension, P2","500","N"],
  ["out","P1","Tight-side tension P1 = P2·e<sup>fθ</sup>","{P2}*exp({f}*{theta}*pi()/180)","N"],
  ["out","","Braking torque T = (P1 - P2)·r","({P1}-{P2})*{rb}/1000","N·m"]
]},
{title:"Energy and temperature rise",ref:"§16–8, §16–9",rows:[
  ["in","Ie","Rotating inertia, Ie","0.5","kg·m²"],
  ["in","w1","Initial speed, ω1","150","rad/s"],
  ["in","w2","Final speed, ω2","0","rad/s"],
  ["out","Eabs","Energy absorbed E = ½·I·(ω<sub>1</sub><sup>2</sup> - ω<sub>2</sub><sup>2</sup>)","0.5*{Ie}*({w1}^2-{w2}^2)","J"],
  ["in","mb","Mass of the brake, mb","8","kg"],
  ["in","cp","Specific heat, cp","500","J/(kg·K)"],
  ["out","","Temperature rise ΔT = E/(m·cp)","{Eabs}/({mb}*{cp})","K"]
]}
]}
],
power:[
{sheet:18,sections:[
{title:"Power and torque",ref:"§18–2",rows:[
  ["in","H","Input power, H","15","kW"],
  ["in","nin","Input speed, nin","1750","rev/min"],
  ["in","nout","Output speed, nout","85","rev/min"],
  ["in","eta","Overall efficiency, η","0.95","—"],
  ["out","mG","Overall reduction m<sub>G</sub> = nin/nout","{nin}/{nout}","—"],
  ["out","","Input torque T = 9550·H/n","9550*{H}/{nin}","N·m"],
  ["out","","Output torque T = 9550·H·η/n","9550*{H}*{eta}/{nout}","N·m"],
  ["out","","Two-stage: reduction per stage √mG","sqrt({mG})","—"]
]}
]},
{sheet:13,sections:[
{title:"Gear trains",ref:"§13–13",rows:[
  ["in","drv","Product of driving teeth","18","—"],
  ["in","dvn","Product of driven teeth","54","—"],
  ["out","","Train value e = driving/driven","{drv}/{dvn}","—"],
  ["in","nF","Planetary: first gear speed, nF","0","rev/min"],
  ["in","nL","Planetary: last gear speed, nL","100","rev/min"],
  ["in","ep","Planetary: train value, ep","-0.333","—"],
  ["out","","Arm speed nA = (nL - e·nF)/(1 - e)","({nL}-{ep}*{nF})/(1-{ep})","rev/min"]
]}
]}
],
c14:[
{sheet:1,sections:[
{title:"Reliability",ref:"§1–12",rows:[
  ["in","pf","Probability of failure, pf","0.001","—"],
  ["out","R","Reliability R = 1 - p<sub>f</sub>","1-{pf}",""],
  ["out","z","Standard normal variate z","normsinv({R})",""],
  ["in","muS","Mean strength, μS","500","MPa"],
  ["in","sdS","Strength std. dev., σS","40","MPa"],
  ["in","muL","Mean stress, μσ","300","MPa"],
  ["in","sdL","Stress std. dev., σσ","30","MPa"],
  ["out","zc","Coupling equation z = -(μ<sub>S</sub> - μ<sub>σ</sub>)/√(σ<sub>S</sub><sup>2</sup> + σ<sub>σ</sub><sup>2</sup>)","-({muS}-{muL})/sqrt({sdS}^2+{sdL}^2)",""],
  ["out","Rc","Reliability from the coupling equation","1-normsdist({zc})",""]
]}
]},
{sheet:19,sections:[
{title:"Mesh sanity checks",ref:"§19–4, §19–11",rows:[
  ["in","c1","Coarse-mesh result","182","MPa"],
  ["in","c2","Fine-mesh result","196","MPa"],
  ["out","","Change between meshes","abs({c2}-{c1})/{c1}*100","%"]
]}
]}
],
heat:[
{sheet:19,sections:[
{title:"Thermal stress",ref:"§19–8",rows:[
  ["in","alpha","Coefficient of expansion, α","12e-6","1/K"],
  ["in","dT","Temperature change, ΔT","80","K"],
  ["in","E","E","207000","MPa"],
  ["in","nu","Poisson's ratio, ν","0.292","—"],
  ["out","eps","Free expansion strain ε = α·ΔT","{alpha}*{dT}","—"],
  ["out","","Fully restrained, 1D σ = -E·α·ΔT","-{E}*{eps}","MPa"],
  ["out","","Fully restrained, 2D σ = -E·α·ΔT/(1-ν)","-{E}*{eps}/(1-{nu})","MPa"],
  ["out","","Fully restrained, 3D σ = -E·α·ΔT/(1-2ν)","-{E}*{eps}/(1-2*{nu})","MPa"]
]}
]}
],
dfm:[
{sheet:20,sections:[
{title:"Tolerance stacks",ref:"§20–7",rows:[
  ["in","Nd","Number of dimensions in the stack","5","—"],
  ["in","t","Bilateral tolerance on each, ±t","0.05","mm"],
  ["out","","Worst case = N·t","{Nd}*{t}","mm"],
  ["out","","Statistical (RSS) = t·√N","{t}*sqrt({Nd})","mm"],
  ["out","","Ratio worst case / RSS","sqrt({Nd})","—"]
]},
{title:"Material condition modifiers",ref:"§20–6",rows:[
  ["in","isHole","Feature type: 1 = hole, 0 = shaft","1","—"],
  ["in","hi","Upper limit of size","12.10","mm"],
  ["in","lo","Lower limit of size","12.00","mm"],
  ["in","geoTol","Geometric tolerance at MMC","0.05","mm"],
  ["in","actual","Actual measured size","12.06","mm"],
  ["out","MMC","MMC (most material)","if({isHole}=1,{lo},{hi})","mm"],
  ["out","","LMC (least material)","if({isHole}=1,{hi},{lo})","mm"],
  ["out","bonus","Bonus tolerance = |actual - MMC|","abs({actual}-{MMC})","mm"],
  ["out","","Total positional tolerance available","{geoTol}+{bonus}","mm"],
  ["out","","Virtual condition","if({isHole}=1,{MMC}-{geoTol},{MMC}+{geoTol})","mm"]
]},
{title:"Position tolerance from a measured deviation",ref:"",rows:[
  ["in","dx","Deviation in x","0.02","mm"],
  ["in","dy","Deviation in y","0.015","mm"],
  ["out","posErr","Diametral position error = 2·√(dx<sup>2</sup>+dy<sup>2</sup>)","2*sqrt({dx}^2+{dy}^2)","mm"],
  ["out","","Within tolerance?","if({posErr}<={geoTol}+{bonus},\"Accept\",\"Reject\")",""]
]}
]}
]
};
