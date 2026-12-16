/* The same shot list drives the MP4, readable story and source links. */
(() => {
  const T = window.Trail;
  // Pause timings measured from the recorded lines. Each pair is the film
  // time and the first word of the following caption, in English then Italian.
  // Read story keeps the paragraph intact. The MP4 and phone use these breaks.
  const breaks = {
    palace: [[[2.27, 2], [4.53, 10]], [[2.712, 2], [5.032, 9]]],
    hall: [[[9.567, 7]], [[9.54, 7]]],
    horses: [[[14.277, 5]], [[14.79, 7]]],
    medal: [[[21.265, 5], [23.215, 10]], [[20.792, 3], [22.982, 9]]],
    view: [[[28.39, 6], [30.18, 12]], [[28.8, 7], [30.61, 12]]],
    defence: [[[34.225, 3]], [[34.105, 3]]],
    repair: [[[39.33, 3]], [[39.441, 4]]],
    missing: [[[45.405, 6]], [[45.565, 4]]],
    dates: [[[51.48, 4], [54.05, 10]], [[53.66, 7]]],
    archive: [[[59.648, 4]], [[60.078, 4]]],
    use: [[[67.105, 8], [69.045, 12]], [[67.125, 10], [68.995, 14]]],
    change: [[[74.14, 5], [75.64, 11]], [[74.42, 6], [76.04, 12]]],
    harvest: [[[81.34, 6], [83.92, 14]], [[80.91, 5], [84.47, 12]]],
    crop: [[[88.45, 5], [90.16, 10]], [[88.63, 4], [90.25, 10]]],
    choices: [[[96.89, 8], [98.59, 12]], [[97.18, 6], [99.16, 11]]],
    copies: [[[103.8, 6], [105.19, 10]], [[104.486, 9], [106.606, 14]]],
    keep: [[[113.63, 11]], [[113.12, 12]]],
    close: [[[120.706, 4]], [[120.83, 3]]],
  };
  T.filmCaption = (i, time, lang) => {
    const name = T.reel[i][1];
    // English and Italian breaks below are from the longer, original cut.
    if (time >= 72 && (lang==='it'||lang==='en')) time += 7;
    const line = T.lines['film-' + name];
    const words = T.language.translate(lang, line.en, line.it).split(' ');
    let from = 0;
    const cues = breaks[name][lang === 'it' ? 1 : 0];
    const translated = T.subtitleCuts[lang]?.[i];
    const times = T.subtitleTimes?.[lang]?.[i];
    for (const [j, [at, original]] of cues.entries()) {
      const next = translated?.[j] ?? original;
      if (time < (times?.[j] ?? at)) return words.slice(from, next).join(' ');
      from = next;
    }
    return words.slice(from).join(' ');
  };
  const illustrations = {
    palace: 'art/history/palace-1851.jpg',
    hall: 'art/history/transept-1851.jpg',
    horses: '../assets/hussey.jpg',
    medal: '../assets/jury232.jpg',
    view: 'art/pusey.webp',
    defence: '../assets/hussey_statement_p48.png',
    repair: 'art/thompson-chain.webp',
    missing: '../assets/hussey.jpg',
    dates: 'art/hussey-signature.webp',
    archive: '../assets/hussey_statement_p48.png',
    use: 'art/history/transept-1851.jpg',
    change: 'art/trail-pose-0.webp',
    close: '../assets/hussey.jpg',
  };
  T.film = ({ root, run, state: s, t, lang, text, icon, go, save, onLeave, muted, celebrate, say }) => {
    const $ = (q) => root.querySelector(q),
      reel = T.reel,
      wall = run.done.wall;
    let live = true,
      frame = -1;
    const timeLabel = (sec) => Math.floor(sec / 60) + ':' + String(Math.floor(sec) % 60).padStart(2, '0');
    const locate = (time) => {
      for (let i = reel.length - 1; i > 0; --i) if (reel[i][0] <= time) return i;
      return 0;
    };
    const key = (i) => 'film-' + reel[i][1];
    const still = (i) => reel[i][2] === 'harvest'
      ? 'art/history/field-1900-1912.jpg' : illustrations[reel[i][1]];
    const label = (i) => t(reel[i][3], reel[i][4]);
    const source = () => go('album', reel[frame][1] === 'change' && wall.added ? wall.added : reel[frame][2]);
    function finish() {
      if (!live) return;
      run.finale = true;
      s.ended = true;
      save();
      go('coda');
    }
    const reader=id=>{
      const name=T.filmReader(id,lang);
      if(lang!=='fa' && lang!=='zh')return name;
      return name.replace('Mira',T.ui('Mira')).replace('Niko',T.ui('Niko')).replace(' & ',lang==='fa'?' و ':'和');
    };
    const controls = `<div class="film-actions">
      <button id="film-source" title="${text('film-source')}">${icon('book')} <span></span></button>
      <button id="film-mode">${icon(s.reading ? 'play' : 'captions')} ${s.reading ? t('Watch film', 'Guarda il film') : t('Read story', 'Leggi la storia')}</button>
      <button id="film-skip">${t('My front page', 'Prima pagina')} ${icon('arrow')}</button>
    </div>`;
    const changeMode = () => {
      s.reading = !s.reading;
      go('film');
    };
    const actions = () => {
      $('#film-skip').onclick = () => {
        go('front');
        celebrate();
      };
      $('#film-source').onclick = source;
      $('#film-mode').onclick = changeMode;
    };
    if (s.reading) {
      // A child can turn each page by hand, with narration on demand.
      root.innerHTML = `<section class="cinema story-mode">
        <article class="film-leaf">
          <button id="film-still" aria-label="${text('film-source')}"><img alt=""></button>
          <div><small></small><p aria-live="polite"></p>
          <div class="story-steps">
          <button id="film-prev" aria-label="${t('Previous', 'Indietro')}">${icon('arrow')}</button>
          <button id="film-listen">${icon('speak')} ${t('Listen', 'Ascolta')}</button>
          <button id="film-next" aria-label="${t('Next', 'Avanti')}">${icon('arrow')}</button>
          </div></div>
        </article>${controls}</section>`;
      actions();
      $('#film-still').onclick = source;
      const listen = $('#film-listen');
      let continuous = false;
      function readThrough() {
        continuous = true;
        listen.innerHTML = icon('pause') + t('Stop', 'Ferma');
        say(key(frame), () => {
          if (!live || !continuous) return;
          if (frame === reel.length - 1) return finish();
          leaf(frame + 1);
          readThrough();
        });
      }
      listen.onclick = () => continuous ? leaf(frame) : readThrough();
      $('#film-prev').onclick = () => leaf(frame - 1);
      $('#film-next').onclick = () => (frame === reel.length - 1 ? finish() : leaf(frame + 1));
      function leaf(i) {
        continuous = false;
        listen.innerHTML = icon('speak') + t('Listen', 'Ascolta');
        say([]);
        frame = i;
        s.time = reel[frame][0];
        s.paused = false;
        const picture = $('#film-still');
        const shot = reel[i][1];
        picture.innerHTML = '<img alt="">';
        if (reel[i][2] === 'harvest') {
          // Use the same source pixels as Photo hunt. Turning the page widens
          // the frame even with reduced motion or no video decoder.
          const plate = T.lensPhoto(shot === 'crop' ? 'machine' : 'group', t);
          if (shot === 'crop' || shot === 'choices') {
            picture.innerHTML = `<svg viewBox="${plate.crop.join(' ')}" aria-hidden="true">
              <image href="${plate.image}" width="${plate.size[0]}" height="${plate.size[1]}"/></svg>`;
          } else picture.querySelector('img').src = plate.image;
          picture.insertAdjacentHTML('beforeend', `<span>${plate.date} · ${plate.ref}</span>`);
        } else picture.querySelector('img').src = still(i);
        $('.film-leaf small').textContent =
          `${i + 1} / ${reel.length}   ·   ${reader(key(i))}`;
        $('.film-leaf p').textContent = text(key(i));
        $('#film-prev').disabled = i === 0;
        $('#film-source span').textContent = label(i);
      }
      leaf(locate(s.time || 0));
      if (s.listen) {
        s.listen = false;
        readThrough();
      }
      onLeave(() => {
        live = false;
      });
      return;
    }
    const paused = t('Pause', 'Pausa'),
      play = t('Play', 'Riproduci');
    root.innerHTML = `<section class="cinema">
      <div class="screen-crop"><div class="film-screen">
        <video playsinline webkit-playsinline preload="auto" disablepictureinpicture aria-label="${t('The story behind the medal', 'La storia della medaglia')}"></video>
        <div class="film-cards" hidden aria-hidden="true"></div>
        <button id="film-play" hidden>${icon('play')} ${t('Tap to play', 'Tocca per avviare')}</button>
        <button id="film-narrate" hidden>${icon('book')}${t('Listen to the story','Ascolta la storia')}</button>
      </div></div>
      <div class="phone-subtitles"><strong></strong> <span></span></div>
      <div class="film-bar">
        <button id="film-toggle" aria-label="${paused}">${icon('pause')}</button>
        <button id="film-restart" aria-label="${t('Start over', 'Da capo')}">${icon('replay')}</button>
        <button id="film-sound" aria-label="${t('Film sound', 'Audio del film')}" aria-pressed="${!muted}">${icon(muted ? 'ear' : 'speak')}</button>
        <input id="film-time" type="range" min="0" max="${T.reelLength}" step=".1" value="0" aria-label="${t('Film position', 'Posizione nel film')}">
        <time></time>
        <button id="film-full" aria-label="${t('Full screen', 'Schermo intero')}"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15"/></svg></button>
      </div>${controls}
    </section>`;
    const video = $('video'),
      panel = $('.cinema'),
      range = $('#film-time'),
      overlay = $('.film-cards');
    actions();
    function sync(time) {
      const i = locate(time);
      if (i !== frame) {
        frame = i;
        $('#film-source span').textContent = label(i);
        $('.phone-subtitles strong').textContent = reader(key(i));
      }
      const subtitle = T.filmCaption(i, time, lang);
      const phone = $('.phone-subtitles span');
      if (phone.textContent !== subtitle) phone.textContent = subtitle;
      overlay.hidden = reel[i][1] !== 'change' || time < reel[i][0] + 2.13;
      range.value = time;
      $('time').textContent = timeLabel(time) + ' / ' + timeLabel(T.reelLength);
    }
    let needsTap = false;
    const status = () => {
      if (!live) return;
      $('#film-toggle').setAttribute('aria-label', video.paused ? play : paused);
      $('#film-toggle').innerHTML = icon(video.paused ? 'play' : 'pause');
      // When a reader pauses to inspect a scan, keep the page unobstructed.
      // Reserve the recovery prompts for a refused start or a stalled stream.
      $('#film-play').hidden = !video.paused || !needsTap;
      $('#film-narrate').hidden = !video.paused || !needsTap || video.ended || video.muted;
    };
    // Keep an explicit playback action above the poster if activation is
    // denied or the connection stalls. Never autoplay muted to evade a denial.
    let waiting;
    function loading() {
      clearTimeout(waiting);
      waiting = setTimeout(() => {
        if (live && !video.ended && video.readyState < 3) {
          needsTap = true;
          video.pause();
          status();
        }
      }, 6500);
    }
    function start() {
      if (!live) return;
      loading();
      video.play().catch(() => {
        if (live && video.paused) {
          needsTap = true;
          status();
        }
      });
    }
    const toggle = () => (video.paused ? start() : video.pause());
    const jump = (n) => {
      s.time = n;
      // Some mobile players discard currentTime until metadata is available.
      if (video.readyState >= 1) video.currentTime = n;
      sync(n);
    };
    $('#film-play').onclick = start;
    $('#film-narrate').onclick = () => {
      s.listen = true;
      changeMode();
    };
    $('#film-toggle').onclick = toggle;
    $('#film-restart').onclick = () => {
      jump(0);
      start();
    };
    $('#film-sound').onclick = () => {
      const wasPlaying = !video.paused;
      document.querySelector('#hud [data-nav=audio]').click();
      if (!video.muted && wasPlaying) start();
    };
    video.onvolumechange = () => {
      if (!live) return;
      status();
      $('#film-sound').innerHTML = icon(video.muted ? 'ear' : 'speak');
      $('#film-sound').setAttribute('aria-pressed', String(!video.muted));
    };
    video.onclick = toggle;
    range.oninput = () => jump(Number(range.value));
    const expand = $('#film-full');
    const fullscreen = () => {
      const wide = document.fullscreenElement === panel || panel.classList.contains('projector');
      expand.setAttribute('aria-pressed', String(wide));
      document.body.classList.toggle('film-wide', wide);
      expand.setAttribute(
        'aria-label',
        wide ? t('Exit full screen', 'Esci da schermo intero') : t('Full screen', 'Schermo intero'),
      );
    };
    document.addEventListener('fullscreenchange', fullscreen);
    expand.onclick = async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else if (panel.classList.contains('projector')) panel.classList.remove('projector');
        // On a phone expand the whole panel in the page. A native video
        // overlay would hide our sources, transcript and newspaper exit.
        else if (panel.requestFullscreen && !matchMedia('(pointer: coarse), (max-width: 760px)').matches)
          await panel.requestFullscreen();
        else panel.classList.add('projector');
      } catch {
        // A classroom browser may refuse system fullscreen. Keep the controls
        // and the personal newspaper on screen in the available viewport.
        if (live && !document.fullscreenElement) panel.classList.add('projector');
      }
      if (live) fullscreen();
    };
    const visibility = (event) => {
      if (document.hidden || event.type === 'pagehide') video.pause();
    };
    document.addEventListener('visibilitychange', visibility);
    window.addEventListener('pagehide', visibility);
    video.onwaiting = loading;
    video.onplaying = () => {
      clearTimeout(waiting);
      needsTap = false;
      status();
    };
    video.onloadedmetadata = () => {
      if (live && s.time) jump(s.time);
    };
    video.onplay = video.onpause = status;
    video.ontimeupdate = () => {
      if (live && video.readyState) sync(video.currentTime);
    };
    video.onended = finish;
    video.onerror = () => {
      if (live) changeMode();
    };
    video.playsInline = true;
    video.muted = muted;
    video.poster = still(locate(s.time || 0));
    video.src = 'film/history-' + T.language.audio(lang) + '.mp4';
    T.sound.paceFilm(video);
    sync(s.time || 0);
    if (!s.paused) start();
    else status();
    onLeave(() => {
      live = false;
      clearTimeout(waiting);
      document.body.classList.remove('film-wide');
      window.removeEventListener('pagehide', visibility);
      document.removeEventListener('visibilitychange', visibility);
      document.removeEventListener('fullscreenchange', fullscreen);
      if (video.readyState) s.time = video.currentTime;
      if (video.readyState === 0 && !s.time) s.time = 0;
      s.paused = video.paused;
      save();
      video.onpause = video.onplay = video.ontimeupdate = video.onerror = video.onended = null;
      video.onloadedmetadata = video.onvolumechange = video.onplaying = video.onwaiting = null;
      video.pause();
      video.removeAttribute('src');
      video.load();
    });
  };
})();
