/* The same shot list drives the MP4, readable story and source links. */
(() => {
  const T = window.Trail;
  // The start and end of each cue also drive the captions printed in the MP4.
  T.filmCaption = (i, time, lang) => {
    const cues = T.filmPhrases[lang][i];
    return cues.find(([start,end]) => time >= start && time < end)?.[2] || '';
  };
  const stills = {
    palace: 'art/history/palace-1851.jpg',
    reaper: '../assets/hussey.jpg',
    jury: '../assets/jury232.jpg',
    portrait: 'art/hussey.webp',
    statement: '../assets/hussey_statement_p48.png',
    glass: 'art/history/field-1900-1912.jpg',
    'mill-letter': 'art/mill-letter.svg', 'hill-letter': 'art/hill-letter.svg',
    'trail-niko': 'art/trail-niko.webp',
    test: 'art/trail-cinema-test.webp', jam: 'art/trail-cinema-jam.webp',
    lower: 'art/trail-cinema-lower.webp', free: 'art/trail-cinema-free.webp',
    'prop-clog': 'art/prop-clog.webp', 'prop-medal': 'art/prop-medal.webp',
    'trail-pose-0': 'art/trail-pose-0.webp', 'trail-pose-1': 'art/trail-pose-1.webp',
    'hussey-reprint': 'art/hussey-reprint.webp', 'hussey-signature': 'art/hussey-signature.webp',
    'thompson-chain': 'art/thompson-chain.webp', pusey: 'art/pusey.webp',
  };
  T.film = ({ root, run, state: s, t, lang, text, icon, go, save, onLeave, muted, celebrate, say }) => {
    const $ = (q) => root.querySelector(q), reel = T.reel;
    let live = true,
      frame = -1;
    const timeLabel = (sec) => Math.floor(sec / 60) + ':' + String(Math.floor(sec) % 60).padStart(2, '0');
    const locate = (time) => {
      for (let i = reel.length - 1; i > 0; --i) if (reel[i][0] <= time) return i;
      return 0;
    };
    const key = (i) => 'film-' + reel[i][1];
    const still = (i) => stills[reel[i][3]];
    const label = (i) => {
      const id = reel[i][2];
      if (id === 'harvest') return t('Full photograph', 'Foto intera');
      if (id === 'exterior') return t('Photo · 1851', 'Foto · 1851');
      if (id === 'fieldPrint') return t('Reaper print', 'Stampa');
      if (id === 'signature') return t('Signature · p. 49', 'Firma · p. 49');
      if (id === 'reprint') return t('1897 title page', 'Frontespizio del 1897');
      if (id === 'defence' || id === 'tilt') return t('Hussey · p. 48', 'Hussey · p. 48');
      if (id === 'later') return t('Later test', 'Altra prova');
      if (id === 'farm') return T.ui('Two farms');
      if (id === 'opinion') return t('Pusey · p. 232', 'Pusey · p. 232');
      return t('Jury · p. 232', 'Giuria · p. 232');
    };
    const source = () => go('album', reel[frame][2]);
    function finish() {
      if (!live) return;
      run.finale = true;
      s.ended = true;
      save();
      go('coda');
    }
    const reader = id => T.filmReader(id, lang);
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
        const shot = reel[i][1].slice(4);
        picture.innerHTML = '<img alt="">';
        if (reel[i][2] === 'harvest') {
          // Use the same source pixels as Photo hunt. Turning the page widens
          // the frame even with reduced motion or no video decoder.
          const plate = T.lensPhoto(shot === 'crop' ? 'machine' : 'group', t);
          if (shot === 'crop' || shot === 'people') {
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
      range = $('#film-time');
    actions();
    function sync(time) {
      const i = locate(time);
      if (i !== frame) {
        frame = i;
        $('#film-source span').textContent = label(i);
      }
      const subtitle = T.filmCaption(i, time, lang);
      const phone = $('.phone-subtitles span');
      if (phone.textContent !== subtitle) phone.textContent = subtitle;
      const name = subtitle ? reader(key(i)) : '';
      const speaker = $('.phone-subtitles strong');
      if (speaker.textContent !== name) speaker.textContent = name;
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
