/* CHRONOS – generátor úloh */
const baseCards={"1":{"id":1,"parent":13},"2":{"id":2,"parent":11},"3":{"id":3,"parent":18},"4":{"id":4,"system":2,"title":"Inventura součástek","category":"Prvočíselné činitele","options":[{"to":13,"correct":true},{"to":7,"correct":false},{"to":28,"correct":false}],"position":2},"5":{"id":5,"system":7,"title":"Signální zvony","category":"Slovní úloha","options":[{"to":33,"correct":false},{"to":16,"correct":true},{"to":12,"correct":false}],"position":7},"6":{"id":6,"parent":13},"7":{"id":7,"parent":4},"8":{"id":8,"parent":32},"9":{"id":9,"parent":18},"10":{"id":10,"system":6,"title":"Tři číselníky","category":"Největší společný dělitel","options":[{"to":30,"correct":false},{"to":36,"correct":false},{"to":5,"correct":true}],"position":6},"11":{"id":11,"system":4,"title":"Zámek se dvěma klíči","category":"Největší společný dělitel","options":[{"to":21,"correct":false},{"to":32,"correct":true},{"to":2,"correct":false}],"position":4},"12":{"id":12,"parent":5},"13":{"id":13,"system":3,"title":"Dvojitý převod","category":"Nejmenší společný násobek","options":[{"to":6,"correct":false},{"to":11,"correct":true},{"to":1,"correct":false}],"position":3},"14":{"id":14,"system":12,"title":"Poslední synchronizace","category":"Slovní úloha","options":[{"to":34,"correct":true},{"to":19,"correct":false},{"to":25,"correct":false}],"position":12},"15":{"id":15,"parent":16},"16":{"id":16,"system":8,"title":"Bedny v dílně","category":"Slovní úloha","options":[{"to":18,"correct":true},{"to":15,"correct":false},{"to":20,"correct":false}],"position":8},"17":{"id":17,"parent":32},"18":{"id":18,"system":9,"title":"Ocelové lišty","category":"Slovní úloha","options":[{"to":3,"correct":false},{"to":9,"correct":false},{"to":23,"correct":true}],"position":9},"19":{"id":19,"parent":14},"20":{"id":20,"parent":16},"21":{"id":21,"parent":11},"22":{"id":22,"parent":23},"23":{"id":23,"system":10,"title":"Chybný výpočet","category":"Oprava chyby","options":[{"to":26,"correct":false},{"to":22,"correct":false},{"to":35,"correct":true}],"position":10},"24":{"id":24,"parent":35},"25":{"id":25,"parent":14},"26":{"id":26,"parent":23},"27":{"id":27,"parent":34},"28":{"id":28,"parent":4},"29":{"id":29,"parent":34},"30":{"id":30,"parent":10},"31":{"id":31,"parent":35},"32":{"id":32,"system":5,"title":"Trojitý převod","category":"Nejmenší společný násobek","options":[{"to":8,"correct":false},{"to":17,"correct":false},{"to":10,"correct":true}],"position":5},"33":{"id":33,"parent":5},"34":{"id":34,"system":1,"title":"Rozborka soukolí","category":"Rozklad na prvočísla","options":[{"to":29,"correct":false},{"to":4,"correct":true},{"to":27,"correct":false}],"position":1},"35":{"id":35,"system":11,"title":"Kontrola klíčů","category":"Společní dělitelé","options":[{"to":31,"correct":false},{"to":24,"correct":false},{"to":14,"correct":true}],"position":11},"36":{"id":36,"parent":10}};

function cf(n){const f=[];for(let p=2;p*p<=n;p++)while(n%p===0){f.push(p);n/=p;}if(n>1)f.push(n);return f;}
function cg(a,b){while(b)[a,b]=[b,a%b];return a;}
function cl(a,b){return a/cg(a,b)*b;}
function product(a){return a.reduce((x,y)=>x*y,1);}
function factors(a){return a.join(' · ')||'1';}
function variantCards(seed,config=activeEnv){
 const assigned=envAssignments(seed,config),out=JSON.parse(JSON.stringify(baseCards));
 for(const c of Object.values(out).filter(c=>c.system)){
 let z=(Number(seed)^Math.imul(c.system,0x9e3779b9))>>>0;
 const rand=()=>{z=(z+0x6D2B79F5)>>>0;let t=z;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
 const pick=a=>a[Math.floor(rand()*a.length)],obs=assigned[c.system],N=obs?.count??pick([12,18,20,24,28,30,36,40,42,45,48,54,60,72]);
 const pool=[12,15,18,20,24,28,30,36,40,42,45,48,54,60,72,84,90,96];
 const related=pool.filter(x=>x!==N&&cg(x,N)>1&&N%x!==0&&x%N!==0);
 const b=pick(related.length?related:pool.filter(x=>x!==N));
 const other=pool.filter(x=>x!==b&&x!==N&&cg(cg(N,b),x)>1&&cl(N,b)%x!==0);
 const d=pick(other.length?other:pool.filter(x=>x!==b&&x!==N));
 let f,prompt,correct,wrong,why,steps=[];
 const T=(label,formula)=>steps.push({label,formula:String(formula)});
 function choose(r,errors,u=''){
  const fmt=v=>String(v)+(u?' '+u:'');correct=fmt(r);wrong=[];why=[];const seen=new Set([correct]);
  for(const [v,e] of errors){if(v==null||seen.has(fmt(v))||(typeof v==='number'&&(!Number.isSafeInteger(v)||v<1)))continue;seen.add(fmt(v));wrong.push(fmt(v));why.push(e);if(wrong.length===2)break;}
  if(wrong.length!==2)throw Error('Nejednoznačné možnosti '+seed+'/'+c.system+'/'+N);
 }
 function solve(xs,isL,u='',priority=''){
  const g=xs.reduce(cg),l=xs.reduce(cl),r=isL?l:g,prod=product(xs),sum=xs.reduce((a,b)=>a+b,0),min=Math.min(...xs),max=Math.max(...xs);
  const ps=[...new Set(xs.flatMap(cf))].sort((a,b)=>a-b);
  const parts=ps.flatMap(p=>{const counts=xs.map(n=>cf(n).filter(q=>q===p).length);return Array(isL?Math.max(...counts):Math.min(...counts)).fill(p);});
  const distinct=product([...new Set(parts)]);
  const commonMax=product(ps.flatMap(p=>{const counts=xs.map(n=>cf(n).filter(q=>q===p).length);return Array(Math.min(...counts)>0?Math.max(...counts):0).fill(p);}));
  const pair=xs.length===3?xs.slice(0,2).reduce(isL?cl:cg):null;
  const sumError=[sum,'Sečetli jste hodnoty '+xs.join(' + ')+'. Dělitelnost nelze určit sčítáním. Rozložte čísla na prvočinitele.'];
  const pairError=[pair,'Zohlednili jste jen první dvě čísla '+xs.slice(0,2).join(' a ')+'. Ověřte dělitelnost i vzhledem k třetímu číslu '+xs[2]+'.'];
  const errors=isL?[
   [prod,'Vynásobili jste všechna čísla ('+factors(xs)+'). Společné prvočinitele se tím mohou započítat vícekrát. Porovnejte jejich nejvyšší počty výskytů.'],
   [g,'Určili jste největší společný dělitel místo nejmenšího společného násobku. Hledaná hodnota musí být dělitelná každým z čísel '+xs.join(', ')+'.'],
   [distinct,'Každé prvočíslo jste započítali pouze jednou. Musí být zastoupeno tolikrát, kolikrát se nejvíce vyskytuje v některém rozkladu.'],
   [max,'Vybrali jste největší zadané číslo. Ověřte, zda je dělitelné všemi zadanými čísly.'],sumError,
   [2*l,'Našli jste společný násobek, ale ne nejmenší. Vydělte svůj výsledek dvěma a ověřte dělitelnost všemi čísly.']
  ]:[
   [l,'Určili jste nejmenší společný násobek místo největšího společného dělitele. Hledaná hodnota musí dělit všechna čísla '+xs.join(', ')+' beze zbytku.'],
   [min,'Vybrali jste nejmenší zadané číslo. Musí ale dělit i všechna ostatní čísla beze zbytku.'],
   [distinct,'Společné prvočinitele jste započítali jen jednou. Zahrňte i jejich opakování, pokud jsou ve všech rozkladech.'],
   [1,'Číslo 1 sice dělí všechna čísla, ale nemusí být největším společným dělitelem. Hledejte další společné prvočinitele.'],
   [max,'Vybrali jste největší zadané číslo, ale hledaný dělitel nesmí být větší než nejmenší z nich.'],sumError
  ];
  if(isL){const e=errors.splice(2,1)[0];errors.splice(1,0,e);}else{errors.unshift([commonMax,'Ze společných prvočísel jste vzali nejvyšší počty výskytů. U společného dělitele je nutné vzít nejnižší počty, aby výsledek dělil každé číslo.']);}
  if(xs.length===3)errors.unshift(pairError);
  if(priority==='sum')errors.unshift(sumError);
  choose(r,errors,u);
  for(const n of xs)T(n===1?'Číslo 1 nemá prvočinitele.':'Rozložíme číslo '+n+' na prvočísla.',n+' = '+factors(cf(n)));
  T(isL?'Pro každé prvočíslo vezmeme nejvyšší počet jeho výskytů.':'Vezmeme pouze společné prvočinitele s nejnižším počtem výskytů.',factors(parts)+' = '+r);
  T(isL?'Ověříme dělitelnost výsledku všemi zadanými čísly.':'Ověříme, že výsledek dělí všechna zadaná čísla.',xs.map(n=>isL?r+' : '+n+' = '+r/n:n+' : '+r+' = '+n/r).join('; '));
 }
 switch(c.system){
 case 1:{
  const m=obs?N*6:N,fs=cf(m),group=[fs[0]*fs[1],...fs.slice(2)].sort((a,b)=>a-b);
  f=obs?'§ · 6':'§';prompt=obs?'Rozložte hodnotu uvedeného součinu na prvočísla. Vyberte úplný prvočíselný rozklad.':'Rozložte zadané číslo na prvočísla. Vyberte úplný prvočíselný rozklad.';
  choose(factors(fs),[[factors(group),'Součin je správný, ale '+fs[0]*fs[1]+' není prvočíslo. Rozložte i složené činitele.'],[factors(fs.slice(1)),'Chybí jeden činitel '+fs[0]+'. Vynásobte všechny uvedené činitele a porovnejte výsledek s '+m+'.']]);
  if(obs)T('Nejprve určíme rozkládané číslo.',N+' · 6 = '+m);let v=m;for(const p of fs){T('Dělíme prvočíslem '+p+'.',v+' : '+p+' = '+v/p);v/=p;}break;}
 case 2:{
  const m=obs?N*12:N,fs=cf(m);f=obs?'§ · 12':'§';prompt='Kolik prvočísel je v úplném rozkladu '+(obs?'hodnoty součinu':'zadaného čísla')+'? Opakující se prvočísla počítejte pokaždé.';
  choose(fs.length,[[new Set(fs).size,'Počítali jste jen různá prvočísla. Každý opakovaný činitel, například 2, se počítá znovu.'],[fs.length-1,'V rozkladu jste jeden prvočíselný činitel vynechali nebo dva spojili do složeného čísla. Dělte prvočísly až do podílu 1.'],[fs.length+1,'Započítali jste i číslo 1 na konci rozkladu. Jednička není prvočíslo.']]);
  if(obs)T('Vypočítáme součin.',N+' · 12 = '+m);T('Rozložíme na prvočísla.',m+' = '+factors(fs));T('Spočítáme všechny činitele včetně opakování.',fs.length);break;}
 case 3:f='§; '+b;prompt='Určete nejmenší společný násobek obou čísel.';solve([N,b],true);break;
 case 4:f='§; '+b;prompt='Určete největší společný dělitel obou čísel.';solve([N,b],false);break;
 case 5:f='§; '+b+'; '+d;prompt='Určete nejmenší společný násobek všech tří čísel.';solve([N,b,d],true);break;
 case 6:f='§; '+b+'; '+d;prompt='Určete největší společný dělitel všech tří čísel.';solve([N,b,d],false);break;
 case 7:f='a = §; b = '+b;prompt='Dva zvony se rozezní současně. První zvoní každých a minut, druhý každých b minut. Za kolik minut se znovu rozezní současně poprvé?';T('Hledaný čas musí být násobkem obou intervalů.','a = '+N+'; b = '+b);solve([N,b],true,'min');break;
 case 8:f='a = §; b = '+b;prompt='V dílně je a mosazných a b ocelových koleček. Rozdělte všechna do co největšího počtu stejných sad. V každé sadě musí být stejný počet mosazných i stejný počet ocelových koleček jako v ostatních sadách. Kolik sad vytvoříte?';T('Počet sad musí dělit oba počty beze zbytku.','a = '+N+'; b = '+b);solve([N,b],false);break;
 case 9:f='a = §; b = '+b+'; c = '+d;prompt='Tři lišty mají délky a, b a c centimetrů. Rozřežte všechny na stejně dlouhé kusy bez zbytků, ztrátu řezem zanedbejte. Jak dlouhý může být nejdelší kus?';T('Délka kusu musí dělit všechny tři délky beze zbytku.','a = '+N+'; b = '+b+'; c = '+d);solve([N,b,d],false,'cm');break;
 case 10:f='a = §; b = '+b;prompt='Učeň tvrdí, že nejmenší společný násobek dvou čísel se vždy získá jejich sečtením. Opravte jeho postup a určete správný výsledek.';solve([N,b],true,'','sum');break;
 case 11:{
  f='§; '+b;prompt='Kolik různých kladných společných dělitelů mají uvedená čísla? Počítejte i číslo 1.';
  const g=cg(N,b),ds=Array.from({length:g},(_,i)=>i+1).filter(x=>g%x===0);
  choose(ds.length,[[g,'Určili jste největší společný dělitel, nikoli počet všech společných dělitelů. Vypište kladné dělitele čísla '+g+'.'],[ds.length-1,'V seznamu jste vynechali číslo 1. Patří mezi společné dělitele každých dvou kladných celých čísel.'],[ds.length+1,'Započítali jste navíc nulu. Nulou nelze dělit.'],[cf(g).length,'Počítali jste prvočinitele místo všech různých kladných dělitelů.'],[b,'Zaměnili jste počet dělitelů za druhé zadané číslo. Vypište společné dělitele a spočítejte je.']]);
  T('Společné dělitele hledáme mezi děliteli největšího společného dělitele.','D('+N+'; '+b+') = '+g);T('Vypíšeme jeho kladné dělitele.',ds.join('; '));T('Spočítáme je.',ds.length);break;}
 case 12:f='a = §; b = '+b+'; c = '+d;prompt='Tři kontrolky právě blikly současně. První bliká každých a sekund, druhá každých b sekund a třetí každých c sekund. Za kolik sekund opět poprvé bliknou všechny současně?';T('Hledaný čas musí být násobkem všech tří intervalů.','a = '+N+'; b = '+b+'; c = '+d);solve([N,b,d],true,'s');break;
 }
 T('Výsledek',correct);c.formula=f.replace('§',String(N));c.prompt=prompt;c.steps=steps;
 if(obs)c.observation={...obs,masked:f.replace('§','▢'),maskedPrompt:prompt};
 let j=0;for(const opt of c.options){if(opt.correct)opt.answer=correct;else{opt.answer=wrong[j];out[opt.to].answer=wrong[j];out[opt.to].explanation=why[j++];}}
 if(new Set(c.options.map(o=>o.answer)).size!==3||!f.includes('§'))throw Error('Neplatné možnosti');
 }
 return out;
}
