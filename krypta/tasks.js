/* KRYPTA – generator and route topology */
const baseCards={"1":{"id":1,"parent":13},"2":{"id":2,"parent":11},"3":{"id":3,"parent":18},"4":{"id":4,"system":2,"category":"Stupeň a absolutní člen","title":"Kamenný nápis","options":[{"to":13,"correct":true},{"to":7,"correct":false},{"to":28,"correct":false}]},"5":{"id":5,"system":7,"category":"Dvojčlen krát dvojčlen","title":"Dvojitá mříž","options":[{"to":33,"correct":false},{"to":16,"correct":true},{"to":12,"correct":false}]},"6":{"id":6,"parent":13},"7":{"id":7,"parent":4},"8":{"id":8,"parent":32},"9":{"id":9,"parent":18},"10":{"id":10,"system":6,"category":"Jednočlen krát mnohočlen","title":"Ozubený převod","options":[{"to":30,"correct":false},{"to":36,"correct":false},{"to":5,"correct":true}]},"11":{"id":11,"system":4,"category":"Čtyřčlen minus pětičlen","title":"Protizávaží","options":[{"to":21,"correct":false},{"to":32,"correct":true},{"to":2,"correct":false}]},"12":{"id":12,"parent":5},"13":{"id":13,"system":3,"category":"Sčítání mnohočlenů","title":"Spojovací chodba","options":[{"to":6,"correct":false},{"to":11,"correct":true},{"to":1,"correct":false}]},"14":{"id":14,"system":12,"category":"Kombinace operací","title":"Zámek trezoru","options":[{"to":34,"correct":true},{"to":19,"correct":false},{"to":25,"correct":false}]},"15":{"id":15,"parent":16},"16":{"id":16,"system":8,"category":"Trojčlen krát trojčlen","title":"Kombinační mechanismus","options":[{"to":18,"correct":true},{"to":15,"correct":false},{"to":20,"correct":false}]},"17":{"id":17,"parent":32},"18":{"id":18,"system":9,"category":"Hodnota mnohočlenu","title":"Číselný zámek","options":[{"to":3,"correct":false},{"to":9,"correct":false},{"to":23,"correct":true}]},"19":{"id":19,"parent":14},"20":{"id":20,"parent":16},"21":{"id":21,"parent":11},"22":{"id":22,"parent":23},"23":{"id":23,"system":10,"category":"Dvě proměnné","title":"Dvojitý snímač","options":[{"to":26,"correct":false},{"to":22,"correct":false},{"to":35,"correct":true}]},"24":{"id":24,"parent":35},"25":{"id":25,"parent":14},"26":{"id":26,"parent":23},"27":{"id":27,"parent":34},"28":{"id":28,"parent":4},"29":{"id":29,"parent":34},"30":{"id":30,"parent":10},"31":{"id":31,"parent":35},"32":{"id":32,"system":5,"category":"Tři mnohočleny","title":"Přepínací panel","options":[{"to":8,"correct":false},{"to":17,"correct":false},{"to":10,"correct":true}]},"33":{"id":33,"parent":5},"34":{"id":34,"system":1,"category":"Koeficienty, členy a proměnné","title":"Identifikační zámek","options":[{"to":29,"correct":false},{"to":4,"correct":true},{"to":27,"correct":false}]},"35":{"id":35,"system":11,"category":"Hledání chyby","title":"Poškozený zápis","options":[{"to":31,"correct":false},{"to":24,"correct":false},{"to":14,"correct":true}]},"36":{"id":36,"parent":10}};
function variantCards(seed,config=activeEnv){
 const assigned=envAssignments(seed,config),out=JSON.parse(JSON.stringify(baseCards)),abc='abcmnptuvzxy'.split(''),sup=['','','²','³','⁴','⁵','⁶'];
 const neg=n=>String(n).replace(/-/g,'−'),par=s=>'('+s+')';
 const add=(a,b,k=1)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+k*(b[i]||0));
 const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);a.forEach((v,i)=>b.forEach((w,j)=>c[i+j]+=v*w));return c;};
 for(const c of Object.values(out).filter(c=>c.system)){
  let z=(Number(seed)^Math.imul(c.system,0x9e3779b9))>>>0;
  const rand=()=>{z=(z+0x6D2B79F5)>>>0;let t=z;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
  const ri=(a,b)=>a+Math.floor(rand()*(b-a+1)),pick=a=>a[ri(0,a.length-1)],x=pick(abc),y=pick(abc.filter(v=>v!==x)),observation=assigned[c.system],N=observation?.count??ri(2,7);
  const a=ri(2,5),b=ri(2,5),d=ri(2,5),k=ri(2,4),h=ri(1,4),power=e=>e?x+sup[e]:'';
  function join(terms){let s='';for(const [n,v,mark] of terms){if(!n&&!mark)continue;const mag=mark?'§':Math.abs(n)===1&&v?'':String(Math.abs(n));s+=(s?(n<0?' − ':' + '):n<0?'−':'')+mag+v;}return s||'0';}
  const P=(A,marked=-1)=>join(A.map((n,i)=>[n,power(i),i===marked]).reverse()),M=(n,v,mark=false)=>join([[n,v,mark]]),term=(n,e)=>M(n,power(e));
  const expand=(A,B)=>{const t=[];for(let i=A.length-1;i>=0;i--)if(A[i])for(let j=B.length-1;j>=0;j--)if(B[j])t.push([A[i]*B[j],power(i+j),false]);return join(t);};
  const combined=(A,B,k=1)=>join([...A.map((n,i)=>[n,power(i)]).reverse(),...B.map((n,i)=>[k*n,power(i)]).reverse()]);
  const tweak=(A,i,n)=>A.map((v,j)=>j===i?n:v);
  let f,prompt,correct,wrong,why,steps=[];
  const T=(label,formula)=>steps.push({label,formula});
  function answers(R,W1,W2,e1,e2){correct=P(R);wrong=[P(W1),P(W2)];why=[e1,e2];}
  switch(c.system){
  case 1:
   f=join([[-N,x+'²'+y,true],[a,y],[d,'']]);prompt='Určete v tomto pořadí koeficient členu '+x+'²'+y+', počet členů a počet různých proměnných.';
   correct=neg(-N)+'; 3; 2';wrong=[N+'; 3; 2',neg(-N)+'; 3; 3'];
   why=['Kladný koeficient? Opsali jste zřejmě jen velikost čísla. Koeficient členu zahrnuje i jeho znaménko.','Počítali jste nejspíš opakovanou proměnnou nebo exponent jako další proměnnou. Rozlišujte různé symboly: '+x+' a '+y+'.'];
   T('Rozdělíme výraz na tři členy.',M(-N,x+'²'+y)+'; '+M(a,y)+'; '+d);T('Koeficient je záporný a proměnné jsou dvě.',neg(-N)+'; '+x+', '+y);break;
  case 2:{
   const A=[-N,a,0,-b,d];f=P(A,0);prompt='Určete v tomto pořadí stupeň mnohočlenu a jeho absolutní (konstantní) člen.';
   correct='4; '+neg(-N);wrong=['3; '+neg(-N),'4; '+N];why=['Trojka? Možná jste si spletli stupeň s exponentem jiného členu. Najděte nejvyšší mocninu s nenulovým koeficientem.','Slovo absolutní neznamená absolutní hodnotu. Je to konstantní člen včetně původního znaménka.'];
   T('Nejvyšší mocnina s nenulovým koeficientem.',term(d,4));T('Člen bez proměnné.',neg(-N));break;}
  case 3:{
   const A=[N,-a,b,d],B=[h,b,-k,a],R=add(A,B);
   f=par(P(A,0))+' + '+par(P(B));prompt='Sečtěte mnohočleny a výsledek zjednodušte.';
   answers(R,add(A,B,-1),tweak(R,0,N),'Váš výsledek odpovídá odečtení druhého mnohočlenu. Před závorkou je ale plus: opište všechny členy se stejnými znaménky.','Konstantu z druhé závorky jste nejspíš vynechali. Členy bez proměnné jsou také podobné členy: sečtěte '+N+' a '+h+'.');
   T('Odstraníme závorky beze změny znamének.',combined(A,B));T('Sdružíme koeficienty stejných mocnin.',par(d+' + '+a)+x+'³ + '+par(b+' − '+k)+x+'² + '+par(neg(-a)+' + '+b)+x+' + '+par(N+' + '+h));break;}
  case 4:{
   const A=[-h,a,0,-b,d],B=[N,-d,k,a,-h],R=add(A,B,-1);
   f=par(P(A))+' − '+par(P(B,0));prompt='Odečtěte pětičlen od čtyřčlenu. Výsledek zjednodušte.';
   answers(R,add(A,B),tweak(R,0,-h+N),'Váš výsledek vznikne sečtením obou závorek. Před druhou je minus, proto musíte změnit znaménka všech jejích členů.','U konstanty jste ponechali plus. Minus před závorkou platí i pro její poslední člen. Spočítejte '+neg(-h)+' − '+N+'.');
   T('Změníme znaménka všech členů druhého mnohočlenu.',combined(A,B,-1));T('Sdružíme stejné mocniny.',par(d+' + '+h)+x+'⁴ + '+par(neg(-b)+' − '+a)+x+'³ − '+term(k,2)+' + '+par(a+' + '+d)+x+' − '+par(h+' + '+N));break;}
  case 5:{
   const A=[N,a,-b],B=[-h,d,k],C=[d,-a,-h],AB=add(A,B),R=add(AB,C,-1);
   f=par(P(A,0))+' + '+par(P(B))+' − '+par(P(C));prompt='Zjednodušte výraz se třemi mnohočleny.';
   answers(R,add(AB,C),tweak(R,1,R[1]-2*d),'Sečetli jste všechny tři mnohočleny. První dva se sčítají, ale od jejich součtu se třetí odečítá.','Lineární člen druhé závorky jste pravděpodobně odečetli, ačkoli před ní je plus. Sepište všechny lineární členy se znaménky.');
   T('Sečteme první dva mnohočleny.',par(P(A))+' + '+par(P(B))+' = '+P(AB));T('Odečteme třetí mnohočlen, tedy přičteme jeho opačný.',combined(AB,C,-1));break;}
  case 6:{
   const A=[h,-b,a],B=[0,0,-N],R=mul(A,B);
   f=M(-N,x+'²',true)+' · '+par(P(A));prompt='Vynásobte jednočlen všemi členy mnohočlenu.';
   answers(R,R.map(n=>-n),mul([0,-N],A),'Výsledek odpovídá násobení kladným jednočlenem. Před násobitelem je minus, který ovlivní znaménko každého součinu.','Všechny mocniny jsou o jeden stupeň nižší. Zřejmě jste násobili '+x+' místo '+x+'². Exponenty při násobení sčítejte.');
   T('Roznásobíme závorku po jednotlivých členech.',M(-N,x+'²')+' · '+par(term(a,2))+' + '+M(-N,x+'²')+' · '+par(term(-b,1))+' + '+M(-N,x+'²')+' · '+h);T('Vynásobíme koeficienty a sečteme exponenty.',expand(B,A));break;}
  case 7:{
   const A=[a,N],B=[-b,1],R=mul(A,B);
   f=par(P(A,1))+par(P(B));prompt='Vynásobte dvojčlen dvojčlenem a zjednodušte.';
   answers(R,[a*b,R[1],N],[-a*b,a,N],'Konstantní člen vyšel kladný. Vzniká však součinem '+a+' a '+neg(-b)+'. Zkontrolujte znaménko tohoto součinu.','Vynechali jste nejspíš jeden křížový součin: '+M(N,x)+' · ('+neg(-b)+'). Každý člen první závorky násobte oběma členy druhé.');
   T('Každý člen první závorky vynásobíme každým členem druhé.',expand(A,B));T('Sečteme lineární členy.',term(N,2)+' + '+par(a+' − '+N*b)+x+' − '+a*b);break;}
  case 8:{
   const A=[N,a,1],B=[h,-b,2],R=mul(A,B);
   f=par(P(A,0))+par(P(B));prompt='Vynásobte trojčlen trojčlenem. Sečtěte podobné členy.';
   answers(R,[N*h,0,-a*b,0,2],tweak(R,1,R[1]+2*N*b),'Násobili jste zřejmě pouze členy na stejných pozicích. Každý ze tří členů musí vynásobit každý ze tří členů druhé závorky. Vznikne devět součinů.','U lineárního členu jste nejspíš změnili minus na plus. Součin '+N+' · ('+term(-b,1)+') musí být záporný.');
   for(let i=2;i>=0;i--)T('Druhou závorku vynásobíme členem '+term(A[i],i)+'.',expand(A.map((n,j)=>j===i?n:0),B));
   T('Sečteme členy se stejnou mocninou.',expand(A,B));break;}
  case 9:{
   const v=-k,R=N*v*v+b*v-h;
   f=P([-h,b,N],2)+'; '+x+' = '+neg(v);prompt='Vypočítejte hodnotu mnohočlenu pro zadanou zápornou hodnotu proměnné.';
   correct=neg(R);wrong=[neg(-N*v*v+b*v-h),neg(N*v*v-b*v-h)];
   why=['Umocnili jste patrně jen velikost a před výsledkem nechali minus. Dosazené záporné číslo patří celé do závorky: ('+neg(v)+')².','U lineárního členu jste zřejmě dosadili kladnou hodnotu. Proměnná má hodnotu '+neg(v)+', takže tento součin je záporný.'];
   T('Dosadíme za proměnnou záporné číslo do závorek.',N+' · '+par(neg(v))+'² + '+b+' · '+par(neg(v))+' − '+h);T('Nejprve umocníme a vynásobíme.',N*v*v+' − '+b*k+' − '+h);break;}
  case 10:{
   const v=-k,w=h+1,R=N*v*w+a*w*w-b;
   f=join([[N,x+y,true],[a,y+'²'],[-b,'']])+'; '+x+' = '+neg(v)+'; '+y+' = '+w;prompt='Vypočítejte hodnotu výrazu se dvěma proměnnými.';
   correct=neg(R);wrong=[neg(-N*v*w+a*w*w-b),neg(N*v*w+a*w-b)];
   why=['U součinu obou proměnných jste ztratili minus. Jedna dosazená hodnota je záporná a druhá kladná. Zkontrolujte znaménko.','Za '+y+'² jste nejspíš dosadili pouze '+w+'. Druhá mocnina znamená '+w+' · '+w+', nikoliv samotné číslo.'];
   T('Dosadíme obě hodnoty.',N+' · '+par(neg(v))+' · '+w+' + '+a+' · '+w+'² − '+b);T('Vypočítáme součiny a mocninu.',neg(N*v*w)+' + '+a*w*w+' − '+b);break;}
  case 11:{
   const A=[a,-b,N],B=[h,k,-d],R=add(A,B,-1),bad=add(A,B);
   f=par(P(A,2))+' − '+par(P(B));prompt='Někdo odstranil druhou závorku beze změny znamének. Opravte jeho postup a vyberte správný výsledek.';
   answers(R,bad,tweak(R,1,-b+k),'Zopakovali jste chybu ze zadání: druhou závorku jste přičetli. Změňte znaménka všech členů druhé závorky.','Znaménka jste změnili jen u některých členů. Také kladný lineární člen druhé závorky musí po odstranění závorky dostat minus.');
   T('Chybný postup (pouhé sečtení).',P(bad));T('Správně změníme znaménka celé druhé závorky.',combined(A,B,-1));break;}
  case 12:{
   const A=[-b,a],B=[d,1],C=[-h,1],K=[0,N],D=[0,k],AB=mul(K,A),BC=mul(B,C),R=add(add(AB,BC,-1),D);
   f=M(N,x,true)+par(P(A))+' − '+par(P(B))+par(P(C))+' + '+P(D);prompt='Zjednodušte celý výraz. Nejdříve proveďte násobení, potom sčítání a odčítání.';
   answers(R,add(add(AB,BC),D),add(add(AB,BC,-1),D,-1),'Výsledek odpovídá přičtení součinu dvojčlenů. Nejprve součin vypočítejte do závorky, potom odečtěte všechny její členy.','Minus před součinem jste zřejmě vztáhli i na poslední jednočlen. Ten však stojí za samostatným plus. Ponechte jeho znaménko.');
   T('Roznásobíme první součin.',M(N,x)+par(P(A))+' = '+expand(K,A)+' = '+P(AB));T('Roznásobíme dvojčleny.',par(P(B))+par(P(C))+' = '+expand(B,C)+' = '+P(BC));T('Dosadíme součiny do původního výrazu.',par(P(AB))+' − '+par(P(BC))+' + '+P(D));T('Změníme znaménka odečítaného součinu a sdružíme podobné členy.',combined(AB,BC,-1)+' + '+P(D));break;}
  }
  T('Výsledek',correct);c.formula=f.replace(/§/g,String(N));c.prompt=prompt;c.steps=steps;
  if(observation)c.observation={...observation,masked:f.replace(/§/g,'▢'),maskedPrompt:prompt};
  let j=0;for(const opt of c.options){if(opt.correct)opt.answer=correct;else{opt.answer=wrong[j];out[opt.to].answer=wrong[j];out[opt.to].explanation=why[j++];}}
  if(new Set(c.options.map(o=>o.answer)).size!==3||c.options.some(o=>!o.answer)||!f.includes('§'))throw Error('Neplatné odpovědi v sadě '+seed+', úloha '+c.system);
 }
 return out;
}
