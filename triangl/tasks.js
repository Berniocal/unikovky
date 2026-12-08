/* TRIANGL: deterministic secondary-school geometry and diagnostic alternatives. */
(function(root){
'use strict';
const kinds=[
 ['Úhel u základny','Úhly'],['Odpovídající strany','Shodnost'],['Zmenšený plánek','Podobnost'],
 ['Úhel v pravoúhlém trojúhelníku','Pythagorova věta a goniometrie'],['Kolmice k přeponě','Euklidova věta o výšce'],
 ['Průmět odvěsny','Euklidova věta o odvěsně'],['Výška mimo trojúhelník','Obsah tupoúhlého trojúhelníku'],
 ['Obvod štítu','Obvod a goniometrie'],['Tři malé trojúhelníky','Úhly ve složeném obrazci'],
 ['Rozdělená základna','Pythagorova věta a goniometrie'],['Plocha pravoúhlého dílu','Pythagorova a Euklidovy věty'],
 ['Úhel na přeponě','Euklidovy věty a goniometrie']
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
const svg=s=>'<svg xmlns="http://www.w3.org/2000/svg" width="300" height="126" viewBox="0 0 300 126" role="img" aria-label="Schematický nákres trojúhelníku">'+s+'</svg>';
function diagram(kind){
 let A=[37,101],B=[264,101],C=[147,22],D=[147,101];
 if(kind==='iso')return svg(polygon(A,B,C)+seg(C,D,true)+right(D,B,C)+tag('A',26,111)+tag('B',275,111)+tag('C',147,15)+tag('D',147,119));
 if(kind==='projection'){
  A=[40,101];B=[260,101];C=[84,13];D=[84,101]; // (C−A)·(C−B)=0
  return svg(polygon(A,B,C)+seg(C,D,true)+right(D,B,C)+right(C,A,B)+tag('A',30,111)+tag('B',271,111)+tag('C',84,10)+tag('P',84,119));
 }
 if(kind==='obtuse'){
  A=[105,101];B=[261,101];C=[42,22];D=[42,101];
  return svg(polygon(A,B,C)+seg(A,D,true)+seg(C,D,true)+right(D,A,C)+tag('A',109,117)+tag('B',273,111)+tag('C',33,16)+tag('D',37,117));
 }
 if(kind==='compound'){
  A=[36,102];B=[257,102];C=[257,19];D=[152,102];
  return svg(polygon(A,B,C)+seg(C,D)+right(B,A,C)+tag('A',26,113)+tag('B',270,113)+tag('C',269,19)+tag('D',153,120));
 }
 if(kind==='nested'){
  A=[37,100];B=[261,100];C=[139,18];D=[113,100];const E=[190,52.3];
  return svg(polygon(A,B,C)+seg(C,D)+seg(D,E)+tag('A',25,111)+tag('B',274,111)+tag('C',138,13)+tag('D',113,118)+tag('E',201,49));
 }
 A=[47,99];B=[255,99];C=[47,24];
 return svg(polygon(A,B,C)+right(A,B,C)+tag('A',37,112)+tag('B',268,112)+tag('C',36,22));
}
function question(i,pick,ri,input){
 let g,a,b,c,p,q,h,u,ans;
 switch(i){
 case 1:
  g=input(ri(39,58));
  return {prompt:`Rovnoramenný trojúhelník ABC má základnu AB. Úhel při vrcholu A je §°. Vypočítejte vrcholový úhel ACB.`,answer:180-2*g,unit:'°',
   steps:[step('Úhly při základně jsou shodné.',`∠ABC = ${fmt(g)}°`),step('Odečteme oba úhly při základně od 180°.',`γ = 180° − 2·${fmt(g)}°`)],
   wrong:[miss(180-g,`Odečetli jste jen jeden úhel ${fmt(g)}°. Přitom druhý úhel při základně má tutéž velikost.`),miss(90-g,'Tento výsledek je úhel mezi výškou a ramenem. Otázka se ptá na celý úhel u vrcholu C.')]};
 case 2:
  a=input(ri(15,18));b=ri(12,14);c=ri(21,24);
  return {prompt:`V trojúhelnících ABC a KLM platí AB = KL = ${b} cm, BC = LM = ${c} cm a úhly ABC a KLM jsou shodné. Strana AC má § cm. Kolik měří KM?`,answer:a,unit:'cm',
   steps:[step('Shodují se dvě strany a úhel, který svírají. Použijeme větu sus.', 'ABC ≅ KLM'),step('Třetí strany si tedy odpovídají.', 'AC = KM')],
   wrong:[miss(b,`Použili jste délku ${b} cm. Ta patří straně KL. Hledaná KM leží proti úhlu KLM; v druhém trojúhelníku najděte stranu proti ABC.`),miss(c,`Použili jste délku ${c} cm. Ta patří straně LM. Při shodnosti se rovnají i třetí strany AC a KM.`)]};
 case 3:{
  const n=ri(3,5),k=n/(n-1);a=input(ri(12,18));b=2*(n-1);c=2*n;
  return {prompt:`Trojúhelníky ABC a RQP jsou podobné v uvedeném pořadí. AB má § cm, BC má ${b} cm a QP má ${c} cm. Kolik měří RQ?`,answer:a*k,unit:'cm',
   steps:[step('Ke straně BC patří QP. Z nich určíme koeficient pro přechod z ABC do RQP.',`k = ${c}/${b}`),step('Ke straně RQ patří AB. Použijeme stejný koeficient.',`RQ = ${fmt(a)}·${c}/${b}`)],
   wrong:[miss(a/k,`Obrátili jste poměr ${c}/${b}. RQP je větší: jeho odpovídající strana QP měří víc než BC.`),miss(a+c-b,'Přičetli jste stejný rozdíl. Podobnost zachovává poměr odpovídajících stran, nikoli jejich rozdíl.')]};}
 case 4:
  [a,,c]=pick(triangles);a=input(a);b=Math.sqrt(c*c-a*a);
  return {prompt:`Trojúhelník ABC je pravoúhlý při A, jeho přepona BC měří ${c} cm a odvěsna AB má § cm. Určete velikost úhlu ABC.`,diagram:'right',answer:deg(Math.atan(b/a)),unit:'°',
   steps:[step('Pythagorovou větou dopočítáme protilehlou odvěsnu AC.',`AC = √(${c}² − ${fmt(a)}²)`),step('Tangens je protilehlá odvěsna dělená přilehlou odvěsnou.',`β = arctan (√(${c}² − ${fmt(a)}²) : ${fmt(a)})`)],
   wrong:[miss(deg(Math.atan(a/b)),'Prohodili jste odvěsny v tangens. U úhlu ABC je protilehlá AC a přilehlá AB.'),miss(deg(Math.atan(b/c)),'Dělili jste přeponou. Do tangens patří obě odvěsny, nikoli BC.')]};
 case 5:
  p=input(ri(4,8));q=ri(13,20);
  return {prompt:`Trojúhelník ABC je pravoúhlý při C. Pata výšky na přeponu je P. Úseky AP a PB měří § cm a ${q} cm. Určete výšku CP.`,diagram:'projection',answer:Math.sqrt(p*q),unit:'cm',
   steps:[step('Výška na přeponu: její druhá mocnina je součinem obou úseků.',`CP² = ${fmt(p)}·${q}`),step('Hledáme délku, proto odmocníme.',`CP = √(${fmt(p)}·${q})`)],
   wrong:[miss((p+q)/2,'Spočítali jste aritmetický průměr. Výška je geometrickým průměrem obou úseků.'),miss(Math.sqrt((p+q)*p),'Použili jste celou přeponu místo druhého úseku. Tak byste počítali odvěsnu, ne výšku.')]};
 case 6:
  p=input(ri(4,8));q=ri(13,18);c=p+q;
  return {prompt:`Trojúhelník ABC je pravoúhlý při C. Pata výšky na přeponu je P. Platí AP = § cm a PB = ${q} cm. Určete odvěsnu AC.`,diagram:'projection',answer:Math.sqrt(c*p),unit:'cm',
   steps:[step('Celá přepona je součet AP a PB.',`AB = ${fmt(p)} + ${q} = ${fmt(c)}\u00a0cm`),step('Odvěsně AC odpovídá její průmět AP.',`AC = √(${fmt(c)}·${fmt(p)})`)],
   wrong:[miss(Math.sqrt(c*q),'Použili jste průmět PB. Ten patří k odvěsně BC, protože oba úseky mají společný krajní bod B.'),miss(Math.sqrt(p*q),'Vynásobili jste oba úseky. To je věta o výšce CP, ne věta o odvěsně AC.')]};
 case 7:
  a=input(ri(11,17));b=ri(6,9);g=ri(116,139);h=b*Math.sin(rad(180-g));
  return {prompt:`Trojúhelníkový záhon má AB = § m, AC = ${b} m a úhel BAC = ${g}°. Určete jeho obsah.`,diagram:'obtuse',answer:a*h/2,unit:'m²',
   steps:[step('Pata výšky leží na prodloužení AB. V pravoúhlém ACD použijeme doplňkový úhel k přímému.',`∠CAD = 180° − ${g}° = ${180-g}°`),step('Vypočítáme výšku CD.',`CD = ${b}·sin ${180-g}°`),step('Vezmeme polovinu součinu strany AB a příslušné výšky.',`S = (${fmt(a)}·${b}·sin ${180-g}°) : 2`)],
   wrong:[miss(a*h,'Chybí dělení dvěma. Součin základny a výšky by byl obsah rovnoběžníku.'),miss(a*b/2,'Za výšku jste vzali AC. V tupoúhlém trojúhelníku není šikmá strana AC kolmá k AB.')]};
 case 8:
  a=input(ri(14,22));g=ri(39,61);b=a/(2*Math.cos(rad(g)));
  return {prompt:`Rovnoramenný štít má základnu AB dlouhou § m a úhly při základně ${g}°. Kolik metrů měří jeho obvod?`,diagram:'iso',answer:a+2*b,unit:'m',
   steps:[step('Výška rozdělí základnu na dvě stejně dlouhé části a štít na shodné pravoúhlé trojúhelníky.',`AD = ${fmt(a)} : 2`),step('Rameno je přepona jednoho z nich.',`AC = (${fmt(a)} : 2) : cos ${g}°`),step('Sečteme základnu a obě ramena.',`o = ${fmt(a)} + 2·[(${fmt(a)} : 2) : cos ${g}°]`)],
   wrong:[miss(a+b,'Přičetli jste jen jedno rameno. Obvod má tři strany.'),miss(a+2*(a/2)/Math.sin(rad(g)),'Pro výpočet ramene jste použili sinus. Polovina základny leží u zadaného úhlu, patří do kosinu.')]};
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
 case 12:
  p=input(ri(12,19));h=ri(7,10);q=h*h/p;c=p+q;b=Math.sqrt(c*q);
  return {prompt:`ABC je pravoúhlý při C. Výška CP na přeponu je dlouhá ${h} cm a AP měří § cm. Určete velikost úhlu BAC. Použijte obě Euklidovy věty a goniometrii.`,diagram:'projection',answer:deg(Math.asin(b/c)),unit:'°',
   steps:[step('Z věty o výšce určíme druhý úsek a přičteme jej k AP.',`AB = ${fmt(p)} + (${h}² : ${fmt(p)})`),step('Podle Euklidovy věty má odvěsna BC průmět PB.', 'BC = √(AB·PB)'),step('Určíme úhel ze sinu, protože BC leží proti úhlu BAC.','α = arcsin (BC : AB)')],
   wrong:[miss(deg(Math.atan(p/h)),'Použili jste převrácený poměr. V malém trojúhelníku APC je proti úhlu u A výška CP, nikoli AP.'),miss(deg(Math.asin(q/c)),'Místo odvěsny BC jste do sinu dosadili úsek PB. Nejdřív použijte větu o odvěsně.')]};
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
