/* NAUTILUS – přesná aritmetika zlomků */
const baseCards={"1":{"id":1,"parent":13},"2":{"id":2,"parent":11},"3":{"id":3,"parent":18},"4":{"id":4,"system":2,"category":"Krácení zlomků","title":"Přístrojová deska","options":[{"to":13,"correct":true},{"to":7,"correct":false},{"to":28,"correct":false}]},"5":{"id":5,"system":7,"category":"Dělení zlomků","title":"Ventil","options":[{"to":33,"correct":false},{"to":16,"correct":true},{"to":12,"correct":false}]},"6":{"id":6,"parent":13},"7":{"id":7,"parent":4},"8":{"id":8,"parent":32},"9":{"id":9,"parent":18},"10":{"id":10,"system":6,"category":"Násobení zlomků","title":"Ozubené kolo","options":[{"to":30,"correct":false},{"to":36,"correct":false},{"to":5,"correct":true}]},"11":{"id":11,"system":4,"category":"Sčítání zlomků","title":"Mapa paluby","options":[{"to":21,"correct":false},{"to":32,"correct":true},{"to":2,"correct":false}]},"12":{"id":12,"parent":5},"13":{"id":13,"system":3,"category":"Smíšené číslo","title":"Kapitánův zápisník","options":[{"to":6,"correct":false},{"to":11,"correct":true},{"to":1,"correct":false}]},"14":{"id":14,"system":12,"category":"Závorky a dělení","title":"Kapitánova schránka","options":[{"to":34,"correct":true},{"to":19,"correct":false},{"to":25,"correct":false}]},"15":{"id":15,"parent":16},"16":{"id":16,"system":8,"category":"Smíšená čísla","title":"Strojovna","options":[{"to":18,"correct":true},{"to":15,"correct":false},{"to":20,"correct":false}]},"17":{"id":17,"parent":32},"18":{"id":18,"system":9,"category":"Složený zlomek","title":"Hydraulický zámek","options":[{"to":3,"correct":false},{"to":9,"correct":false},{"to":23,"correct":true}]},"19":{"id":19,"parent":14},"20":{"id":20,"parent":16},"21":{"id":21,"parent":11},"22":{"id":22,"parent":23},"23":{"id":23,"system":10,"category":"Složený zlomek s operacemi","title":"Navigační přístroj","options":[{"to":26,"correct":false},{"to":22,"correct":false},{"to":35,"correct":true}]},"24":{"id":24,"parent":35},"25":{"id":25,"parent":14},"26":{"id":26,"parent":23},"27":{"id":27,"parent":34},"28":{"id":28,"parent":4},"29":{"id":29,"parent":34},"30":{"id":30,"parent":10},"31":{"id":31,"parent":35},"32":{"id":32,"system":5,"category":"Odčítání zlomků","title":"Zásobník vzduchu","options":[{"to":8,"correct":false},{"to":17,"correct":false},{"to":10,"correct":true}]},"33":{"id":33,"parent":5},"34":{"id":34,"system":1,"category":"Rozšiřování zlomků","title":"Vstupní průlez","options":[{"to":29,"correct":false},{"to":4,"correct":true},{"to":27,"correct":false}]},"35":{"id":35,"system":11,"category":"Kombinace operací","title":"Kód kajuty","options":[{"to":31,"correct":false},{"to":24,"correct":false},{"to":14,"correct":true}]},"36":{"id":36,"parent":10}};
function variantCards(seed,config=activeEnv){
 const assigned=envAssignments(seed,config),out=JSON.parse(JSON.stringify(baseCards));
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),q=(n,d=1)=>{if(!d)throw Error('Nulový jmenovatel');const g=gcd(n,d);return [n/g*Math.sign(d),Math.abs(d/g)];};
 const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>mul(a,q(b[1],b[0]));
 const nstr=n=>String(n).replace(/-/g,'−'),F=(n,d)=>'\\frac{'+n+'}{'+d+'}',raw=(n,d)=>F(nstr(n),nstr(d)),show=a=>a[1]===1?nstr(a[0]):(a[0]<0?'−':'')+raw(Math.abs(a[0]),a[1]),par=s=>'('+s+')';
 const lcm=(a,b)=>a*b/gcd(a,b),same=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 for(const c of Object.values(out).filter(c=>c.system)){
  let z=(Number(seed)^Math.imul(c.system,0x9e3779b9))>>>0;
  const rand=()=>{z=(z+0x6D2B79F5)>>>0;let t=z;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
  const ri=(a,b)=>a+Math.floor(rand()*(b-a+1)),pick=a=>a[ri(0,a.length-1)],observation=assigned[c.system],N=observation?.count??ri(2,7);
  const a=ri(2,5),b=ri(2,5),d=ri(3,8),k=ri(2,4),h=ri(1,3);
  let f,prompt,correct,wrong,why,steps=[];
  const T=(label,formula)=>steps.push({label,formula});
  const result=(R,W1,W2,e1,e2)=>{
   if(same(R,W1)||same(R,W2)||same(W1,W2))throw Error('Shodné hodnoty: '+seed+' / '+c.system+' / '+N+' '+JSON.stringify([R,W1,W2]));
   correct=show(R);wrong=[show(W1),show(W2)];why=[e1,e2];
  };
  switch(c.system){
  case 1:{
   const D=N+d;
   f=F('§',D)+' = '+F('?',D*k);prompt='Rozšiřte zlomek na uvedený jmenovatel. Vyberte celý výsledný zlomek.';
   correct=raw(N*k,D*k);wrong=[raw(N,D*k),raw(N*k,D)];why=['Zvětšili jste pouze jmenovatel. Tím se hodnota zlomku změnila. Jmenovatel se násobí číslem '+k+'; stejným číslem vynásobte i čitatele.','Vynásobili jste pouze čitatele. Rozšiřování nemění hodnotu zlomku: stejným číslem musíte násobit také jmenovatel na požadovaných '+D*k+'.'];
   T('Jmenovatel se zvětšil '+k+'krát.',D*k+' : '+D+' = '+k);
   T('Stejným číslem vynásobíme čitatele i jmenovatele.',F(N+' · '+k,D+' · '+k));break;}
  case 2:{
   const A=observation?N: N*k, D=A*(d+1);
   // School count is the actual numerator; for ordinary sets choose a nontrivial common factor and varying reduced numerator.
   const den=observation?D:k*(N+d);
   f=raw(A,den).replace('{'+A+'}','{§}');prompt='Zapište zlomek v základním tvaru.';
   const G=gcd(A,den),R=q(A,den);
   // First distractor divides only numerator (if gcd=1, use a spurious division); second divides only denominator.
   const t=G>1?G:2;
   result(R,q(A,den*t),q(A*t,den),'Tento výsledek odpovídá krácení pouze čitatele. Při krácení musí být čitatel i jmenovatel vyděleny stejným nenulovým číslem.','Tento výsledek odpovídá krácení pouze jmenovatele. Vydělte obě části zlomku stejným číslem, jinak se hodnota změní.');
   T('Najdeme největší společný dělitel čitatele a jmenovatele.',String(G));
   T(G===1?'Zlomek již je v základním tvaru.':'Čitatele i jmenovatele vydělíme číslem '+G+'.',F(A+' : '+G,den+' : '+G));break;}
  case 3:{
   const D=d+h;
   f='§ '+F(h,D);prompt='Převeďte smíšené číslo na jeden zlomek v základním tvaru.';
   const R=q(N*D+h,D);result(R,q(N+h,D),q(N*D+h,D+1),'Sečetli jste celou část '+N+' s čitatelem '+h+' přímo. Jedna celá odpovídá '+D+' částem. Nejprve převeďte celou část na zlomek a teprve pak přičtěte čitatele.','Čitatel jste převedli správně, ale zvětšili jste i jmenovatel. Počet částí v jednom celku zůstává '+D+'.');
   T('Celé číslo vyjádříme jako zlomek se stejným jmenovatelem.',N+' = '+raw(N*D,D));T('Sečteme čitatele.',F(N*D+' + '+h,D));break;}
  case 4:{
   const D=2*d,E=3*d,L=lcm(D,E),A=q(N,D),B=q(h,E),R=add(A,B);
   f=F('§',D)+' + '+raw(h,E);prompt='Sečtěte zlomky. Výsledek uveďte v základním tvaru.';
   result(R,q(N+h,D+E),q(N+h,L),'Sečetli jste čitatele i jmenovatele. Zlomky ale musí mít stejně velké části. Najděte společný jmenovatel čísel '+D+' a '+E+'.','Společný jmenovatel '+L+' máte, ale čitatele jste ponechali původní. Každý čitatel vynásobte stejným číslem jako jeho jmenovatel.');
   T('Společný jmenovatel je '+L+'.',raw(N*(L/D),L)+' + '+raw(h*(L/E),L));T('Sečteme čitatele.',F(N*(L/D)+' + '+h*(L/E),L));break;}
  case 5:{
   const D=2*d,E=3*d,L=lcm(D,E),sign=Number(seed)%2?-1:1,A=q(sign*N,D),B=q(h,E),R=sub(A,B);
   f=(sign<0?'−':'')+F('§',D)+' − '+raw(h,E);prompt='Odečtěte zlomky. Výsledek uveďte v základním tvaru.';
   result(R,add(A,B),q(sign*N*(L/D)-h,L),'Váš výsledek vznikne sčítáním obou zlomků. Po rozšíření na společný jmenovatel druhý čitatel odečtěte.','Druhý čitatel jste při rozšíření ponechali. Jmenovatel '+E+' se zvětšil na '+L+', tedy dvakrát. Totéž proveďte s čitatelem.');
   T('Rozšíříme oba zlomky na společný jmenovatel '+L+'.',raw(sign*N*(L/D),L)+' − '+raw(h*(L/E),L));T('Odečteme čitatele.',F(nstr(sign*N*(L/D))+' − '+h*(L/E),L));break;}
  case 6:{
   const D=k*d,E=k*a,B=k*h,A=q(N,D),C=q(B,E),R=mul(A,C);
   f=F('§',D)+' · '+raw(B,E);prompt='Vynásobte zlomky a podle možnosti kraťte před násobením. Výsledek uveďte v základním tvaru.';
   result(R,q(N,D*E),q(N*B,D+E),'V čitateli jste nejspíš ponechali jen '+N+' a vynechali '+B+'. Při násobení násobte oba čitatele i oba jmenovatele.','Čitatele jste vynásobili, ale jmenovatele '+D+' a '+E+' sečetli. Při násobení zlomků se jmenovatele také násobí.');
   const g=gcd(N,E),j=gcd(B,D);
   T('Zkrátíme křížem: '+N+' a '+E+' číslem '+g+', '+B+' a '+D+' číslem '+j+'.',raw(N/g,D/j)+' · '+raw(B/j,E/g));T('Vynásobíme zbývající čitatele a jmenovatele.',F(N/g+' · '+B/j,D/j+' · '+E/g));break;}
  case 7:{
   const D=d+2,E=2*d+1,B=2,A=q(N,D),C=q(B,E),R=div(A,C);
   f=F('§',D)+' : '+raw(B,E);prompt='Vydělte zlomky. Výsledek uveďte v základním tvaru.';
   result(R,mul(A,C),A,'Váš výsledek odpovídá násobení původními zlomky. Při dělení nejprve prohoďte čitatele a jmenovatele druhého zlomku a potom násobte.','Opsali jste pouze první zlomek. Druhý zlomek není jedna, takže dělení změní hodnotu. Převraťte druhý zlomek a vynásobte.');
   T('Převedeme dělení na násobení převráceným zlomkem.',raw(N,D)+' · '+raw(E,B));T('Vynásobíme čitatele a jmenovatele.',F(N+' · '+E,D+' · '+B));break;}
  case 8:{
   const D=d+2,E=D+1,A=q(N*D+h,D),B=q(k*E+1,E),R=add(A,B);
   f='§ '+raw(h,D)+' + '+k+' '+raw(1,E);prompt='Sečtěte smíšená čísla. Výsledek zapište jako jediný zlomek v základním tvaru.';
   result(R,add(q(N+h,D),B),add(A,q(k+1,E)),'V prvním smíšeném čísle jste zřejmě sečetli celé číslo a čitatel bez převodu. Jedna celá obsahuje '+D+' částí; celou část tedy nejprve vynásobte '+D+'.','U druhého smíšeného čísla jste nejspíš přičetli celou část přímo k jedničce. Nejprve ji vynásobte jmenovatelem '+E+' a pak přičtěte jedna.');
   T('Převedeme smíšená čísla na zlomky.',raw(N*D+h,D)+' + '+raw(k*E+1,E));T('Rozšíříme na společný jmenovatel.',raw((N*D+h)*E,D*E)+' + '+raw((k*E+1)*D,D*E));T('Sečteme čitatele.',F((N*D+h)*E+' + '+(k*E+1)*D,D*E));break;}
  case 9:{
   const D=d+2,E=2*d+1,A=q(N,D),B=q(2,E),R=div(A,B);
   f=F(F('§',D),raw(2,E));prompt='Zjednodušte složený zlomek. Výsledek uveďte v základním tvaru.';
   result(R,mul(A,B),A,'Vynásobili jste horní a dolní zlomek bez převrácení. Hlavní zlomková čára znamená dělení, proto převraťte dolní zlomek a pak násobte.','Opsali jste horní zlomek, jako by dolní byl roven jedné. Není tomu tak. Horní zlomek vydělte dolním.');
   T('Hlavní zlomkovou čáru nahradíme dělením.',raw(N,D)+' : '+raw(2,E));T('Násobíme převráceným druhým zlomkem.',raw(N,D)+' · '+raw(E,2));break;}
  case 10:{
   const D=2*d,E=3*d,L=lcm(D,E),A=q(N,D),B=q(h,E),U=q(3,4),V=q(1,k+3),C=sub(U,V),S=add(A,B),R=div(S,C);
   f=F(F('§',D)+' + '+raw(h,E),show(U)+' − '+show(V));prompt='Nejprve upravte čitatele i jmenovatele složeného zlomku, poté vypočítejte jeho hodnotu.';
   result(R,mul(S,C),div(S,add(U,V)),'Po úpravě čitatele a jmenovatele jste je nejspíš přímo vynásobili. Hlavní zlomková čára znamená dělení, tedy násobení převráceným dolním zlomkem.','V dolní části jste zlomky sečetli místo odečetli. Než provedete hlavní dělení, upravte jmenovatel se správným znaménkem.');
   T('Sečteme zlomky v čitateli po rozšíření.',raw(N*(L/D),L)+' + '+raw(h*(L/E),L)+' = '+show(S));
   const M=lcm(U[1],V[1]);T('Ve jmenovateli odečteme po rozšíření.',raw(U[0]*(M/U[1]),M)+' − '+raw(V[0]*(M/V[1]),M)+' = '+show(C));
   T('Hlavní zlomkovou čáru nahradíme dělením.',show(S)+' : '+show(C));T('Násobíme převráceným zlomkem.',show(S)+' · '+raw(C[1],C[0]));break;}
  case 11:{
   const D=d+2,A=q(N,D),B=q(1,2),C=q(2,3),J=q(1,6),P=mul(B,C),R=sub(add(A,P),J);
   f=F('§',D)+' + '+show(B)+' · '+show(C)+' − '+show(J);prompt='Vypočítejte výraz. Dodržte přednost početních operací.';
   result(R,sub(mul(add(A,B),C),J),add(add(A,P),J),'Nejspíš jste počítali postupně zleva doprava. Součin prostředních zlomků vypočítejte dříve, než přičtete první zlomek.','Poslední zlomek jste zřejmě přičetli. Před ním je minus, proto jej od dosavadního výsledku odečtěte.');
   T('Nejdříve vypočítáme součin.',show(B)+' · '+show(C)+' = '+show(P));T('Dosadíme do výrazu.',show(A)+' + '+show(P)+' − '+show(J));const L=lcm(lcm(D,P[1]),J[1]);T('Rozšíříme na společný jmenovatel a sečteme či odečteme čitatele.',F(N*(L/D)+' + '+P[0]*(L/P[1])+' − '+J[0]*(L/J[1]),L));break;}
  case 12:{
   const D=d+2,A=q(N,D),B=q(1,3),C=q(2,5),J=q(1,4),S=add(A,B),V=div(S,C),R=sub(J,V);
   f=show(J)+' − '+par(F('§',D)+' + '+show(B))+' : '+show(C);prompt='Vypočítejte výraz se závorkou a dělením. Pozor na záporný výsledek.';
   result(R,sub(J,mul(S,C)),div(sub(J,S),C),'Závorku jste nejspíš vynásobili původním zlomkem. Jde však o dělení: převraťte dělitele, potom násobte.','Po výpočtu závorky jste nejprve odečetli její hodnotu a až potom dělili. Nejprve ale vydělte samotnou závorku, teprve potom výsledek odečtěte od prvního zlomku.');
   const L=lcm(D,B[1]);T('Vypočítáme závorku.',raw(N*(L/D),L)+' + '+raw(L/3,L)+' = '+show(S));T('Vydělíme zlomkem.',show(S)+' · '+raw(5,2)+' = '+show(V));const M=lcm(J[1],V[1]);T('Rozšíříme na společný jmenovatel a odečteme.',F(J[0]*(M/J[1])+' − '+V[0]*(M/V[1]),M));break;}
  }
  T('Výsledek',correct);
  const actual=c.system===2&&!observation?N*k:N;
  c.formula=f.replace(/§/g,String(actual));c.prompt=prompt;c.steps=steps;
  if(observation)c.observation={...observation,masked:f.replace(/§/g,'▢'),maskedPrompt:prompt};
  let j=0;for(const opt of c.options){if(opt.correct)opt.answer=correct;else{opt.answer=wrong[j];out[opt.to].answer=wrong[j];out[opt.to].explanation=why[j++];}}
  if(new Set(c.options.map(o=>o.answer)).size!==3||!f.includes('§'))throw Error('Neplatné možnosti '+seed+' '+c.system);
 }
 return out;
}
