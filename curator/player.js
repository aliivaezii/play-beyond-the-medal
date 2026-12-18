/* Curator cinema. Native inline playback with one reusable media element for iOS. */
const isItalian = document.documentElement.lang === 'it';
const words = (en, it) => isItalian ? it : en;
const filmBase = words('media/', 'it/media/');
const cinemaNames = ['prologue','lesson1','lesson2','lesson3','lesson4','lesson5','cinema'];
const filmTitle = n => n === 0 ? words('Opening film','Film introduttivo') :
  n === 6 ? words('How we made it','Dietro le quinte') : chapters[n-1];
function filmIndex() {
  panel(`<h2>${words('Watch the films','Guarda i film')}</h2>
  <p>${words('Choose a film. You can read along or view the illustrated text. Your progress stays saved.', 'Scegli un film. Puoi leggere la trascrizione o sfogliare il testo illustrato. I progressi restano salvati.')}</p>
  ${cinemaNames.map((file,i)=>b('watch:'+i, '<b>'+(i === 0 ? ic('play',18) : i === 6 ? ic('award',18) : numerals[i-1])+'</b><span>'+filmTitle(i)+'</span>'+ic('play',18),'entry')).join('')}
  <div class="stack">${b('library',ic('book')+words(' Sources',' Fonti'),'plain')}</div>`);
}
let currentCinema=null, reusableScreen=null;
function releaseCinema() {
  if (!currentCinema) return;
  const old = currentCinema;
  currentCinema=null;
  old.stop();
}
function requestFilm() {currentCinema?.play()}
function toggleFilm() { currentCinema?.toggle() }
function jump(t) {
  menuVideo = false;
  lib.close();
  currentCinema?.jump(t);
}
function showCinema(end, preview, lesson) {
  const titleNo = lesson >= 0 ? lesson+1 : end ? 6 : 0;
  const base = cinemaNames[titleNo];
  const portrait = innerWidth < innerHeight*.95;
  const path = filmBase+base+(portrait?'-mobile':'')+'.mp4';
  const lines=lesson>=0?lessonCues[lesson+1]:end?makingOf:screenplay;
  const cue=end && preview>=0 ? makingOf[preview].start/24 : 0;
  const skip=lesson>=0 ? words('Try the question','Domanda') : screening ? words('Title screen','Inizio') :
    end ? words('Your afterword','Epilogo') : filmPrev>=0 ? words('Return to game','Torna al gioco') : words('Your assignment','Incarico');
  const read=words('Read the story','Leggi la storia');
  const play=words('Play film','Riproduci');
  const pause=words('Pause film','Pausa');
  const time=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
  const duration=(lines.at(-1).start+lines.at(-1).frames)/24;
  stage.innerHTML=`<section class="movie" aria-label="${filmTitle(titleNo)}">
    <div id="filmPeople"></div>
    <div class="filmTop"><div class="filmLinks">${b('transcript',ic('book',18)+' '+words('Transcript','Testo'),'plain')}${b('','','plain','id="evidenceLink"')}</div>
    ${b('skip',skip+ic('skip',18),'skip')}</div>
    <div class="filmBottom">${tool('pause','play',play)}<time>0:00</time><input type="range" min="0" max="1000" value="0" id="seek" aria-label="${words('Film position','Posizione nel film')}"><time class="duration">${time(Math.round(duration))}</time>
    ${tool('mute','sound',words('Mute sound','Disattiva audio'))}${tool('expand','fullscreen',words('Fullscreen','Schermo intero'))}</div>
    <div id="playback" hidden><div id="mediaState" role="status"></div><div class="filmOptions">
    ${b('pause',ic('play',22)+' '+play,'brass','id="filmPlay"')}${b('filmRead',ic('book',19)+' '+read,'filmRead')}
    <a class="filmFile" target="_blank" rel="noopener" href="${path}">${words('Open MP4','Apri MP4')} ↗</a></div></div>
    <article id="filmStory" hidden></article></section>`;
  const v=reusableScreen??=document.createElement('video');
  v.controls=false;
  v.playsInline=true;
  v.setAttribute('playsinline','');
  v.setAttribute('webkit-playsinline','');
  v.setAttribute('aria-label',filmTitle(titleNo)+words(' · English, open captions',' · Italiano con sottotitoli'));
  v.preload='metadata';
  v.muted=muted;
  const first = lesson >= 0 ? lessons[lesson].object : end ? 'I1' : 'P0';
  v.poster='small/'+records[first].img+'.webp';
  $('.movie').prepend(v);
  const slider=$('#seek'), playBtn=$('.filmBottom [data-act=pause]'), overlay=$('#playback'),
    stateLine=$('#mediaState'), startBtn=$('#filmPlay'), story=$('#filmStory');
  const abort=new AbortController();
  const on=(type,fn)=>v.addEventListener(type,fn,{signal:abort.signal});
  let timer=0, follow=0, want=false, failed=false, outstanding=0, pending=cue, idx=0, loading=false;
  let live=true;
  function resetTimers(){clearTimeout(timer);clearTimeout(follow)}
  function resetIcon(paused){
    playBtn.innerHTML=ic(paused?'play':'pause');
    playBtn.title=paused?play:pause;
    playBtn.setAttribute('aria-label',playBtn.title);
  }
  function options(message='',retry=false){
    if (!live || !story.hidden) return;
    stateLine.textContent=message;
    startBtn.innerHTML=ic('play',21)+' '+(retry?words('Retry film','Riprova'):play);
    overlay.hidden=false;resetIcon(true);
  }
  function picture(){
    if(!live||!story.hidden||v.paused||v.readyState<2)return;
    resetTimers();failed=loading=false;overlay.hidden=true;resetIcon(false);
    v.classList.add('presenting');
  }
  function waiting(){
    if(!want||!live||loading||!story.hidden)return;
    loading=true;
    resetTimers();
    timer=setTimeout(()=>{if(want)options(words('Loading film…','Caricamento…'));},1100);
    follow=setTimeout(()=>{if(want)options(words('Slow connection. Retry or read at your own pace.','Connessione lenta. Riprova o leggi il testo.'),true);},7500);
  }
  function denied(error){
    if (!live||!story.hidden) return;
    resetTimers();want=loading=false;
    failed=!!v.error||error?.name==='NotSupportedError';
    options(failed?words('The video could not load.','Il film non si è caricato.'):words('Tap to start playback.','Tocca per avviare il film.'),failed);
  }
  function setTime(t){
    pending=Math.max(0,Number(t)||0);
    if(v.readyState>=1 && Number.isFinite(v.duration)){
      try{v.currentTime=Math.min(pending,v.duration-.01);pending=null}catch{}
    }
  }
  function start(){
    if(!live)return;
    const seq=++outstanding;
    story.hidden=true;
    $('.movie').classList.remove('readingFilm');
    if(!v.hasAttribute('src') || failed || v.error || (loading && v.readyState<3)){
      const pos=pending??v.currentTime;
      v.src=path;pending=pos;v.load();
    }
    resetTimers();loading=failed=false;want=true;
    overlay.hidden=true;resetIcon(false);
    if(pending!==null && v.readyState>=1)setTime(pending);
    waiting();
    // Call play in the initiating gesture. A rejected promise must never strand a visitor.
    try{
      const started=v.play();
      if(started)started.then(picture).catch(e=>{if(seq===outstanding&&want)denied(e)});
    }catch(e){denied(e)}
  }
  function update(){
    if(!live||!story.hidden)return;
    const t=pending??v.currentTime;
    slider.value=1000*t/(v.duration||duration||1);
    $('.filmBottom time').textContent=time(t);
    activeSource(t);
    if(want&&v.readyState>=2&&v.currentTime>0&&!v.paused)picture();
  }
  function page(i){
    if(!live)return;
    ++outstanding;want=loading=false;resetTimers();
    story.hidden=false;overlay.hidden=true;v.pause();
    idx=i==null ? Math.max(0,lines.reduce((j,l,i)=>l.start/24<=(pending??v.currentTime)?i:j,-1)) : i;
    idx=Math.min(lines.length-1,Math.max(0,idx));
    if(v.hasAttribute('src')){
      // Offer a genuine low-bandwidth path. Browsers may continue buffering a paused film.
      v.removeAttribute('src');
      v.load();
    }
    $('.movie').classList.add('readingFilm');
    const ids=lesson>=0?evidenceAt[lesson+1]:end?lines[idx].ids:[editorialCuts.filter(c=>c[0]<=lines[idx].start).at(-1)?.[1]];
    const source=ids.find(k=>records[k]?.img)||'P0';
    const plate=records[source].img;
    story.innerHTML=`<img src="small/${plate}.webp" alt="${clean(records[source].title)}">
     <div><small>${filmTitle(titleNo)} · ${idx+1} / ${lines.length} · ${ref(source)}</small><p aria-live="polite"></p>
     <div class="storyKeys">${b('filmPrev',ic('back',20),'tool','aria-label="'+words('Previous','Indietro')+'" '+(idx?'':'disabled'))}
     ${b('filmResume',ic('play',16)+' '+words('Video','Film'),'plain')}
     ${b(idx+1===lines.length?'skip':'filmNext',(idx+1===lines.length?skip:words('Next','Avanti'))+' '+ic('arrow',17),'brass')}</div></div>`;
    story.querySelector('p').textContent=lines[idx].text;
    activeSource(lines[idx].start/24);
    story.scrollTop=0;
  }
  currentCinema={
    play:start,
    toggle(){if(!story.hidden){this.jump(lines[idx].start/24);return} if(v.paused||!overlay.hidden)start();else{want=false;++outstanding;v.pause();options()}},
    jump(t){setTime(t);start()},
    read:page,
    step(delta){page(idx+delta)},
    resume(){this.jump(lines[idx].start/24)},
    stop(){
      live=false;want=false;resetTimers();abort.abort();
      v.pause();v.removeAttribute('src');v.removeAttribute('poster');v.classList.remove('presenting');v.remove();v.load();
    }
  };
  on('loadedmetadata',()=>{if(pending!==null)setTime(pending);update()});
  on('timeupdate',update);on('playing',picture);
  on('waiting',waiting);on('stalled',waiting);
  on('error',()=>{if(v.error)denied(v.error)});
  on('pause',()=>{if(!live||v.ended||!v.paused||v.error||!story.hidden)return;
    if(want&&v.readyState===0)return;
    resetTimers();want=loading=false;options();
  });
  on('ended',()=>{if(live&&v.ended&&story.hidden)leaveFilm()});
  on('click',toggleFilm);
  slider.oninput=()=>{setTime(+slider.value*(v.duration||duration)/1000);update()};
  v.src=path;
  drawAudio();activeSource(cue);
  if(screening||reduce.matches&&lesson>=0)options(filmTitle(titleNo));
  else start();
}
