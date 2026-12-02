(function(root){
 'use strict';
 const pause=ms=>new Promise(resolve=>root.setTimeout(resolve,ms));
 function begin(button){
  const label=button.textContent, minSize=button.style.minInlineSize;
  const width=button.getBoundingClientRect().width;
  if(width)button.style.minInlineSize=Math.ceil(width)+'px';
  button.setAttribute('aria-busy','true');
  let last=-1;
  return {
   async report(value){
    const percent=Math.max(0,Math.min(100,Math.round(value)));
    if(percent<=last)return;
    last=percent;button.textContent=percent+' %';
    // Yield to the browser so it can paint before the next synchronous PDF operation.
    await pause(20);
   },
   async done(){await pause(240);},
   restore(){
    button.textContent=label;button.style.minInlineSize=minSize;
    button.removeAttribute('aria-busy');
   }
  };
 }
 function item(done,total){return 20+Math.floor(70*done/total);}
 async function save(source,name,report=()=>{}){
  await report(96);
  const blob=typeof source==='function'?source():source.output('blob');
  if(!blob?.size)throw Error('PDF je prázdné.');
  const url=URL.createObjectURL(blob),link=document.createElement('a');
  link.href=url;link.download=name;link.hidden=true;
  try{
   await report(100);
   document.body.append(link);link.click();
  }finally{link.remove();root.setTimeout(()=>URL.revokeObjectURL(url),30000);}
 }
 root.BernioPDFProgress={begin,item,save};
})(window);
