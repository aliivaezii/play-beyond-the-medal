'use strict';
// A field note is about the topic of the visitor's label. Practice uses the medal case.
const editorialChecks = [
  {
    object: 'J2',
    refs: ['J2', 'S3'],
    challenge: 'Chi ha interpretato il premio come una classifica?',
    options: [
      'La giuria ha stilato una classifica nella relazione.',
      'Il corrispondente ha stilato una classifica sulla stampa.',
    ],
    correct: 1,
    hint: 'Leggi la fine della lettera in J2. Poi cerca “not to decide” in S3.',
    result: 'Il corrispondente mette le macchine in classifica. Per Pusey la giuria poteva premiarle entrambe.',
    prompt: 'Quali parole sostengono la tua lettura? Chi le ha scritte?',
    tabs: ['Stampa', 'Relazione della giuria'],
    evidence: [
      {
        id: 'J2',
        heading: 'Il verdetto del corrispondente',
        locator: 'J2 · Rodgers, 1852, p. 16',
        box: '74 1310 1105 105',
        quote: '“as being the best Reaper”',
        note: 'Lo scrive un corrispondente da Londra il 21 agosto 1851. Rodgers ripubblica il testo l’anno seguente.',
      },
      {
        id: 'S3',
        heading: 'Una domanda diversa',
        locator: 'S3 · Pusey, Class IX, p. 232',
        box: '90 1050 624 128',
        quote: '“not to decide which was the best implement”',
        note: 'La frase dice che una macchina o entrambe potevano meritare il premio. In fondo alla colonna si consigliano macchine diverse per colture specifiche. A quale domanda risponde la tua frase?',
      },
    ],
  },
  {
    object: 'J1',
    refs: ['J1', 'G3', 'J2', 'S3'],
    challenge: 'Quale punto può giustificare il museo?',
    options: [
      'Tiptree Hall come riferimento per la prima visita.',
      'Tiptree Hall come luogo di taglio per entrambe le prove.',
    ],
    correct: 0,
    hint: 'Confronta il luogo citato da Johnson con G3. J2 indica chi ospitò la prova successiva.',
    result:
      'Il nome della residenza e la sua posizione nel registro ci danno un riferimento. I resoconti non localizzano le strisce di terreno falciate.',
    prompt: 'Quale fonte giustifica il punto o la sua assenza? Con quale precisione?',
    tabs: ['Prima visita', 'Prova successiva'],
    evidence: [
      {
        id: 'J1',
        other: 'G3',
        heading: 'Un nome e una coordinata di griglia',
        locator: 'J1 · Johnson in Rodgers, p. 15',
        box: '40 503 1124 135',
        quote: '“Mr. Mechi’s farm, in Essex, (Tiptree Hall,)”',
        note: 'Johnson data la visita al 24 luglio. La scheda 1224973 di Historic England indica TL 89052 14776 per la residenza. Non delimita il campo.',
      },
      {
        id: 'J2',
        other: 'S3',
        heading: 'Una fattoria senza coordinate',
        locator: 'J2 · Rodgers, 1852, p. 16',
        box: '71 1209 1109 112',
        quote: '“upon the farm of the Hon. Mr. Pusey”',
        note: 'Il resoconto non dà coordinate. A p. 232 Pusey cita lavori successivi al Cirencester College. Il riferimento non permette di localizzare questa prova.',
      },
    ],
  },
  {
    object: 'S9',
    refs: ['S9'],
    challenge: 'Che cosa possiamo stabilire dalla fotografia?',
    options: [
      'Identifica chi lavorò alle prove del 1851.',
      'Mostra persone al lavoro durante una mietitura successiva.',
    ],
    correct: 1,
    hint: 'Osserva la lastra di vetro e la data in catalogo. La fotografia poteva riprendere la prova del 1851?',
    result: 'Nell’immagine intera si vedono persone al lavoro. La data esclude entrambe le prove del 1851.',
    prompt: 'Quale dettaglio visibile o dato del catalogo sostiene la tua frase?',
    tabs: ['Immagine intera', 'Catalogo'],
    evidence: [
      {
        id: 'S9',
        heading: 'Oltre la barra di taglio',
        locator: 'S9 · Following the reaper',
        photo: true,
        quote: 'Che cosa escludeva l’inquadratura stretta?',
        note: 'L’immagine intera mostra tre persone e dei cavalli. Quali mansioni riesci a riconoscere? Che cosa della loro esperienza sfugge alla fotografia?',
      },
      {
        id: 'S9',
        heading: 'Un’altra mietitura',
        locator: 'S9 · Yorkshire Museum',
        catalogue: true,
        quote: '1900–1912 · YORYM S79',
        note: 'Lo York Museums Trust data la lastra di vetro al 1900–1912. Il catalogo la attribuisce a Sydney Harold Smith o ai suoi collaboratori. Non possiamo identificare chi lavora né collocare il fotografo a Tiptree.',
      },
    ],
  },
];
function currentLesson(i) {
  return i === 4 ? { ...lessons[i], ...editorialChecks[practice ? 0 : state.focus] } : lessons[i];
}
const sourceChoices = [
  [
    ['S3', 'Regola della giuria e opinione personale'],
    ['J2', 'La classifica del corrispondente'],
  ],
  [
    ['J1', 'La prima visita'],
    ['G3', 'La residenza nel registro e le sue coordinate'],
    ['J2', 'Chi ospitò la prova successiva'],
    ['S3', 'La successione degli eventi secondo Pusey'],
  ],
  [['S9', 'Immagine intera e catalogo del museo']],
];
function validSource(i) {
  return sourceChoices[i].some(([id]) => id === state.cites[i]);
}
function citationTest() {
  const i = state.focus;
  panel(`<div class="over">Mostra &nbsp; / &nbsp; Scelta delle fonti</div>
    <h2>${exhibits[i].title}</h2><p>Scegli la fonte principale della tua tesi. Usa l’icona dell’occhio per esaminarla. Confronta le due viste e scegli un dettaglio a sostegno della tua lettura. Il testo resta una bozza in attesa di revisione umana.</p>
    ${sourceChoices[i].map(([id, why]) => `<div class="citationRow">${b('chooseRef:' + id, '<b>' + id + '</b><span>' + why + '</span>', 'entry') + tool('shelf:' + id, 'eye', 'Esamina ' + id)}</div>`).join('')}
    ${b('guidedRoute', ic('help', 16) + ' Passa alla modalità guidata', 'plain')}
    <p class="citeFoot">${['Assegnare un premio e stilare una classifica sono due cose diverse.', 'Citeremo la prima visita, la scheda della residenza ed entrambi i resoconti della prova successiva.', 'La lastra e il catalogo offrono informazioni diverse.'][i]}</p>`);
}
function archiveReason(d) {
  if (tidyLabel(d.reason)) d.previousReason = d.reason;
  delete d.reason;
}
function chooseCitation(id) {
  const i = state.focus;
  if (!sourceChoices[i].some(([k]) => k === id)) return;
  if (state.cites[i] !== id) archiveReason(draft());
  state.cites[i] = id;
  lib.close();
  save();
  displayWall();
  $('#claim').focus({ preventScroll: true });
}
const tidyLabel = (t) =>
  String(t || '')
    .trim()
    .replace(/\s+/gu, ' ');
function labelProblem(d) {
  const text = tidyLabel(d.text),
    limit = tidyLabel(d.limit);
  if (!/\p{L}/u.test(text) || !/\p{L}/u.test(limit) || text.toLowerCase() === limit.toLowerCase())
    return 'Esprimi con parole tue una lettura delle fonti e, separatamente, un suo limite.';
  if ([text, limit].some((t) => (t.match(/[\p{L}\p{N}]+/gu) || []).length < 3))
    return 'Scrivi almeno tre parole per ogni parte. Che cosa possiamo affermare? Che cosa resta incerto?';
  return '';
}
// Narrow, local prompts for recurring misattributions. These do not attempt to grade prose.
function editorialConcern(text) {
  const t = tidyLabel(text)
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/m['’]cormick/g, 'mccormick');
  const claims = t.split(/[.!?;]+/);
  for (const s of claims) {
    // These are prompts about common attribution, date and location errors in Italian.
    // Keep the English checks below for quotes and responses in either language.
    if (/\b(?:non|mai|nessun[ao]?|senza|inesatto|falso|sbagliato|errato|incert[oa]|impossibile)\b/.test(s) ||
        /\b(?:ignot[ao]|ignori?amo|dubbi[oa]|ipotizz[ao]|potrebbe|sarebbe)\b/.test(s)) continue;
    if (/\b(?:giuria|giurati|giudici)\b.{0,60}\b(?:dichiar\w*|proclam\w*|decret\w*|stabil\w*|indicat\w*|giudic\w*|scelse|scelt\w*|classific\w*|premi\w*|assegn\w*|attribu\w*|consider\w*|ritenn\w*|colloc\w*|diede|pose|mise)\S*.{0,58}\b(?:miglior[ei]?|prim[oa]|vincit(?:ore|rice)|superiore|numero uno)\b/.test(s) ||
        /\b(?:prim[oa]|migliore|vincit(?:ore|rice)|superiore)\b.{0,38}\b(?:dall[ai]|secondo|per|della|dei|nella classifica della) (?:la |i )?(?:giuria|giurati|giudici)\b/.test(s) ||
        /\b(?:giuria|giurati|giudici)\b.{0,45}\b(?:dovev[ao](?:no)?|compito|scopo|incaric\w*)\b.{0,24}\b(?:scegliere|decidere|classificare|selezionare|individuare|stabilire)\b.{0,32}\b(?:miglior[ei]?|prim[oa]|vincit(?:ore|rice)|classifica)\b/.test(s) ||
        /\b(?:classifica|graduatoria|verdetto) (?:ufficiale )?d(?:ella giuria|ei giurati|ei giudici)\b.{0,54}\b(?:miglior[ei]?|prim[oa]|vincit(?:ore|rice))\b/.test(s) ||
        /\b(?:per|secondo) (?:la giuria|i giudici|i giurati)\b.{0,56}\b(?:miglior[ei]?|prim[oa]|vincit(?:ore|rice)|superiore)\b/.test(s))
      return 'Controlla l’attribuzione. La classifica è in J2. In S3 la giuria poteva premiare una macchina o entrambe. Indica chi ha stilato la classifica o precisa la frase.';
    if (/\b(?:(?:(?:second[oa]|successiv[oa]) (?:prova|test|esperimento|dimostrazione)|prova (?:successiva|seguente)|entrambe le prove|le due prove)\b.{0,42}\b(?:a|ad|al|alla|nella|presso|di|in) (?:la |il |fattoria di |tenuta di |casa di |collegio di )?(?:tiptree|cirencester|mechi)|(?:tiptree(?: hall)?|cirencester(?: college)?)\b.{0,38}\b(?:seconda prova|entrambe le prove|due prove))\b/.test(s))
      return 'Distingui le visite. Per la prova successiva J2 cita la fattoria di Pusey. S3 non colloca quella prova a Tiptree né al Cirencester College.';
    if (/\b(?:foto(?:grafia)?|lastra|immagine|scatto|s9)\b.{0,26}(?:del 1851|risale al 1851|dat\w* (?:al |nel )?1851|(?:scattat[oa]|realizzat[oa]|ripres[ao]|fatt[oa]) (?:nel |al )?1851|(?:mostra|ritrae|documenta|rappresenta|riprende|raffigura|immortala)\b.{0,40}\b(?:1851|tiptree|prima prova|seconda prova))\b/.test(s))
      return 'Controlla S9. Il catalogo data la lastra al 1900–1912. Distingui quella mietitura dalle prove del 1851.';
    // Avoid treating common explicit denials of a claim as assertions.
    if (
      /\b(?:no (?:evidence|proof|reason)|cannot (?:say|show|conclude|claim)|does not (?:say|show|establish|mean)|wrong to (?:claim|say)|cannot tell|never said)\b.{0,30}\b(?:jury|photo|trial)\b/.test(
        s,
      ) ||
      /\b(?:ranked neither|ranked no|did not rank|ranked nobody|rather than ranking|no (?:official )?ranking|no (?:first place|first prize)|did not (?:win|take|come|give|award|place)|does not prove|cannot infer)\b/.test(s)
    )
      continue;
    if (
      /\b(?:jury|jurors|judges)\s+(?:officially\s+)?(?:rank(?:ed|s)?|declar(?:ed|es)|judg(?:ed|es)|nam(?:ed|es)|chose|selected|voted|called|found)\b[^,]{0,62}\b(?:best|first|superior|number one)\b/.test(
        s,
      ) ||
      /\b(?:best|first)\b.{0,18}\bby the (?:jury|judges|jurors)\b/.test(s) ||
      /\b(?:first (?:place|position|prize)|came first|ranked first|number one|winner|won first|topped)\b.{0,42}\b(?:jury|judges|jurors)(?:'s|')?(?: official)? (?:ranking|verdict|standings|contest|decision)\b/.test(s) ||
      /\b(?:jury|judges|jurors)(?:'s|')? (?:official )?(?:ranking|standings|decision|verdict)\b.{0,52}\b(?:first|best|winner|number one)\b/.test(s) ||
      /\b(?:jury|jurors|judges)\s+(?:gave|awarded|granted|placed|put)\b.{0,55}\b(?:first place|first prize|first position|first overall|in first|in the lead)\b/.test(s) ||
      /\bjury(?:'s)? (?:task|job|aim|purpose) was to (?:rank|choose|decide|select)\b/.test(s)
    )
      return 'Controlla l’attribuzione. La classifica è in J2. In S3 la giuria poteva premiare una macchina o entrambe. Indica chi ha stilato la classifica o precisa la frase.';
    if (
      /\b(?:second|later) trial (?:was |took place |occurred |happened |was held )?(?:at|in|on) (?:the )?(?:tiptree|cirencester|mechi)/.test(
        s,
      )
    )
      return 'Distingui le visite. Per la prova successiva J2 cita la fattoria di Pusey. S3 non colloca quella prova a Tiptree né al Cirencester College.';
    if (
      /\b(?:photo(?:graph)?|plate|image|picture)\s+(?:was (?:taken|made|shot) in 1851|(?:shows|captures|depicts|records|documents)\s+(?:the )?(?:crew at tiptree|(?:first|second) trial|1851))\b/.test(
        s,
      )
    )
      return 'Controlla S9. Il catalogo data la lastra al 1900–1912. Distingui quella mietitura dalle prove del 1851.';
  }
  return '';
}
// The comparison is machine-checkable. Independent prose always remains a draft.
const detailChecks = [
  {
    question: 'Quali parole indicano chi poteva ricevere il premio?',
    options: ['J2 · “the best Reaper”', 'S3 · “either or both”', 'S3 · “barley and oats”'],
    key: 1,
    hint: 'Cerca la regola del premio in S3. Una frase esprime il giudizio della stampa, un’altra riguarda le colture.',
    note: 'S3 ammette due premi. J2 esprime il punto di vista del corrispondente.',
  },
  {
    question: 'Quale dettaglio colloca la prova successiva in un’altra fattoria?',
    options: ['J1 · “Tiptree Hall”', 'G3 · TL 89052 14776', 'J2 · “upon the farm of the Hon. Mr. Pusey”'],
    key: 2,
    hint: 'Le coordinate localizzano la residenza. Controlla il nome nel resoconto della prova successiva.',
    note: 'J2 indica chi ospitò la prova. Non localizza il campo con precisione.',
  },
  {
    question: 'Che cosa esclude che sia una prova del 1851?',
    options: ['S9 · Il catalogo la data al 1900–1912', 'S9 · Si vedono tre persone', 'S9 · C’è una mietitrice trainata da cavalli'],
    key: 0,
    hint: 'Le persone e gli attrezzi non bastano a datare l’immagine. Controlla la scheda del catalogo.',
    note: 'Il catalogo colloca la mietitura decenni dopo. Non identifica le persone.',
  },
];
let defenceSession = null;
function detailSelection() {
  const session = defenceSession, question = detailChecks[state.focus], control = $('#sourceDetail');
  if (!session || session.seen.size !== 2 || !control) return;
  const value = control.value;
  const right = value === String(question.key);
  session.detail = right ? question.options[question.key] : '';
  if (value) session.selections.push(question.options[Number(value)]);
  $('#detailResponse').textContent = right ? question.note : value ? question.hint : 'Scegli un dettaglio per proseguire.';
  control.setAttribute('aria-invalid', String(Boolean(value) && !right));
  $('#approveReason').disabled = !right;
}
function draftWarning(f) {
  return [f.text, f.limit, f.reason].map(editorialConcern).find(Boolean) || '';
}
function syncDraftWarning(d) {
  const message = draftWarning(d);
  const flag = $('#draftFlag');
  flag.hidden = !message;
  flag.textContent = message;
  const button = $('#approveReason');
  button.innerHTML = ic(message ? 'download' : 'book', 19) + (message ? 'Salva per discuterne' : 'Concludi il confronto');
  const hint = $('.defendHint');
  hint.classList.remove('retry');
  hint.textContent = message
    ? 'Rivedi la tesi o salva una copia senza timbro per discuterne.'
    : 'Il tuo testo resta una bozza in attesa di revisione umana. Usa almeno quattro parole diverse.';
}

function proofLabel() {
  const i = state.focus,
    d = draft();
  const issue = labelProblem(d);
  if (issue) {
    $('#editorMsg').textContent = issue;
    $('#editorMsg').scrollIntoView({ block: 'nearest' });
    fx('miss');
    return;
  }
  if (!validSource(i)) return citationTest();
  if (next() !== 4 || state.printed) return;
  if (d.checked) return openDefence();
  startLesson(4);
}
function readingPane(n) {
  const i = state.focus,
    x = editorialChecks[i].evidence[n],
    r = records[x.id];
  const art =
    x.photo || x.catalogue
      ? `<img src="media/${r.img}" alt="Tre persone con cavalli e una mietitrice durante una mietitura successiva." class="proofPhoto">`
      : `<svg viewBox="${x.box}" aria-hidden="true"><image href="media/${r.img}" width="${x.id === 'S3' ? 1400 : 1243}" height="${x.id === 'S3' ? 2187 : 2100}"/></svg>`;
  return `<div class="witnessEntry${x.catalogue ? ' fromCatalogue' : ''}">
    <div class="witnessLocator">${x.locator}</div>
    <h2>${x.heading}</h2>
    ${b('shelf:' + x.id, art, 'pageFacsimile', 'aria-label="Apri la scheda completa ' + x.id + '"')}
    <blockquote>${x.quote}</blockquote><p>${x.note}</p>
    <div class="openRecords">${b('shelf:' + x.id, ic('zoom', 17) + ' Esamina ' + x.id, 'plain')}
      ${x.other ? b('shelf:' + x.other, ic('book', 17) + ' Verifica ' + x.other, 'plain') : ''}
      ${x.catalogue ? b('src:S9', ic('file', 17) + ' Scheda S9', 'plain') : ''}
    </div></div>`;
}
function readEvidence(n) {
  const session = defenceSession;
  if (!session || phase !== 'defend' || ![0, 1].includes(n)) return;
  session.seen.add(n);
  const el = $('#witness');
  el.innerHTML = readingPane(n);
  $$('.readingTabs button').forEach((btn, idx) => {
    btn.setAttribute('aria-pressed', idx === n);
    btn.querySelector('.readMark').textContent = session.seen.has(idx) ? '✓' : '0' + (idx + 1);
  });
  const ready = session.seen.size === 2;
  $('#compareHint').textContent = ready
    ? 'Hai aperto entrambe le viste. Ora motiva la tua scelta.'
    : 'Apri “' + editorialChecks[state.focus].tabs[1 - n] + '” per fare il confronto.';
  $('#sourceDetail').disabled = !ready;
  $('#approveReason').disabled = !ready || !session.detail;
  if (ready && !session.detail) $('#detailResponse').textContent = 'Scegli un dettaglio per proseguire.';
}
function openDefence() {
  if (
    (practice && cur === -4) ||
    next() !== 4 ||
    state.printed ||
    !validSource(state.focus) ||
    !draft().checked
  )
    return;
  const i = state.focus,
    d = draft(),
    l = editorialChecks[i];
  cleanup();
  music.pause();
  lessonNow = -1;
  cur = -4;
  phase = 'defend';
  document.body.dataset.scene = 'defence';
  const detail = detailChecks[i];
  const first =
    (i === 0 && state.cites[i] === 'S3') || (i === 1 && ['J2', 'S3'].includes(state.cites[i])) ? 1 : 0;
  defenceSession = { i, seen: new Set(), detail: '', selections: [] };
  state.pending = 4;
  save();
  stage.innerHTML = `<section class="defenceDesk">
    <div class="defenceTop"><div>${palace}<span>Mostra &nbsp; / &nbsp; Lettura finale</span></div>
      <div>${b('amend', ic('back', 15) + ' Modifica didascalia', 'plain') + tool('expand', 'fullscreen', 'Attiva o disattiva lo schermo intero')}</div></div>
    <div class="readingSpread">
      <section class="witnessPane" aria-label="Confronta le fonti">
        <div class="readingTabs">${l.tabs.map((t, n) => b('readEvidence:' + n, '<i class="readMark" aria-hidden="true"></i>' + t, '', 'aria-controls="witness"')).join('')}</div>
        <div id="witness" aria-live="polite"></div><small id="compareHint" role="status"></small>
      </section>
      <section class="draftPane" aria-label="La tua lettura">
        <div class="over">Le tue parole &nbsp; / &nbsp; ${state.cites[i]} &nbsp; · &nbsp; ${exhibits[i].title}</div>
        <h2>Come sostieni la tesi?</h2>
        <p class="claimQuote">${clean(tidyLabel(d.text))}</p><p class="draftLimit">${clean(tidyLabel(d.limit))}</p>
        <p id="draftFlag" class="editorFlag" role="status" hidden></p>
        <label for="sourceDetail">${detail.question}</label>
        <select id="sourceDetail" aria-describedby="detailResponse" disabled>
          <option value="">Scegli un dettaglio della fonte</option>
          ${detail.options.map((answer, k) => `<option value="${k}">${answer}</option>`).join('')}
        </select>
        <p id="detailResponse" role="status">Apri entrambe le viste per rispondere.</p>
        ${d.previousReason ? '<details class="earlierReason"><summary>Rileggi la mia spiegazione precedente</summary><p>' + clean(d.previousReason) + '</p></details>' : ''}
        <label for="reason">${l.prompt}</label>
        <textarea id="reason" rows="3" maxlength="240" placeholder="Indica un dettaglio e spiega come sostiene la tua tesi.">${clean(d.reason)}</textarea>
        <div class="defendActions">
          ${b('approve', 'Concludi il confronto', 'brass', 'id="approveReason" disabled')}
          ${b('amend', 'Rivedi il testo', 'plain')}
          ${b('guidedRoute', 'Modalità guidata', 'plain')}
        </div>
        <p class="defendHint" role="status"></p>
      </section>
    </div></section>`;
  $('#sourceDetail').onchange = detailSelection;
  syncDraftWarning(d);
  $('#reason').oninput = (e) => {
    d.reason = e.target.value;
    syncDraftWarning(d);
    save();
  };
  readEvidence(first);
  stage.focus({ preventScroll: true });
}
function amendLabel() {
  if (phase !== 'defend') return;
  state.pending = null;
  defenceSession = null;
  save();
  enter(4, true);
}
function approveLabel() {
  const s = defenceSession,
    i = state.focus,
    d = draft();
  if (
    !s ||
    s.i !== i ||
    s.seen.size !== 2 ||
    s.detail !== detailChecks[i].options[detailChecks[i].key] ||
    next() !== 4 ||
    !validSource(i) ||
    !d.checked ||
    state.printed ||
    phase !== 'defend' ||
    labelProblem(d)
  )
    return;
  const text = tidyLabel(d.text),
    limit = tidyLabel(d.limit),
    reason = tidyLabel(d.reason);
  const warn = draftWarning(d);
  const msg = $('.defendHint');
  if (
    new Set(reason.toLowerCase().match(/[\p{L}\p{N}]+/gu)).size < 4 ||
    [text, limit].some((t) => t.toLowerCase() === reason.toLowerCase())
  ) {
    msg.textContent =
      'Spiega come un dettaglio della fonte sostiene la tua frase. Usa almeno quattro parole diverse senza ripetere la didascalia.';
    msg.classList.add('retry');
    msg.scrollIntoView({ block: 'nearest' });
    fx('miss');
    return;
  }
  const f = {
    focus: i,
    text,
    limit,
    reason,
    cite: state.cites[i],
    refs: [...editorialChecks[i].refs],
    detail: s.detail,
    selections: [...s.selections],
    review: 'Bozza personale · In attesa di revisione umana',
    views: [...s.seen].map((n) => editorialChecks[i].tabs[n]),
  };
  if (warn) {
    const data = [
      'OLTRE LA MEDAGLIA',
      'Bozza da discutere · SENZA TIMBRO',
      'Tesi — ' + text,
      'Limite — ' + limit,
      'La mia motivazione — ' + reason,
      'Dettaglio a sostegno della tesi — ' + s.detail,
      'Osservazione redazionale — ' + warn,
      'Fonte scelta — ' + f.cite,
      ...new Set(
        [...f.refs, 'J2', 'S3', 'S9']
          .filter((id) => f.refs.includes(id) || warn.includes(id))
          .map((id) => [id, records[id].locator, records[id].url].join(' · ')),
      ),
    ];
    saveNotesFile(data, 'Oltre-la-medaglia-bozza-da-discutere.txt');
    msg.textContent = 'Bozza pronta per la discussione. Per proseguire, rivedi il testo o passa alla modalità guidata.';
    return;
  }
  state.finalLabel = f;
  state.pending = null;
  state.printed = true;
  state.where = 4;
  defenceSession = null;
  save();
  revealSeal();
}
