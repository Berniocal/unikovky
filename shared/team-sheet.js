/* Shared printable team sheet. Two A5 sheets on A4, with original line illustrations. */
const W=794,H=1123,S=3;
const themes={
 custom:{title:'Vlastní únikovka',subtitle:'',journal:'Herní deník',accent:'#15534e',light:'#edf4f2'},
 triangl:{title:'TRIANGL',subtitle:'Ztracená mapa',journal:'Deník kartografů',accent:'#3c6950',light:'#edf5ed'},
 prizma:{title:'PRIZMA',subtitle:'Zamčená observatoř',journal:'Deník pozorování',accent:'#27667b',light:'#eaf5f8'},
 nadir:{title:'NADIR',subtitle:'Výpadek v metru',journal:'Deník směny',accent:'#465b82',light:'#edf2fa'},
 trias:{title:'TRIAS',subtitle:'Záchrana horské stanice',journal:'Deník záchranářů',accent:'#88512e',light:'#fbf2e7'},
 alfa:{title:'ALFA',subtitle:'Únik z vesmírné stanice',journal:'Letový deník',accent:'#36566f',light:'#edf3f7'},
 krypta:{title:'KRYPTA',subtitle:'Tajemství podzemního trezoru',journal:'Deník průzkumníků',accent:'#76562f',light:'#f5f0e7'},
 nautilus:{title:'NAUTILUS',subtitle:'Tajemství potopené lodi',journal:'Potápěčský deník',accent:'#28686b',light:'#edf5f4'},
 chronos:{title:'CHRONOS',subtitle:'Únik z hodinové věže',journal:'Deník hodinářů',accent:'#53637e',light:'#edf1f8'},
 daidalos:{title:'DAIDALOS',subtitle:'Únik z antického labyrintu',journal:'Deník labyrintu',accent:'#846237',light:'#f6f1e5'}
};
function line(ctx,x1,y1,x2,y2){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
function path(ctx,points,close=false){ctx.beginPath();ctx.moveTo(...points[0]);points.slice(1).forEach(p=>ctx.lineTo(...p));if(close)ctx.closePath();ctx.stroke();}
function circle(ctx,x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();}
function illustration(ctx,game,x,y,t){
 ctx.save();ctx.translate(x,y);ctx.strokeStyle=t.accent;ctx.fillStyle=t.accent;ctx.lineWidth=1.6;ctx.lineCap='round';ctx.lineJoin='round';
 if(game==='custom'){
  // A folded route map with three marked stations.
  path(ctx,[[6,24],[56,10],[115,27],[178,12],[178,65],[115,79],[56,62],[6,76],[6,24]]);
  line(ctx,56,10,56,62);line(ctx,115,27,115,79);
  ctx.setLineDash([4,4]);
  path(ctx,[[31,54],[69,43],[85,54],[101,43],[130,43],[153,32]]);
  ctx.setLineDash([]);
  for(const [a,b] of [[31,54],[85,54],[153,32]]){ctx.beginPath();ctx.arc(a,b,5,0,Math.PI*2);ctx.fillStyle=t.light;ctx.fill();ctx.stroke();}
 }else if(game==='alfa'){
  // Orbital station, solar arrays, planet and stars.
  ctx.beginPath();ctx.ellipse(87,99,81,27,-.14,Math.PI,Math.PI*2);ctx.stroke();
  for(const [a,b] of [[15,14],[45,6],[157,8],[181,44],[136,22],[22,60]]){line(ctx,a-3,b,a+3,b);line(ctx,a,b-3,a,b+3);}
  ctx.save();ctx.translate(98,36);ctx.rotate(-.16);
  ctx.strokeRect(-80,-14,48,28);ctx.strokeRect(32,-14,48,28);
  for(const side of [-80,32]){for(let j=1;j<4;j++)line(ctx,side+j*12,-14,side+j*12,14);line(ctx,side,0,side+48,0);}
  line(ctx,-32,0,-18,0);line(ctx,18,0,32,0);ctx.strokeRect(-18,-12,36,24);
  ctx.strokeRect(-7,-23,14,11);ctx.strokeRect(-7,12,14,9);
  circle(ctx,-9,0,4);circle(ctx,9,0,4);line(ctx,0,-23,0,-31);line(ctx,-5,-31,5,-31);
  ctx.restore();
 }else if(game==='krypta'){
  // Stone arch and vault door, with masonry and key.
  path(ctx,[[14,72],[14,20],[39,20],[39,12],[151,12],[151,20],[176,20],[176,72]]);
  for(let i=0;i<3;i++){line(ctx,14,32+i*15,49,32+i*15);line(ctx,141,32+i*15,176,32+i*15);}
  line(ctx,29,20,29,32);line(ctx,38,47,38,62);line(ctx,161,20,161,32);line(ctx,155,47,155,62);
  ctx.beginPath();ctx.moveTo(49,72);ctx.lineTo(49,47);ctx.arc(95,47,46,Math.PI,0);ctx.lineTo(141,72);ctx.stroke();
  ctx.beginPath();ctx.moveTo(60,72);ctx.lineTo(60,47);ctx.arc(95,47,35,Math.PI,0);ctx.lineTo(130,72);ctx.stroke();
  circle(ctx,95,48,16);circle(ctx,95,48,4);
  for(let j=0;j<6;j++){const a=j*Math.PI/3;line(ctx,95+5*Math.cos(a),48+5*Math.sin(a),95+14*Math.cos(a),48+14*Math.sin(a));}
  for(let j=0;j<5;j++){const a=Math.PI+j*Math.PI/4;line(ctx,95+35*Math.cos(a),47+35*Math.sin(a),95+46*Math.cos(a),47+46*Math.sin(a));}
  line(ctx,5,72,187,72);
 }else if(game==='chronos'){
  path(ctx,[[9,72],[9,27],[45,3],[81,27],[81,72],[9,72]]);
  circle(ctx,45,39,23);circle(ctx,45,39,2);line(ctx,45,39,45,24);line(ctx,45,39,57,45);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;line(ctx,45+19*Math.sin(a),39+19*Math.cos(a),45+21*Math.sin(a),39+21*Math.cos(a));}
  for(const [x,y,r] of [[116,33,23],[154,57,15]]){circle(ctx,x,y,r);circle(ctx,x,y,5);for(let i=0;i<12;i++){const a=i*Math.PI/6;line(ctx,x+r*Math.cos(a),y+r*Math.sin(a),x+(r+4)*Math.cos(a),y+(r+4)*Math.sin(a));}}
  line(ctx,4,75,185,75);
 }else if(game==='triangl'){
  path(ctx,[[8,67],[45,38],[71,57],[108,19],[169,67]]);
  path(ctx,[[18,72],[62,84],[111,76],[168,85],[168,48]]);
  ctx.setLineDash([4,4]);
  path(ctx,[[24,64],[108,19],[154,64],[24,64]]);
  ctx.setLineDash([]);
  for(const [a,b] of [[24,64],[108,19],[154,64]])circle(ctx,a,b,4);
 }else if(game==='prizma'){
  // A small hilltop observatory and its optical instrument.
  path(ctx,[[7,78],[24,70],[45,73],[64,69],[82,73],[106,68],[147,70],[181,78]]);
  ctx.beginPath();ctx.moveTo(36,71);ctx.lineTo(36,50);ctx.arc(67,50,31,Math.PI,0);ctx.lineTo(98,70);ctx.stroke();
  line(ctx,39,51,95,51);ctx.strokeRect(60,55,14,16);
  path(ctx,[[121,40],[154,25],[160,33],[128,51],[121,40]],true);
  line(ctx,141,42,141,60);line(ctx,141,55,131,69);line(ctx,141,55,152,69);
  for(const [a,b] of [[22,15],[104,17],[175,10],[163,57]]){line(ctx,a-3,b,a+3,b);line(ctx,a,b-3,a,b+3);}
 }else if(game==='nadir'){
  // Front of a metro train, tunnel and two rails.
  ctx.beginPath();ctx.moveTo(6,76);ctx.lineTo(6,62);ctx.arc(93,62,87,Math.PI,0);ctx.lineTo(180,76);ctx.stroke();
  ctx.beginPath();ctx.moveTo(19,76);ctx.lineTo(19,62);ctx.arc(93,62,74,Math.PI,0);ctx.lineTo(167,76);ctx.stroke();
  path(ctx,[[59,68],[59,32],[68,23],[118,23],[127,32],[127,68],[119,75],[66,75]],true);
  ctx.strokeRect(66,34,54,18);line(ctx,93,34,93,52);
  circle(ctx,70,62,3);circle(ctx,116,62,3);
  line(ctx,77,75,68,85);line(ctx,109,75,118,85);line(ctx,71,81,114,81);
 }else if(game==='trias'){
  // Mountain ridge and supply station, with no labels over drawing lines.
  path(ctx,[[7,70],[36,37],[50,49],[89,10],[117,42],[133,28],[179,70]]);
  path(ctx,[[74,26],[86,30],[94,24],[104,30]]);
  path(ctx,[[27,73],[27,58],[44,46],[61,58],[61,73]],true);
  ctx.strokeRect(38,60,10,13);
  line(ctx,18,76,184,76);circle(ctx,157,15,7);
 }else if(game==='daidalos'){
  // Original line drawing of an ancient labyrinth and columned gate.
  path(ctx,[[8,75],[8,7],[181,7],[181,75],[8,75]]);
  path(ctx,[[18,65],[18,17],[72,17],[72,30],[37,30],[37,49],[72,49],[72,65],[52,65]]);
  path(ctx,[[83,17],[83,65],[108,65],[108,43],[95,43],[95,29],[122,29],[122,17],[171,17],[171,65],[139,65],[139,52],[159,52],[159,30],[140,30]]);
  path(ctx,[[119,65],[119,53],[127,53],[127,65]]);
  path(ctx,[[19,78],[19,70],[34,70],[34,78]]);line(ctx,13,78,40,78);
 }else{
  // Sunken ship with portholes, deck and seabed.
  for(const [a,b,r] of [[21,15,3],[30,5,5],[153,13,4],[166,4,2],[178,23,5]])circle(ctx,a,b,r);
  ctx.save();ctx.translate(94,41);ctx.rotate(-.12);
  path(ctx,[[-76,3],[69,3],[80,-7],[65,22],[-52,22],[-68,14]],true);
  path(ctx,[[-47,3],[-47,-15],[27,-15],[27,3]]);path(ctx,[[-24,-15],[-24,-26],[4,-26],[4,-15]]);
  path(ctx,[[12,-15],[12,-24],[22,-24],[22,-15]]);line(ctx,-56,-29,-56,3);line(ctx,-56,-29,-37,-20);line(ctx,-56,-17,-37,-17);
  for(const a of [-33,-16,1,18,35,52])circle(ctx,a,11,3.3);
  ctx.restore();
  path(ctx,[[3,72],[19,68],[42,73],[67,70],[85,74],[110,71],[135,75],[157,69],[186,73]]);
  path(ctx,[[10,70],[8,60],[11,51]]);path(ctx,[[15,69],[18,57],[25,53]]);
  path(ctx,[[175,71],[173,59],[177,50]]);path(ctx,[[181,71],[186,61],[184,55]]);
 }
 ctx.restore();
}
export function renderTeamSheet(game,n=12,seed='0',options={}){
 const custom=game==='custom';
 if(!Object.hasOwn(themes,game)||!(custom?Number.isInteger(n)&&n>=1&&n<=24:[6,8,12].includes(n)))throw Error('Neplatná hra nebo počet úloh.');
 const t=themes[game],canvas=document.createElement('canvas');canvas.width=W*S;canvas.height=H*S;
 const ctx=canvas.getContext('2d');ctx.scale(S,S);ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
 const left=36,right=W-36,width=right-left;
 function text(str,x,y,size=14,bold=false,color='#26343c'){
  ctx.font=(bold?'bold ':'')+size+'px Arial,sans-serif';ctx.fillStyle=color;ctx.fillText(String(str),x,y);
 }
 function rounded(x,y,w,h,r=8){
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);
 }
 function field(label,x,y,w,h=54){
  ctx.fillStyle='#fff';ctx.strokeStyle=t.accent;ctx.lineWidth=1.15;
  rounded(x,y,w,h,7);ctx.fill();ctx.stroke();
  text(label,x+10,y+17,12,true,t.accent);
 }
 function section(label,x,y){text(label,x,y,17,true,t.accent);}
 function header(y){
  ctx.save();
  rounded(left,y,width,91,9);ctx.clip();ctx.fillStyle=t.light;ctx.fillRect(left,y,width,91);
  // A pale, theme-specific backdrop behind the illustration only.
  ctx.strokeStyle=t.accent;ctx.lineWidth=1;ctx.globalAlpha=.13;
  if(game==='alfa'){
   for(let j=0;j<3;j++){ctx.beginPath();ctx.ellipse(right-62,y+48,115+j*15,38+j*7,-.23,0,Math.PI*2);ctx.stroke();}
  }else if(game==='krypta'){
   for(let row=0;row<5;row++){const yy=y+row*19;line(ctx,right-255,yy,right,yy);for(let col=0;col<5;col++){const xx=right-250+col*58+(row%2)*29;line(ctx,xx,yy,xx,yy+19);}}
  }else if(game==='daidalos'){
   for(let j=0;j<5;j++){ctx.strokeRect(right-255+j*12,y+5+j*8,245-j*22,80-j*13);}
  }else{
   for(let row=0;row<4;row++){ctx.beginPath();const yy=y+15+row*21;ctx.moveTo(right-246,yy);for(let x=right-246;x<=right;x+=4)ctx.lineTo(x,yy+4*Math.sin((x-right)/17+row*.7));ctx.stroke();}
  }
  ctx.globalAlpha=1;
  // All of the artwork is confined to the right-hand header, away from writing fields.
  ctx.save();ctx.translate(right-205,y+7);ctx.scale(.91,.91);
  ctx.beginPath();ctx.rect(-2,-3,205,87);ctx.clip();
  illustration(ctx,game,0,0,t);ctx.restore();
  text('BERNIO  /  TÝMOVÝ LIST',left+15,y+17,10,true,t.accent);
  if(custom){
   const title=String(options.title||t.title).trim().replace(/\s+/gu,' ');
   const max=width-250,chars=Array.from(title);
   ctx.font='bold 30px Arial,sans-serif';
   if(ctx.measureText(title).width<=max){
    text(title,left+15,y+50,30,true,t.accent);
   }else{
    for(let size=23;size>=10;size--){
     ctx.font='bold '+size+'px Arial,sans-serif';
     let at=0;
     while(at<chars.length&&ctx.measureText(chars.slice(0,at+1).join('')).width<=max)at++;
     const space=chars.slice(0,at).lastIndexOf(' ');
     const breaks=space>at*.62?[space,at]:[at];
     const split=breaks.find(i=>ctx.measureText(chars.slice(i).join('').trimStart()).width<=max);
     if(split===undefined&&size>10)continue;
     const i=split??at;
     text(chars.slice(0,i).join('').trimEnd(),left+15,y+42,size,true,t.accent);
     ctx.fillText(chars.slice(i).join('').trimStart(),left+15,y+65,max);
     break;
    }
   }
  }else{
   text(t.title,left+15,y+47,30,true,t.accent);
   text(t.subtitle,left+15,y+65,15);
  }
  text((custom?'Počet úloh: '+n:n+' úloh')+'  ·  Varianta '+seed,left+15,y+81,12,true,t.accent);
  ctx.restore();
 }
 for(let half=0;half<2;half++){
  const y=18+half*H/2;
  header(y);
  const gap=10,teamW=width-188-gap,third=(width-2*gap)/3;
  field('Název týmu',left,y+102,teamW,56);
  field('Číslo týmu',left+teamW+gap,y+102,188,56);
  field('Startovní stanoviště',left,y+168,third,57);
  field('Zahájeno v',left+third+gap,y+168,third,57);
  field('Dokončeno v',left+2*(third+gap),y+168,third,57);
  if(custom&&options.start!=null)text(options.start,left+10,y+211,22,true);
  section('Tajenka',left,y+252);
  text(custom?'Zapisujte znaky podle jejich pozice.':'Zapisujte písmena podle jejich pozice.',left+105,y+252,13);
  const letterCols=Math.min(n,12),letterRows=Math.ceil(n/letterCols);
  const letterGap=6,letterW=Math.min(75,(width-(letterCols-1)*letterGap)/letterCols);
  const letterH=letterRows===1?47:35,letterStep=letterH+5;
  for(let i=0;i<n;i++){
   const x=left+(i%letterCols)*(letterW+letterGap),top=y+263+Math.floor(i/letterCols)*letterStep;
   ctx.strokeStyle=t.accent;ctx.lineWidth=1.2;ctx.fillStyle='#fff';
   rounded(x,top,letterW,letterH,5);ctx.fill();ctx.stroke();
   text(i+1,x+6,top+13,10,false,t.accent);
  }
  const shift=letterRows===1?0:26;
  section(t.journal+' – průchod stanovišti',left,y+336+shift);
  text(custom?'Zapisujte všechna stanoviště v pořadí, včetně odboček a návratů.':'Zapisujte postupně čísla všech navštívených stanovišť.',left,y+355+shift,13);
  const count=3*n,cols=n===6?9:Math.min(count,12),rows=Math.ceil(count/cols);
  const cellGap=6,cellW=(width-(cols-1)*cellGap)/cols;
  const cellH=custom?Math.min(rows===3?45:57,Math.floor((526-368-shift-(rows-1)*4)/rows)):rows===3?45:57;
  const cellY=y+368+shift,cellStep=cellH+(custom?4:8);
  for(let i=0;i<count;i++){
   const x=left+(i%cols)*(cellW+cellGap),gy=cellY+Math.floor(i/cols)*cellStep;
   ctx.strokeStyle=t.accent;ctx.lineWidth=1;ctx.fillStyle='#fff';
   rounded(x,gy,cellW,cellH,5);ctx.fill();ctx.stroke();
  }
  if(custom)text('Když dojdou políčka, pokračujte na dalším papíře.',left,cellY+(rows-1)*cellStep+cellH+13,10,false,t.accent);
 }
 ctx.strokeStyle='#8c969a';ctx.lineWidth=1;ctx.setLineDash([6,5]);line(ctx,22,H/2,W-22,H/2);ctx.setLineDash([]);
 return canvas;
}
export async function downloadTeamSheet(game,n,seed,jsPDF,progress=()=>{}){
 await progress(20);
 const canvas=renderTeamSheet(game,n,seed);await progress(65);
 const pdf=new jsPDF({orientation:'portrait',unit:'mm',format:'a4',compress:true});
 pdf.setProperties({title:themes[game].title+' – týmový list – '+n+' úloh'});
 pdf.addImage(canvas,'PNG',0,0,210,297,undefined,'FAST');
 await window.BernioPDFProgress.save(pdf,themes[game].title+'_tymovy_list_'+n+'.pdf',progress);
}

// Share the same original illustrations and palette with printable station cards.
export {themes,illustration};
