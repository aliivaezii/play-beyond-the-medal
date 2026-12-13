/* One local, resumable case file per detective role. Older museum passes are untouched. */
(() => {
  'use strict';
  const T = window.Trail,
    $ = (s) => document.querySelector(s),
    root = $('#scene'),
    hud = $('#hud');
  const { say, sfx, text } = T.sound;
  const roles = ['archivist', 'investigator', 'designer'],
    stations = ['archive', 'field', 'jury', 'wall'];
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
  let lang = new URLSearchParams(location.search).get('lang') || read('lang') || 'en';
  if (lang !== 'it') lang = 'en';
  const t = (en, it) => (lang === 'en' ? en : it);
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
  });
  const stationArt = { archive: 'search', field: 'wheat', jury: 'quill', wall: 'gallery' };
  const newRun = () => ({ version: 1, done: {}, rooms: {}, prints: [], tokens: 0 });
  function getRun(r) {
    const data = read(r);
    return data?.version === 1 && data.done && data.rooms && Array.isArray(data.prints) ? data : newRun();
  }
  function save() {
    if (run && role) write(role, run);
  }
  function unlocked(id) {
    return id === 'wall' ? !!run.done.jury : id === 'jury' ? !!(run.done.archive || run.done.field) : true;
  }
  const overlays = ['album', 'studio', 'lens', 'record'];
  function back() {
    view = history.pop() || 'map';
    render();
  }
  function open(id, source) {
    if (!run && !['roles', 'title'].includes(id)) id = 'roles';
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
  function header() {
    const nav = (id, name, label, caption = '') =>
      `<button data-nav="${id}" aria-label="${label}" title="${label}">${name ? icon(name) : ''}${caption}</button>`;
    const playing = !['title', 'roles'].includes(view);
    const showMusic = view !== 'title' && view !== 'film';
    const score = showMusic
      ? `<button data-nav="music" aria-label="${t('Game music', 'Musica di gioco')}" title="${t('Game music', 'Musica di gioco')}" aria-pressed="${music}"><svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5L21 2V16a4 3.5 0 1 1-2-3V7L9 9.2V18a4 3.5 0 1 1-2-3Z"/></svg></button>`
      : '';
    const mute = nav(
      'audio',
      muted ? 'ear' : 'speak',
      muted ? t('Turn sound on', 'Attiva audio') : t('Mute', 'Disattiva audio'),
    );
    const languages = `<div class="langs"><button data-nav="en" aria-label="English" aria-pressed="${lang === 'en'}">EN</button><button data-nav="it" aria-label="Italiano" aria-pressed="${lang === 'it'}">IT</button></div>`;
    hud.innerHTML = `<div class="nav-left">${
      playing
        ? nav(
            view === 'map' ? 'roles' : 'map',
            view === 'map' ? 'person' : 'home',
            view === 'map' ? t('Change job', 'Cambia ruolo') : t('Map', 'Mappa'),
            '<span>' + (view === 'map' ? roleNames()[role] : t('Map', 'Mappa')) + '</span>',
          ) +
          '<span class="stamps">' +
          stations
            .map(
              (k) =>
                `<i class="${run.done[k] ? 'earned' : ''}" title="${names()[k]}">${icon(stationArt[k])}</i>`,
            )
            .join('') +
          '</span>'
        : view === 'roles'
          ? nav('title', 'home', t('Home', 'Inizio'))
          : nav(
              'credits',
              'book',
              t('Behind the game', 'Dietro il gioco'),
              '<span>' + t('Behind the game', 'Dietro il gioco') + '</span>',
            )
    }</div>
      <div class="nav-right">${
        playing && view !== 'film'
          ? nav('album', 'book', t('Source album', 'Album delle fonti'), '<span>Album</span>') +
            nav(
              'studio',
              'photo',
              t('Print studio', 'Stampe'),
              '<span>' + t('Prints', 'Stampe') + '</span><b class="token">' + run.tokens + '</b>',
            )
          : ''
      }
      <button data-nav="sources" aria-label="${t('Sources on this screen', 'Fonti di questa schermata')}" title="${t('Sources on this screen', 'Fonti di questa schermata')}"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M11 11h1v5M11 16h2M12 7v.25"/></svg><span>${t('Sources','Fonti')}</span></button>
      ${score}${mute}${languages}</div>`;
    hud.classList.toggle('muted', muted);
    hud.onclick = (e) => {
      const action = e.target.closest('button')?.dataset.nav;
      if (!action) return;
      if (action === 'sources') {
        T.sourceDesk({ root, lang, t, icon, text, run, role }, view, e.target.closest('button'));
        return;
      }
      if (action === 'credits') {
        $('#credits').showModal();
        return;
      }
      if (action === 'music') {
        music = !music;
        write('music', music);
        T.sound.music(music);
        header();
        return;
      }
      if (action === 'audio') {
        muted = !muted;
        write('mute', muted);
        header();
        T.sound.mute(muted);
        if (root.querySelector('video')) root.querySelector('video').muted = muted;
        return;
      }
      if (['it', 'en'].includes(action)) {
        if (lang !== action) {
          lang = action;
          write('lang', lang);
          render(false);
        }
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
    root.innerHTML = `<dialog id="credits"><h2>${t('Behind the game', 'Dietro il gioco')}</h2>
    <p>${t('The photographs and printed pages come from historical collections. Tap the book during play to check a source.', 'Le foto e le pagine provengono da raccolte storiche. Durante il gioco tocca il libro per verificare una fonte.')}</p>
    <p>${t('Niko and Mira are fictional. We used AI for illustrations and synthetic voices. The map, field experiment and newspaper are our inventions.', 'Niko e Mira sono personaggi di fantasia. Abbiamo usato l’IA per illustrazioni e voci sintetiche. La mappa, l’esperimento e il giornale sono nostre invenzioni.')}</p>
    <small>Digital Heritage · Politecnico di Torino · Group 1</small><form method="dialog"><button class="primary">${t('Back', 'Indietro')}</button></form></dialog><div class="cover">
      <div class="cover-art"><img alt="" src="art/trail-niko.webp"></div>
      <section class="cover-title">
        <div class="dateline">${t('London', 'Londra')} <i>✦</i> 1851</div>
        <h1>${t('Beyond <em><small>the</small> Medal</em>', 'Oltre <em><small>la</small> medaglia</em>')}</h1>
        <p>${t('A museum mystery with Niko', 'Un mistero al museo con Niko')}</p>
        <button id="start" class="primary">${icon('play')} ${resume ? t('Continue', 'Continua') : t('Play', 'Gioca')}</button>
        ${resume ? `<button id="choose" class="job-switch">${icon('person')} ${t('Choose a detective', 'Scegli un detective')}</button>` : ''}
      </section>
    </div>`;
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
    write('last', r);
    save();
    open('map');
  }
  function jobs() {
    const perks = [
      t('Magnet lens', 'Lente magnetica'),
      t('Scout flags', 'Bandierine'),
      t('Secret path', 'Percorso segreto'),
    ];
    root.innerHTML = `<div class="choose">
      <div class="rumour"><img src="art/trail-pose-0.webp" alt="Niko">
      <div><small>${t('Niko’s first draft', 'La bozza di Niko')}</small>
      <h2>“${t('Best reaper in the world!', 'La mietitrice migliore del mondo!')}”</h2>
      <p>${t('Reapers cut grain. McCormick’s won a medal. Why did Hussey’s get stuck?', 'Le mietitrici tagliano il grano. Quella di McCormick vinse una medaglia. Perché quella di Hussey si bloccò?')}</p></div></div>
      <h2>${t('Pick your power', 'Scegli il tuo potere')}</h2>
      <div class="roles">${roles
        .map((r, i) => {
          const count = Object.keys(getRun(r).done).length;
          return `<button data-role="${r}" data-voice="${r}">
          <img src="art/role-${r}.webp" alt=""><b>${icon(['search', 'wheat', 'lamp'][i])}${roleNames()[r]}</b>
          <small>${perks[i]}</small>${count ? `<i>★ ${count}/4</i>` : ''}</button>`;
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
    say(['scoop', 'story', 'choose', ...roles]);
  }
  function atlas() {
    const d = run.done;
    const suggested = !d.jury
      ? !d.archive && !d.field
        ? ['archive', 'field']
        : ['jury']
      : !d.wall
        ? ['wall']
        : stations.filter((k) => !d[k]);
    const goal = !d.jury
      ? !d.archive && !d.field
        ? t('Find your first clue', 'Cerca il primo indizio')
        : t('Deliver the missing news', 'Consegna la notizia')
      : !d.wall
        ? t('Fix Niko’s headline', 'Correggi il titolo di Niko')
        : t('Your front page is ready!', 'La prima pagina è pronta!');
    root.innerHTML = `<section class="atlas"><div class="map-goal"><strong>${goal}</strong><button id="map-hint" aria-pressed="false" aria-label="${t('Hint', 'Aiuto')}">${t('Hint', 'Aiuto')}</button><button id="restart" title="${t('Restart this case', 'Ricomincia il caso')}" aria-label="${t('Restart this case', 'Ricomincia il caso')}">${icon('replay')}</button></div>
      <svg viewBox="0 0 1000 600" preserveAspectRatio="none" class="route" aria-hidden="true">
        <path d="M470 530Q470 423 236 366Q165 260 400 251T587 171Q695 225 775 183 M470 530Q580 430 738 389Q790 287 600 262Q550 250 587 171"/>
      </svg>
      ${stations
        .map(
          (
            k,
          ) => `<button class="pin pin-${k} ${unlocked(k) ? (d[k] ? 'complete' : '') : 'locked'}" data-mission="${k}" data-voice="map-${k}">
        <i>${icon(stationArt[k])}${unlocked(k) ? (d[k] ? '<b>' + icon('check') + '</b>' : '') : '<b class="padlock"></b>'}</i><span>${names()[k]}</span></button>`,
        )
        .join('')}
      <img class="map-niko" src="art/trail-pose-1.webp" alt="">
      <button id="map-lens" data-voice="photo-game">${icon('photo')} ${t('Photo hunt', 'Caccia alla foto')}</button>
      <button id="real-palace" class="photo-mount" data-voice="film-real" aria-label="${text('film-real')}">
        <span></span><b>${icon('search')} ${t('Photo', 'Foto')} · 1851</b>
      </button>
      <dialog id="reset"><h2>${t('Restart this case?', 'Ricominciare il caso?')}</h2>
       <p>${t('This clears the stamps and prints for this job only.', 'Cancella timbri e stampe solo per questo ruolo.')}</p>
       <form method="dialog"><button class="secondary">${t('Keep playing', 'Continua')}</button><button class="primary" value="restart">${t('Restart', 'Ricomincia')}</button></form></dialog>
    </section>`;
    $('#restart').onclick = () => $('#reset').showModal();
    const hint = $('#map-hint');
    hint.onclick = () => {
      const on = hint.getAttribute('aria-pressed') !== 'true';
      hint.setAttribute('aria-pressed', String(on));
      const options = suggested.length ? suggested : ['wall'];
      for (const id of options) root.querySelector('[data-mission="' + id + '"]').classList.toggle('hinted', on);
      if (on) say(options.map(id => 'map-' + id));
      else say('begin');
    };
    $('#real-palace').onclick = () => open('album', 'exterior');
    $('#map-lens').onclick = () => open('lens');
    $('#reset').onclose = (e) => {
      if (e.target.returnValue === 'restart') load(role, true);
    };
    root.querySelectorAll('[data-mission]').forEach(
      (btn) =>
        (btn.onclick = () => {
          const k = btn.dataset.mission;
          if (unlocked(k)) sfx('whoosh');
          if (k === 'wall' && d.wall && run.rooms.wall?.sealed) open('front');
          else open(k);
        }),
    );
    say([
      ...(d.wall ? ['saved'] : d.jury ? ['open-wall'] : d.archive || d.field ? ['open-jury'] : ['begin']),
      ...(!d.jury ? ['film-real'] : []),
      'photo-game',
    ]);
  }
  function reward() {
    const key = run.reward,
      dest = run.done.jury ? 'wall' : 'jury',
      detail = run.done[key];
    const summary = {
      archive: t('Two dates. A missing voice.', 'Due date. Una voce che manca.'),
      field:
        detail.variable === 'blade'
          ? t('Lower blade · 1 stop', 'Lama bassa · 1 blocco')
          : t('Dry grain · 2 stops', 'Grano asciutto · 2 blocchi'),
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
        'harvest',
        'art/history/field-1900-1912.jpg',
        t('Photo hunt · 1900–1912', 'Caccia alla foto · 1900–1912'),
        'photo-game',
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
      <p>${text(outcome)}</p><div class="payout">${run.fresh ? '+1 ' : ''}${icon('photo')} ${t('Print token', 'Gettone stampa')}${run.fresh ? '' : ' · ' + t('already earned', 'già ottenuto')}</div>
      <div class="actions"><button class="secondary" id="to-map" data-voice="map">${icon('home')}${t('Map', 'Mappa')}</button>
      <button class="primary" data-voice="map-${dest}" id="forward">${names()[dest]}${icon('arrow')}</button></div></div></section>`;
    $('#proof').onclick = () => (key === 'field' ? open('lens') : open('album', proof[0]));
    $('#forward').onclick = () => open(dest);
    $('#to-map').onclick = () => open('map');
    say([outcome, proof[3], 'map-' + dest, 'map']);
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
      save();
      open('film');
      return;
    }
    if (key === 'jury' && run.rooms.wall?.lead !== data.lead) delete run.rooms.wall;
    save();
    sfx('win');
    open('reward');
    celebrate();
  }
  function render(top = true) {
    const serial = ++rev;
    root.getAnimations?.().forEach((a) => a.cancel());
    cleanups.forEach((fn) => fn());
    cleanups = [];
    say([]);
    T.sound.init({ lang, t, icon, muted });
    T.sound.music(music && view !== 'title' && view !== 'film');
    document.documentElement.lang = lang;
    document.body.dataset.view = view;
    root.className = ['title', 'map'].includes(view) ? 'wide' : 'trail-game';
    root.replaceChildren();
    header();
    const builtin = { title, roles: jobs, map: atlas, reward };
    if (builtin[view]) builtin[view]();
    else {
      run.rooms[view] ??= {};
      const state = run.rooms[view];
      T[view]({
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
        save,
        sfx,
        say,
        go: open,
        back,
        onLeave: (fn) => cleanups.push(fn),
        finish: (data) => {
          if (rev === serial) finish(data);
        },
      });
    }
    if (top) {
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches && root.animate) {
        // Avoid per-frame full viewport clipping on iOS. Use a composited
        // entrance and keep videos and fixed overlays in their own coordinate space.
        const inset = view === 'film' || view === 'map' ? 0 : 13;
        if (view !== 'title') root.animate(
          [{ opacity: 0.14, transform: `translate3d(0,${inset}px,0)` },
           { opacity: 1, transform: 'translate3d(0,0,0)' }],
          { duration: view === 'film' ? 410 : 315, easing: 'cubic-bezier(.2,.6,.25,1)' },
        );
      }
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
  document.addEventListener(
    'click',
    (e) => {
      if (e.target.closest('button')) sfx('tap');
    },
    true,
  );
  render();
})();
