/* Offline A4 PDF exporter. Images and Czech fonts are rendered locally. */
(function(root){
'use strict';
const W=1240,H=1754,M=76, right=W-M, contentWidth=W-2*M, foot=H-62;
const sheetModule=()=>import('../shared/team-sheet.js?v=custom-1');
const ink='#152329',dim='#435359',line='#a5b1b2',accent='#15534e',pale='#edf4f2';
function canvas(w=W,h=H){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function font(c,size,bold){c.font=(bold?'700 ':'400 ')+size+'px Arial, sans-serif';c.textBaseline='top';}
function text(c,s,x,y,size=28,bold=false,color=ink){font(c,size,bold);c.fillStyle=color;c.fillText(s,x,y);}
function wrap(c,value,width,size,bold){
 font(c,size,bold);const result=[];
 for(const raw of String(value).trim().split(/\r?\n/)){
   let row='';
   for(const word of raw.trim().split(/\s+/).filter(Boolean)){
     const next=row?row+' '+word:word;
     if(c.measureText(next).width<=width){row=next;continue;}
     if(row)result.push(row);
     if(c.measureText(word).width<=width){row=word;continue;}
     row='';
     for(const letter of Array.from(word)){
       if(row&&c.measureText(row+letter).width>width){result.push(row);row='';}
       row+=letter;
     }
   }
   result.push(row);
 }
 return result;
}
function para(c,s,x,y,width,size=28,gap=36,bold=false,color=ink){
 const lines=wrap(c,s,width,size,bold);
 lines.forEach((v,i)=>text(c,v,x,y+i*gap,size,bold,color));return y+lines.length*gap;
}
function fit(c,value,x,y,width,sizes,gapFactor,maxHeight,bold){
 const str=String(value).trim().replace(/\s+/gu,' ');
 for(const size of sizes){
  const step=Math.ceil(size*gapFactor);
  if(wrap(c,str,width,size,bold).length*step<=maxHeight)return para(c,str,x,y,width,size,step,bold);
 }
 throw Error('Název nebo úvod je na týmový list příliš dlouhý. Zkus ho zkrátit.');
}
function panel(c,x,y,w,h,fill,stroke=null,r=12){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
 if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke();}
}
function cardHeader(c,id,heading,label,plan,art){
 panel(c,26,12,contentWidth-52,103,pale);
 panel(c,42,23,126,81,accent);
 text(c,'STANOVIŠTĚ',50,31,16,true,'#fff');
 font(c,41,true);text(c,jid(id),105-c.measureText(jid(id)).width/2,50,41,true,'#fff');
 c.save();c.beginPath();c.rect(187,21,contentWidth-455,81);c.clip();
 text(c,label+'  /  VARIANTA '+plan.code,193,29,18,true,accent);
 text(c,heading,193,55,34,true,accent);
 c.restore();
 c.save();c.translate(contentWidth-247,22);c.globalAlpha=.78;art.illustration(c,'custom',0,0,art.themes.custom);c.restore();
}
function box(c,x,y,w,h,fill='#fff',stroke=line){c.fillStyle=fill;c.fillRect(x,y,w,h);if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.strokeRect(x,y,w,h);}}
function jid(id){return String(id).padStart(2,'0');}
function base(plan,label){
 const cv=canvas(),c=cv.getContext('2d');box(c,0,0,W,H,'#fff',null);
 c.strokeStyle=line;c.lineWidth=2;c.beginPath();c.moveTo(M,foot);c.lineTo(right,foot);c.stroke();
 text(c,'BERNIO  /  VLASTNÍ ÚNIKOVKY',M,foot+10,20,true,accent);
 const f=label+' · '+plan.code;font(c,20,false);text(c,f,right-c.measureText(f).width,foot+10,20,false,dim);
 return cv;
}
async function loadImg(data,id){
 if(!data)return null;
 const img=new Image();img.src=data;try{await img.decode()}catch{throw Error('Obrázek u stanoviště '+jid(id)+' nejde načíst. Vlož ho znovu.');}
 if(!img.naturalWidth||!img.naturalHeight)throw Error('Obrázek u stanoviště '+jid(id)+' nemá platný rozměr.');
 return img;
}
async function mainCard(t,plan,art){
 const im=await loadImg(t.img,t.id),cv=canvas(contentWidth,2000),c=cv.getContext('2d'), x=26,width=contentWidth-2*x;
 cardHeader(c,t.id,'Otázka','VLASTNÍ ÚNIKOVKA',plan,art);
 let y=para(c,t.text,x,137,width,31,40,true)+14;
 if(im){
  const k=Math.min(width/im.naturalWidth,310/im.naturalHeight);
  const dw=im.naturalWidth*k,dh=im.naturalHeight*k;c.drawImage(im,(contentWidth-dw)/2,y,dw,dh);y+=dh+17;
 }
 for(const o of t.opts){
   const lines=wrap(c,o.text,width-92,28,false),height=lines.length*34+56;
   if(y+height>1550)throw Error('Stanoviště '+jid(t.id)+' je moc dlouhé na jednu stránku. Zkrať text nebo odeber prázdné řádky.');
   panel(c,x,y,width,height,pale,line);
   text(c,o.letter,x+18,y+13,30,true,accent);
   para(c,o.text,x+68,y+14,width-92,28,34);
   const ref=o.to===null?'Cíl':'Stanoviště '+jid(o.to);
   text(c,'Zapiš '+o.sign+' do políčka '+t.position+'   →   '+ref,x+68,y+lines.length*34+16,23,true,accent);
   y+=height+10;
 }
 return {cv,h:y+15};
}
function errCard(e,answer,plan,art){
 const cv=canvas(contentWidth,1800),c=cv.getContext('2d'), x=26,width=contentWidth-2*x;
 cardHeader(c,e.id,'Oprava odpovědi','SLEPÁ ODBOČKA',plan,art);
 let y=para(c,'Zvolená odpověď: '+answer,x,137,width,26,34,true)+12;
 y=para(c,e.hint,x,y,width,29,37)+13;
 if(y+131>1550)throw Error('Nápověda u stanoviště '+jid(e.id)+' je moc dlouhá na jednu stránku.');
 y=para(c,'Škrtni '+e.sign+' v políčku '+e.position+'.',x,y,width,25,32)+8;
 panel(c,x,y,width,57,pale,line);
 text(c,'←  Vrať se na stanoviště '+jid(e.back)+'.',x+13,y+12,27,true,accent);
 return {cv,h:y+73};
}
function teamPage(project,plan,art){
 const cv=canvas(),c=cv.getContext('2d');
 const sheet=art.renderTeamSheet('custom',plan.n,plan.code,{
  title:project.title,start:plan.cycle?null:jid(plan.order[0].id)
 });
 c.drawImage(sheet,0,0,W,H);sheet.width=sheet.height=1;
 return cv;
}
function introPage(project,plan){
 const cv=base(plan,'Úvod pro hráče'),c=cv.getContext('2d');
 text(c,'ÚVOD PRO HRÁČE',M,76,25,true,accent);
 const y=fit(c,project.title,M,112,contentWidth,[49,43,37,30],1.14,245,true)+28;
 para(c,project.intro.trim().replace(/\s+/gu,' '),M,y,contentWidth,30,40);
 return cv;
}
function teacherPages(project,plan){
 const pages=[];let cv,c,y;
 function next(first=false){
   cv=base(plan,'Klíč pro učitele');pages.push(cv);c=cv.getContext('2d');
   text(c,'KLÍČ PRO UČITELE • NEVĚŠET KE STANOVIŠTÍM',M,76,25,true,accent);
   y=fit(c,project.title,M,112,contentWidth,[49,43,37,30],1.14,245,true)+22;
   if(first){
    y=para(c,'Tajenka: '+plan.word,M,y,contentWidth,35,42,true)+15;
    y=para(c,plan.cycle?'Každému týmu můžeš dát jiné startovní číslo ze seznamu níže. Hrají v okruhu. Končí po návratu na svůj start s vyplněnou tajenkou.':'Všechny týmy startují na '+jid(plan.order[0].id)+'. Správná volba na posledním stanovišti vede do cíle.',M,y,contentWidth,27,35)+32;
   }
 }
 next(true);
 for(const t of plan.order){
  const o=t.opts.find(a=>a.correct),header='Stanoviště '+jid(t.id)+'  •  '+o.letter+'  •  '+o.sign+' na pozici '+t.position+'  •  '+(o.to===null?'Cíl':'dál na '+jid(o.to));
  const hh=40+wrap(c,o.text,contentWidth-36,26,false).length*34+25;if(y+hh>foot-28)next();
  box(c,M,y,contentWidth,hh,pale,null);
  text(c,header,M+18,y+10,26,true,accent);
  para(c,o.text,M+18,y+47,contentWidth-36,26,34);
  y+=hh+10;
 }
 return pages;
}
async function booklet(project,plan,progress){
 const art=await sheetModule(), photos=[],total=plan.tasks.length+plan.errors.length;
 const wrong=new Map(plan.tasks.flatMap(t=>t.opts.filter(o=>!o.correct).map(o=>[o.to,o.text])));
 let done=0,cv=null,c,y;
 async function savePage(page,number=true){
   const ctx=page.getContext('2d'),n=String(photos.length+1);
   if(number){font(ctx,20);text(ctx,n,(W-ctx.measureText(n).width)/2,foot+10,20,false,dim);}
   photos.push(await jpeg(page));page.width=page.height=1;
 }
 await savePage(teamPage(project,plan,art),false);
 if(project.intro.trim())await savePage(introPage(project,plan));
 for(const page of teacherPages(project,plan))await savePage(page);
 async function group(cards,label,make,limit){
  cv=null;let onPage=0;
  for(const entry of cards.sort((a,b)=>a.id-b.id)){
   const block=await make(entry);
   if(!cv||onPage===limit||y+block.h>foot-24){
     if(cv)await savePage(cv);
     cv=base(plan,label);c=cv.getContext('2d');y=85;onPage=0;text(c,label.toUpperCase(),M,42,22,true,dim);
   }
   c.drawImage(block.cv,0,0,contentWidth,block.h,M,y,contentWidth,block.h);
   block.cv.width=block.cv.height=1;
   c.strokeStyle=line;c.lineWidth=2;c.setLineDash([10,8]);c.strokeRect(M,y,contentWidth,block.h);c.setLineDash([]);
   y+=block.h+20;onPage++;
   await progress(5+Math.round(88*++done/total));
  }
  if(cv)await savePage(cv);
 }
 await group([...plan.tasks],'Karty s otázkami',t=>mainCard(t,plan,art),2);
 await group([...plan.errors],'Karty slepých odboček',e=>errCard(e,wrong.get(e.id),plan,art),4);
 return photos;
}
function jpeg(cv){return new Promise((ok,no)=>cv.toBlob(b=>b?ok(b):no(Error('Nepodařilo se vytvořit stránku PDF.')),'image/jpeg',.91));}
async function documentPDF(pages,progress){
 // Each page embeds one locally rendered RGB JPEG. Byte offsets are UTF-8 byte lengths.
 const bytes=[],offsets=[],enc=new TextEncoder();let pos=0;
 function add(value){const a=typeof value==='string'?enc.encode(value):value;bytes.push(a);pos+=a.byteLength??a.size;}
 function obj(n,body,end=''){offsets[n]=pos;add(n+' 0 obj\n');for(const part of body)add(part);add(end+'\nendobj\n');}
 add('%PDF-1.4\n%âãÏÓ\n');
 obj(1,['<< /Type /Catalog /Pages 2 0 R >>']);
 obj(2,['<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>']);
 for(let i=0;i<pages.length;i++){
   const id=3+i*3,photo=pages[i],ops='q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n';
   obj(id,['<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>']);
   obj(id+1,['<< /Type /XObject /Subtype /Image /ColorSpace /DeviceRGB /BitsPerComponent 8 /Width '+W+' /Height '+H+' /Filter /DCTDecode /Length '+photo.size+' >>\nstream\n',photo],'\nendstream');
   obj(id+2,['<< /Length '+ops.length+' >>\nstream\n',ops],'endstream');
   await progress(93+Math.floor(5*(i+1)/pages.length));
 }
 const xref=pos;add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
 for(let i=1;i<offsets.length;i++)add(String(offsets[i]).padStart(10,'0')+' 00000 n \n');
 add('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
 return new Blob(bytes,{type:'application/pdf'});
}
root.BernioPaperPDF={async render(project,plan,progress){return documentPDF(await booklet(project,plan,progress),progress);}};
})(globalThis);
