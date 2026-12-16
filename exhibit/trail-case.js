
// Common controls for the two small experiments inside the public English story.
window.storyBridge=(ctx,data,done)=>{
  const keep=[];
  let left=false;
  const clear=()=>{if(left)return;left=true;keep.splice(0).forEach(f=>f())};
  ctx.onLeave(clear);
  const icon=k=>window.SceneIconPaths[k]?ctx.icon(k):`<svg viewBox="0 0 24 24" class="ico" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${window.pictograms[k]||''}</svg>`;
  return {...ctx,data,icon,leave:fn=>keep.push(fn),prefs:{music:true,paused:false},
    sfx:key=>ctx.sfx(({success:'win',chime:'spark',grain:'sweep',hint:'pop',catch:'laurel'})[key]||key),
    done:result=>{if(left)return;clear();done(result)}
  }
}


// The assignment. A guess made here comes back after the harvest.
(() => {
  const T=window.Trail;
  T.letters=({root,run,go,icon,say,sfx,save})=>{
    root.innerHTML=`<section class="letters-scene">
      <div class="letters-title"><img alt="" src="art/prop-medal.webp"><div><small>${window.Trail.ui("Niko’s first assignment")}</small><h2>${window.Trail.ui("Who gets the medal winner?")}</h2></div></div>
      <div class="letters-pair">
       ${['mill','hill'].map((k,i)=>`<article class="farmer-note">
         <button class="hear-farm" data-letter="${k}" data-voice="prologue-${k}" aria-label="${window.Trail.ui("Listen to")} ${i?window.Trail.ui("Hill Farm"):window.Trail.ui("Mill Farm")}">
          <img src="art/${k}-letter.svg" alt="${i?window.Trail.ui("Wheat flattened by a storm"):window.Trail.ui("Standing oats in sunshine")}">
          <b>${icon('speak')} ${i?window.Trail.ui("Hill Farm"):window.Trail.ui("Mill Farm")}</b>
         </button>
         <p>${i?window.Trail.ui("“A storm flattened our wheat.”"):window.Trail.ui("“We leave our oats loose.”")}</p>
         <button class="secondary" data-guess="${k}">${i?window.Trail.ui("Hill Farm"):window.Trail.ui("Mill Farm")} ${icon('arrow')}</button>
        </article>`).join('')}
      </div>
      <button class="primary" data-guess="both">${icon('wheat')} ${window.Trail.ui("Both farms")}</button></section>`;
    root.querySelectorAll('[data-letter]').forEach(b=>b.onclick=()=>say('prologue-'+b.dataset.letter));
    root.querySelectorAll('[data-guess]').forEach(b=>b.onclick=()=>{
      run.prediction=b.dataset.guess;save();sfx('paper');go('map')
    });
    say('intro-bid')
  };
})();


// Pair the dates with the actual two pages. A hint returns to the highlighted scans.
window.Trail.typeset=ctx=>{
 const {root,icon,state,go,save,finish,sfx,say,role}=ctx;
 const d=state.composing;
 const pages=[['signature',window.Trail.ui("Hussey signed"),'hussey-signature','1852'],['reprint',window.Trail.ui("Copy printed"),'hussey-reprint','1897']];
 d.dateSlots??=[null,null];d.dateOrder??=Math.random()<.5?['1852','1897']:['1897','1852'];
 const $=q=>root.querySelector(q);
 let held=null;
 function paint(){
   const next=d.dateSlots.findIndex(v=>!v);
   root.innerHTML=`<section class="date-desk paper"><header><h2>${window.Trail.ui("Two dates, one story")}</h2><button class="secondary" id="type-help">${icon('lamp')} ${window.Trail.ui("Hint")}</button></header>
   <div class="date-pages">${pages.map(([key,title,art,val],i)=>`<article class="date-source">
    <button class="date-preview" data-paper="${key}" aria-label="${window.Trail.ui("Inspect")} ${title}"><img src="art/${art}.webp" alt="${window.Trail.ui("Historical page")} ${val}">${icon('search')}</button>
    <h3>${title}</h3>
    <button data-gap="${i}" class="date-slot ${next===i?'open':''}" aria-label="${title} ${d.dateSlots[i]||window.Trail.ui("Choose date")}">${d.dateSlots[i]||'____'}</button>
   </article>`).join('')}</div>
   <div class="date-sort">${d.dateOrder.map(v=>`<button data-type="${v}" ${d.dateSlots.includes(v)?'disabled':''}>${v}</button>`).join('')}<button class="primary" id="type-print" ${next===-1?'':'disabled'}>${icon('quill')} ${window.Trail.ui("Print")}</button></div>
   <p role="status" id="date-remind">${next>=0?window.Trail.ui("Tap a date or drag it to the page."):window.Trail.ui("Check your dates. Ready to print?")}</p></section>`;
   const put=(n,v)=>{
     if(n<0||!v)return;
     d.dateSlots[n]=v;save();sfx('click');paint();if(!d.dateSlots.includes(null))$('#type-print').focus({preventScroll:true})
   };
   root.querySelectorAll('[data-type]').forEach(b=>{
     const v=b.dataset.type;
     b.onclick=()=>put(next,v);
     b.onpointerdown=e=>{
       if(e.button!==0||held)return;
       const start=[e.clientX,e.clientY];b.setPointerCapture(e.pointerId);
       b.onpointermove=a=>{
         if(Math.hypot(a.clientX-start[0],a.clientY-start[1])<7&&!held)return;
         held=b;b.style.cssText=`transform:translate(${a.clientX-start[0]}px,${a.clientY-start[1]}px);position:relative;z-index:5;pointer-events:none`
       };
       b.onpointercancel=b.onpointerup=a=>{
         const onto=document.elementFromPoint(a.clientX,a.clientY)?.closest('.date-source')?.querySelector('[data-gap]');
         b.removeAttribute('style');b.onpointermove=b.onpointerup=b.onpointercancel=null;
         if(held){held=null;if(onto&&a.type==='pointerup')put(+onto.dataset.gap,v);else paint()}
       }
     }
   });
   root.querySelectorAll('[data-gap]').forEach(b=>b.onclick=()=>{const n=+b.dataset.gap;if(d.dateSlots[n]){d.dateSlots[n]=null;save();paint()}else $(`[data-type]:not(:disabled)`)?.focus()});
   root.querySelectorAll('[data-paper]').forEach(b=>b.onclick=()=>go('album',b.dataset.paper));
   $('#type-help').onclick=()=>go('album',d.dateSlots[0]==='1852'?'reprint':'signature');
   $('#type-print').onclick=()=>{
      if(d.dateSlots[0]!=='1852'||d.dateSlots[1]!=='1897'){
        d.dateSlots=[null,null];save();paint();sfx('jam');say('case-archive-date');
        $('#date-remind').textContent=window.Trail.ui("Look beside Hussey’s name. Which date is there?");
        root.querySelector('[data-paper=signature]').classList.add('look-here');return
      }
      finish({...d.data,sentence:'dates',signed:1852,reprint:1897});
   };
   save()
 }
 paint();say('case-archive-view')
};
