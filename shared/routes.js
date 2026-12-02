/* Deterministic mobile routes. The teacher's new route code is carried by the entry QR.
   Physical station QR tokens and paper routes are not changed. */
(function(root){
 'use strict';
 function validCode(v){return typeof v==='string'&&/^[0-9a-f]{16}$/.test(v);}
 function newCode(){const a=new Uint32Array(2);if(root.crypto?.getRandomValues)root.crypto.getRandomValues(a);else for(let i=0;i<2;i++)a[i]=Math.floor(Math.random()*4294967296);return Array.from(a,x=>x.toString(16).padStart(8,'0')).join('');}
 function rng(key){
  let z=2166136261;for(const c of String(key)){z=Math.imul(z^c.charCodeAt(0),16777619)>>>0;}
  return ()=>{z=(z+0x6D2B79F5)>>>0;let t=z;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
 }
 function shuffle(a,random){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 function create(source,word,key,{progressive=false}={}){
  const tasks=Object.values(source).filter(c=>c.system).sort((a,b)=>(a.position||a.system)-(b.position||b.system)),n=tasks.length,total=3*n,all=Object.keys(source).map(Number).sort((a,b)=>a-b),stations=Array.from({length:total},(_,i)=>i+1),letters=Array.from(word);
  if(![6,8,12].includes(n)||all.length!==total||letters.length!==n)throw Error('Neplatná sada úloh pro generátor tras.');
  const random=rng(key),warmups=progressive?tasks.filter(c=>c.difficulty==='warmup'):[],compound=progressive?tasks.filter(c=>c.difficulty==='compound'):[],firsts=shuffle(warmups.length?warmups:tasks,random),usedEdges=new Set(),usedCycles=new Set(),orders=new Set(),out={};
  const edge=(a,b)=>a*100+b;
  const cycleKey=path=>{const i=path.indexOf(Math.min(...path));return [...path.slice(i),...path.slice(0,i)].join(',');};
  function physicalPath(start){
   // Try to keep every directed correct transition different across teams.
   for(let attempt=0;attempt<350;attempt++){
    const path=[start],remaining=stations.filter(x=>x!==start);
    while(path.length<n){
     const last=path.at(-1),choices=remaining.filter(x=>!usedEdges.has(edge(last,x))&&(path.length!==n-1||!usedEdges.has(edge(x,start))));
     if(!choices.length)break;
     const next=choices[Math.floor(random()*choices.length)];path.push(next);remaining.splice(remaining.indexOf(next),1);
    }
    if(path.length===n&&!usedCycles.has(cycleKey(path)))return path;
   }
   // A sparse path constraint must never prevent starting a game.
   // Even in the fallback every complete cycle remains unique.
   for(let attempt=0;attempt<1000;attempt++){
    const path=[start,...shuffle(stations.filter(x=>x!==start),random).slice(0,n-1)];if(!usedCycles.has(cycleKey(path)))return path;
   }
   throw Error('Nelze vytvořit unikátní trasu.');
  }
  for(let start=1;start<=total;start++){
   const first=firsts[(start-1)%firsts.length],rest=tasks.filter(x=>x!==first);
   let order,signature;
   if(!compound.length){
    do{order=[first,...shuffle(rest,random)];signature=order.map(x=>x.id).join(',');}while(orders.has(signature));
   }else{
    for(let attempt=0;attempt<500;attempt++){
     const last=compound[Math.floor(random()*compound.length)];
     order=[first,...shuffle(rest.filter(x=>x!==last),random),last];signature=order.map(x=>x.id).join(',');
     if(!orders.has(signature))break;
    }
    if(orders.has(signature))throw Error('Nelze vytvořit postup s rozcvičkou a závěrečnou úlohou.');
   }
   orders.add(signature);
   const path=physicalPath(start);usedCycles.add(cycleKey(path));
   for(let i=0;i<n;i++)usedEdges.add(edge(path[i],path[(i+1)%n]));
   const map={};order.forEach((c,i)=>map[c.id]=path[i]);
   const available=shuffle(stations.filter(x=>!path.includes(x)),random);
   for(const id of shuffle(all.filter(id=>!Object.hasOwn(map,id)),random))map[id]=available.pop();
   const cards={};
   for(const c of Object.values(source)){
    const id=map[c.id];
    if(c.parent){cards[id]={...c,id,parent:map[c.parent]};continue;}
    const pos=c.position||c.system,next=order[(order.indexOf(c)+1)%n].id;
    cards[id]={...c,id,letter:letters[pos-1],options:shuffle(c.options,random).map(o=>({...o,to:map[o.correct?next:o.to]}))};
   }
   out[start]=cards;
  }
  return out;
 }
 function pathSignature(routes,start){
  const cards=routes[start],path=[];
  let id=start;
  do{
   path.push(id);
   id=cards[id].options.find(o=>o.correct).to;
  }while(id!==start);
  return path.join(',');
 }
 // A new variant must change every team's station sequence, not just its seed.
 function nextRoundCode({previousCode,previousRoutes,makeRoutes}){
  const starts=Object.keys(previousRoutes);
  const oldPaths=starts.map(start=>pathSignature(previousRoutes,Number(start)));
  for(let attempt=0;attempt<32;attempt++){
   const code=newCode();
   if(code===previousCode)continue;
   const candidate=makeRoutes(code);
   if(starts.every((start,i)=>pathSignature(candidate,Number(start))!==oldPaths[i]))return code;
  }
  throw Error('Jiné trasy se nepodařilo vytvořit. Zkuste vygenerovat variantu znovu.');
 }
 root.BernioRoutes={validCode,newCode,create,nextRoundCode};
})(window);
