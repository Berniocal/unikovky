/* CHRONOS – generátor úloh */
const baseCards={"1":{"id":1,"parent":13},"2":{"id":2,"parent":11},"3":{"id":3,"parent":18},"4":{"id":4,"system":2,"title":"Inventura součástek","category":"Všichni dělitelé","options":[{"to":13,"correct":true},{"to":7,"correct":false},{"to":28,"correct":false}],"position":2},"5":{"id":5,"system":7,"title":"Signální zvony","category":"Slovní úloha","options":[{"to":33,"correct":false},{"to":16,"correct":true},{"to":12,"correct":false}],"position":7},"6":{"id":6,"parent":13},"7":{"id":7,"parent":4},"8":{"id":8,"parent":32},"9":{"id":9,"parent":18},"10":{"id":10,"system":6,"title":"Tři číselníky","category":"Největší společný dělitel","options":[{"to":30,"correct":false},{"to":36,"correct":false},{"to":5,"correct":true}],"position":6},"11":{"id":11,"system":4,"title":"Zámek se dvěma klíči","category":"Největší společný dělitel","options":[{"to":21,"correct":false},{"to":32,"correct":true},{"to":2,"correct":false}],"position":4},"12":{"id":12,"parent":5},"13":{"id":13,"system":3,"title":"Dvojitý převod","category":"Nejmenší společný násobek","options":[{"to":6,"correct":false},{"to":11,"correct":true},{"to":1,"correct":false}],"position":3},"14":{"id":14,"system":12,"title":"Poslední synchronizace","category":"Slovní úloha","options":[{"to":34,"correct":true},{"to":19,"correct":false},{"to":25,"correct":false}],"position":12},"15":{"id":15,"parent":16},"16":{"id":16,"system":8,"title":"Bedny v dílně","category":"Slovní úloha","options":[{"to":18,"correct":true},{"to":15,"correct":false},{"to":20,"correct":false}],"position":8},"17":{"id":17,"parent":32},"18":{"id":18,"system":9,"title":"Ocelové lišty","category":"Slovní úloha","options":[{"to":3,"correct":false},{"to":9,"correct":false},{"to":23,"correct":true}],"position":9},"19":{"id":19,"parent":14},"20":{"id":20,"parent":16},"21":{"id":21,"parent":11},"22":{"id":22,"parent":23},"23":{"id":23,"system":10,"title":"Chybný výpočet","category":"Oprava chyby","options":[{"to":26,"correct":false},{"to":22,"correct":false},{"to":35,"correct":true}],"position":10},"24":{"id":24,"parent":35},"25":{"id":25,"parent":14},"26":{"id":26,"parent":23},"27":{"id":27,"parent":34},"28":{"id":28,"parent":4},"29":{"id":29,"parent":34},"30":{"id":30,"parent":10},"31":{"id":31,"parent":35},"32":{"id":32,"system":5,"title":"Trojitý převod","category":"Nejmenší společný násobek","options":[{"to":8,"correct":false},{"to":17,"correct":false},{"to":10,"correct":true}],"position":5},"33":{"id":33,"parent":5},"34":{"id":34,"system":1,"title":"Rozborka soukolí","category":"Rozklad na prvočísla","options":[{"to":29,"correct":false},{"to":4,"correct":true},{"to":27,"correct":false}],"position":1},"35":{"id":35,"system":11,"title":"Kontrola klíčů","category":"Počet dělitelů","options":[{"to":31,"correct":false},{"to":24,"correct":false},{"to":14,"correct":true}],"position":11},"36":{"id":36,"parent":10}};

function cf(n){const f=[];for(let p=2;p*p<=n;p++)while(n%p===0){f.push(p);n/=p;}if(n>1)f.push(n);return f;}
function cg(a,b){while(b)[a,b]=[b,a%b];return a;}
function cl(a,b){return a/cg(a,b)*b;}
function product(a){return a.reduce((x,y)=>x*y,1);}
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
function factors(a){return [...new Set(a)].sort((x,y)=>x-y).map(p=>{const e=a.filter(q=>q===p).length;return String(p)+(e>1?String(e).split('').map(d=>SUP[Number(d)]).join(''):'');}).join(' · ')||'1';}
function divisors(n){const ds=[];for(let i=1;i*i<=n;i++)if(n%i===0){ds.push(i);if(i*i!==n)ds.push(n/i);}return ds.sort((a,b)=>a-b);}
function divisorSet(ds){return '{'+ds.join('; ')+'}';}
function setErrors(n){const ds=divisors(n),ps=[...new Set(cf(n))],err=[];
 for(const d of ds.filter(x=>x>1&&x<n))for(const p of ps){
 const v=d*p;if(v>=n||n%v===0)continue;
 const wrong=ds.map(x=>x===d?v:x).sort((a,b)=>a-b);
 err.push([divisorSet(wrong),'Místo dělitele '+d+' jste uvedli '+v+' (vynásobili jste jej číslem '+p+'). Číslo '+v+' ale nedělí '+n+' beze zbytku. Ověřte dělitele i jejich dvojice, jejichž součin je '+n+'.']);
 }
 return err;
}
function variantCards(seed,config=activeEnv){
 const assigned=envAssignments(seed,config),out=JSON.parse(JSON.stringify(baseCards));
 for(const c of Object.values(out).filter(c=>c.system)){
 let z=(Number(seed)^Math.imul(c.system,0x9e3779b9))>>>0;
 const rand=()=>{z=(z+0x6D2B79F5)>>>0;let t=z;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
 const pick=a=>a[Math.floor(rand()*a.length)],obs=assigned[c.system];
 const pool=[36,48,54,60,72,84,90,96,108,120,126,132,144,150,168,180,192,198,210,216,240,252,270,280,300,315,336,360,420];
 const school=obs?.count,modeD=[4,6,8,9].includes(c.system),triple=[5,6,9,12].includes(c.system);
 const baseN=pick(pool);
 // A school value is used directly whenever it supports a meaningful exercise.
 // Otherwise the stated extra quantity makes the input nontrivial; never change the observed count.
 let N=school??baseN;
 const pairs=n=>pool.filter(x=>x!==n&&cg(x,n)>=6&&n%x!==0&&x%n!==0);
 const thirds=(n,b)=>pool.filter(x=>x!==b&&x!==n&&cg(cg(n,b),x)>=6&&cg(cg(n,b),x)<cg(n,b)&&cl(n,b)%x!==0);
 const factorOK=n=>cf(n).length>=4&&new Set(cf(n)).size>=2;
 const setOK=n=>divisors(n).length>=6&&divisors(n).length<=12&&new Set(setErrors(n).map(e=>e[0])).size>=2;
 const countOK=n=>divisors(n).length>=8&&divisors(n).length<=24;
 const ok=n=>c.system===1?factorOK(n):c.system===2?setOK(n):c.system===11?countOK(n):pairs(n).some(b=>!triple||thirds(n,b).length>0);
 if(!ok(N)){if(obs){let off=1;while(!ok(N+off)&&off<1000)off++;if(!ok(N+off))throw Error('Nelze vytvořit netriviální školní úlohu');N+=off;}else N=pick(pool.filter(ok));}
 const extra=obs?N-school:0;
 const candidates=pairs(N).filter(b=>!triple||thirds(N,b).length>0);
 const b=candidates.length?pick(candidates):pick(pool.filter(x=>x!==N));
 const ds=thirds(N,b),d=ds.length?pick(ds):pick(pool.filter(x=>x!==b&&x!==N));
 const token='§';
 const first=extra?'('+token+' + '+extra+')':token;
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
   [prod,'Vynásobili jste všechna čísla ('+xs.join(' · ')+'). Společné prvočinitele se tím mohou započítat vícekrát. Porovnejte jejich nejvyšší počty výskytů.'],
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
  const plausible=[];
  for(const p of [...new Set(parts)]){
   plausible.push([r/p,'V rozkladu jste vynechali jeden prvočinitel '+p+'. Získali jste '+factors(cf(r/p))+' místo úplného součinu. Porovnejte počty výskytů čísla '+p+' v jednotlivých rozkladech.']);
   plausible.push([r*p,'V rozkladu jste započítali prvočinitel '+p+' o jedenkrát více. Váš součin je '+factors(cf(r*p))+'. Porovnejte počty výskytů čísla '+p+' v jednotlivých rozkladech.']);
  }
  if(isL)plausible.push(errors[2]);else{
   plausible.push([commonMax,'Ze společných prvočísel jste vzali nejvyšší počty výskytů. U společného dělitele je nutné vzít nejnižší počty. Porovnejte rozklady čísel '+xs.join(', ')+'.']);
   plausible.push(errors[2]);
   for(const p of [...new Set(parts)])for(const q of [...new Set(parts)])if(r%(p*q)===0&&r/(p*q)>1)plausible.push([r/(p*q),'Vynechali jste dva společné prvočinitele '+p+' a '+q+'. Zkontrolujte všechny společné činitele v rozkladech čísel '+xs.join(', ')+'.']);
  }
  const bounded=([v])=>v!=null&&v!==r&&(isL?v>=max:v<=min)&&v>=1;
  for(let i=plausible.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[plausible[i],plausible[j]]=[plausible[j],plausible[i]];}
  const preferred=[...(priority==='sum'?[sumError]:[]),...(xs.length===3&&bounded(pairError)?[pairError]:[]),...plausible.filter(e=>bounded(e)&&e[0]>1),...errors.filter(e=>bounded(e)&&e[0]>1),...plausible.filter(bounded),...errors.filter(bounded),...plausible,...errors];
  // Word problems specifically diagnose a wrong choice of mathematical method.
  // Reserve one distractor for the opposite operation, irrespective of size.
  const contextHint={
   7:'Zvolili jste NSD intervalů '+xs.join(' a ')+' minut, a proto vám vyšlo '+g+' minut. Zvon ale nemůže zazvonit dříve než po uplynutí svého intervalu. Hledejte první kladný čas, který je násobkem obou intervalů.',
   8:'Zvolili jste NSN počtů '+xs.join(' a ')+' koleček, tedy '+l+' sad. Nemůžete vytvořit více neprázdných stejných sad, než máte koleček méně početného druhu ('+min+'). Hledejte největší počet sad, kterým oba počty vydělíte beze zbytku.',
   9:'Zvolili jste NSN délek '+xs.join(', ')+' cm, a proto vám vyšlo '+l+' cm. Kus nemůže být delší než nejkratší lišta ('+min+' cm). Hledejte největší délku, která dělí všechny tři délky beze zbytku.',
   12:'Zvolili jste NSD intervalů '+xs.join(', ')+' sekund, tedy '+g+' sekund. Každá kontrolka musí nejprve dokončit svůj interval a případně jeho opakování. Hledejte první kladný čas, který je násobkem všech tří intervalů.'
  }[c.system];
  const swapped=[isL?g:l,contextHint];
  choose(r,contextHint?[swapped,...preferred]:preferred,u);
  for(const n of xs)T(n===1?'Číslo 1 nemá prvočinitele.':'Rozložíme číslo '+n+' na prvočísla.',n+' = '+factors(cf(n)));
  T(isL?'Pro každé prvočíslo vezmeme nejvyšší počet jeho výskytů.':'Vezmeme pouze společné prvočinitele s nejnižším počtem výskytů.',factors(parts)+' = '+r);
  T(isL?'Ověříme dělitelnost výsledku všemi zadanými čísly.':'Ověříme, že výsledek dělí všechna zadaná čísla.',xs.map(n=>isL?r+' : '+n+' = '+r/n:n+' : '+r+' = '+n/r).join('; '));
 }
 switch(c.system){
 case 1:{
  const m=pick(pool.filter(x=>x!==N&&factorOK(x))),fa=cf(N),fb=cf(m);
  const pair=(a,b)=>factors(a)+'; '+factors(b);
  const pa=fa.find(p=>fa.filter(q=>q===p).length>1)||fa[0],pb=fb.find(p=>fb.filter(q=>q===p).length>1)||fb[0];
  const aPlus=[...fa,pa],bPlus=[...fb,pb];
  f=first+'; '+m;prompt='Rozložte obě čísla na prvočísla. Vyberte dvojici rozkladů ve stejném pořadí, opakované činitele zapište mocninou.';
  choose(pair(fa,fb),[[pair(aPlus,fb),'V prvním rozkladu jste prvočinitel '+pa+' započítali o jedenkrát více. Součin je proto '+N*pa+' místo '+N+'. Zkontrolujte exponent.'],[pair(fa,bPlus),'Ve druhém rozkladu jste prvočinitel '+pb+' započítali o jedenkrát více. Součin je proto '+m*pb+' místo '+m+'. Zkontrolujte exponent.']]);
  for(const n of [N,m]){let v=n;for(const p of cf(n)){T('Dělíme prvočíslem '+p+'.',v+' : '+p+' = '+v/p);v/=p;}T('Opakované činitele zapíšeme mocninou.',n+' = '+factors(cf(n)));}
  break;}
 case 2:{
  const ds=divisors(N);f=first;prompt='Určete množinu všech kladných dělitelů zadaného čísla.';
  choose(divisorSet(ds),setErrors(N));
  T('Rozložíme číslo na prvočísla.',N+' = '+factors(cf(N)));
  for(const a of ds.filter(a=>a<=N/a))T('Najdeme dvojici dělitelů se součinem '+N+'.',a+' · '+N/a+' = '+N);
  T('Všechny kladné dělitele seřadíme.',divisorSet(ds));break;}
 case 3:f=first+'; '+b;prompt='Určete nejmenší společný násobek obou čísel.';solve([N,b],true);break;
 case 4:f=first+'; '+b;prompt='Určete největší společný dělitel obou čísel.';solve([N,b],false);break;
 case 5:f=first+'; '+b+'; '+d;prompt='Určete nejmenší společný násobek všech tří čísel.';solve([N,b,d],true);break;
 case 6:f=first+'; '+b+'; '+d;prompt='Určete největší společný dělitel všech tří čísel.';solve([N,b,d],false);break;
 case 7:f='';prompt='Dva zvony se rozezněly současně. První zvoní každých '+first+' minut, druhý každých '+b+' minut. Za kolik minut se znovu rozezní současně poprvé?';T('Hledaný čas musí být násobkem obou intervalů.',N+'; '+b);solve([N,b],true,'min');break;
 case 8:f='';prompt='V dílně je '+first+' mosazných a '+b+' ocelových koleček. Rozdělte všechna do co největšího počtu stejných sad. V každé sadě musí být stejný počet mosazných i stejný počet ocelových koleček jako v ostatních sadách. Kolik sad vytvoříte?';T('Počet sad musí dělit oba počty beze zbytku.',N+'; '+b);solve([N,b],false);break;
 case 9:f='';prompt='Tři ocelové lišty měří '+first+' cm, '+b+' cm a '+d+' cm. Rozřežte všechny na stejně dlouhé kusy bez zbytků, ztrátu řezem zanedbejte. Jak dlouhý může být nejdelší kus?';T('Délka kusu musí dělit všechny tři délky beze zbytku.',N+'; '+b+'; '+d);solve([N,b,d],false,'cm');break;
 case 10:f=first+'; '+b;prompt='Učeň tvrdí, že nejmenší společný násobek dvou čísel se vždy získá jejich sečtením. Opravte jeho postup a určete správný výsledek.';solve([N,b],true,'','sum');break;
 case 11:{
  f=first;prompt='Kolik různých kladných dělitelů má zadané číslo? Započítejte i číslo 1 a samotné zadané číslo.';
  const ds=divisors(N),ps=[...new Set(cf(N))],ex=ps.map(p=>cf(N).filter(q=>q===p).length);
  choose(ds.length,[[ds.length-2,'Vynechali jste číslo 1 a samotné číslo '+N+'. Obě čísla patří mezi jeho kladné dělitele.'],[product(ex),'Při výpočtu počtu dělitelů jste použili samotné exponenty '+ex.join(', ')+'. Každý prvočinitel může mít i exponent nula, proto je třeba ke každému exponentu přičíst jedničku.'],[ds.length-1,'Vynechali jste jeden krajní dělitel. Započítejte 1 i '+N+'.']]);
  T('Rozložíme číslo na prvočísla.',N+' = '+factors(cf(N)));
  T('Každý exponent může nabývat hodnot od nuly do exponentu v rozkladu.',ex.map(e=>'('+e+' + 1)').join(' · ')+' = '+ds.length);
  T('Ověříme výpisem všech kladných dělitelů.',divisorSet(ds));break;}
 case 12:f='';prompt='Tři kontrolky právě blikly současně. První bliká každých '+first+' sekund, druhá každých '+b+' sekund a třetí každých '+d+' sekund. Za kolik sekund opět poprvé bliknou všechny současně?';T('Hledaný čas musí být násobkem všech tří intervalů.',N+'; '+b+'; '+d);solve([N,b,d],true,'s');break;
 }
 T('Výsledek',correct);
 if(extra)steps.unshift({label:'Ke školnímu počtu přičteme uvedenou hodnotu.',formula:school+' + '+extra+' = '+N});
 // The full statement contains evaluated numbers, while the paper view hides only the observed value.
 c.formula=f.replace(first,String(N));c.prompt=prompt.replace(first,String(N));c.steps=steps;
 if(obs)c.observation={...obs,masked:f.replace('§','▢'),maskedPrompt:prompt.replace('§','▢')};
 c.inputs=c.system===1?[N,Number(f.split('; ')[1])]:[2,11].includes(c.system)?[N]:triple?[N,b,d]:[N,b];
 let j=0;for(const opt of c.options){if(opt.correct)opt.answer=correct;else{opt.answer=wrong[j];out[opt.to].answer=wrong[j];out[opt.to].explanation=why[j++];}}
 if(new Set(c.options.map(o=>o.answer)).size!==3||(!f.includes('§')&&!prompt.includes('§')))throw Error('Neplatné možnosti');
 }
 return out;
}
