/* TRIANGL: deterministic secondary-school geometry and diagnostic alternatives. */
(function(root){
'use strict';
const kinds=[
 ['Průsečík dvou příček','Úhly ve složeném obrazci'],['Obvod podle středu úhlopříček','Shodnost a Pythagorova věta'],['Odříznutý díl','Podobnost a obsah'],
 ['Úhel mezi příčkou a stranou','Pythagorova věta a goniometrie'],['Obvod podle průmětů','Obě Euklidovy věty a obvod'],
 ['Obsah menšího dílu','Euklidovy věty a obsah'],['Příčka v tupoúhlém trojúhelníku','Tupoúhlý trojúhelník'],
 ['Obvod lichoběžníkového rámu','Podobnost, obvod a goniometrie'],['Tři malé trojúhelníky','Úhly ve složeném obrazci'],
 ['Rozdělená základna','Pythagorova věta a goniometrie'],['Plocha pravoúhlého dílu','Pythagorova a Euklidovy věty'],
 ['Úhel mezi příčkou a odvěsnou','Euklidovy věty a goniometrie']
];
const fmt=(x,d=3)=>Number(x.toFixed(d)).toString().replace('.',',');
const fixed=(x,d)=>x.toFixed(d).replace('.',',');
const rad=x=>x*Math.PI/180,deg=x=>x*180/Math.PI,sq=x=>x*x;
const step=(label,formula)=>({label,formula});
const miss=(value,explanation)=>({value,explanation});
function rng(seed){let z=seed>>>0;return ()=>{z=(z+0x6d2b79f5)>>>0;let t=z;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
function shuffle(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function selection(seed){
 const r=rng(Number(seed)^0x586abb31);
 const core=[1,2,3,8,r()<.5?5:6,11];
 const second=[4,12];
 return [...core,...second,...shuffle([5,6,7,8,9,10].filter(x=>!core.includes(x)),r)];
}
const triangles=[[5,12,13],[8,15,17],[7,24,25],[9,12,15],[12,16,20]];
const near=[[6,8,10],[9,12,15],[12,16,20],[10,24,26],[15,20,25]];
const tag=(name,x,y)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#162435" font-size="13" font-family="Arial">'+name+'</text>';
const seg=(a,b,dash=false)=>'<path d="M'+a.join(' ')+'L'+b.join(' ')+'" fill="none" stroke="'+(dash?'#65816f':'#24485b')+'" stroke-width="1.8"'+(dash?' stroke-dasharray="4 3"':'')+'/>';
function right(O,X,Y){
 const dir=P=>{const x=P[0]-O[0],y=P[1]-O[1],l=Math.hypot(x,y);return [x/l,y/l];};
 const u=dir(X),v=dir(Y),at=(x,y)=>[O[0]+u[0]*x+v[0]*y,O[1]+u[1]*x+v[1]*y],w=at(5,5);
 return '<path d="M'+at(15,0).join(' ')+'A15 15 0 0 '+(u[0]*v[1]-u[1]*v[0]>0?1:0)+' '+at(0,15).join(' ')+'" fill="none" stroke="#3c6950" stroke-width="1.3"/><circle cx="'+w[0]+'" cy="'+w[1]+'" r="1.7" fill="#3c6950"/>';
}
function polygon(A,B,C){return seg(A,B)+seg(B,C)+seg(C,A);}
const svg=s=>'<svg xmlns="http://www.w3.org/2000/svg" width="300" height="126" viewBox="0 0 300 126" role="img" aria-label="Nákres k úloze, není v měřítku">'+s+'</svg>';
function diagram(kind){
 let A=[37,101],B=[264,101],C=[147,22],D=[147,101];
 if(kind==='cross'){
  A=[38,102]; B=[262,102]; C=[149,18]; D=[208,62]; const E=[91,62];
  return svg(polygon(A,B,C)+seg(A,D)+seg(B,E)+tag('A',26,113)+tag('B',275,113)+tag('C',149,13)+tag('D',219,62)+tag('E',81,62)+tag('P',149,92));
 }
 if(kind==='quad'){
  A=[71,62]; B=[71,103]; C=[229,62]; D=[229,21]; const O=[150,62];
  return svg(seg(A,B)+seg(B,C)+seg(C,D)+seg(D,A)+seg(A,C,true)+seg(B,D,true)+right(A,C,B)+tag('A',59,64)+tag('B',60,115)+tag('C',243,67)+tag('D',241,20)+tag('O',150,79));
 }
 if(kind==='cut'||kind==='frame'){
  A=[37,101];B=[263,101];C=[150,18];const E=[205,58];D=[96,58];
  return svg(polygon(A,B,C)+seg(D,E)+tag('A',26,111)+tag('B',275,111)+tag('C',150,13)+tag('D',85,57)+tag('E',217,57));
 }
 if(kind==='outside'){
  A=[104,101];B=[256,101];C=[42,22];D=[42,101];const E=[160,101];
  return svg(polygon(A,B,C)+seg(A,D,true)+seg(C,D,true)+seg(C,E)+right(D,A,C)+tag('A',102,117)+tag('B',269,111)+tag('C',34,16)+tag('H',39,117)+tag('E',160,117));
 }
 if(kind==='projectionCut'){
  A=[40,101];B=[260,101];C=[84,13];D=[84,101];const K=[84,49];
  return svg(polygon(A,B,C)+seg(C,D,true)+seg(B,K)+right(D,B,C)+right(C,A,B)+tag('A',30,111)+tag('B',271,111)+tag('C',84,10)+tag('P',84,119)+tag('K',73,54));
 }
 if(kind==='projection'){
  A=[40,101];B=[260,101];C=[84,13];D=[84,101]; // (C−A)·(C−B)=0
  return svg(polygon(A,B,C)+seg(C,D,true)+right(D,B,C)+right(C,A,B)+tag('A',30,111)+tag('B',271,111)+tag('C',84,10)+tag('P',84,119));
 }
 if(kind==='compound'){
  A=[36,102];B=[257,102];C=[257,19];D=[152,102];
  return svg(polygon(A,B,C)+seg(C,D)+right(B,A,C)+tag('A',26,113)+tag('B',270,113)+tag('C',269,19)+tag('D',153,120));
 }
 if(kind==='nested'){
  A=[37,100];B=[261,100];C=[139,18];D=[113,100];const E=[190,52.3];
  return svg(polygon(A,B,C)+seg(C,D)+seg(D,E)+tag('A',25,111)+tag('B',274,111)+tag('C',138,13)+tag('D',113,118)+tag('E',201,49));
 }
 throw Error('Neznámý nákres: '+kind);
}
function question(i,pick,ri,input){
 let g,a,b,c,p,q,h,u,ans;
 switch(i){
 case 1:{
  a=input(ri(16,23));b=ri(22,29);c=ri(51,58);g=ri(53,61);u=c+g+a-b;
  return {prompt:`V trojúhelníku ABC leží D na BC a E na AC. Příčky AD a BE se protínají v P. Platí ∠ABC = ${c}°, ∠ACB = ${g}°, ∠CAD = §° a ∠ABE = ${b}°. Určete úhel DPE.`,diagram:'cross',answer:u,unit:'°',
   steps:[step('V celém ABC dopočítáme úhel při A.',`∠CAB = 180° − ${c}° − ${g}°`),step('Příčka AD úhel při A rozdělí.',`∠BAP = ∠CAB − ${fmt(a)}°`),step('V ABP určíme úhel u průsečíku. DPE je k APB vrcholový.',`∠DPE = 180° − ∠BAP − ${b}°`)],
   wrong:[miss(180-u,'Tento úhel je vedlejší k APB. Hledaný DPE je naopak k APB vrcholový.'),miss(u-a,'V trojúhelníku ABP jste použili celý úhel CAB. Příčka AD ho rozděluje, takže nejdřív odečtěte CAD.')]};}
 case 2:{
  a=input(ri(6,10));b=ri(9,14);c=Math.hypot(2*b,a);
  return {prompt:`Úhlopříčky AC a BD čtyřúhelníku ABCD se navzájem půlí v bodě O. Platí AB ⟂ AC, AB = § cm a AO = ${b} cm. Vypočítejte obvod ABCD.`,diagram:'quad',answer:2*(a+c),unit:'cm',
   steps:[step('U bodu O jsou vrcholové úhly shodné. S polovinami úhlopříček tedy použijeme větu sus pro dvojice trojúhelníků AOB a COD, AOD a COB.','AB = CD, AD = BC'),step('V pravoúhlém ABC dopočítáme třetí stranu.',`BC = √((2·${b})² + ${fmt(a)}²)`),step('Sečteme obě dvojice protějších stran.',`o = 2·(${fmt(a)} + BC)`)],
   wrong:[miss(2*(a+Math.hypot(b,a)),'Do Pythagorovy věty jste dosadili AO místo celé úhlopříčky AC.'),miss(2*(a+2*b),'Do obvodu jste započítali úhlopříčku AC. Potřebujete délku strany BC.')]};}
 case 3:{
  a=input(ri(24,44));p=ri(4,6);q=ri(3,5);const k=(p+q)/p;
  return {prompt:`V trojúhelníku ABC leží D na AC a E na BC, přičemž DE ∥ AB. Platí CD = ${p} cm a DA = ${q} cm. Trojúhelník CDE má obsah § cm². Určete obsah lichoběžníku ABED.`,diagram:'cut',answer:a*(k*k-1),unit:'cm²',
   steps:[step('Díky rovnoběžkám jsou CDE a CAB podobné podle uu. Měřítko z malého do velkého určíme z obou odpovídajících stran.',`k = CA : CD = (${p} + ${q}) : ${p}`),step('Obsah se mění s druhou mocninou měřítka.',`S(ABC) = ${fmt(a)}·k²`),step('Od velkého trojúhelníku odečteme horní díl.',`S(ABED) = S(ABC) − ${fmt(a)}`)],
   wrong:[miss(a*(k-1),'Použili jste měřítko délek. Pro obsah je potřeba druhá mocnina měřítka.'),miss(a*k*k,'Toto je obsah celého ABC. Lichoběžník vznikne odečtením trojúhelníku CDE.')]};}
 case 4:{
  [p,,c]=pick(near);p=input(p);q=ri(4,8);h=Math.sqrt(c*c-p*p);const x=deg(Math.atan(p/h)),y=deg(Math.atan((p+q)/h));
  return {prompt:`ABC je pravoúhlý při B. Bod D leží na AB. Platí DB = § cm, DC = ${c} cm a AD = ${q} cm. Určete úhel ACD.`,diagram:'compound',answer:y-x,unit:'°',
   steps:[step('V menším trojúhelníku BCD vypočítáme společnou odvěsnu BC.',`BC = √(${c}² − ${fmt(p)}²)`),step('Tangens použijeme v obou pravoúhlých trojúhelnících, vždy pro úhel při C.',`∠ACB = arctan ((${fmt(p)} + ${q}) : BC), ∠DCB = arctan (${fmt(p)} : BC)`),step('Od celého úhlu odečteme část pod příčkou.','∠ACD = ∠ACB − ∠DCB')],
   wrong:[miss(y,'Toto je celý úhel ACB. Odečtěte část DCB.'),miss(deg(Math.atan(q/h)),'AD s BC nejsou odvěsny téhož trojúhelníku. Určete oba úhly při C a až pak je odečtěte.')]};}
 case 5:
  p=input(ri(4,8));q=ri(13,20);c=p+q;h=Math.sqrt(p*q);a=Math.sqrt(c*p);
  return {prompt:`ABC je pravoúhlý při C. Pata výšky na přeponu je P. Platí AP = § cm a PB = ${q} cm. Určete obvod trojúhelníku APC.`,diagram:'projection',answer:p+h+a,unit:'cm',
   steps:[step('Celá přepona ABC je součtem obou dílů.',`AB = ${fmt(p)} + ${q}`),step('Větou o výšce určíme CP.',`CP = √(${fmt(p)}·${q})`),step('Větou o odvěsně určíme AC z jejího průmětu AP.',`AC = √(${fmt(p)}·(${fmt(p)} + ${q}))`),step('Sečteme tři strany malého trojúhelníku.','o(APC) = AP + CP + AC')],
   wrong:[miss(p+h+Math.sqrt(c*q),'K odvěsně AC patří průmět AP. S průmětem PB vyjde délka BC.'),miss(c+h+a,'Do obvodu malého trojúhelníku patří AP, ne celá přepona AB.')]};
 case 6:
  [a,,c]=pick(near);a=input(a);p=a*a/c;q=c-p;h=Math.sqrt(p*q);
  return {prompt:`ABC je pravoúhlý při C. Pata výšky na přeponu je P. Přepona AB měří ${c} cm a odvěsna AC má § cm. Vypočítejte obsah trojúhelníku APC.`,diagram:'projection',answer:p*h/2,unit:'cm²',
   steps:[step('Z Euklidovy věty o odvěsně získáme průmět AP.',`AP = ${fmt(a)}² : ${c}`),step('Odečtením od přepony určíme druhý průmět.',`PB = ${c} − AP`),step('Euklidova věta o výšce dá délku kolmice.','CP = √(AP·PB)'),step('Základnou malého dílu je AP.','S(APC) = (AP·CP) : 2')],
   wrong:[miss(q*h/2,'K výšce jste použili PB. Tím vyšel obsah druhého malého trojúhelníku PBC.'),miss(c*h/2,'Základna AB vede na obsah celého ABC, ne na malý díl APC.')]};
 case 7:{
  a=input(ri(11,17));b=ri(6,9);g=ri(116,139);h=b*Math.sin(rad(180-g));const d=b*Math.cos(rad(180-g));
  return {prompt:`Bod E leží uvnitř strany AB trojúhelníku ABC. Platí AE = § m, AC = ${b} m a ∠BAC = ${g}°. Vypočítejte obvod trojúhelníku AEC. Bod H je pata kolmice z C na přímku AB.`,diagram:'outside',answer:a+b+Math.hypot(a+d,h),unit:'m',
   steps:[step('Pata H leží na prodloužení za A. V AHC vypočítáme výšku i vzdálenost paty od A.',`CH = ${b}·sin ${180-g}°, AH = ${b}·cos ${180-g}°`),step('V pravém EHC je vodorovná odvěsna součtem dvou úseků.',`EH = ${fmt(a)} + AH`),step('Pythagorovou větou dopočítáme CE a sečteme strany AEC.','o(AEC) = AE + AC + √(EH² + CH²)')],
   wrong:[miss(a+b+Math.hypot(a-d,h),'Pata H leží za bodem A, takže k AE délku AH přičítáme.'),miss(a+b+Math.hypot(a,h),'Vynechali jste AH. Odvěsna pravoúhlého EHC je celé EH, nikoli AE.')]};}
 case 8:{
  a=input(ri(14,22));g=ri(39,61);p=ri(3,5);q=ri(6,8);const k=p/q;b=a/(2*Math.cos(rad(g)));
  return {prompt:`Rovnoramenný trojúhelník ABC má základnu AB = § m a úhel při A je ${g}°. Příčka DE je rovnoběžná s AB, D leží na AC a E na BC. Platí CD : CA = ${p} : ${q}. Vypočítejte obvod lichoběžníku ABED.`,diagram:'frame',answer:a+k*a+2*b*(1-k),unit:'m',
   steps:[step('Výška z C půlí základnu. Kosinem dopočítáme rameno velkého trojúhelníku.',`AC = (${fmt(a)} : 2) : cos ${g}°`),step('Z podobnosti CDE a CAB určíme horní základnu a část ramene, která v lichoběžníku zůstala.',`DE = ${fmt(a)}·${p}/${q}, AD = AC − AC·${p}/${q}`),step('Lichoběžník má dvě základny a stejně dlouhá ramena.','o(ABED) = AB + DE + 2·AD')],
   wrong:[miss(a+k*a+2*b*k,'Přičetli jste horní části ramen CD a CE. K lichoběžníku patří AD a BE.'),miss(a+k*a+2*b,'Přičetli jste celá ramena původního trojúhelníku. Horní části CD a CE od nich odečtěte.')]};}
 case 9:
  a=input(ri(54,63));g=ri(15,21);u=180-2*a-g;
  return {prompt:`Trojúhelník ABC je rovnoramenný se základnou AB a s úhlem BAC = §°. Bod D leží na AB, E na BC. Platí úhel ACD = ${g}° a CE = DE. Určete úhel BDE.`,diagram:'nested',answer:180-(180-a-g)-u,unit:'°',
   steps:[step('Odečteme ACD od vrcholového úhlu ACB.',`∠DCE = 180° − 2·${fmt(a)}° − ${g}° = ${fmt(u)}°`),step('V CDE jsou úhly při základně CD shodné.',`∠CDE = ${fmt(u)}°`),step('Úhly ADC, CDE a BDE mají dohromady 180°.',`∠BDE = ${fmt(a)}° + ${g}° − ${fmt(u)}°`)],
   wrong:[miss(a+g,'Spočítali jste celý úhel BDC. Ještě odečtěte úhel CDE.'),miss(180-a-g,'Toto je úhel ADC na druhé straně od CD. Využijte přímku AB i rovnoramenný CDE.')]};
 case 10:
  [p,,c]=pick(near);p=input(p);g=ri(25,34);h=Math.sqrt(c*c-p*p);q=h/Math.tan(rad(g));
  return {prompt:`ABC je pravoúhlý při B. Bod D leží na AB. Úsečka DB měří § cm, DC měří ${c} cm a úhel BAC má ${g}°. Určete vzdálenost AD.`,diagram:'compound',answer:q-p,unit:'cm',
   steps:[step('Nejdřív v menším pravoúhlém trojúhelníku dopočítáme společnou odvěsnu BC.',`BC = √(${c}² − ${fmt(p)}²)`),step('Ve velkém trojúhelníku vyjádříme celou základnu.',`AB = √(${c}² − ${fmt(p)}²) : tan ${g}°`),step('Od AB odečteme známý úsek DB.',`AD = AB − ${fmt(p)}\u00a0cm`)],
   wrong:[miss(q,'To je celá AB. Od ní odečtěte DB, protože hledáte jen AD.'),miss(c/Math.tan(rad(g))-p,'Do tangens jste použili DC. Proti úhlu BAC leží BC, kterou je potřeba dopočítat.')]};
 case 11:
  [p,,a]=pick(triangles);p=input(p);h=Math.sqrt(a*a-p*p);q=h*h/p;c=p+q;
  return {prompt:`ABC je pravoúhlý při C. Pata výšky na přeponu je P. Platí AP = § cm a AC = ${a} cm. Vypočítejte obsah trojúhelníku ABC.`,diagram:'projection',answer:c*h/2,unit:'cm²',
   steps:[step('Z APC nejdřív vypočítáme délku výšky.',`CP = √(${a}² − ${fmt(p)}²)`),step('Věta o výšce dává CP² = AP · PB. Přičteme AP k vypočtenému PB a dostaneme přeponu.',`AB = ${fmt(p)} + [(${a}² − ${fmt(p)}²) : ${fmt(p)}]`),step('Výška CP přísluší k celé AB.', 'S = (AB·CP) : 2')],
   wrong:[miss(q*h/2,'Vzali jste jako základnu pouze PB, takže jde o obsah PBC. K výšce přidejte do výpočtu celou AB.'),miss(c*h,'Chybí dělení dvěma. Součin celé přepony a výšky odpovídá obsahu rovnoběžníku.')]};
 case 12:{
  p=input(ri(5,9));q=ri(12,18);c=p+q;h=Math.sqrt(p*q);const m=ri(2,3),n=ri(4,6);
  const x=deg(Math.atan(h/q)),y=deg(Math.atan(h*m/(n*q)));
  return {prompt:`ABC je pravoúhlý při C. Pata výšky na přeponu je P. Platí AP = § cm a PB = ${q} cm. Na výšce CP leží K tak, že PK : PC = ${m} : ${n}. Určete úhel KBC.`,diagram:'projectionCut',answer:x-y,unit:'°',
   steps:[step('Euklidovou větou o výšce získáme CP a z poměru vypočítáme PK.',`CP = √(${fmt(p)}·${q}), PK = CP·${m}/${n}`),step('V BPC a BPK vypočítáme oba úhly při B z poměru odvěsen.',`∠PBC = arctan (CP : ${q}), ∠PBK = arctan (PK : ${q})`),step('Příčka BK dělí úhel PBC na dvě části.','∠KBC = ∠PBC − ∠PBK')],
   wrong:[miss(x,'Toto je celý úhel PBC. Odečtěte část mezi přeponou a příčkou BK.'),miss(90-y,'Doplnili jste menší úhel do 90°. Příčka BK ho ale doplňuje do úhlu PBC.')]};}

 }
}
function create(seed,assigned={}){
 const cards={};
 for(let i=1;i<=12;i++){
  const rand=rng(Number(seed)^Math.imul(i,0x9e3779b9)),ri=(lo,hi)=>lo+Math.floor(rand()*(hi-lo+1)),pick=list=>list[ri(0,list.length-1)];
  const obs=assigned[i], [title,category]=kinds[i-1],id=3*i-2, next=i===12?1:id+3;
  let m,base,f,values,precision;
  for(let tries=0;tries<70;tries++){
   m=question(i,pick,ri,n=>{base=n;return n+(obs?.count??0)/1000;});
   precision=m.unit==='°'&&[1,9].includes(i)?(obs?3:0):2;
   f=x=>fixed(x,precision)+(m.unit==='°'?'°':' '+m.unit);
   values=[m.answer,...m.wrong.map(w=>w.value)];
   if(values.every(x=>Number.isFinite(x)&&x>0)&&new Set(values.map(f)).size===3)break;
   m=null;
  }
  if(!m)throw Error('Nepodařilo se vytvořit úlohu '+i);
  const given=base+(obs?.count??0)/1000;
  const full=m.prompt.replace('§',fmt(given,3));
  const mask=m.prompt.replace('§',`(${base} + ▢/1000)`);
  const answer=f(m.answer);
  const promptTail=precision===2?' Výsledek zaokrouhlete na setiny.':'';
  const picture=m.diagram?diagram(m.diagram):null;
  const options=[{correct:true,to:next,answer},...m.wrong.map((w,j)=>({correct:false,to:id+j+1,answer:f(w.value)}))];
  const steps=[...m.steps,step('Výsledek.',answer)];
  if(obs)steps.unshift(step('Doplníme zjištěný školní údaj do zadání.',`${base} + ${obs.count}/1000 = ${fmt(given,3)}`));
  cards[id]={id,system:i,position:i,title,category,difficulty:i<=2?'warmup':i>=10?'compound':'standard',
   prompt:full+promptTail,diagramSvg:picture,steps,options:shuffle(options,rand)};
  if(obs)cards[id].observation={...obs,maskedPrompt:mask+promptTail,maskedDiagramSvg:picture};
  m.wrong.forEach((w,j)=>{const a=f(w.value);cards[id+j+1]={id:id+j+1,parent:id,answer:a,explanation:w.explanation,work:a};});
 }
 return cards;
}
root.TrianglTasks={create,selection};
})(globalThis);
