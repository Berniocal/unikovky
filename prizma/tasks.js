/* PRIZMA: rozklad mnohočlenů. Každá chybná možnost vzniká konkrétní úpravou. */
(function(root){
'use strict';
function rng(key){
 let x=key>>>0;return ()=>{x=(x+0x6d2b79f5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
}
function shuffle(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const NEW_EDITION=1000000000;
function selection(seed){
 const r=rng(Number(seed)^0x34f89bee);
 // All lengths cover factoring, grouping and the three identities, with a combined final task.
 const [plus,minus]=shuffle([5,6],r),[comboA,comboB]=shuffle([10,11],r);
 if(Number(seed)<NEW_EDITION)return [1,2,plus,minus,4,comboA,3,8,7,9,comboB,12];
 // The six-task game includes both directions. Longer games cover both signs in both directions.
 const [expandA,expandB]=shuffle([4,8],r);
 return [1,2,7,plus,expandA,comboA,minus,expandB,3,9,comboB,12];
}
const superdigits='⁰¹²³⁴⁵⁶⁷⁸⁹';
const pow=n=>String(n).split('').map(v=>superdigits[Number(v)]).join('');
const xpow=(x,n)=>n===0?'':n===1?x:x+pow(n);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fraction=(a,b)=>{const d=gcd(a,b),x=a/d,y=b/d;return y===1?String(x):x+'/'+y;};
const term=(k,s)=>Math.abs(k)===1&&s?s:String(Math.abs(k))+s;
const pol=(...arr)=>arr.filter(([k])=>k).map(([k,s],i)=>(i?(k<0?' − ':' + '):k<0?'−':'')+term(k,s)).join('')||'0';
const wrap=x=>'('+x+')';
const bin=(a,b,op='+')=>a+' '+op+' '+b;
const sq=x=>wrap(x)+'²';
const step=(label,formula)=>({label,formula});
const wrong=(value,hint)=>({value,hint});
const questions=['Vytkněte největšího společného činitele.','Rozložte mnohočlen podle vzorce.','Který rozklad projde kontrolou roznásobením?','Seskupte členy a rozložte mnohočlen na součin.','Poznejte vzorec a zapište mnohočlen jako součin.','Která druhá mocnina dává tento mnohočlen?','Vytkněte celou společnou závorku a upravte zbytek.','Který postup správně zohledňuje opačné závorky?','Rozložte mnohočlen se zlomkovými koeficienty.','Nejdřív vytkněte společný činitel, pak použijte vzorec.','Rozložte mnohočlen vytknutím záporného činitele a použitím vzorce.','Seskupte členy a rozložte výraz co nejvíce.'];
const info=[
 ['První kontakt','Vytýkání ze dvou členů'],['Kalibrace zrcadla','Rozdíl čtverců'],
 ['Zesílení příjmu','Vytýkání z více členů'],['Zapojení okruhu','Seskupování čtyř členů'],
 ['Seřízení optiky','Druhá mocnina součtu'],['Ostření obrazu','Druhá mocnina rozdílu'],
 ['Společný modul','Vytýkání celé závorky'],['Kontrola modulu','Opačné závorky'],
 ['Jemné ostření','Druhá mocnina se zlomkem'],['První odjištění','Vytknutí a vzorec'],
 ['Druhé odjištění','Záporný činitel a vzorec'],['Otevření kopule','Seskupení a rozdíl čtverců']
];
function model(i,r){
 const a=r(2,5),b=r(2,6),g=r(2,8),k=r(2,4),h=r(2,6),sign=r(0,1)?1:-1;
 const coprime=(u,v)=>{while(gcd(u,v)!==1)v++;return v;};
 switch(i){
 case 1:{
  const inner=pol([a,'x'],[-1,'']), outer=g+'x', expr=pol([g*a,'x²'],[-g,'x']);
  return {expr,answer:outer+wrap(inner),steps:[step('V obou členech je společný činitel '+outer+'.',expr+' = '+outer+wrap(inner))],wrong:[wrong(outer+wrap(pol([a,'x'],[1,''])),'Při dělení druhého členu vytknutým činitelem se ztratilo minus. Vynásobte znovu druhý člen závorky vnějším činitelem.'),wrong(outer+wrap(pol([a,'x²'],[-1,''])),'Vytknuté x se započítalo ještě jednou. Při dělení x² činitelem x se exponent zmenší o jedna.')]};
 }
 case 2:{
  const left=bin('x',String(b),'−'),right=bin('x',String(b)),expr=pol([1,'x²'],[-b*b,'']),answer=wrap(left)+wrap(right);
  return {expr,answer,steps:[step('Druhý člen zapíšeme jako čtverec.',expr+' = x² − '+b+'²'),step('Použijeme rozdíl čtverců.',answer)],wrong:[wrong(sq(left),'Druhá mocnina rozdílu má i prostřední člen −2ab. Zkontrolujte rozdíl čtverců.'),wrong(wrap(bin('x',String(b*b),'−'))+wrap(bin('x',String(b*b))),'Ve vzorci se použije základ čtverce, ne už umocněné číslo.')]};
 }
 case 3:{
  const kx=r(2,3),ky=r(2,3),outer=g+xpow('x',kx)+xpow('y',ky),inner=pol([3,'x'],[-2,'y'],[5,'xy']);
  const expr=pol([3*g,xpow('x',kx+1)+xpow('y',ky)],[-2*g,xpow('x',kx)+xpow('y',ky+1)],[5*g,xpow('x',kx+1)+xpow('y',ky+1)]);
  return {expr,answer:outer+wrap(inner),steps:[step('Vytkneme společný dělitel čísel a nejmenší mocninu každé proměnné.',outer),step('Každý člen vydělíme stejným činitelem.',outer+wrap(inner))],wrong:[wrong(outer+wrap(pol([3,'x'],[-2,'y'],[5,'x'])),'Ve třetím členu po dělení zůstává jedna mocnina x i jedna mocnina y. Zkontrolujte oba exponenty.'),wrong(outer+wrap(pol([3,'x'],[2,'y'],[5,'xy'])),'Prostřední člen byl záporný a vytýkáme kladný koeficient. Jeho znaménko se nemění.')]};
 }
 case 4:{
  const L=bin('x',String(a),'−'),R=bin('y',String(b),'−'),expr=pol([1,'xy'],[-b,'x'],[-a,'y'],[a*b,'']);
  return {expr,answer:wrap(L)+wrap(R),steps:[step('Seskupíme členy do dvojic.',expr+' = x'+wrap(R)+' − '+a+wrap(R)),step('Vytkneme závorku, která se v obou součinech opakuje.',wrap(L)+wrap(R))],wrong:[wrong(wrap(bin('x',String(a)))+wrap(R),'Při vytýkání z druhé dvojice je před závorkou minus. Musí zůstat i v druhém činiteli.'),wrong(wrap(L)+wrap(bin('y',String(b))),'První dvojice po vytknutí x dává rozdíl, ne součet. Zkontrolujte člen se samotným x.')]};
 }
 case 5:case 6:{
  const plus=i===5?1:-1,A=a+'x',B=b+'y',op=plus>0?'+':'−';
  const expr=pol([a*a,'x²'],[plus*2*a*b,'xy'],[b*b,'y²']);
  const answer=sq(bin(A,B,op));
  return {expr,answer,steps:[step('Z krajních čtverců přečteme jejich základy.',A+'; '+B),step('Ověříme dvojnásobný součin a znaménko prostředního členu.',pol([plus*2*a*b,'xy'])),step('Zapíšeme druhou mocninu dvojčlenu.',answer)],wrong:[wrong(sq(bin(A,B,plus>0?'−':'+')),'Znaménko prostředního členu rozhoduje, zda použijeme součet, nebo rozdíl.'),wrong(sq(bin(a*a+'x',b*b+'y',op)),'Při čtení krajních členů je potřeba odmocnit i číselné koeficienty. Neberte už umocněné koeficienty.')]};
 }
 case 7:{
  const shared=wrap(bin('y',String(b))),joint=wrap(bin(a+'x',String(h)));
  const expr=k+'x'+shared+' + '+joint+shared,answer=shared+wrap(bin((k+a)+'x',String(h)));
  return {expr,answer,steps:[step('V obou sčítancích je celý stejný činitel.',shared),step('Po vytknutí vnitřní součet upravíme.',shared+wrap(k+'x + '+joint)+' = '+answer)],wrong:[wrong(shared+wrap(bin((k-a)+'x',String(h))),'Druhý mnohočlen se přičítá. Členy s x tedy neodečítejte.'),wrong(shared+wrap(bin((k+a)+'x',String(h*b))),'Společná závorka zůstane jako jeden činitel. Násobit její konstantou ještě jednou není potřeba.')]};
 }
 case 8:{
  const B=bin('y',String(b),'−'),reverse=bin(String(b),'y','−');
  const expr=k+'x'+wrap(B)+' + '+a+wrap(reverse),answer=wrap(B)+wrap(bin(k+'x',String(a),'−'));
  return {expr,answer,steps:[step('Druhá závorka je opačná k první.',wrap(reverse)+' = −'+wrap(B)),step('Sjednotíme závorky a společnou vytkneme.',k+'x'+wrap(B)+' − '+a+wrap(B)+' = '+answer)],wrong:[wrong(wrap(B)+wrap(bin(k+'x',String(a))),'Když prohodíte oba členy rozdílu, musíte vytknout minus před celou závorku.'),wrong(wrap(B)+wrap(bin(k+'x',String(a*b),'−')),'Při vytýkání dělíte druhý součin celou závorkou, nezůstane z ní další číselný činitel.')]};
 }
 case 9:{
  const d=r(2,5),A=fraction(1,d)+'x',B=b+'y',op=sign>0?'+':'−', expr=fraction(1,d*d)+'x² '+op+' '+fraction(2*b,d)+'xy + '+b*b+'y²',answer=sq(bin(A,B,op));
  return {expr,answer,steps:[step('Při odmocnění prvního čtverce odmocníme i jmenovatel.',A+'; '+B),step('Ověříme, že prostřední člen je dvojnásobný součin se správným znaménkem.',(sign<0?'−':'')+fraction(2*b,d)+'xy'),step('Sestavíme druhou mocninu dvojčlenu.',answer)],wrong:[wrong(sq(bin(A,B,sign>0?'−':'+')),'Zlomek ve vzorci nemění pravidlo pro znaménko prostředního členu.'),wrong(sq(bin(fraction(1,d*d)+'x',B,op)),'Ve vzorci potřebujete základ čtverce. Odmocněte i jmenovatel prvního koeficientu.')]};
 }
 case 10:{
  const c=coprime(a,b),out=g+'xy',A=a+'x',B=c+'y',expr=pol([g*a*a,'x³y'],[-g*c*c,'xy³']),answer=out+wrap(bin(A,B,'−'))+wrap(bin(A,B));
  return {expr,answer,steps:[step('Nejdřív vytkneme společný jednočlen.',out+wrap(pol([a*a,'x²'],[-c*c,'y²']))),step('Rozdíl čtverců v závorce rozložíme podle vzorce.',answer)],wrong:[wrong(out+sq(bin(A,B,'−')),'Rozdíl čtverců není čtverec rozdílu. Zkontrolujte, jestli by po umocnění nevznikl prostřední člen.'),wrong(g+'x'+wrap(bin(A,B,'−'))+wrap(bin(A,B)),'Z obou původních členů se vytýká kromě x také y. Vynásobením vnějšího činitele zkontrolujte oba exponenty.')]};
 }
 case 11:{
  const c=coprime(a,b),out='−'+g+'xy',A=a+'x',B=c+'y',expr=pol([-g*a*a,'x³y'],[2*g*a*c,'x²y²'],[-g*c*c,'xy³']),answer=out+sq(bin(A,B,'−'));
  return {expr,answer,steps:[step('Vytkneme záporný jednočlen a obrátíme znaménka všech členů.',out+wrap(pol([a*a,'x²'],[-2*a*c,'xy'],[c*c,'y²']))),step('Uvnitř závorky poznáme druhou mocninu rozdílu.',answer)],wrong:[wrong(out+sq(bin(A,B)),'Při vytýkání záporného činitele se mění znaménko každého členu. Zkontrolujte prostřední člen.'),wrong(g+'xy'+sq(bin(A,B,'−')),'Vnější činitel má zůstat záporný. Zkontrolujte znaménko prvního členu po roznásobení.')]};
 }
 case 12:{
  const c=coprime(k,h),L=bin('y',String(b),'−'), A=k+'x', B=String(c);
  const expr=pol([k*k,'x²y'],[-k*k*b,'x²'],[-c*c,'y'],[c*c*b,'']);
  const answer=wrap(L)+wrap(bin(A,B,'−'))+wrap(bin(A,B));
  return {expr,answer,steps:[step('Seskupíme první a poslední dvojici členů.',k*k+'x²'+wrap(L)+' − '+h*h+wrap(L)),step('Vytkneme celou společnou závorku.',wrap(L)+wrap(pol([k*k,'x²'],[-c*c,'']))),step('Ve druhé závorce použijeme rozdíl čtverců.',answer)],wrong:[wrong(wrap(L)+sq(bin(A,B,'−')),'Ve druhé závorce po vytknutí není prostřední člen. Máme rozdíl čtverců, ne čtverec rozdílu.'),wrong(wrap(bin('y',String(b)))+wrap(bin(A,B,'−'))+wrap(bin(A,B)),'Společná závorka vzniká z prvních dvou členů s minusem. Při seskupení ověřte znaménko před číslem.') ]};
 }
 }
}
function expansion(i,r,seed){
 const sign=i===4?1:i===8?-1:(r(0,1)?1:-1),op=sign<0?'−':'+';
 const a=i===8&&seed===NEW_EDITION?5:r(2,7),b=i===8&&seed===NEW_EDITION?4:r(2,8);
 const d=i===12?r(2,5):1, reduced=d>1;
 const X=reduced?'x²':'x',X2=reduced?'x⁴':'x²',XY=reduced?'x²y':'xy';
 const A=(reduced?fraction(1,d):a)+X,B=b+'y';
 const left=reduced?fraction(1,d*d)+X2:a*a+X2;
 const mid=reduced?fraction(2*b,d):String(2*a*b),right=b*b+'y²';
 const stringFor=(middle=mid,middleOp=op,tail=right)=>left+' '+middleOp+' '+middle+XY+' + '+tail;
 const expr=sq(bin(A,B,op)),answer=stringFor();
 const half=reduced?fraction(b,d):String(a*b);
 const wrongSign=wrong(stringFor(mid,sign<0?'+':'−'),'Znaménko prostředního členu se řídí znaménkem v původní závorce. Krajní čtverce se tím nemění.');
 const wrongMiddle=wrong(stringFor(half),'Prostřední člen je dvojnásobný součin obou členů závorky. Nestačí je jen vynásobit.');
 const wrongTail=wrong(stringFor(mid,op,b+'y²'),'Poslední člen je druhá mocnina celého druhého členu. Zkontrolujte koeficient i mocninu proměnné.');
 // Keep all three options as trinomials; don't give the answer away by shape.
 const choices=i===8?[wrongSign,wrongMiddle]:r(0,1)?[wrongMiddle,wrongTail]:[wrongSign,wrongMiddle];
 return {expr,answer,steps:[
   step('Použijeme vzorec pro druhou mocninu '+(sign<0?'rozdílu.':'součtu.'),sign<0?'(a − b)² = a² − 2ab + b²':'(a + b)² = a² + 2ab + b²'),
   step('Umocníme oba krajní členy. Uprostřed je dvojnásobný součin se správným znaménkem.',expr+' = '+left+' '+op+' 2·'+A+'·'+B+' + '+right)
 ],wrong:choices};
}
function create(seed,assigned={}){
 const cards={};
 for(let i=1;i<=12;i++){
  const rand=rng(Number(seed)^Math.imul(i,0x9e3779b9)), r=(lo,hi)=>lo+Math.floor(rand()*(hi-lo+1));
  const newEdition=Number(seed)>=NEW_EDITION, expanding=newEdition&&[4,8,12].includes(i);
  // Exactly one station practices taking out a whole bracket. Its setup varies by version.
  const kind=newEdition&&i===7?[7,8,4][(Number(seed)-NEW_EDITION)%3]:i;
  const m=expanding?expansion(i,r,Number(seed)):model(kind,r),obs=assigned[i],id=3*i-2,next=i===12?1:id+3;
  const [title,category]=expanding?(
    i===4?['Test zrcadla','Umocňování součtu']:
    i===8?['Test čočky','Umocňování rozdílu']:['Přesné ostření','Umocňování se zlomkem']
  ):info[kind-1];
  const normalQuestion=expanding?'Umocněte dvojčlen podle vzorce. Který trojčlen vyjde?':questions[kind-1];
  const question=obs?(expanding?'Za symbol dosaďte zjištěný počet. Umocněte dvojčlen a vyberte správný výsledek.':'Za symbol dosaďte zjištěný počet a rozložte výraz na součin.'):normalQuestion;
  // The optional observation is a coefficient of the entire given polynomial.
  // Both outputs and hints use that same coefficient while algebra remains unchanged.
  const scale=x=>!obs?x:obs.count+'·['+x+']';
  const given=obs?obs.count+'·['+m.expr+']':m.expr;
  const masked=obs?'▢·['+m.expr+']':null;
  const full=m.steps.map(s=>({...s,formula:s.formula}));
  if(obs)full.unshift(step(expanding?'Školní údaj je číselný činitel před celým výrazem. Umocníme jen dvojčlen.':'Školní údaj je číselný činitel před celým mnohočlenem. Rozložíme vnitřní výraz.',given));
  const options=[{correct:true,to:next,answer:scale(m.answer)},...m.wrong.map((w,j)=>({correct:false,to:id+j+1,answer:scale(w.value)}))];
  cards[id]={id,system:i,position:i,title,category,difficulty:i<=2?'warmup':i>=10?'compound':'standard',prompt:question,formula:given,steps:[...full,step('Výsledek.',scale(m.answer))],options:shuffle(options,rand)};
  if(obs){cards[id].prompt=expanding?normalQuestion:'Rozložte výraz na součin.';cards[id].observation={...obs,masked,maskedPrompt:question};}
  m.wrong.forEach((w,j)=>{cards[id+j+1]={id:id+j+1,parent:id,answer:scale(w.value),explanation:w.hint,work:scale(w.value)};});
 }
 return cards;
}
root.PrizmaTasks={create,selection};
})(globalThis);
