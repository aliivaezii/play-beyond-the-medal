'use strict';
// A single local QGIS project. Never send visitor data or free-form queries to a server.
const labQueries = {
  all: ['All places', 'TRUE'],
  1851: ['1851 events', `"period" = '1851'`],
  today: ['Today', `"period" = 'today'`],
  first_trial: ['First trial', `"role" = 'first_trial'`],
};
const mapViews = { region: 'Region', london: 'London', essex: 'Essex', windsor: 'Windsor' };
let labNative, labFallback, currentLab;
function localRows(key) {
  const data = sites.features.filter(
    (x) => key === 'all' || x.properties.period === key || x.properties.role === key,
  );
  return {
    engine: 'Browser preview',
    expression: labQueries[key][1],
    ids: data.map((x) => x.id),
    rows: data.map((f) => ({ ...f.properties, geometry: f.geometry })),
    count: data.length,
    total: 4,
    crs: 'EPSG:4326',
    unlocated: [
      {
        id: 'U1',
        record: 'Second jury trial',
        period: '1851',
        reason:
          'The report names no second site on p. 232. The correspondent names a farm but gives no field position.',
        evidence: 'S3 · J2',
      },
      {
        id: 'U2',
        record: 'Following the reaper',
        period: '1900–1912',
        reason:
          'No camera location in the supplied description. The museum’s address cannot stand in for the camera position.',
        evidence: 'S9 · YORYM S79',
      },
    ],
  };
}
function projection(view, [lng, lat]) {
  const [l, t, r, d] = atlas[view].bounds;
  return [
    ((lng + 180) / 360 - l) / (r - l),
    ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2 - t) / (d - t),
  ];
}
// Guided mode shares the explorer's queries and map renderer. Advance only after
// loading both result sets, opening the two records and checking the explanations.
let labTrail;
const fieldSteps = ['filter', 'compare', 'archive', 'next', 'records', 'trial', 'review'];
function beginLabTrail() {
  const prior = state.fieldProgress;
  const step = fieldSteps.includes(prior?.step) ? prior.step : 'filter';
  labTrail = {
    step,
    started: !!prior,
    attempts: prior?.attempts || { P4: [], U1: [] },
    hints: prior?.hints || [],
    results: {},
    responses: [],
    inspected: [],
  };
  // Rebuild the notebook from choices, never from a saved copy of the map.
  for (const id of ['P4', 'U1']) {
    const attempts = labTrail.attempts[id];
    const choice = labReasons[id].choices.find(([code]) => attempts.at(-1) === code);
    if (!choice || choice[2]) break;
    labTrail.inspected.push(id);
    recordExplanation(labTrail, id, choice);
  }
}
function checkpointLab(t) {
  t.started = true;
  state.fieldProgress = { step: t.step, attempts: t.attempts, hints: t.hints };
  save();
}
function recordExplanation(t, id, choice) {
  t.responses.push({ id, answer: choice[1], attempts: [...t.attempts[id]], refs: [...labReasons[id].refs] });
}
const labReasons = {
  P4: {
    question: 'Why did the archive contact disappear?',
    refs: ['G5', 'G7'],
    locators: ['Contact address', 'Building'],
    hint: 'Compare the date on this record with the year you asked QGIS to keep.',
    choices: [
      [
        'extent',
        'The contact address lies outside the map.',
        'The green square marks the contact address in London. What year did the filter keep?',
      ],
      ['period', 'The address belongs to today. The filter keeps only 1851.'],
      [
        'absent',
        'The Commission gives no contact address.',
        'The Commission lists the Sherfield Building as its contact address. Check the period beside the name.',
      ],
    ],
  },
  U1: {
    question: 'Why can’t we place the second trial?',
    refs: ['J2', 'S3'],
    locators: ['Press, p. 16', 'Jury, p. 232'],
    hint: 'Knowing the name of a farm and knowing where to put a pin are different. Do the accounts give us both?',
    choices: [
      [
        'printing',
        'The accounts were printed in 1852.',
        '1852 dates the publication. The trial itself took place in 1851. Look for a location in the accounts.',
      ],
      [
        'shared',
        'Both trials took place at Tiptree Hall.',
        'Tiptree Hall was Mechi’s farm. The writer names a different host for the second trial.',
      ],
      ['geometry', 'The accounts name a farm but give no location we can verify.'],
    ],
  },
};
function labCitations(id) {
  const item = labReasons[id];
  return item.refs
    .map(
      (k, i) =>
        `<a href="metadata/index.html#${k}" target="_blank" rel="noopener" title="${clean(records[k].title)}">${k} · ${item.locators[i]} ${ic('out', 12)}</a>`,
    )
    .join(' ');
}
const guideAction = (cmd, text) => b(cmd, text + ic('arrow', 18), 'brass labNext');
function guideHint(text) {
  return `<details class="guideHint"><summary>${ic('help', 16)} Show a hint</summary><p>${clean(text)}</p></details>`;
}
function guideProgress(active) {
  return `<ol class="guideProgress" aria-label="QGIS steps">${['Filter', 'Compare', 'Unlocated']
    .map(
      (name, i) =>
        `<li ${active === i ? 'aria-current="step"' : ''} class="${i < active ? 'passed' : ''}"><span>${i < active ? ic('check', 14) : i + 1}</span> ${name}</li>`,
    )
    .join('')}</ol>`;
}
function labQuestion(l) {
  const t = l.trail;
  if (!t.results.all || !t.results['1851']) return;
  if (
    t.step === 'archive' &&
    !t.responses.length &&
    t.results.all.rows.some((row) => row.id === 'P4' && row.period === 'today' && row.geometry) &&
    !t.results['1851'].ids.includes('P4')
  )
    return 'P4';
  if (
    t.step === 'trial' &&
    t.responses.length === 1 &&
    !t.results.all.ids.includes('U1') &&
    l.data.unlocated.some((row) => row.id === 'U1' && row.period === '1851' && !row.geometry)
  )
    return 'U1';
}
function guidedPrompt(l, id) {
  const t = l.trail,
    item = labReasons[id],
    isArchive = id === 'P4';
  const row = (isArchive ? l.data.rows : l.data.unlocated).find((r) => r.id === id);
  if (!t.inspected.includes(id)) t.inspected.push(id);
  const title = clean(placeTitle(row));
  const clue = isArchive
    ? 'The green square marks the Commission’s contact address at the Sherfield Building, London. It tells us where to enquire about the archive.'
    : 'The newspaper names Pusey’s farm. The jury report gives a landmark only for the first trial.';
  return `<article class="guideEvidence">
    <strong>${title} <em>${clean(row.period)}</em></strong>
    <p>${clue}</p>
    <div>${labCitations(id)}</div>
  </article>
  <div class="guideAnswers">${item.choices
    .map(([key, text], i) =>
      b('labAnswer:' + key, `<span>${'ABC'[i]}</span>${clean(text)}${ic('arrow', 16)}`, 'labReason'),
    )
    .join('')}</div>
  <div id="labReply" role="status"></div>${guideHint(item.hint)}`;
}
function comparePlaces(t) {
  const all = t.results.all,
    historic = t.results['1851'];
  const has = (value) => (value ? '<b>Yes</b>' : '<b class="absent">No</b>');
  return `<div class="guideRows" id="labRows">
    <div class="comparePlace"><span>Place</span><span>All (${all.count})</span><span>1851 (${historic.count})</span></div>
    ${all.rows
      .map((r) =>
        b(
          'labRow:' + r.id,
          `<span>${clean(placeTitle(r))}</span>${has(true)}${has(historic.ids.includes(r.id))}${ic('arrow', 15)}`,
          'comparePlace',
          'aria-label="' +
            clean(placeTitle(r)) +
            ', all places yes, 1851 ' +
            (historic.ids.includes(r.id) ? 'yes' : 'no') +
            '"',
        ),
      )
      .join('')}
  </div><div id="labReply" role="status"></div>
  ${guideHint('Read across each row. Which one changes from Yes to No? It is the only present-day address.')}`;
}
function guideLab(l) {
  const d = l.data,
    t = l.trail,
    step = t.step;
  let index, title, prompt, body, mapNote;
  switch (step) {
    case 'filter':
      index = 0;
      title = 'Filter by year';
      prompt = 'A filter keeps only matching records. Choose 1851 to see which places remain.';
      mapNote = 'Two places share the London marker at this scale.';
      body = `<div class="guideList"><div><b>All places</b><b>Period</b></div>
        ${d.rows.map((r) => `<div><span>${clean(placeTitle(r))}</span><strong>${clean(r.period)}</strong></div>`).join('')}
        </div>${guideAction('labRun:1851', 'Show 1851 events')}
        ${guideHint('Select “Show 1851 events”. QGIS will check the Period column for you.')}`;
      break;
    case 'compare':
      index = 1;
      title = 'Which place disappeared?';
      prompt = 'Read across each row. Select the place that appears in All but is missing from 1851.';
      mapNote = 'The map now shows only places dated 1851.';
      body = comparePlaces(t);
      break;
    case 'archive':
    case 'trial': {
      const id = labQuestion(l);
      if (!id) return guideError();
      index = id === 'P4' ? 1 : 2;
      title = labReasons[id].question;
      prompt = 'Read the record and choose one answer below (A–C).';
      mapNote =
        id === 'P4'
          ? 'London · Both places shown again for comparison.'
          : 'Tiptree Hall marks the first trial. Where was the second?';
      body = guidedPrompt(l, id);
      break;
    }
    case 'next':
      index = 2;
      title = 'Now find the second trial';
      prompt =
        'There is no pin for the second trial. Look in Unlocated, the table for records we can’t yet place on a map.';
      body = `<p class="guideCorrect">${ic('check', 19)}<span><b>Archive contact explained.</b> The filter excludes the Commission’s present-day address.</span></p>
      ${guideAction('labTab:missing', 'Open Unlocated')}`;
      mapNote = 'These are all four mapped places. The second trial has no pin.';
      break;
    case 'records':
      index = 2;
      title = 'Which record belongs to 1851?';
      prompt = 'Read the dates in the Unlocated table. Select the record from the exhibition year.';
      mapNote = 'Unlocated records stay in a table until we can place them.';
      body = `<div class="guideList" id="labRows"><div><b>Unlocated</b><b>Period</b></div>
        ${d.unlocated.map((r) => b('labRow:' + r.id, `<span>${clean(r.record)}</span><strong>${clean(r.period)} ${ic('arrow', 15)}</strong>`)).join('')}
        </div><div id="labReply" role="status"></div>${guideHint('Choose the second jury trial. The harvest photograph was made decades later.')}`;
      break;
    case 'review':
      index = 3;
      title = 'Two missing places, two reasons';
      prompt = 'You’ve checked both records. Next, use a juror’s letter to locate the first trial.';
      mapNote = '1851 events · Three places have a verified landmark.';
      body = `<div class="guideSummary">
        <div><strong>${ic('check', 18)} Archive contact · date filter</strong><p>${clean(t.responses[0].answer)}</p></div>
        <div><strong>${ic('check', 18)} Second trial · unknown location</strong><p>${clean(t.responses[1].answer)}</p></div>
        </div>${guideAction('labContinue', 'Read Johnson’s letter')}`;
      break;
  }
  $('#labMapNote').textContent = mapNote;
  $('.labFeedback').textContent =
    (l.view === 'london' ? 'London' : l.key === 'all' ? 'All places' : '1851 events') +
    ' · ' +
    (l.view === 'london' ? '2 places' : d.count + ' of ' + d.total + ' places');
  $('.labWork').innerHTML = `${guideProgress(index)}
    <div class="guidePage" data-step="${step}"><h2 id="labStep" tabindex="-1">${title}</h2><p id="labInstruction">${prompt}</p>${body}</div>`;
  const hint = $('.guideHint');
  if (hint)
    hint.ontoggle = () => {
      if (!hint.open || currentLab !== l || !museum().open) return;
      if (!t.hints.includes(step)) {
        t.hints.push(step);
        checkpointLab(t);
      }
      hint.scrollIntoView({ block: 'nearest' });
    };
  $('.labWork').scrollTop = 0;
  $('.guidedScene').scrollTop = 0;
  $('#labStep').focus({ preventScroll: true });
  // On a very short phone the map can slide up so all three choices fit.
  const answers = $('.guideAnswers');
  if (answers && $('.guidedScene').scrollHeight > $('.guidedScene').clientHeight)
    answers.scrollIntoView({ block: 'nearest' });
  checkpointLab(t);
}
function guideError() {
  $('.labWork').innerHTML =
    '<p>The two map results could not be compared. Run the check again.</p>' +
    guideAction('labRestart', 'Restart map check');
}
function labFeedback(msg, cmd) {
  const area = $('#labReply');
  area.textContent = msg;
  $$('.labWork .tryAgain').forEach((el) => el.classList.remove('tryAgain'));
  const selected = $('.labWork [data-act="' + cmd + '"]');
  if (selected) {
    selected.classList.add('tryAgain');
    // Keep the correction next to the choice, even on a short touch screen.
    if (!selected.matches('button:last-of-type')) selected.after(area);
    else selected.before(area);
  }
  // An answer may belong to the independently scrolling work area or to
  // the unified map and question view used on the shortest screens.
  const panel = getComputedStyle($('.labWork')).overflowY === 'visible' ? $('.guidedScene') : $('.labWork');
  const box = panel.getBoundingClientRect();
  const reply = area.getBoundingClientRect();
  if (reply.bottom > box.bottom - 8) panel.scrollTop += reply.bottom - box.bottom + 10;
  else if (reply.top < box.top + 8) panel.scrollTop -= box.top - reply.top + 10;
  fx('miss');
}
function guidedStep(l, step) {
  const t = l.trail;
  t.step = step;
  const key = ['compare', 'review'].includes(step) ? '1851' : 'all';
  const view = step === 'archive' ? 'london' : 'region';
  if (l.data && l.key === key && l.view === view) {
    guideLab(l);
    return;
  }
  l.key = key;
  l.view = view;
  runLab(l);
}
function guidedCommand(l, cmd, k) {
  const t = l.trail;
  if (cmd === 'labRestart') {
    delete state.fieldProgress;
    beginLabTrail();
    openLab();
    return;
  }
  if (!l.data) return;
  if (cmd === 'labRun' && k === '1851' && t.step === 'filter') return guidedStep(l, 'compare');
  if (cmd === 'labTab' && k === 'missing' && t.step === 'next') return guidedStep(l, 'records');
  if (cmd === 'labContinue' && t.step === 'review') return finishLab(l);
  if (cmd === 'labRow') {
    if (t.step === 'compare') {
      const r = t.results.all.rows.find((row) => row.id === k);
      if (!r) return;
      if (t.results['1851'].ids.includes(k))
        return labFeedback(
          placeTitle(r) + ' is still in the 1851 results. Look for a “No” in the last column.',
          'labRow:' + k,
        );
      guidedStep(l, 'archive');
    } else if (t.step === 'records') {
      if (k !== 'U1')
        return labFeedback(
          'That photograph dates to 1900–1912. Which row has 1851 in the Period column?',
          'labRow:' + k,
        );
      guidedStep(l, 'trial');
    }
    return;
  }
  if (cmd !== 'labAnswer') return;
  const id = labQuestion(l);
  if (!id) return;
  const choice = labReasons[id].choices.find(([key]) => key === k);
  if (!choice) return;
  t.attempts[id].push(k);
  if (choice[2]) {
    checkpointLab(t);
    return labFeedback(choice[2], 'labAnswer:' + k);
  }
  recordExplanation(t, id, choice);
  fx('yes');
  guidedStep(l, id === 'P4' ? 'next' : 'review');
}

function finishLab(l) {
  const t = l.trail;
  if (t.responses.length !== 2 || cur !== 1 || phase !== 'layer') return;
  const result = t.results['1851'];
  state.analysis = {
    engine: result.engine,
    version: result.version || '',
    query: result.expression,
    ids: result.ids,
    allIds: t.results.all.ids,
    unlocatedIds: l.data.unlocated.map((r) => r.id),
    inspected: t.inspected,
    responses: t.responses,
    hints: t.hints,
  };
  delete state.fieldProgress;
  state.trialStep = 'locate';
  save();
  museum().close();
  if (lib.open) lib.close();
  layer('1851');
  spatialLetter();
  fx('yes');
}

function openLab(key = cur === 1 && phase === 'layer' ? 'all' : '1851') {
  const fromGame = cur === 1 && phase === 'layer',
    m = museum();
  if ((fromGame || cur === 1) && lib.open) lib.close();
  openMuseum();
  m.setAttribute('aria-label', fromGame ? 'Guided QGIS exercise' : 'QGIS free exploration');
  m.addEventListener(
    'close',
    () => {
      m.setAttribute('aria-label', 'Explore the collection');
      if (fromGame && cur === 1 && phase === 'layer') dispatch();
    },
    { once: true },
  );
  currentLab = {
    key,
    view: key === 'today' ? 'london' : key === 'first_trial' ? 'essex' : 'region',
    fromGame,
    trail: fromGame ? labTrail : null,
    request: 0,
    tab: 'points',
    selected: '',
  };
  m.innerHTML = `<header class="gTop fieldTop labHeader"><div>${ic('map')} <span>QGIS ${fromGame ? '· Field trials' : 'lab'}</span><small>${fromGame ? 'Guided investigation' : 'Free exploration'}</small></div>
 <div><span class="labEngine" role="status">Starting…</span>${tool('leave', 'close', 'Close QGIS lab')}</div></header>
 <section class="labScene ${fromGame ? 'guidedScene' : ''}"><div class="labDisplay">
 <div class="labViews">${
   fromGame
     ? '<div class="labFeedback" role="status">Loading the map…</div>'
     : Object.entries(mapViews)
         .map(([v, name]) => b('labView:' + v, name, 'gTab'))
         .join('')
 }</div>
 <div class="labCanvas"><div class="labSurface"><canvas width="1000" height="640" aria-label="Map of features returned by the expression. All matches appear in the attribute table."></canvas><div class="labTargets"></div></div>
 <div class="labLoading" role="status">Loading the map…</div></div>
 <div class="labCredit"><span id="labMapNote" ${fromGame ? '' : 'hidden'}></span>${fromGame ? 'Modern map' : 'Modern geography · EPSG:3857'} &nbsp; / &nbsp; <a href="${ofm}" target="_blank" rel="noopener">OpenFreeMap</a> © OpenMapTiles · <a href="${osm}" target="_blank" rel="noopener">© OpenStreetMap contributors</a></div>
 </div>
 ${
   fromGame
     ? '<div class="labWork labGuided"><p role="status">Reading the map records…</p></div>'
     : `<div class="labWork">
 <div id="labStep" class="over">Select by expression &nbsp; / &nbsp; Places</div>
 <h2>Explore the map</h2>
 <p id="labInstruction" role="status" tabindex="-1">Each filter runs when you select it. Choose a place below to zoom in.</p>
 ${cur === 1 ? b('leave', 'Return to Field Trials ' + ic('arrow', 15), 'plain labToGuide') : b('labStart', 'Start Field Trials ' + ic('arrow', 15), 'plain labToGuide')}
 <div class="queryTab">${['all', '1851', 'today', 'first_trial'].map((v) => b('labRun:' + v, labQueries[v][0], 'gTab')).join('')}</div>
 <div class="labExpr"><code></code>${b('labAgain', ic('play', 16) + ' Run', 'gTab')}</div>
 <div class="labFeedback" role="status"></div>

 <div class="labTables">${b('labTab:points', 'Places', 'gTab') + b('labTab:missing', 'Unlocated · 2', 'gTab')}</div>

 <div id="labRows"></div><div id="labDetails"></div><div id="labFooter"></div>
 <details class="labHelp"><summary>How the map works</summary><p id="labExplanation"></p><p>The count covers the full layer. A local view shows a smaller area. In the Region view, two London markers can overlap. Unlocated records cannot appear as points.</p><div class="gLinks">${aLink('qgis/README.txt', 'Engine and licence') + aLink('gis/guide.html', 'Spatial methods')}</div></details>
 </div>`
 }</section>`;
  m.querySelector('.labWork').scrollTop = 0;
  if (fromGame) guidedStep(currentLab, labTrail.step);
  else runLab(currentLab);
}
function labActive(l, sequence) {
  return l === currentLab && l.request === sequence && museum().open && !!$('.labScene');
}
async function runLab(l) {
  const seq = ++l.request;
  const view = l.view,
    key = l.key;
  const update = (sel, prefix, k) =>
    $$(sel).forEach((btn) => btn.setAttribute('aria-pressed', btn.dataset.act === prefix + ':' + k));
  update('.queryTab button', 'labRun', key);
  update('.labViews button', 'labView', view);
  if (!l.fromGame) $('.labExpr code').textContent = labQueries[key][1];
  else {
    $('#labMapNote').textContent = '';
    $('.guideExpression')?.remove();
  }
  $('.labLoading').hidden = false;
  $('.labEngine').textContent = labFallback ? 'Browser preview' : 'Running QGIS…';
  $('.labFeedback').textContent = 'Reading the Places layer…';
  $('.labTargets').replaceChildren();
  if (l.fromGame) {
    $('.labWork').setAttribute('aria-busy', 'true');
    $('.labWork').innerHTML = '<p role="status">Reading the map records…</p>';
  } else {
    $('#labFooter').replaceChildren();
    $('#labRows').replaceChildren();
    $('#labDetails').replaceChildren();
  }
  l.data = null;
  let result, pixels, base;
  // A resumed check reruns the filters that were completed before the page closed.
  const resume = l.fromGame && l.trail.step !== 'filter' && !l.trail.results[key === 'all' ? '1851' : 'all'];
  const other = key === 'all' ? '1851' : 'all';
  if (!labFallback) {
    if (
      location.protocol === 'file:' ||
      !window.crossOriginIsolated ||
      typeof globalThis.WebAssembly?.Suspending !== 'function' ||
      /iPhone|iPad|Android/i.test(navigator.userAgent)
    ) {
      labFallback = 'The embedded engine needs a supported desktop browser and cross-origin isolation.';
    } else {
      try {
        labNative ??= await import('./qgis/qgis-worker.js');
        if (resume) l.trail.results[other] = await labNative.selectPlaces(other);
        result = await labNative.selectPlaces(key);
        if (!labActive(l, seq)) return;
        pixels = await labNative.renderMap(key, view, 1000);
      } catch (error) {
        labFallback = 'QGIS could not load this project in this browser. ' + error.message;
      }
    }
  }
  if (!labActive(l, seq)) return;
  if (labFallback) {
    if (resume || (l.fromGame && l.trail.step !== 'filter')) l.trail.results[other] = localRows(other);
    result = localRows(key);
    base = new Image();
    base.src = 'gis/' + view + '.png';
    try {
      await base.decode();
    } catch {
      if (labActive(l, seq)) {
        $('.labLoading').textContent = 'Map unavailable. Check your connection and try again.';
        if (l.fromGame) guideError();
      }
      return;
    }
  }
  if (!labActive(l, seq)) return;
  const canvas = $('.labSurface canvas'),
    ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 1000, 640);
  if (base) ctx.drawImage(base, 0, 0, 1000, 640);
  else ctx.putImageData(pixels, 0, 0);
  $('.labEngine').textContent = result.engine + ' ' + (result.version || '');
  $('.labEngine').classList.toggle('fallback', !!labFallback);
  $('.labLoading').hidden = true;
  $('.labFeedback').textContent =
    result.count + ' of ' + result.total + ' places · ' + result.ids.join(' / ') + ' · ' + result.crs;
  l.data = result;
  if (l.fromGame) {
    l.trail.results[key] = result;
    $('.labWork').removeAttribute('aria-busy');
    drawMapLabels(l, !!base);
    guideLab(l);
    return;
  }
  $('#labExplanation').textContent = labFallback
    ? labFallback +
      ' This preview uses JavaScript to filter the same records. For QGIS Core, try a recent desktop Chrome or Edge with site data allowed.'
    : 'QGIS Core reads the project and finds matching features. A temporary layer filter renders just the matches. A desktop selection would highlight them alongside other rows. Four rasters, one points layer and a table of unlocated records run locally.';
  if (labFallback) $('.labHelp').open = true;
  drawMapLabels(l, false);
  for (const row of result.rows) {
    const [x, y] = projection(view, row.geometry.coordinates);
    if (x <= 0 || x >= 1 || y <= 0 || y >= 1) continue;
    const btn = document.createElement('button');
    btn.dataset.act = 'labRow:' + row.id;
    btn.setAttribute('aria-label', 'View ' + placeTitle(row));
    btn.style.left = x * 100 + '%';
    btn.style.top = y * 100 + '%';
    btn.title = placeTitle(row);
    btn.className = 'labPin' + (base ? ' preview' : '') + (l.selected === row.id ? ' focused' : '');
    $('.labTargets').append(btn);
  }
  tableLab(l);
}
function tableLab(l) {
  const d = l.data;
  if (!d) return;
  const note = $('#labMapNote');
  note.hidden = l.tab === 'points';
  note.textContent = note.hidden ? '' : 'The map shows Places only. Unlocated rows have no points.';
  $$('.labTargets button').forEach((el) =>
    el.classList.toggle('focused', el.dataset.act === 'labRow:' + l.selected),
  );
  const places = l.tab === 'points',
    rows = places ? d.rows : d.unlocated;
  $$('.labTables button').forEach((t) => t.setAttribute('aria-pressed', t.dataset.act === 'labTab:' + l.tab));
  $('#labRows').innerHTML = rows
    .map((r) =>
      b(
        'labRow:' + r.id,
        `<em>${r.id}</em><span>${clean(placeTitle(r))}</span><small>${clean(r.period)}</small>${ic('arrow', 15)}`,
        'labRow',
        'aria-pressed="' + (l.selected === r.id) + '"',
      ),
    )
    .join('');
  const row = rows.find((t) => t.id === l.selected);
  $('#labDetails').innerHTML = row
    ? `<b>${clean(placeTitle(row))}</b>
 <p>${row.geometry ? row.geometry.coordinates.join(', ') + ' · ' + clean(row.precision) : 'No geometry'}</p><p>${clean(row.limit || row.reason)}</p><small>${clean(row.evidence)}</small>`
    : '';
  $('#labFooter').innerHTML =
    `<div class="labFiles">${b('labExport', ic('download', 16) + ' Export matches', 'plain') + b('palaceMap', '1851 map ' + ic('eye', 16), 'plain')}</div>`;
}
function labAction(cmd, k) {
  if (!cmd.startsWith('lab') || !currentLab || !$('.labScene')) return false;
  const l = currentLab;
  if (l.fromGame) {
    guidedCommand(l, cmd, k);
    return true;
  }
  if (cmd === 'labStart') {
    museum().close();
    if (location.hash === '#qgis') {
      try {
        history.replaceState(null, '', '#map');
      } catch {}
    }
    enter(1, true);
  } else if (cmd === 'labRun') {
    l.key = k;
    l.tab = 'points';
    l.selected = '';
    l.view = k === 'first_trial' ? 'essex' : k === 'today' ? 'london' : 'region';
    runLab(l);
  } else if (cmd === 'labAgain') runLab(l);
  else if (cmd === 'labView') {
    l.view = k;
    runLab(l);
  } else if (cmd === 'labTab' && l.data) {
    l.tab = k;
    l.selected = '';
    tableLab(l);
  } else if (cmd === 'labRow' && l.data) {
    l.selected = k;
    const f = sites.features.find((t) => t.id === k);
    if (f) {
      l.view = f.properties.view;
      l.tab = 'points';
      runLab(l);
    } else {
      tableLab(l);
    }
  } else if (cmd === 'labExport' && l.data) {
    const features = sites.features.filter((t) => l.data.ids.includes(t.id)),
      link = document.createElement('a');
    link.href = URL.createObjectURL(
      new Blob([JSON.stringify({ type: 'FeatureCollection', name: 'places_' + l.key, features }, null, 2)], {
        type: 'application/geo+json',
      }),
    );
    link.download = 'Places-' + l.key + '.geojson';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
  return true;
}

// Keep guide labels tied to the projected coordinates. The two London records
// overlap at regional scale, so label them together until the close view.
function drawMapLabels(l, preview) {
  const host = $('.labTargets');
  const combined = l.view === 'region' && l.data.ids.includes('P4') && l.data.ids.includes('P1');
  for (const row of l.data.rows) {
    const [x, y] = projection(l.view, row.geometry.coordinates);
    if (x <= 0 || x >= 1 || y <= 0 || y >= 1) continue;
    const marker = document.createElement('span');
    marker.className = 'guideMarker ' + row.id + (preview ? ' preview' : '');
    marker.style.left = x * 100 + '%';
    marker.style.top = y * 100 + '%';
    if (!(combined && row.id === 'P4')) {
      const tag = document.createElement('b');
      tag.textContent = combined && row.id === 'P1' ? 'London · 2 places' : pinLabel[row.id];
      marker.append(tag);
    }
    host.append(marker);
  }
  if (!l.fromGame) return;
  $('.labFeedback').insertAdjacentHTML(
    'afterend',
    '<code class="guideExpression" title="QGIS filter expression"></code>',
  );
  $('.guideExpression').textContent = l.key === '1851' ? l.data.expression : 'No date filter';
}
