
/* Field investigation. The platform is an illustration of Hussey's
   account, p. 48. The two farm jobs interpret Pusey's comparison, p. 232.
   A successful model run cannot identify the cause of the historical jam. */
(() => {
  'use strict';
  const T=window.Trail;
  T.field=ctx=>{
  const scans={
    platform:{
      title:window.Trail.ui("Hussey’s account"), reference:window.Trail.ui("p. 48 · Statement signed 1852"),
      quote:'“the hind part of the platform was of course raised high.”',
      file:'hussey_statement_p48.png',size:[1196,1920],view:'84 1524 1036 182',
      cue:'sf-evidence',link:'briefnarrativeof01stab/page/n55',
    },
    farm:{
      title:window.Trail.ui("Pusey’s advice"),reference:window.Trail.ui("Jury report · 1852 · p. 232"),
      quote:'“Mr. Hussey’s for corn laid by the weather, or standing upon steep ridges.”',
      file:'jury232.jpg',size:[1400,2187],view:'90 1832 631 147',
      cue:'sf-harvest',link:'reportsjurieson00grea/page/n363',
    }
  };
  const niko=`<img class="sf-reporter" src="art/trail-pose-0.webp" alt="${window.Trail.ui("Niko")}">`;
  const cart=k=>`<img class="sf-cart" src="art/cart-${k}.webp" alt="${k==='m'?window.Trail.ui("McCormick"):window.Trail.ui("Hussey")}">`;
  const medal=`<img class="sf-medal" src="art/prop-medal.webp" alt="${window.Trail.ui("Medal")}">`;


    const {root,role,state:s,say,sfx,save,finish,icon,onLeave}=ctx;
    const q=sel=>root.querySelector(sel);
    const prediction=ctx.run.prediction;
    const guess={mill:window.Trail.ui("Mill Farm"),hill:window.Trail.ui("Hill Farm"),both:window.Trail.ui("Both farms")}[prediction];
    const response={mill:'knew-mill',hill:'rethink-hill',both:'rethink-both'}[prediction];
    const afterHarvest=()=>say(T.lines[response]?response:'sf-harvest');
    const action=(id,fn)=>q('[data-sf="'+id+'"]').onclick=fn;
    s.stage||='workshop';
    let observers=[];
    const stopWatchers=()=>{observers.forEach(o=>o.disconnect());observers=[]};
    function watch(el,name,fn){
      const o=new MutationObserver(fn);
      o.observe(el,{attributes:true,attributeFilter:[name]});
      observers.push(o)
    }
    function page(key){
      const scan=scans[key], dialog=document.createElement('dialog');
      dialog.className='sf-proof';dialog.setAttribute('aria-label',scan.title);
      dialog.innerHTML=`<h2>${scan.title}</h2><b>${scan.reference}</b>
        <svg viewBox="${scan.view}" role="img" aria-label="${window.Trail.ui("Detail of the original page")}">
          <image href="../assets/${scan.file}" width="${scan.size[0]}" height="${scan.size[1]}"/>
        </svg><blockquote>${scan.quote}</blockquote><div class="actions">
          <a target="_blank" rel="noopener" href="https://archive.org/details/${scan.link}/mode/1up">${window.Trail.ui("Full page")}</a>
          <button type="button" class="primary">${icon('arrow')} ${window.Trail.ui("Back")}</button>
        </div>`;
      if(key==='farm'){
        const pair=document.createElement('div');
        pair.className='sf-pairs';
        pair.innerHTML=['mill','hill'].map((farm,i)=>`<div>
          <img alt="" src="art/${farm}-letter.svg">${cart(i?'h':'m')}
          <strong>${T.ui(i?"Hill Farm · Hussey":"Mill Farm · McCormick")}</strong>
        </div>`).join('');
        dialog.querySelector('blockquote').after(pair);
      }
      root.append(dialog);
      dialog.querySelector('button').onclick=()=>dialog.close();
      dialog.onclose=()=>{dialog.remove();if(s.stage==='headline'||s.stage==='letter')q('[data-sf=proof]')?.focus({preventScroll:true})};
      dialog.showModal();
      say(key==='platform'&&s.stage==='workshop'?'tilt-source':scan.cue);
    }
    function stage(id){
      s.stage=id;
      save();draw();
      root.focus({preventScroll:true});
      if(root.getBoundingClientRect().top<0)window.scrollTo(0,0)
    }
    function workshop(){
      const d=s.ramp??={};
      const bridge=window.storyBridge(ctx,d,result=>{
        s.model=result;stage('letter')
      });
      window.rooms.workshop(bridge);
      const el=q('.wk-game');
      const badge=q('.wk-brand');
      const model=document.createElement('button');
      model.className='wk-brand sf-model';
      model.title=T.ui("Hussey’s account");
      model.innerHTML='<bdi>1/2</bdi>'+window.Trail.ui("Clear the jam")+icon('book');
      model.ariaLabel=window.Trail.ui("Model based on Hussey’s account. Open the source.");
      model.type='button';
      badge.replaceWith(model);
      model.onclick=()=>page('platform');
      if(d.stall)s.slipped=true;
      say(d.hint==='tilt'?'sf-jam':'sf-push');
      watch(el,'data-action',()=>{
        if(el.dataset.action==='tilt'&&d.tries&&!s.slipped){
          s.slipped=true;save();say('sf-jam')
        }
      });
    }
    function letter(){
      root.innerHTML=`<section class="sf-letter paper">
        ${niko}
        <div class="sf-conversation">
          <h2>${window.Trail.ui("“So we solved the jam?”")}</h2>
          <div class="sf-answer"><img src="art/mira.webp" alt="${window.Trail.ui("Mira")}">
            <p>${window.Trail.ui("Maybe. The model shows how it could happen.")}</p>
          </div>
          <div class="sf-mail">${icon('talk')} ${window.Trail.ui("Two farms need our help.")}</div>
          <div class="sf-actions"><button type="button" class="primary" data-sf="farms">${icon('wheat')} ${window.Trail.ui("Visit the farms")} ${icon('arrow')}</button>
            <button type="button" data-sf="proof">${icon('book')} ${window.Trail.ui("Hussey’s account")}</button></div>
        </div>
      </section>`;
      action('proof',()=>page('platform'));
      action('farms',()=>{sfx('paper');stage('farms')});
      say(['sf-fixed','sf-model']);
    }
    function fields(){
      const d=s.farms??={};
      window.rooms.crop(window.storyBridge(ctx,d,result=>{
        s.advice=result.advice;
        stage('headline')
      }));
      const game=q('.pf-game');
      const flags=role==='investigator'||s.consulted;
      const help=document.createElement('button');
      help.type='button'; help.className='sf-advice';
      help.innerHTML='<bdi>2/2</bdi>'+icon('book')+T.ui("Pusey’s advice");
      help.onclick=()=>{
        s.consulted=true;game.classList.add('sf-flags');save();page('farm')
      };
      game.prepend(help);
      game.classList.toggle('sf-flags',flags||s.triedSwap===true);
      q('[data-cart=m] .pf-tray').insertAdjacentHTML('beforeend',medal);
      const winning=()=>q('[data-farm=mill]').dataset.phase==='done'&&q('[data-farm=hill]').dataset.phase==='done';
      for(const [id,title] of [['mill',window.Trail.ui("Loose oats")],['hill',window.Trail.ui("Flattened wheat")]]){
        const farm=q('[data-farm='+id+']');
        const plaque=document.createElement('span');
        plaque.className='sf-plaque';
        const label=()=>{plaque.textContent=farm.dataset.phase==='done'?
          (id==='mill'?window.Trail.ui("Mill Farm · McCormick"):window.Trail.ui("Hill Farm · Hussey")):
          (id==='mill'?window.Trail.ui("Mill"):window.Trail.ui("Hill"))+' · '+title};
        label();farm.append(plaque);
        watch(farm,'data-phase',()=>{
          label();
          if(farm.dataset.phase==='swap'&&!s.triedSwap){
            s.triedSwap=true;
            game.classList.add('sf-flags');save();say(id==='hill'?'sf-swap':'sf-harvest')
          }else if(winning()&&!s.harvested){
            s.harvested=true;save();afterHarvest()
          }else if(!winning()&&s.harvested){
            s.harvested=false;save();say('sf-farms')
          }
        })
      }
      if(winning())afterHarvest();
      else if(s.triedSwap||s.consulted)say('sf-harvest');
      else say(flags?['sf-farms','sf-flags']:'sf-farms');
    }
    function headline(){
      root.innerHTML=`<section class="sf-edition">
        <header>${niko}<div>${guess?`<span class="sf-guess">${icon('medal')} ${window.Trail.ui("Your first pick ·")} ${guess}</span>`:''}<h2>${window.Trail.ui("Which headline fits?")}</h2></div></header>
        <div class="sf-papers">
          <button data-sf="medal" class="sf-press-card" type="button">
            <small>${window.Trail.ui("The Museum Times")}</small>
            <strong>${window.Trail.ui("Best reaper in the world!")}</strong>
            <span class="sf-carts">${medal}${cart('m')}</span>
          </button>
          <button data-sf="fields" class="sf-press-card" type="button">
            <small>${window.Trail.ui("The Museum Times")}</small>
            <strong>${window.Trail.ui("Two farms, two reapers")}</strong>
            <span class="sf-carts">${cart('m')}${cart('h')}</span>
          </button>
        </div>
        <div class="sf-foot">
          <button type="button" data-sf="proof">${icon('book')} ${window.Trail.ui("Pusey’s advice")}</button>
          <span role="status" id="sf-question"></span>
        </div>
      </section>`;
      const remind=()=>{
        q('#sf-question').textContent=window.Trail.ui("Who helped after the storm?");
        q('.sf-edition').classList.add('sf-reread');
        say('sf-revise')
      };
      action('proof',()=>page('farm'));
      action('medal',()=>{
        s.firstHeadline='medal';save();sfx('paper');remind()
      });
      action('fields',()=>{
        finish({
          variable:'tilt',farms:true,model:true,advice:s.advice,
          headline:'fields',firstHeadline:s.firstHeadline||'fields',
          setup:s.model,observedSlip:!!s.slipped,reassigned:!!s.triedSwap
        })
      });
      if(s.firstHeadline==='medal')remind();
      else say('sf-headline')
    }
    function draw(){
      stopWatchers();
      if(s.stage==='letter')letter();
      else if(s.stage==='farms')fields();
      else if(s.stage==='headline')headline();
      else workshop();
    }
    onLeave(stopWatchers);
    draw();
  };
})();
