/* Shared final gate for mobile escape rooms. No hint or answer is sent to a server. */
(function(root){
'use strict';
const clean=s=>String(s??'').normalize('NFC').toLocaleUpperCase('cs-CZ').replace(/[^\p{L}\p{N}]/gu,'');
function isFinal(s,from,to,correct,length){
 return correct===true&&to===s.start&&!s.solved.includes(from)&&new Set(s.solved).size===length-1;
}
function status(s){
 if(s.phase==='password')return 'Všechny úlohy vyřešeny, čeká se na tajenku';
 if(s.phase==='done')return s.events.some(e=>e.kind==='password'&&e.correct)?'Dokončeno, tajenka ověřena':'Dokončeno';
 return 'Nedokončeno';
}
function render(length){
 const boxes=Array.from({length},(_,i)=>'<label class="final-secret-cell"><span>'+(i+1)+'</span><input type="text" inputmode="text" autocapitalize="characters" autocomplete="off" spellcheck="false" autocorrect="off" aria-label="Znak '+(i+1)+' z '+length+'" size="1"></label>').join('');
 return '<h2 id="final-secret-title">Zadejte tajenku</h2><p id="final-secret-help">Opište znaky z týmového listu v pořadí podle čísel, včetně háčků a čárek.</p><form id="final-secret-form" aria-labelledby="final-secret-title" aria-describedby="final-secret-help" novalidate><div class="final-secret-boxes" style="--secret-length:'+length+'">'+boxes+'</div><button class="primary" type="submit">Ověřit tajenku</button><p class="final-secret-error" role="alert"></p></form>';
}
function bind(form,expected,onCorrect){
 if(!form)return;
 const inputs=[...form.querySelectorAll('input')],error=form.querySelector('.final-secret-error');
 const focus=i=>{const el=inputs[i];if(el){el.focus();el.select();}};
 const reset=()=>{error.textContent='';inputs.forEach(el=>el.removeAttribute('aria-invalid'));};
 function put(i,raw){
  const chars=Array.from(clean(raw));
  reset();
  if(!chars.length){inputs[i].value='';return;}
  if(chars.length===inputs.length)i=0;
  chars.slice(0,inputs.length-i).forEach((ch,j)=>{inputs[i+j].value=ch;});
  let next=inputs.findIndex((el,j)=>j>=i+chars.length&&!el.value);
  if(next<0)next=inputs.findIndex(el=>!el.value);
  if(next>=0)focus(next);
 }
 inputs.forEach((el,i)=>{
  el.addEventListener('focus',()=>el.select());
  el.addEventListener('input',e=>{if(!e.isComposing)put(i,el.value);});
  el.addEventListener('compositionend',()=>put(i,el.value));
  el.addEventListener('paste',e=>{if(e.clipboardData){e.preventDefault();put(i,e.clipboardData.getData('text'));}});
  el.addEventListener('keydown',e=>{
   if(e.key==='Backspace'&&!el.value&&i>0){e.preventDefault();inputs[i-1].value='';reset();focus(i-1);}
   if(e.key==='ArrowLeft'&&i>0){e.preventDefault();focus(i-1);}
   if(e.key==='ArrowRight'&&i<inputs.length-1){e.preventDefault();focus(i+1);}
  });
 });
 form.addEventListener('submit',e=>{
  e.preventDefault();reset();
  const missing=inputs.findIndex(el=>Array.from(clean(el.value)).length!==1);
  if(missing>=0){error.textContent='Vyplňte všech '+inputs.length+' políček.';inputs[missing].setAttribute('aria-invalid','true');focus(missing);return;}
  if(inputs.map(el=>clean(el.value)).join('')!==clean(expected)){
   error.textContent='Tajenka nesedí. Zkontrolujte pořadí znaků i háčky a čárky.';return;
  }
  onCorrect();
 });
}
root.BernioFinalSecret={isFinal,render,bind,status};
})(globalThis);
