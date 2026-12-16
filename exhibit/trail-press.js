/* The official award, a judge’s opinion and the account of the repair
   are three distinct pieces of evidence on Class IX, p. 232. */
(() => {
  'use strict';
  const { line } = window.Trail;
  line(
    'press-compare',
    'Which clue helps us check Hussey’s story?',
    'Quale indizio ci aiuta a verificare il racconto di Hussey?',
    'niko',
  );
  line(
    'press-fix',
    'Thompson said Hussey fixed a similar problem at a later test.',
    'Secondo Thompson, in una prova successiva Hussey risolse un problema simile.',
  );
  line(
    'press-result-later',
    'Hussey fixed a similar problem later. A bad setup could explain the jam. We still need the workers’ side.',
    'Più tardi Hussey risolse un problema simile. Forse la macchina si bloccò per una regolazione sbagliata. Manca la versione degli operai.',
    'niko',
  );
  line(
    'press-result-opinion',
    'Pusey thought Hussey deserved a medal. That tells us what he thought was fair. We still don’t know why the machine jammed.',
    'Per Pusey, Hussey meritava una medaglia. Ora sappiamo cosa gli sembrava giusto. Ma perché si bloccò la macchina?',
    'niko',
  );

  window.Trail.jury = ({root, role, state:s, save, say, sfx, finish, icon, go, onLeave}) => {
    const $=sel=>root.querySelector(sel);
    const all=sel=>Array.from(root.querySelectorAll(sel));
    const on=(sel,fn)=>all(sel).forEach(button=>button.onclick=e=>fn(button,e));
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const medal='<img alt="" class="sj-medal" draggable="false" src="art/prop-medal.webp">';
    const spotlight=role==='designer';
    const art=(name,cls='')=>`<img alt="" class="${cls}" draggable="false" src="art/${name}.webp">`;
    const reports={
      rule:[160,988,300,66,182,1010,222,25,'two Council Medals'],
      opinion:[98,1490,327,66,103,1511,259,25,'own individual opinion'],
      later:[94,1465,298,67,103,1488,234,25,'arrived to set it right'],
      clog:[100,1204,234,63,102,1224,90,25,'clogged'],
      medal:[99,1175,283,72,134,1200,182,26,'Council Medal']
    };
    function clipping(id){
      const [x,y,w,h,dx,dy,dw,dh,label]=reports[id];
      return `<button type="button" class="sj-scan" data-page="${id}" title="${window.Trail.ui("Open jury report, page 232")}" aria-label="${window.Trail.ui("Open jury report, page 232")}. ${label}.">
        <svg viewBox="${x} ${y} ${w} ${h}" aria-hidden="true">
         <image href="../assets/jury232.jpg" width="1400" height="2187"/>
         <rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" rx="3"/>
        </svg><i>${icon('search')}</i>
      </button>`;
    }
    const paper=(id,summary)=>`<div class="sj-rule">${clipping(id)}<strong>${summary}</strong></div>`;
    const portrait=(img,name)=>`<img class="sj-portrait" src="${img}" alt="${name}" draggable="false">`;
    const guide=()=>`<button id="sj-light" class="secondary" aria-pressed="${s.light}" title="${window.Trail.ui("Spotlight the clues")}">${icon('lamp')} ${spotlight?window.Trail.ui("Spotlight"):window.Trail.ui("Hint")}</button>`;
    let drag, ghost, noClick=false;
    const desk=(headline,body,key)=>{
      root.innerHTML=`<section class="sj-jury ${s.light?'sj-lit':''}" data-step="${s.scene}">
        <header><div class="sj-place">${icon('quill')} ${window.Trail.ui("Jury room")}</div>
          <h2 tabindex="-1">${headline}</h2>
          ${s.scene==='choose'||s.scene==='press'||s.scene==='won'?
            `<button data-page="${s.scene==='choose'?'rule':s.scene==='press'?'later':'medal'}" class="secondary" title="${window.Trail.ui("Open the report")}">${icon('book')} p. 232</button>`:guide()}
        </header>
        <div class="sj-table">${body}</div>
      </section>`;
      on('[data-page]',b=>go('album',b.dataset.page));
      on('#sj-light',b=>{
        s.light=!s.light; save();
        b.setAttribute('aria-pressed',String(s.light));$('.sj-jury').classList.toggle('sj-lit',s.light);
        sfx('spark');
        if(s.light)say(s.scene==='assign'?'sj-hint':'sj-tool')
      });
      $('.sj-jury h2').focus({preventScroll:true});
      say(key)
    };
    const turn=k=>{s.scene=k;save();draw()};
    const open=()=> {
      const offer=n=>`<button data-predict="${n}" class="sj-box">
        <span>${medal.repeat(n)}</span>
        <b>${n===1?window.Trail.ui("One"):window.Trail.ui("Two")}</b>
      </button>`;
      desk(window.Trail.ui("How many medals were possible?"),`
        <div class="sj-sealed">${art('trail-pose-0','sj-fox')}
          <span>${icon('book')} ${window.Trail.ui("Guess before we look")}</span>
        </div>
        <div class="sj-bench">${offer(1)}${offer(2)}</div>
      `,'sj-predict');
      on('[data-predict]',b=>{
        s.guess=+b.dataset.predict;sfx('paper');turn('assign')
      })
    };
    function lane(k){
      const has=s.scene==='won'&&k==='m';
      return `<button class="sj-lane sj-${k} ${has?'sj-awarded':''}" data-award="${k}" ${s.scene==='won'?'disabled':''}>
        <span class="sj-land"><img draggable="false" src="art/end-${k}.webp" alt="${k==='m'?window.Trail.ui("A cleared row"):window.Trail.ui("A jam in the wheat")}"></span>
        <span class="sj-target">${has?medal:icon('medal')}</span>
        <b>${k==='m'?window.Trail.ui("McCormick"):window.Trail.ui("Hussey")}</b>
      </button>`
    }
    function award(k){
      if(s.scene!=='assign')return;
      s.attempts=(s.attempts||0)+1;
      if(k==='h'){
        save();sfx('jam');say('sj-try');
        const wrong=$('[data-award=h]');
        if(!reduced)wrong.animate([{transform:'translateX(0)'},{transform:'translateX(7px)'},{transform:'translateX(-7px)'},{transform:'translateX(0)'}],{iterations:2,duration:190});
        $('.sj-notice').innerHTML=window.Trail.ui("Hussey’s reaper jammed.");
        $('.sj-rule').outerHTML=paper('clog',window.Trail.ui("Hussey missed out."));
        on('[data-page]',b=>go('album',b.dataset.page));
        $('.sj-jury').classList.add('sj-lit');
        return
      }
      sfx('laurel');turn('won')
    }
    const resetDrag=()=>{
      ghost?.remove();ghost=null;drag=null;
      all('.sj-over,.sj-moving').forEach(el=>el.classList.remove('sj-over','sj-moving'))
    };
    onLeave(resetDrag);
    function wire(){
      const button=$('#sj-prize');
      const hit=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-award]');
      button.onclick=e=>{
        if(e.detail&&noClick)return;
        say('sj-drop');$('.sj-jury').classList.add('sj-aim');
        $('.sj-notice').textContent=window.Trail.ui("Tap a machine.");
        if(!e.detail)$('[data-award]').focus({preventScroll:true})
      };
      button.onpointerdown=e=>{
        if(!e.isPrimary||e.button!==0||drag)return;
        noClick=false;
        drag={id:e.pointerId,x:e.clientX,y:e.clientY};
        button.setPointerCapture(e.pointerId)
      };
      button.onpointermove=e=>{
        if(!drag||drag.id!==e.pointerId)return;
        if(!ghost){
          if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
          noClick=true;
          ghost=button.firstElementChild.cloneNode(true);
          ghost.className='sj-moving-medal';document.body.appendChild(ghost);
          button.classList.add('sj-moving');sfx('pop')
        }
        ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';
        const dest=hit(e);
        all('[data-award]').forEach(b=>b.classList.toggle('sj-over',b===dest))
      };
      button.onpointerup=e=>{
        if(!drag||drag.id!==e.pointerId)return;
        const dest=ghost?hit(e):null;
        resetDrag();
        if(dest)award(dest.dataset.award)
      };
      button.onlostpointercapture=button.onpointercancel=resetDrag
    }
    function give(){
      const complete=s.scene==='won';
      const appeal=complete
        ?`${portrait('art/pusey.webp',window.Trail.ui("Philip Pusey"))}<strong>${window.Trail.ui("Pusey wanted a medal for Hussey too.")}</strong>
           <button class="primary" id="sj-next">${window.Trail.ui("Check the jam")} ${icon('arrow')}</button>`
        :`<span class="sj-notice" aria-live="polite">${window.Trail.ui("Drag the medal or tap a machine.")}</span>
           <button id="sj-prize" aria-label="${window.Trail.ui("Pick up the medal")}">${medal}</button>`;
      desk(complete?window.Trail.ui("One winner. One judge disagreed."):window.Trail.ui("Who won the medal?"),`
        ${complete?paper('medal',window.Trail.ui("McCormick won.")):paper('rule',window.Trail.ui("Both could win if they qualified."))}
        <div class="sj-bench">${s.order.map(lane).join('')}</div>
        <div class="sj-tray">${appeal}</div>
      `,complete?'sj-surprise':s.guess===1?'sj-one':'sj-two');
      if(complete){
        on('#sj-next',()=>{sfx('paper');turn('check')})
      }else{
        on('[data-award]',b=>award(b.dataset.award));wire()
      }
    }
    const items={
      opinion:{face:'art/pusey.webp',by:window.Trail.ui("Pusey’s opinion"),summary:window.Trail.ui("Hussey deserved a medal too."),symbol:'prop-medal',lead:window.Trail.ui("The disputed medal"),voice:'card-opinion'},
      later:{face:'art/prop-opinion.webp',by:window.Trail.ui("Thompson’s news"),summary:window.Trail.ui("Hussey fixed a similar fault later."),symbol:'prop-later',lead:window.Trail.ui("The later repair"),voice:'press-fix'}
    };
    function page(){
      const press=s.scene==='press';
      function slip(id){
        const c=items[id];
        return `<article class="sj-item sj-${id}">
          <div class="sj-bylines">
            <button type="button" class="sj-voice" data-read="${c.voice}" title="${window.Trail.ui("Listen to this clue")}">${portrait(c.face,'')}<strong>${c.by}</strong>${icon('speak')}</button>
          </div>
          ${clipping(id)}
          <button class="sj-clue" ${press?'data-lead':'data-case'}="${id}">
            ${art(c.symbol,'sj-emblem')}<span>${c.summary}</span>
            <b>${press?icon('quill')+' '+c.lead:icon('search')+(" "+window.Trail.ui("Check this"))}</b>
          </button>
        </article>`
      }
      const foot=press?window.Trail.ui("A later fix is a clue. The cause is still open."):
        s.triedOpinion?window.Trail.ui("That’s about fairness. What changed later?"):window.Trail.ui("Hussey blamed the setup.");
      desk(press?window.Trail.ui("Which story goes in our paper?"):window.Trail.ui("Which clue could explain the jam?"),`
        <div class="sj-words">${press?art('trail-pose-1','sj-fox'):portrait('../hussey-room/assets/source-portrait.webp',window.Trail.ui("Obed Hussey"))}
          <strong aria-live="polite">${foot}</strong>
        </div>
        <div class="sj-bench">${s.clues.map(slip).join('')}</div>
      `,press?['sj-repair','sj-lead']:'sj-case');
      on('[data-read]',b=>say(b.dataset.read));
      on('[data-case]',b=>{
        if(b.dataset.case==='opinion'){
          s.triedOpinion=true;save();sfx('scribe');say('sj-fair');
          $('.sj-words strong').textContent=window.Trail.ui("That’s about fairness. What changed later?");
          $('.sj-jury').classList.add('sj-lit');$('.sj-opinion .sj-clue b').innerHTML=icon('opinion')+(" "+window.Trail.ui("Fairness"));
          return
        }
        sfx('spark');turn('press')
      });
      on('[data-lead]',b=>{
        const lead=b.dataset.lead;
        finish({lead,prediction:s.guess,winner:'m',attempts:s.attempts,checkedOpinion:!!s.triedOpinion,repairSource:'Thompson via Pusey'})
      })
    }
    function draw(){
      if(s.scene==='choose')open();
      else if(s.scene==='assign'||s.scene==='won')give();
      else page()
    }
    s.scene??='choose';s.light??=spotlight;
    s.order??=Math.random()<.5?['m','h']:['h','m'];
    s.clues??=Math.random()<.5?['opinion','later']:['later','opinion'];
    s.printed=true;save();draw()
  };

})();
