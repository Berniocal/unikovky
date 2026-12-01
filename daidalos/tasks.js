
/* Schematic geometric drawings, identical in mobile and print. Labels contain no hidden school counts. */
function geometrySvg(kind){
 const line=(x1,y1,x2,y2,dash=false)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"'+(dash?' stroke-dasharray="4 3"':'')+'/>';
 const poly=(points)=>'<polygon points="'+points+'" fill="#f3f0e5"/>';
 const txt=(x,y,s)=>'<text x="'+x+'" y="'+y+'" stroke="none" fill="#26343c" font-size="12" font-family="Arial,sans-serif">'+s+'</text>';
 const right=(x,y)=>'<path d="M'+(x+10)+' '+y+' v-10 h-10" fill="none"/>';
 let b='';
 switch(kind){
 case 'hyp':case 'leg':
 b=poly('45,91 45,17 180,91')+right(45,91)+txt(32,105,'C')+txt(31,16,'A')+txt(185,101,'B')+txt(105,106,'a')+txt(29,55,'b')+txt(117,48,'c');break;
 case 'rect':case 'square':{
 const x=kind==='square'?137:184;b=poly('45,17 '+x+',17 '+x+',91 45,91')+line(45,91,x,17)+right(45,91)+txt((45+x)/2,105,'a')+txt(28,57,kind==='square'?'a':'b')+txt((45+x)/2+7,49,'u');break;}
 case 'ladder':
 b=line(45,10,45,91)+line(30,91,210,91)+line(45,17,173,91)+right(45,91)+txt(29,54,'v')+txt(109,106,'d')+txt(111,47,'L');for(let i=1;i<7;i++){const t=i/7,x=45+128*t,y=17+74*t;b+=line(x-4,y+6,x+4,y-6);}break;
 case 'iso':
 b=poly('31,91 118,13 205,91')+line(118,13,118,91,true)+right(118,91)+txt(111,105,'z')+txt(65,48,'r')+txt(168,48,'r')+txt(123,60,'v');break;
 case 'coords':
 b=line(12,65,219,65)+line(112,6,112,106)+txt(218,60,'x')+txt(117,13,'y')+line(45,86,184,86,true)+line(184,86,184,22,true)+line(45,86,184,22)+right(174,86)+txt(34,99,'A')+txt(190,22,'B')+txt(103,97,'Δx')+txt(189,57,'Δy')+'<circle cx="45" cy="86" r="2.8" fill="#26343c"/><circle cx="184" cy="22" r="2.8" fill="#26343c"/>';break;
 case 'cuboid':
 b=poly('37,92 156,92 156,37 37,37')+'<path d="M37 37 L83 13 H202 L156 37 M156 92 L202 68 V13 M37 92 L83 68 H202 M83 68 V13" fill="none"/>'+line(37,92,202,68,true)+line(37,92,202,13)+txt(95,105,'a')+txt(182,87,'b')+txt(209,43,'c')+txt(126,46,'u');break;
 case 'trap':
 b=poly('35,91 206,91 151,18 35,18')+line(151,18,151,91,true)+right(35,91)+txt(111,105,'a')+txt(90,13,'c')+txt(184,48,'r')+txt(135,58,'v');break;
 default:return '';
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="114" viewBox="0 0 240 114" role="img" aria-label="Schematický geometrický nákres, není v měřítku" fill="none" stroke="#4c514b" stroke-width="1.5" stroke-linejoin="round">'+b+'</svg>';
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
    const S=sq(N)+sq(b);f='a = § cm; b = '+b+' cm';prompt='Vypočítejte délku přepony c.'+round;diagram='hyp';
    answers(root(S),N+b,S,'Přepona není součet délek odvěsen. Nejdříve sečtěte '+N+'² a '+b+'².','Výsledek '+S+' je druhá mocnina délky. Nezapomeňte odmocnit.');hyp(N,b);break;}
   case 2:{
    const h=N+k,D=sq(h)-sq(N);f='a = § cm; c = '+h+' cm';prompt='Vypočítejte délku odvěsny b.'+round;diagram='leg';
    answers(root(D),root(sq(h)+sq(N)),h-N,'Hledáte odvěsnu, nikoli přeponu. Od '+h+'² odečtěte '+N+'².','Rozdíl délek není délka odvěsny. Odečítejte jejich druhé mocniny a odmocněte.');leg(N,h);break;}
   case 3:{
    f='a = § cm; b = '+b+' cm';prompt='Pravý úhel je u vrcholu C. Který zápis správně vyjadřuje výpočet strany c?';diagram='hyp';
    correct='c = √('+N+'² + '+b+'²)';wrong=['c = √('+N+' + '+b+')','c = '+N+'² + '+b+'²'];
    why=['Pythagorova věta pracuje s druhými mocninami odvěsen, ne s jejich délkami. Umocněte '+N+' a '+b+'.','Součet čtverců dává c². Pro délku c je nutná odmocnina.'];
    T('Přepona je proti pravému úhlu C.','c² = a² + b²');T('Odmocníme obě strany rovnice.',correct);break;}
   case 4:{
    const yes=Number(seed)%2===0,A=yes?3*N:N,B=yes?4*N:N+1,C=yes?5*N:N+1,S=sq(A)+sq(B),H=sq(C);
    f=yes?'a = 3 · § cm; b = '+B+' cm; c = '+C+' cm':'a = § cm; b = '+B+' cm; c = '+C+' cm';
    prompt='Rozhodněte, zda je trojúhelník s uvedenými stranami pravoúhlý. Vyberte správné zdůvodnění.';
    correct=yes?'Ano; a² + b² = c²':'Ne; a² + b² > c²';
    wrong=yes?['Ne; a² + b² > c²','Ne; a² + b² < c²']:['Ano; a² + b² = c²','Ne; a² + b² < c²'];
    why=yes?['Sečtěte '+A+'² a '+B+'² a porovnejte s '+C+'². Součet není větší.','Sečtěte druhé mocniny kratších stran a porovnejte s '+C+'². Součet není menší.']:['Rovnost druhých mocnin neplatí. Sečtěte '+A+'² a '+B+'².','Porovnejte součet '+A+'² + '+B+'² s '+C+'². Součet nemůže být menší, když b = c.'];
    T('Nejdelší strana je kandidát na přeponu.','c = '+C+' cm');T('Porovnáme čtverce.',A+'² + '+B+'² = '+S+'; '+C+'² = '+H);break;}
   case 5:{
    const S=sq(N)+sq(b);f='a = § cm; b = '+b+' cm';prompt='Obdélníková mozaika má uvedené rozměry. Vypočítejte úhlopříčku u.'+round;diagram='rect';
    answers(root(S),N+b,N*b,'Úhlopříčka je přepona, nikoli součet rozměrů. Použijte '+N+'² + '+b+'².','Součin rozměrů je obsah obdélníku, ne délka úhlopříčky.');hyp(N,b,'u');break;}
   case 6:{
    f='a = § cm';prompt='Vypočítejte úhlopříčku u čtverce.'+round;diagram='square';
    answers(root(2*sq(N)),2*N,N,'Dvě strany délky '+N+' cm tvoří odvěsny. Nestačí je sečíst.','Úhlopříčka není stejně dlouhá jako strana. Započítejte oba čtverce odvěsen.');
    T('Obě odvěsny mají délku a.','u² = a² + a² = 2a²');T('Dosadíme délku strany.','u² = 2 · '+N+'² = '+2*sq(N));T('Odmocníme.','u = '+N+'√(2) ≈ '+unit(root(2*sq(N))));break;}
   case 7:{
    const h=N+k,D=sq(h)-sq(N);f='d = § m; L = '+h+' m';prompt='Žebřík délky L se opírá o svislou stěnu. Jeho pata je ve vzdálenosti d od stěny. Jak vysoko sahá? Na setiny m.';diagram='ladder';
    answers(root(D),h-N,root(sq(h)+sq(N)),'Rozdíl délek není výška. Žebřík tvoří přeponu: odečtěte '+h+'² − '+N+'².','Žebřík je přepona, proto musíte čtverec vzdálenosti odečíst, ne přičíst.','m');
    T('Stěna a podlaha svírají pravý úhel.','L² = d² + v²');T('Vyjádříme výšku.','v² = '+h+'² − '+N+'² = '+D);T('Odmocníme.','v = √('+D+') ≈ '+unit(root(D),'m'));break;}
   case 8:{
    const a=N+k,half=N/2,D=sq(a)-sq(half);
    f='z = § cm; r = '+a+' cm';prompt='Rovnoramenný trojúhelník má základnu z a rameno r. Vypočítejte výšku v na základnu.'+round;diagram='iso';
    answers(root(D),root(sq(a)-sq(N)),root(sq(a)+sq(half)),'Výška půlí základnu. Od čtverce ramene odečtěte čtverec '+fmt(half)+', nikoli '+N+'.','Rameno je přepona vzniklého pravoúhlého trojúhelníku. Čtverce se odečítají.');
    T('Výška půlí základnu.','z/2 = '+fmt(half)+' cm');T('Použijeme Pythagorovu větu.','v² = r² − (z/2)²');T('Dosadíme a odmocníme.','v = √('+a+'² − ('+fmt(half)+')²) ≈ '+unit(root(D)));break;}
   case 9:{
    const x=N+k,y=b+2,S=sq(x)+sq(y);f='A = (−§; −2); B = ('+k+'; '+b+')';prompt='Vypočítejte vzdálenost bodů A a B v jednotkách souřadnicové soustavy. Zaokrouhlete na setiny.';diagram='coords';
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
    f='a = '+a+' cm; c = § cm; r = '+r+' cm';prompt='Pravoúhlý lichoběžník má rovnoběžné základny a, c a šikmé rameno r. Vypočítejte obsah S na setiny cm². Mezivýsledky nezaokrouhlujte.';diagram='trap';
    answers(R,(a+N)*r/2,(a+N)*v,'Šikmé rameno není výška. Nejdříve určete výšku z rozdílu základen a ramene.','Obsah lichoběžníku je polovina součinu součtu základen a výšky. Chybí dělení dvěma.','cm²');
    T('Rozdíl základen je vodorovná odvěsna.','a − c = '+a+' − '+N+' = '+b+' cm');T('Výška je druhá odvěsna.','v² = '+r+'² − '+b+'² = '+D);T('Použijeme vzorec pro obsah.','S = (a + c) · v / 2');T('Dosadíme přesnou výšku bez předčasného zaokrouhlení.','S = ('+a+' + '+N+') · √('+D+') / 2 ≈ '+unit(R,'cm²'));break;}
  }
  T('Výsledek',correct);c.formula=f.replace('§',String(N));c.prompt=prompt;c.steps=steps;c.diagram=diagram;c.diagramSvg=geometrySvg(diagram);
  if(obs)c.observation={...obs,masked:f.replace('§','▢'),maskedPrompt:prompt};
  let j=0;for(const opt of c.options){if(opt.correct)opt.answer=correct;else{opt.answer=wrong[j];out[opt.to].answer=wrong[j];out[opt.to].explanation=why[j++];}}
  if(new Set(c.options.map(o=>o.answer)).size!==3||!f.includes('§'))throw Error('Neplatné možnosti');
 }
 return out;
}
