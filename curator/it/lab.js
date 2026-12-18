'use strict';
// A single local QGIS project. Never send visitor data or free-form queries to a server.
const labQueries = {
  all: ['Tutti i luoghi', 'TRUE'],
  1851: ['Eventi del 1851', `"period" = '1851'`],
  today: ['Oggi', `"period" = 'today'`],
  first_trial: ['Prima prova', `"role" = 'first_trial'`],
};
const mapViews = { region: 'Regione', london: 'Londra', essex: 'Essex', windsor: 'Windsor' };
let labNative, labFallback, currentLab;
function localRows(key) {
  const data = sites.features.filter(
    (x) => key === 'all' || x.properties.period === key || x.properties.role === key,
  );
  return {
    engine: 'Anteprima nel browser',
    expression: labQueries[key][1],
    ids: data.map((x) => x.id),
    rows: data.map((f) => ({ ...f.properties, geometry: f.geometry })),
    count: data.length,
    total: 4,
    crs: 'EPSG:4326',
    unlocated: [
      {
        id: 'U1',
        record: 'Seconda prova della giuria',
        period: '1851',
        reason:
          'La relazione a p. 232 non indica la sede della seconda prova. Il corrispondente nomina una fattoria, ma non dà la posizione del campo.',
        evidence: 'S3 p. 232 e J2 p. 16',
      },
      {
        id: 'U2',
        record: 'Following the reaper',
        period: '1900–1912',
        reason:
          'La descrizione non indica il punto di ripresa. L’indirizzo del museo non può sostituirlo.',
        evidence: 'S9 · YORYM S79',
      },
    ],
  };
}
// Only translate explanatory text. Keep QGIS geometry, field values used by
// expressions, row membership, citations, record IDs and result counts intact.
function localiseLabIT(data) {
  const captions = localRows('all').unlocated;
  return {
    ...data,
    rows: data.rows.map(row => {
      const p = sites.features.find(f => f.id === row.id)?.properties;
      return p ? { ...row, title: p.title, precision: p.precision, limit: p.limit, evidence: p.evidence } : row;
    }),
    unlocated: data.unlocated.map(row => {
      const text = captions.find(r => r.id === row.id);
      return text ? { ...row, record: text.record, reason: text.reason,
        evidence: row.evidence === 'S3 p. 232 and J2 p. 16' ? text.evidence : row.evidence } : row;
    }),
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
    question: 'Perché è scomparso il recapito dell’archivio?',
    refs: ['G5', 'G7'],
    locators: ['Recapito', 'Edificio'],
    hint: 'Confronta la data della scheda con l’anno che hai scelto in QGIS.',
    choices: [
      [
        'extent',
        'Il recapito è fuori dalla mappa.',
        'Il quadrato verde indica il recapito a Londra. Quale anno ha mantenuto il filtro?',
      ],
      ['period', 'È il recapito di oggi. Il filtro conserva solo il 1851.'],
      [
        'absent',
        'La Commissione non indica un recapito.',
        'La Commissione indica lo Sherfield Building come recapito. Controlla il periodo accanto al nome.',
      ],
    ],
  },
  U1: {
    question: 'Perché non possiamo localizzare la seconda prova?',
    refs: ['J2', 'S3'],
    locators: ['Stampa, p. 16', 'Giuria, p. 232'],
    hint: 'Conoscere il nome di una fattoria è diverso dal sapere dove mettere un segnaposto. I resoconti ci dicono entrambe le cose?',
    choices: [
      [
        'printing',
        'I resoconti furono stampati nel 1852.',
        'Il 1852 è l’anno della pubblicazione. La prova si svolse nel 1851. Cerca un luogo nei resoconti.',
      ],
      [
        'shared',
        'Entrambe le prove si svolsero a Tiptree Hall.',
        'Tiptree Hall era la fattoria di Mechi. Secondo il cronista, la prova successiva si svolse in un’altra fattoria.',
      ],
      ['geometry', 'I resoconti nominano una fattoria, ma non danno una posizione verificabile.'],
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
  return `<details class="guideHint"><summary>${ic('help', 16)} Mostra un indizio</summary><p>${clean(text)}</p></details>`;
}
function guideProgress(active) {
  return `<ol class="guideProgress" aria-label="Passaggi in QGIS">${['Filtra', 'Confronta', 'Senza coordinate']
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
    ? 'Il quadrato verde indica il recapito della Commissione allo Sherfield Building di Londra. Qui si possono chiedere informazioni sull’archivio.'
    : 'Il giornale nomina la fattoria di Pusey. La relazione della giuria indica un punto di riferimento solo per la prima prova.';
  return `<article class="guideEvidence">
    <strong>${title} <em>${clean(row.period === 'today' ? 'oggi' : row.period)}</em></strong>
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
  const has = (value) => (value ? '<b>Sì</b>' : '<b class="absent">No</b>');
  return `<div class="guideRows" id="labRows">
    <div class="comparePlace"><span>Luogo</span><span>Tutti (${all.count})</span><span>1851 (${historic.count})</span></div>
    ${all.rows
      .map((r) =>
        b(
          'labRow:' + r.id,
          `<span>${clean(placeTitle(r))}</span>${has(true)}${has(historic.ids.includes(r.id))}${ic('arrow', 15)}`,
          'comparePlace',
          'aria-label="' +
            clean(placeTitle(r)) +
            ', tutti i luoghi sì, 1851 ' +
            (historic.ids.includes(r.id) ? 'sì' : 'no') +
            '"',
        ),
      )
      .join('')}
  </div><div id="labReply" role="status"></div>
  ${guideHint('Leggi le righe da sinistra a destra. Quale passa da Sì a No? È l’unico recapito attuale.')}`;
}
function guideLab(l) {
  const d = l.data,
    t = l.trail,
    step = t.step;
  let index, title, prompt, body, mapNote;
  switch (step) {
    case 'filter':
      index = 0;
      title = 'Filtra per anno';
      prompt = 'Il filtro conserva solo le schede corrispondenti. Scegli il 1851 e osserva quali luoghi restano.';
      mapNote = 'A questa scala due luoghi condividono il segnaposto di Londra.';
      body = `<div class="guideList"><div><b>Tutti i luoghi</b><b>Periodo</b></div>
        ${d.rows.map((r) => `<div><span>${clean(placeTitle(r))}</span><strong>${clean(r.period === 'today' ? 'oggi' : r.period)}</strong></div>`).join('')}
        </div>${guideAction('labRun:1851', 'Mostra gli eventi del 1851')}
        ${guideHint('Seleziona «Mostra gli eventi del 1851». QGIS controllerà la colonna Periodo.')}`;
      break;
    case 'compare':
      index = 1;
      title = 'Quale luogo è scomparso?';
      prompt = 'Leggi le righe e seleziona il luogo che compare in Tutti ma manca nel 1851.';
      mapNote = 'Sulla mappa restano solo i luoghi del 1851.';
      body = comparePlaces(t);
      break;
    case 'archive':
    case 'trial': {
      const id = labQuestion(l);
      if (!id) return guideError();
      index = id === 'P4' ? 1 : 2;
      title = labReasons[id].question;
      prompt = 'Leggi la scheda e scegli una risposta tra A, B e C.';
      mapNote =
        id === 'P4'
          ? 'Londra · Rivedi entrambi i luoghi per confrontarli.'
          : 'Tiptree Hall indica la prima prova. Dove si svolse la seconda?';
      body = guidedPrompt(l, id);
      break;
    }
    case 'next':
      index = 2;
      title = 'Cerca la seconda prova';
      prompt =
        'La seconda prova non ha un segnaposto. Cercala in «Senza coordinate», la tabella delle schede che non possiamo ancora collocare sulla mappa.';
      body = `<p class="guideCorrect">${ic('check', 19)}<span><b>Hai chiarito il caso dell’archivio.</b> Il filtro esclude il recapito attuale della Commissione.</span></p>${guideAction('labTab:missing', 'Apri «Senza coordinate»')}`;
      mapNote = 'Ecco tutti e quattro i luoghi sulla mappa. La seconda prova non ha un segnaposto.';
      break;
    case 'records':
      index = 2;
      title = 'Quale scheda risale al 1851?';
      prompt = 'Leggi le date in «Senza coordinate». Scegli la scheda dell’anno dell’esposizione.';
      mapNote = 'Le schede restano in tabella finché non possiamo localizzarle.';
      body = `<div class="guideList" id="labRows"><div><b>Senza coordinate</b><b>Periodo</b></div>
        ${d.unlocated.map((r) => b('labRow:' + r.id, `<span>${clean(r.record)}</span><strong>${clean(r.period === 'today' ? 'oggi' : r.period)} ${ic('arrow', 15)}</strong>`)).join('')}
        </div><div id="labReply" role="status"></div>${guideHint('Scegli la seconda prova della giuria. La fotografia della mietitura fu scattata decenni dopo.')}`;
      break;
    case 'review':
      index = 3;
      title = 'Due assenze, due motivi';
      prompt = 'Hai verificato entrambe le schede. Ora usa la lettera di un giurato per localizzare la prima prova.';
      mapNote = 'Eventi del 1851 · Tre luoghi con punti di riferimento verificati.';
      body = `<div class="guideSummary">
        <div><strong>${ic('check', 18)} Recapito dell’archivio · filtro per data</strong><p>${clean(t.responses[0].answer)}</p></div>
        <div><strong>${ic('check', 18)} Seconda prova · luogo ignoto</strong><p>${clean(t.responses[1].answer)}</p></div>
        </div>${guideAction('labContinue', 'Leggi la lettera di Johnson')}`;
      break;
  }
  $('#labMapNote').textContent = mapNote;
  $('.labFeedback').textContent =
    (l.view === 'london' ? 'Londra' : l.key === 'all' ? 'Tutti i luoghi' : 'Eventi del 1851') +
    ' · ' +
    (l.view === 'london' ? '2 luoghi' : d.count + ' su ' + d.total + ' luoghi');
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
    '<p>Impossibile confrontare i due risultati. Ripeti il controllo.</p>' +
    guideAction('labRestart', 'Ripeti il controllo');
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
          placeTitle(r) + ' compare ancora tra i risultati del 1851. Cerca un «No» nell’ultima colonna.',
          'labRow:' + k,
        );
      guidedStep(l, 'archive');
    } else if (t.step === 'records') {
      if (k !== 'U1')
        return labFeedback(
          'La fotografia risale al 1900–1912. Quale riga indica 1851 nella colonna Periodo?',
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
  m.setAttribute('aria-label', fromGame ? 'Esercizio guidato con QGIS' : 'Esplorazione libera con QGIS');
  m.addEventListener(
    'close',
    () => {
      m.setAttribute('aria-label', 'Esplora la raccolta');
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
  m.innerHTML = `<header class="gTop fieldTop labHeader"><div>${ic('map')} <span>QGIS ${fromGame ? '· Prove sul campo' : '· Laboratorio'}</span><small>${fromGame ? 'Indagine guidata' : 'Esplorazione libera'}</small></div>
 <div><span class="labEngine" role="status">Avvio…</span>${tool('leave', 'close', 'Chiudi il laboratorio QGIS')}</div></header>
 <section class="labScene ${fromGame ? 'guidedScene' : ''}"><div class="labDisplay">
 <div class="labViews">${
   fromGame
     ? '<div class="labFeedback" role="status">Caricamento della mappa…</div>'
     : Object.entries(mapViews)
         .map(([v, name]) => b('labView:' + v, name, 'gTab'))
         .join('')
 }</div>
 <div class="labCanvas"><div class="labSurface"><canvas width="1000" height="640" aria-label="Mappa degli elementi selezionati dall’espressione. La tabella degli attributi mostra tutti i risultati."></canvas><div class="labTargets"></div></div>
 <div class="labLoading" role="status">Caricamento della mappa…</div></div>
 <div class="labCredit"><span id="labMapNote" ${fromGame ? '' : 'hidden'}></span>${fromGame ? 'Mappa attuale' : 'Geografia attuale · EPSG:3857'} &nbsp; / &nbsp; <a href="${ofm}" target="_blank" rel="noopener">OpenFreeMap</a> © OpenMapTiles · <a href="${osm}" target="_blank" rel="noopener">© Collaboratori di OpenStreetMap</a></div>
 </div>
 ${
   fromGame
     ? '<div class="labWork labGuided"><p role="status">Lettura delle schede della mappa…</p></div>'
     : `<div class="labWork">
 <div id="labStep" class="over">Seleziona per espressione &nbsp; / &nbsp; Luoghi</div>
 <h2>Esplora la mappa</h2>
 <p id="labInstruction" role="status" tabindex="-1">Scegli un filtro per applicarlo. Seleziona un luogo qui sotto per ingrandire la mappa.</p>
 ${cur === 1 ? b('leave', 'Torna alle prove sul campo' + ic('arrow', 15), 'plain labToGuide') : b('labStart', 'Inizia le prove sul campo' + ic('arrow', 15), 'plain labToGuide')}
 <div class="queryTab">${['all', '1851', 'today', 'first_trial'].map((v) => b('labRun:' + v, labQueries[v][0], 'gTab')).join('')}</div>
 <div class="labExpr"><code></code>${b('labAgain', ic('play', 16) + 'Esegui', 'gTab')}</div>
 <div class="labFeedback" role="status"></div>

 <div class="labTables">${b('labTab:points', 'Luoghi', 'gTab') + b('labTab:missing', 'Senza coordinate · 2', 'gTab')}</div>

 <div id="labRows"></div><div id="labDetails"></div><div id="labFooter"></div>
 <details class="labHelp"><summary>Come funziona la mappa</summary><p id="labExplanation"></p><p>Il conteggio riguarda l’intero livello. Le viste locali mostrano aree più piccole. Nella vista regionale due segnaposti di Londra possono sovrapporsi. Le schede senza coordinate non compaiono come punti.</p><div class="gLinks">${aLink('qgis/README.txt', 'Motore e licenza') + aLink('gis/guide.html', 'Metodi di analisi spaziale')}</div></details>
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
  $('.labEngine').textContent = labFallback ? 'Anteprima nel browser' : 'QGIS in esecuzione…';
  $('.labFeedback').textContent = 'Lettura del livello Luoghi…';
  $('.labTargets').replaceChildren();
  if (l.fromGame) {
    $('.labWork').setAttribute('aria-busy', 'true');
    $('.labWork').innerHTML = '<p role="status">Lettura delle schede della mappa…</p>';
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
      labFallback = 'Il motore integrato richiede un browser desktop compatibile e l’isolamento tra origini diverse.';
    } else {
      try {
        labNative ??= await import('../qgis/qgis-worker.js');
        if (resume) l.trail.results[other] = localiseLabIT(await labNative.selectPlaces(other));
        result = localiseLabIT(await labNative.selectPlaces(key));
        if (!labActive(l, seq)) return;
        pixels = await labNative.renderMap(key, view, 1000);
      } catch (error) {
        labFallback = 'QGIS non ha potuto caricare il progetto in questo browser.';
        console.warn(error);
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
        $('.labLoading').textContent = 'Mappa non disponibile. Controlla la connessione e riprova.';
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
    result.count + ' su ' + result.total + ' luoghi · ' + result.ids.join(' / ') + ' · ' + result.crs;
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
      ' L’anteprima usa JavaScript per filtrare le stesse schede. Per QGIS Core usa una versione recente di Chrome o Edge per computer e consenti i dati dei siti.'
    : 'QGIS Core legge il progetto e individua gli elementi corrispondenti. Un filtro temporaneo mostra solo i risultati. QGIS Desktop li evidenzierebbe accanto alle altre righe. Quattro raster, un livello di punti e una tabella di schede senza coordinate funzionano in locale.';
  if (labFallback) $('.labHelp').open = true;
  drawMapLabels(l, false);
  for (const row of result.rows) {
    const [x, y] = projection(view, row.geometry.coordinates);
    if (x <= 0 || x >= 1 || y <= 0 || y >= 1) continue;
    const btn = document.createElement('button');
    btn.dataset.act = 'labRow:' + row.id;
    btn.setAttribute('aria-label', 'Mostra ' + placeTitle(row));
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
  note.textContent = note.hidden ? '' : 'La mappa mostra solo i luoghi. Le righe senza coordinate non hanno punti.';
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
        `<em>${r.id}</em><span>${clean(placeTitle(r))}</span><small>${clean(r.period === 'today' ? 'oggi' : r.period)}</small>${ic('arrow', 15)}`,
        'labRow',
        'aria-pressed="' + (l.selected === r.id) + '"',
      ),
    )
    .join('');
  const row = rows.find((t) => t.id === l.selected);
  $('#labDetails').innerHTML = row
    ? `<b>${clean(placeTitle(row))}</b>
 <p>${row.geometry ? row.geometry.coordinates.join(', ') + ' · ' + clean(row.precision) : 'Senza geometria'}</p><p>${clean(row.limit || row.reason)}</p><small>${clean(row.evidence)}</small>`
    : '';
  $('#labFooter').innerHTML =
    `<div class="labFiles">${b('labExport', ic('download', 16) + ' Esporta risultati', 'plain') + b('palaceMap', 'Mappa del 1851 ' + ic('eye', 16), 'plain')}</div>`;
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
    link.download = 'Luoghi-' + l.key + '.geojson';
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
      tag.textContent = combined && row.id === 'P1' ? 'Londra · 2 luoghi' : pinLabel[row.id];
      marker.append(tag);
    }
    host.append(marker);
  }
  if (!l.fromGame) return;
  $('.labFeedback').insertAdjacentHTML(
    'afterend',
    '<code class="guideExpression" title="Espressione del filtro QGIS"></code>',
  );
  $('.guideExpression').textContent = l.key === '1851' ? l.data.expression : 'Nessun filtro per data';
}
