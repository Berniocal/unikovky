/* ALFA: download the selected exercise set as an A4 PDF, with MathJax SVG formulas. */
(function(){
'use strict';
const SUP='¹²³⁴⁵⁶';
function tex(s){
 return String(s).replace(/[¹²³⁴⁵⁶]/g,c=>'^{' +(SUP.indexOf(c)+1)+'}')
 .replace(/−/g,'-').replace(/≠/g,'\\ne ').replace(/□/g,'\\square ').replace(/▢/g,'\\boxed{\\ ?\\ }')
 .replace(/(\d+)\/(\d+)/g,'\\frac{$1}{$2}').replace(/ a zároveň /g,'\\quad\\land\\quad ')
 .replace(/ nebo /g,'\\quad\\lor\\quad ').replace(/ \(([a-z]) libovolné\)/g,'\\quad($1\\ \\text{libovolné})')
 .replace(/;/g,';\\quad ').replace(/ : /g,'\\mathbin{:} ');
}
function terms(s){
 const t=s.replace(/\s+/g,'').replace(/−/g,'-');
 const chunks=t.match(/[+-]?[^+-]+/g)||[];
 if(!chunks.length)throw Error('Prázdný mnohočlen');
 return chunks.map(chunk=>{
  const m=chunk.match(/^([+-]?)(\d*)([a-z]?)([¹²³⁴⁵⁶]?)$/);
  if(!m||(!m[2]&&!m[3]))throw Error('Neplatný člen: '+chunk);
  return {c:(m[1]==='-'?-1:1)*Number(m[2]||1),e:m[3]?(m[4]?SUP.indexOf(m[4])+1:1):0,v:m[3]};
 });
}
function arr(s){const a=[0];for(const t of terms(s))a[t.e]=(a[t.e]||0)+t.c;return Array.from({length:a.length},(_,i)=>a[i]||0);}
function trim(a){while(a.length>1&&!a.at(-1))a.pop();return a;}
function poly(a,v){let result='';for(let i=a.length-1;i>=0;i--){const n=a[i]||0;if(!n)continue;const t=(i&&Math.abs(n)===1?'':Math.abs(n))+(i?v+(i>1?'^{'+i+'}':''):'');result+=(result?(n<0?'-':'+'):(n<0?'-':''))+t;}return result||'0';}
const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);a.forEach((v,i)=>b.forEach((w,j)=>c[i+j]+=v*w));return trim(c);};
const sub=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)-(b[i]||0)));
const vOf=s=>s.match(/[a-z]/)?.[0]||'x';
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function fraction(n,d){const g=gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d;}return d===1?String(n):(n<0?'-':'')+'\\frac{'+Math.abs(n)+'}{'+d+'}';}
const par=s=>'\\left('+s+'\\right)';
const fr=(a,b)=>'\\frac{'+a+'}{'+b+'}';
function divisionParts(f){const m=f.match(/^\((.*?)\) : \((.*?)\)$/);if(!m)throw Error('Dělení: '+f);return m.slice(1);}
function expanded(a,b,v){
 const raw=[];for(let i=a.length-1;i>=0;i--)if(a[i])for(let j=b.length-1;j>=0;j--)if(b[j])raw.push({c:a[i]*b[j],e:i+j});
 return raw.map((t,i)=>(t.c<0?'-':i?'+':'')+(t.e&&Math.abs(t.c)===1?'':Math.abs(t.c))+(t.e?v+(t.e>1?'^{'+t.e+'}':''):'')).join('')||'0';
}
function condition(D,v){
 const a=arr(D),root=fraction(-a[0],a[1]);
 return tex(D)+'\\ne0\\quad\\Longrightarrow\\quad '+poly([0,a[1]],v)+'\\ne '+(-a[0])+'\\quad\\Longrightarrow\\quad '+v+'\\ne '+root;
}
function solution(c){
 const ans=c.options.find(o=>o.correct).answer,steps=[];
 const T=(label,formula)=>steps.push({label,formula});
 const f=c.formula;
 switch(c.system){
 case 1:{
  const [A,D]=divisionParts(f),v=A.match(/[a-z]/g);
  function mon(s){const m=s.replace(/−/g,'-').match(/^(-?\d+)((?:[a-z][¹²³⁴⁵⁶]?)+)$/);if(!m)throw Error('Jednočlen');return {c:Number(m[1]),p:Object.fromEntries([...m[2].matchAll(/([a-z])([¹²³⁴⁵⁶]?)/g)].map(t=>[t[1],t[2]?SUP.indexOf(t[2])+1:1]))};}
  const a=mon(A),d=mon(D);
  T('Vydělíme koeficienty a odečteme exponenty stejných proměnných.',fr(tex(A),tex(D))+'='+fr(String(a.c),String(d.c))+'\\cdot '+Object.keys(a.p).map(k=>k+'^{'+a.p[k]+'-'+(d.p[k]||0)+'}').join('\\cdot '));
  T('Výsledek',tex(ans));break;}
 case 2:{
  const [,D]=divisionParts(f);const variables=[...new Set(D.match(/[a-z]/g))];
  T('Dělitel nesmí být nula.',tex(D)+'\\ne0');
  T('Součin je nenulový, právě když je každý činitel nenulový.',variables.map(k=>k+'\\ne0').join('\\quad\\land\\quad '));break;}
 case 3:case 4:{
  const [A,D]=divisionParts(f),a=terms(A),v=vOf(A);
  const sum=a.map((t,i)=>{const n=poly(Array.from({length:t.e+1},(_,j)=>j===t.e?Math.abs(t.c):0),v);return (t.c<0?'-':i?'+':'')+fr(n,tex(D));}).join('');
  T('Každý člen dělence vydělíme jednočlenem.',fr(tex(A),tex(D))+'='+sum);
  T(c.system===3?'Pozor na znaménka: záporné děleno záporným je kladné.':'Zkrátíme koeficienty a odečteme exponenty.',tex(ans));
  T('Zkouška násobením',par(tex(D))+par(tex(ans))+'='+tex(A));break;}
 case 5:{
  const [,D]=divisionParts(f);T('Nulu nesmí mít celý dělitel. Vyřešíme nerovnost.',condition(D,vOf(D)));break;}
 case 6:case 9:case 12:{
  const [A,D]=divisionParts(f),qText=ans.split(';')[0],v=vOf(D),d=arr(D),q=arr(qText),a=arr(A);let remainder=a;
  if(c.system===12)T('Podmínka',condition(D,v));
  for(let k=q.length-1;k>=0;k--){if(!q[k])continue;
   const term=Array(k+1).fill(0);term[k]=q[k];const leading=Array(remainder.length).fill(0);leading[leading.length-1]=remainder.at(-1);
   const leadD=Array(d.length).fill(0);leadD[leadD.length-1]=d.at(-1);
   const product=mul(d,term),next=sub(remainder,product);
   T('Vydělíme vedoucí členy.',fr(poly(leading,v),poly(leadD,v))+'='+poly(term,v));
   T('Vynásobíme dělitelem a odečteme.',par(poly(remainder,v))+'-'+par(poly(product,v))+'='+poly(next,v));remainder=next;
  }
  if(remainder.some(Boolean)||sub(a,mul(d,q)).some(Boolean))throw Error('Dělení se zbytkem');
  T('Podíl (zbytek 0)',tex(ans));
  T('Zkouška násobením',par(tex(D))+par(tex(qText))+'='+tex(A));break;}
 case 7:case 10:case 11:{
  let D,Q;
  if(c.system===11){const m=f.match(/^□ : \((.*?)\) = (.*)$/);[,D,Q]=m;}
  else {const m=f.match(/^\((.*?)\)\((.*?)\) = \?$/);[,D,Q]=m;}
  const v=vOf(D),d=arr(D),q=arr(Q);
  T('Vynásobíme každý člen první závorky každým členem druhé.',par(tex(D))+par(tex(Q))+'='+expanded(d,q,v));
  T('Sečteme členy se stejnou mocninou.',tex(ans));
  if(sub(mul(d,q),arr(ans)).some(Boolean))throw Error('Chyba zkoušky');break;}
 case 8:{
  const m=f.match(/^\((.*?)\) − \((.*?)\)$/),A=m[1],B=m[2],v=vOf(A);
  const a=arr(A),b=arr(B);
  T('Před druhou závorkou je minus, proto změníme znaménka všech jejích členů.',tex(A)+(poly(b.map(n=>-n),v).startsWith('-')?'':'+')+poly(b.map(n=>-n),v));
  T('Sečteme členy se stejnou mocninou.',tex(ans));
  if(sub(sub(a,b),arr(ans)).some(Boolean))throw Error('Chyba odečtení');break;}
 default:throw Error('Neznámá úloha');
 }
 return steps;
}
let libs;
function loadScript(url){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=url;s.onload=resolve;s.onerror=()=>{s.remove();reject(Error('Nepodařilo se načíst knihovnu pro PDF. Zkontrolujte připojení.'));};document.head.appendChild(s);});}
function ready(){
 if(!libs)libs=(async()=>{
  if(!window.MathJax?.tex2svgPromise){window.MathJax={startup:{typeset:false},svg:{fontCache:'none'}};await loadScript('https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js');await window.MathJax.startup.promise;}
  if(!window.jspdf?.jsPDF)await loadScript('https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js');
 })().catch(e=>{libs=null;throw e;});
 return libs;
}
const W=794,H=1123,M=48,S=2;
function page(seed,solved,index){
 const canvas=document.createElement('canvas');canvas.width=W*S;canvas.height=H*S;
 const ctx=canvas.getContext('2d');ctx.scale(S,S);ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#152a3a';ctx.font='bold 23px Arial,sans-serif';ctx.fillText('ALFA – Únik z vesmírné stanice',M,53);
 ctx.font='15px Arial,sans-serif';ctx.fillText((solved?'Vzorové řešení':'Zadání')+'  ·  Matematika, 8. třída  ·  Varianta '+seed,M,81);
 ctx.strokeStyle='#a5b1b8';ctx.beginPath();ctx.moveTo(M,95);ctx.lineTo(W-M,95);ctx.stroke();
 ctx.font='12px Arial,sans-serif';ctx.fillStyle='#53636c';ctx.fillText('ALFA  /  varianta '+seed,M,H-28);ctx.textAlign='right';ctx.fillText(String(index),W-M,H-28);ctx.textAlign='left';
 return {canvas,ctx,y:118};
}
function lines(ctx,text,max){const words=text.split(/\s+/),out=[];let line='';for(const word of words){const next=line?line+' '+word:word;if(line&&ctx.measureText(next).width>max){out.push(line);line=word;}else line=next;}if(line)out.push(line);return out;}
function textBlock(ctx,text,x,y,max,size=14,weight='normal',color='#1c2933'){
 ctx.font=weight+' '+size+'px Arial,sans-serif';ctx.fillStyle=color;
 for(const line of lines(ctx,text,max)){ctx.fillText(line,x,y+size);y+=size*1.35;}return y;
}
async function mathImage(formula,max,em=18){
 const node=await window.MathJax.tex2svgPromise(formula,{display:true});const svg=node.querySelector('svg');
 if(!svg||node.querySelector('[data-mjx-error]'))throw Error('Nelze vykreslit vzorec: '+formula);
 const vb=svg.getAttribute('viewBox').split(/\s+/).map(Number);
 let width=vb[2]/1000*em,height=vb[3]/1000*em;
 const ratio=Math.min(1,max/width);width*=ratio;height*=ratio;
 svg.setAttribute('width',String(Math.ceil(width*S)));svg.setAttribute('height',String(Math.ceil(height*S)));svg.setAttribute('color','#172531');svg.setAttribute('xmlns','http://www.w3.org/2000/svg');
 const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml;charset=utf-8'}));
 try{const img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(Error('Vzorec nelze převést do PDF.'));img.src=url;});return {img,width,height};}finally{URL.revokeObjectURL(url);}
}
async function exercise(c,solved){
 const width=W-2*M,canvas=document.createElement('canvas');canvas.width=width*S;canvas.height=1600*S;
 const ctx=canvas.getContext('2d');ctx.scale(S,S);ctx.fillStyle='#fff';ctx.fillRect(0,0,width,1600);
 let y=textBlock(ctx,(c.position||c.system)+'. '+c.title+' – '+c.category,0,0,width,16,'bold','#115c60')+5;
 if(c.observation){y=textBlock(ctx,c.observation.question,0,y,width,14,'bold')+4;if(solved)y=textBlock(ctx,'Zjištěný počet: '+c.observation.count,0,y,width,14)+5;else y=textBlock(ctx,'Za označený symbol dosaďte zjištěný počet.',0,y,width,13)+5;}
 y=textBlock(ctx,c.observation&&!solved?(c.observation.maskedPrompt||c.prompt):c.prompt,0,y,width,14)+7;
 const draw=async(f,em=18,x=0)=>{const m=await mathImage(f,width-x,em);ctx.drawImage(m.img,x,y,m.width,m.height);y+=m.height+8;};
 await draw(tex(c.observation&&!solved?c.observation.masked:c.formula),19);
 if(solved){
  for(const step of solution(c)){y=textBlock(ctx,step.label,0,y,width,13,'normal','#465661')+3;await draw(step.formula,17,12);}
 }else{
  const labels=['A','B','C'];for(let i=0;i<c.options.length;i++){y= textBlock(ctx,labels[i]+')',0,y,24,13,'bold');y-=17.55;await draw(tex(c.options[i].answer),16,26);}
  y+=7;
 }
 return {canvas,height:Math.ceil(y+9)};
}
async function download(cards,seed,solved){
 await ready();
 const {jsPDF}=window.jspdf,pdf=new jsPDF({orientation:'portrait',unit:'mm',format:'a4',compress:true});
 pdf.setProperties({title:'ALFA – '+(solved?'vzorové řešení':'zadání')+' – varianta '+seed});
 const tasks=Object.values(cards).filter(c=>c.system).sort((a,b)=>a.system-b.system);
 let index=1,p=page(seed,solved,index);
 function flush(){if(index>1)pdf.addPage();pdf.addImage(p.canvas,'PNG',0,0,210,297,undefined,'FAST');}
 for(const c of tasks){
  const block=await exercise(c,solved);
  if(p.y+block.height>H-55&&p.y>118){flush();p=page(seed,solved,++index);}
  if(block.height>H-55-118)throw Error('Úloha se nevejde na stránku.');
  p.ctx.drawImage(block.canvas,0,0,block.canvas.width,block.height*S,M,p.y,W-2*M,block.height);
  p.y+=block.height+8;p.ctx.strokeStyle='#d5dde0';p.ctx.beginPath();p.ctx.moveTo(M,p.y);p.ctx.lineTo(W-M,p.y);p.ctx.stroke();p.y+=12;
 }
 flush();pdf.save('ALFA_varianta_'+seed+'_'+tasks.length+'_'+(solved?'reseni':'zadani')+'.pdf');
}

/* Paper mode: the shared 36 station cards form a 12-task cycle with 24 correction detours. */
function paperPlan(cards,word){
 const all=Object.values(cards).sort((a,b)=>a.id-b.id),tasks=all.filter(c=>c.system),incoming={};
 if(![6,8,12].includes(tasks.length)||all.length!==3*tasks.length||Array.from(word).length!==tasks.length)throw Error('Neplatná sada kartiček.');
 for(const c of tasks){
  const next=c.options.filter(o=>o.correct);
  if(next.length!==1||!cards[next[0].to]?.system||incoming[next[0].to])throw Error('Neplatná správná trasa.');
  incoming[next[0].to]={from:c.id,position:c.position||c.system,letter:Array.from(word)[(c.position||c.system)-1]};
  for(const opt of c.options.filter(o=>!o.correct)){if(cards[opt.to]?.parent!==c.id)throw Error('Neplatná opravná odbočka.');}
 }
 let p=tasks[0].id;const seen=new Set();for(let i=0;i<tasks.length;i++){if(seen.has(p))throw Error('Neúplná trasa.');seen.add(p);p=cards[p].options.find(o=>o.correct).to;}if(p!==tasks[0].id)throw Error('Trasa se neuzavírá.');
 return {all,tasks,incoming};
}
const stationNo=n=>String(n).padStart(2,'0');
async function printCard(c,incoming,seed,count){
 const width=W-2*M,canvas=document.createElement('canvas');canvas.width=width*S;canvas.height=600*S;
 const ctx=canvas.getContext('2d');ctx.scale(S,S);ctx.fillStyle='#fff';ctx.fillRect(0,0,width,600);
 ctx.fillStyle='#f0f3f4';ctx.fillRect(0,0,width,43);
 ctx.font='bold 24px Arial,sans-serif';ctx.fillStyle='#152a3a';ctx.fillText('Stanoviště '+stationNo(c.id),13,29);
 ctx.font='12px Arial,sans-serif';ctx.textAlign='right';ctx.fillText('ALFA  /  varianta '+seed,width-13,28);ctx.textAlign='left';
 const left=14,available=width-2*left;let y=53;
 const text=(t,size=14,weight='normal',color='#1c2933')=>{y=textBlock(ctx,t,left,y,available,size,weight,color)+4;};
 const math=async(f,em=18)=>{const m=await mathImage(f,available,em);ctx.drawImage(m.img,left,y,m.width,m.height);y+=m.height+6;};
 if(c.parent){
  text('Chybná odpověď',16,'bold','#8b3c23');
  await math(tex(c.answer));
  text(c.explanation,15);
  y+=4;text('Vraťte se na stanoviště '+stationNo(c.parent)+'.',17,'bold');
  text('Opravte výpočet a zvolte jinou odpověď.',13);
 }else{
  const prev=incoming[c.id];
  text('Pokud přicházíte ze stanoviště '+stationNo(prev.from)+': zapište do tajenky '+prev.letter+' na místo '+prev.position+'.',14,'bold','#115c60');
  text('Na startu tento pokyn přeskočte. Po návratu na start po '+count+' úlohách hru ukončete.',12);
  text(c.title+' – '+c.category,15,'bold');
  if(c.observation){text(c.observation.question,14,'bold');text('Za označený symbol dosaďte zjištěný počet na papíře.',13);}
  text(c.observation?.maskedPrompt||c.prompt,14);
  await math(tex(c.observation?.masked||c.formula),19);
  for(let i=0;i<c.options.length;i++){
   const opt=c.options[i],m=await mathImage(tex(opt.answer),available-185,16);
   ctx.font='bold 14px Arial,sans-serif';ctx.fillStyle='#152a3a';ctx.fillText('ABC'[i]+')',left,y+15);ctx.drawImage(m.img,left+27,y,m.width,m.height);
   ctx.font='bold 15px Arial,sans-serif';ctx.textAlign='right';ctx.fillText('→ stanoviště '+stationNo(opt.to),width-left,y+15);ctx.textAlign='left';y+=Math.max(22,m.height+6);
  }
 }
 if(y>590)throw Error('Text stanoviště '+c.id+' je příliš dlouhý.');
 return {canvas,height:Math.ceil(y+9)};
}
async function downloadPaper(cards,seed,word){
 const plan=paperPlan(cards,word);await ready();
 const {jsPDF}=window.jspdf,pdf=new jsPDF({orientation:'portrait',unit:'mm',format:'a4',compress:true});
 pdf.setProperties({title:'ALFA – papírová stanoviště – varianta '+seed});
 const top=25,bottom=25,gap=10,slot=(H-top-bottom-2*gap)/3,width=W-2*M;
 for(let i=0;i<plan.all.length;i+=3){
  const canvas=document.createElement('canvas');canvas.width=W*S;canvas.height=H*S;
  const ctx=canvas.getContext('2d');ctx.scale(S,S);ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
  for(let j=0;j<3;j++){
   const c=plan.all[i+j],block=await printCard(c,plan.incoming,seed,plan.tasks.length),y=top+j*(slot+gap);
   const ratio=Math.min(1,(slot-8)/block.height),w=width*ratio,h=block.height*ratio;
   ctx.drawImage(block.canvas,0,0,block.canvas.width,block.height*S,M+(width-w)/2,y+4,w,h);
   ctx.strokeStyle='#52636a';ctx.lineWidth=1;ctx.setLineDash([6,4]);ctx.strokeRect(M-5,y,width+10,slot);ctx.setLineDash([]);
  }
  ctx.fillStyle='#52636a';ctx.font='11px Arial,sans-serif';ctx.textAlign='right';ctx.fillText('ALFA · '+seed+' · '+(i/3+1)+'/'+plan.tasks.length,W-M,H-8);
  if(i)pdf.addPage();pdf.addImage(canvas,'PNG',0,0,210,297,undefined,'FAST');
 }
 pdf.save('ALFA_varianta_'+seed+'_'+plan.tasks.length+'_papirova_stanoviste.pdf');
}

async function downloadTeam(n=12){
 await ready();
 const {jsPDF}=window.jspdf,pdf=new jsPDF({orientation:'portrait',unit:'mm',format:'a4',compress:true});
 const canvas=document.createElement('canvas');canvas.width=W*S;canvas.height=H*S;
 const ctx=canvas.getContext('2d');ctx.scale(S,S);ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
 for(let i=0;i<2;i++){
  const y=32+i*552,left=48,width=W-96;
  ctx.fillStyle='#152a3a';ctx.font='bold 24px Arial,sans-serif';ctx.fillText('ALFA – Týmový list',left,y+30);
  ctx.font='15px Arial,sans-serif';ctx.fillText('Název týmu: __________________________   Číslo týmu: ______',left,y+76);
  ctx.fillText('Startovní stanoviště: ______    Čas: ______    Chyby: ______',left,y+116);
  ctx.font='bold 16px Arial,sans-serif';ctx.fillText('Tajenka – zapisujte znaky do správných políček',left,y+164);
  const w=width/n;
  for(let j=0;j<n;j++){ctx.strokeStyle='#40505a';ctx.strokeRect(left+j*w,y+190,w,54);ctx.font='12px Arial,sans-serif';ctx.fillStyle='#152a3a';ctx.fillText(String(j+1),left+j*w+5,y+204);}
  ctx.font='14px Arial,sans-serif';ctx.fillText('Výpočty a poznámky:',left,y+285);
  ctx.strokeStyle='#c1cbd0';for(let j=0;j<6;j++){ctx.beginPath();ctx.moveTo(left,y+310+j*31);ctx.lineTo(left+width,y+310+j*31);ctx.stroke();}
 }
 ctx.strokeStyle='#54646c';ctx.setLineDash([6,4]);ctx.beginPath();ctx.moveTo(20,H/2);ctx.lineTo(W-20,H/2);ctx.stroke();
 pdf.addImage(canvas,'PNG',0,0,210,297,undefined,'FAST');pdf.save('ALFA_tymovy_list_'+n+'.pdf');
}


async function downloadStations(n,tokens,QR){
 if(![6,8,12].includes(n))throw Error('Neplatný počet úloh.');
 await ready();const {jsPDF}=window.jspdf,pdf=new jsPDF({orientation:'portrait',unit:'mm',format:'a4',compress:true});
 for(let i=0;i<3*n;i++){
  const j=i%9;if(i&&j===0)pdf.addPage();
  const x=10+(j%3)*63.333,y=12+Math.floor(j/3)*91;
  pdf.setDrawColor(120);pdf.setLineDashPattern([1.5,1.5],0);pdf.rect(x,y,63.333,91);pdf.setLineDashPattern([],0);
  pdf.setFont('helvetica','bold');pdf.setFontSize(23);pdf.text(String(i+1).padStart(2,'0'),x+31.666,y+13,{align:'center'});
  const qr=new QR(-1,1);qr.addData(tokens[i+1]);qr.make();const count=qr.getModuleCount(),size=48/(count+8),left=x+(63.333-48)/2+4*size,top=y+21+4*size;
  pdf.setFillColor(0,0,0);for(let r=0;r<count;r++)for(let c=0;c<count;c++)if(qr.isDark(r,c))pdf.rect(left+c*size,top+r*size,size+0.015,size+0.015,'F');
  pdf.setFontSize(10);pdf.text('BERNIO',x+31.666,y+81,{align:'center'});
 }pdf.save('Bernio_QR_'+(3*n)+'_stanovist.pdf');
}

window.AlfaPDF={download,downloadPaper,downloadTeam,downloadStations,paperPlan,solution,tex};
})();