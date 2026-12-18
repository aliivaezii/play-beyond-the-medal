'use strict';
const rooms = [
  ['People', 'H1 H2 H3 H4 H5'],
  ['Machines', 'V5 X5 V7 V8'],
  ['Places', 'P0 I1 S7 S8 V1 V2 V3 V4 M3'],
  ['Documents', 'D1 D2 S5 J1 J2 S3 W1 W2 S9'],
].map(([name, s]) => [name, s.split(' ')]);
const pairings = {
  H1: 'H2',
  H2: 'H1',
  H3: 'S3',
  H4: 'V1',
  H5: 'V1',
  V5: 'X5',
  X5: 'V5',
  V7: 'V8',
  V8: 'V7',
  P0: 'V4',
  V4: 'P0',
  S7: 'P0',
  S8: 'I1',
  I1: 'S8',
  M3: 'V4',
  V1: 'J1',
  V2: 'P0',
  V3: 'W1',
  D1: 'D2',
  D2: 'D1',
  S5: 'D1',
  J1: 'V1',
  J2: 'S3',
  S3: 'J2',
  W1: 'W2',
  W2: 'W1',
  S9: 'X5',
};
const labels = {
  H1: 'Cyrus McCormick',
  H2: 'Obed Hussey',
  H3: 'Philip Pusey',
  H4: 'John Joseph Mechi',
  H5: 'Benjamin P. Johnson',
  V1: 'Tiptree Hall',
  V2: 'Sherfield Building',
  V3: 'Windsor Great Park',
  V4: 'The Hyde Park plaque',
  P0: 'The Crystal Palace',
  I1: 'Inside the exhibition',
  V5: 'McCormick’s reaper',
  X5: 'Hussey’s reaper',
  S3: 'The jury report',
  J2: 'The newspaper account',
  S9: 'Following the reaper',
};
const roles = {
  H1: 'Inventor · Council Medal recipient',
  H2: 'Inventor · Author of a reply',
  H3: 'Chairman · Agricultural jury',
  H4: 'Host · Tiptree Hall',
  H5: 'Juror · Represented by his letter',
  V7: 'US patent 3,895 · 1845',
  V8: 'US patent 7928X · 1833',
  V5: '1845 design · Later reproduction',
  X5: 'Later reproduction · Date uncertain',
  V1: 'Oil painting · 1850–1860',
  V2: 'Modern contact · 2020',
  V3: 'Modern photograph · 1980',
  V4: 'Modern photograph · 2012',
  P0: 'Hyde Park · 1851',
  I1: 'Interior · 1851',
  S9: 'Glass plate negative · 1900–1912',
};
const connections = {
  H1: ['S3', 'V5', 'V7'],
  H2: ['S5', 'D1', 'X5', 'V8'],
  H3: ['S3', 'J2'],
  H4: ['V1', 'J1'],
  H5: ['J1', 'V1', 'H3'],
  V1: ['H4', 'J1', 'H5'],
  V2: ['P0', 'S3'],
  V3: ['W1', 'W2'],
  V4: ['P0', 'S7'],
  V5: ['H1', 'V7', 'X5'],
  X5: ['H2', 'V8', 'V5'],
  J1: ['V1', 'H5'],
  J2: ['S3', 'H3'],
  S3: ['J2', 'H2', 'H1'],
  S9: ['V5', 'X5'],
};
const titleOf = (id) => labels[id] || records[id].title;
const clean = (t) =>
  String(t || '').replace(
    /[<>&"']/g,
    (x) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' })[x],
  );
let viewed = 'H1',
  room = 0,
  comparison = false,
  resumeFilm = false;
const museum = () => document.getElementById('museum');
function openMuseum() {
  const m = museum();
  if (m.open) return;
  resumeFilm = !!$('video') && !$('video').paused;
  if (resumeFilm) $('video').pause();
  hush();
  m.showModal();
  m.onclose = () => {
    if (resumeFilm && $('video') && !lib.open)
      $('video')
        .play()
        .catch(() => {});
    resumeFilm = false;
  };
}
function rail(active) {
  return `<header class="gTop"><div>${b('shelf', ic('fold') + '<span>Collection</span>', 'roomTitle')}</div>
 <div class="rooms">${rooms.map(([s], i) => b('room:' + i, s, 'gTab', 'aria-pressed="' + (i === active) + '"')).join('')}</div>
 <div>${b('wing', ic('award', 16) + ' <span class="wingText">My gallery </span>' + Object.keys(state.portfolio).length + '/4', 'gTab', 'aria-label="My gallery and findings"')}${b('notebook', ic('book') + ' Notebook', 'gTab', 'aria-pressed="' + (active === -1) + '"')}${tool('leave', 'close', 'Close collection')}</div></header>`;
}
function shelf(id) {
  if (id && records[id] && !records[id].img) {
    if (museum().open) {
      showTextRecord(id);
      return;
    }
    record(id);
    return;
  }
  if (!id || !records[id]) id = viewed;
  room = rooms.findIndex(([_, ids]) => ids.includes(id));
  if (room < 0) return;
  viewed = id;
  comparison = false;
  openMuseum();
  renderExhibit();
}
// Normalized image positions. These are editorial viewing aids on unchanged files.
const studyDetails = {
  V5: [
    [
      'Reel',
      0.305,
      0.312,
      2.4,
      'Trace the long bars above the cutter. Compare their outline with McCormick’s 1845 patent sheet.',
    ],
    [
      'Cutting teeth',
      0.33,
      0.704,
      3.8,
      'Look for small points running diagonally along the platform. This view cannot tell us how they performed in wet wheat.',
    ],
    [
      'Platform',
      0.24,
      0.79,
      3,
      'Follow the flat surface beside the cutting edge. Which of its lines can you find on the patent sheet?',
    ],
  ],
  X5: [
    [
      'At the wheel',
      0.212,
      0.488,
      2.9,
      'One figure sits above the large wheel. The image gives no name for this person.',
    ],
    [
      'On horseback',
      0.599,
      0.41,
      3.1,
      'A second figure sits on a horse. Compare the work shown here with the later harvest photograph.',
    ],
  ],
  V7: [
    [
      'Reel and frame',
      0.398,
      0.693,
      3,
      'Compare the bars in this drawing with the later illustration of the same design. Look for changes in viewpoint.',
    ],
    [
      'Date',
      0.533,
      0.156,
      3.7,
      'Read the year beside the inventor’s name. Six years separate this patent and the London exhibition.',
    ],
  ],
  V8: [
    [
      'Cutting edges',
      0.459,
      0.684,
      3.1,
      'Follow the two rows of points in the lower drawing. Which details disappear in the illustration of the machine at work?',
    ],
    [
      'Wheel',
      0.649,
      0.336,
      3.3,
      'Look for the circle in the upper view. A patent documents a design. The field accounts describe a trial.',
    ],
  ],
  D2: [
    ['Edition', 0.413, 0.551, 3.2, 'Read the year directly under the Baltimore address.'],
    [
      'Reprint',
      0.423,
      0.693,
      3.4,
      'The smaller line names a later printer. Which date belongs to this copy?',
    ],
  ],
  J1: [
    [
      'Farm name',
      0.418,
      0.279,
      5,
      'Look for Tiptree Hall in parentheses. This names the farm but gives no boundary for the trial strip.',
    ],
  ],
  H5: [
    [
      'Dateline',
      0.73,
      0.249,
      4.7,
      'Read the place and date above Johnson’s account. The first sentence describes an earlier day.',
    ],
  ],
  J2: [
    [
      'Find “best”',
      0.2228,
      0.6509,
      5.7,
      'Read the words after “Great Medal”. How does this writer explain the award? Compare the jury report beside it.',
    ],
  ],
  S3: [
    [
      'Find “not”',
      0.269,
      0.4998,
      5.4,
      'Read the whole sentence beginning “The object in our second trial”. Which question did the jury rule out?',
    ],
    [
      'Crops',
      0.286,
      0.869,
      4.65,
      'Read the final paragraph on the left. Which reaper does Pusey favour for flattened grain? How does this recommendation differ from the medal rule?',
    ],
  ],
  S9: [
    [
      'Foreground',
      0.246,
      0.555,
      2.8,
      'Follow the outline of the person with their back to the camera. What does a close crop of the machine leave out?',
    ],
    [
      'Beside the horse',
      0.541,
      0.486,
      3.1,
      'Count the people visible when you fit the whole photograph. Check the museum date before using it as evidence.',
    ],
  ],
};
function focusChoices(id) {
  const detail = studyDetails[id];
  if (!detail) return '';
  return `<div class="detailCue"><span>Look closer</span><div>${detail.map(([key], i) => `<button data-inspect="${i}" aria-pressed="false">${key}</button>`).join('')}</div><small role="status"></small></div>`;
}
function mountZoom(host) {
  const img = host.querySelector('img');
  let x = 0,
    y = 0,
    z = 1,
    hold = null;
  const apply = () => {
    const r = host.getBoundingClientRect();
    const mx = (z - 1) * r.width * 0.5,
      my = (z - 1) * r.height * 0.5;
    x = Math.max(-mx, Math.min(mx, x));
    y = Math.max(-my, Math.min(my, y));
    img.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + z + ')';
    host.classList.toggle('zoomed', z > 1);
    host.querySelector('output').textContent = Math.round(z * 100) + '%';
  };
  const clearDetail = () => {
    if (host !== museum().querySelector('.specimen')) return;
    museum()
      .querySelectorAll('[data-inspect]')
      .forEach((btn) => btn.setAttribute('aria-pressed', 'false'));
    const detail = museum().querySelector('.detailCue small');
    if (detail) detail.textContent = '';
  };
  host.goTo = (u, v, level) => {
    const move = () => {
      const fit = Math.min(img.clientWidth / img.naturalWidth, img.clientHeight / img.naturalHeight);
      z = level;
      x = (0.5 - u) * fit * img.naturalWidth * z;
      y = (0.5 - v) * fit * img.naturalHeight * z;
      apply();
    };
    if (img.naturalWidth) move();
    else img.onload = move;
  };
  function change(to) {
    if (to <= 1) clearDetail();
    const prev = z;
    z = Math.max(1, Math.min(6, to));
    x *= z / prev;
    y *= z / prev;
    apply();
  }
  host.onpointerdown = (e) => {
    if (e.target.closest('button,a')) return;
    host.setPointerCapture(e.pointerId);
    hold = [e.clientX - x, e.clientY - y];
    host.classList.add('pan');
  };
  host.onpointermove = (e) => {
    if (hold && z > 1) {
      x = e.clientX - hold[0];
      y = e.clientY - hold[1];
      apply();
    }
  };
  host.onlostpointercapture =
    host.onpointercancel =
    host.onpointerup =
      () => {
        hold = null;
        host.classList.remove('pan');
      };
  host.ondblclick = (e) => {
    if (!e.target.closest('button,a')) change(z === 1 ? 2.2 : 1);
  };
  host.onwheel = (e) => {
    if (e.ctrlKey) return;
    e.preventDefault();
    change(z * (e.deltaY > 0 ? 0.88 : 1.13));
  };
  host.onkeydown = (e) => {
    const delta = { ArrowLeft: [36, 0], ArrowRight: [-36, 0], ArrowUp: [0, 36], ArrowDown: [0, -36] }[e.key];
    if (delta) {
      e.preventDefault();
      x += delta[0];
      y += delta[1];
      apply();
    }
  };
  host
    .querySelectorAll('button[data-zoom]')
    .forEach(
      (btn) => (btn.onclick = () => change(btn.dataset.zoom === '0' ? 1 : z * Number(btn.dataset.zoom))),
    );
}
function exhibitFigure(id, path = null) {
  const d = records[id],
    url = path || 'media/' + d.img;
  return `<figure class="specimen" tabindex="0" aria-label="${clean(titleOf(id))}. Zoom with the buttons and use arrow keys to pan."><img draggable="false" alt="${clean(d.title)}" src="${url}">
 <figcaption>${id} &nbsp; / &nbsp; ${titleOf(id)}</figcaption>
 <div class="magnify"><button data-zoom=".68" aria-label="Zoom out">−</button><button data-zoom="0" aria-label="Fit image"><output>100%</output></button><button data-zoom="1.47" aria-label="Zoom in">+</button><a href="${url}" download title="Save source image" aria-label="Save source image">${ic('download', 16)}</a></div></figure>`;
}
function renderExhibit() {
  const id = viewed,
    d = records[id],
    ids = rooms[room][1],
    other = pairings[id],
    curr = ids.indexOf(id);
  const related = connections[id] || [other];
  museum().innerHTML =
    rail(room) +
    `<div class="gBody ${comparison ? 'two' : ''}">
 <div class="gField"><div class="artBay">${exhibitFigure(id)}${comparison ? exhibitFigure(other) : ''}</div>
 <div class="gRail">${tool('prior', 'back', 'Previous object')}<div class="strip">${ids.map((k) => b('shelf:' + k, '<img alt="" src="small/' + records[k].img + '.webp">', 'thumb', 'aria-label="' + clean(titleOf(k)) + '" aria-pressed="' + (id === k) + '"')).join('')}</div>${tool('following', 'arrow', 'Next object')}</div></div>
 <div class="gText"><div class="over">${id} &nbsp; / &nbsp; ${roles[id] || rooms[room][0]}</div><h2>${titleOf(id)}</h2>
 ${caseIndex >= 0 ? b('resumeStudy', ic('back', 15) + ' Return to question', 'plain') : ''}
 <div class="gActions">${['M3', 'V4'].includes(id) ? b('palaceMap', 'Compare maps', 'gTab') : ''}${b('pin:' + id, ic('fold', 16) + '<span>' + (state.kept.includes(id) ? 'Saved' : 'Save object') + '</span>', 'gTab', 'aria-pressed="' + state.kept.includes(id) + '"')}${b('compare', ic('eye', 17) + (comparison ? 'Single view' : 'Compare'), 'gTab', 'aria-pressed="' + comparison + '"')}</div>
 ${focusChoices(id)}<p>${d.reading}</p>${passages[id] ? '<div class="extract"><span>Printed extract · ' + id + '</span><q>' + passages[id] + '</q></div>' : ''}<p class="limit"><strong>What remains uncertain</strong> ${d.limit}</p>
 ${comparison ? '<div class="paired"><b>' + other + ' · ' + titleOf(other) + '</b><p>' + records[other].reading + '</p><p>' + records[other].limit + '</p>' + b('shelf:' + other, 'Read the other record ' + ic('arrow', 16), 'gTab') + '</div>' : ''}
 <label class="gNote">My observation<textarea maxlength="1800" rows="2" placeholder="What can this object tell you?">${clean(state.notes[id])}</textarea><small>${temporaryVisit ? 'Notes last until you reload or close this tab.' : 'Notes save on this device when storage is available.'}</small></label>
 <details class="gInfo" ${comparison ? '' : 'open'}><summary>Object record and files</summary>
 ${(comparison ? [id, other] : [id])
   .map((k) => {
     const e = records[k];
     return `<h3>${k} &nbsp; · &nbsp; ${e.title}</h3><p>${e.owner}</p><p>${e.locator}</p><small>${e.rights}</small><div class="gLinks">${aLink('media/' + e.img, 'Original view') + aLink('metadata/index.html#' + k, 'Item metadata')}${aLink(e.url, 'Source')}${e.extra.map(([l, u]) => aLink(u, l)).join('')}</div>`;
   })
   .join('')}</details>
 <div class="gLinks">${related.map((k) => b('shelf:' + k, titleOf(k) + ' ' + ic('arrow', 14), 'gTab')).join('')}</div></div></div>`;
  const m = museum();
  m.querySelectorAll('.specimen').forEach(mountZoom);
  m.querySelectorAll('[data-inspect]').forEach(
    (btn) =>
      (btn.onclick = () => {
        const [, u, v, level, note] = studyDetails[id][+btn.dataset.inspect];
        m.querySelector('.specimen').goTo(
          id === 'S3' && m.querySelector('.specimen').clientWidth < 510 ? 0.18 : u,
          v,
          level,
        );
        m.querySelectorAll('[data-inspect]').forEach((el) => el.setAttribute('aria-pressed', el === btn));
        m.querySelector('.detailCue small').textContent = note;
        const cue = m.querySelector('.detailCue'),
          caption = cue.closest('.gText');
        if (cue.getBoundingClientRect().bottom > caption.getBoundingClientRect().bottom) {
          caption.scrollBy({
            top: cue.getBoundingClientRect().top - caption.getBoundingClientRect().top - 6,
            behavior: reduce.matches ? 'instant' : 'smooth',
          });
        }
      }),
  );
  m.querySelector('textarea').oninput = (e) => {
    state.notes[id] = e.target.value;
    save();
  };
  m.scrollTop = 0;
  const railEl = m.querySelector('.strip');
  railEl.scrollLeft = railEl.children[curr].offsetLeft - railEl.offsetLeft - railEl.offsetWidth * 0.44;
  m.querySelector('[data-act=leave]').focus({ preventScroll: true });
}

function collected() {
  return [
    ...new Set([
      ...state.kept,
      ...Object.values(state.portfolio).flatMap((item) => item.refs),
      ...Object.keys(state.notes).filter((k) => state.notes[k]?.trim()),
      ...state.done.flatMap((i) => lessons[i].refs),
      ...(state.analysis?.responses || []).flatMap((r) => r.refs),
      ...(state.printed ? state.finalLabel.refs : []),
    ]),
  ].filter((k) => records[k]);
}
function notebookPage(l, i) {
  const part = state.portfolio[i],
    f = state.finalLabel;
  const entry = (title, text) => '<small>' + title + '</small><p>' + clean(text) + '</p>';
  const content =
    i === 4 && state.printed
      ? entry((f.guided ? 'Selected caption · Museum wording · ' : 'Visitor draft · Pending human review · ') + clean(f.cite), f.text) +
        entry(f.guided ? 'Selected limit' : 'My limit', f.limit) +
        entry(f.guided ? 'Selected reasoning' : 'My reasoning', f.reason)
      : i < 4 && completed(i) && part
        ? entry('Museum note', part.observation) +
          entry(part.authored ? 'My question' : 'Selected response', part.choice) +
          (i === 1
            ? (state.analysis?.responses || [])
                .map((r) => entry('Map choice · ' + clean(r.id), r.answer))
                .join('')
            : '')
        : '';
  return `<div class="finding"><div class="over">${numerals[i]} · ${l.theme}</div>${content ? content + aLink('index.html#lesson-' + (i + 1), i === 4 ? 'Practice · The medal' : 'Review lesson') : '<p>' + l.purpose + '</p>'}</div>`;
}
function notebook() {
  openMuseum();
  const ids = collected();
  museum().innerHTML =
    rail(-1) +
    `<div class="pagesBook"><div><div class="over">My exhibition &nbsp; / &nbsp; ${state.done.length} of 4 findings</div><h2>Field notebook</h2>
 <p>The museum supplies guided wording. The notebook distinguishes your selections from text you write. Check your text for personal details before sharing.</p>
 ${b('export', ic('download') + ' Export notes and sources', 'brass')}
 <div class="gLinks">${aLink('evidence.csv', 'Evidence register') + aLink('metadata/index.html', 'Metadata')}${aLink('learning.html', 'Visitor guide')}${aLink('gis/guide.html', 'QGIS exercise')}</div>
 ${lessons.map(notebookPage).join('')}</div>
 <div><h3>${ids.length} saved ${ids.length === 1 ? 'record' : 'records'}</h3>${ids.map((k) => `<article class="keep">${records[k].img ? '<img src="small/' + records[k].img + '.webp" alt="">' : ''}<div>${b('shelf:' + k, k + ' · ' + titleOf(k) + ' ' + ic('arrow', 15), 'gJump')}<p>${clean(state.notes[k] || records[k].locator)}</p></div></article>`).join('') || '<p>Your first observation can start with one of these objects.</p>'}
 <div class="gLinks">${b('shelf:H1', 'Inventors', 'gTab')}${b('shelf:V5', 'Reapers', 'gTab')}${b('shelf:V1', 'The farm', 'gTab')}${b('shelf:S3', 'The report', 'gTab')}</div></div></div>`;
  museum().scrollTop = 0;
}
function downloadBook() {
  const parts = [
    'BEYOND THE MEDAL',
    labelPreview ? 'Practice label · No game credit' : 'Visitor notebook · Digital Heritage',
    'Starting view (selected) — ' + (state.guess || 'Undecided'),
    'The museum supplies the guided options. Selections and visitor writing are distinguished below.',
  ];
  if (state.analysis) {
    const a = state.analysis;
    parts.push('All places — ' + a.allIds.join(', '), 'Unlocated table — ' + a.unlocatedIds.join(', '));
    parts.push('Records inspected — ' + a.inspected.join(', '));
    if (a.hints) parts.push('QGIS hints opened — ' + (a.hints.join(', ') || 'none'));
    for (const r of a.responses) {
      parts.push(
        'Selected explanation · ' +
          r.id +
          ' (' +
          r.refs.join(', ') +
          ') — ' +
          r.answer +
          ' Attempts — ' +
          r.attempts.length,
      );
    }
    parts.push('Spatial method — ' + a.engine + ' ' + a.version + ' · ' + a.query + ' → ' + a.ids.join(', '));
  }
  state.done.forEach((i) =>
    parts.push(
      chapters[i] + ' · ' + lessons[i].theme,
      'Lesson summary — ' + lessons[i].result,
      'Evidence — ' + (state.portfolio[i]?.refs || lessons[i].refs).join(' / '),
      'Museum note — ' + (state.portfolio[i]?.observation || ''),
      (state.portfolio[i]?.authored ? 'My question — ' : 'Selected response — ') +
        (state.portfolio[i]?.choice || ''),
    ),
  );
  if (state.printed) {
    let x = exhibits[state.focus];
    const f = state.finalLabel;
    if (f)
      parts.push(
        x.title,
        ...(f.guided
          ? [
              'Guided label · Museum wording selected by the visitor',
              'Lead view — ' + f.lead,
              'Editorial choices in order — ' +
                f.attempts
                  .map((a) => [a.source, a.type, 'ABC'[a.option], a.accepted ? 'kept' : 'retried'].join(' '))
                  .join(' / '),
            ]
          : [
            'Independent label · Visitor writing · Unsealed draft pending human review',
            ...(f.detail ? ['Source detail chosen — ' + f.detail, 'Detail choices in order — ' + f.selections.join(' / ')] : []),
            ...(draftWarning(f) ? ['Editorial question — ' + draftWarning(f)] : []),
          ]),
        (f.guided ? 'Selected caption — ' : 'My interpretation — ') + f.text,
        'What remains open — ' + f.limit,
        (f.guided ? 'Selected reasoning — ' : 'My reasoning — ') + f.reason,
        'Selected record — ' + f.cite,
        'Views displayed — ' + f.views.join(' / '),
        'Supporting references — ' + f.refs.join(', '),
        f.guided ? 'Modern stamp — Comparison completed. Museum wording chosen by a visitor.' : 'Visitor draft — A reader must assess the interpretation.',
        ...(labelPreview ? ['Practice only · No progress recorded.'] : []),
        x.refs,
        'Image — ' + x.credit,
      );
  }
  for (let k of collected()) {
    let d = records[k];
    parts.push(
      '——— ' + k + ' / ' + d.title + ' ———',
      d.owner,
      d.locator,
      d.reading,
      d.limit,
      d.rights,
      d.url,
      'My observation — ' + (state.notes[k] || '—'),
    );
  }
  saveNotesFile(parts, 'Beyond-the-Medal-notebook.txt');
}
function saveNotesFile(parts, name) {
  const a = document.createElement('a'),
    url = URL.createObjectURL(new Blob([parts.join('\n\n')], { type: 'text/plain;charset=utf-8' }));
  a.download = name;
  a.href = url;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function collectionCommand(act, k) {
  const m = museum(),
    ids = rooms[room][1];
  switch (act) {
    case 'shelf':
      if (k) shelf(k);
      else if (typeof salon === 'function') salon();
      else shelf();
      break;
    case 'room':
      shelf(rooms[k][1][0]);
      break;
    case 'prior':
    case 'following':
      shelf(ids[(ids.indexOf(viewed) + (act === 'prior' ? -1 : 1) + ids.length) % ids.length]);
      break;
    case 'compare':
      comparison = !comparison;
      renderExhibit();
      break;
    case 'pin': {
      const t = m.querySelector('[data-act^="pin:"]');
      if (!state.kept.includes(k)) state.kept.push(k);
      else state.kept = state.kept.filter((x) => x !== k);
      save();
      t.setAttribute('aria-pressed', state.kept.includes(k));
      t.querySelector('span').textContent = state.kept.includes(k) ? 'Saved' : 'Save object';
      fx('yes');
      break;
    }
    case 'notebook':
      notebook();
      break;
    case 'export':
      downloadBook();
      break;

    case 'leave':
      m.close();
      break;
    default:
      return false;
  }
  return true;
}

const passages = {
  D1: 'Baltimore, Md., Jan. 1, 1852.',
  D2: 'Reprinted by the W. B. CONKEY COMPANY 1897.',
  J1: 'Mr. Mechi’s farm, in Essex, (Tiptree Hall,)',
  H5: 'London, July 29, 1851.',
  J2: 'The Great Medal was awarded to Mr. McCormick’s, as being the best Reaper.',
  S3: 'The object in our second trial was not to decide which was the best implement',
};
