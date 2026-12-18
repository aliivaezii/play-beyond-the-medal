'use strict';
// These are authored museum options. Keep the player's selection distinct from the wording.
// Each interpretation and limit has two defensible alternatives and one overreach with a clue.
const labelStories = [
  {
    question: 'Una medaglia per la migliore?',
    title: 'La medaglia',
    chapter: 2,
    art: 'I1',
    credit: 'Crystal Palace · 1851',
    lead: 'Con quali parole aprirai la mostra?',
    choices: [
      {
        title: 'Il giornale',
        source: 'J2',
        clue: 'Chi usa la parola “best”?',
        lines: [
          'Un corrispondente da Londra definì la mietitrice di McCormick la migliore. Il giudizio circolò insieme alla notizia della medaglia.',
          [
            'Alla seconda prova la giuria classificò al primo posto la mietitrice di McCormick.',
            '“Best” compare sulla stampa. Il corrispondente può parlare a nome della giuria?',
          ],
          'Sulla stampa il premio divenne una gara. Un corrispondente presentò McCormick come vincitore.',
        ],
        limits: [
          [
            'Il resoconto della stampa dimostra come votò ciascun giurato.',
            'Un giornalista può descrivere un premio senza registrare i singoli voti.',
          ],
          'Il verdetto del corrispondente non ci dice che cosa dovesse decidere la giuria.',
          'Un solo resoconto non rivela il significato che ogni visitatore diede al premio.',
        ],
        challenge: '«Perché attribuire il verdetto a chi scrive?»',
        reasons: [
          [
            'Solo una mietitrice ricevette la medaglia, quindi serviva una classifica.',
            'Un solo premiato è l’esito. La relazione della giuria spiega la regola.',
          ],
          'Il corrispondente scrive “best”. Per Pusey la giuria poteva premiare una macchina o entrambe.',
          [
            'Il giornale uscì prima, quindi chiarisce le intenzioni della giuria.',
            'Scrivere per primi non dà autorità sulle istruzioni della giuria.',
          ],
        ],
      },
      {
        title: 'La relazione della giuria',
        source: 'S3',
        clue: 'Cerca che cosa poteva premiare la giuria.',
        lines: [
          'McCormick ricevette una Council Medal. Secondo Pusey entrambe le mietitrici potevano meritare il premio.',
          'La giuria valutò se ciascuna mietitrice meritasse una medaglia. Per Pusey poteva premiarle entrambe.',
          [
            'Alla seconda prova la giuria aveva un solo compito, scegliere la macchina migliore.',
            'Cerca “not to decide” in Pusey. In una gara con un solo vincitore entrambe avrebbero potuto ottenere il premio?',
          ],
        ],
        limits: [
          'Il premio da solo non indica a un agricoltore quale mietitrice funzionerebbe meglio in ogni campo.',
          [
            'La relazione dimostra che entrambe le macchine ottennero la medaglia.',
            'Entrambe potevano meritarla. Solo McCormick ricevette la medaglia per una mietitrice.',
          ],
          'La preferenza personale di Pusey per Hussey non rivela il parere di ogni giurato.',
        ],
        challenge: '«Ma ne vinse una sola. Non era una classifica?»',
        reasons: [
          [
            'Solo McCormick ebbe una medaglia, quindi la giuria lo classificò primo.',
            'Un premio solo è l’esito. Cerca la regola nel resoconto di Pusey.',
          ],
          [
            'Il giornale la definisce la migliore, quindi la giuria doveva scegliere la migliore.',
            'Chi descrive davvero lo scopo della prova?',
          ],
          'Pusey ammette “either or both”, una o entrambe. Anche un solo premio rispetta la regola.',
        ],
      },
    ],
  },
  {
    question: 'Dove tagliarono il grano?',
    title: 'Il campo mancante',
    chapter: 1,
    art: 'V1',
    credit: 'Tiptree Hall · 1850–1860',
    lead: 'Quale prova vuoi esaminare?',
    choices: [
      {
        title: 'La prima visita',
        source: 'J1',
        clue: 'Distingui l’edificio dalla striscia di grano.',
        lines: [
          [
            'La lettera di Johnson ci dice esattamente dove ogni mietitrice tagliò il grano.',
            'La lettera nomina una fattoria. Dove trovi il rilievo della striscia falciata?',
          ],
          'Il 24 luglio 1851 i giurati visitarono la fattoria di Mechi. Tiptree Hall è un punto di riferimento per quella visita.',
          'Un punto sulla mappa rappresenta la visita a una fattoria. Johnson cita Tiptree Hall, un edificio che possiamo localizzare oggi.',
        ],
        limits: [
          'Le coordinate della residenza non localizzano la striscia di grano tagliata dalla macchina.',
          'Un punto sulla residenza non ricostruisce i confini della fattoria nel 1851.',
          [
            'Lo stesso punto localizza anche la seconda prova.',
            'Il secondo resoconto cita la fattoria di Pusey. Di chi era la prima?',
          ],
        ],
        challenge: '«Che cosa indica davvero quel punto?»',
        reasons: [
          'Johnson cita Tiptree Hall. Historic England dà le coordinate dell’edificio, senza localizzare la striscia falciata.',
          [
            'Le coordinate localizzano esattamente tutto ciò che accadde nella fattoria.',
            'Una coordinata precisa localizza solo l’elemento descritto nella scheda.',
          ],
          [
            'Il dipinto misura ogni campo dall’alto.',
            'Brown dipinge una veduta prospettica. Manca una scala di rilievo.',
          ],
        ],
      },
      {
        title: 'La seconda prova',
        source: 'J2',
        clue: 'Chi scrive fa un nome. Che altro serve per mettere un punto?',
        lines: [
          'Un corrispondente colloca la seconda prova nella fattoria di Pusey. Conserviamo il resoconto in tabella, senza un punto sulla mappa.',
          [
            'La seconda prova si tenne al Cirencester College.',
            '“Since worked” colloca la dimostrazione al college in un momento successivo.',
          ],
          'Sulla mappa manca un evento del 1851. Un resoconto indica che Pusey ospitò la seconda prova.',
        ],
        limits: [
          'Il nome di chi ospitò la prova non basta a localizzare il campo su una mappa attuale.',
          [
            'Se manca il punto, la prova non ebbe mai luogo.',
            'Il resoconto parla di una seconda prova. Le coordinate mancanti riguardano il luogo.',
          ],
          'Il successivo riferimento al Cirencester College non chiarisce dove si tenne la prova.',
        ],
        challenge: '«Perché tenere un evento senza un punto?»',
        reasons: [
          [
            'Il filtro per data esclude tutti gli eventi del 1851.',
            'Il filtro 1851 include gli eventi di quell’anno. Agisce solo sulle schede con un punto.',
          ],
          'La stampa cita la fattoria di Pusey. Nessuno dei due resoconti fornisce un luogo verificabile per quella prova.',
          [
            'La prima prova ha un punto. Entrambi gli eventi vanno collocati lì.',
            'I resoconti indicano due proprietari diversi.',
          ],
        ],
      },
    ],
  },
  {
    question: 'Chi manca nel ritaglio?',
    title: 'Fuori dall’inquadratura',
    chapter: 3,
    art: 'S9',
    credit: 'Following the reaper · 1900–1912',
    lead: 'Che cosa vuoi far notare per primo?',
    choices: [
      {
        title: 'La fotografia intera',
        source: 'S9',
        clue: 'Guarda anche i bordi, oltre alla barra di taglio.',
        lines: [
          'Allargando l’inquadratura riappaiono tre persone. La macchina era solo una parte di questa mietitura successiva.',
          'Tre persone lavorano accanto a cavalli e macchinari. Il primo ritaglio nascondeva il lavoro umano ai margini.',
          [
            'La fotografia mostra la squadra che provò le mietitrici nel 1851.',
            'Leggi la data in catalogo. La fotografia documenta un’altra mietitura, decenni dopo.',
          ],
        ],
        limits: [
          [
            'L’immagine ci dice quanto guadagnava ciascun lavoratore.',
            'Una foto può mostrare una mansione. Non contiene un registro delle paghe.',
          ],
          'Contiamo tre persone, ma la fotografia da sola non ci dice come si chiamavano.',
          'L’immagine non ci dice che cosa pensassero i lavoratori della macchina.',
        ],
        challenge: '«Come cambia il racconto con il ritaglio?»',
        reasons: [
          [
            'La data in catalogo indica i nomi dei lavoratori.',
            'La datazione e l’identificazione delle persone richiedono prove differenti.',
          ],
          'La lastra intera mostra persone oltre la barra di taglio. La nostra inquadratura stretta le escludeva dal racconto.',
          [
            'Il fotografo escluse le persone dall’originale.',
            'Sulla lastra si vedono le persone. L’inquadratura stretta è una scelta del gioco.',
          ],
        ],
      },
      {
        title: 'La data in catalogo',
        source: 'S9',
        clue: 'Abbina la data all’immagine che descrive.',
        lines: [
          [
            'La lastra dello Yorkshire Museum fu realizzata alle prove del 1851.',
            'Confronta gli anni sulla scheda del catalogo con il 1851.',
          ],
          'Il museo data la foto al 1900–1912. Mostra una mietitura successiva, decenni dopo l’Esposizione.',
          'La mietitrice sembra familiare, ma il catalogo data la scena al 1900–1912. Possiamo confrontarla con le prove di decenni prima.',
        ],
        limits: [
          'La lastra non identifica chi lavorò alle prove del 1851.',
          'La sola data non ci dice quale campo visitò il fotografo.',
          [
            'L’indirizzo del museo localizza il campo nella fotografia.',
            'L’indirizzo della raccolta ci dice chi conserva la lastra. Dov’era il fotografo?',
          ],
        ],
        challenge: '«Perché non può essere la prova del 1851?»',
        reasons: [
          'Il catalogo associa il 1900–1912 a questa lastra di vetro. Anche l’anno più antico è successivo al 1851.',
          [
            'Una fotografia con i cavalli è per forza successiva al 1851.',
            'I cavalli non danno una data. Quale scheda identifica la lastra?',
          ],
          [
            'L’immagine è in bianco e nero, quindi conosciamo l’anno esatto.',
            'Il colore non basta a datare una foto. Leggi la scheda del catalogo.',
          ],
        ],
      },
    ],
  },
];

const studioPages = ['stories', 'source', 'line', 'limit', 'proof'];
function composition() {
  state.compositions ??= {};
  return (state.compositions[state.focus] ??= { attempts: [], seen: [] });
}
function labelNote(f) {
  return f?.guided ? 'Testo del museo · Scelte del visitatore' : 'Bozza personale · In attesa di revisione umana';
}
function studioMenu() {
  if (!labelPreview) return menuBar();
  hud.hidden = false;
  hud.innerHTML = `<div class="topgroup"><a href="index.html?lang=it" class="plain">${ic('back', 16)} Torna al gioco</a></div>
    <div class="topgroup"><span class="rehearsal">Prova<span> · Nessun salvataggio</span></span>${tool('mute', 'sound', 'Disattiva audio') + tool('expand', 'fullscreen', 'Attiva o disattiva lo schermo intero')}</div>`;
  drawAudio();
}
function studioStart() {
  return (
    !state.printed &&
    (studioPages.includes(state.studioPage) || (!state.studioPage && !validSource(state.focus)))
  );
}
function visitStudio(page) {
  if (state.printed || next() !== 4 || !studioPages.includes(page)) return;
  state.studioPage = page;
  state.pending = null;
  save();
  if (cur !== 4) return enter(4, true);
  host.hidden = true;
  hush();
  voiceName = '';
  phase = 'curate';
  const i = state.focus,
    d = composition(),
    topic = labelStories[i],
    lead = topic.choices[d.lead];
  if (page === 'stories') return showStories();
  if (page === 'source' || !lead) return showSources(topic);
  if (page === 'proof' && typeof lead.lines[d.line] === 'string' && typeof lead.limits[d.limit] === 'string')
    return showChallenge(topic, d, lead);
  const limiting = page === 'limit' && typeof lead.lines[d.line] === 'string';
  const sample = editorialChecks[i].evidence[d.lead];
  stage.innerHTML = `<section class="atelier editScene">
    ${studioNav(limiting ? 'line' : 'source', limiting ? 'Cambia apertura' : 'Cambia fonte', limiting ? 3 : 2)}
    <div class="editingDesk">
      <div class="deskArt">
        <article class="proofSheet">
          <div class="slipCaption">${ic('book', 15)} ${sample.locator}</div>
          ${excerpt(sample)}
          <blockquote>${sample.quote}</blockquote>
          <div class="slipCaption">Didascalia in corso</div>
          <h3>${exhibits[i].title}</h3>
          ${limiting ? `<p class="inkLine">${clean(lead.lines[d.line])}</p>` : '<div class="blankLine">Scegli una frase iniziale</div>'}
          <div class="blankLine">${limiting ? 'Ora aggiungi un limite' : 'Che cosa resta incerto?'}</div>
        </article>
      </div>
      <div class="deskChoices">
        <div class="over">${limiting ? '03 &nbsp; / &nbsp; Il limite' : '02 &nbsp; / &nbsp; L’apertura'}</div>
        <h2>${limiting ? 'Che cosa resta ignoto?' : 'Quale frase useresti?'}</h2>
        <p>${limiting ? 'Scegli un limite da indicare a chi legge. Due sono coerenti con le fonti.' : 'Scegli un’apertura sostenuta dalla fonte. Due letture sono possibili.'}</p>
        ${studioOptions(limiting ? 'limit' : 'line', limiting ? lead.limits : lead.lines, d)}
        <div class="editorAside">${b('shelf:' + sample.id, ic('zoom', 17) + ' Esamina ' + sample.id, 'plain')}
        <details><summary>Suggerimento</summary><p>${limiting ? sample.note : lead.clue}</p></details></div>
      </div>
    </div></section>`;
  studioFocus();
}
function studioFocus() {
  stage.focus({ preventScroll: true });
  const container = $('.atelier');
  if (!container) return;
  container.scrollTop = 0;
  // Make the action visible on small screens. Both passages stay within reach.
  if (!container.matches('.editScene') || container.scrollHeight <= container.clientHeight) return;
  const action = container.querySelector('.studioNext') || container.querySelector('.wordOptions');
  if (!action) return;
  const visibleTop = hud.getBoundingClientRect().bottom + 12;
  const delta = Math.min(
    action.getBoundingClientRect().bottom - innerHeight + 18,
    container.querySelector('.deskChoices').getBoundingClientRect().top - visibleTop,
  );
  if (delta > 0) container.scrollTop = delta;
}
function showStories() {
  for (const id of ['J2', 'J1', 'S3']) {
    const img = new Image();
    img.src = 'media/' + records[id].img;
  }
  stage.innerHTML = `<section class="atelier storyHall">
    <div class="hallHeading"><div class="over">V &nbsp; / &nbsp; Mostra</div>
    <h2>Scegli una storia</h2><p>Componi una didascalia a partire dalle fonti. Scegli le frasi e rispondi a una domanda del pubblico. Non serve scrivere.</p></div>
    <div class="storyTriptych">${labelStories
      .map((t, i) => {
        const progress = state.compositions[i];
        return b(
          'story:' + i,
          `<img src="small/${records[t.art].img}.webp" alt=""><span class="storyNo">0${i + 1}</span><span class="storyInside"><small>${t.credit}</small><strong>${t.question}</strong><span>${progress?.lead != null ? 'Continua' : 'Scegli'} ${ic('arrow', 18)}</span></span>`,
          'storyFrame',
        );
      })
      .join('')}</div>
    <div class="storyBottom">
    ${labelPreview ? '<span>Esercitati con fonti autentiche. La partita salvata resta separata.</span>' : b('wing', ic('fold') + ' Le mie quattro scelte', 'plain')}
    ${b('ownLabel', ic('file', 16) + ' Scrivi tu', 'plain')}
    </div>
  </section>`;
  studioFocus();
}
function studioNav(back, label, n) {
  return `<div class="studioNav">
    ${b('backStudio:' + back, ic('back', 16) + ' ' + label, 'plain')}
    <ol aria-label="Fasi della didascalia">${['Fonte', 'Apertura', 'Limite', 'Motiva']
      .map(
        (name, k) =>
          `<li ${k === n - 1 ? 'aria-current="step"' : ''} class="${k < n - 1 ? 'complete' : ''}">${k < n - 1 ? ic('check', 14) : k + 1} <span>${name}</span></li>`,
      )
      .join('')}</ol>
    ${b('ownLabel', ic('file', 16) + ' Scrivi tu', 'plain')}
  </div>`;
}
function excerpt(x) {
  const media = 'media/' + records[x.id].img;
  if (x.catalogue)
    return `<div class="catalogueSlip"><span>Yorkshire Museum &nbsp; / &nbsp; YORYM S79</span><strong>1900–1912</strong><span>Following the reaper · Lastra di vetro</span></div>`;
  return x.photo
    ? `<div class="frameComparison">
      <figure><div><img src="${media}" alt="Dettaglio della barra di taglio."></div><figcaption>Ritaglio del gioco</figcaption></figure>
      <figure><div><img src="${media}" alt="Lastra intera con tre persone, cavalli e una mietitrice."></div><figcaption>Lastra intera</figcaption></figure>
     </div>`
    : `<svg class="leadScan" viewBox="${x.box}" aria-hidden="true"><image href="${media}" width="${x.id === 'S3' ? 1400 : 1243}" height="${x.id === 'S3' ? 2187 : 2100}"/></svg>`;
}
function showSources(topic) {
  const i = state.focus,
    recordsHere = editorialChecks[i].evidence;
  const previous = state.portfolio[topic.chapter];
  stage.innerHTML = `<section class="atelier chooseLead">
  ${studioNav('stories', 'Tutte le storie', 1)}
  <div class="sourceBody">
    <div class="sourceTitle"><div class="over">01 &nbsp; / &nbsp; ${topic.title}</div><h2>${topic.lead}</h2>
      <p>${previous ? 'Hai tenuto “' + clean(previous.topic) + '” nella tua mostra. ' : ''}Scegli la prima cosa che vedrà il pubblico.</p></div>
    <div class="pairOfRecords">${recordsHere
      .map(
        (x, k) => `<article>
      <div class="slipCaption">${x.locator}</div>
      <h3>${topic.choices[k].title}</h3>
      ${b('shelf:' + x.id, excerpt(x), 'inspectCrop', 'aria-label="Esamina la scheda completa ' + x.id + '"')}
      <blockquote>${x.quote}</blockquote>
      <div class="recordFoot">${
        b(
          'lead:' + k,
          'Inizia con ' + (i === 2 ? ['l’immagine', 'la data'][k] : x.id) + ' ' + ic('arrow', 17),
          'inkbtn',
        ) + b('shelf:' + x.id, ic('zoom', 16) + ' Esamina', 'plain')
      }</div>
      </article>`,
      )
      .join('')}</div>
    </div></section>`;
  studioFocus();
}
function studioOptions(type, options, d) {
  return `<div class="wordOptions" aria-label="Scegli una risposta">${options
    .map((opt, n) =>
      b(
        'wording:' + n,
        `<i>${'ABC'[n]}</i><span>${clean(Array.isArray(opt) ? opt[0] : opt)}</span>${ic(n === d[type] ? 'check' : 'arrow', 16)}`,
        'wordOption',
        'data-part="' + type + '"',
      ),
    )
    .join('')}</div>
    <p class="studioFeedback" role="status"></p>`;
}

function showChallenge(topic, d, lead) {
  const i = state.focus,
    l = editorialChecks[i];
  const n = d.view ?? d.lead;
  if (!d.seen.includes(n)) d.seen.push(n);
  const ready = d.seen.length === 2,
    supported = typeof lead.reasons[d.reason] === 'string';
  save();
  stage.innerHTML = `<section class="atelier editScene evidenceChallenge">
    ${studioNav('limit', 'Cambia limite', 4)}
    <div class="editingDesk">
      <div class="deskArt">
        <article class="proofSheet readingLeaf">
          <div class="readingTabs">${l.tabs
            .map((name, v) =>
              b(
                'inspectLead:' + v,
                (d.seen.includes(v) ? ic('check', 16) : '0' + (v + 1)) + ' ' + name,
                '',
                'aria-pressed="' + (v === n) + '"',
              ),
            )
            .join('')}</div>
          ${readingPane(n)}
        </article>
      </div>
      <div class="deskChoices">
        <div class="over">04 &nbsp; / &nbsp; Un visitatore chiede</div>
        <h2>${lead.challenge}</h2>
        <div class="finishedCopy"><strong>${clean(lead.lines[d.line])}</strong> ${clean(lead.limits[d.limit])}</div>
        ${
          !ready
            ? `<p>Prima di rispondere, confronta la didascalia con l’altra vista.</p>
         ${b('inspectLead:' + (1 - n), 'Confronta con ' + l.tabs[1 - n].toLowerCase() + ' ' + ic('arrow', 18), 'brass studioNext')}`
            : supported
              ? `<p class="chosenReason">${ic('check', 18)}<span>${clean(lead.reasons[d.reason])}</span></p>
          <div class="readyActions">${b('strikeSeal', ic('award', 18) + ' Conferma il confronto', 'brass studioNext') + b('retryReason', 'Cambia risposta', 'plain')}</div>
          <small>Il timbro attesta il confronto. Il museo ha fornito i testi.</small>`
              : '<p>Quale risposta puoi sostenere con queste fonti?</p>' +
                studioOptions('reason', lead.reasons, d)
        }
      </div>
    </div></section>`;
  studioFocus();
}
function chooseWords(k) {
  const d = composition(),
    lead = labelStories[state.focus].choices[d.lead];
  const type = { line: 'line', limit: 'limit', proof: 'reason' }[state.studioPage];
  if (!lead || !type || (type === 'reason' && d.seen.length !== 2)) return;
  const item = lead[type + 's'][k];
  if (!item) return;
  d.attempts.push({ source: lead.source, view: d.lead, type, option: k, accepted: typeof item === 'string' });
  if (Array.isArray(item)) {
    const msg = $('.studioFeedback'),
      btn = $$('.wordOption')[k];
    msg.textContent = item[1];
    btn.classList.add('retryLine');
    if (btn.matches('button:last-of-type')) btn.before(msg);
    else btn.after(msg);
    msg.scrollIntoView({ block: 'nearest' });
    save();
    fx('miss');
    return;
  }
  if (type !== 'reason' && d[type] !== k) {
    delete d.reason;
    d.seen = [];
    delete d.view;
  }
  d[type] = k;

  fx('yes');
  visitStudio(type === 'line' ? 'limit' : 'proof');
}
function sealComposition() {
  if (state.printed || next() !== 4 || state.studioPage !== 'proof' || phase !== 'curate') return;
  const i = state.focus,
    d = composition(),
    lead = labelStories[i].choices[d.lead],
    l = editorialChecks[i];
  if (!lead || ![0, 1].every((n) => d.seen.includes(n))) return;
  const text = lead.lines[d.line],
    limit = lead.limits[d.limit],
    reason = lead.reasons[d.reason];
  if (
    ![text, limit, reason].every((t) => typeof t === 'string') ||
    editorialConcern(text) ||
    editorialConcern(limit)
  )
    return;
  state.finalLabel = {
    focus: i,
    guided: true,
    text,
    limit,
    reason,
    cite: lead.source,
    refs: [...l.refs],
    views: d.seen.map((n) => l.tabs[n]),
    lead: lead.title,
    attempts: [...d.attempts],
  };
  state.pending = null;
  state.printed = true;
  state.where = 4;
  save();
  revealSeal();
}
function studioAction(act, k) {
  if (act === 'guidedRoute' && (phase === 'write' || phase === 'defend' || phase === 'print')) {
    if (lib.open) lib.close();
    defenceSession = null;
    const d = composition();
    visitStudio(
      phase === 'print' ? 'stories' : d.lead == null ? 'source' : d.line == null ? 'line' : 'limit',
    );
    return true;
  }
  if (act === 'practiceAgain' && labelPreview && state.printed) {
    state = initial();
    state.where = 4;
    state.studioPage = 'stories';
    wall();
    return true;
  }
  if (phase !== 'curate' || state.printed) return false;
  switch (act) {
    case 'story': {
      state.focus = +k;
      const d = composition();
      visitStudio(d.lead == null ? 'source' : d.line == null ? 'line' : d.limit == null ? 'limit' : 'proof');
      break;
    }
    case 'backStudio':
      visitStudio(k);
      break;
    case 'ownLabel': {
      const fromChoices = state.studioPage !== 'stories';
      state.studioPage = 'own';
      save();
      wall();
      if (fromChoices && !validSource(state.focus)) citationTest();
      break;
    }
    case 'lead': {
      const d = composition();
      if (d.lead !== +k) state.compositions[state.focus] = { lead: +k, attempts: d.attempts, seen: [] };
      visitStudio('line');
      break;
    }
    case 'wording':
      chooseWords(+k);
      break;
    case 'inspectLead': {
      const d = composition();
      d.view = +k;
      visitStudio('proof');
      break;
    }
    case 'retryReason':
      delete composition().reason;
      visitStudio('proof');
      break;
    case 'strikeSeal':
      sealComposition();
      break;
    default:
      return false;
  }
  return true;
}
