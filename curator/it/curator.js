'use strict';
let caseIndex = -1;
function rememberEvidence(i, refs, observation, choice = '', art = refs[0]) {
  state.portfolio[i] = { refs: [...new Set(refs)], observation, choice, art };
  save();
}

// The gallery holds the same objects as the source catalogue, plus a visitor's own reading.
const studies = {
  0: {
    id: 'S5',
    pair: null,
    refs: ['S5', 'D1', 'D2'],
    title: 'Chi spiega l’inceppamento?',
    source: 'Obed Hussey · dichiarazione a stampa, p. 48',
    cards: [
      {
        ask: 'Quali parole indicano se Hussey assistette alla prova?',
        choices: [
          [
            '“My machine was very improperly adjusted”',
            'È la sua spiegazione. La fine del paragrafo ci dice dove si trovava.',
            0.45,
            0.444,
            3.8,
          ],
          ['“myself not being in England”', '', 0.58, 0.505, 3.4],
          [
            '“in unripe wheat on a rainy day”',
            'Può aver saputo del maltempo in seguito. Cerca una frase che dica dove si trovava.',
            0.55,
            0.427,
            3.6,
          ],
        ],
      },
      {
        ask: 'Come dovrebbe presentare il museo il suo resoconto?',
        reading: 1,
        context:
          'Hussey attribuisce il problema alla regolazione e definisce gli operatori “English laborers of the lower class”, lavoratori inglesi di classe inferiore. Di chi manca la versione?',
        choices: [
          ['Una difesa dell’inventore, senza la versione dei lavoratori', ''],
          [
            'La diagnosi del guasto da parte di un testimone oculare',
            'Era assente e aveva un interesse nell’esito. Come può il museo conservare il suo punto di vista senza prenderlo come prova?',
          ],
        ],
      },
    ],
    result:
      'Le parole di Hussey rivelano la sua visione delle classi sociali. Qui i lavoratori non hanno voce. La sola difesa di Hussey non basta a stabilire la causa dell’inceppamento.',
    invitation: 'Quale dettaglio metteresti in mostra?',
    options: [
      [
        'S5',
        'La sua assenza',
        '“myself not being in England” · p. 48',
        'Hussey era assente. Chi gli raccontò l’accaduto?',
      ],
      [
        'D1',
        'La data della risposta',
        '“Jan. 1, 1852.” · p. 49',
        'Hussey datò la risposta dopo le prove. La copia esposta è ancora più tarda.',
      ],
      [
        'S5',
        'La voce assente dei lavoratori',
        '“English laborers of the lower class” · p. 48',
        'Hussey descrive gli operatori in base alla classe sociale. Che cosa direbbero loro della regolazione?',
      ],
    ],
  },
  2: {
    id: 'S3',
    pair: 'J2',
    refs: ['S3', 'J2', 'H3'],
    title: 'A chi spetta l’ultima parola?',
    source: 'Pusey, p. 232 · Corrispondente in Rodgers, p. 16',
    cards: [
      {
        ask: 'Cerca il giudizio personale di Pusey su Hussey, distinto dalla decisione sul premio.',
        choices: [
          [
            '“not to decide which was the best implement”',
            'Questa è la regola della giuria. Cerca più in basso nella colonna sinistra il punto in cui Pusey parla a titolo personale.',
            0.272,
            0.498,
            5,
          ],
          [
            '“as being the best Reaper”',
            'È una frase del corrispondente. Cerca il giudizio di Pusey sull’altra pagina.',
            0.252,
            0.651,
            5.4,
            1,
          ],
          ['“my own individual opinion”', '', 0.265, 0.693, 5.75],
        ],
      },
      {
        ask: 'Che cosa ci dice il titolo sulla ristampa?',
        reading: 2,
        context:
          'Nel 1851 il corrispondente giudicò soddisfacenti entrambe le macchine. Pusey riferì inceppamenti occasionali. Nel 1852 Rodgers ristampò l’articolo in <i>American Superiority at the World’s Fair</i>.',
        choices: [
          [
            'Il corrispondente scrisse l’articolo per promuovere il libro di Rodgers.',
            'L’articolo uscì prima. Il titolo scelto in seguito dal curatore non stabilisce le intenzioni di chi scrisse.',
          ],
          ['Rodgers potrebbe aver scelto l’articolo perché celebrava un vincitore americano.', ''],
        ],
      },
      {
        ask: 'La frase “best for barley and oats” (la migliore per orzo e avena) spiega la medaglia?',
        reading: 1,
        context:
          '<span class="fieldSheet">S3 · p. 232, a metà della colonna sinistra' +
          spatialScan(
            'S3',
            '97 1057 620 96',
            'La seconda prova doveva stabilire se una o entrambe le macchine meritassero una Council Medal.',
          ) +
          'Stessa colonna, verso il fondo' +
          spatialScan(
            'S3',
            '97 1844 620 120',
            'Pusey preferisce McCormick per orzo e avena lasciati sciolti e Hussey per cereali piegati dal maltempo o coltivati su pendii ripidi.',
          ) +
          '</span>',
        choices: [
          ['No. Pusey consiglia macchine diverse per raccolti diversi.', ''],
          [
            'Sì. La giuria classificò le macchine in base al taglio di quelle colture.',
            'Rileggi la regola più in alto. Una o entrambe potevano meritare la medaglia. Quale macchina preferisce Pusey per i cereali piegati dal maltempo?',
            0.287,
            0.506,
            2.45,
          ],
        ],
      },
    ],
    result:
      'La giuria poteva premiarle entrambe. Pusey si rammaricò dell’esclusione di Hussey e ne preferiva la mietitrice per il grano piegato. Il corrispondente definì migliore quella di McCormick.',
    invitation: 'Quale voce vuoi far ascoltare per prima?',
    options: [
      [
        'J2',
        'Il corrispondente',
        '“as being the best Reaper” · p. 16',
        'Un giornale celebra un vincitore. Confronterei quella classifica con la regola della giuria.',
      ],
      [
        'S3',
        'La regola della giuria',
        '“either or both” · p. 232',
        'La giuria poteva premiare una macchina o entrambe. Il suo compito era valutarne il merito.',
      ],
      [
        'S3',
        'Il parere personale di Pusey',
        '“my own individual opinion” · p. 232',
        'Pusey riteneva che Hussey meritasse una medaglia, anche se la giuria non gliela assegnò.',
      ],
    ],
  },
  3: {
    id: 'S9',
    pair: 'X5',
    refs: ['S9', 'X5'],
    title: 'Di chi resta memoria?',
    source: 'Yorkshire Museum · YORYM S79 e un’illustrazione successiva',
    cards: [
      {
        ask: 'Quale osservazione puoi sostenere con entrambe le immagini?',
        context:
          'Una foto di una mietitura è datata 1900–1912. L’altra immagine illustra la macchina di Hussey. Non possiamo datare con certezza la scena che raffigura.',
        choices: [
          [
            'Le stesse persone lavorarono a entrambe le mietiture.',
            'Le due immagini non ci permettono di identificare le persone. Confronta ciò che vedi attorno ai macchinari.',
          ],
          ['Accanto alle macchine compaiono persone e cavalli.', ''],
          [
            'La squadra di Tiptree usò proprio questa disposizione.',
            'Nessuna delle due fonti documenta la squadra di Tiptree del 1851.',
          ],
        ],
      },
    ],
    result:
      'L’immagine intera riporta in vista le persone. Queste immagini non raccontano le loro esperienze.',
    invitation: 'Quale domanda faresti a chi lavorava nel campo?',
    options: [
      [
        'S9',
        'Formazione',
        'Chi ti ha insegnato a lavorare accanto alla barra di taglio?',
        'Chiederei come si imparava a lavorare accanto alla barra di taglio.',
      ],
      [
        'X5',
        'Responsabilità',
        'Chi fermava la macchina quando qualcosa andava storto?',
        'Chiederei chi decideva quando si poteva riprendere in sicurezza.',
      ],
      [
        'S9',
        'Paga',
        'Come cambiò la tua paga con l’arrivo della macchina?',
        'Chiederei come la mietitura meccanizzata cambiò la paga dei lavoratori.',
      ],
    ],
  },
};
let caseStep = 0;
function startStudy(i) {
  caseIndex = i;
  caseStep = 0;
  phase = 'investigate';
  hush();
  host.hidden = true;
  const study = studies[i];
  call.innerHTML = `<div class="success"><span class="over">Raccolta · ${numerals[i]}</span><strong>${study.title}</strong>${b('resumeStudy', 'Esamina le fonti ' + ic('arrow'), 'brass')}</div>`;
  showStudy();
}
function showStudy() {
  const item = studies[caseIndex];
  if (!item) return;
  openMuseum();
  const m = museum(),
    curr = item.cards[caseStep];
  const ids = [item.id, ...(item.pair ? [item.pair] : [])];
  m.innerHTML = `<header class="gTop fieldTop"><div>${ic('book')} <span>Raccolta</span> <small>${chapters[caseIndex]}</small></div>
 <div><span class="over">${curr ? 'Lettura ' + (caseStep + 1) + ' / ' + item.cards.length : 'La tua scelta'}</span>${tool('leave', 'close', 'Torna all’indagine')}</div></header>
 <section class="studyRoom"><div class="studyField"><div class="artBay">${ids.map((id) => exhibitFigure(id)).join('')}</div>
 <div class="plainTextStudy" tabindex="0" hidden>${readingGuide(caseIndex)}</div><div class="studyBar">${b('readText', caseIndex === 3 ? 'Descrizioni delle immagini' : 'Leggi il testo', 'gTab', 'aria-pressed="false"')}${ids.map((id) => b('shelf:' + id, 'Esamina ' + id + ' ' + ic('zoom', 17), 'gTab')).join('')}
 <span>${item.source}</span></div></div>
 <section class="studyCopy"><div class="over">Fonti &nbsp; / &nbsp; ${numerals[caseIndex]}</div>
 <h2>${item.title}</h2>
 ${
   curr
     ? `${curr.context ? '<p>' + curr.context + '</p>' : ''}<h3>${curr.ask}</h3>
 <div class="studyPicks">${curr.choices.map(([text], idx) => b('readChoice:' + idx, `<em>${String.fromCharCode(65 + idx)}</em><span>${text}</span>`, 'studyPick')).join('')}</div>
 <p id="studyHint" role="status">Scegli una lettura. Puoi ingrandire e trascinare ogni immagine.</p>`
     : `<p>${item.result}</p><h3>${item.invitation}</h3>${caseIndex === 3 ? workerEditor() : ''}<div class="studyPicks">${item.options.map(([id, text, desc], idx) => b('keepTrace:' + idx, `<img src="media/${records[id].img}" alt=""><span>${text}<small>${desc}</small></span>${ic('arrow', 17)}`, 'studyPick')).join('')}</div><p class="studyFoot">Con la tua scelta esponi un oggetto nella tua mostra e ne salvi il contesto nel taccuino.</p>`
 }
 </section></section>`;
  m.querySelectorAll('.specimen').forEach(mountZoom);
  m.querySelector('.studyCopy').setAttribute('tabindex', '-1');
  m.querySelector('.studyCopy').focus({ preventScroll: true });
  if (caseIndex === 2) {
    m.querySelector('.specimen').goTo(0.285, 0.592, 2.1);
    m.querySelectorAll('.specimen')[1].goTo(0.251, 0.65, 2.9);
  }
  if (caseIndex === 0) m.querySelector('.specimen').goTo(0.48, 0.417, 2.4);
}
function choosePassage(n) {
  const curr = studies[caseIndex].cards[caseStep],
    [_, hint, u, v, level, which = 0] = curr.choices[n],
    m = museum();
  if (level) m.querySelectorAll('.specimen')[which].goTo(u, v, level);
  if (hint) {
    const msg = m.querySelector('#studyHint');
    msg.textContent = hint;
    msg.classList.add('retry');
    m.querySelectorAll('.studyPick')[n].classList.add('missed');
    msg.scrollIntoView({ block: 'nearest' });
    fx('miss');
    return;
  }
  caseStep++;
  fx('yes');
  showStudy();
}
function workerEditor() {
  const prior = state.portfolio[3];
  return `<details class="ownPrompt">
    <summary>Scrivi una domanda</summary>
    <label for="workerQuery">Che cosa chiederesti a una persona nella fotografia più tarda?</label>
    <textarea id="workerQuery" rows="3" maxlength="160" placeholder="Vorrei sapere…">${clean(prior?.authored ? prior.choice : '')}</textarea>
    ${b('recordWorker', 'Esponi S9 con la mia domanda ' + ic('arrow', 16), 'brass')}
    <small role="status">Rivolgi una domanda a chi lavora, senza inventare la risposta.</small>
  </details>`;
}
function recordWorkerQuestion() {
  if (caseIndex !== 3 || caseStep !== studies[3].cards.length || !$('#workerQuery')) return;
  const question = tidyLabel($('#workerQuery').value);
  if ((question.match(/[\p{L}\p{N}]+/gu) || []).length < 3) {
    $('.ownPrompt small').textContent = 'Scrivi una domanda di almeno tre parole sul lavoro che vedi.';
    $('#workerQuery').focus();
    return;
  }
  putOnWall(-1, question);
}
function putOnWall(n, question = '') {
  const i = caseIndex,
    item = studies[i],
    [art, topic, desc, choice] = question
      ? ['S9', 'La mia domanda', 'Mietitura successiva · 1900–1912', question]
      : item.options[n];
  rememberEvidence(i, item.refs, item.result, choice, art);
  Object.assign(state.portfolio[i], { topic, desc, authored: !!question });
  if (!state.kept.includes(art)) state.kept.push(art);
  save();
  caseIndex = -1;
  museum().close();
  earned(i, 'saved', topic + ' · ' + art);
}
function showTextRecord(id) {
  const r = records[id];
  if (!r) return;
  museum().innerHTML =
    rail(-1) +
    `<article class="plainRecord"><div>${b('notebook', ic('back', 15) + ' Taccuino', 'gTab')}
 <div class="over">${id} &nbsp; / &nbsp; Scheda della fonte</div><h2>${r.title}</h2>
 <p>${r.owner}</p><p>${r.locator}</p><p>${r.reading}</p><blockquote>${r.limit}</blockquote><small>${r.rights}</small>
 <div class="gLinks">${aLink(r.url, 'Fonte') + aLink('metadata/index.html#' + id, 'Metadati') + r.extra.map(([l, u]) => aLink(u, l)).join('')}</div></div></article>`;
}

function palaceMap() {
  const returnToLab = !!$('.labScene') && museum().open;
  openMuseum();
  const m = museum();
  const now = exhibitFigure('M1', 'gis/london.png');
  m.innerHTML =
    rail(-5) +
    `<section class="studyRoom compareTime"><div class="studyField">
 <div class="artBay">${exhibitFigure('M3')}${now}</div>
 <div class="studyBar">${(returnToLab ? b('gisLab', ic('back', 15) + ' Laboratorio QGIS', 'gTab') : '') + b('mapZoom', 'Centra sul luogo ' + ic('zoom', 17), 'gTab')}<span>© OpenStreetMap contributors · OpenFreeMap · © OpenMapTiles</span></div></div>
 <div class="studyCopy"><div class="over">Londra &nbsp; / &nbsp; Due mappe</div><h2>Dove sorgeva il Crystal Palace?</h2>
 <p>Cerca l’edificio tratteggiato dell’Esposizione in basso nella pianta del 1851. Sulla mappa attuale cerca il margine sud di Hyde Park, sopra Knightsbridge.</p>
 <p>Il segno rosso sulla mappa attuale indica il luogo di una targa d’angolo. Confronta gli spazi rappresentati. Le mappe hanno scale diverse. Un unico riferimento non basta per allinearle con precisione.</p>
 <h3>Che cosa segneresti sulla mappa?</h3>
 <div class="studyPicks">${['L’esatta posizione della mietitrice', 'La targa all’angolo sud-est'].map((t, i) => b('testMap:' + i, t, 'studyPick')).join('')}</div>
 <p role="status" id="mapTest"></p>
 <div class="gLinks">${b('shelf:V4', 'Targa, foto del 2012 · V4', 'gTab') + b('shelf:M3', 'Guida del 1851 · M3', 'gTab') + aLink('gis/guide.html', 'Crediti delle mappe') + aLink('metadata/index.html#M1', 'M1')}</div></div></section>`;
  m.querySelectorAll('.specimen').forEach(mountZoom);
  mapDetail();
}
function mapDetail() {
  const [old, now] = museum().querySelectorAll('.specimen');
  old.goTo(0.382, 0.695, 2.25);
  const longitude = sites.features.find((t) => t.id === 'P1').geometry.coordinates;
  const [cx, cy] = projection('london', longitude);
  now.goTo(cx, cy, 2.1);
  const p = now.querySelector('img'),
    reposition = () => {
      const parent = now.getBoundingClientRect(),
        r = p.getBoundingClientRect(),
        fit = Math.min(r.width / p.naturalWidth, r.height / p.naturalHeight);
      const marker = now.querySelector('.siteMark');
      if (!marker || !p.naturalWidth) return;
      marker.style.left = r.x - parent.x + r.width / 2 + (cx - 0.5) * fit * p.naturalWidth + 'px';
      marker.style.top = r.y - parent.y + r.height / 2 + (cy - 0.5) * fit * p.naturalHeight + 'px';
    };
  if (!now.querySelector('.siteMark')) {
    now.insertAdjacentHTML('beforeend', '<i class="siteMark" title="P1 · Targa all’angolo sud-est"></i>');
    p.addEventListener('load', reposition);
    p.addEventListener('transitionend', reposition);
    let moving = false;
    const observer = new MutationObserver(() => {
      reposition();
      if (!moving && !reduce.matches) {
        moving = true;
        let start = performance.now();
        const tick = () => {
          reposition();
          if (performance.now() - start < 400 && now.isConnected) requestAnimationFrame(tick);
          else moving = false;
        };
        requestAnimationFrame(tick);
      }
    });
    observer.observe(p, { attributes: true, attributeFilter: ['style'] });
    const resize = new ResizeObserver(() => {
      if (now.isConnected) reposition();
      else resize.disconnect();
    });
    resize.observe(now);
  }
  reposition();
}
function evidenceStrip() {
  return `<div class="miniWall">${[0, 1, 2, 3]
    .map((i) => {
      const f = state.portfolio[i];
      return f
        ? b(
            'wing:' + i,
            `<img src="small/${records[f.art].img}.webp" alt=""><span>${numerals[i]}</span>`,
            'miniPiece',
            'aria-label="Apri ' + chapters[i] + ' nella mia mostra"',
          )
        : b(
            'chapter:' + i,
            numerals[i],
            'emptyPiece',
            'aria-label="Avvia ' + chapters[i] + '" title="Avvia ' + chapters[i] + '"',
          );
    })
    .join('')}${b('wing', 'La mia mostra ' + ic('arrow', 15), 'plain')}</div>`;
}
function myRoom(focus) {
  const items = state.portfolio;
  const k = items[focus] ? +focus : Number(Object.keys(items).pop() || 0),
    sel = items[k];
  openMuseum();
  const m = museum();
  m.innerHTML =
    rail(-3) +
    `<div class="mine"><div class="over">La tua mostra &nbsp; / &nbsp; Londra 1851</div><h2>${labelPreview ? 'Raccolta di prova' : state.printed ? 'Quattro fonti, una didascalia' : 'La mia mostra'}</h2>
 <div class="ownGrid">${[0, 1, 2, 3]
   .map((i) => {
     const item = items[i];
     return b(
       'wing:' + i,
       `<span class="hung">${item ? '<img src="small/' + records[item.art].img + '.webp" alt="' + clean(titleOf(item.art)) + '">' : numerals[i]}</span><span class="ticket">${chapters[i]}${item ? ' · ' + item.art : ''}</span>`,
       'framePiece',
       item ? 'aria-pressed="' + (k === i) + '"' : 'disabled',
     );
   })
   .join('')}</div>
 <div class="wingTextBox">${
   sel
     ? `<div><div class="over">${numerals[k]} &nbsp; / &nbsp; ${sel.topic || 'Precisione spaziale'}</div><h3>${clean(sel.choice || sel.observation)}</h3>
 ${sel.choice ? '<p>' + clean(sel.observation) + '</p>' : ''}</div>
 <div class="wingLinks">${b('shelf:' + sel.art, ic('zoom', 16) + ' Esamina ' + sel.art, 'plain') + b('notebook', ic('book', 16) + ' Taccuino', 'plain')}</div>`
     : '<p>Concludi un’indagine per esporre il primo oggetto. Seleziona una cornice piena per rivedere la tua scelta e le sue ragioni.</p>'
 }
 </div><div class="roomEnd">${state.printed ? '<p><b>' + labelNote(state.finalLabel) + '</b> &nbsp; ' + clean(state.finalLabel.text) + '<br>' + clean(state.finalLabel.limit) + '</p>' : ''}
 ${cur === -1 ? b('beginVisit', state.done.length ? 'Continua l’indagine' : 'Inizia la visita', 'brass') : b('leave', 'Torna indietro ' + ic('arrow', 16), 'brass')}
 ${b('palaceMap', 'Hyde Park · Due mappe', 'plain')}</div></div>`;
}
function epilogue() {
  cleanup();
  cur = -5;
  music.pause();
  phase = 'afterword';
  const f = state.finalLabel,
    view = state.portfolio[2],
    ask = state.portfolio[3] || { art: 'S9' };
  document.body.dataset.scene = 'afterword';
  stage.innerHTML = `<section class="endStory"><div class="endArt"><img src="small/${records[ask.art].img}.webp" alt="${clean(titleOf(ask.art))}"><small>${ask.art} &nbsp; · &nbsp; ${titleOf(ask.art)}<br>${ask.art === 'S9' ? '1900–1912 · Un’altra mietitura' : 'Illustrazione successiva · Data della scena ignota'}</small></div>
 <div class="endCopy"><div class="over">Epilogo &nbsp; / &nbsp; ${f.guided ? 'La tua mostra' : 'Bozza personale · In attesa di revisione umana'}</div>
 <h2>${exhibits[f.focus].title}</h2><p class="endClaim">${clean(f.text)}</p><p>${clean(f.limit)} &nbsp; ${ref(f.cite)}</p>
 <div class="endLine"><b>${f.guided ? 'Motivazione scelta · Testo del museo' : 'La mia motivazione'}</b><p>${clean(f.reason)}</p>
 ${state.guess ? '<b>All’ingresso hai scelto</b><p>' + clean(state.guess) + ' · Che cosa diresti ora?</p>' : ''}
 ${view ? '<b>Hai scelto di mettere in primo piano</b><p>' + clean(view.topic) + ' · ' + clean(view.choice) + '</p>' : ''}
 ${ask.choice ? '<b>' + (ask.authored ? 'La mia domanda a chi lavorava' : 'La domanda scelta per chi lavorava') + '</b><p>' + clean(ask.choice) + '</p>' : ''}</div>
 <div class="briefDo">${b('chapter:4', 'La mia didascalia ' + ic('arrow'), 'brass') + (labelPreview ? '' : b('wing', 'La mia mostra', 'plain')) + b('export', ic('download', 16) + ' Taccuino', 'plain')}</div>
 ${labelPreview ? '<a class="studyInvite" href="index.html?lang=it">Torna al gioco</a>' : ''}</div></section>`;
  stage.focus({ preventScroll: true });
}

const labelPrompts = [
  [
    'Che cosa dice la fonte sul premio?',
    'Che cosa lascia in sospeso sul premio?',
    2,
    'Regola della giuria',
  ],
  [
    'Che cosa puoi localizzare grazie alla fonte?',
    'Con quale precisione i resoconti localizzano il lavoro?',
    1,
    'Prima visita',
  ],
  ['Che cosa ha rivelato l’inquadratura più ampia?', 'Di chi ignoriamo l’identità o l’esperienza?', 3, 'Data dell’immagine'],
];
function draft() {
  return (state.drafts[state.focus] ??= { text: '', limit: '' });
}
function displayWall() {
  const x = state.focus,
    d = draft(),
    f = state.finalLabel,
    info = labelPrompts[x];
  const editing = validSource(x);
  phase = state.printed ? 'sealed' : editing ? 'write' : 'print';
  const copy = $('.exhibitCopy');
  copy.innerHTML = state.printed
    ? `<div class="over">V &nbsp; / &nbsp; ${f.guided ? 'Confronto concluso' : 'Bozza personale'}</div><h2>${labelPreview ? 'La tua didascalia di prova' : 'La tua mostra'}</h2>
 <small class="supplied">${f.guided ? 'Le tue scelte · Testo del museo' : 'Lettura personale · In attesa di revisione umana'}</small>
 ${!f.guided && draftWarning(f) ? '<p class="editorFlag">' + draftWarning(f) + '</p>' : ''}
 <p>${clean(f.text)}</p><p class="signedLimit">${clean(f.limit)} &nbsp; ${ref(f.cite)}</p>
 <div class="wallBtns">${b('cinema', ic('play', 20) + ' Dietro le quinte · 2:00', 'brass') + b('save', ic('download') + (f.guided ? ' Salva didascalia' : ' Salva bozza'), 'plain') + (labelPreview ? b('practiceAgain', ic('back', 16) + ' Prova un’altra storia', 'plain') : b('wing', ic('award') + ' La mia mostra', 'plain')) + b('notebook', ic('book') + ' Taccuino', 'plain') + b('revise', 'Modifica didascalia', 'plain')}</div>`
    : editing
      ? `<div class="over">V &nbsp; / &nbsp; Scrivi per il pubblico</div><h2>${exhibits[x].title}</h2>
 <div class="creditTools">${b('refocus', ic('back', 15) + ' Tema', 'plain') + b('switchSource', 'Cambia fonte', 'plain') + b('shelf:' + state.cites[x], ic('eye', 15) + ' Esamina ' + state.cites[x], 'plain') + b('guidedRoute', ic('help', 15) + ' Modalità guidata', 'plain')}</div>
 <label>${info[0]}<textarea rows="2" id="claim" maxlength="150" placeholder="Esprimi la tua lettura in una frase.">${clean(d.text)}</textarea></label>
 <label>${info[1]}<textarea rows="2" id="caution" maxlength="110" placeholder="Indica un limite delle fonti.">${clean(d.limit)}</textarea></label>
 <div class="editorBottom">${b('sign', ic('book', 19) + ' Rivedi didascalia', 'brass')}${state.notes[state.cites[x]]?.trim() ? b('pasteNote', 'Usa la mia nota', 'plain') : ''}<span id="charCount"></span></div>
 <small id="editorMsg" role="status">${temporaryVisit ? 'La bozza dura fino alla chiusura o al ricaricamento di questa scheda.' : 'Se il browser lo consente, la bozza resta su questo dispositivo.'}</small>`
      : `<div class="over">V &nbsp; / &nbsp; Mostra</div><h2>Scegli il tema</h2>
 <p>Scegli una storia, verifica una fonte e scrivi una didascalia per il pubblico. Puoi passare alla modalità guidata in qualsiasi momento.</p>
 <div class="angles">${exhibits.map((ex, i) => b('focus:' + i, `<em>0${i + 1}</em> ${ex.title} ${ic(i === x ? 'check' : 'arrow')}`, 'angle', 'aria-pressed="' + (x === i) + '"')).join('')}</div>
 <div class="editorBottom">${b('seal', ic('file', 20) + ' Scegli una fonte', 'brass') + b('guidedRoute', ic('help', 17) + ' Modalità guidata', 'plain')}</div>`;
  copy.scrollTop = 0;
  copy.classList.toggle('editing', phase === 'write');
  $('.hanging').classList.toggle('sealed', state.printed);
  const buttons = $$('.hanging button,.wallBtns [data-act="save"]');
  buttons.forEach((t) => (t.disabled = true));
  let latest = 0;
  const refresh = () => {
    const revision = ++latest;
    buttons.forEach((t) => (t.disabled = true));
    const text = state.printed ? f.text : d.text,
      limit = state.printed ? f.limit : d.limit;
    $('#plate').setAttribute('aria-label', [state.printed ? labelNote(f) : 'Bozza personale', exhibits[x].title, text, limit, exhibits[x].credit, exhibits[x].refs].join('. '));
    if ($('#charCount')) $('#charCount').textContent = text.length + '/150 · ' + limit.length + '/110';
    paintPlate(x)
      .then(() => {
        if (revision === latest) buttons.forEach((t) => (t.disabled = false));
      })
      .catch(() => notify('Immagine non disponibile. Controlla la connessione e riprova.'));
  };
  if (phase === 'write') {
    $('#claim').oninput = $('#caution').oninput = () => {
      // Earlier reasoning remains available for comparison but cannot approve a different label.
      if (d.text !== $('#claim').value || d.limit !== $('#caution').value) archiveReason(d);
      d.text = $('#claim').value;
      d.limit = $('#caution').value;
      save();
      refresh();
      $('#editorMsg').textContent = 'La bozza sarà contrassegnata per la revisione umana.';
    };
  }
  refresh();
}
function labelWriting(g, i, label, ink, brass) {
  const d = state.printed ? state.finalLabel : draft(),
    ask = labelPrompts[i];
  const blocks = [
    [d.guided ? 'Interpretazione scelta' : 'Bozza   /   Serve una revisione umana', d.text.trim() || ask[0]],
    ['Che cosa resta incerto', d.limit.trim() || ask[1]],
  ];
  function linesFor(text, size) {
    g.font = size + 'px DM';
    let line = '',
      list = [];
    for (const word of text.split(/\s+/)) {
      const combined = (line ? line + ' ' : '') + word;
      if (g.measureText(combined).width <= 1100) {
        line = combined;
        continue;
      }
      if (line) list.push(line);
      line = '';
      for (const letter of word) {
        if (g.measureText(line + letter).width > 1100) {
          list.push(line);
          line = '';
        }
        line += letter;
      }
    }
    if (line) list.push(line);
    return list;
  }
  let size = 37,
    all;
  do {
    all = blocks.map(([_, s]) => linesFor(s, size));
    if ((all[0].length + all[1].length) * size * 1.17 <= 254 || size <= 18) break;
    size--;
  } while (size > 0);
  let y = 759;
  all.forEach((lines, x) => {
    if (x === 0 && !d.guided) {
      g.fillStyle = '#733b22';
      g.fillRect(84, y - 25, 545, 34);
      label(blocks[x][0].toUpperCase(), 97, y, 22, '#fff8e6');
    } else label(blocks[x][0].toUpperCase(), 84, y, 22, brass);
    y += size + 5;
    for (const line of lines) {
      label(line, 84, y, size, ink);
      y += size * 1.17;
    }
    y += 7;
  });
}
function curatorAction(act, k) {
  if (labAction(act, k)) return true;
  switch (act) {
    case 'readText': {
      const box = $('.plainTextStudy'),
        btn = $('[data-act=readText]');
      box.hidden = !box.hidden;
      $('.studyField .artBay').hidden = !box.hidden;
      btn.setAttribute('aria-pressed', String(!box.hidden));
      btn.textContent = box.hidden
        ? caseIndex === 3
          ? 'Descrizioni delle immagini'
          : 'Leggi il testo'
        : 'Vedi gli originali';
      if (!box.hidden) box.focus({ preventScroll: true });
      break;
    }
    case 'resumeStudy':
      showStudy();
      break;
    case 'readChoice':
      choosePassage(+k);
      break;
    case 'recordWorker':
      recordWorkerQuestion();
      break;
    case 'keepTrace':
      putOnWall(+k);
      break;
    case 'wing':
      myRoom(k);
      break;
    case 'beginVisit':
      museum().close();
      if (state.pending != null) startLesson(state.pending);
      else if (state.done.length) enter(next());
      else {
        filmPrev = -1;
        movie();
      }
      break;
    case 'palaceMap':
      palaceMap();
      break;
    case 'mapZoom':
      mapDetail();
      break;
    case 'testMap':
      $('#mapTest').textContent =
        k === '1'
          ? 'Sì. La scheda localizza un angolo. La guida non indica dove si trovavano le macchine all’interno.'
          : 'Il tratteggio indica un edificio. Riesci a riconoscervi una macchina precisa?';
      fx(k === '1' ? 'yes' : 'miss');
      break;
    case 'sign':
      proofLabel();
      break;
    case 'approve':
      approveLabel();
      break;
    case 'refocus':
      visitStudio('stories');
      break;
    case 'pasteNote':
      $('#claim').value = state.notes[state.cites[state.focus]].trim().slice(0, 150);
      $('#claim').dispatchEvent(new Event('input'));
      break;
    case 'gisLab':
      openLab($('.compareTime') && currentLab ? currentLab.key : undefined);
      break;
    default:
      return false;
  }
  return true;
}

function readingGuide(i) {
  const sections = {
    0: [
      [
        'S5 · Hussey, p. 48',
        'Hussey descrive una prova “in unripe wheat on a rainy day”, tra il grano acerbo in un giorno di pioggia. Scrive “My machine was very improperly adjusted”, la mia macchina era regolata molto male. Chiude con “myself not being in England”, all’epoca non ero in Inghilterra.',
      ],
      [
        'S5 · Hussey, p. 48, primo paragrafo',
        'Hussey definisce l’operatore di McCormick “an experienced hand”, un lavoratore esperto. Descrive la propria squadra come “English laborers of the lower class”, lavoratori inglesi di classe inferiore. Leggiamo il giudizio dell’inventore sulle loro capacità. Manca la voce degli operatori.',
      ],
    ],
    2: [
      [
        'S3 · Pusey, p. 232',
        'A metà della colonna sinistra Pusey scrive “not to decide which was the best implement”. La giuria non doveva scegliere l’attrezzo migliore. Poteva premiare “either or both”, una macchina o entrambe. Dopo aver riferito inceppamenti occasionali, Pusey esprime “my own individual opinion”, il proprio parere personale. A suo avviso Hussey meritava una medaglia.',
      ],
      [
        'S3 · Pusey, p. 232, in basso a sinistra',
        'Per Pusey la macchina di McCormick è “best for barley and oats”, la migliore per orzo e avena quando i cereali tagliati restano sciolti. Preferisce Hussey per “corn laid by the weather”, cereali piegati dal maltempo, oppure su pendii ripidi. Il suo consiglio dipende dal raccolto.',
      ],
      [
        'J2 · Corrispondente, p. 16',
        'Nell’agosto 1851 il corrispondente giudica soddisfacenti entrambe le mietitrici e definisce quella di McCormick “best Reaper”, la migliore. Nel 1852 Rodgers ristampa il resoconto in una raccolta che celebra i successi americani. Il titolo ci dice come Rodgers presentò la storia. Restano ignote le intenzioni di chi scrisse.',
      ],
    ],
    3: [
      [
        'S9 · Following the reaper',
        'Tre persone circondano una mietitrice in un campo. Una dà le spalle al fotografo. Un’altra figura compare accanto ai cavalli. Il catalogo data la lastra al 1900–1912.',
      ],
      [
        'X5 · La mietitrice di Hussey',
        'Una persona siede accanto a una grande ruota. Un’altra è a cavallo davanti alla macchina. L’immagine non identifica nessuna delle due. Restano incerti la data e il luogo della scena.',
      ],
    ],
  };
  const notes = sections[i],
    current = studies[i].cards[caseStep]?.reading;
  if (current) notes.unshift(...notes.splice(current, 1));
  return (
    '<div class="over">' +
    (i === 3 ? 'Descrizioni delle immagini' : 'Note di lettura · Parole originali tra virgolette') +
    '</div>' +
    notes.map(([title, t]) => '<h3>' + title + '</h3><p>' + t + '</p>').join('')
  );
}
