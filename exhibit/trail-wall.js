
// The player chooses three clues to go beside the actual jury award.
// The same shelf decides which headlines can be printed and heard in the ending.
(() => {
  'use strict';
  const T=window.Trail, editions=T.editions;
  const pool=['clog','defence','later','opinion','farm','harvest'];
  const cardTitles=()=>({clayton:'Clayton',medal:window.Trail.ui("Medal"),clog:window.Trail.ui("Jam"),defence:window.Trail.ui("Hussey"),later:window.Trail.ui("Later fix"),opinion:window.Trail.ui("Opinion"),farm:window.Trail.ui("Two farms"),harvest:window.Trail.ui("My photo")});
  const evidenceKey={archivist:'signature',investigator:'tilt',designer:'bronte'};
  const noteKey={archivist:'note-archivist',investigator:'note-field',designer:'note-designer'};
  const caption=cards=>'read-'+cards.filter(k=>k!=='medal').map(k=>k==='clayton'?'t':k[0]).sort().join('');
  T.caption=caption;
  T.wallArt=(k,frame,t)=>{
    if(k==='harvest')return `<span class="shelf-photo">${editions.frame(frame,t)}</span>`;
    if(k==='farm')return `<span class="shelf-pair"><img alt="" draggable="false" src="art/cart-m.webp"><img alt="" draggable="false" src="art/cart-h.webp"></span>`;
    return `<img class="art-${k}" src="art/prop-${k}.webp" draggable="false" alt="">`;
  };
  T.editDraft=result=>({
    lead:result.jury,cards:result.cards.slice(),before:result.before?.slice()||null,
    added:result.added,removed:result.removed||null,swaps:result.swaps||0,angle:result.angle,
    photo:result.photo,power:!!result.note,noteText:result.noteText||'',copy:true,sealed:false
  });
  const button=(id,label,pic,icon,primary=false)=>`<button id="${id}" class="${primary?'primary':'secondary'}">${icon(pic)} ${label}</button>`;
  function connect(root,sel,fn){root.querySelectorAll(sel).forEach(b=>b.onclick=e=>fn(b,e))}
  T.wall=ctx=>{
    const titles=cardTitles();
    const {root,role,state:s,t,save,say,sfx,finish,icon,text,run,go,onLeave}=ctx;
    const $=q=>root.querySelector(q);
    const art=k=>T.wallArt(k,s.photo,t);
    const lead=run.done.jury.lead;
    if(!s.cards||(!s.copy&&s.lead!==lead)){
      for(const key of Object.keys(s))delete s[key];
      Object.assign(s,{lead,cards:['medal',lead],swaps:0,photo:run.rooms.lens.kept,added:lead});
      save()
    }
    if(!s.copy||!s.photo)s.photo=run.rooms.lens.kept;
    const buttonFor=(...args)=>button(...args.slice(0,3),icon,args[3]);
    const needs=()=>s.want?editions.missing(s.want,s.cards)[0]:null;
    const pinned=k=>k==='medal'||(s.want&&editions.missing(s.want,s.cards.filter(c=>c!==k)).length>editions.missing(s.want,s.cards).length);
    const spare=()=>pool.filter(k=>!s.cards.includes(k));
    const has=(angle)=>editions.ids.includes(angle)&&!editions.missing(angle,s.cards).length;
    const snapshot=()=>({
      jury:s.lead,angle:s.angle,cards:s.cards.slice(),photo:s.photo,
      before:s.before?.slice()||null,caption:caption(s.cards),added:s.added,removed:s.removed||null,
      swaps:s.swaps,note:s.power?noteKey[role]:'',noteText:s.noteText||'',
    });
    function clue(k,purpose,style=''){
      const label=titles[k]+'. '+text('card-'+k);
      return `<div class="clue ${style}">
        <button data-${purpose}="${k}" data-voice="card-${k}" aria-label="${label}">${art(k)}<span>${titles[k]}</span></button>
        ${purpose==='slot'?`<button class="record" data-record="${k}" aria-label="${window.Trail.ui("Inspect")} ${titles[k]}">${icon('book')}</button>`:''}
      </div>`
    }
    function recalculate(){
      if(s.want&&has(s.want)){s.angle=s.want;s.want=null}
      if(!has(s.angle))s.angle=null;
    }
    function change(out,add){
      if(!s.cards.includes(out)||pinned(out)||!spare().includes(add))return;
      s.undo={cards:s.cards.slice(),before:s.before?.slice()||null,added:s.added,removed:s.removed||null,swaps:s.swaps,angle:s.angle};
      s.before=s.cards.slice();s.cards[s.cards.indexOf(out)]=add;
      s.added=add;s.removed=out;s.slot=null;s.swaps++;
      recalculate();
      sfx('camera');save();
      draw(s.want?'paper-try':s.angle?editions.finalKey(snapshot()):'paper-pick')
    }
    function fill(k){
      if(!spare().includes(k))return;
      if(s.cards.length===4){
        if(s.slot)change(s.slot,k);
        return
      }
      s.cards.push(k);s.added=k;
      sfx('pop');save();
      draw(['card-'+k,s.cards.length<4?'last':'paper-pick'])
    }
    function choose(id){
      if(!editions.ids.includes(id))return;
      s.want=id;s.angle=null;s.slot=null;
      recalculate();
      sfx(s.want?'paper':'spark');save();
      draw(s.want?['paper-need-'+needs(),'paper-try']:editions.finalKey(snapshot()))
    }
    let ghost,drag;
    function cleanup(){
      ghost?.remove();ghost=null;drag=null;
      root.querySelectorAll('.drop-here').forEach(el=>el.classList.remove('drop-here'))
    }
    onLeave(cleanup);
    // Every drag also has a tap and keyboard route.
    function enableDrag(){
      root.querySelectorAll('[data-pick],[data-incoming]').forEach(b=>{
        b.onpointerdown=e=>{
          if(e.button!==0||!e.isPrimary)return;
          drag={id:e.pointerId,x:e.clientX,y:e.clientY};b.setPointerCapture(e.pointerId)
        };
        b.onpointermove=e=>{
          if(drag?.id!==e.pointerId)return;
          if(!ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<9)return;
          if(!ghost){
            ghost=document.createElement('span');ghost.className='wall-drag';
            ghost.innerHTML=b.innerHTML;document.body.appendChild(ghost)
          }
          ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';
          root.querySelectorAll('.drop-here').forEach(n=>n.classList.remove('drop-here'));
          document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-slot],.empty-case')?.classList.add('drop-here')
        };
        b.onpointerup=e=>{
          if(drag?.id!==e.pointerId)return;
          if(!ghost){cleanup();return}
          const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-slot],.empty-case');
          cleanup();
          const handler=b.onclick;
          b.onclick=null;setTimeout(()=>{if(b.isConnected)b.onclick=handler},180);
          if(!target)return;
          const k=b.dataset.pick||b.dataset.incoming;
          if(target.dataset.slot)change(target.dataset.slot,k);else fill(k)
        };
        b.onpointercancel=cleanup;
      })
    }
    function draw(keys){
      cleanup();
      const full=s.cards.length===4,requested=needs();
      const preview=full&&!s.slot&&!requested&&s.angle;
      const title=!full?s.cards.length===2?window.Trail.ui("Pick two more clues"):window.Trail.ui("One more clue"):s.slot?window.Trail.ui("Pick a replacement"):requested?(window.Trail.ui("Make room for")+" ")+titles[requested]:preview?window.Trail.ui("Ready for the press?"):window.Trail.ui("Choose your headline");
      const shelf=s.cards.map(k=>clue(k,full&&!pinned(k)?'slot':'record',
          k==='medal'?'golden':k===s.slot?'taken':requested&&!pinned(k)?'replaceable':k===s.added?'inserted':'')).join('')
          +'<div class="empty-case">+</div>'.repeat(4-s.cards.length);
      const roleButton=buttonFor('power', (s.power?'✓ ':'')+({archivist:window.Trail.ui("Add date"),investigator:window.Trail.ui("Field note"),designer:window.Trail.ui("Add voice")})[role],
          ({archivist:'quill',investigator:'wheat',designer:'ear'})[role]);
      const editBar=s.removed?`<div class="swap-back">
        <button id="listen-before" aria-label="${window.Trail.ui("Hear the previous story")}">${icon('speak')} ${titles[s.removed]}</button>
        ${icon('arrow')}<button id="listen-now-page" aria-label="${window.Trail.ui("Hear the new story")}">${icon('speak')} ${titles[s.added]}</button>
        ${s.undo?`<button id="undo-swap">${icon('replay')} ${window.Trail.ui("Undo")}</button>`:''}</div>`:'';
      let panel='';
      if(!full||s.slot){
        panel=`<div class="tray">${spare().map(k=>clue(k,'pick')).join('')}</div>`;
      }else if(requested){
        panel=`<div class="wall-trade">${clue(requested,'incoming','waiting')}
          <div><b>${text('paper-need-'+requested)}</b><p>${icon('swap')} ${window.Trail.ui("Tap a clue to replace it.")}</p></div></div>`;
      }else if(preview){
        const issue=snapshot();
        panel=`<div class="first-look preview-proof">
            <img src="art/trail-pose-1.webp" alt="${window.Trail.ui("Niko")}">
            <div><s>“${window.Trail.ui("Best reaper in the world!")}”</s>
            <h3>${editions.theme(issue,t).title}</h3>
            <p>${text(editions.finalKey(issue))}</p></div></div>
          ${s.power?`<button class="power-note" data-record="${evidenceKey[role]}">${icon('book')} ${text(noteKey[role])}</button>`:''}
          <div class="actions wall-actions">
            ${buttonFor('switch-angle',window.Trail.ui("Change story"),'swap')}
            ${roleButton}
            ${buttonFor('seal',window.Trail.ui("Print story"),'check',true)}
          </div>`
      }else{
        panel=editions.choices(ctx,s.angle)
      }
      root.innerHTML=`<section class="wall story-wall">
        <h2>${title}${requested||s.slot?`<button id="cancel" aria-label="${window.Trail.ui("Cancel swap")}">${icon('close')}</button>`:''}</h2>
        <div class="shelf">${shelf}</div>
        <div class="wall-line">${editBar||`<button id="medal-voice">${icon('speak')} ${text('card-medal')}</button>`}</div>
        ${panel}
        ${full&&!s.slot&&!requested?`<button id="change-hint">${icon('swap')} ${window.Trail.ui("Tap a clue to swap it")}</button>`:''}
      </section>`;
      const bind=(sel,fn)=>connect(root,sel,fn);
      bind('[data-record]',b=>go('album',b.dataset.record));
      bind('#medal-voice',()=>say('card-medal'));
      bind('#listen-before',()=>say(caption(s.before)));
      bind('#listen-now-page',()=>say(caption(s.cards)));
      bind('#change-hint',()=>{
        $('.shelf').classList.add('offer-swap');say('swap')
      });
      bind('#cancel',()=>{s.want=null;s.slot=null;save();draw()});
      bind('#undo-swap',()=>{
        if(!s.undo)return;
        Object.assign(s,s.undo,{slot:null,want:null,undo:null});
        recalculate();save();sfx('paper');draw('paper-undo')
      });
      bind('[data-incoming]',b=>say('card-'+b.dataset.incoming));
      bind('[data-slot]',b=>{
        const out=b.dataset.slot;
        if(requested)return change(out,requested);
        s.slot=s.slot===out?null:out;
        sfx('paper');save();draw()
      });
      bind('[data-pick]',b=>fill(b.dataset.pick));
      bind('[data-edition]',b=>choose(b.dataset.edition));
      bind('#switch-angle',()=>{s.angle=null;save();draw('paper-pick')});
      bind('#power',()=>{
        s.power=!s.power;sfx('spark');save();
        draw(s.power?[noteKey[role],...(role==='designer'?['heritage-bronte']:[])]:editions.finalKey(snapshot()))
      });
      bind('#seal',()=>{
        if(!full||s.cards[0]!=='medal'||new Set(s.cards).size!==4||!has(s.angle))return;
        finish(T.snapshot(run,role,snapshot()))
      });
      enableDrag();
      say(keys||(!full?s.cards.length===2?'paper-start':'last':s.slot?'replace':requested?'paper-try':preview?editions.finalKey(snapshot()):'paper-pick'))
    }
    draw()
  };

  T.front=ctx=>{
    const titles=cardTitles();
    const {root,run,t,text,go,say,save,icon}=ctx, result=run.done.wall,
      ed=editions.theme(result,t), angle=editions.angleOf(result), key=editions.finalKey(result),
      art=k=>T.wallArt(k,result.photo,t), $=selector=>root.querySelector(selector);
    const photo=angle==='workers'?T.lensPhoto(result.photo,t):null;
    const action=(id,label,pic,primary)=>button(id,label,pic,icon,primary);
    const editionCount=Object.keys(run.editions||{}).length;
    root.innerHTML=`<section class="front paper story-paper">
       <small>${window.Trail.ui("Great Exhibition · London 1851")}</small>
       <h2>${window.Trail.ui("The Museum Times")}</h2>
       <div class="headline">
        ${photo?`<button class="front-photo" data-record="harvest">${editions.frame(result.photo,t)}
          <span>${photo.date} · ${photo.ref}</span></button>`:'<img class="front-fox" src="art/trail-pose-1.webp" alt="Niko">'}
        <div><s>“${window.Trail.ui("Best reaper in the world!")}”</s>
        <h3><button id="my-ending" title="${window.Trail.ui("Watch my ending")}">${ed.title} ${icon('play')}</button></h3>
        <b>${text('card-medal')}</b>
        <p>${text(key)}</p>
        ${result.note?`<p class="postnote">${text(result.note)}</p>`:''}</div>
       </div>
       <div class="front-cards">${result.cards.map(k=>`<button data-record="${k}" data-voice="card-${k}" aria-label="${window.Trail.ui("Inspect")} ${titles[k]}">${art(k)}<span>${titles[k]}</span></button>`).join('')}</div>
       <button class="front-story" data-caption>${icon('speak')} ${text(result.caption)}</button>
       <div class="actions">
         ${action('return-wall',window.Trail.ui("Edit"),'swap')}
         ${action('my-collection',(window.Trail.ui("My editions ·")+" ")+Math.max(1,editionCount)+'/4','book')}
         ${action('replay-film',run.finale?window.Trail.ui("Replay film"):window.Trail.ui("Cinema"),'play',true)}
         ${action('lens',window.Trail.ui("Photo hunt"),'photo')}
         ${action('bonus',window.Trail.ui("School camera"),'school')}
         ${action('prints',window.Trail.ui("Print studio"),'photo')}
       </div>
       <small>${window.Trail.ui("Saved on this device")}</small>
    </section>`;
    connect(root,'[data-record]',b=>go('album',b.dataset.record));
    const film=()=>{run.rooms.film={};go('film')};
    $('#my-ending').onclick=()=>go('coda');
    $('#my-collection').onclick=()=>{run.rooms.record={select:angle};go('record')};
    $('#lens').onclick=()=>{run.rooms.record={select:angle};go('lens','record')};
    $('#replay-film').onclick=film;
    $('#bonus').onclick=()=>go('school');
    $('#return-wall').onclick=()=>{
      run.rooms.wall=T.editDraft(result);
      save();go('wall')
    };
    $('#prints').onclick=()=>{run.rooms.studio={choice:'wall'};go('studio')};
    $('[data-caption]').onclick=()=>say(result.caption);
    say(['saved',key])
  };

  T.school = ({ root, say, state: s, t, text, sfx, icon, save, go }) => {
    const draw = () => {
      root.innerHTML = `<section class="school"><h2>${text('school')}</h2>
        <div class="viewfinder ${s.photo || ''}"><img src="art/school.webp" alt="${t('A cup beside a team photo', 'Una coppa accanto alla foto della squadra')}">
        <button data-photo="cup" data-voice="cup">${icon('trophy')} ${t('Trophy', 'Coppa')}</button>
        <button data-photo="team" data-voice="team">${icon('photo')} ${t('Team', 'Squadra')}</button></div>
        <h3>${s.photo ? text('see-' + s.photo) : ''}</h3>
        <button id="home-map" class="primary" data-voice="map">${icon('home')} ${t('Map', 'Mappa')}</button></section>`;
      root.querySelectorAll('[data-photo]').forEach(
        (b) =>
          (b.onclick = () => {
            s.photo = b.dataset.photo;
            save();
            sfx('camera');
            draw();
          }),
      );
      root.querySelector('#home-map').onclick = () => go('map');
      say(
        s.photo
          ? ['see-' + s.photo, s.photo === 'cup' ? 'team' : 'cup', 'map']
          : ['school', 'cup', 'team', 'map'],
      );
    };
    draw();
  };
})();
