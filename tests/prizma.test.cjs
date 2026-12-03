const assert=require('node:assert/strict');
require('../prizma/tasks.js');global.window=globalThis;require('../shared/routes.js');
const {create,selection}=PrizmaTasks;
const digits='⁰¹²³⁴⁵⁶⁷⁸⁹';
function expression(source){
 const s=source.replace(/\s+/g,'').replaceAll('−','-').replaceAll('·','*').replaceAll('[','(').replaceAll(']',')');
 assert.match(s,/^[xy0-9⁰¹²³⁴⁵⁶⁷⁸⁹*/()+-]+$/);
 const converted=s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>'**'+[...m].map(x=>digits.indexOf(x)).join('')).replace(/(?<=[0-9xy)])(?=[xy(])/g,'*');
 return new Function('x','y','return '+converted);
}
const argumentsToCheck=[[2,3],[-2,5],[5,-3],[7,11],[-4,-3],[0,2],[5,0],[1,-1]];
const signature=source=>{const f=expression(source);return argumentsToCheck.map(([x,y])=>Math.round(f(x,y)*1e7)).join(',');};
function verify(cards){
 for(const card of Object.values(cards).filter(x=>x.system)){
  const right=card.options.find(x=>x.correct);
  assert.equal(card.options.filter(o=>o.correct).length,1);
  assert.equal(new Set(card.options.map(o=>o.answer)).size,3);
  assert.equal(signature(right.answer),signature(card.formula),card.formula);
  assert.equal(signature(right.answer),signature(card.steps.at(-1).formula));
  if(card.title==='Otevření kopule')assert.equal(signature(card.steps[0].formula),signature(card.formula));
  const seen=new Set(card.options.map(o=>signature(o.answer)));
  assert.equal(seen.size,3,card.formula);
  for(const opt of card.options.filter(o=>!o.correct)){
    assert.equal(cards[opt.to].parent,card.id);
    assert.equal(cards[opt.to].answer,opt.answer);
    assert.equal(signature(cards[opt.to].work),signature(opt.answer));
    const hint=cards[opt.to].explanation;
    assert(hint.length>=25&&hint.length<=155,hint);
    assert(!/dva čtverce|vynásob.+vynásob/iu.test(hint),hint);
  }
  if(card.observation)assert.equal(card.observation.masked.replace('▢',String(card.observation.count)),card.formula);
 }
}
for(const start of [0,1000000000])for(let index=0;index<500;index++){
 const seed=start+index;
 const cards=create(seed);verify(cards);assert.deepEqual(cards,create(String(seed)));
 for(const n of [6,8,12]){
  const ids=selection(seed).slice(0,n).map(k=>3*k-2),tasks=ids.map(id=>cards[id]);
  if(start===0){
   for(const required of [1,2,4,5,6])assert(tasks.some(x=>x.system===required));
  }else{
   assert.equal(tasks.filter(t=>/společnou závorku|opačné závorky|Seskupte/.test(t.prompt)).length,1);
   assert.equal(tasks.filter(t=>/Umocněte/.test(t.prompt)).length,{6:1,8:2,12:3}[n]);
   assert.equal(tasks.filter(t=>/Která druhá mocnina|Poznejte vzorec/.test(t.prompt)).length,n===6?1:2);
  }
  assert(tasks.some(x=>x.difficulty==='compound'));
  const source=Object.fromEntries(tasks.flatMap((c,i)=>[[c.id,{...c,options:c.options.map(o=>o.correct?{...o,to:tasks[(i+1)%n].id}:o)}],...c.options.filter(o=>!o.correct).map(o=>[o.to,cards[o.to]])]));
  if(index>=20)continue;
  const word='ABCDEFGHJKLM'.slice(0,n),routes=BernioRoutes.create(source,word,'test'+seed,{progressive:true}),paths=new Set();
  for(let id=1;id<=3*n;id++){
   const route=routes[id];let pos=id;const path=[];
   assert.equal(route[pos].difficulty,'warmup');
   for(let j=0;j<n;j++){
    const c=route[pos];assert(c.system&&!path.includes(pos));
    if(j===n-1)assert.equal(c.difficulty,'compound');
    path.push(pos);assert.equal(c.letter,word[(c.position||c.system)-1]);
    for(const o of c.options.filter(o=>!o.correct))assert.equal(route[o.to].parent,pos);
    pos=c.options.find(o=>o.correct).to;
   }
   assert.equal(pos,id);paths.add(path.join(','));
  }
  assert.equal(paths.size,n*3);
 }
}
for(let count=1;count<=999;count++){
 const observations=Object.fromEntries(Array.from({length:12},(_,i)=>[i+1,{question:'Kolik je oken?',count}]));
 verify(create(count*997,observations));
 verify(create(1000000000+count*997,observations));
}
const example=create(1000000000)[22];
assert.equal(example.formula,'(5x − 4y)²');
assert.equal(example.options.find(x=>x.correct).answer,'25x² − 40xy + 16y²');
console.log('35 976 úloh a 120 nastavení týmových tras. Ověřený i příklad (5x − 4y)².');
