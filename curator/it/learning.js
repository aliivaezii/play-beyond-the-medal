'use strict';
const lessons = [
  {
    theme: 'Provenienza',
    object: 'D2',
    refs: ['D1', 'D2', 'S5'],
    course: 'Time Capsule · p. 52',
    purpose: 'Distingui la data di un documento da quella della copia che stai leggendo.',
    task: 'Cerca tre date nelle pagine di Hussey. Ordinale e scegli un passo che riveli il suo punto di vista.',
    challenge: 'Nella scansione leggi 1897. Cosa accadde in quell’anno?',
    options: ['Hussey datò la dichiarazione.', 'La raccolta fu ristampata.'],
    correct: 1,
    hint: 'Leggi la riga sotto i dati della prima edizione. A cosa si riferisce “Reprinted”?',
    result:
      'Hussey datò la dichiarazione nel 1852. La raccolta uscì nel 1854. La copia digitalizzata è una ristampa del 1897. Ricostruire queste tappe ci aiuta a capire la provenienza del documento.',
  },
  {
    theme: 'Precisione geografica',
    object: 'J2',
    refs: ['J2', 'S3', 'J1', 'G3', 'V1'],
    course: 'Metadati spaziali · slide 52',
    purpose: 'Distingui un punto di riferimento documentato dal luogo esatto di una prova.',
    task: 'Avvia QGIS guidato. Filtra i quattro luoghi per anno e spiega due assenze sulla mappa. Leggi la lettera di Johnson e localizza la prima prova.',
    challenge: 'Come rappresentiamo la seconda prova?',
    options: ['Conserviamo il testo senza coordinate.', 'Usiamo il punto della prima prova.'],
    correct: 0,
    hint: 'J2 cita la tenuta di Pusey. S3 parla di un lavoro successivo a Cirencester. Un passo localizza davvero la seconda prova?',
    result:
      'Il punto indica Tiptree Hall. Il campo esatto resta ignoto. Il filtro esclude la sede attuale dell’archivio per la data. La seconda prova resta in tabella senza coordinate perché non ne conosciamo il luogo preciso.',
  },
  {
    theme: 'Critica delle fonti',
    object: 'S3',
    refs: ['J2', 'S3'],
    course: 'Time Capsule · p. 54',
    purpose: 'Distingui la classifica del giornale, il criterio della giuria e i consigli sulle colture.',
    task: 'Trova “best” nel giornale e poi nella relazione. Tocca la parola che cambia il senso. Scegli il timbro e confronta il criterio con i consigli di Pusey sulle colture.',
    challenge: 'Quale affermazione trova conferma nella relazione?',
    options: ['La giuria doveva stilare una classifica.', 'La giuria poteva assegnare due medaglie.'],
    correct: 1,
    hint: 'Pusey spiega che entrambe le mietitrici potevano ottenere la medaglia. Cerca “not to decide”.',
    result:
      'Solo McCormick ottenne la Council Medal per una mietitrice. Entrambe potevano meritarla. Il giornalista stilò una classifica. La giuria esaminò ciascuna macchina per i suoi meriti.',
  },
  {
    theme: 'Metadati e paradati',
    object: 'S9',
    refs: ['S9'],
    course: 'Data, Metadata, Paradata · pp. 24, 30',
    purpose: 'Spiega come un ritaglio può escludere le persone dalla scena.',
    task: 'Allarga l’inquadratura. Indica tre persone, verifica la data e formula o scegli una domanda per chi lavorava nel campo.',
    challenge: 'Quale frase descrive una scelta fatta per il gioco?',
    options: ['Abbiamo ritagliato la foto per nascondere le persone.', 'Il museo data la lastra al 1900–1912.'],
    correct: 0,
    hint: 'La data è un metadato del catalogo. I paradati documentano le nostre scelte di presentazione.',
    result:
      'La data del museo descrive la fotografia. La motivazione del ritaglio documenta una scelta editoriale. La fotografia mostra una mietitura di molti decenni dopo le prove.',
  },
  {
    theme: 'Interpretazione',
    object: 'J2',
    refs: ['J2', 'S3'],
    course: 'Time Capsule · pp. 53–54, 70',
    purpose: 'Crea una didascalia che gli altri visitatori possano verificare.',
    task: 'Scegli una storia e la fonte principale. Indica una tesi e un limite, confronta due letture e rispondi a una domanda. Puoi anche scrivere una bozza da far rivedere.',
    result:
      'Ogni didascalia nasce da una selezione. Citando la pagina o il numero di inventario permetti a chi legge di risalire alle prove.',
  },
];
const evidenceAt = [
  ['V5', 'J2', 'I1'],
  ['D1', 'D2', 'D2'],
  ['G3', 'M1', 'V1'],
  ['J2', 'S3', 'S3'],
  ['S9', 'S9', 'S9'],
  ['I1', 'S9', 'P0'],
];
let lessonNow = -1,
  practice = false,
  checking = -1,
  trialReady = false,
  overviewStep = 0;
function orientation() {
  lib.close();
  cleanup();
  music.pause();
  cur = -3;
  phase = 'orientation';
  document.body.dataset.scene = 'orientation';
  stage.innerHTML = `<section class="briefing"><div class="briefArt"></div>
 <div class="briefBar"><div>${palace}<span>Londra &nbsp; · &nbsp; 1851</span></div><div>${b('shelf', ic('fold') + ' Raccolta', 'plain')}${tool('replayHistory', 'play', 'Rivedi il film iniziale')}${tool('mute', 'sound', 'Disattiva audio')}${tool('expand', 'fullscreen', 'Schermo intero')}</div></div>
 <div class="briefGrid"><div class="premise"><div class="over">Il tuo ruolo &nbsp; / &nbsp; Cura della mostra</div><h2>Cosa dimostra<br>la medaglia?</h2>
 <p>Nel 1851 a Londra furono esposte due mietitrici americane. Solo quella di Cyrus McCormick ricevette la Council Medal. Un giornale la definì migliore di quella di Obed Hussey. Possiamo dirlo anche nel museo?</p>
 <p>Raccogli quattro prove e prepara una didascalia per chi visita il museo. Usa le frasi proposte o scrivila tu. Indica quali dubbi rimangono.</p>
 <div class="castIntro">${portraits(['H1', 'H2', 'H3', 'H4', 'H5'])}</div>
 <div class="prediction"><span>Cosa valutava la giuria, secondo te?</span>
 <div>${['La migliore', 'Il merito', 'Non so'].map((t, i) => b('guess:' + i, t, 'gTab', 'aria-pressed="' + (state.guess === t) + '"')).join('')}</div></div></div>
 <div class="itinerary"><div class="over">Il percorso &nbsp; / &nbsp; Quattro prove e una didascalia</div>
 ${lessons.map((l, i) => `<button class="stop" data-act="route:${i}" aria-expanded="${i === 0}"><em>${numerals[i]}</em><span><strong>${chapters[i]}</strong><small>${l.task}</small><i>${l.purpose}</i></span>${ic('arrow', 17)}</button>`).join('')}
 <p>Apri una tappa per le istruzioni. Ogni indagine termina con un breve film. Alla fine della mostra guidata rispondi a un visitatore. Ritrovi le tue scelte nella Raccolta.</p>
 <div class="briefDo">${b('chapter:0', 'Entra nell’archivio ' + ic('arrow'), 'brass')}${b('instructions', ic('help', 17) + ' Comandi', 'plain') + b('gisLab', ic('map', 17) + ' Laboratorio QGIS', 'plain')}</div></div></div></section>`;
  drawAudio();
  window.AdventureCast?.select('mira');
  narrate('brief');
}
function controls() {
  panel(`<h2>La tua indagine</h2><p>Prepara una didascalia sulle due mietitrici. Verifica cosa significa la medaglia e quali dubbi restano. Puoi riprovare senza limiti di tempo.</p>
 ${lessons.map((l, i) => `<h3>${numerals[i]} · ${chapters[i]}</h3><p>${l.task}</p><p><b>${l.purpose}</b></p>`).join('')}
 <h3>Leggere le prove</h3><p>Tocca un codice, per esempio S3, per aprire la scheda. Nella Raccolta usa + e − per lo zoom e trascina l’immagine per spostarla. Tocca la percentuale per ripristinare la vista. Affianca due documenti per confrontarli. Puoi salvare oggetti e note ed esportarli dal taccuino.</p>
 <p>Tocca Mira per riascoltare l’indizio. Metti in pausa il film, seleziona una frase nella trascrizione o passa alla domanda. Puoi riprovare. Da tastiera premi F per lo schermo intero e M per l’audio.</p>
 <p>Dal menu puoi rivedere un capitolo o ricominciare. ${temporaryVisit ? 'I progressi durano finché non ricarichi o chiudi questa scheda.' : 'Se la memoria locale è disponibile, il browser salva qui i progressi e le note.'} Nelle Prove sul campo avvia QGIS guidato. Il laboratorio nel menu permette di esplorare liberamente la mappa. Non serve installare programmi.</p>${aLink('guida.html', 'Guida')}`);
}
function startLesson(i, solo = false) {
  if (!lessons[i]) return;
  if (
    i === 4 &&
    !solo &&
    (next() !== 4 || !validSource(state.focus) || labelProblem(draft()) || state.printed)
  ) {
    state.pending = null;
    save();
    enter(next(), true);
    return;
  }
  practice = solo;
  checking = i;
  if (!solo) {
    state.pending = i;
    save();
  }
  movie(false, solo ? 0 : -1, i);
}
function review(i) {
  cleanup();
  music.pause();
  lessonNow = -1;
  cur = -4;
  checking = i;
  phase = 'review';
  const l = currentLesson(i),
    id = l.object;
  document.body.dataset.scene = 'review';
  stage.innerHTML = `<section class="reflection${i === 1 ? ' fieldReview' : ''}"><div class="rArt" style="background-image:url('small/${records[id].img}.webp')"></div>
 <div class="briefBar"><div>${palace}<span>Appunti &nbsp; / &nbsp; ${numerals[i]}</span></div><div>${b('shelf:' + id, ic('eye') + ' Esamina', 'plain')}${b('againLesson', ic('play', 18) + ' Rivedi', 'plain')}${tool('expand', 'fullscreen', 'Schermo intero')}</div></div>
 <div class="recall"><div class="over">${chapters[i]} &nbsp; / &nbsp; ${l.theme}</div><h2>${l.challenge}</h2>
 <div class="responses">${l.options.map((s, k) => b('answer:' + k, '<i>' + String.fromCharCode(65 + k) + '</i><span>' + s + '</span>' + ic('arrow'), 'reply')).join('')}</div>
 <p role="status" id="advice"></p><footer>${l.course} &nbsp; · &nbsp; ${ref(...l.refs)}</footer></div></section>`;
  stage.focus({ preventScroll: true });
}
function answer(k) {
  if (phase !== 'review') return;
  const i = checking,
    l = currentLesson(i);
  if (k !== l.correct) {
    fx('miss');
    $('#advice').textContent = l.hint + ' Riprova.';
    $('.responses').children[k].classList.add('retry');
    return;
  }
  if (!practice && i === 4) {
    draft().checked = true;
    save();
    fx('yes');
    openDefence();
    return;
  }
  if (!practice) {
    if (i < 4) state.done = [...new Set([...state.done, i])];
    state.where = next();
    state.pending = null;
    save();
  }
  phase = 'verified';
  fx('yes');
  $('.recall').innerHTML =
    `<div class="over">${ic('check')} ${practice ? 'Lezione completata' : i < 4 ? state.done.length + ' prove su 4 salvate' : 'Interpretazione completata'}</div><h2>${l.theme}</h2>
 <p>${l.result}</p>${i === 2 && state.guess ? '<p class="returning">All’inizio hai scelto “' + clean(state.guess) + '”. Confermi la scelta?</p>' : ''}
 ${!practice && i < 4 ? evidenceStrip() : ''}<footer>${l.course} &nbsp; · &nbsp; ${ref(...l.refs)}</footer>
 <div class="briefDo">${b('after', (practice ? 'Torna al gioco' : i === 4 ? 'La mia mostra' : next() === 4 ? 'Crea la mostra' : chapters[next()]) + ' ' + ic('arrow'), 'brass')}${b('notebook', ic('book') + ' Taccuino', 'plain')}</div>`;
}
function afterLesson() {
  if (practice) {
    try {
      history.replaceState(null, '', location.href.split('#')[0]);
    } catch {}
    title();
    return;
  }
  enter(next());
}
function lessonRecord(n) {
  let l = currentLesson(n);
  panel(`<div class="over">Film di ripasso &nbsp; / &nbsp; ${chapters[n]}</div><h2>${l.theme}</h2><p>${l.result}</p><p>${l.course}</p>
 ${[...new Set([...l.refs, ...evidenceAt[n + 1]])].map((k) => b('src:' + k, '<b>' + k + '</b><span>' + records[k].title + '</span>' + ic('arrow', 17), 'entry')).join('')}
 <div class="stack">${aLink('guida.html', 'Guida e ripasso')}${aLink(filmBase+'lesson' + (n + 1) + '.mp4', 'Scarica il film')}${aLink(filmBase+'lesson' + (n + 1) + '.vtt', 'Sottotitoli')}</div>`);
}

function queryLine() {
  if (!$('.cartographer')) return;
  const exp = $('#expr') || document.createElement('button');
  exp.id = 'expr';
  exp.dataset.act = 'geoInfo';
  exp.title = 'Leggi l’espressione di QGIS ed esamina le schede';
  const n = sites.features.filter((f) => mapPeriod === 'all' || f.properties.period === mapPeriod).length;
  exp.innerHTML =
    ic('info', 15) +
    `<span>QGIS &nbsp; · &nbsp; ${mapPeriod === 'all' ? 'Tutte le schede' : '"period" = \'' + mapPeriod + "'"}</span><b>${n} / 4</b>`;
  $('.filters').after(exp);
}
function extraAction(act, k) {
  if (collectionCommand(act, k)) return true;
  switch (act) {
    case 'replayHistory':
      filmPrev = -1;
      movie();
      break;
    case 'guess': {
      const btn = $('[data-act="guess:' + k + '"]');
      state.guess = btn.textContent;
      save();
      $$('.prediction button').forEach((el) => el.setAttribute('aria-pressed', el === btn));
      break;
    }
    case 'route':
      $$('.stop').forEach((el, i) => el.setAttribute('aria-expanded', i === +k));
      break;
    case 'exportMap':
      exportMap();
      break;
    case 'instructions':
      controls();
      break;
    case 'after':
      afterLesson();
      break;
    case 'answer':
      answer(+k);
      break;
    case 'againLesson':
      movie(false, -1, checking);
      break;
    case 'lessonNotes':
      lessonRecord(+k);
      break;
    case 'reviewFilm':
      startLesson(+k, true);
      break;
    case 'chooseRef':
      chooseCitation(k);
      break;
    case 'resumeReview':
      startLesson(+k);
      break;
    default:
      return false;
  }
  return true;
}

function portraits(ids) {
  return ids
    .map((id) =>
      b(
        'shelf:' + id,
        `<img src="small/${records[id].img}.webp" alt=""><span>${{ H1: 'McCormick', H2: 'Hussey', H3: 'Pusey', H4: 'Mechi', H5: 'Lettera di Johnson', V1: 'Tiptree Hall', V5: 'McCormick', X5: 'Hussey', D2: 'Dati di stampa', S3: 'Relazione' }[id] || titleOf(id)}</span>`,
        'likeness',
        'aria-label="Esamina ' + clean(titleOf(id)) + '"',
      ),
    )
    .join('');
}
function castAt(t) {
  const slot = document.getElementById('filmPeople');
  if (!slot || lessonNow >= 0 || filmEnd) return;
  const pair =
    t < 7
      ? ['H1', 'H2']
      : t < 21
        ? []
        : t < 35
          ? []
          : t < 41
            ? ['H1', 'H2']
            : t < 47.7
              ? ['H4', 'H5']
              : t < 53
                ? ['H3']
                : t < 63.4
                  ? []
                  : t < 71.3
                    ? ['H2']
                    : t > 80.4 && t < 85.7
                      ? ['V1']
                      : [];
  if (slot.dataset.who !== pair.join(',')) {
    slot.dataset.who = pair.join(',');
    slot.innerHTML = portraits(pair);
  }
}
function exportMap() {
  const features = sites.features.filter((f) => mapPeriod === 'all' || f.properties.period === mapPeriod);
  const data = { type: 'FeatureCollection', name: 'places_' + mapPeriod, features };
  const a = document.createElement('a');
  a.download = 'Beyond-the-Medal-' + mapPeriod + '.geojson';
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/geo+json' }));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function mapMethod() {
  const list = sites.features.filter((f) => mapPeriod === 'all' || f.properties.period === mapPeriod);
  const exp = mapPeriod === 'all' ? 'Tutti i luoghi' : '"period" = \'' + mapPeriod + "'";
  return `<p>La mappa usa Leaflet. Il laboratorio usa QGIS Core nei browser compatibili o un’anteprima indicata sullo schermo. Solo il livello Luoghi ha coordinate. Confronta i risultati con la tabella Senza coordinate.</p>
 <blockquote><code>${exp}</code><br>${list.length} schede su 4 · ${list.map((f) => f.id).join(' / ')}</blockquote>
 ${b('exportMap', ic('download') + ' Esporta i punti per QGIS', 'inkbtn')}
 <p>Il filtro del 1851 esclude la sede attuale dell’archivio. La seconda prova resta in una tabella separata perché manca una posizione verificabile.</p>`;
}
