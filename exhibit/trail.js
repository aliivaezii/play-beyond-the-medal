/* One local, resumable case file per detective role. Older museum passes are untouched. */
(() => {
  'use strict';
  const T = window.Trail,
    $ = (s) => document.querySelector(s),
    root = $('#scene'),
    hud = $('#hud');
  const { say, sfx, text } = T.sound;
  const roles = ['archivist', 'investigator', 'designer'],
    stations = ['archive', 'field', 'lens', 'jury', 'wall', 'film'];
  const prefix = 'btm.trail.v1.';
  const stored = {};
  function read(k) {
    if (k in stored) return stored[k];
    try {
      return JSON.parse(localStorage.getItem(prefix + k));
    } catch {
      return null;
    }
  }
  function write(k, v) {
    stored[k] = v;
    try {
      localStorage.setItem(prefix + k, JSON.stringify(v));
    } catch {
      $('#notice').textContent = t(
        'Playing in memory. Keep this tab open.',
        'Salvataggio temporaneo. Tieni aperta questa scheda.',
      );
      $('#notice').hidden = false;
    }
  }
  const L = T.language;
  const invitation = new URLSearchParams(location.search).get('lang');
  const previous = read('lang');
  let lang = L.supported(invitation) ? invitation : L.supported(previous) ? previous : 'en';
  const t = (en, it) => L.translate(lang, en, it);
  if (L.supported(invitation)) write('lang', lang);
  let downloadTimer;
  // Embedded QR readers can throw just from reading the serviceWorker property.
  // Offline installation is optional. Play and save in memory in that case.
  let worker = null;
  try {
    if (/^https?:$/.test(location.protocol)) worker = navigator.serviceWorker;
  } catch { /* Storage is restricted in this view. */ }
  function prepareLanguage() {
    if (!worker) return;
    clearTimeout(downloadTimer);
    delete document.documentElement.dataset.mediaStatus;
    if (!worker.controller) return;
    document.documentElement.dataset.mediaStatus = 'preparing';
    downloadTimer = setTimeout(() => {
      worker.controller?.postMessage({type: 'btm-media', lang});
    }, 750);
  }
  if (worker) {
    worker.addEventListener('message', ({data}) => {
      if (data?.type === 'btm-media' && data.lang === lang)
        document.documentElement.dataset.mediaStatus = data.status;
    });
    worker.addEventListener('controllerchange', prepareLanguage);
    window.addEventListener('online', prepareLanguage);
    prepareLanguage();
  }
  let muted = !!read('mute'),
    music = read('music') !== false,
    role,
    run,
    view = 'title',
    history = [],
    cleanups = [],
    rev = 0;
  const icon = (name) =>
    `<svg viewBox="0 0 24 24" class="ico" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${window.SceneIconPaths[name] || ''}</svg>`;
  const roleNames = () => ({
    archivist: t('Archivist', 'Archivista'),
    investigator: t('Investigator', 'Investigatore'),
    designer: t('Designer', 'Progettista'),
  });
  const names = () => ({
    archive: t('Archive', 'Archivio'),
    field: t('Wheat field', 'Campo'),
    jury: t('Jury room', 'Giuria'),
    wall: t('Palace', 'Palazzo'),
    lens: t('Photo hunt','Caccia alla foto'),
    film: t('Cinema','Cinema'),
  });
  const stationArt = { archive: 'search', field: 'wheat', jury: 'quill', wall: 'gallery', lens: 'photo', film:'play' };
  const newRun = () => ({ version: 1, done: {}, rooms: {}, prints: [], tokens: 0 });
  function getRun(r) {
    const data = read(r);
    return data?.version === 1 && data.done && data.rooms && Array.isArray(data.prints) ? data : newRun();
  }
  function save() {
    if (run && role) write(role, run);
  }
  // A visit to the photograph earns a stamp when the player chooses a crop.
  // Read the original save fields so pre-route cases keep their work.
  function complete(id, r = run) {
    if (id === 'lens') return !!r.rooms.lens?.kept;
    if (id === 'film') return !!r.finale;
    return !!r.done[id];
  }
  const clues = ['archive', 'field', 'lens', 'jury'];
  function unlocked(id) {
    if (id === 'film') return !!run.done.wall && clues.every(k => complete(k));
    if (id === 'wall') return clues.every(k => complete(k));
    return id !== 'jury' || !!(run.done.archive || run.done.field);
  }
  let arrival, origin;
  function homecoming(key) {
    arrival = key;
    open('map');
    celebrate();
  }
  const overlays = ['album', 'studio', 'lens', 'record'];
  function back() {
    view = history.pop() || 'map';
    render();
  }
  function open(id, source) {
    if (!run && !['roles', 'title'].includes(id)) id = 'roles';
    if (id === 'front' && !run.done.wall) id = 'map';
    if (stations.includes(id) && !unlocked(id)) {
      sfx('jam');
      say('lock-' + id);
      return;
    }
    if (!overlays.includes(id)) history = [];
    else if (history.includes(id)) history = history.slice(0, history.indexOf(id));
    else if (view !== id) {
      history.push(view);
      if (id === 'lens' && source === 'record' && view === 'front') history.push('record');
    }
    if (id === 'album' && source) run.rooms.album = { page: source };
    view = id;
    render();
  }
  const musicNote = '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5L21 2V16a4 3.5 0 1 1-2-3V7L9 9.2V18a4 3.5 0 1 1-2-3Z"/></svg>';
  function setMute(value) {
    muted = value;
    write('mute', muted);
    header();
    T.sound.mute(muted);
    if (view==='film' && root.querySelector('video')) root.querySelector('video').muted = muted;
  }
  function setMusic(value) {
    music = value;
    write('music', music);
    T.sound.music(music, view === 'title');
    if (music && muted) setMute(false);
    else if (view !== 'title') header();
  }
  function showTitleMusic(playing) {
    const control = $('#title-music');
    if (!control) return;
    control.setAttribute('aria-pressed', String(playing));
    control.querySelector('span').textContent = playing
      ? t('Music on', 'Musica attiva') : t('Play music', 'Avvia musica');
  }
  const behind = () => t('Behind the game', 'Dietro il gioco');
  const creditsLabel = () => T.creators ? t('Created by', 'Un gioco di') : behind();

  // Keep the title and ending in place, including the current narration cue.
  // Portraits only enter the document when the player opens the credits.
  T.openCredits = (trigger) => {
    if ($('#credits')) return;
    const dialog = document.createElement('dialog');
    dialog.id = 'credits';
    dialog.setAttribute('aria-labelledby', 'credits-title');
    dialog.innerHTML = `<div class="credits-content" tabindex="0">
      <header><span>${T.creators?.course || 'Digital Heritage'}</span>
        <h2 id="credits-title">${creditsLabel()}</h2></header>
      ${T.creators?.portraits(t) || ''}
      <section class="credit-story">
        ${T.creators ? `<h3>${behind()}</h3>` : ''}
        <p>${t('Open Sources to find the original pages and photos.', 'Apri Fonti per trovare le pagine e le foto originali.')}</p>
        <p>${t('Niko and Mira are fictional. The readings of historical texts are modern.', 'Niko e Mira sono di fantasia. Le letture dei testi storici sono moderne.')}</p>
      </section>
      </div>
      <form method="dialog"><button class="primary" autofocus>${icon('arrow')}${t('Back', 'Indietro')}</button></form>`;
    const pause = $('#dock:not([hidden]) #pause');
    let resume;
    if (pause?.getAttribute('aria-label') === t('Pause', 'Pausa')) {
      pause.click();
      resume = $('#pause');
    }
    dialog.onclose = () => {
      dialog.remove();
      if (resume?.isConnected) resume.click();
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
    document.body.append(dialog);
    dialog.showModal();
  };
  function header() {
    const nav = (id, name, label, caption = '') =>
      `<button data-nav="${id}" aria-label="${label}" title="${label}">${name ? icon(name) : ''}${caption}</button>`;
    const playing = !['title', 'roles'].includes(view);
    const showMusic = view !== 'title' && view !== 'film';
    const score = showMusic
      ? `<button data-nav="music" aria-label="${t('Game music', 'Musica di gioco')}" title="${t('Game music', 'Musica di gioco')}" aria-pressed="${music}">${musicNote}</button>`
      : '';
    const mute = nav(
      'audio',
      muted ? 'ear' : 'speak',
      muted ? t('Turn sound on', 'Attiva audio') : t('Mute', 'Disattiva audio'),
    );
    const languages = L.trigger(lang);
    hud.dir = lang==='fa'?'rtl':'ltr';
    hud.innerHTML = `<div class="nav-left">${
      playing
        ? nav(
            view === 'map' ? 'roles' : 'map',
            view === 'map' ? 'person' : 'home',
            view === 'map' ? t('Change job', 'Cambia ruolo') : t('Map', 'Mappa'),
            '<span>' + (view === 'map' ? roleNames()[role] : t('Map','Mappa')) + '</span>',
          ) +
          '<span class="stamps">' +
          stations
            .map(
              (k) =>
                `<i class="${complete(k) ? 'earned' : ''}" title="${names()[k]}">${icon(stationArt[k])}</i>`,
            )
            .join('') +
          '</span>'
        : view === 'roles'
          ? nav('title', 'home', t('Home', 'Inizio'))
          : nav(
              'credits',
              T.creators ? 'person' : 'book',
              creditsLabel(),
              '<span>'+creditsLabel()+'</span>',
            )
    }</div>
      <div class="nav-right">${
        playing && view !== 'film'
          ? nav('album', 'book', t('Source album', 'Album delle fonti'), '<span>' + T.ui('Album') + '</span>') +
            nav(
              'studio',
              'photo',
              t('Print studio', 'Stampe'),
              '<span>'+t('Prints','Stampe')+'</span><b class="token">' + run.tokens + '</b>',
            )
          : ''
      }
      <button data-nav="sources" aria-label="${t('Sources on this screen', 'Fonti di questa schermata')}" title="${t('Sources on this screen', 'Fonti di questa schermata')}"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M11 11h1v5M11 16h2M12 7v.25"/></svg><span>${window.Trail.ui("Sources")}</span></button>
      ${score}${mute}${languages}</div>`;
    hud.querySelector('[data-nav=credits]')?.setAttribute('aria-haspopup', 'dialog');
    hud.classList.toggle('muted', muted);
    hud.onclick = (e) => {
      const action = e.target.closest('button')?.dataset.nav;
      if (!action) return;
      if (action === 'sources') {
        T.sourceDesk({ root, lang, t, icon, text, run, role }, view, e.target.closest('button'));
        return;
      }
      if (action === 'credits') {
        T.openCredits(e.target.closest('button'));
        return;
      }
      if (action === 'music') {
        setMusic(!music);
        return;
      }
      if (action === 'audio') {
        setMute(!muted);
        return;
      }
      if (action === 'languages') {
        L.choose(lang, e.target.closest('button'), next => {
          lang = next;
          write('lang', lang);
          prepareLanguage();
          render(false);
        }, {t, icon});
        return;
      }
      if (action === view && ['album', 'studio'].includes(view)) {
        back();
        return;
      }
      if (action === 'roles') {
        run = null;
        role = null;
      }
      open(action);
    };
  }
  function title() {
    const last = read('last'),
      resume = roles.includes(last) && !!read(last);
    root.innerHTML = `<div class="cover">
      <div class="cover-art"><img alt="" src="art/trail-niko.webp"></div>
      <section class="cover-title">
        <div class="dateline">${t('London', 'Londra')} <i>✦</i> 1851</div>
        <h1>${t('Beyond <em><small>the</small> Medal</em>', 'Oltre <em><small>la</small> medaglia</em>')}</h1>
        <p>${t('A museum mystery with Niko', 'Un mistero al museo con Niko')}</p>
        <button id="start" class="primary">${icon('play')} ${resume ? t('Continue', 'Continua') : t('Play', 'Gioca')}</button>
        <div class="cover-audio">
          <button id="title-music">${musicNote}<span></span></button>
          <button id="meet-niko" data-voice="hello-niko">${icon('speak')}${t('Meet Niko', 'Ascolta Niko')}</button>
        </div>
        ${resume ? `<button id="choose" class="job-switch">${icon('person')} ${t('Choose a detective', 'Scegli un detective')}</button>` : ''}
      </section>
    </div>`;
    showTitleMusic(T.sound.isMusicPlaying());
    // A blocked autoplay request is still a preference for music. The first
    // explicit tap must start the waltz, not toggle that preference off.
    $('#title-music').onclick = () => setMusic(!T.sound.isMusicPlaying());
    $('#meet-niko').onclick = () => {
      if (muted) setMute(false);
      say('hello-niko', () => say([]));
    };
    $('#start').onclick = () => {
      sfx('spark');
      if (resume) load(last);
      else open('roles');
    };
    if (resume) $('#choose').onclick = () => open('roles');
  }
  function load(r, reset = false) {
    role = r;
    run = reset ? newRun() : getRun(r);
    // Retain original editions, prints, stamps, and notes. In-progress activities
    // have different controls in this release, so resume them at a safe step.
    if (!run.storyRevision) {
      const room=run.rooms;
      if(room.field && !room.field.ramp) room.field={};
      if(room.jury && !room.jury.scene) room.jury={};
      if(room.wall && !room.wall.sealed && !run.done.wall) {
        const draft=room.wall;
        draft.cards=(draft.cards||[]).filter(k=>k!=='clayton');
        if(draft.cards.length<2) delete room.wall;
        else {draft.slot=null;draft.angle=null;draft.want=null;draft.added=draft.cards[draft.cards.length-1]}
      }
      if(run.done.wall && room.wall)room.wall.sealed=true;
      run.storyRevision=1;
    }
    // The edit has a different opening, question and payoff. Do not start a
    // new film at an unrelated timestamp saved by the preceding edition.
    if (run.cinemaRevision !== 2) {
      if (run.rooms.film) run.rooms.film = {reading: !!run.rooms.film.reading};
      run.cinemaRevision = 2;
    }
    arrival = undefined;
    if (run.rooms.lens?.kept) run.photoStamped = true;
    write('last', r);
    save();
    open(!run.prediction && !clues.some(k=>complete(k)) ? 'letters' : 'map');
  }
  function jobs() {
    const perks = [
      t('Magnet lens', 'Lente magnetica'),
      t('Scout flags', 'Bandierine'),
      window.Trail.ui("Clue spotlight"),
    ];
    root.innerHTML = `<div class="choose">
      <div class="rumour"><img src="art/trail-pose-0.webp" alt="${window.Trail.ui("Niko")}">
      <div><small>${t('Niko’s first draft', 'La bozza di Niko')}</small>
      <h2>“${t('Best reaper in the world!', 'La mietitrice migliore del mondo!')}”</h2>
      <p>${window.Trail.ui("McCormick’s reaper won a medal for cutting grain. Hussey’s sometimes jammed. Is my headline fair?")}</p></div></div>
      <h2>${window.Trail.ui("Choose your detective")}</h2>
      <div class="roles">${roles
        .map((r, i) => {
          const count = stations.filter(k => complete(k, getRun(r))).length;
          return `<button data-role="${r}" data-voice="${r}">
          <img src="art/role-${r}.webp" alt=""><b>${icon(['search', 'wheat', 'lamp'][i])}${roleNames()[r]}</b>
          <small>${perks[i]}</small>${count ? `<i>✓ ${count}/6</i>` : ''}</button>`;
        })
        .join('')}</div>
    </div>`;
    root.querySelectorAll('[data-role]').forEach(
      (btn) =>
        (btn.onclick = () => {
          sfx('pop');
          load(btn.dataset.role);
        }),
    );
    say(['scoop','story','choose']);
  }
  function atlas() {
    const d = run.done;
    const earned = arrival;
    arrival = undefined;
    const missing = clues.filter(k => !complete(k));
    const suggested = missing.length ? missing.filter(unlocked) : [d.wall ? 'film' : 'wall'];
    const lead=['archive','field','jury','lens'].find(k=>missing.includes(k)&&unlocked(k)) || (d.wall?'film':'wall');
    const question={archive:window.Trail.ui("Why did it jam?"),field:window.Trail.ui("One reaper for both?"),jury:window.Trail.ui("Was it fair?"),lens:window.Trail.ui("Who did the work?")};
    const goal = missing.length
      ? question[lead]
      : !d.wall ? t('Create your paper', 'Crea il giornale')
      : !run.finale ? t('Visit the cinema', 'Vai al cinema') : t('Case closed!', 'Caso risolto!');
    const count = 4 - missing.length;
    const seal = key => complete(key) ? 'complete' : unlocked(key) ? '' : 'locked';
    const postcard = ['archive','field','jury'].includes(run.reward) && d[run.reward];
    const namesById = names();
    function pin(k) {
      const cls = seal(k);
      const label = (k === 'film' && run.finale ? t('Replay','Rivedi') : namesById[k]);
      const info = cls === 'complete' ? t('Visited', 'Visitato') : cls === 'locked' ? t('Locked', 'Chiuso') : t('Open','Aperto');
      return `<button ${k === 'lens' ? 'id="map-lens"' : ''} class="pin pin-${k} ${k===lead&&!run.finale?"next-lead":""} ${cls} ${earned === k ? 'just-earned' : ''}"
          data-mission="${k}" aria-label="${label} · ${info}" data-voice="map-${k}">
          <i>${icon(stationArt[k])}${cls === 'locked' ? '<b class="padlock"></b>' : cls === 'complete' ? '<b>'+icon('check')+'</b>' : ''}</i>
          <span>${label}</span></button>`;
    }
    const last = run.reward;
    const card = d.wall && !['archive','jury','field'].includes(earned)
      ? ['front', t('My newspaper','Il mio giornale'), 'art/prop-medal.webp']
      : postcard ? ['reward', namesById[last] + ' · ' + t('Clue', 'Indizio'), {archive:'art/hussey-signature.webp',field:'art/mill-letter.svg',jury:'art/pusey.webp'}[last]]
      : ['album', t('Photo','Foto') + ' · 1851', 'art/history/palace-1851.jpg'];
    root.innerHTML = `<section class="atlas">
      <div class="map-goal"><b class="map-total">${count}/4</b><button id="map-lead" aria-label="${window.Trail.ui("Next stop ·")} ${namesById[lead]}"><strong>${goal}</strong> ${icon("arrow")}</button><button id="map-hint" aria-pressed="false">${t('Hint', 'Aiuto')}</button><button id="restart" title="${t('Restart this case', 'Ricomincia il caso')}" aria-label="${t('Restart this case', 'Ricomincia il caso')}">${icon('replay')}</button></div>
      <svg viewBox="0 0 1000 600" preserveAspectRatio="none" class="route" aria-hidden="true">
        <path class="desktop-trail" d="M470 528Q470 423 230 366Q140 261 212 150Q310 118 400 167T560 158Q690 235 840 167 M470 528Q580 430 733 390Q790 287 600 262Q550 250 560 158 M840 167Q953 404 889 501"/>
        <path class="small-trail" d="M220 153 Q416 154 760 179 Q899 239 753 334 Q460 290 215 302 Q150 435 322 449 Q572 539 750 476"/>
      </svg>
      ${stations.map(pin).join('')}
      <img class="map-niko" src="art/trail-pose-1.webp" alt="">
      <button id="real-palace" class="photo-mount" data-postcard="${card[0]}">
        <img alt="" src="${card[2]}"><b>${icon('search')} ${card[1]}</b>
      </button>
      <div id="map-message" role="status" hidden></div>
      <dialog id="reset"><h2>${t('Restart this case?', 'Ricominciare il caso?')}</h2>
       <p>${t('This clears the stamps and prints for this job only.', 'Cancella timbri e stampe solo per questo ruolo.')}</p>
       <form method="dialog"><button class="secondary">${t('Keep playing', 'Continua')}</button><button class="primary" value="restart">${t('Restart', 'Ricomincia')}</button></form></dialog>
    </section>`;
    if(T.alignMap)cleanups.push(T.alignMap(root));
    $('#map-lead').onclick=()=>root.querySelector('[data-mission="'+lead+'"]').click();
    $('#restart').onclick = () => $('#reset').showModal();
    const hint = $('#map-hint');
    const message = $('#map-message');
    let noteTimer;
    function note(copy, delay = 4200) {
      clearTimeout(noteTimer);
      message.hidden = !copy;
      message.textContent = copy || '';
      if (copy) noteTimer = setTimeout(() => { message.hidden = true; }, delay);
    }
    cleanups.push(() => clearTimeout(noteTimer));
    hint.onclick = () => {
      const on = hint.getAttribute('aria-pressed') !== 'true';
      hint.setAttribute('aria-pressed', String(on));
      for (const id of suggested) root.querySelector('[data-mission="' + id + '"]').classList.toggle('hinted', on);
      note(on ? suggested.map(id => namesById[id]).join(' · ') : '');
      say(on ? suggested.map(id => 'map-' + id) : 'map-choice');
    };
    $('#real-palace').onclick = () => open(card[0], card[0] === 'album' ? 'exterior' : undefined);
    $('#reset').onclose = (e) => {
      if (e.target.returnValue === 'restart') load(role, true);
    };
    root.querySelectorAll('[data-mission]').forEach(btn => {
      btn.onclick = () => {
        const k = btn.dataset.mission;
        if (!unlocked(k)) {
          note(k === 'jury' ? t('Start in the archive or field.', 'Inizia dall’archivio o dal campo.')
            : k === 'film' ? t('Save your newspaper at the palace.', 'Salva il giornale al palazzo.')
            : t('Still to find','Mancano') + ' · ' + missing.map(id => namesById[id]).join(' · '));
          sfx('jam');
          say('lock-' + k);
          return;
        }
        const rect = btn.getBoundingClientRect();
        origin = [rect.left + rect.width / 2, rect.top + rect.height / 2];
        sfx(k === 'film' ? 'camera' : 'whoosh');
        if (k === 'film') {
          if (run.finale || run.rooms.film?.ended) run.rooms.film = {};
          if (run.rooms.film) run.rooms.film.paused = false;
        }
        if (k === 'wall' && d.wall && (!run.rooms.wall || run.rooms.wall.sealed)) open('front');
        else open(k);
      };
    });
    const welcome=run.finale?'map-end':({archive:'case-open',field:'case-field',jury:'case-jury',lens:'case-lens',wall:'case-wall',film:'case-finish'})[lead];
    const leads={archive:d.archive?.byline==='gap'?'case-archive-gap':'case-archive-blame',field:'case-last',jury:d.jury?.lead==='later'?'case-repair':'case-opinion',lens:'case-date-right',wall:'map-saved'};
    if (earned) {
      note('✓ ' + namesById[earned] + ' · ' + (earned === 'wall' ? t('Newspaper saved','Giornale salvato') :
          t('Stamp earned','Timbro ottenuto')) + (earned !== 'lens' && run.fresh ? ' · +1 ' + t('print','stampa') : ''), 2400);
    }
    const opening = !count && !run.met;
    run.met=true;save();
    if(earned && leads[earned])say([leads[earned],welcome]);
    else if(opening)say(['case-predicted',welcome]);
    else say(welcome);
  }
  function reward() {
    const key = run.reward,
      detail = run.done[key];
    const summary = {
      archive: t('Two dates. A missing voice.', 'Due date. Una voce che manca.'),
      field: window.Trail.ui("One medal, two different jobs"),
      jury:
        detail.lead === 'opinion'
          ? t('A judge disagrees', 'Un giudice in disaccordo')
          : t('A lead from a later trial', 'Un indizio da una prova successiva'),
    };
    const proof = {
      archive: [
        'signature',
        'art/hussey-signature.webp',
        t('Hussey’s account · 1852', 'Racconto di Hussey · 1852'),
        'film-dates',
      ],
      field: [
        'farm',
        'art/pusey.webp',
        window.Trail.ui("Pusey’s advice · p. 232"),
        'farm-source',
      ],
      jury:
        detail.lead === 'opinion'
          ? [
              'opinion',
              'art/pusey.webp',
              t('Pusey’s view · p. 232', 'Il parere di Pusey · p. 232'),
              'card-opinion',
            ]
          : [
              'later',
              'art/thompson-chain.webp',
              t('Later test · p. 232', 'Prova successiva · p. 232'),
              'film-repair',
            ],
    }[key];
    const outcome = key === 'jury' ? 'press-result-' + detail.lead : 'lead-' + key;
    root.innerHTML = `<section class="receipt paper">
      <button id="proof" class="photo-mount" data-voice="${proof[3]}">
        <img src="${proof[1]}" alt=""><b>${icon('search')} ${proof[2]}</b>
      </button>
      <div class="reward-body">
      <div class="seal">${icon(stationArt[key])}</div>
      <small>${names()[key]} · ${t('Stamp earned', 'Timbro ottenuto')}</small><h2>${summary[key]}</h2>
      ${detail.sentence ? '<p><b>'+text('tiles-proof-'+detail.sentence)+'</b></p>' : ''}<p>${text(outcome)}</p><div class="payout">${run.fresh ? '+1 ' : ''}${icon('photo')} ${t('Print token', 'Gettone stampa')}${run.fresh ? '' : ' · ' + t('already earned', 'già ottenuto')}</div>
      <div class="actions"><button class="secondary" id="to-map" data-voice="map">${icon('home')}${t('Map', 'Mappa')}</button>
      <button class="primary" id="receipt-voice">${icon('speak')} ${t('Hear the words','Ascolta le parole')}</button></div></div></section>`;
    $('#proof').onclick = () => open('album',proof[0]);
    const reading = { archive: 'witness-hussey', field: 'heritage-two-reapers', jury: 'witness-pusey' }[key];
    $('#receipt-voice').onclick = () => say(reading);
    $('#to-map').onclick = () => open('map');
    say([outcome, proof[3], 'map']);
  }
  function celebrate() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const burst = document.createElement('div');
    burst.className = 'celebration';
    burst.setAttribute('aria-hidden', 'true');
    const ink = ['#ffbe26', '#fff4ac', '#f47549', '#0d9887', '#52abdf'];
    for (let i = 0; i < (window.innerWidth < 760 ? 14 : 32); i++) {
      const piece = document.createElement('i');
      const sign = i % 2 ? -1 : 1;
      piece.style.cssText = 'background:' + ink[i % ink.length] + ';left:' + (50 + sign * 35) + '%';
      burst.append(piece);
      const x = sign * (6 - ((i * 7) % 40));
      const y = 15 + ((i * 11) % 38);
      piece.animate(
        [
          { transform: 'translate(0,0)', opacity: 0 },
          {
            transform: 'translate(' + x * 0.45 + 'vw,-' + y + 'vh) rotate(' + ((i * 73) % 360) + 'deg)',
            opacity: 1,
            offset: 0.34,
          },
          { transform: 'translate(' + x + 'vw,30vh) rotate(' + ((i * 135) % 620) + 'deg)', opacity: 0 },
        ],
        { delay: i * 7, duration: 950 + (i % 7) * 88, easing: 'ease-out' },
      );
    }
    document.body.append(burst);
    const timer = setTimeout(() => burst.remove(), 1800);
    cleanups.push(() => {
      clearTimeout(timer);
      burst.remove();
    });
  }
  function finish(data) {
    const key = view;
    run.reward = key;
    run.fresh = !run.done[key];
    if (run.fresh) run.tokens++;
    run.done[key] = data;
    if (key !== 'wall') delete run.rooms[key];
    if (key === 'wall') {
      run.editions ??= {};
      run.editions[data.angle] = data;
      run.rooms.wall.sealed = true;
      run.rooms.film = {};
      run.finale = false;
      save();
      sfx('paper');
      open('front');celebrate();
      return;
    }
    // Saved newspaper and the new jury lead remain independent.
    save();
    sfx('win');
    homecoming(key);
  }
  function render(top = true) {
    const serial = ++rev;
    const departure = document.body.dataset.view;
    const focus = origin;
    origin = undefined;
    root.getAnimations?.().forEach((a) => a.cancel());
    cleanups.forEach((fn) => fn());
    cleanups = [];
    say([]);
    T.activeLocale=lang;
    T.sound.init({ lang, t, icon, muted, onMusic: showTitleMusic });
    T.sound.music(music && view !== 'film', view === 'title');
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('subtitled', !['en','it'].includes(lang));
    document.title = t('Beyond <em><small>the</small> Medal</em>', 'Oltre <em><small>la</small> medaglia</em>').replace(/<[^>]+>/g, '') + ' · ' + t('A museum mystery with Niko', 'Un mistero al museo con Niko');
    document.body.dataset.view = view;
    root.className = ['title', 'map'].includes(view) ? 'wide' : 'trail-game';
    root.replaceChildren();root.onclick=null;root.oninput=null;
    header();
    const builtin = { title, roles: jobs, map: atlas, reward };
    if (builtin[view]) builtin[view]();
    else {
      run.rooms[view] ??= {};
      const state = run.rooms[view];
      const fromMap = view === 'lens' && history[history.length - 1] === 'map';
      const ctx = {
        fromMap,
        root,
        role,
        lang,
        run,
        t,
        text,
        state,
        icon,
        refreshHUD: header,
        muted,
        celebrate,
        save: () => {
          if (view === 'lens' && state.kept && !run.photoStamped) {
            run.photoStamped = true;
            if (fromMap) arrival = 'lens';
          }
          save();
          if (view === 'lens' && state.kept) header();
        },
        sfx,
        say,
        go: open,
        back,
        onLeave: (fn) => cleanups.push(fn),
        finish: (data) => {
          if (rev !== serial) return;
          if (view === 'archive' && !state.composing) {
            state.composing = { data, tiles: [] };
            save();
            sfx('paper');
            render();
          } else finish(data);
        },
      };
      if (state.composing && view === 'archive') T.typeset(ctx);
      else T[view](ctx);
    }
    if (top) {
      T.transition({root, view, departure, focus, cleanups, icon, composing: !!run?.rooms[view]?.composing});
      root.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && view === 'film' && (document.fullscreenElement || $('.cinema.projector'))) {
      if (!document.fullscreenElement) $('#film-full').click();
      return;
    }
    if (e.key === 'Escape' && !document.querySelector('dialog[open]') && run && view !== 'map')
      overlays.includes(view) ? back() : open('map');
  });
  render();
})();
