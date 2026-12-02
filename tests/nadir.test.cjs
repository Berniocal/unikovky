/* node tests/nadir.test.cjs */
const assert=require('node:assert/strict');
require('../nadir/tasks.js');global.window=globalThis;require('../shared/routes.js');
const {create,selection}=NadirTasks;
function calc(text,requireGrouping=false){
 const tokens=text.replaceAll('−','-').match(/\d+|[-+·:()[\]{}]/g);
 assert.equal(tokens.join(''),text.replaceAll('−','-').replace(/\s/g,''));
 let i=0;
 function atom(){
  const t=tokens[i++],closer={'(':')','[':']','{':'}'}[t];
  if(t==='-')return -atom();
  if(closer){const n=sum();assert.equal(tokens[i++],closer);return n;}
  assert.match(t,/^\d+$/);return Number(t);
 }
 function product(){
  let n=atom(),operations=[];
  while(['·',':'].includes(tokens[i])){
   const op=tokens[i++],right=atom();operations.push(op);
   if(op===':'){assert.ok(right!==0&&n%right===0,text);n/=right;}else n*=right;
  }
  if(requireGrouping&&operations.includes(':'))assert.equal(operations.length,1,'Dělení sousedí s násobením nebo dělením bez závorek: '+text);
  return n;
 }
 function sum(){let n=product();while(['+','-'].includes(tokens[i])){const op=tokens[i++],right=product();n+=op==='+'?right:-right;}return n;}
 const value=sum();assert.equal(i,tokens.length,text);return value;
}
assert.equal(calc('[24 : 3] · 2',true),16);
assert.equal(calc('24 : [3 · 2]',true),4);
assert.equal(calc('2 · 3 · 4',true),24);
for(const text of ['24 : 3 · 2','2 · 24 : 3','24 : 3 : 2'])assert.throws(()=>calc(text,true),/bez závorek/);
function verify(cards){
 for(const card of Object.values(cards).filter(x=>x.system)){
  const right=card.options.find(x=>x.correct);
  const number=x=>Number(x.replaceAll('−','-'));
  assert.equal(card.options.filter(o=>o.correct).length,1);
  assert.equal(new Set(card.options.map(o=>o.answer)).size,3);
  assert.equal(number(right.answer),calc(card.formula,true),card.formula);
  assert.equal(number(right.answer),calc(card.steps.at(-1).formula));
  for(const opt of card.options){
   assert.notEqual(number(opt.answer),0);
   if(!opt.correct){assert.equal(cards[opt.to].parent,card.id);assert.equal(cards[opt.to].answer,opt.answer);assert.equal(calc(cards[opt.to].work,true),number(opt.answer),cards[opt.to].explanation);}
  }
 }
}
for(let seed=0;seed<500;seed++){
 const cards=create(seed);verify(cards);assert.deepEqual(cards,create(String(seed)));
 for(const n of [6,8,12]){
  const ids=selection(seed).slice(0,n).map(k=>3*k-2),tasks=ids.map(id=>cards[id]);
  const full=tasks.map(c=>c.formula).join(' ');
  for(const symbol of ['−','+','·',':','(','[','{'])assert.ok(full.includes(symbol),symbol);
  const source=Object.fromEntries(tasks.flatMap((c,i)=>[[c.id,{...c,options:c.options.map(o=>o.correct?{...o,to:tasks[(i+1)%n].id}:o)}],...c.options.filter(o=>!o.correct).map(o=>[o.to,cards[o.to]])]));
  if(seed>=20)continue;
  const word='ABCDEFGHJKLM'.slice(0,n),routes=BernioRoutes.create(source,word,'test'+seed,{progressive:true}),paths=new Set();
  for(let id=1;id<=3*n;id++){
   const route=routes[id];let pos=id;const path=[];
   assert.equal(route[pos].difficulty,'warmup');
   for(let j=0;j<n;j++){
    const c=route[pos];assert.ok(c.system&&!path.includes(pos));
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
 const cards=create(count*997,observations);
 verify(cards);
 for(const c of Object.values(cards).filter(x=>x.system)){
  assert.equal(c.observation.count,count);
  assert.equal(c.observation.masked.replace('▢',String(count)),c.formula);
 }
}
console.log('6000 standard problems, 11,988 school-count problems, and 60 complete team-route configurations verified.');
