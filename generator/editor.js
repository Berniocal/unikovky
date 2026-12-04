/* Teacher's draft stays on this device. No account or network is needed for export. */
(function(){
'use strict';
const M=window.BernioPaperMaker,$=id=>document.getElementById(id);
const ABC='ABC', status=$('actions-state'), saveMsg=$('save-state'), workspace=$('workspace');
let draft=M.fresh(),db=null,saveTimer=0,previewFrame=0,busy=false,pending=0,errorIds=[];
function make(tag,body,cls){const node=document.createElement(tag);if(body!==undefined)node.textContent=body;if(cls)node.className=cls;return node;}
function no(n){return String(n).padStart(2,'0');}
function transaction(mode,action){
 return new Promise((ok,fail)=>{
   const t=db.transaction('drafts',mode),req=action(t.objectStore('drafts')); 
   t.oncomplete=()=>ok(req.result);t.onerror=t.onabort=()=>fail(t.error??new Error('Úložiště je nedostupné.'));
 });
}
function openDB(){
 return new Promise((ok,fail)=>{
  const req=indexedDB.open('bernio-paper-maker',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('drafts');
  req.onsuccess=()=>ok(req.result);req.onerror=()=>fail(req.error);req.onblocked=()=>fail(Error('Úložiště je otevřené v jiné záložce.'));
 });
}
function saveSoon(){
 clearTimeout(saveTimer);
 if(!db){saveMsg.textContent='Automatické ukládání nefunguje. Použij Stáhnout zálohu.';return;}
 saveMsg.textContent='Ukládám…';
 saveTimer=setTimeout(()=>{saveTimer=0;void persist();},150);
}
async function persist(){
 if(!db)return;
 try{await transaction('readwrite',s=>s.put(draft,'current'));saveMsg.textContent='Uloženo v tomto prohlížeči.';}
 catch{saveMsg.textContent='Automatické uložení se nepovedlo. Stáhni si zálohu.';}
}
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&saveTimer){clearTimeout(saveTimer);saveTimer=0;void persist();}});
function sync(){
 const n=draft.tasks.length,k=M.key(draft.secret).length;
 $('task-count').textContent=n+' / '+M.MAX;
 $('secret-help').textContent='Počet znaků v tajence: '+k+' z '+n+'. Jeden znak na otázku, mezery a spojovníky se nepočítají.';
 $('add').disabled=n>=M.MAX;
 $('style-help').textContent=draft.style==='cycle'?'Každému týmu můžeš dát jiné startovní číslo. Tým končí po návratu na svůj start s vyplněnou tajenkou.':'Všichni začínají na stejném stanovišti. Poslední správná odpověď vede do cíle.';
 $('pdf').disabled=busy||pending>0;
 $('reroute').disabled=busy;
 $('save').disabled=pending>0;
 if(!$('preview').hidden){cancelAnimationFrame(previewFrame);previewFrame=requestAnimationFrame(showPreview);}
}
function clearErrors(){
 for(const id of errorIds)$(id)?.removeAttribute('aria-invalid');
 errorIds=[];$('errors').hidden=true;
}
function changed(){clearErrors();saveSoon();sync();}
function validation(){
 clearErrors();const errs=M.issues(draft);
 if(!errs.length)return true;
 const group=make('ul');
 for(const e of errs){
  errorIds.push(e.id);$(e.id)?.setAttribute('aria-invalid','true');
  const li=make('li'),a=make('a',e.msg);a.href='#'+e.id;a.onclick=event=>{event.preventDefault();focusField(e.id);};li.append(a);group.append(li);
 }
 const box=$('errors');box.replaceChildren(make('strong','Ještě doplň:'),group);box.hidden=false;
 focusField(errs[0].id);return false;
}
function focusField(id){let f=$(id);if(!f)return;const d=f.closest('details');if(d)d.open=true;f.focus();}
function label(id,caption){const z=make('label',caption);z.htmlFor=id;return z;}
function area(id,value,max,rows,cls){
 const node=make('textarea',undefined,cls);node.id=id;node.maxLength=max;node.rows=rows;node.value=value;return node;
}
async function readPicture(file){
 if(!file?.size||file.size>20*1024*1024||!/^image\/(?:png|jpeg|webp|gif)$/i.test(file.type))throw Error('Zkus vložit PNG, JPG, WebP nebo GIF do 20 MB.');
 const url=URL.createObjectURL(file);
 try{
  const im=new Image();im.src=url;await im.decode();
  if(!im.naturalWidth||!im.naturalHeight)throw Error('Obrázek je prázdný.');
  const c=document.createElement('canvas'),s=Math.min(1,1400/Math.max(im.naturalWidth,im.naturalHeight));
  c.width=Math.max(1,Math.round(im.naturalWidth*s));c.height=Math.max(1,Math.round(im.naturalHeight*s));
  const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0,c.width,c.height);
  let result=c.toDataURL('image/webp',.86);
  if(!result.startsWith('data:image/webp')||result.length>=M.MAX_IMAGE_CHARS)result=c.toDataURL('image/jpeg',.78);
  if(result.length>=M.MAX_IMAGE_CHARS)result=c.toDataURL('image/jpeg',.58);
  if(result.length>=M.MAX_IMAGE_CHARS)throw Error('Obrázek je příliš velký. Zkus menší.');
  return result;
 }finally{URL.revokeObjectURL(url);}
}
const pictureTypes=['image/png','image/jpeg','image/webp','image/gif'];
async function fetchPicture(value){
 let url;
 try{url=new URL(value.trim());}catch{throw Error('Vlož přímou adresu obrázku začínající https://.');}
 if(url.protocol!=='https:'||url.username||url.password)throw Error('Použij přímou HTTPS adresu obrázku bez přihlašovacích údajů.');
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000),limit=20*1024*1024;
 try{
  const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});
  if(!response.ok||!response.body)throw Error();
  const type=(response.headers.get('content-type')||'').split(';')[0].trim().toLowerCase();
  if(!pictureTypes.includes(type))throw Error('Odkaz musí vést přímo na soubor PNG, JPG, WebP nebo GIF.');
  if(Number(response.headers.get('content-length'))>limit)throw Error('Obrázek smí mít nejvýš 20 MB.');
  const reader=response.body.getReader(), chunks=[];
  let size=0;
  while(true){
   const {done,value}=await reader.read();if(done)break;
   size+=value.length;
   if(size>limit){void reader.cancel();throw Error('Obrázek smí mít nejvýš 20 MB.');}
   chunks.push(value);
  }
  return new Blob(chunks,{type});
 }catch(e){
  if(e.message.startsWith('Odkaz musí')||e.message.startsWith('Obrázek smí'))throw e;
  throw Error('Obrázek z adresy nejde načíst. Pokud to web nepovoluje, stáhni ho a přidej ze souboru.');
 }finally{clearTimeout(timer);controller.abort();}
}
function imageControls(t,i,j=null){
 const suffix=i+(j===null?'-q':'-r'+j), box=make('div',undefined,'image'),thumb=make('div',undefined,'thumb');
 const get=()=>j===null?t.img:t.repairImages?.[j];
 const set=value=>{if(j===null)t.img=value;else (t.repairImages??=[null,null,null])[j]=value;};
 const kind=j===null?'k otázce':'k opravě '+ABC[j];
 const file=make('input',undefined,'sr');file.type='file';file.accept=pictureTypes.join(',');file.tabIndex=-1;file.setAttribute('aria-label','Soubor s obrázkem '+kind+' u otázky '+(i+1));
 const choose=make('button','Vybrat soubor'),clip=make('button','Ze schránky'),link=make('button','Z odkazu'),remove=make('button','Odebrat obrázek','linklike'),load=make('button','Načíst obrázek');
 const tools=[choose,clip,link,remove,load];tools.forEach(b=>b.type='button');
 const urlForm=make('div',undefined,'image-url'),url=make('input');
 url.type='url';url.id='img-url-'+suffix;url.placeholder='https://…';url.autocomplete='off';url.spellcheck=false;urlForm.hidden=true;
 link.setAttribute('aria-expanded','false');link.setAttribute('aria-controls',url.id);
 urlForm.append(label(url.id,'Přímá adresa obrázku'),url,load);
 const message=make('p','','tip');message.setAttribute('role','status');
 const description=make('p','Obrázek '+kind+' (nepovinný) · Ctrl+V / ⌘V v tomto poli nebo v textu '+(j===null?'otázky.':'nápovědy.'),'tip');
 box.tabIndex=0;
 const draw=()=>{
  thumb.replaceChildren();remove.hidden=!get();
  if(get()){const img=make('img');img.src=get();img.alt='Přiložený obrázek '+kind;thumb.append(img);}
 };
 const run=async source=>{
  if(choose.disabled)return;
  pending++;tools.forEach(b=>b.disabled=true);message.textContent='Načítám obrázek…';sync();
  try{
   const img=await readPicture(await source());
   if(!draft.tasks.includes(t))return;
   set(img);draw();message.textContent='Obrázek vložen.';changed();
  }catch(e){message.textContent=e.message||'Obrázek se nepodařilo vložit.';}
  finally{pending--;tools.forEach(b=>b.disabled=false);sync();}
 };
 choose.onclick=()=>file.click();
 file.onchange=()=>{const f=file.files[0];file.value='';if(f)void run(()=>f);};
 clip.onclick=()=>void run(async()=>{
  try{
   for(const item of await navigator.clipboard.read()){
    const type=item.types.find(t=>pictureTypes.includes(t));if(type)return await item.getType(type);
   }
  }catch{}
  box.focus();
  throw Error('Klikni sem a vlož zkopírovaný obrázek klávesami Ctrl+V / ⌘V, případně použij nabídku Vložit.');
 });
 link.onclick=()=>{urlForm.hidden=!urlForm.hidden;link.setAttribute('aria-expanded',String(!urlForm.hidden));if(!urlForm.hidden)url.focus();};
 load.onclick=()=>void run(()=>fetchPicture(url.value));
 url.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();load.click();}});
 remove.onclick=()=>{set(null);draw();message.textContent='';changed();};
 const paste=e=>{
  const f=Array.from(e.clipboardData?.items??[]).find(x=>x.kind==='file'&&x.type.startsWith('image/'))?.getAsFile()
   ??Array.from(e.clipboardData?.files??[]).find(x=>x.type.startsWith('image/'));
  if(f){e.preventDefault();e.stopPropagation();void run(()=>f);}
 };
 box.addEventListener('paste',paste);
 const bar=make('div',undefined,'image-tools');bar.append(choose,clip,link,remove);
 box.append(description,bar,file,urlForm,thumb,message);draw();
 return {box,paste};
}
function drawTasks(openIndexes=[0]){
 const parent=$('questions');parent.replaceChildren();
 draft.tasks.forEach((t,i)=>{
  const block=make('details',undefined,'item');block.open=openIndexes.includes(i);
  const title=make('summary'),setTitle=()=>title.textContent='Otázka '+(i+1)+(t.q.trim()?': '+t.q.trim().replace(/\s+/g,' ').slice(0,67):'');setTitle();
  const field=make('div',undefined,'editor'),q=area('q'+i,t.q,M.bounds.q,3);
  q.addEventListener('input',()=>{t.q=q.value;setTitle();changed();});field.append(label(q.id,'Znění otázky'),q);
  const mainImage=imageControls(t,i);
  q.addEventListener('paste',mainImage.paste);
  field.append(mainImage.box);
  const rows=[];
  for(let j=0;j<3;j++){
   const option=make('div',undefined,'option'),a=area('a'+i+j,t.a[j],M.bounds.a,2,'answer');
   const h=area('h'+i+j,t.h[j],M.bounds.h,2,'answer');
   h.placeholder='Např. Zkontroluj znaménko u druhého členu.';
   const pick=make('div',undefined,'pick'),radio=make('input');radio.type='radio';radio.name='correct-'+i;radio.id='c'+i+j;
   radio.setAttribute('aria-label','Odpověď '+ABC[j]+' je správně');
   pick.append(radio,label(radio.id,'Správná odpověď '+ABC[j]));
   const answerFields=make('div'),hintFields=make('div');
   answerFields.append(label(a.id,'Možnost '+ABC[j]),a);
   const repair=imageControls(t,i,j);
   h.addEventListener('paste',repair.paste);
   hintFields.append(label(h.id,'Nápověda pro tuto chybu (nepovinná)'),h,repair.box);
   a.oninput=()=>{t.a[j]=a.value;changed();};h.oninput=()=>{t.h[j]=h.value;changed();};
   radio.onchange=()=>{t.correct=j;syncRadios();changed();};
   option.append(pick,answerFields,hintFields);field.append(option);rows.push({option,radio,hintFields});
  }
  function syncRadios(){rows.forEach(({option,radio,hintFields},j)=>{radio.checked=t.correct===j;option.classList.toggle('correct',radio.checked);hintFields.hidden=radio.checked;});}
  syncRadios();
  const removeTask=make('button','Smazat otázku','linklike');removeTask.type='button';removeTask.disabled=draft.tasks.length===1;
  removeTask.onclick=()=>{
   if((t.q||t.img||t.repairImages?.some(Boolean)||t.a.some(Boolean)||t.h.some(Boolean))&&!confirm('Smazat otázku '+(i+1)+' i s odpověďmi?'))return;
   draft.tasks.splice(i,1);drawTasks([Math.min(i,draft.tasks.length-1)]);changed();
  };
  field.append(removeTask);block.append(title,field);parent.append(block);
 });
}
function fill(openIndexes){['title','intro','secret','style'].forEach(id=>$(id).value=draft[id]);drawTasks(openIndexes);clearErrors();sync();}
function showPreview(){
 const panel=$('preview');if(panel.hidden)return;
 const p=M.plan(draft),way=make('div',undefined,'route-chain');
 p.order.forEach((t,i)=>{if(i)way.append('→');way.append(make('span',no(t.id),'pill'));});
 way.append('→',make('span',p.cycle?no(p.order[0].id)+' (okruh)':'Cíl','pill'));
 panel.replaceChildren(make('h2','Náhled pro učitele'),make('p','Varianta '+p.code+' · '+(p.cycle?'Týmy mohou začít na kterémkoli stanovišti v řadě.':'Všichni začínají na prvním stanovišti.'),'help'),way);
 const list=make('ol');
 for(const t of p.order){
  const li=make('li'),d=make('details'),s=make('summary','Stanoviště '+no(t.id)+' · otázka '+(t.index+1)+(t.text?' · '+t.text.trim().replace(/\s+/g,' ').slice(0,62):''));
  const opts=make('ul');
  for(const a of t.opts){
   const li=make('li',a.letter+' · '+(a.text||'(bez odpovědi)')+' · '+(a.correct?'správně':'slepá odbočka')+' · '+(a.to===null?'Cíl':no(a.to))+' · '+a.sign+' do políčka '+t.position);
   if(!a.correct){const e=p.errors.find(e=>e.id===a.to);li.append(make('div',e.hint+' Zpět na '+no(e.back)+'.','muted'));}
   opts.append(li);
  }
  d.append(s,opts);li.append(d);list.append(li);
 }
 if(M.issues(draft).length)panel.append(make('p','Trasa je předběžná. Před exportem doplň otázky, správné odpovědi a tajenku.','help'));
 panel.append(list);
}
function download(blob,name){
 const url=URL.createObjectURL(blob),a=make('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function filename(){return draft.title.trim().replace(/[\\/:*?"<>|\u0000-\u001f]/g,'-').slice(0,80)||'Unikovka';}
for(const id of ['title','intro','secret']){
 $(id).oninput=()=>{draft[id]=$(id).value;changed();};
}
$('style').onchange=()=>{draft.style=$('style').value;changed();status.textContent='Režim startu se změnil. Před tiskem stáhni nové PDF.';};
$('add').onclick=()=>{
 if(draft.tasks.length>=M.MAX)return;
 const opened=[...$('questions').querySelectorAll(':scope > details')].flatMap((d,i)=>d.open?[i]:[]);
 draft.tasks.push(M.blank());const i=draft.tasks.length-1;drawTasks([...opened,i]);changed();focusField('q'+i);
};
$('reroute').onclick=()=>{
 try{draft.seed=M.reroute(draft);changed();status.textContent='Nová trasa: varianta '+M.plan(draft).code+'. Staré a nové kartičky nemíchej.';}
 catch(e){status.textContent=e.message;}
};
$('preview-toggle').onclick=()=>{
 const panel=$('preview'),b=$('preview-toggle');panel.hidden=!panel.hidden;b.textContent=panel.hidden?'Ukázat trasu':'Skrýt trasu';b.setAttribute('aria-expanded',String(!panel.hidden));if(!panel.hidden)showPreview();
};
$('pdf').onclick=async()=>{
 if(busy||pending||!validation())return;
 const snapshot=M.parse(draft),plan=M.plan(snapshot),button=$('pdf'),name=filename()+' - '+plan.code+'.pdf';
 busy=true;sync();status.textContent='Připravuji stránky A4…';
 const progress=async n=>{button.textContent='Vytvářím PDF… '+n+' %';await new Promise(r=>setTimeout(r,0));};
 try{await progress(0);const pdf=await window.BernioPaperPDF.render(snapshot,plan,progress);await progress(100);download(pdf,name);status.textContent='PDF staženo: varianta '+plan.code+'. Karty a týmové listy tiskni ze stejného PDF.';}
 catch(e){status.textContent=e?.message||'PDF se nepodařilo vytvořit.';}
 finally{busy=false;button.textContent='Stáhnout PDF';sync();}
};
function hasWork(){return Boolean(draft.title||draft.intro||draft.secret||draft.tasks.some(t=>t.q||t.img||t.repairImages?.some(Boolean)||t.a.some(Boolean)||t.h.some(Boolean)));}
function approval(){return !hasWork()||confirm('Tím nahradíš rozpracovanou hru v editoru. Chceš pokračovat?');}
$('save').onclick=()=>download(new Blob([JSON.stringify(draft,null,2)],{type:'application/json'}),filename()+' - záloha.json');
$('open').onclick=()=>$('import-file').click();
$('import-file').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 try{
  if(f.size>M.MAX_BACKUP_BYTES)throw Error('Soubor se zálohou je příliš velký.');
  const incoming=M.parse(JSON.parse(await f.text()));
  if(!approval())return;
  draft=incoming;fill();changed();saveMsg.textContent='Záloha je otevřená v editoru.';
 }catch(err){saveMsg.textContent='Zálohu se nepodařilo otevřít. Vyber soubor JSON stažený z tohoto editoru.';}
};
$('reset').onclick=()=>{if(!approval())return;draft=M.fresh();fill();changed();status.textContent='';$('title').focus();};
$('demo').onclick=()=>{
 if(!approval())return;
 draft={...M.fresh(),title:'Klíč od kabinetu',secret:'KLÍČ',intro:'Dveře do kabinetu jsou zamčené. Najděte čtyři znaky a složte slovo, které otevře zámek.',
 tasks:[
  {q:'Na chodbě jsou čtyři poličky. Na každé stojí šest krabic. Kolik krabic je celkem?',a:['10','24','20'],correct:1,h:['Nesčítej počet poliček s počtem krabic na jedné poličce.','','Počítej se všemi šesti krabicemi na každé poličce.']},
  {q:'Na dveřích je příklad: 18 − 2 · 4. Jaký je výsledek?',a:['10','64','16'],correct:0,h:['','Před odčítáním vypočítej 2 · 4.','Nezapomeň na násobení čtyřmi.']},
  {q:'Kolik centimetrů měří stuha dlouhá 1,5 m?',a:['15 cm','1 500 cm','150 cm'],correct:2,h:['Jeden metr má sto centimetrů.','Převádíš na centimetry, ne na milimetry.','']},
  {q:'Polovina klíčů z krabice je šest. Kolik klíčů je v celé krabici?',a:['12','3','6'],correct:0,h:['','Šest je už polovina. Hledáš dvojnásobek.','Celá krabice obsahuje dvě poloviny.']}
 ]};fill();changed();status.textContent='Ukázka je načtená. Můžeš ji upravit nebo rovnou stáhnout PDF.';$('title').focus();
};
(async()=>{
 try{db=await openDB();const saved=await transaction('readonly',s=>s.get('current'));if(saved)draft=M.parse(saved);}
 catch{saveMsg.textContent='Rozpracovaná hra se nenačetla nebo prohlížeč ukládání nepovoluje. Použij zálohu.';}
 fill();$('boot-state').hidden=true;workspace.hidden=false;
})();
})();
