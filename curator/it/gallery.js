'use strict';
const rooms = [
  ['Persone', 'H1 H2 H3 H4 H5'],
  ['Macchine', 'V5 X5 V7 V8'],
  ['Luoghi', 'P0 I1 S7 S8 V1 V2 V3 V4 M3'],
  ['Documenti', 'D1 D2 S5 J1 J2 S3 W1 W2 S9'],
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
  V4: 'La targa di Hyde Park',
  P0: 'Il Crystal Palace',
  I1: 'All’interno dell’Esposizione',
  V5: 'La mietitrice di McCormick',
  X5: 'La mietitrice di Hussey',
  S3: 'La relazione della giuria',
  J2: 'L’articolo di giornale',
  S9: 'Following the reaper',
};
const roles = {
  H1: 'Inventore · Premiato con la Council Medal',
  H2: 'Inventore · Autore di una replica',
  H3: 'Presidente della giuria per l’agricoltura',
  H4: 'Ospitò la prova a Tiptree Hall',
  H5: 'Giurato · La sua lettera',
  V7: 'Brevetto USA 3,895 · 1845',
  V8: 'Brevetto USA 7928X · 1833',
  V5: 'Progetto del 1845 · Riproduzione successiva',
  X5: 'Riproduzione successiva · Data incerta',
  V1: 'Dipinto a olio · 1850–1860',
  V2: 'Recapito attuale · 2020',
  V3: 'Foto moderna · 1980',
  V4: 'Foto moderna · 2012',
  P0: 'Hyde Park · 1851',
  I1: 'Interno · 1851',
  S9: 'Negativo su lastra di vetro · 1900–1912',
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
  return `<header class="gTop"><div>${b('shelf', ic('fold') + '<span>Raccolta</span>', 'roomTitle')}</div>
 <div class="rooms">${rooms.map(([s], i) => b('room:' + i, s, 'gTab', 'aria-pressed="' + (i === active) + '"')).join('')}</div>
 <div>${b('wing', ic('award', 16) + ' <span class="wingText">La mia galleria </span>' + Object.keys(state.portfolio).length + '/4', 'gTab', 'aria-label="La mia galleria e le mie scoperte"')}${b('notebook', ic('book') + ' Taccuino', 'gTab', 'aria-pressed="' + (active === -1) + '"')}${tool('leave', 'close', 'Chiudi la raccolta')}</div></header>`;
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
      'Aspo',
      0.305,
      0.312,
      2.4,
      'Segui le lunghe barre sopra la lama. Confrontane il profilo con il disegno del brevetto di McCormick del 1845.',
    ],
    [
      'Denti di taglio',
      0.33,
      0.704,
      3.8,
      'Cerca le piccole punte disposte in diagonale lungo la piattaforma. Questa immagine non ci dice come funzionassero con il grano bagnato.',
    ],
    [
      'Piattaforma',
      0.24,
      0.79,
      3,
      'Segui la superficie piana accanto alla lama. Quali linee riconosci nella tavola del brevetto?',
    ],
  ],
  X5: [
    [
      'Sopra la ruota',
      0.212,
      0.488,
      2.9,
      'Una persona siede sopra la grande ruota. L’immagine non ne indica il nome.',
    ],
    [
      'A cavallo',
      0.599,
      0.41,
      3.1,
      'Una seconda figura è a cavallo. Confronta il lavoro che vedi qui con quello nella fotografia della mietitura scattata più tardi.',
    ],
  ],
  V7: [
    [
      'Aspo e telaio',
      0.398,
      0.693,
      3,
      'Confronta le barre nel disegno con quelle dell’illustrazione successiva dello stesso progetto. Osserva come cambia il punto di vista.',
    ],
    [
      'Data',
      0.533,
      0.156,
      3.7,
      'Leggi l’anno accanto al nome dell’inventore. Sei anni separano questo brevetto dall’Esposizione di Londra.',
    ],
  ],
  V8: [
    [
      'Lame',
      0.459,
      0.684,
      3.1,
      'Segui le due file di punte nel disegno in basso. Quali dettagli scompaiono nell’illustrazione della macchina al lavoro?',
    ],
    [
      'Ruota',
      0.649,
      0.336,
      3.3,
      'Cerca il cerchio nel disegno in alto. Un brevetto documenta un progetto. I resoconti dal campo descrivono una prova.',
    ],
  ],
  D2: [
    ['Edizione', 0.413, 0.551, 3.2, 'Leggi l’anno subito sotto l’indirizzo di Baltimora.'],
    [
      'Ristampa',
      0.423,
      0.693,
      3.4,
      'La riga in caratteri più piccoli nomina un tipografo successivo. Quale data si riferisce a questa copia?',
    ],
  ],
  J1: [
    [
      'Nome della fattoria',
      0.418,
      0.279,
      5,
      'Cerca Tiptree Hall tra parentesi. È il nome della fattoria. Il testo non indica i confini della striscia di terreno usata per la prova.',
    ],
  ],
  H5: [
    [
      'Luogo e data',
      0.73,
      0.249,
      4.7,
      'Leggi il luogo e la data sopra il resoconto di Johnson. La prima frase descrive un giorno precedente.',
    ],
  ],
  J2: [
    [
      'Trova «best»',
      0.2228,
      0.6509,
      5.7,
      'Leggi le parole dopo «Great Medal». Come spiega il premio l’autore? Confronta la relazione della giuria a fianco.',
    ],
  ],
  S3: [
    [
      'Trova «not»',
      0.269,
      0.4998,
      5.4,
      'Leggi l’intera frase che inizia con «The object in our second trial». A quale domanda la giuria ha escluso di voler rispondere?',
    ],
    [
      'Colture',
      0.286,
      0.869,
      4.65,
      'Leggi l’ultimo paragrafo a sinistra. Quale mietitrice preferisce Pusey per il grano piegato a terra? In che cosa differisce questo consiglio dal criterio per la medaglia?',
    ],
  ],
  S9: [
    [
      'Primo piano',
      0.246,
      0.555,
      2.8,
      'Segui il profilo della persona di spalle. Che cosa resta fuori se restringi l’inquadratura alla sola macchina?',
    ],
    [
      'Accanto al cavallo',
      0.541,
      0.486,
      3.1,
      'Osserva la fotografia intera e conta le persone visibili. Prima di usarla come prova, verifica la data indicata dal museo.',
    ],
  ],
};
function focusChoices(id) {
  const detail = studyDetails[id];
  if (!detail) return '';
  return `<div class="detailCue"><span>Osserva i dettagli</span><div>${detail.map(([key], i) => `<button data-inspect="${i}" aria-pressed="false">${key}</button>`).join('')}</div><small role="status"></small></div>`;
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
  return `<figure class="specimen" tabindex="0" aria-label="${clean(titleOf(id))}. Usa i pulsanti per lo zoom e i tasti freccia per spostarti."><img draggable="false" alt="${clean(d.title)}" src="${url}">
 <figcaption>${id} &nbsp; / &nbsp; ${titleOf(id)}</figcaption>
 <div class="magnify"><button data-zoom=".68" aria-label="Riduci">−</button><button data-zoom="0" aria-label="Adatta l’immagine"><output>100%</output></button><button data-zoom="1.47" aria-label="Ingrandisci">+</button><a href="${url}" download title="Salva l’immagine originale" aria-label="Salva l’immagine originale">${ic('download', 16)}</a></div></figure>`;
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
 <div class="gRail">${tool('prior', 'back', 'Oggetto precedente')}<div class="strip">${ids.map((k) => b('shelf:' + k, '<img alt="" src="small/' + records[k].img + '.webp">', 'thumb', 'aria-label="' + clean(titleOf(k)) + '" aria-pressed="' + (id === k) + '"')).join('')}</div>${tool('following', 'arrow', 'Oggetto successivo')}</div></div>
 <div class="gText"><div class="over">${id} &nbsp; / &nbsp; ${roles[id] || rooms[room][0]}</div><h2>${titleOf(id)}</h2>
 ${caseIndex >= 0 ? b('resumeStudy', ic('back', 15) + ' Torna alla domanda', 'plain') : ''}
 <div class="gActions">${['M3', 'V4'].includes(id) ? b('palaceMap', 'Confronta le mappe', 'gTab') : ''}${b('pin:' + id, ic('fold', 16) + '<span>' + (state.kept.includes(id) ? 'Salvato' : 'Salva oggetto') + '</span>', 'gTab', 'aria-pressed="' + state.kept.includes(id) + '"')}${b('compare', ic('eye', 17) + (comparison ? 'Vista singola' : 'Confronta'), 'gTab', 'aria-pressed="' + comparison + '"')}</div>
 ${focusChoices(id)}<p>${d.reading}</p>${passages[id] ? '<div class="extract"><span>Estratto a stampa · ' + id + '</span><q>' + passages[id] + '</q></div>' : ''}<p class="limit"><strong>Che cosa resta incerto</strong> ${d.limit}</p>
 ${comparison ? '<div class="paired"><b>' + other + ' · ' + titleOf(other) + '</b><p>' + records[other].reading + '</p><p>' + records[other].limit + '</p>' + b('shelf:' + other, 'Leggi l’altra scheda ' + ic('arrow', 16), 'gTab') + '</div>' : ''}
 <label class="gNote">La mia osservazione<textarea maxlength="1800" rows="2" placeholder="Che cosa può dirti questo oggetto?">${clean(state.notes[id])}</textarea><small>${temporaryVisit ? 'Le note restano disponibili finché non ricarichi o chiudi questa scheda del browser.' : 'Le note si salvano su questo dispositivo se il browser lo consente.'}</small></label>
 <details class="gInfo" ${comparison ? '' : 'open'}><summary>Scheda dell’oggetto e file</summary>
 ${(comparison ? [id, other] : [id])
   .map((k) => {
     const e = records[k];
     return `<h3>${k} &nbsp; · &nbsp; ${e.title}</h3><p>${e.owner}</p><p>${e.locator}</p><small>${e.rights}</small><div class="gLinks">${aLink('media/' + e.img, 'Immagine originale') + aLink('metadata/index.html#' + k, 'Metadati dell’oggetto')}${aLink(e.url, 'Fonte')}${e.extra.map(([l, u]) => aLink(u, l)).join('')}</div>`;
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
      ? entry((f.guided ? 'Didascalia scelta · Testo del museo · ' : 'Bozza del visitatore · In attesa di revisione umana · ') + clean(f.cite), f.text) +
        entry(f.guided ? 'Limite scelto' : 'Limite che ho indicato', f.limit) +
        entry(f.guided ? 'Motivazione scelta' : 'La mia motivazione', f.reason)
      : i < 4 && completed(i) && part
        ? entry('Nota del museo', part.observation) +
          entry(part.authored ? 'La mia domanda' : 'Risposta scelta', part.choice) +
          (i === 1
            ? (state.analysis?.responses || [])
                .map((r) => entry('Scelta sulla mappa · ' + clean(r.id), r.answer))
                .join('')
            : '')
        : '';
  return `<div class="finding"><div class="over">${numerals[i]} · ${l.theme}</div>${content ? content + aLink('index.html?lang=it#lesson-' + (i + 1), i === 4 ? 'Esercizio · La medaglia' : 'Rivedi la lezione') : '<p>' + l.purpose + '</p>'}</div>`;
}
function notebook() {
  openMuseum();
  const ids = collected();
  museum().innerHTML =
    rail(-1) +
    `<div class="pagesBook"><div><div class="over">La mia mostra &nbsp; / &nbsp; ${state.done.length} su 4 scoperte</div><h2>Taccuino di campo</h2>
 <p>Nel percorso guidato il museo propone i testi. Il taccuino distingue le tue scelte da ciò che scrivi. Prima di condividere le note, controlla che non contengano dati personali.</p>
 ${b('export', ic('download') + ' Esporta note e fonti', 'brass')}
 <div class="gLinks">${aLink('evidence.csv', 'Registro delle fonti') + aLink('metadata/index.html', 'Metadati')}${aLink('guida.html', 'Guida alla visita')}${aLink('gis/guide.html', 'Esercizio QGIS')}</div>
 ${lessons.map(notebookPage).join('')}</div>
 <div><h3>${ids.length} ${ids.length === 1 ? 'scheda salvata' : 'schede salvate'}</h3>${ids.map((k) => `<article class="keep">${records[k].img ? '<img src="small/' + records[k].img + '.webp" alt="">' : ''}<div>${b('shelf:' + k, k + ' · ' + titleOf(k) + ' ' + ic('arrow', 15), 'gJump')}<p>${clean(state.notes[k] || records[k].locator)}</p></div></article>`).join('') || '<p>Per la prima osservazione puoi partire da uno di questi oggetti.</p>'}
 <div class="gLinks">${b('shelf:H1', 'Inventori', 'gTab')}${b('shelf:V5', 'Mietitrici', 'gTab')}${b('shelf:V1', 'La fattoria', 'gTab')}${b('shelf:S3', 'La relazione', 'gTab')}</div></div></div>`;
  museum().scrollTop = 0;
}
function downloadBook() {
  const parts = [
    'OLTRE LA MEDAGLIA',
    labelPreview ? 'Didascalia di prova · Non conta per i progressi' : 'Taccuino del visitatore · Digital Heritage',
    'Ipotesi iniziale scelta — ' + (state.guess || 'Nessuna scelta'),
    'Il museo propone le opzioni del percorso guidato. Qui sotto si distinguono le scelte del visitatore dai testi che ha scritto.',
  ];
  if (state.analysis) {
    const a = state.analysis;
    parts.push('Tutti i luoghi — ' + a.allIds.join(', '), 'Tabella «Senza coordinate» — ' + a.unlocatedIds.join(', '));
    parts.push('Schede consultate — ' + a.inspected.join(', '));
    if (a.hints) parts.push('Suggerimenti QGIS aperti — ' + (a.hints.map(step => ({filter:'filtro', compare:'confronto', archive:'archivio', records:'schede', trial:'seconda prova'}[step] || step)).join(', ') || 'nessuno'));
    for (const r of a.responses) {
      parts.push(
        'Spiegazione scelta · ' +
          r.id +
          ' (' +
          r.refs.join(', ') +
          ') — ' +
          r.answer +
          ' Tentativi — ' +
          r.attempts.length,
      );
    }
    parts.push('Metodo di analisi spaziale — ' + a.engine + ' ' + a.version + ' · ' + a.query + ' → ' + a.ids.join(', '));
  }
  state.done.forEach((i) =>
    parts.push(
      chapters[i] + ' · ' + lessons[i].theme,
      'Sintesi della lezione — ' + lessons[i].result,
      'Fonti — ' + (state.portfolio[i]?.refs || lessons[i].refs).join(' / '),
      'Nota del museo — ' + (state.portfolio[i]?.observation || ''),
      (state.portfolio[i]?.authored ? 'La mia domanda — ' : 'Risposta scelta — ') +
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
              'Didascalia guidata · Testo del museo scelto dal visitatore',
              'Punto di vista iniziale — ' + f.lead,
              'Scelte redazionali in ordine — ' +
                f.attempts
                  .map((a) => [a.source, ({line:'tesi', limit:'limite', reason:'motivazione'}[a.type] || a.type), 'ABC'[a.option], a.accepted ? 'confermata' : 'da riprovare'].join(' '))
                  .join(' / '),
            ]
          : [
            'Didascalia autonoma · Testo del visitatore · Bozza senza timbro in attesa di revisione umana',
            ...(f.detail ? ['Dettaglio della fonte scelto — ' + f.detail, 'Scelte dei dettagli in ordine — ' + f.selections.join(' / ')] : []),
            ...(draftWarning(f) ? ['Domanda di revisione — ' + draftWarning(f)] : []),
          ]),
        (f.guided ? 'Didascalia scelta — ' : 'La mia interpretazione — ') + f.text,
        'Che cosa resta da chiarire — ' + f.limit,
        (f.guided ? 'Motivazione scelta — ' : 'La mia motivazione — ') + f.reason,
        'Scheda scelta — ' + f.cite,
        'Viste mostrate — ' + f.views.join(' / '),
        'Fonti a sostegno — ' + f.refs.join(', '),
        f.guided ? 'Timbro moderno — Confronto completato. Testo del museo scelto dal visitatore.' : 'Bozza del visitatore — Un lettore dovrà valutare l’interpretazione.',
        ...(labelPreview ? ['Solo esercitazione · Nessun progresso registrato.'] : []),
        x.refs,
        'Immagine — ' + x.credit,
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
      'La mia osservazione — ' + (state.notes[k] || '—'),
    );
  }
  saveNotesFile(parts, 'Oltre-la-medaglia-taccuino.txt');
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
      t.querySelector('span').textContent = state.kept.includes(k) ? 'Salvato' : 'Salva oggetto';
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
