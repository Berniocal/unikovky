/* node tests/trias.test.cjs */
const assert=require('node:assert/strict');
require('../trias/tasks.js');
global.window=globalThis;
require('../shared/routes.js');
const {selection}=TriasTasks;
const create=(seed,options)=>TriasTasks.create(seed,options,2);
const asNumber=t=>Number(t.replace(',','.'));
const rational=t=>t.split('/').map(asNumber).reduce((a,b)=>a/b);
const numbers=card=>card.prompt.match(/\d+(?:,\d+)?(?:\/\d+(?:,\d+)?)?/g).map(rational);
function independent(card){
 const data=numbers(card);
 const [a,b,c,d,e]=data;
 switch(card.system){
  case 1:case 3:case 5:case 11:case 12:return b*c/a;
  case 2:case 4:case 9:case 10:return b*a/c;
  case 6:return c*(e/b)*(a/d);
  case 7:return b*(c/10)/a;
  case 8:return c*(d/a)*(e/b);
 }
}
function verify(cards){
 for(const card of Object.values(cards).filter(x=>x.system)){
  const right=card.options.find(x=>x.correct);
  const number=right.answer.split(' ')[0],precision=(number.split(',')[1]||'').length;
  const expected=independent(card),factor=10**precision;
  assert.equal(asNumber(number),Math.round(expected*factor+1e-8)/factor,card.prompt);
  assert.equal(card.options.filter(o=>o.correct).length,1);
  assert.equal(new Set(card.options.map(o=>o.answer)).size,3);
  const format=s=>{
   const [amount,unit]=s.split(' '),tail=amount.split(',')[1]||'';
   return [unit,tail.length,tail.length-tail.replace(/0+$/,'').length];
  };
  for(const opt of card.options){
   assert.deepEqual(format(opt.answer),format(right.answer));
   if(!opt.correct){assert.equal(cards[opt.to].parent,card.id);assert.equal(cards[opt.to].answer,opt.answer);assert.ok(cards[opt.to].explanation.length>70);}
  }
 }
}
function reduceForTest(cards,seed,n){
 const ids=selection(seed).slice(0,n).map(k=>3*k-2);
 const selected=ids.map(id=>cards[id]);
 return Object.fromEntries(selected.flatMap((c,i)=>{
  const next=selected[(i+1)%selected.length].id;
  return [[c.id,{...c,options:c.options.map(o=>o.correct?{...o,to:next}:o)}],...c.options.filter(o=>!o.correct).map(o=>[o.to,cards[o.to]])];
 }));
}
for(let seed=0;seed<250;seed++){
 const cards=create(seed);verify(cards);assert.deepEqual(cards,create(String(seed)));
 for(const n of [6,8,12]){
  const source=reduceForTest(cards,seed,n), tasks=Object.values(source).filter(c=>c.system);
  assert.equal(tasks.filter(c=>c.difficulty==='compound').length,n===6?1:2);
  assert.ok(tasks.some(c=>[5,11].includes(c.system)));
  assert.equal(tasks.filter(c=>c.difficulty==='warmup').length,2);
  if(seed>=20)continue;
  const word='ABCDEFGHJKLM'.slice(0,n),routes=BernioRoutes.create(source,word,'test'+seed,{progressive:true});
  const paths=new Set(),orders=new Set();
  for(let id=1;id<=3*n;id++){
   const route=routes[id];let pos=id;const path=[],order=[];
   assert.equal(route[pos].difficulty,'warmup');
   for(let j=0;j<n;j++){
    const c=route[pos];assert.ok(c.system&&!path.includes(pos));
    if(j===n-1)assert.equal(c.difficulty,'compound');
    path.push(pos);order.push(c.system);
    assert.equal(c.letter,word[(c.position||c.system)-1]);
    for(const o of c.options.filter(o=>!o.correct))assert.equal(route[o.to].parent,pos);
    pos=c.options.find(o=>o.correct).to;
   }
   assert.equal(pos,id);paths.add(path.join(','));orders.add(order.join(','));
  }
  assert.equal(paths.size,n*3);assert.equal(orders.size,n*3);
 }
}
// Confirm every teachable school count works in every template, including both ends of range.
for(let count=1;count<=999;count++){
 const observations=Object.fromEntries(Array.from({length:12},(_,i)=>[i+1,{question:'Kolik je oken?',count}]));
 const cards=create(count*997,observations);
 verify(cards);
 const tasks=Object.values(cards).filter(x=>x.system);
 assert.equal(tasks.length,12);
 for(const c of tasks){
  assert.equal(c.observation.count,count);
  assert.ok(c.observation.maskedPrompt.includes('▢')&&c.prompt.includes(String(count)));
 }
}
console.log('250 generated variants, 11,988 school tasks, 60 checks of all mobile team routes.');
const inRange=(x,min,max,prompt)=>assert.ok(x>=min-1e-8&&x<=max+1e-8,prompt+' ('+x+')');
for(let seed=0;seed<1500;seed++){
 const cards=create(seed*965493);
 verify(cards);
 for(const task of Object.values(cards).filter(x=>x.system)){
  const [a,b,c,d,e]=numbers(task);
  const check=(x,min,max)=>inRange(x,min,max,task.prompt);
  const result=independent(task);
  switch(task.system){
   case 1:check(b/a,45,80);break; // Kč per map
   case 2:check(b,18,60); break;
   case 3:check(b/a,0.02,0.05);check(result,0.5,2.5);break; // l per metre, total litres
   case 4:check(a*b/60,12,50);break; // km travelled
   case 5:check(b/a,0.18,0.24);break; // l per kg
   case 6:check(b/(a*c),25,40);check(e/(d*result),25,40);assert.notEqual(b,e);break; // l/min per pump
   case 7:check(b/a,10,25);break; // m per cm
   case 8:check(c/(a*b),12,24);check(result/(d*e),12,24);break; // pages/min per printer
   case 9:check(a*b,110,400);break; // litres in the barrel
   case 10:check(b,16,42);assert.ok(task.options.some(o=>!o.correct&&asNumber(o.answer.split(' ')[0])===b*d));break;
   case 11:check(b/a,1.6,2.4);break; // litres per kg
   case 12:check(60*b/a,10.8,16.8);break; // km/h
  }
 }
}
console.log('Real-world bounds verified for 18,000 revised prompts.');
