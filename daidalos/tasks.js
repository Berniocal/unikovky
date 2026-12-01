
/* Identical, fully labelled geometry in the browser and in PDFs. */
function geometrySvg(kind,formula){
 const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[ch]));
 const values={};
 for(const m of String(formula).matchAll(/(?:^|; )([a-z]) = ([^;]+)/g))values[m[1]]=m[2];
 const val=(v,unit='cm')=>v+' = '+(values[v]??'? '+unit);
 const ink='#34434a',accent='#a42e31';
 const line=(x1,y1,x2,y2,style='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"'+(style==='dash'?' stroke-dasharray="5 4"':style==='target'?' stroke="'+accent+'" stroke-width="2.4"':style==='height'?' stroke="'+accent+'" stroke-width="2.2" stroke-dasharray="5 3"':'')+'/>';
 const poly=points=>'<polygon points="'+points+'" fill="#f3f0e5"/>';
 // Labels are drawn last, with a white outline, so neither the colored
 // diagonal nor construction lines can obscure the numbers or letters.
 const labels=[];
 function label(x,y,s,anchor='middle',target=false,size=13){labels.push('<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-family="Arial,sans-serif" font-size="'+size+'" font-weight="'+(target?'700':'500')+'" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke fill" fill="'+(target?accent:ink)+'">'+esc(s)+'</text>');}
 function mark(x,y,dx=1,dy=-1){return '<path d="M'+(x+10*dx)+' '+y+' v'+(10*dy)+' h'+(-10*dx)+'" fill="none" stroke="'+ink+'" stroke-width="1.5"/>';}
 let b='';
 switch(kind){
 case 'hyp':case 'leg':{
  b=poly('99,118 99,24 257,118')+mark(99,118);
  if(kind==='hyp')b+=line(99,24,257,118,'target');else b+=line(99,24,99,118,'target');
  label(87,22,'A','end');label(86,134,'C','end');label(264,134,'B','start');
  label(178,143,val('a'));label(89,76,val('b'),'end',kind==='leg');label(189,56,val('c'),'start',kind==='hyp');break;}
 case 'check':{
  // Do not indicate whether the triangle is right-angled.
  b=poly('79,119 143,24 275,119');
  label(67,134,'C','end');label(143,17,'A');label(284,134,'B','start');
  // Here c is the bottom edge (opposite C after the vertex permutation below).
  // Vertices: A at left, B at right, C at top.
  labels.length=0;label(67,134,'A','end');label(143,17,'C');label(284,134,'B','start');
  label(104,62,val('b'),'end');label(218,61,val('a'),'start');label(177,143,val('c'));break;}
 case 'rect':case 'square':{
  const x1=kind==='square'?116:92,x2=kind==='square'?210:262,y1=24,y2=118;
  b=poly(x1+','+y1+' '+x2+','+y1+' '+x2+','+y2+' '+x1+','+y2)+mark(x2,y2,-1,-1)+line(x1,y2,x2,y1,'target');
  label((x1+x2)/2,142,val('a'));label(x1-11,74,val(kind==='square'?'a':'b'),'end');label((x1+x2)/2+17,62,val('u'),'start',true);break;}
 case 'ladder':{
  b='<path d="M92 13 V120 H291" fill="none" stroke-width="3"/>'+mark(92,120);
  b+=line(92,28,246,120)+line(99,23,253,115);
  for(let i=1;i<9;i++){const t=i/9;b+=line(92+154*t,28+92*t,99+154*t,23+92*t);}
  b+=line(92,28,92,120,'target');
  label(80,77,val('v','m'),'end',true);label(169,143,val('d','m'));label(187,58,val('L','m'),'start');break;}
 case 'iso':{
  b=poly('70,120 180,22 290,120')+line(180,22,180,120,'height')+mark(180,120);
  // matching marks on equal legs and the two halves of the base
  b+=line(118,65,132,78)+line(228,78,242,65)+line(125,115,125,125)+line(235,115,235,125);
  label(115,61,val('r'),'end');label(245,61,val('r'),'start');
  label(193,75,val('v'),'start',true);label(180,145,val('z'));break;}
 case 'coords':{
  const m=String(formula).match(/A = \(([^;]+); ([^)]+)\); B = \(([^;]+); ([^)]+)\)/);
  if(!m)return '';
  const [ax,ay,bx,by]=m.slice(1);
  b=line(22,91,328,91)+line(170,8,170,151)+'<path d="M328 91 l-8 -4 v8 z M170 8 l-4 8 h8 z" fill="'+ink+'"/>';
  b+=line(80,118,260,118,'dash')+line(260,118,260,39,'dash')+mark(260,118,-1,-1)+line(80,118,260,39,'target');
  b+='<circle cx="80" cy="118" r="3" fill="'+ink+'"/><circle cx="260" cy="39" r="3" fill="'+ink+'"/>';
  label(332,86,'x','start');label(180,13,'y','start');label(162,105,'0','end',false,11);
  label(69,139,'A ('+ax+'; '+ay+')');label(272,29,'B ('+bx+'; '+by+')');label(184,134,'Δx');label(271,78,'Δy','start');label(137,63,'d = ?','middle',true);break;}
 case 'cuboid':{
  const A=[87,125],B=[235,125],C=[285,94],D=[137,94],E=[87,55],F=[235,55],G=[285,24],H=[137,24];
  const edge=(p,q,style)=>line(...p,...q,style);
  b=poly('87,55 235,55 235,125 87,125')+poly('87,55 137,24 285,24 235,55')+poly('235,55 285,24 285,94 235,125');
  b+=edge(A,D,'dash')+edge(D,C,'dash')+edge(D,H,'dash')+edge(A,C,'dash')+edge(A,G,'target');
  label(161,147,val('a'));label(273,125,val('b'),'start');label(297,60,val('c'),'start');label(179,75,val('u'),'middle',true);label(183,112,'d','middle',false,11);break;}
 case 'trap':{
  b=poly('71,120 294,120 236,25 71,25')+mark(71,120)+line(236,25,236,120,'height')+mark(236,120,1,-1);
  label(154,18,val('c'));label(168,155,val('a'));label(278,69,val('r'),'start');label(222,78,val('v'),'end',true);
  // Mark the horizontal difference without giving the result.
  b+=line(236,128,294,128)+line(236,124,236,132)+line(294,124,294,132);
  label(265,140,'a − c','middle',false,11);break;}
 default:return '';
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="171" viewBox="0 0 360 171" role="img" aria-label="Schematický geometrický nákres s rozměry" fill="none" stroke="'+ink+'" stroke-width="1.7" stroke-linejoin="round">'+b+labels.join('')+'</svg>';
}

/* DAIDALOS – deterministic Pythagorean theorem tasks */
const baseCards={"1":{"id":1,"parent":13},"2":{"id":2,"parent":11},"3":{"id":3,"parent":18},"4":{"id":4,"system":2,"title":"Tajná chodba","category":"Výpočet odvěsny","options":[{"to":13,"correct":true},{"to":7,"correct":false},{"to":28,"correct":false}]},"5":{"id":5,"system":7,"title":"Žebřík k ochozu","category":"Slovní úloha","options":[{"to":33,"correct":false},{"to":16,"correct":true},{"to":12,"correct":false}]},"6":{"id":6,"parent":13},"7":{"id":7,"parent":4},"8":{"id":8,"parent":32},"9":{"id":9,"parent":18},"10":{"id":10,"system":6,"title":"Čtvercová dlaždice","category":"Úhlopříčka čtverce","options":[{"to":30,"correct":false},{"to":36,"correct":false},{"to":5,"correct":true}]},"11":{"id":11,"system":4,"title":"Pravý úhel","category":"Obrácená Pythagorova věta","options":[{"to":21,"correct":false},{"to":32,"correct":true},{"to":2,"correct":false}]},"12":{"id":12,"parent":5},"13":{"id":13,"system":3,"title":"Geometrický nápis","category":"Sestavení vztahu","options":[{"to":6,"correct":false},{"to":11,"correct":true},{"to":1,"correct":false}]},"14":{"id":14,"system":12,"title":"Poslední brána","category":"Obsah lichoběžníku","options":[{"to":34,"correct":true},{"to":19,"correct":false},{"to":25,"correct":false}]},"15":{"id":15,"parent":16},"16":{"id":16,"system":8,"title":"Trojúhelníkový štít","category":"Výška rovnoramenného trojúhelníku","options":[{"to":18,"correct":true},{"to":15,"correct":false},{"to":20,"correct":false}]},"17":{"id":17,"parent":32},"18":{"id":18,"system":9,"title":"Mapa labyrintu","category":"Vzdálenost bodů","options":[{"to":3,"correct":false},{"to":9,"correct":false},{"to":23,"correct":true}]},"19":{"id":19,"parent":14},"20":{"id":20,"parent":16},"21":{"id":21,"parent":11},"22":{"id":22,"parent":23},"23":{"id":23,"system":10,"title":"Kamenná truhla","category":"Úhlopříčka kvádru","options":[{"to":26,"correct":false},{"to":22,"correct":false},{"to":35,"correct":true}]},"24":{"id":24,"parent":35},"25":{"id":25,"parent":14},"26":{"id":26,"parent":23},"27":{"id":27,"parent":34},"28":{"id":28,"parent":4},"29":{"id":29,"parent":34},"30":{"id":30,"parent":10},"31":{"id":31,"parent":35},"32":{"id":32,"system":5,"title":"Mozaiková síň","category":"Úhlopříčka obdélníku","options":[{"to":8,"correct":false},{"to":17,"correct":false},{"to":10,"correct":true}]},"33":{"id":33,"parent":5},"34":{"id":34,"system":1,"title":"Kamenný průchod","category":"Výpočet přepony","options":[{"to":29,"correct":false},{"to":4,"correct":true},{"to":27,"correct":false}]},"35":{"id":35,"system":11,"title":"Chybný plán","category":"Oprava chyby","options":[{"to":31,"correct":false},{"to":24,"correct":false},{"to":14,"correct":true}]},"36":{"id":36,"parent":10}};
function variantCards(seed,config=activeEnv){
 const assigned=envAssignments(seed,config),out=JSON.parse(JSON.stringify(baseCards)),sq=x=>x*x,root=Math.sqrt,fmt=x=>String(Number(x.toFixed(2))).replace('.',','),unit=(x,u='cm')=>fmt(x)+' '+u;
 for(const c of Object.values(out).filter(c=>c.system)){
  let z=(Number(seed)^Math.imul(c.system,0x9e3779b9))>>>0;
  const rand=()=>{z=(z+0x6D2B79F5)>>>0;let t=z;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
  const ri=(a,b)=>a+Math.floor(rand()*(b-a+1)),obs=assigned[c.system],N=obs?.count??ri(3,12),b=ri(4,12),k=ri(2,7);
  let f,prompt,correct,wrong,why,steps=[],diagram;
  const T=(label,formula)=>steps.push({label,formula});
  function answers(r,w1,w2,e1,e2,u='cm'){
   if(![r,w1,w2].every(Number.isFinite)||new Set([r,w1,w2].map(fmt)).size!==3)throw Error('Shodné možnosti '+seed+' / '+c.system+' / '+N);
   correct=unit(r,u);wrong=[unit(w1,u),unit(w2,u)];why=[e1,e2];
  }
  function hyp(a,b,v='c'){
   const S=sq(a)+sq(b);
   T('Přepona leží proti pravému úhlu.',v+'² = a² + b²');
   T('Dosadíme délky odvěsen.',v+'² = '+a+'² + '+b+'² = '+S);
   T('Odmocníme.',v+' = √('+S+') ≈ '+unit(root(S)));
  }
  function leg(a,h){
   const D=sq(h)-sq(a);
   T('Čtverec hledané odvěsny je rozdíl čtverců.','b² = c² − a²');
   T('Dosadíme známé délky.','b² = '+h+'² − '+a+'² = '+D);
   T('Odmocníme.','b = √('+D+') ≈ '+unit(root(D)));
  }
  const round=' Zaokrouhlete na setiny centimetru.';
  switch(c.system){
   case 1:{
    const S=sq(N)+sq(b);f='a = § cm; b = '+b+' cm';prompt='Vypočítejte délku přepony c označené otazníkem.'+round;diagram='hyp';
    answers(root(S),N+b,S,'Přepona není součet délek odvěsen. Nejdříve sečtěte '+N+'² a '+b+'².','Výsledek '+S+' je druhá mocnina délky. Nezapomeňte odmocnit.');hyp(N,b);break;}
   case 2:{
    const h=N+k,D=sq(h)-sq(N);f='a = § cm; c = '+h+' cm';prompt='Vypočítejte délku odvěsny b označené otazníkem.'+round;diagram='leg';
    answers(root(D),root(sq(h)+sq(N)),h-N,'Hledáte odvěsnu, nikoli přeponu. Od '+h+'² odečtěte '+N+'².','Rozdíl délek není délka odvěsny. Odečítejte jejich druhé mocniny a odmocněte.');leg(N,h);break;}
   case 3:{
    f='a = § cm; b = '+b+' cm';prompt='Pravý úhel je u vrcholu C. Který zápis správně vyjadřuje výpočet strany c?';diagram='hyp';
    correct='c = √('+N+'² + '+b+'²)';wrong=['c = √('+N+' + '+b+')','c = '+N+'² + '+b+'²'];
    why=['Pythagorova věta pracuje s druhými mocninami odvěsen, ne s jejich délkami. Umocněte '+N+' a '+b+'.','Součet čtverců dává c². Pro délku c je nutná odmocnina.'];
    T('Přepona je proti pravému úhlu C.','c² = a² + b²');T('Odmocníme obě strany rovnice.',correct);break;}
   case 4:{
    const yes=Number(seed)%2===0,A=yes?3*N:N,B=yes?4*N:N+1,C=yes?5*N:N+1,S=sq(A)+sq(B),H=sq(C);
    f=yes?'a = 3 · § cm; b = '+B+' cm; c = '+C+' cm':'a = § cm; b = '+B+' cm; c = '+C+' cm';
    prompt='Rozhodněte, zda je trojúhelník s uvedenými stranami pravoúhlý. Vyberte správné zdůvodnění.';diagram='check';
    correct=yes?'Ano; a² + b² = c²':'Ne; a² + b² > c²';
    wrong=yes?['Ne; a² + b² > c²','Ne; a² + b² < c²']:['Ano; a² + b² = c²','Ne; a² + b² < c²'];
    why=yes?['Sečtěte '+A+'² a '+B+'² a porovnejte s '+C+'². Součet není větší.','Sečtěte druhé mocniny kratších stran a porovnejte s '+C+'². Součet není menší.']:['Rovnost druhých mocnin neplatí. Sečtěte '+A+'² a '+B+'².','Porovnejte součet '+A+'² + '+B+'² s '+C+'². Součet nemůže být menší, když b = c.'];
    T('Nejdelší strana je kandidát na přeponu.','c = '+C+' cm');T('Porovnáme čtverce.',A+'² + '+B+'² = '+S+'; '+C+'² = '+H);break;}
   case 5:{
    const S=sq(N)+sq(b);f='a = § cm; b = '+b+' cm';prompt='Obdélníková mozaika má uvedené rozměry. Vypočítejte délku úhlopříčky u.'+round;diagram='rect';
    answers(root(S),N+b,N*b,'Úhlopříčka je přepona, nikoli součet rozměrů. Použijte '+N+'² + '+b+'².','Součin rozměrů je obsah obdélníku, ne délka úhlopříčky.');hyp(N,b,'u');break;}
   case 6:{
    f='a = § cm';prompt='Vypočítejte úhlopříčku u čtverce.'+round;diagram='square';
    answers(root(2*sq(N)),2*N,N,'Dvě strany délky '+N+' cm tvoří odvěsny. Nestačí je sečíst.','Úhlopříčka není stejně dlouhá jako strana. Započítejte oba čtverce odvěsen.');
    T('Obě odvěsny mají délku a.','u² = a² + a² = 2a²');T('Dosadíme délku strany.','u² = 2 · '+N+'² = '+2*sq(N));T('Odmocníme.','u = '+N+'√(2) ≈ '+unit(root(2*sq(N))));break;}
   case 7:{
    const h=N+k,D=sq(h)-sq(N);f='d = § m; L = '+h+' m';prompt='Žebřík délky L se opírá o svislou stěnu. Jeho pata je ve vzdálenosti d od stěny. Vypočítejte výšku v, do které žebřík sahá. Zaokrouhlete na setiny metru.';diagram='ladder';
    answers(root(D),h-N,root(sq(h)+sq(N)),'Rozdíl délek není výška. Žebřík tvoří přeponu: odečtěte '+h+'² − '+N+'².','Žebřík je přepona, proto musíte čtverec vzdálenosti odečíst, ne přičíst.','m');
    T('Stěna a podlaha svírají pravý úhel.','L² = d² + v²');T('Vyjádříme výšku.','v² = '+h+'² − '+N+'² = '+D);T('Odmocníme.','v = √('+D+') ≈ '+unit(root(D),'m'));break;}
   case 8:{
    const a=N+k,half=N/2,D=sq(a)-sq(half);
    f='z = § cm; r = '+a+' cm';prompt='Rovnoramenný trojúhelník má základnu z a rameno r. Vypočítejte výšku v na základnu.'+round;diagram='iso';
    answers(root(D),root(sq(a)-sq(N)),root(sq(a)+sq(half)),'Výška půlí základnu. Od čtverce ramene odečtěte čtverec '+fmt(half)+', nikoli '+N+'.','Rameno je přepona vzniklého pravoúhlého trojúhelníku. Čtverce se odečítají.');
    T('Výška půlí základnu.','z/2 = '+fmt(half)+' cm');T('Použijeme Pythagorovu větu.','v² = r² − (z/2)²');T('Dosadíme a odmocníme.','v = √('+a+'² − ('+fmt(half)+')²) ≈ '+unit(root(D)));break;}
   case 9:{
    const x=N+k,y=b+2,S=sq(x)+sq(y);f='A = (−§; −2); B = ('+k+'; '+b+')';prompt='Vypočítejte vzdálenost d bodů A a B v jednotkách souřadnicové soustavy. Zaokrouhlete na setiny.';diagram='coords';
    answers(root(S),x+y,root(sq(k-N)+sq(y)),'Vzdálenost po přímce není součet vodorovné a svislé vzdálenosti.','Při výpočtu rozdílu x souřadnic odečítáte záporné číslo: '+k+' − (−'+N+').','j.');
    T('Vypočteme rozdíly souřadnic.','Δx = '+k+' − (−'+N+') = '+x+'; Δy = '+b+' − (−2) = '+y);T('Použijeme Pythagorovu větu.','d² = '+x+'² + '+y+'² = '+S);T('Odmocníme.','d = √('+S+') ≈ '+unit(root(S),'j.'));break;}
   case 10:{
    const h=k+4,S=sq(N)+sq(b),D=S+sq(h);f='a = § cm; b = '+b+' cm; c = '+h+' cm';prompt='Vypočítejte délku tělesové úhlopříčky u kvádru.'+round;diagram='cuboid';
    answers(root(D),root(S),root(S)+h,'Spočítali jste jen úhlopříčku podstavy. Přidejte čtverec výšky '+h+' cm.','Úhlopříčka podstavy a výška jsou odvěsny dalšího trojúhelníku, nikoli délky k prostému sečtení.');
    T('Nejprve úhlopříčka podstavy.','d² = '+N+'² + '+b+'² = '+S);T('Podstavová úhlopříčka a výška tvoří další pravoúhlý trojúhelník.','u² = d² + c² = '+S+' + '+h+'² = '+D);T('Odmocníme.','u = √('+D+') ≈ '+unit(root(D)));break;}
   case 11:{
    const a=N+k,D=sq(a)-sq(N);f='a = § cm; c = '+a+' cm';prompt='Stavitel zapsal b = c − a. Opravte jeho postup a vypočítejte odvěsnu b.'+round;diagram='leg';
    answers(root(D),a-N,D,'Stavitel odečetl délky místo jejich druhých mocnin. Použijte '+a+'² − '+N+'².','Spočítali jste b². Délku b získáte odmocněním rozdílu.');leg(N,a);break;}
   case 12:{
    const a=N+b,r=b+k,D=sq(r)-sq(b),v=root(D),R=(a+N)*v/2;
    f='a = '+a+' cm; c = § cm; r = '+r+' cm';prompt='Pravoúhlý lichoběžník má rovnoběžné základny a, c a šikmé rameno r. Vypočítejte obsah S lichoběžníku. Výsledek zaokrouhlete na setiny cm², mezivýsledky nezaokrouhlujte.';diagram='trap';
    answers(R,(a+N)*r/2,(a+N)*v,'Šikmé rameno není výška. Nejdříve určete výšku z rozdílu základen a ramene.','Obsah lichoběžníku je polovina součinu součtu základen a výšky. Chybí dělení dvěma.','cm²');
    T('Rozdíl základen je vodorovná odvěsna.','a − c = '+a+' − '+N+' = '+b+' cm');T('Výška je druhá odvěsna.','v² = '+r+'² − '+b+'² = '+D);T('Použijeme vzorec pro obsah.','S = (a + c) · v / 2');T('Dosadíme přesnou výšku bez předčasného zaokrouhlení.','S = ('+a+' + '+N+') · √('+D+') / 2 ≈ '+unit(R,'cm²'));break;}
  }
  T('Výsledek',correct);c.formula=f.replace('§',String(N));c.prompt=prompt;c.steps=steps;c.diagram=diagram;c.diagramSvg=geometrySvg(diagram,c.formula);
  if(obs){const masked=f.replace('§','▢');c.observation={...obs,masked,maskedPrompt:prompt,maskedDiagramSvg:geometrySvg(diagram,masked)};}
  let j=0;for(const opt of c.options){if(opt.correct)opt.answer=correct;else{opt.answer=wrong[j];out[opt.to].answer=wrong[j];out[opt.to].explanation=why[j++];}}
  if(new Set(c.options.map(o=>o.answer)).size!==3||!f.includes('§'))throw Error('Neplatné možnosti');
 }
 return out;
}
