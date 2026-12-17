'use strict';
const $ = (s) => document.querySelector(s),
  $$ = (s) => Array.from(document.querySelectorAll(s));
const icons = {
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  back: 'M20 12H4m6-6-6 6 6 6',
  book: 'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
  map: 'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2z M9 3v15M15 6v15',
  file: 'M6 3h8l5 5v13H6z M14 3v6h5 M9 13h7m-7 4h5',
  check: 'm4 12 5 5L20 6',
  close: 'M5 5l14 14M5 19 19 5',
  download: 'M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 3c-1 .4-1 1.4-1 2M12 17v.2',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6M12 7v.5',
  play: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M10 8l6 4-6 4z',
  zoom: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6M7 10h6m-3-3v6',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3',
  out: 'M6 18 18 6 M7 6h11v11',
  photo: 'M3 4h18v16H3z M3 17l6-6 6 6 3-3 3 3 M16 9a1.4 1.4 0 1 0 0 .1',
  pin: 'M12 22S4.5 14.5 4.5 9a7.5 7.5 0 1 1 15 0C19.5 14.5 12 22 12 22zM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  award: 'M20 9a8 8 0 1 1-16 0 8 8 0 0 1 16 0M7 15l-2 7 7-3 7 3-2-7',
  print: 'M6 9V3h12v6M6 17H2V9h20v8h-4M6 14h12v8H6z',
};
const ic = (k, size = 19) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
const palace = `<svg viewBox="0 0 82 44" width="70" height="41" stroke="currentColor" fill="none" stroke-width="1.5" aria-hidden="true"><path d="M1 41h80M4 39V20h24v-2a13 13 0 0126 0v2h24v19M28 39V18h26v21M31 17a10 10 0 0120 0M4 24h74M4 34h74M41 5v13M34 10l3 8M48 10l-3 8M3 18h25M54 18h25M41 5V1l6 1-6 1"/><path stroke-width="1.15" d="${[4, 10, 16, 22, 29, 35, 41, 47, 54, 60, 66, 72].map((x) => 'M' + x + ' 39V27a3 3 0 016 0v12').join(' ')}"/></svg>`;
Object.assign(icons, {
  menu: 'M3 6h18M3 12h13M3 18h18',
  fullscreen: 'M3 10V4h6m6 0h6v6m0 4v6h-6m-6 0H3v-6',
  sound: 'M3 9h4l5-5v16l-5-5H3z M16 9q3 3 0 6M18 5q7 7 0 14',
  silent: 'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
  pause: 'M8 5v14M16 5v14',
  fold: 'M3 6h7l3 3h8v11H3zM3 10h17',
  again: 'M4 10a8 8 0 1 1 1 7M4 4v6h6',
  eye: 'M2 12Q12 -3 22 12Q12 27 2 12M15 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
  skip: 'M5 5l11 7-11 7zM19 5v14',
});
const stage = $('#stage'),
  hud = $('#hud'),
  host = $('#host'),
  call = $('#call'),
  lib = $('#library'),
  curtain = $('#curtain');
const b = (act, s, cls = '', a = '') =>
  `<button type="button" class="${cls}" data-act="${act}" ${a}>${s}</button>`;
const tool = (act, k, title) => b(act, ic(k, 21), 'tool', `aria-label="${title}" title="${title}"`);
const ref = (...a) => a.map((k) => b('src:' + k, k, 'ref', `title="${records[k].title}"`)).join(' ');
const aLink = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t} ${ic('out', 16)}</a>`;
const chapters = ['Archive', 'Field trials', 'Jury room', 'Photograph', 'Exhibition'],
  numerals = ['I', 'II', 'III', 'IV', 'V'];
const hints = [
  'Find the three dates in Hussey’s statement and the printed edition. Then match each to the event it dates.',
  'Start guided QGIS to compare the four places. Then read Johnson’s letter to find the first trial and decide how to record the second.',
  'Follow one word between two accounts. Look for the word that changes the meaning in the official report.',
  'Open the frame, mark all three people and compare the photograph with the museum record.',
  'Choose a story and a record, select a caption and a limit, then answer a visitor. You can also write your own label.',
];
const refs = [
  ['D1', 'D2', 'S5'],
  ['J1', 'S3', 'J2', 'G1', 'G2', 'G3', 'G4', 'W1', 'W2', 'M3', 'G5', 'G6', 'G7', 'M1', 'M2'],
  ['J2', 'S3'],
  ['S9'],
  ['I1', 'S3', 'S9', 'J1', 'J2', 'G3'],
];
let cur = -1,
  phase = '',
  voiceName = '',
  mouth = 0,
  muted = false,
  scope = null,
  timer,
  toastTimer,
  filmPrev = -1,
  filmEnd = false,
  drag = null,
  menuVideo = false,
  animating = false;
const reduce = matchMedia('(prefers-reduced-motion: reduce)'),
  key = 'medal-curator-2';
const initial = () => ({
  done: [],
  where: 0,
  focus: 0,
  printed: false,
  belief: '',
  guess: '',
  kept: [],
  notes: {},
  pending: null,
  cites: {},
  portfolio: {},
  drafts: {},
  finalLabel: null,
});
// The label rehearsal uses no saved findings and never writes to the main game.
const labelPreview = new URLSearchParams(location.search).get('practice') === 'label';
const temporaryVisit = labelPreview;
let state = initial();
try {
  const r = !temporaryVisit && JSON.parse(localStorage.getItem(key));
  if (r && Array.isArray(r.done)) state = { ...state, ...r };
} catch {}
function save() {
  if (temporaryVisit) return;
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {}
}
const completed = (i) => state.done.includes(i),
  next = () => (labelPreview ? 4 : ([0, 1, 2, 3].find((i) => !completed(i) || !state.portfolio[i]) ?? 4));
let sound,
  voice = new Audio(),
  music = new Audio('media/exploration.mp3');
music.loop = true;
music.volume = 0.13;
function audioReady() {
  try {
    sound ??= new AudioContext();
    sound.resume();
  } catch {}
}
function fx(what) {
  if (muted || !sound) return;
  const t = sound.currentTime;
  const hit = (f, time, amp, n = 0) => {
    let o = sound.createOscillator(),
      v = sound.createGain();
    o.type = n ? 'triangle' : 'sine';
    o.frequency.setValueAtTime(f, t + time);
    if (n) o.frequency.exponentialRampToValueAtTime(f * 0.3, t + time + 0.14);
    v.gain.setValueAtTime(0.0001, t + time);
    v.gain.exponentialRampToValueAtTime(amp, t + time + 0.012);
    v.gain.exponentialRampToValueAtTime(0.0001, t + time + (n ? 0.2 : 0.98));
    o.connect(v).connect(sound.destination);
    o.start(t + time);
    o.stop(t + time + 1);
  };
  if (what === 'yes') {
    [392, 493.88, 587.33, 783.99].forEach((v, j) => hit(v, j * 0.087, 0.052));
    hit(180, 0, 0.115, 1);
  } else if (what === 'turn') {
    hit(165, 0, 0.075, 1);
    hit(330, 0.12, 0.02);
    const n = sound.sampleRate * 0.8,
      buffer = sound.createBuffer(1, n, sound.sampleRate),
      samples = buffer.getChannelData(0);
    for (let i = 0; i < n; i++)
      samples[i] = (Math.random() * 2 - 1) * Math.pow(Math.sin((Math.PI * i) / n), 3) * 0.18;
    const src = sound.createBufferSource(),
      filter = sound.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, t);
    filter.frequency.exponentialRampToValueAtTime(1700, t + 0.34);
    filter.frequency.exponentialRampToValueAtTime(110, t + 0.8);
    src.buffer = buffer;
    src.connect(filter).connect(sound.destination);
    src.start();
  } else hit(what === 'miss' ? 130 : 560, 0, 0.075, 1);
}
function hush() {
  cancelAnimationFrame(mouth);
  voice.pause();
  host.classList.remove('talk');
  window.AdventureCast?.cue('X');
}
function narrate(k) {
  hush();
  voiceName = k;
  const rec = guides[k];
  if (!rec) return;
  host.hidden = false;
  $('#host p').textContent = rec.text.replaceAll('Q G I S', 'QGIS').replaceAll('eighteen fifty-one', '1851');
  if (muted) return;
  voice.src = 'guide/' + k + '.mp3';
  voice.volume = 0.92;
  voice
    .play()
    .then(() => {
      if (k !== voiceName || voice.paused) return;
      host.classList.add('talk');
      let i = 0;
      function step() {
        if (voice.paused || k !== voiceName) {
          hush();
          return;
        }
        while (i + 1 < rec.cues.length && rec.cues[i + 1][0] <= voice.currentTime) i++;
        window.AdventureCast?.cue(reduce.matches ? 'X' : rec.cues[i][1]);
        mouth = requestAnimationFrame(step);
      }
      step();
    })
    .catch(() => {});
}
function setMute() {
  muted = !muted;
  voice.muted = music.muted = muted;
  const v = $('video');
  if (v) v.muted = muted;
  if (!muted && cur >= 0) {
    music.play().catch(() => {});
    if (voiceName) narrate(voiceName);
  }
  if (muted) hush();
  drawAudio();
}
function drawAudio() {
  $$('[data-act="mute"]').forEach((el) => {
    el.innerHTML = ic(muted ? 'silent' : 'sound', 21);
    el.title = muted ? 'Enable sound' : 'Mute sound';
    el.setAttribute('aria-label', el.title);
  });
}
function notify(s) {
  clearTimeout(toastTimer);
  const el = $('#toast');
  el.textContent = s;
  el.classList.toggle('show', !!s);
  if (s) {
    fx('miss');
    toastTimer = setTimeout(() => el.classList.remove('show'), 4300);
  }
}
function menuBar() {
  hud.hidden = false;
  hud.innerHTML = `<div class="topgroup">${tool('menu', 'menu', 'Chapters and settings')}<span class="wordmark">Beyond the Medal</span></div>
 <nav>${chapters.map((t, i) => b('chapter:' + i, `<em>${completed(i) ? '✓' : numerals[i]}</em><span>${t}</span>`, i === cur ? 'current' : '', `aria-label="${t}" ${i === 4 && next() !== 4 ? 'disabled' : ''}`)).join('')}</nav>
 <div class="topgroup">${b('shelf', ic('fold') + '<span>Collection</span>', 'sources', 'aria-label="Explore the collection"')}${b('library', ic('book') + '<span>Sources</span>', 'sources')}${tool('mute', 'sound', 'Mute sound')}${tool('expand', 'fullscreen', 'Toggle fullscreen')}</div>`;
  drawAudio();
}
function cleanup() {
  notify('');
  clearTimeout(timer);
  drag = null;
  hush();
  host.hidden = true;
  voiceName = '';
  call.innerHTML = '';
  hud.hidden = true;
  if ($('video')) $('video').pause();
  if (scope) {
    scope.remove();
    scope = null;
  }
  phase = '';
  caseIndex = -1;
}
function title() {
  cleanup();
  cur = -1;
  music.pause();
  document.body.dataset.scene = 'home';
  stage.innerHTML = `<div class="landing"><div class="landscape"></div><div class="shade"></div>
 <div class="corners">${[0, 1, 2, 3].map(() => '<i></i>').join('')}</div>
 <div class="mast"><div class="insignia">${palace}</div><div class="location">London &nbsp; · &nbsp; 1851</div>
 <h1>Beyond<br><span>the</span> Medal</h1>
 <div class="flourish" aria-hidden="true"><i>✦</i></div><p>The Great Exhibition</p>
 <p class="titleQuestion">Did winning the medal mean this machine was the best?</p>
 ${b('start', `<span>${state.pending != null || state.done.length || state.where ? 'Continue' : 'Start'}</span>${ic('arrow', 24)}`, 'start')}</div>
 <button type="button" class="editions" aria-haspopup="dialog" aria-controls="editions" onclick="document.getElementById('editions').showModal()">Languages &amp; credits</button>
 <small class="imprint">Hyde Park &nbsp; / &nbsp; Read &amp; Co. &nbsp; · &nbsp; 1851</small></div>`;
}
const historyCuts = [
  [0, 'P0'],
  [161, 'I1'],
  [339, 'X5'],
  [478, 'J1'],
  [641, 'S3'],
  [769, 'J2'],
  [881, 'S3'],
  [1018, 'D1'],
  [1115, 'D2'],
  [1208, 'S8'],
  [1325, 'D2'],
  [1427, 'M1'],
  [1553, 'J2'],
  [1601, 'S3'],
  [1653, 'S9'],
];
const editorialCuts = [[0, 'V5'], [168, 'J2'], [309, 'I1'], ...historyCuts.map(([f, id]) => [f + 504, id])];
let screening = false;
function sceneNotes(n) {
  const row = makingOf[n];
  const refs = row.ids
    .map((k) =>
      b('src:' + k, '<b>' + k + '</b><span>' + records[k].title + '</span>' + ic('arrow', 17), 'entry'),
    )
    .join('');
  panel(
    `<div class="over">Film · Scene ${n + 1} of 15</div><h2>${row.title}</h2><p>${row.method}</p>${refs}<div class="stack">${row.links.map(([t, url]) => aLink(url, t)).join('')}${aLink('production.html#methods', 'All scenes and methods')}${b('transcript', ic('play') + ' Jump to another scene', 'plain')}${b('all', ic('book') + ' Source catalogue', 'plain')}</div>`,
  );
}
function activeSource(t) {
  castAt(t);
  if (lessonNow >= 0) {
    const badge = $('#evidenceLink');
    if (!badge) return;
    badge.dataset.act = 'lessonNotes:' + lessonNow;
    badge.innerHTML = ic('book', 16) + ' Sources';
    badge.title = lessons[lessonNow].theme;
    return;
  }
  if (filmEnd) {
    const c = $('#evidenceLink');
    if (!c) return;
    let n = 0;
    for (let i = 1; i < makingOf.length; i++) if (makingOf[i].start <= t * 24) n = i;
    if (c.dataset.act !== 'notes:' + n) {
      c.dataset.act = 'notes:' + n;
      c.title = makingOf[n].title;
      c.setAttribute('aria-label', 'Sources and method · ' + c.title);
      c.innerHTML = ic('file', 16) + ' Sources · ' + (n + 1);
    }
    return;
  }
  const list = editorialCuts;
  let key = list[0][1];
  for (const [frame, id] of list) if (t * 24 >= frame) key = id;
  const badge = $('#evidenceLink');
  if (badge && badge.dataset.act !== 'src:' + key) {
    badge.dataset.act = 'src:' + key;
    badge.title = records[key].title;
    badge.setAttribute('aria-label', 'Open source ' + key + ' · ' + badge.title);
    badge.innerHTML = ic('file', 16) + ' Source ' + key;
  }
}
function movie(end = false, preview = -1, lesson = -1) {
  lessonNow = lesson;
  screening = preview >= 0;
  cleanup();
  music.pause();
  cur = -2;
  filmEnd = end;
  document.body.dataset.scene = 'movie';
  const file =
    (lesson >= 0 ? 'lesson' + (lesson + 1) : end ? 'cinema' : 'prologue') +
    (innerWidth < innerHeight * 0.87 ? '-mobile' : '');
  stage.innerHTML = `<section class="movie"><video src="media/${file}.mp4" playsinline preload="auto" aria-label="English ${lesson >= 0 ? 'learning' : end ? 'closing' : 'opening'} film with open captions"></video>
 <div id="filmPeople"></div><div class="filmTop"><div class="filmLinks">${b('transcript', ic('book') + ' Transcript', 'plain')}${b('', '', 'plain', 'id="evidenceLink"')}</div>${b('skip', (lesson >= 0 ? 'Try the question' : screening ? 'Title screen' : end ? 'Your afterword' : filmPrev >= 0 ? 'Return to game' : 'Your assignment') + ic('skip', 19), 'skip')}</div>
 <div class="filmBottom">${tool('pause', 'pause', 'Pause film')}<time>0:00</time><input type="range" min="0" max="1000" value="0" id="seek" aria-label="Film position"><time class="duration">${lesson >= 0 ? '' : end ? '2:00' : '1:37'}</time>${tool('mute', 'sound', 'Mute sound')}${tool('expand', 'fullscreen', 'Toggle fullscreen')}</div>
 <div id="playback" hidden>${b('pause', ic('play', 25) + ' Play', 'brass')}</div></section>`;
  const v = $('video'),
    slider = $('#seek');
  v.muted = muted;
  drawAudio();
  const time = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  v.onloadedmetadata = () => {
    if (v === $('video')) $('.filmBottom .duration').textContent = time(Math.round(v.duration));
  };
  activeSource(0);
  v.ontimeupdate = () => {
    if (v !== $('video')) return;
    activeSource(v.currentTime);
    if (v.duration) {
      slider.value = (1000 * v.currentTime) / v.duration;
      $('.filmBottom time').textContent = time(v.currentTime);
    }
  };
  slider.oninput = () => {
    if (v.duration) v.currentTime = (+slider.value * v.duration) / 1000;
  };
  v.onplay = v.onpause = () => {
    if (v !== $('video')) return;
    $('#playback').hidden = !v.paused;
    const btn = $('[data-act=pause]');
    btn.innerHTML = ic(v.paused ? 'play' : 'pause');
    btn.setAttribute('aria-label', v.paused ? 'Play film' : 'Pause film');
  };
  v.onended = leaveFilm;
  v.onclick = toggleFilm;
  if (screening) {
    const cue = lesson >= 0 ? 0 : makingOf[preview].start / 24;
    $('#playback').hidden = false;
    const play = $('[data-act=pause]');
    play.innerHTML = ic('play');
    play.setAttribute('aria-label', 'Play film');
    const seekPreview = () => {
      if (v !== $('video')) return;
      const poster = cue + 2.4;
      v.currentTime = poster;
      activeSource(poster);
      v.addEventListener(
        'play',
        () => {
          if (Math.abs(v.currentTime - poster) < 0.1) v.currentTime = cue;
        },
        { once: true },
      );
    };
    if (v.readyState) seekPreview();
    else v.addEventListener('loadedmetadata', seekPreview, { once: true });
    return;
  }
  v.play().catch(() => {
    if (v === $('video')) $('#playback').hidden = false;
  });
}
function toggleFilm() {
  const v = $('video');
  if (!v) return;
  v.paused ? v.play().catch(() => {}) : v.pause();
}
function leaveFilm() {
  if (lessonNow >= 0 && cur === -2) {
    review(lessonNow);
    return;
  }
  if (cur === -2 && !filmEnd && filmPrev === -1 && !screening) {
    orientation();
    return;
  }
  if (screening && cur === -2) {
    screening = false;
    try {
      history.replaceState(null, '', location.href.split('#')[0]);
    } catch {}
    title();
    return;
  }
  if (cur === -2 && filmEnd && state.printed && !screening) {
    epilogue();
    return;
  }
  if (cur === -2 && !animating) enter(filmEnd ? 4 : filmPrev >= 0 ? filmPrev : 0);
}
function enter(i, instant = false) {
  if (i === 4 && next() !== 4) i = next();
  if (animating) return;
  if (state.pending != null && state.pending !== i) state.pending = null;
  animating = true;
  lib.close();
  menuVideo = false;
  hush();
  if ($('video')) $('video').pause();
  const cut = instant || reduce.matches;
  const d = cut ? 0 : 520;
  if (!cut) {
    fx('turn');
    curtain.hidden = false;
    curtain.innerHTML = `<div class="threshold"><span>${numerals[i]}</span><h2>${chapters[i]}</h2></div>`;
    curtain.className = 'close';
  }
  setTimeout(() => {
    cleanup();
    cur = i;
    state.where = i;
    save();
    document.body.dataset.scene = ['archive', 'field', 'jury', 'photo', 'wall'][i];
    if (i === 4) studioMenu();
    else menuBar();
    music.play().catch(() => {});
    stage.focus({ preventScroll: true });
    if (!cut) curtain.className = 'open';
    [archive, field, jury, photo, wall][i]();
    setTimeout(() => {
      curtain.hidden = true;
      animating = false;
    }, d);
  }, d);
}
function earned(i, k, explanation) {
  phase = 'complete';
  state.pending = i;
  save();
  hush();
  fx('yes');
  call.innerHTML = `<div class="success"><span class="over">Evidence examined</span><strong>${explanation}</strong>${b('resumeReview:' + i, 'Watch lesson ' + ic('play'), 'brass')}</div>`;
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (cur === i && phase === 'complete' && !lib.open && !museum().open) startLesson(i);
  }, 780);
}
function panel(html) {
  if (!lib.open) {
    menuVideo = $('video') && !$('video').paused;
    if ($('video')) $('video').pause();
    hush();
    lib.showModal();
  }
  lib.innerHTML = `<div class="rim"><span class="over">Beyond the Medal</span>${tool('close', 'close', 'Close')}</div><div class="inside">${html}</div>`;
  lib.scrollTop = 0;
  $('.rim button').focus({ preventScroll: true });
}
lib.onclose = () => {
  if (menuVideo && $('video'))
    $('video')
      .play()
      .catch(() => {});
  menuVideo = false;
};
function menu() {
  panel(`<h2>Your investigation</h2><p>${hints[cur] || 'Examine the evidence, then make an exhibition.'}</p>
 ${chapters.map((c, i) => b('chapter:' + i, `<i>${numerals[i]}</i><span>${c}</span>${completed(i) ? ic('check') : i === 4 && next() !== 4 ? ic('lock') : ic('arrow')}`, 'entry', i === 4 && next() !== 4 ? 'disabled' : '')).join('')}
 <div class="stack">${b('instructions', ic('help') + ' Instructions and learning goals', 'plain')}${b('shelf', ic('fold') + ' Explore collection', 'plain')}${b('wing', ic('award') + ' My gallery', 'plain') + b('notebook', ic('book') + ' My notebook', 'plain') + b('gisLab', ic('map') + ' QGIS lab', 'plain') + b('palaceMap', 'London · 1851 and now', 'plain')}${aLink('learning.html', 'Visitor guide')}${b('intro', ic('play') + ' Replay opening film', 'plain')}${b('library', ic('book') + ' Source catalogue', 'plain')}${aLink('gis/guide.html', 'QGIS field guide')}${aLink('production.html', 'Credits and methods')}${b('home', ic('back') + ' Title screen', 'plain')}${b('reset', 'Restart investigation', 'plain')}</div>`);
}
function library(all = false) {
  const ids =
    all || cur < 0
      ? Object.keys(records)
      : [
          ...refs[cur],
          ...[
            ['H2', 'V8', 'V7'],
            ['V1', 'V2', 'V3', 'V4', 'H4', 'H5'],
            ['H1', 'H2', 'H3', 'V5', 'X5'],
            ['X5', 'V5'],
            ['A1', 'L1', 'L2', 'L3'],
          ][cur],
        ];
  panel(
    `<h2>${all || cur < 0 ? 'Source catalogue' : chapters[cur] + ' sources'}</h2><p>Select a record to see the original, its credit and what we can establish from it.</p>${ids.map((k) => b('src:' + k, `<b>${k}</b><span>${records[k].title}</span>${ic('arrow', 17)}`, 'entry')).join('')}<div class="stack">${!all && cur >= 0 ? b('all', 'All ' + Object.keys(records).length + ' records ' + ic('arrow'), 'plain') : ''}${aLink('metadata/index.html', 'Source metadata') + aLink('metadata/production.html', 'How each digital file was made') + aLink('evidence.csv', 'Download evidence register · CSV')}${aLink('production.html', 'Credits and methods')}${aLink('gis/guide.html', 'QGIS field guide')}</div>`,
  );
}
function record(id) {
  const r = records[id];
  if (!r) return;
  panel(`${b('library', ic('back', 15) + ' Sources', 'plain')}<h2>${r.title}</h2><p>${r.owner}</p>
 ${r.img ? b('shelf:' + id, ic('zoom') + ' Inspect, compare and take notes', 'inkbtn') : ''}
 ${r.img ? `<a class="sheet" href="media/${r.img}" target="_blank" rel="noopener"><img src="media/${r.img}" alt="${r.title}"><span>${ic('zoom')} Open full image</span></a>` : ''}
 <h3>${id} &nbsp; / &nbsp; Where to look</h3><p>${r.locator}</p><p>${r.reading}</p><blockquote>${r.limit}</blockquote><small>${r.rights}</small>
 <div class="stack">${aLink('metadata/index.html#' + id, 'Metadata, processing and rights') + aLink(r.url, 'Source record')}${r.extra.map(([l, u]) => aLink(u, l)).join('')}</div>`);
}
function jump(t) {
  const v = $('video');
  if (!v) return;
  v.currentTime = t;
  activeSource(t);
  menuVideo = false;
  lib.close();
  v.play().catch(() => {});
}
function transcript() {
  const lines = lessonNow >= 0 ? lessonCues[lessonNow + 1] : filmEnd ? makingOf : screenplay;
  const timecode = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  panel(
    `<h2>Film transcript</h2><p>English · Mira, a fictional guide with a synthetic voice</p><p>Choose a line to play from that moment.</p>${lines.map(({ start, text }) => b('jump:' + start / 24, '<b>' + timecode(start / 24) + '</b><span>' + text + '</span>' + ic('play', 17), 'entry timed')).join('')}<div class="stack">${b('all', ic('book') + ' Sources and credits', 'plain')}</div>`,
  );
}
async function expand() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (document.webkitFullscreenElement) document.webkitExitFullscreen();
    else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
    else if (document.documentElement.webkitRequestFullscreen)
      document.documentElement.webkitRequestFullscreen();
    else notify('This browser uses the full available window.');
  } catch {
    notify('Fullscreen is unavailable in this browser window.');
  }
}

function specks() {
  const c = $('#dust'),
    g = c.getContext('2d'),
    dots = Array.from({ length: 64 }, () => [
      Math.random(),
      Math.random(),
      0.5 + Math.random() * 1.1,
      Math.random() * 6.2,
    ]);
  let last = 0;
  function loop(t) {
    requestAnimationFrame(loop);
    if (document.hidden || t - last < 40) return;
    last = t;
    if (c.width !== innerWidth || c.height !== innerHeight) {
      c.width = innerWidth;
      c.height = innerHeight;
    }
    g.clearRect(0, 0, c.width, c.height);
    if (cur === -2 || cur === 1 || cur === 3) return;
    for (let [x, y, r, p] of dots) {
      let z = reduce.matches ? 0 : t / 1000;
      let a = 0.27 + 0.25 * Math.sin(z * 0.6 + p);
      g.fillStyle = 'rgba(255,215,132,' + a + ')';
      g.beginPath();
      g.arc(
        x * c.width + Math.sin(z * 0.17 + p) * 40,
        ((y + 1 - ((z * 0.015 * r) % 1)) % 1) * c.height,
        r,
        0,
        2 * Math.PI,
      );
      g.fill();
    }
  }
  loop(0);
}
document.addEventListener('click', (e) => {
  const hit = e.target.closest('[data-act]');
  if (!hit) {
    if (e.target.closest('.hunt') && phase === 'hunt') notify('Look for a year printed in numerals.');
    if (e.target.closest('.passage') && phase !== 'cut' && phase !== 'rule' && phase !== 'complete')
      notify(
        phase === 'press' ? 'Look after “as being the”.' : 'Read the first word on the line with “best”.',
      );
    return;
  }
  const [act, k] = hit.dataset.act.split(':');
  audioReady();
  notify('');
  fx('tap');
  if (studioAction(act, k)) return;
  if (typeof spatialAction === 'function' && spatialAction(act, k)) return;
  if (act === 'readEvidence') return readEvidence(+k);
  if (act === 'amend') return amendLabel();
  if (act === 'switchSource') return citationTest();
  if (curatorAction(act, k)) return;
  if (extraAction(act, k)) return;
  switch (act) {
    case 'start':
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        const el = document.documentElement;
        try {
          (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el)?.catch(() => {});
        } catch {}
      }
      window.AdventureCast?.select('mira');
      if (state.pending != null) startLesson(state.pending);
      else if (state.done.length || state.where) enter(state.where);
      else {
        filmPrev = -1;
        movie();
      }
      break;
    case 'menu':
      menu();
      break;
    case 'library':
      library();
      break;
    case 'all':
      library(true);
      break;
    case 'notes':
      sceneNotes(+k);
      break;
    case 'src':
      record(k);
      break;
    case 'close':
      lib.close();
      break;
    case 'mute':
      setMute();
      break;
    case 'expand':
      expand();
      break;
    case 'intro':
      lib.close();
      filmPrev = cur;
      movie();
      break;
    case 'transcript':
      transcript();
      break;
    case 'pause':
      toggleFilm();
      break;
    case 'skip':
      leaveFilm();
      break;
    case 'jump':
      jump(Number(k));
      break;
    case 'speak':
      if (muted) setMute();
      else if (voiceName) narrate(voiceName);
      break;
    case 'chapter':
      enter(+k);
      break;
    case 'reset':
      panel(
        `<h2>Begin again?</h2><p>${temporaryVisit ? 'Clear the work in this temporary visit.' : 'Clear the findings, chosen label, saved objects and notes on this device.'} Export your notebook before restarting if you want to keep it.</p><div class="stack">${b('clear', 'Restart', 'inkbtn')}${b('close', 'Keep playing', 'plain')}</div>`,
      );
      break;
    case 'clear':
      state = initial();
      save();
      lib.close();
      title();
      break;
    case 'home':
      lib.close();
      title();
      break;
    default:
      playAction(act, k);
  }
});
document.addEventListener('keydown', (e) => {
  if (lib.open || museum().open || e.target.matches('button,input,a,textarea,select,[contenteditable]'))
    return;
  if (cur === -2 && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    const v = $('video');
    if (v && v.duration) {
      e.preventDefault();
      v.currentTime = Math.max(0, Math.min(v.duration, v.currentTime + (e.key === 'ArrowRight' ? 5 : -5)));
    }
  }
  if (e.key === ' ' && cur === -2) {
    e.preventDefault();
    toggleFilm();
  }
  if (e.key.toLowerCase() === 'm' && cur !== -1) setMute();
  if (e.key.toLowerCase() === 'f' && cur !== -1) expand();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    music.pause();
    hush();
    $('video')?.pause();
  } else if (cur >= 0 && !muted) music.play().catch(() => {});
});
function boot() {
  title();
  if (lib.open) lib.close();
  if (museum().open) museum().close();
  let id = location.hash.slice(1);
  if (labelPreview || (id === 'finale' && next() === 4)) enter(4, true);
  else if (id === 'visit') orientation();
  else if (id === 'gallery') collectionCommand('shelf');
  else if (id === 'notebook') notebook();
  else if (id === 'exhibition') myRoom();
  else if (id === 'palace-map') palaceMap();
  else if (id === 'qgis') openLab();
  else if (id.startsWith('object-')) shelf(id.slice(7));
  else if (/^lesson-[1-5]$/.test(id)) startLesson(Number(id.slice(-1)) - 1, true);
  else if (/^methods(-[0-9]+)?$/.test(id))
    movie(true, Math.min(makingOf.length - 1, Number(id.split('-')[1] || 0)));
  else if (id === 'sources') library(true);
  else if (id.startsWith('source-')) record(id.slice(7));
  else if (['map', 's1', 'archive-map'].includes(id)) {
    window.AdventureCast?.select('mira');
    enter(1, true);
  }
}
specks();
boot();
window.addEventListener('hashchange', boot);
