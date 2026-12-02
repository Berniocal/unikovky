/* TRIAS: deterministic, parameterized proportion problems with diagnostic distractors. */
(function(root){
 'use strict';
 const titles=['Mapy pro hlídku','Vykládka zásob','Barva na značení','Jízda do průsmyku','Směs do nádrže','Čerpadla v nádrži','Měřítko plánku','Tisk výstražných pásek','Ventil u rezervoáru','Opravte postup','Zlomky v receptu','Záznam dopravníku'];
 const category=['Rozcvička','Rozcvička','Slovní úloha','Slovní úloha','Desetinná čísla','Dvojitá trojčlenka','Převod jednotek','Dvojitá trojčlenka','Desetinná čísla','Hledání chyby','Zlomky','Čtení záznamu'];
 const r2=[[6,9],[8,12],[10,15],[12,18],[9,12],[15,20],[12,16],[16,20],[18,24],[20,25]];
 const nontrivial=[[12,18,3],[16,20,5],[14,21,3],[18,27,6],[24,32,8],[21,28,8],[18,30,10],[28,35,5]];
 const num=v=>String(Number(v.toFixed(7))).replace('.',',');
 function ratioParts(value){
  for(let d=1;d<=6000;d++)if(Math.abs(value*d-Math.round(value*d))<1e-8)return [Math.round(value*d),d];
  return [Math.round(value*100),100];
 }
 const fixed=(v,d)=>v.toFixed(d).replace('.',',');
 const round=(n,d)=>Math.round(n*10**d+1e-9)/10**d;
 const exact=(n,d)=>Math.abs(n-round(n,d))<1e-8;
 function rng(key){
  let x=key>>>0;
  return ()=>{x=(x+0x6d2b79f5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
 }
 function shuffle(a,random){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 function selection(seed){
  const random=rng(Number(seed)^0x725229a1),first=shuffle([5,11],random)[0],direct=[first,...shuffle([3,5,7,11,12].filter(i=>i!==first),random)],inverse=shuffle([4,9,10],random),comp=shuffle([6,8],random);
  // Two warm-ups, three intermediate tasks and one double proportion in the six-task game.
  return [1,2,direct[0],inverse[0],direct[1],comp[0],inverse[1],comp[1],direct[2],direct[3],inverse[2],direct[4]];
 }
 function question(i,pick,ri,shown){
  const direct=(a,b,hint)=>({a,b,hint}), inverse=(a,b,hint)=>({a:b,b:a,hint});
  const [a,b]=pick(r2), [c,d,z]=pick(nontrivial);
  switch(i){
   case 1:return {unit:'Kč',base:'původní cena',f:[direct(a,b,'Více stejných map znamená vyšší celkovou cenu.')],prompt:`Sada: ${a} map za ${shown} Kč. Kolik Kč stojí ${b} stejných map při stejné ceně za kus?`};
   case 2:return {unit:'min',base:'původní čas',f:[inverse(a,b,'Při stejné práci více lidí znamená kratší čas.')],prompt:`Vykládka při zapojení ${a} stejně výkonných lidí trvá ${shown} min. Za jak dlouho ji zvládne ${b} lidí?`};
   case 3:return {unit:'l',base:'původní spotřeba',f:[direct(c+z,d+z,'Delší pruh stejné šířky vyžaduje více barvy.')],prompt:`Na označení pruhu dlouhého ${c+z} m se spotřebuje ${shown} l barvy. Kolik litrů padne na stejně široký pruh délky ${d+z} m?`};
   case 4:return {unit:'min',base:'původní čas',f:[inverse(c*2,d*2,'Na stejné trase vyšší rychlost znamená kratší čas.')],prompt:`Dodávka projede trasu do stanice rychlostí ${c*2} km/h za ${shown} min. Za kolik minut projede stejnou trasu rychlostí ${d*2} km/h?`};
   case 5:{
    const [x,y]=pick([[2.4,3.6],[2.5,4],[3.2,4.8],[3.6,4.5],[1.8,2.4]]);
    return {unit:'l',base:'původní množství vody',f:[direct(x,y,'Na větší množství stejné směsi je potřeba více vody.')],prompt:`Na ${num(x)} kg suché směsi připadá ${shown} l vody. Kolik litrů je potřeba na ${num(y)} kg směsi při stejném poměru?`};
   }
   case 6:{
    const [p,q]=pick([[4,6],[6,8],[3,5],[8,10]]),[l,m]=pick([[120,210],[160,240],[140,220],[180,300],[210,330]]);
    return {unit:'min',base:'původní čas',f:[inverse(p,q,'Při stejném objemu více čerpadel čas zkracuje.'),direct(l,m,'Při stejném počtu čerpadel větší objem čas prodlužuje.')],prompt:`Při zapojení ${p} stejných čerpadel se přečerpá ${l} l vody za ${shown} min. Za kolik minut přečerpá ${q} těchto čerpadel ${m} l? Čerpadla běží současně stejným výkonem.`};
   }
   case 7:{
    const x=ri(3,8),y=pick([31,46,57,65,74,89,92]);
    return {unit:'m',base:'původní skutečná vzdálenost',f:[direct(x,y/10,'Větší vzdálenost na stejném plánku znamená větší vzdálenost ve skutečnosti.')],extra:[{factor:y/x,expression:`(${y}/${x})`,hint:`Smíchali jste milimetry a centimetry: ${y} mm není ${y} cm. Nejdřív převeďte ${y} mm na ${num(y/10)} cm.`}],setup:{label:'Převedeme délku na plánku na centimetry.',formula:`${y} : 10 = ${num(y/10)}`},prompt:`Na plánku odpovídá ${x} cm skutečné vzdálenosti ${shown} m. Jaké vzdálenosti v metrech odpovídá ${y} mm na stejném plánku?`};
   }
   case 8:{
    const [p,q]=pick([[4,6],[6,8],[5,7],[8,10]]),[h,j]=pick([[2.5,3.5],[3,4.5],[4,5.5],[1.5,2.5]]);
    return {unit:'m',base:'původní délka pásky',f:[direct(p,q,'Při stejné době více tiskáren vyrobí více pásky.'),direct(h,j,'Při stejném počtu tiskáren delší doba znamená více pásky.')],prompt:`Při zapojení ${p} stejných tiskáren vznikne za ${num(h)} h celkem ${shown} m výstražné pásky. Kolik metrů vytiskne ${q} takových tiskáren za ${num(j)} h při stejném výkonu?`};
   }
   case 9:{
    const [x,y]=pick([[7.5,12],[6.4,8],[8.4,10.5],[5.6,8.4],[9.6,12.8]]);
    return {unit:'min',base:'původní čas',f:[inverse(x,y,'Při stejném objemu větší průtok zkracuje čas.')],prompt:`Rezervoár se při průtoku ${num(x)} l/min naplní za ${shown} min. Jak dlouho se bude plnit při průtoku ${num(y)} l/min?`};
   }
   case 10:return {unit:'h',base:'původní doba práce',f:[inverse(c,d,'Počet stejně výkonných lidí a čas na stejnou práci jsou nepřímo úměrné.')],prompt:`Úklid stanice při zapojení ${c} stejně výkonných lidí trvá ${shown} h. Ema pro ${d} lidí vynásobila čas poměrem ${d}/${c}. Její postup opravte: kolik hodin bude úklid trvat?`};
   case 11:{
    const [x,y]=pick([[3,5],[5,7],[3,7],[7,9],[5,9]]);
    return {unit:'l',base:'původní množství roztoku',f:[direct(x/8,y/8,'Větší množství směsi vyžaduje více roztoku při stejném poměru.')],setup:{label:'Obě hmotnosti jsou v osminách kilogramu, proto v poměru stačí porovnat čitatele.',formula:`${y}/8 : (${x}/8) = ${y}/${x}`},prompt:`Na ${x}/8 kg prášku se používá ${shown} l roztoku. Kolik litrů je při stejném poměru potřeba na ${y}/8 kg prášku?`};
   }
   case 12:return {unit:'m',base:'původní vzdálenost',f:[direct(c,d+z,'Při stejné rychlosti za delší čas dopravník urazí delší vzdálenost.')],prompt:`Záznam dopravníku: za ${c} min urazí ${shown} m. Kolik metrů urazí za ${d+z} min při stejné rychlosti?`};
  }
 }
 const revisedTitles=['Turistické mapy','Krabice ve skladu','Čára na hřišti','Cesta dodávkou','Voda do malty','Voda ze sklepa','Měřítko mapy','Tisk pracovních listů','Sud na zahradě','Úklid tělocvičny','Těsto na palačinky','Jízda na kole'];
 function revisedQuestion(i,pick,ri){
  const direct=(a,b,hint)=>({a,b,hint}), inverse=(a,b,hint)=>({a:b,b:a,hint});
  switch(i){
   case 1:{
    const [a,b]=pick([[4,6],[6,9],[8,12],[10,15],[12,16]]);
    return {value:a*pick([45,50,55,60,65,70,75,80]),unit:'Kč',base:'původní cena',f:[direct(a,b,'Při stejné ceně za kus stojí více map více peněz.')],prompt:`Za ${a} turistických map zaplatila třída § Kč. Kolik by při stejné ceně za kus zaplatila za ${b} map?`};
   }
   case 2:{
    const [a,b]=pick([[4,6],[6,8],[6,9],[8,12],[9,12]]);
    return {value:b*ri(3,5),unit:'min',base:'původní čas',f:[inverse(a,b,'Stejné množství krabic přenese víc lidí za kratší dobu.')],prompt:`Přenést všechny krabice z dodávky do skladu trvá ${a} lidem § min. Za jak dlouho to zvládne ${b} lidí, pokud všichni pracují stejným tempem?`};
   }
   case 3:{
    const [a,b]=pick([[15,25],[20,35],[21,35],[24,36],[25,40],[30,45],[35,50]]);
    return {value:a*pick([0.02,0.03,0.04,0.05]),unit:'l',base:'původní spotřeba',f:[direct(a,b,'Na delší čáru stejné šířky je potřeba víc barvy.')],prompt:`Na asfaltovém hřišti natřeli čáru dlouhou ${a} m a spotřebovali § l barvy. Kolik litrů budou potřebovat na stejně širokou čáru dlouhou ${b} m?`};
   }
   case 4:{
    const [a,b]=pick([[30,45],[36,48],[40,50],[45,60],[48,60],[50,60]]);
    const [,den]=ratioParts(a/b);
    return {value:den*ri(Math.ceil(24/den),Math.floor(60/den)),unit:'min',base:'původní čas',f:[inverse(a,b,'Na stejné trase vyšší průměrná rychlost zkrátí dobu jízdy.')],prompt:`Cesta na chatu trvala dodávce při průměrné rychlosti ${a} km/h § min. Kolik minut by trvala stejná cesta při průměrné rychlosti ${b} km/h?`};
   }
   case 5:{
    const [a,b]=pick([[2.5,4],[3.5,5],[4.5,6],[5,7.5],[6.5,8],[7.5,9]]);
    return {value:a*pick([0.18,0.20,0.22,0.24]),unit:'l',base:'původní množství vody',f:[direct(a,b,'Na víc suché směsi je při stejném poměru potřeba víc vody.')],prompt:`Na ${num(a)} kg suché malty podle návodu potřebuješ § l vody. Kolik litrů vody odměříš na ${num(b)} kg stejné směsi?`};
   }
   case 6:{
    const [p,q]=pick([[2,3],[3,2],[3,4],[4,3]]),r=pick([25,30,35,40]),t=ri(10,20),u=t+pick([-4,-3,3,4,5,6]);
    const l=p*r*t,m=q*r*u;
    return {retry:l===m,value:t,unit:'min',base:'původní čas',f:[inverse(p,q,'Při stejném objemu víc čerpadel čas zkracuje.'),direct(l,m,'Při stejném počtu čerpadel větší objem čas prodlužuje.')],prompt:`Po průtrži odčerpala ${p} stejná čerpadla ze sklepa ${l} l vody za § min. Za kolik minut by se pomocí ${q} stejných čerpadel odčerpalo ${m} l? Všechna běží současně a každé čerpá stejně rychle.`};
   }
   case 7:{
    const x=ri(3,8),y=pick([31,46,57,65,74,89,92]);
    return {value:x*pick([10,15,20,25]),unit:'m',base:'původní skutečná vzdálenost',f:[direct(x,y/10,'Čím dál jsou místa od sebe na mapě, tím dál jsou od sebe i ve skutečnosti.')],extra:[{factor:y/x,expression:`(${y}/${x})`,hint:`Smíchali jste milimetry a centimetry: ${y} mm není ${y} cm. Nejdřív převeďte ${y} mm na ${num(y/10)} cm.`}],setup:{label:'Převedeme vzdálenost na mapě na centimetry.',formula:`${y} : 10 = ${num(y/10)}`},prompt:`Dvě místa jsou na mapě ${x} cm od sebe, ve skutečnosti § m. Jak daleko jsou od sebe dvě jiná místa, mezi kterými na téže mapě naměříš ${y} mm? Odpověz v metrech.`};
   }
   case 8:{
    const [p,q]=pick([[2,3],[2,4],[3,2],[3,4]]),[h,j]=pick([[4,6],[5,8],[6,9],[8,10],[9,12]]);
    return {value:p*h*pick([12,15,18,21,24]),unit:'stran',base:'původní počet stran',f:[direct(p,q,'Za stejnou dobu víc tiskáren vytiskne víc stran.'),direct(h,j,'Při stejném počtu tiskáren znamená delší doba víc vytištěných stran.')],prompt:`Ve škole tisknou pracovní listy. Na ${p} stejných tiskárnách vytiskli za ${h} min celkem § stran. Kolik stran vytisknou pomocí ${q} takových tiskáren za ${j} min? Všechny tisknou současně a stejně rychle.`};
   }
   case 9:{
    const [a,b]=pick([[7.5,12],[6.4,8],[8.4,10.5],[5.6,8.4],[9.6,12.8]]);
    const [,den]=ratioParts(a/b);
    return {value:den*ri(Math.ceil(20/den),Math.floor(40/den)),unit:'min',base:'původní čas',f:[inverse(a,b,'Při větším průtoku se stejný sud naplní rychleji.')],prompt:`Do zahradního sudu přitéká ${num(a)} l vody za minutu. Prázdný sud se tak naplní za § min. Za kolik minut se naplní stejný sud při průtoku ${num(b)} l/min?`};
   }
   case 10:{
    const [a,b]=pick([[6,8],[8,10],[8,12],[9,12],[10,12],[12,16]]);
    const [n,den]=ratioParts(a/b),both=n*den;
    return {value:both*ri(Math.ceil(16/both),Math.floor(42/both)),unit:'min',base:'původní doba úklidu',f:[inverse(a,b,'Víc lidí při stejném tempu uklidí tělocvičnu za kratší dobu.')],prompt:`Po turnaji uklidí ${a} žáků tělocvičnu za § min. Za jak dlouho ji uklidí ${b} žáků, pokud všichni pracují stejným tempem? Ema původní čas vynásobila zlomkem ${b}/${a}. Oprav její výpočet.`};
   }
   case 11:{
    const [a,b]=pick([[3,5],[5,7],[3,7],[7,9],[5,9]]);
    return {value:a*pick([0.2,0.25,0.3]),unit:'l',base:'původní množství mléka',f:[direct(a/8,b/8,'Na víc mouky je při stejném poměru potřeba víc mléka.')],setup:{label:'Obě hmotnosti jsou v osminách kilogramu, proto v poměru stačí porovnat čitatele.',formula:`${b}/8 : (${a}/8) = ${b}/${a}`},prompt:`Do těsta na palačinky dávají na ${a}/8 kg mouky § l mléka. Kolik litrů mléka bude potřeba na ${b}/8 kg mouky podle stejného receptu?`};
   }
   case 12:{
    const [a,b]=pick([[12,21],[14,24],[15,26],[18,25],[21,36],[24,35]]);
    return {value:a*pick([0.18,0.22,0.24,0.26,0.28]),unit:'km',base:'původní ujetá vzdálenost',f:[direct(a,b,'Při stejné rychlosti se za delší dobu ujede delší vzdálenost.')],prompt:`Na cyklostezce ujel Pavel za ${a} min celkem § km. Kolik kilometrů by tímhle tempem ujel za ${b} min?`};
   }
  }
 }
 function solve(model,v,realistic){
  const {f}=model,k=x=>x.b/x.a;
  const times=items=>items.reduce((x,y)=>x*k(y),v);
  const formula=items=>num(v)+items.map(x=>' · ('+num(x.b)+'/'+num(x.a)+')').join('');
  const value=times(f);
  const wrong=(items,hint)=>({value:times(items),formula:formula(items),hint});
  const candidates=(model.extra||[]).map(x=>({...x,value:v*x.factor,formula:num(v)+' · '+x.expression}));
  f.forEach((r,i)=>{
   const rest=f.filter((_,j)=>i!==j),back=f.map((x,j)=>i===j?{a:x.b,b:x.a}:x);
   candidates.push(wrong(back,`Obrátili jste poměr ${num(r.b)}/${num(r.a)} na ${num(r.a)}/${num(r.b)}. ${r.hint}`));
   if(rest.length)candidates.push(wrong(rest,`Započítali jste jen jednu změnu. Doplňte i druhý vliv. ${r.hint}`));
  });
  const a=f[0].a,b=f[0].b;
  if(f.length===1){
   candidates.push({value:v+Math.abs(b-a),formula:num(v)+' + '+num(Math.abs(b-a)),hint:'Místo násobení poměrem jste přičetli rozdíl údajů. Při úměrnosti rozhoduje poměr, nikoli rozdíl.'});
   candidates.push({value:v/a,formula:num(v)+' : '+num(a),hint:`Zůstali jste u mezivýsledku. Vydělili jste ${num(v)} číslem ${num(a)}, ale ještě je třeba výsledek přepočítat na ${num(b)}.`});
   candidates.push({value:v*b,formula:num(v)+' · '+num(b),hint:`Násobili jste hodnotou ${num(b)}, ale neporovnali jste ji s hodnotou ${num(a)}. Použijte poměr obou údajů.`});
  }else{
   candidates.push(wrong(f.map(x=>({a:x.b,b:x.a})),'Oba poměry jste použili obráceně. Posuďte zvlášť, která změna výsledek zvětšuje a která zmenšuje.'));
  }
  if(realistic){
   if(f.length===1){
    candidates.splice(1,0,
     {value:v,formula:num(v),hint:'Ponechali jste původní hodnotu. Je potřeba ji přepočítat na nový údaj.'},
     {value:2*value-v,formula:'2 · ('+formula(f)+') − '+num(v),hint:'Změnu proti původní hodnotě jste započítali dvakrát.'});
   }else{
    candidates.push({value:v,formula:num(v),hint:'Ponechali jste původní hodnotu. Započítejte obě změny.'});
   }
   const nearby=c=>c.value>=value*0.42&&c.value<=value*2.7;
   // Keep the intended mm-to-cm mistake as a secondary choice, not a random outlier.
   return {value,candidates:candidates.filter(c=>nearby(c)||c.factor!==undefined),expression:formula(f)};
  }
  return {value,candidates,expression:formula(f)};
 }
 function formatProblem(model,v,realistic){
  const {value,candidates,expression}=solve(model,v,realistic);
  // Match trailing-zero profiles as well as precision, so the correct answer does not stand out.
  const profile=(x,d)=>d?d-fixed(x,d).split(',')[1].replace(/0+$/,'').length:0;
  function choose(d,requireExact,requireStyle,exactWrong=false){
   if(requireExact&&!exact(value,d))return null;
   const ans=round(value,d),seen=new Set([fixed(ans,d)]),wrong=[];
   if(ans<=0)return null;
   // Prefer exact distractors when displaying an exact answer, then keep a common display style.
   for(const c of candidates){
    const val=round(c.value,d),text=fixed(val,d);
    if(val<=0||seen.has(text)||(exactWrong&&!exact(c.value,d))||(requireStyle&&profile(val,d)!==profile(ans,d)))continue;
    seen.add(text);wrong.push({...c,answer:text+' '+model.unit});
    if(wrong.length===2)return {d,answer:fixed(ans,d)+' '+model.unit,wrong,expression,
      rounded:!exact(value,d)||wrong.some(c=>!exact(c.value,d))};
   }
   return null;
  }
  return choose(0,true,true,true)||choose(1,true,true,true)||choose(2,true,true,true)||choose(0,true,true)||choose(1,true,true)||choose(2,true,true)||choose(1,false,true)||choose(2,false,true)||choose(0,false,true);
 }
 function create(seed,assigned={},version=1){
  const result={};
  for(let i=1;i<=12;i++){
   const random=rng((Number(seed)^Math.imul(i,0x9e3779b9))>>>0),ri=(a,b)=>a+Math.floor(random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)];
   const obs=assigned[i], id=3*i-2, next=i===12?1:id+3;
   let model,answer,v;
   for(let tries=0;tries<40;tries++){
    model=version===1?question(i,pick,ri,'§'):revisedQuestion(i,pick,ri);
    if(model.retry)continue;
    const ratio=model.f.reduce((value,r)=>value*r.b/r.a,1);
    if(model.f.length>1&&Math.abs(ratio-1)<1e-8)continue;
    const [cn,cd]=ratioParts(ratio);
    if(obs)v=obs.count;
    else if(version!==1)v=model.value;
    else if(i<3){
     v=cn*cd*ri(i===1?7:2,i===1?18:6);
    }else{
     // Construct the amount from the ratio so the correct result is exact and readable.
     const scale=[5,9,11].includes(i)?4:1;
     const goal=({3:[8,32],5:[13,47],9:[13,47],10:[2,16],11:[13,47]})[i]??[35,155];
     const lower=Math.max(1,Math.ceil(goal[0]*scale/cn));
     const upper=Math.max(lower,Math.floor(goal[1]*scale/cn));
     v=cd*ri(lower,upper)/scale;
    }
    answer=formatProblem(model,v,version!==1&&!obs);
    if(answer)break;
   }
   if(!answer)throw Error('Nepodařilo se vytvořit tři různé možnosti u úlohy '+i+'.');
   const {d,rounded,expression}=answer;
   const rounding=rounded?` Výsledek zaokrouhlete ${['na celé jednotky','na desetiny','na setiny'][d]}.`:'';
   const steps=[];
   if(model.setup)steps.push(model.setup);
   model.f.forEach((r,j)=>steps.push({label:r.hint,formula:'k'+(model.f.length===1?'':String(j+1))+' = '+num(r.b)+'/'+num(r.a)}));
   steps.push({label:`Vynásobíme: ${model.base} krát ${model.f.length===1?'přepočítací poměr':'oba přepočítací poměry'}.`,formula:'x = '+expression});
   steps.push({label:rounded?'Vyjádříme výsledek v požadované přesnosti.':'Výsledek v požadovaných jednotkách.',formula:'x '+(rounded?'≈ ':'= ')+answer.answer});
   const options=[{correct:true,to:next,answer:answer.answer},...answer.wrong.map((w,j)=>({correct:false,to:id+j+1,answer:w.answer}))];
   result[id]={id,system:i,position:i,title:(version===1?titles:revisedTitles)[i-1],category:version!==1&&i===12?'Slovní úloha':category[i-1],difficulty:i<3?'warmup':[6,8].includes(i)?'compound':'standard',prompt:model.prompt.replace('§',num(v))+rounding,formula:'',steps,options:shuffle(options,random)};
   if(obs)result[id].observation={...obs,masked:'',maskedPrompt:model.prompt.replace('§','▢')+rounding};
   for(const [j,w] of answer.wrong.entries()){
    result[id+j+1]={id:id+j+1,parent:id,answer:w.answer,explanation:`${w.hint} Tomuto výsledku odpovídá výpočet ${w.formula}.`};
   }
  }
  return result;
 }
 root.TriasTasks={create,selection};
})(globalThis);
