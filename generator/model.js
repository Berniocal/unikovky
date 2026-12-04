/* Deterministic booklet layout shared by preview, key and PDF. */
(function(root){
'use strict';
const MAX=24, letters='ABC', decoys='ABCDEFGHJKLMNPRSTUVXYZ';
const blank=()=>({q:'',a:['','',''],h:['','',''],correct:null,img:null,repairImages:[null,null,null]});
function newSeed(){
 const x=new Uint32Array(1);root.crypto.getRandomValues(x);return x[0];
}
function fresh(){return {version:1,title:'',intro:'',secret:'',style:'single',seed:newSeed(),tasks:[blank(),blank(),blank()]};}
function seedFn(seed){let x=seed>>>0;return ()=>{x=(x+0x6d2b79f5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
function shuffle(a,r){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function key(raw){return Array.from(String(raw??'').normalize('NFC').toLocaleUpperCase('cs-CZ').replace(/[\s\u00AD\u2010\u2011-]/gu,''));}
// Backups contain copies of images; v1 files that predate correction images still open.
const MAX_IMAGE_CHARS=1200000,MAX_BACKUP_BYTES=90*1024*1024;
const readImage=v=>typeof v==='string'&&v.length<MAX_IMAGE_CHARS&&/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(v)?v:null;
const bounds={title:90,intro:700,secret:90,q:480,a:180,h:260};
function parse(o){
 if(!o||o.version!==1||!Array.isArray(o.tasks)||o.tasks.length<1||o.tasks.length>MAX||
 !Number.isInteger(o.seed)||o.seed<0||o.seed>4294967295)throw Error('Tohle není platný soubor únikovky.');
 const str=(v,k)=>typeof v==='string'?v.slice(0,bounds[k]):'';
 const list=(v,k)=>[0,1,2].map(i=>str(v?.[i],k));
 return {version:1,title:str(o.title,'title'),intro:str(o.intro,'intro'),secret:str(o.secret,'secret'),
 style:o.style==='cycle'?'cycle':'single',seed:o.seed,tasks:o.tasks.map(t=>{
   const img=readImage(t?.img),repairImages=[0,1,2].map(i=>readImage(t?.repairImages?.[i]));
   return {q:str(t?.q,'q'),a:list(t?.a,'a'),h:list(t?.h,'h'),correct:[0,1,2].includes(t?.correct)?t.correct:null,img,repairImages};
 })};
}
function issues(o){
 const errs=[],word=key(o.secret);
 if(!o.title.trim())errs.push({id:'title',msg:'Doplň název hry.'});
 if(word.length!==o.tasks.length||!word.every(c=>/^[\p{L}\p{N}]$/u.test(c)))errs.push({id:'secret',msg:'Tajenka musí mít '+o.tasks.length+' znaků (jeden na otázku). Použij písmena nebo číslice. Mezery a spojovníky se nepočítají.'});
 o.tasks.forEach((t,i)=>{
   const num=i+1, have=new Set();
   if(!t.q.trim())errs.push({id:'q'+i,msg:'Doplň znění otázky '+num+'.'});
   if(t.correct===null)errs.push({id:'c'+i+'0',msg:'Označ správnou odpověď u otázky '+num+'.'});
   t.a.forEach((a,j)=>{
     if(!a.trim())errs.push({id:'a'+i+j,msg:'Doplň odpověď '+letters[j]+' u otázky '+num+'.'});
     else {const v=a.trim().replace(/\s+/g,' ').toLocaleLowerCase('cs-CZ');if(have.has(v))errs.push({id:'a'+i+j,msg:'U otázky '+num+' se opakuje odpověď. Každá možnost musí být jiná.'});have.add(v);}
   });
 });
 return errs;
}
function plan(o){
 const n=o.tasks.length,r=seedFn(o.seed),code=o.seed.toString(36).toUpperCase().padStart(7,'0');
 const sequence=shuffle(Array.from({length:n},(_,i)=>i),r);
 const nums=shuffle(Array.from({length:3*n},(_,i)=>i+1),r);
 const word=key(o.secret),tasks=[],errors=[];
 o.tasks.forEach((t,i)=>{
   const id=nums[3*i],pos=sequence.indexOf(i),hit=word[i]??'·';
   const next=pos+1<n?nums[3*sequence[pos+1]]:o.style==='cycle'?nums[3*sequence[0]]:null;
   const falseSigns=shuffle(Array.from(decoys).filter(c=>c!==hit),r);
   let wrong=0;
   const opts=t.a.map((text,j)=>{
     const answer={letter:letters[j],text,to:next,sign:hit,correct:j===(t.correct??0)};
     if(!answer.correct){
       answer.to=nums[3*i+1+wrong];answer.sign=falseSigns[wrong++];
       errors.push({id:answer.to,back:id,position:i+1,sign:answer.sign,answer:text,img:t.repairImages?.[j]??null,hint:t.h[j].trim()||'Tahle odpověď nesedí. Vrať se k otázce a zkontroluj svůj postup.'});
     }
     return answer;
   });
   tasks.push({id,index:i,position:i+1,text:t.q,img:t.img,opts});
 });
 return {n,tasks,errors,order:sequence.map(i=>tasks[i]),code,cycle:o.style==='cycle',word:word.join('')};
}
function reroute(o){
 const prev=plan(o); for(let i=0;i<200;i++){
  const seed=newSeed();if(seed===o.seed)continue;
  const now=plan({...o,seed});
  if(now.order.map(t=>t.id).join()===prev.order.map(t=>t.id).join())continue;
  if(o.tasks.length>1&&now.order.map(t=>t.index).join()===prev.order.map(t=>t.index).join())continue;
  return seed;
 }
 throw Error('Novou trasu se nepodařilo vylosovat. Zkus to znovu.');
}
root.BernioPaperMaker={MAX,MAX_IMAGE_CHARS,MAX_BACKUP_BYTES,bounds,blank,fresh,parse,key,issues,plan,reroute,newSeed};
})(globalThis);
