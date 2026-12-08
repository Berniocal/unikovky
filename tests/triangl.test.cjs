const assert=require('node:assert/strict');
require('../triangl/tasks.js');global.window=globalThis;require('../shared/routes.js');
const {create,selection}=TrianglTasks;
const actual=(cards,i)=>cards[3*i-2].options.find(o=>o.correct).answer;
const number=s=>Number(s.match(/^[0-9,]+/)[0].replace(',','.'));
const near=(x,y)=>assert(Math.abs(x-y)<0.005001,x+' vs '+y);
function verify(cards){
 for(const card of Object.values(cards).filter(x=>x.system)){
  const right=card.options.find(o=>o.correct);
  assert.equal(card.options.filter(o=>o.correct).length,1);
  assert.equal(new Set(card.options.map(o=>o.answer)).size,3);
  assert.equal(card.steps.at(-1).formula,right.answer);
  const format=x=>x.replace(/\d/g,'#').replace(/^#+/,'#');
  assert.equal(new Set(card.options.map(o=>format(o.answer))).size,1);
  assert.ok(card.steps.every(step=>step.label&&step.formula));
  assert.doesNotMatch(card.prompt,/§|▢/);
  if(card.observation){
   assert.match(card.observation.maskedPrompt,/▢\/1000/);
   assert.equal((card.observation.maskedPrompt.match(/▢/g)||[]).length,1);
  }
  for(const opt of card.options.filter(o=>!o.correct)){
   assert.equal(cards[opt.to].parent,card.id);
   assert.equal(cards[opt.to].answer,opt.answer);
   assert(cards[opt.to].explanation.length>35);
  }
 }
}
function cycle(plan,n){
 return Object.fromEntries(plan.flatMap((c,i)=>[[c.id,{...c,options:c.options.map(o=>o.correct?{...o,to:plan[(i+1)%n].id}:o)}],...c.options.filter(o=>!o.correct).map(o=>[o.to,source[o.to]])]));
}
let source;
for(const base of [0,1000000000])for(let i=0;i<200;i++){
 const seed=base+i;source=create(seed);verify(source);assert.deepEqual(source,create(String(seed)));
 for(const n of [6,8,12]){
  const kinds=selection(seed).slice(0,n),plan=kinds.map(k=>source[3*k-2]);
  assert.equal(new Set(kinds).size,n);assert(kinds.some(x=>x===5||x===6));assert(kinds.some(x=>x===7||x===8));
  for(const mandatory of [1,2,3,11])assert(kinds.includes(mandatory));
  if(i>=20)continue;
  const word='ABCDEFGHJKLM'.slice(0,n),cards=cycle(plan,n),routes=BernioRoutes.create(cards,word,'triangl-'+seed,{progressive:true});
  const paths=new Set;
  for(let id=1;id<=3*n;id++){
   let at=id;const path=[],route=routes[id];assert.equal(route[at].difficulty,'warmup');
   for(let j=0;j<n;j++){
    const c=route[at];assert(c.system&&!path.includes(at));path.push(at);
    assert.equal(c.letter,word[(c.position||c.system)-1]??c.letter);
    for(const o of c.options.filter(o=>!o.correct))assert.equal(route[o.to].parent,at);
    at=c.options.find(o=>o.correct).to;
   }
   assert.equal(at,id);paths.add(path.join(','));
  }
  assert.equal(paths.size,n*3);
 }
}
for(let n=1;n<=999;n++){
 const obs=Object.fromEntries(Array.from({length:12},(_,i)=>[i+1,{question:'Školní otázka '+(i+1),count:n}]));
 verify(create(n*983,obs));
}
for(let seed=0;seed<100;seed++){
 const c=create(seed);
 let p=c[1].prompt.match(/při vrcholu A je (\d+)/);near(number(actual(c,1)),180-2*Number(p[1]));
 p=c[7].prompt.match(/AB má (\d+) cm, BC má (\d+) cm a QP má (\d+)/);near(number(actual(c,3)),p[1]*p[3]/p[2]);
 p=c[13].prompt.match(/měří (\d+) cm a (\d+)/);near(number(actual(c,5)),Math.sqrt(p[1]*p[2]));
 p=c[16].prompt.match(/AP = (\d+) cm a PB = (\d+)/);near(number(actual(c,6)),Math.sqrt((+p[1]+ +p[2])*p[1]));
 p=c[31].prompt.match(/AP = (\d+) cm a AC = (\d+)/);
 const v=Math.sqrt(p[2]**2-p[1]**2);near(number(actual(c,11)),p[2]**2/p[1]*v/2);
}
console.log('16 788 úloh, školní údaje 1–999 a 120 nastavení tras: OK.');
