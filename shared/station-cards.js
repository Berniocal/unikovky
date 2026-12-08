/* Shared printable station cards, matching the team sheets. */
import {themes,illustration} from './team-sheet.js?v=triangl-1';
const W=794,H=1123,S=2,M=36;
const no=n=>String(n).padStart(2,'0');
function round(ctx,x,y,w,h,r=8){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function box(ctx,x,y,w,h,fill,stroke,r=8){round(ctx,x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke();}}
function label(ctx,str,x,y,size=14,bold=false,color='#26343c'){ctx.font=(bold?'bold ':'')+size+'px Arial,sans-serif';ctx.fillStyle=color;ctx.fillText(String(str),x,y);}
function wrap(ctx,str,max,size,bold=false){ctx.font=(bold?'bold ':'')+size+'px Arial,sans-serif';const lines=[];let current='';for(const word of String(str).split(/\s+/)){const next=current?current+' '+word:word;if(current&&ctx.measureText(next).width>max){lines.push(current);current=word;}else current=next;}if(current)lines.push(current);return lines;}
function textBlock(ctx,str,x,y,max,size=14,bold=false,color='#26343c'){
 for(const line of wrap(ctx,str,max,size,bold)){label(ctx,line,x,y+size,size,bold,color);y+=size*1.35;}return y;
}
function header(ctx,game,c,seed,width,t){
 box(ctx,0,0,width,66,t.light,null,8);
 ctx.save();ctx.beginPath();ctx.rect(width-176,0,176,66);ctx.clip();ctx.globalAlpha=.78;
 ctx.translate(width-171,5);ctx.scale(.78,.78);illustration(ctx,game,0,0,t);ctx.restore();
 box(ctx,10,9,65,48,t.accent,null,7);
 ctx.textAlign='center';label(ctx,'STANOVIŠTĚ',42.5,23,9,true,'#fff');label(ctx,no(c.id),42.5,47,24,true,'#fff');ctx.textAlign='left';
 ctx.font='bold 10px Arial,sans-serif';ctx.fillStyle=t.accent;
 if(game==='custom')ctx.fillText(t.title+'  /  VARIANTA '+seed,87,17,width-270);
 else label(ctx,t.title+'  /  VARIANTA '+seed,87,17,10,true,t.accent);
 const title=game==='custom'?c.heading:(c.parent?'Oprava výpočtu':c.title);
 let size=23;ctx.font='bold '+size+'px Arial,sans-serif';
 while(ctx.measureText(title).width>width-270&&size>15){size--;ctx.font='bold '+size+'px Arial,sans-serif';}
 label(ctx,title,87,42,size,true,t.accent);
 label(ctx,game==='custom'?c.category:(c.parent?'Chybná odpověď':c.category),87,57,12,false);
}
// All choices write to the same position; two distinct decoys prevent
// copying a single reward from each card without choosing an answer.
function optionRewards(c,word,seed){
 const position=c.position||c.system,letter=Array.from(word)[position-1];
 if(!letter||c.options.length!==3||c.options.filter(o=>o.correct).length!==1)throw Error('Neplatná tajenka na stanovišti '+c.id);
 const pool=Array.from(/^[0-9]$/.test(letter)?'0123456789':/^[ÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]$/.test(letter)?'ÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ':'ABCDEFGHIJKLMNOPQRSTUVWXYZ').filter(x=>x!==letter);
 let z=(Math.imul(position,0x9e3779b9)^Number(seed)^0x43ac91ef)>>>0;
 const draw=()=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return pool.splice(z%pool.length,1)[0];};
 return c.options.map(o=>({position,letter:o.correct?letter:draw()}));
}
export async function diagramImage(svg,max=240){
 const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
 try{const img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(Error('Nákres nelze načíst.'));img.src=url;});
 const w=Number(img.naturalWidth)||240,h=Number(img.naturalHeight)||114;const width=Math.min(max,w),height=width*h/w;return {img,width,height};
 }finally{URL.revokeObjectURL(url);}
}
async function card(game,c,word,seed,count,tex,mathImage){
 const t=themes[game],width=W-2*M,canvas=document.createElement('canvas');canvas.width=width*S;canvas.height=850*S;
 const ctx=canvas.getContext('2d');ctx.scale(S,S);ctx.fillStyle='#fff';ctx.fillRect(0,0,width,850);
 header(ctx,game,c,seed,width,t);
 const left=12,available=width-24;let y=76;
 const text=(s,size=15,bold=false,color='#26343c')=>{y=textBlock(ctx,s,left,y,available,size,bold,color)+5;};
 const formula=async(f,em=20)=>{const m=await mathImage(tex(f),available-20,em);ctx.drawImage(m.img,left+5,y,m.width,m.height);y+=m.height+8;};
 if(c.parent){
  text('Zvolili jste:',14,true);
  await formula(c.answer,19);
  text(c.explanation,15);
  text('Chybný znak tajenky škrtněte. Po novém výpočtu jej nahraďte znakem u zvolené odpovědi.',13);
  y+=3;box(ctx,left,y,available,34,t.light,t.accent,7);
  label(ctx,'← Vraťte se na stanoviště '+no(c.parent)+' a opravte výpočet.',left+12,y+23,16,true,t.accent);y+=39;
 }else{
  const rewards=optionRewards(c,word,seed);
  text('Vyberte odpověď, zapište její znak do tajenky a přejděte na uvedené stanoviště.',13);
  if(c.observation){text(c.observation.question,15,true,t.accent);text('Za označený symbol dosaďte zjištěný počet.',13);}
  text(c.observation?.maskedPrompt||c.prompt,15);
  const picture=c.observation?.maskedDiagramSvg||c.diagramSvg;
  if(picture){const d=await diagramImage(picture,300);ctx.drawImage(d.img,left+(available-d.width)/2,y,d.width,d.height);y+=d.height+4;}
  else {const f=c.observation?.masked??c.formula;if(f)await formula(f,20);}
  for(let i=0;i<c.options.length;i++){
   const opt=c.options[i],m=await mathImage(tex(opt.answer),available-324,19);
   const h=Math.max(52,m.height+14);
   box(ctx,left,y,available,h,'#fff',t.accent,7);
   box(ctx,left+5,y+5,35,h-10,t.light,null,5);
   ctx.textAlign='center';label(ctx,'ABC'[i],left+22.5,y+h/2+6,17,true,t.accent);ctx.textAlign='left';
   ctx.drawImage(m.img,left+51,y+(h-m.height)/2,m.width,m.height);
   const destX=left+available-146, rewardX=destX-116, reward=rewards[i];
   box(ctx,rewardX,y+5,110,h-10,t.light,null,5);
   box(ctx,destX,y+5,141,h-10,t.light,null,5);
   ctx.textAlign='center';
   label(ctx,'TAJENKA',rewardX+55,y+h/2-7,10,true,t.accent);
   label(ctx,reward.letter+' → '+reward.position,rewardX+55,y+h/2+13,18,true,t.accent);
   label(ctx,'→ Stanoviště '+no(opt.to),destX+70.5,y+h/2+5,14,true,t.accent);
   ctx.textAlign='left';
   y+=h+7;
  }
 }
 if(y>840)throw Error('Obsah stanoviště '+c.id+' je příliš dlouhý.');
 return {canvas,height:Math.ceil(y+4)};
}
export async function downloadStationCards(game,plan,seed,jsPDF,tex,mathImage,progress=()=>{}){
 await progress(20);let done=0;
 const word=Array(plan.tasks.length);for(const r of Object.values(plan.incoming))word[r.position-1]=r.letter;if(word.some(x=>!x)||word.join('').length!==plan.tasks.length)throw Error('Neúplná tajenka.');
 const t=themes[game];if(!t)throw Error('Neznámá hra.');
 const pdf=new jsPDF({orientation:'portrait',unit:'mm',format:'a4',compress:true});
 pdf.setProperties({title:t.title+' – papírová stanoviště – varianta '+seed});
 // Two generous main tasks per page; four compact corrections per page.
 // Retains n A4 pages in total and does not mix instructions and corrections.
 const tasks=plan.tasks.slice().sort((a,b)=>a.id-b.id),errors=plan.all.filter(c=>c.parent).sort((a,b)=>a.id-b.id);
 const batches=[];for(let i=0;i<tasks.length;i+=2)batches.push(tasks.slice(i,i+2));for(let i=0;i<errors.length;i+=4)batches.push(errors.slice(i,i+4));
 for(let page=0;page<batches.length;page++){
  const group=batches[page],top=23,bottom=25,gap=12,slots=group[0].parent?4:2,slot=(H-top-bottom-(slots-1)*gap)/slots,width=W-2*M;
  const canvas=document.createElement('canvas');canvas.width=W*S;canvas.height=H*S;
  const ctx=canvas.getContext('2d');ctx.scale(S,S);ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
  for(let i=0;i<group.length;i++){
   const block=await card(game,group[i],word.join(''),seed,tasks.length,tex,mathImage),y=top+i*(slot+gap);
   const ratio=Math.min(1,(slot-14)/block.height),w=width*ratio,h=block.height*ratio;
   ctx.drawImage(block.canvas,0,0,block.canvas.width,block.height*S,M+(width-w)/2,y+7,w,h);
   ctx.strokeStyle='#9da9ad';ctx.lineWidth=.9;ctx.setLineDash([6,4]);ctx.strokeRect(M-5,y,width+10,slot);ctx.setLineDash([]);
   await progress(window.BernioPDFProgress.item(++done,plan.all.length));
  }
  ctx.textAlign='right';label(ctx,t.title+' · '+seed+' · '+(page+1)+'/'+batches.length,W-M,H-8,11,false,'#53636b');
  if(page)pdf.addPage();pdf.addImage(canvas,'PNG',0,0,210,297,undefined,'FAST');
 }
 await window.BernioPDFProgress.save(pdf,t.title+'_varianta_'+seed+'_'+tasks.length+'_papirova_stanoviste.pdf',progress);
}

// Keep custom print cards aligned with the same header and rounded panels as the ready-made games.
export {header as drawPaperCardHeader,box as drawPaperCardPanel};
