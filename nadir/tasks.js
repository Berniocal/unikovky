/* NADIR: original integer expressions; each wrong choice is a marked, reproducible calculation. */
(function(root){
 'use strict';
 function rng(key){
  let x=key>>>0;
  return ()=>{x=(x+0x6d2b79f5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
 }
 function shuffle(a,random){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 function selection(seed){
  const r=rng(Number(seed)^0x725229a1);
  const [a,b]=shuffle([3,5],r),[c,d]=shuffle([4,6],r),[e,f,g]=shuffle([7,9,10],r);
  return [1,2,a,c,8,12,e,11,b,d,f,g];
 }
 const num=n=>String(n).replaceAll('-','−');
 const atom=n=>n<0?'('+num(n)+')':num(n);
 const titles=['Součet se záporným číslem','Odčítání záporného čísla','Znaménko součinu','Dělení a znaménka','Násobení před sčítáním','Násobení a dělení zleva','Záporný výsledek v závorce','Hranaté závorky','Plus před závorkou','Dělení výrazu v závorce','Složené závorky','Vnořené závorky'];
 const categories=['Rozcvička','Rozcvička','Násobení','Dělení','Přednost násobení','Stejná přednost','Kulaté závorky','Hranaté závorky','Plus před závorkou','Přednost operací','Složený výraz','Složený výraz'];
 const step=(label,formula)=>({label,formula});
 const wrong=(value,work,hint)=>({value,work,hint});
 function model(i,r,a){
  const b=r(3,10),c=r(2,8),d=r(2,9),e=r(3,13),f=r(2,9),h=r(15,35);
  switch(i){
   case 1:return {
    expression:`−§ + (−${b}) + ${c}`,value:-a-b+c,
    steps:[step('Přičíst záporné číslo znamená odečíst jeho velikost.',`−${a} − ${b} + ${c}`),step('Sčítání a odčítání počítejte zleva.',`${num(-a-b)} + ${c}`)],
    wrong:[wrong(-a+b+c,`−${a} + ${b} + ${c}`,'Záporný druhý sčítanec jste zaměnili za kladný. Zápis + (−b) znamená − b.'),wrong(a+b+c,`${a} + ${b} + ${c}`,'Sečetli jste všechny velikosti, ale ztratili jste znaménka prvních dvou čísel.')]
   };
   case 2:return {
    expression:`−§ − (−${b}) − ${c}`,value:-a+b-c,
    steps:[step('Odečíst záporné číslo znamená jeho velikost přičíst.',`−${a} + ${b} − ${c}`),step('Nejdřív první dvě čísla.',`${num(-a+b)} − ${c}`)],
    wrong:[wrong(-a-b-c,`−${a} − ${b} − ${c}`,'Při odčítání záporného čísla jste nepřevedli dvě minus na plus.'),wrong(-a+b+c,`−${a} + ${b} + ${c}`,'Dvě minus se změnila na plus jen u prostředního čísla. Poslední kladné číslo se pořád odčítá.')]
   };
   case 3:return {
    expression:`§ − (−${b}) · (−${c})`,value:a-b*c,
    steps:[step('Nejdřív součin. Dvě záporná čísla mají kladný součin.',`(−${b}) · (−${c}) = ${b*c}`),step('Součin odečteme.',`${a} − ${b*c}`)],
    wrong:[wrong(a+b*c,`${a} − (−${b*c})`,'Součin dvou záporných čísel jste označili jako záporný. Zde má být kladný.'),wrong((a+b)*-c,`(${a} + ${b}) · (−${c})`,'Nejdřív jste odečetli záporné číslo a až potom násobili. Součin má před odčítáním přednost.')]
   };
   case 4:return {
    expression:`−§ + (−${b*c}) : (−${c})`,value:-a+b,
    steps:[step('Nejdřív dělení. Stejná znaménka dají kladný podíl.',`(−${b*c}) : (−${c}) = ${b}`),step('Podíl přičteme k zápornému číslu.',`−${a} + ${b}`)],
    wrong:[wrong(-a-b,`−${a} + (−${b})`,'Podíl dvou záporných čísel jste nechali záporný. Je kladný.'),wrong(a+b,`${a} + ${b}`,'Pravidlo pro znaménka při dělení jste přenesli i na číslo před plus. První číslo zůstává záporné.')]
   };
   case 5:return {
    expression:`§ + (−${b}) · ${c} − ${d}`,value:a-b*c-d,
    steps:[step('Násobení má přednost před sčítáním.',`(−${b}) · ${c} = −${b*c}`),step('Se záporným součinem a posledním číslem pokračujeme zleva.',`${a} − ${b*c} − ${d}`)],
    wrong:[wrong((a-b)*c-d,`(${a} − ${b}) · ${c} − ${d}`,'Nejdřív jste sečetli první dvě čísla. Nejdřív ale patří na řadu násobení.'),wrong(a+b*c-d,`${a} + ${b*c} − ${d}`,'Součin záporného a kladného čísla jste zapsali jako kladný.')]
   };
   case 6:{const d=r(2,5);return {
    expression:`${b*c*d} : (−${c}) · (−${d}) − §`,value:b*d*d-a,
    steps:[step('Dělení a násobení mají stejnou přednost. Začněte zleva dělením.',`${b*c*d} : (−${c}) = −${b*d}`),step('Dva záporné činitele dají kladný součin.',`(−${b*d}) · (−${d}) = ${b*d*d}`),step('Nakonec odečtěte poslední číslo.',`${b*d*d} − ${a}`)],
    wrong:[wrong(b-a,`${b*c*d} : ${c*d} − ${a}`,'Vynásobili jste dvě záporná čísla vpravo dřív, než jste dělili. Násobení a dělení stejné úrovně provádějte zleva.'),wrong(-b*d*d-a,`−${b*d*d} − ${a}`,'Při druhém kroku jste násobili dvě záporná čísla. Jejich součin má být kladný.')]
   };}
   case 7:return {
    expression:`§ − (${b} − ${b+c}) · ${d}`,value:a+c*d,
    steps:[step('Nejdřív rozdíl v závorce.',`${b} − ${b+c} = −${c}`),step('Pak celý výsledek závorky vynásobíme.',`(−${c}) · ${d} = −${c*d}`),step('Odčítáme záporný součin.',`${a} − (−${c*d}) = ${a} + ${c*d}`)],
    wrong:[wrong(a-c*d,`${a} − ${c*d}`,'Za závorkou vznikl záporný součin. Při jeho odčítání se minus změní na plus.'),wrong(a-b+(b+c)*d,`${a} − ${b} + ${b+c} · ${d}`,'Vypustili jste závorku a násobili jen její druhý člen. Násobí se hodnota celé závorky.')]
   };
   case 8:return {
    expression:`§ − [${b} − (${e} − ${e+c}) · ${d}]`,value:a-b-c*d,
    steps:[step('Nejdřív nejvnitřnější kulatá závorka.',`${e} − ${e+c} = −${c}`),step('Uvnitř hranaté závorky nejdřív násobte.',`(−${c}) · ${d} = −${c*d}`),step('Vypočtěte hodnotu hranaté závorky.',`${b} − (−${c*d}) = ${b+c*d}`),step('Odečtěte hodnotu celé hranaté závorky.',`${a} − ${b+c*d}`)],
    wrong:[wrong(a-b+c*d,`${a} − ${b} + ${c*d}`,'Minus před hranatou závorkou jste použili jen u prvního členu. Odečítá se celá hodnota hranaté závorky.'),wrong(a-(b+c)*d,`${a} − [(${b} + ${c}) · ${d}]`,'Uvnitř hranaté závorky jste počítali odčítání před násobením. Násobí se pouze výsledek kulaté závorky.')]
   };
   case 9:return {
    expression:`−§ + [−${b} − (${e} − ${e+c}) + ${d}]`,value:-a-b+c+d,
    steps:[step('Vypočítejte kulatou závorku.',`${e} − ${e+c} = −${c}`),step('Odčítání záporného čísla uvnitř hranaté závorky se změní na přičtení.',`−${b} + ${c} + ${d} = ${num(-b+c+d)}`),step('Plus před závorkou její hodnotu nemění.',`−${a} + ${atom(-b+c+d)}`)],
    wrong:[wrong(-a-b-c+d,`−${a} + [−${b} − ${c} + ${d}]`,'Výsledek kulaté závorky je záporný a odčítá se. Máte ho přičíst.'),wrong(-a+b-c-d,`−${a} − [−${b} + ${c} + ${d}]`,'Změnili jste znaménka v hranaté závorce, i když jí předchází plus.')]
   };
   case 10:return {
    expression:`§ − [(${h} − ${h+b*c}) : ${c} + (−${d})]`,value:a+b+d,
    steps:[step('Nejdřív vypočítejte rozdíl v kulaté závorce.',`${h} − ${h+b*c} = −${b*c}`),step('Před sčítáním vypočítejte podíl.',`(−${b*c}) : ${c} = −${b}`),step('Hranatá závorka je záporná.',`−${b} + (−${d}) = −${b+d}`),step('Odčítání záporné hodnoty převeďte na přičtení.',`${a} − (−${b+d}) = ${a} + ${b+d}`)],
    wrong:[wrong(a-b-d,`${a} − ${b+d}`,'Přehlédli jste záporné znaménko výsledku hranaté závorky. Odčítáte záporné číslo.'),wrong(a-b+d,`${a} − [${b} + (−${d})]`,'Při dělení záporného čísla kladným je podíl záporný. Zkontrolujte znaménko podílu.')]
   };
   case 11:return {
    expression:`§ + {−${e} − [${b} − (−${c}) · ${d}]}`,value:a-e-b-c*d,
    steps:[step('Uvnitř hranaté závorky nejdřív násobte.',`(−${c}) · ${d} = −${c*d}`),step('Vypočtěte hranatou závorku.',`${b} − (−${c*d}) = ${b+c*d}`),step('Nyní dopočítejte složenou závorku.',`−${e} − ${b+c*d} = −${e+b+c*d}`),step('Její zápornou hodnotu přičtěte.',`${a} − ${e+b+c*d}`)],
    wrong:[wrong(a-e-b+c*d,`${a} + {−${e} − [${b} − ${c*d}]}`,'U součinu v hranaté závorce jste zapomněli na záporný činitel. Záporný součin se odčítá, tedy přičítá jeho velikost.'),wrong(a+e+b+c*d,`${a} − (−${e+b+c*d})`,'Před složenou závorkou je plus, ne minus. Její zápornou hodnotu přičítejte.')]
   };
   case 12:return {
    expression:`§ − {${e} − [(${h} − ${h+b*c}) : (−${c}) + (−${d}) · ${f}]}`,value:a-e+b-d*f,
    steps:[step('Začněte rozdílem v nejvnitřnější kulaté závorce.',`${h} − ${h+b*c} = −${b*c}`),step('V hranaté závorce vypočtěte podíl a součin.',`(−${b*c}) : (−${c}) = ${b}; (−${d}) · ${f} = −${d*f}`),step('Sečtěte členy v hranaté závorce.',`${b} + (−${d*f}) = ${num(b-d*f)}`),step('Odečtěte celý obsah hranaté závorky od prvního členu složené závorky.',`${e} − ${atom(b-d*f)} = ${e-b+d*f}`),step('Nakonec odečtěte výsledek složené závorky.',`${a} − ${atom(e-b+d*f)}`)],
    wrong:[wrong(a-e-b-d*f,`${a} − {${e} − [−${b} + (−${d*f})]}`,'Podíl dvou záporných čísel v hranaté závorce jste zapsali záporně. Má být kladný.'),wrong(a-e+b+d*f,`${a} − {${e} − [${b} + ${d*f}]}`,'V hranaté závorce jste součinu dali kladné znaménko. Záporné číslo krát kladné je záporné.')]
   };
  }
 }
 function create(seed,assigned={}){
  const cards={};
  for(let i=1;i<=12;i++){
   const rand=rng(Number(seed)^Math.imul(i,0x9e3779b9)),r=(lo,hi)=>lo+Math.floor(rand()*(hi-lo+1));
   const obs=assigned[i],id=3*i-2,next=i===12?1:id+3;
   let a,m;
   for(let tries=0;tries<220;tries++){
    a=obs?.count??r(7,28);m=model(i,r,a);
    const values=[m.value,...m.wrong.map(w=>w.value)];
    if(values.every(x=>Number.isSafeInteger(x)&&x!==0)&&new Set(values).size===3&&
       !m.steps.some(s=>/(?:^|[ =;(])0(?:$|[ );])/.test(s.formula)))break;
    m=null;
   }
   if(!m)throw Error('Nepodařilo se vytvořit jednoznačné možnosti u úlohy '+i+'.');
   const options=[{correct:true,to:next,answer:num(m.value)},...m.wrong.map((w,j)=>({correct:false,to:id+j+1,answer:num(w.value)}))];
   const prompt='Vypočítejte hodnotu výrazu.';
   cards[id]={id,system:i,position:i,title:titles[i-1],category:categories[i-1],difficulty:i<3?'warmup':i>=11?'compound':'standard',prompt,formula:m.expression.replace('§',a),steps:[...m.steps,step('Výsledek.',num(m.value))],options:shuffle(options,rand)};
   if(obs)cards[id].observation={...obs,masked:m.expression.replace('§','▢'),maskedPrompt:prompt};
   m.wrong.forEach((w,j)=>{cards[id+j+1]={id:id+j+1,parent:id,answer:num(w.value),explanation:w.hint+' K této odpovědi vede chybný výpočet: '+w.work+' = '+num(w.value)+'.',work:w.work};});
  }
  return cards;
 }
 root.NadirTasks={create,selection};
})(globalThis);
