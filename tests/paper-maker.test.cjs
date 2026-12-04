const assert=require('node:assert/strict');
require('../generator/model.js');
const M=globalThis.BernioPaperMaker;
for(const n of [1,2,3,6,8,12,24])for(let seed=0;seed<500;seed++)for(const style of ['single','cycle']){
 const o={version:1,title:'Tajná mise',intro:'',secret:'Č'.repeat(n),style,seed,
  tasks:Array.from({length:n},(_,i)=>({q:'Otázka '+i,a:['A','B','C'],h:['První','Druhá','Třetí'],correct:i%3,img:null,repairImages:[null,null,null]}))};
 assert.deepEqual(M.issues(o),[]);
 assert.deepEqual(M.parse(JSON.parse(JSON.stringify(o))),o);
 const p=M.plan(o),card=new Map(p.tasks.map(t=>[t.id,t])),detour=new Map(p.errors.map(t=>[t.id,t]));
 assert.deepEqual(p,M.plan(M.parse(o)));
 assert.equal(card.size,n);assert.equal(detour.size,n*2);
 assert.equal(new Set([...card.keys(),...detour.keys()]).size,3*n);
 for(const origin of p.cycle?p.order:[p.order[0]]){
  const visited=new Set(),answer=Array(n);let t=origin.id;
  for(let i=0;i<n;i++){
   assert(t&&!visited.has(t));visited.add(t);
   const one=card.get(t),right=one.opts.filter(x=>x.correct);
   assert.equal(right.length,1);assert.equal(right[0].letter,'ABC'[o.tasks[one.index].correct]);
   answer[one.position-1]=right[0].sign;
   for(const option of one.opts.filter(x=>!x.correct)){
    assert.notEqual(option.sign,right[0].sign);
    const spot=detour.get(option.to);assert.equal(spot.back,one.id);assert.equal(spot.sign,option.sign);
    assert.equal(spot.hint,o.tasks[one.index].h['ABC'.indexOf(option.letter)]);
   }
   t=right[0].to;
  }
  assert.equal(t,p.cycle?origin.id:null);assert.equal(answer.join(''),o.secret);
 }
}
const obj=M.fresh();assert(M.issues(obj).some(e=>e.id==='c00'));assert(M.issues(obj).some(e=>e.id==='secret'));
assert.deepEqual(M.key(' Klíč - 1 '),['K','L','Í','Č','1']);
assert.throws(()=>M.parse({...obj,version:100}));
obj.tasks[0].img='data:image/svg+xml;base64,aA==';
assert.equal(M.parse(obj).tasks[0].img,null);
for(let i=0;i<100;i++){
 const seed=M.reroute(obj),a=M.plan(obj).order,b=M.plan({...obj,seed}).order;
 assert.notEqual(a.map(t=>t.id).join(),b.map(t=>t.id).join());
 assert.notEqual(a.map(t=>t.index).join(),b.map(t=>t.index).join());
 obj.seed=seed;
}
console.log('7 000 her: správné trasy, slepé odbočky, tajenka a přenos zálohy.');
const red='data:image/png;base64,cGljMQ==',blue='data:image/webp;base64,cGljMg==';
const item={q:'Zvol odpověď',a:['První','Druhá','Třetí'],h:['Proč ne A','Správně','Proč ne C'],correct:1,img:red};
const legacy={...M.fresh(),tasks:[item]};
assert.deepEqual(M.parse(legacy).tasks[0].repairImages,[null,null,null]);
item.repairImages=[red,'https://about.example/not-embedded.png',blue];
const backup=M.parse(JSON.parse(JSON.stringify(legacy)));
const withPics=M.plan(backup);
assert.equal(withPics.tasks[0].img,red);
assert.equal(withPics.errors.find(e=>e.answer==='První').img,red);
assert.equal(withPics.errors.find(e=>e.answer==='Třetí').img,blue);
assert(!withPics.errors.some(e=>e.answer==='Druhá'));
assert.deepEqual(M.parse(JSON.parse(JSON.stringify(backup))),backup);
