/* Per-screen catalogue. IDs come from sources/catalogue. Keep the live album's
   files, thumbnails, citations and web links together, including offline. */
(() => {
  'use strict';
  const T = window.Trail;
  const xml = (s) =>
    String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  function catalogue(ctx) {
    const { t } = ctx;
    const lang = T.language.audio(ctx.lang);
    const items = T.records(ctx);
    const pd = t('Public domain', 'Pubblico dominio');
    const us = t('Public domain in the US', 'Pubblico dominio negli Stati Uniti');
    const scan = t('Printed page', 'Pagina a stampa');
    const print = t('Illustration', 'Illustrazione');
    const photo = t('Photograph', 'Fotografia');
    const face = t('Portrait', 'Ritratto');
    const report = t('Jury report', 'Rapporto della giuria');
    const official = 'Smithsonian Libraries · Internet Archive';
    const book = 'Library of Congress · Internet Archive';
    const add = (key, id, kind, collection, rights, detail) => {
      Object.assign(items[key], { id, kind, collection, rights, detail: detail || items[key].detail });
    };
    const jury = (key, detail) => add(key, 'S3-p232', report, official, pd, detail);
    jury('farm');jury('rule');add('tilt','S5-p48',scan,book,pd);
    jury(
      'medal',
      t(
        'McCormick’s reaper earned the Council Medal. The jury was checking whether each machine deserved one.',
        'La mietitrice di McCormick vinse la medaglia del Consiglio. La giuria valutava se ogni macchina ne meritasse una.',
      ),
    );
    jury(
      'clog',
      t(
        'Pusey wrote that Hussey’s reaper sometimes jammed. He gives no first-hand account from the operators.',
        'Pusey scrisse che la mietitrice di Hussey a volte si bloccava. Manca il racconto diretto degli operatori.',
      ),
    );
    jury(
      'later',
      t(
        'Thompson told Pusey that Hussey fixed a similar problem at another test. That leaves the earlier jam open to question.',
        'Thompson riferì a Pusey che Hussey risolse un problema simile in un’altra prova. La causa del blocco precedente resta incerta.',
      ),
    );
    jury(
      'opinion',
      t(
        'Pusey thought Hussey deserved a medal too. His personal view left the award unchanged.',
        'Per Pusey anche Hussey meritava una medaglia. Il suo parere personale lasciò invariato il verdetto.',
      ),
    );
    jury(
      'both',
      t(
        'Pusey praised both machines. He described different uses for them.',
        'Pusey apprezzava entrambe le macchine e ne descrisse usi diversi.',
      ),
    );
    add(
      'farmer',
      'S3-chain',
      report,
      official + ' · 1852',
      pd,
      t(
        'A farmer tried the machine. Thompson passed the news to Pusey, who wrote it down.',
        'Un agricoltore provò la macchina. Thompson riferì la notizia a Pusey, che la mise per iscritto.',
      ),
    );
    add(
      'clayton',
      'S3-p242',
      report,
      official + ' · 1852',
      pd,
      t(
        'This prize was for making tiles. Look for number 47 in the award table.',
        'Questo premio riguardava le tegole. Cerca il numero 47 nella tabella dei premi.',
      ),
    );
    add(
      'tiles',
      'S2-p369',
      print,
      official + ' · 1851',
      pd,
      t(
        'Clayton’s machine made building materials. Compare entry 47 with the prize list.',
        'Il macchinario di Clayton produceva materiali da costruzione. Confronta la voce 47 con i premi.',
      ),
    );
    add('mccormick', 'S3-p231', scan, official, pd);
    add(
      'defence',
      'S5-p48',
      scan,
      book,
      pd,
      t(
        'Hussey blamed the setup while he was away. This is his side of the story.',
        'Hussey attribuì il blocco alla regolazione in sua assenza. È la sua versione dei fatti.',
      ),
    );
    add(
      'signature',
      'S5-p49',
      scan,
      book,
      pd,
      t(
        'The printed name and date tell us when Hussey signed his account. The book was printed again later.',
        'Nome e data a stampa indicano quando Hussey firmò il racconto. Il libro fu ristampato più tardi.',
      ),
    );
    add(
      'reprint',
      'S5-title',
      scan,
      book,
      pd,
      t(
        'Look for two dates. The copy on screen is the 1897 reprint of an 1854 book.',
        'Cerca due date. La copia sullo schermo è una ristampa del 1897 di un libro del 1854.',
      ),
    );
    add(
      'portrait',
      'S5-portrait',
      face,
      'Library of Congress · 45052393',
      pd,
      t(
        'The portrait is at the front of the book. Its publication date tells us about this copy.',
        'Il ritratto si trova all’inizio del libro. La data di pubblicazione riguarda questa copia.',
      ),
    );
    add(
      'bronte',
      'S6-p425',
      t('Printed letter', 'Lettera a stampa'),
      'Internet Archive',
      us,
      t(
        'Brontë describes a visit to the palace. This printed copy tells us how she felt there.',
        'Brontë racconta una visita al palazzo. La copia a stampa ci fa capire cosa provò.',
      ),
    );
    add(
      'fieldPrint',
      'X5-jpg',
      print,
      'Wikimedia Commons',
      us,
      t(
        'Can you spot the horses and driver? The print cannot tell us who drove at the 1851 tests.',
        'Vedi i cavalli e il conducente? La stampa non dice chi guidò alle prove del 1851.',
      ),
    );
    add(
      'hall',
      'X1-print',
      print,
      'The Met · 384432',
      pd,
      t(
        'Two artists pictured the hall. Compare their view with a photograph of the transept.',
        'Due artisti raffigurarono il salone. Confronta questa veduta con una foto del transetto.',
      ),
    );
    add(
      'hallPrint',
      'S4-print',
      print,
      'Library of Congress · 2014648401',
      t('No known restrictions on publication', 'Nessuna restrizione nota alla pubblicazione'),
      t(
        'Around 1851. The artist is unknown. This view gives no exact location for the reapers.',
        'Circa 1851. Autore ignoto. La veduta non mostra la posizione precisa delle mietitrici.',
      ),
    );
    add(
      'exterior',
      'S7-jpg',
      photo,
      'Wikimedia Commons',
      us,
      t(
        'This is the north-west corner in Hyde Park, London. Collections disagree about who took this picture.',
        'È l’angolo nordovest a Hyde Park, Londra. Le collezioni non concordano su chi scattò la foto.',
      ),
    );
    add(
      'interior',
      'S8-jpg',
      photo,
      'The Met · 263303',
      pd,
      t(
        'The Met credits Hugh Owen and printer Nicolaas Henneman. The tree and fountain show the hall. The trials took place in fields.',
        'Il Met indica Hugh Owen e lo stampatore Nicolaas Henneman. L’albero e la fontana mostrano il salone. Le prove si svolsero nei campi.',
      ),
    );
    add(
      'harvest',
      'S9-jpg',
      photo,
      'Yorkshire Museum · Wikimedia Commons',
      'Public Domain Mark 1.0',
      t(
        'Sydney Harold Smith or his team photographed this later harvest. The maker of the machine is unknown.',
        'Sydney Harold Smith o i suoi collaboratori fotografarono questa mietitura successiva. Il costruttore della macchina è ignoto.',
      ),
    );
    const portraits = {
      puseyFace: [
        'opinion',
        'X2-portrait',
        'Philip Pusey',
        'Wellcome Collection · bg9f3tp4',
        t(
          'Portrait in a 1900 volume by Sir Ernest Clarke, image 2. Artist and original date unknown.',
          'Ritratto in un volume del 1900 di Sir Ernest Clarke, immagine 2. Autore e data originale ignoti.',
        ),
      ],
      mccormickFace: [
        'mccormick',
        'X3-portrait',
        'Cyrus McCormick',
        'Library of Congress · LC-USZ62-27710',
        t('Engraving by George Smillie. Date unknown.', 'Incisione di George Smillie. Data ignota.'),
      ],
      bronteFace: [
        'bronte',
        'S6-portrait',
        'Charlotte Brontë',
        'Internet Archive · n3',
        t(
          'Frontispiece, 1896, after George Richmond’s 1850 portrait.',
          'Ritratto in apertura del volume del 1896, tratto da quello di George Richmond del 1850.',
        ),
      ],
    };
    for (const [key, [source, id, name, where, citation]] of Object.entries(portraits)) {
      const reader = items[source].reader;
      items[key] = {
        title: name + ' · ' + face,
        image: reader.portrait,
        url: reader.imageSource,
        citation,
      };
      add(
        key,
        id,
        face,
        where,
        key === 'bronteFace' ? us : pd,
        t(
          'The oval frame is ours. Any voice you hear is a modern reading.',
          'La cornice ovale è nostra. Le voci che ascolti sono letture moderne.',
        ),
      );
    }
    const archive = Object.keys(items);
    const art = t('AI illustration', 'Illustrazione con IA');
    const design = t('Game design', 'Progetto di gioco');
    const made = (
      key,
      id,
      kind,
      title,
      detail,
      image,
      url,
      citation = 'Beyond the Medal · Digital Heritage',
    ) => {
      items[key] = {
        title,
        detail,
        kind,
        id,
        citation: citation + ' · ' + t('2026 edition', 'Edizione 2026'),
        image: image && 'art/' + image,
        url,
        created: true,
      };
    };
    made(
      'niko',
      'A1 · A2',
      art,
      'Niko & Mira',
      t(
        'Our fox and museum guide are fictional. We used ImageGen for their portraits and poses.',
        'La volpe e la guida sono personaggi di fantasia. Abbiamo usato ImageGen per ritratti e pose.',
      ),
      'trail-niko.webp',
    );
    made(
      'cover',
      'A4',
      art,
      t('The illustrated cover', 'La copertina illustrata'),
      t(
        'We imagined this view with ImageGen. Compare it with the photograph of the real Crystal Palace.',
        'Abbiamo immaginato questa scena con ImageGen. Confrontala con la foto del vero Palazzo di Cristallo.',
      ),
      'cover.webp',
    );
    made(
      'jobs',
      'A4',
      art,
      t('The three detectives', 'I tre detective'),
      t(
        'The jobs and special powers are invented. We illustrated each one with ImageGen.',
        'I ruoli e i poteri speciali sono inventati. Abbiamo illustrato ciascuno con ImageGen.',
      ),
      'role-archivist.webp',
    );
    made(
      'mapArt',
      'A4',
      art,
      t('The museum map', 'La mappa del museo'),
      t(
        'ImageGen helped us draw an imaginary route. Real exhibitions had different floor plans.',
        'ImageGen ci ha aiutato a disegnare un percorso immaginario. Le vere mostre avevano altre planimetrie.',
      ),
      'expedition-map.webp',
    );
    made(
      'desk',
      'A4 · G1',
      design,
      t('The archive and press', 'L’archivio e la stampa'),
      t(
        'We placed real scans on an illustrated desk. The lens, sparks, tracks and gold marks are game tools.',
        'Abbiamo appoggiato vere scansioni su un tavolo illustrato. Lente, scintille, binari e segni dorati sono strumenti del gioco.',
      ),
      'archive-desk.webp',
    );
    made(
      'cards',
      'A3',
      art,
      t('The six clue cards', 'Le sei carte'),
      t(
        'We used ImageGen to illustrate clues. The gold medal is a game symbol. The printed report records the award.',
        'Abbiamo illustrato gli indizi con ImageGen. La medaglia dorata è un simbolo del gioco. Il premio è documentato nel rapporto.',
      ),
      'prop-medal.webp',
    );
    made(
      'farmLetters',
      'G1 · S3-p232',
      design,
      window.Trail.ui("The two farm letters"),
      window.Trail.ui("We invented Mill Farm, Hill Farm and their letters. Their harvests come from two examples Philip Pusey compared on page 232 of the jury report."),
      'mill-letter.svg',
    );
    made(
      'model',
      'G1',
      t('Simulation', 'Simulazione'),
      t('The reaper model', 'La mietitrice in miniatura'),
      t(
        'The cart illustrates Hussey’s explanation. Its movement is invented. Pusey’s two recommendations come from the end of the left column on page 232.',
        'Abbiamo disegnato e programmato il modello. Cambiare una sola impostazione aiuta a verificare un’idea. I conteggi dei blocchi sono inventati.',
      ),
    );
    made(
      'camera',
      'G1 · S9-jpg',
      design,
      t('Three frames, one photo', 'Tre inquadrature, una foto'),
      t(
        'We chose three crops of the same photograph. A narrower view can hide people. The whole photo stays in the album.',
        'Abbiamo scelto tre ritagli della stessa foto. Una vista più stretta può nascondere le persone. L’album conserva la foto intera.',
      ),
    );
    made(
      'school',
      'A4',
      art,
      t('The trophy and the team', 'La coppa e la squadra'),
      t(
        'We used ImageGen to create this imaginary school. What does the trophy leave out of the picture?',
        'Abbiamo creato questa scuola immaginaria con ImageGen. Che cosa manca nella foto della coppa?',
      ),
      'school.webp',
    );
    made(
      'edition',
      'G2 · G3',
      design,
      t('Your edition', 'La tua edizione'),
      t(
        'You select the clues and the angle. We wrote the possible captions. The record keeps your choices with the sources.',
        'Scegli gli indizi e il punto di vista. Abbiamo scritto le possibili didascalie. La scheda conserva le tue scelte insieme alle fonti.',
      ),
    );
    made(
      'movie',
      'F-' + lang,
      t('Modern film', 'Film moderno'),
      t('The closing film', 'Il film finale'),
      t(
        'We animated still pictures and scans, then added highlights, voices and music. The camera moves were made for this game.',
        'Abbiamo animato foto e scansioni e aggiunto evidenziazioni, voci e musica. I movimenti di camera sono stati creati per il gioco.',
      ),
    );
    made(
      'fileCheck',
      'S9-jpg · F-' + lang,
      t('Preserving a file', 'Conservare un file'),
      t('Same photo, different code?', 'Stessa foto, codice diverso?'),
      t(
        'We changed one byte in a test copy. The film shows the first eight characters of each file’s SHA-256 code. Compare the full codes to check a copy. To date the photo, read the museum record.',
        'Abbiamo cambiato un byte in una copia di prova. Il film mostra i primi otto caratteri dei codici SHA-256. Confronta i codici interi per verificare la copia. Per la data, leggi la scheda del museo.',
      ),
      'history/field-1900-1912.jpg',
      null,
      'Yorkshire Museum · YORYM S79',
    );
    const piper = !['en', 'it'].includes(lang);
    const persian = lang === 'fa';
    made(
      'voices',
      'V1-' + lang,
      t('Voices and readings', 'Voci e letture'),
      t('Who is speaking?', 'Chi parla?'),
      t(
        'Niko, Mira and the modern readings use synthetic voices. Open the album to compare a reading with the printed page.',
        'I brani storici sono letture moderne. Apri l’album per confrontare le parole con la pagina stampata. La traduzione italiana è nostra.',
      ),
      null,
      persian ? 'https://huggingface.co/mehdi-hf/tiny-ava' : piper ? 'https://huggingface.co/rhasspy/piper-voices/tree/main/' + lang : 'https://huggingface.co/hexgrad/Kokoro-82M',
      persian ? 'Beyond the Medal · tiny-ava v2 + Piper' : piper ? 'Beyond the Medal · Piper 1.9.1' : 'Beyond the Medal · Kokoro v1.0',
    );
    items.voices.sourceLabel = persian ? 'tiny-ava' : piper ? 'Piper' : 'Kokoro';
    if (piper) items.voices.credits = 'audio/trail/DUBS.md';
    made(
      'music',
      'M1 · M2',
      t('Original score', 'Musica originale'),
      t('Music and effects', 'Musica ed effetti'),
      t(
        'Our project created two pieces with AI assistance, using VSCO 2 CE instrument samples. The game makes the clicks and chimes.',
        'Abbiamo creato due brani con l’aiuto dell’IA usando campioni strumentali VSCO 2 CE. Il gioco genera i clic e i tintinnii.',
      ),
      null,
      'https://github.com/sgossner/VSCO-2-CE/tree/440300901dfe9275fd84e0b7763af1f8443ae62e',
      'VSCO 2 CE · Sam Gossner & Simon Dalzell · CC0',
    );
    made(
      'type',
      'A5',
      design,
      t('Letters and icons', 'Caratteri e icone'),
      t(
        'The game uses DM Sans, Gloock and Vazirmatn fonts and Lucide icons. These help you read the story and find your way.',
        'Il gioco usa i caratteri DM Sans, Gloock e Vazirmatn e le icone Lucide per leggere la storia e orientarti.',
      ),
      null,
      null,
      'DM Sans · Gloock · Vazirmatn · OFL 1.1 · Lucide / Feather · ISC / MIT',
    );
    const workshop = Object.keys(items).filter((id) => items[id].created);
    return { items, archive, workshop };
  }

  // Read the current display, including changes made without a route change.
  function here(ctx, view) {
    const { root, run } = ctx;
    const rooms = run?.rooms || {},
      done = run?.done || {},
      wall = done.wall;
    function edition(record) {
      if (!record) return ['edition'];
      return [...T.recordData(ctx, record).source.map((r) => r.key), 'edition', 'cards'];
    }
    const proof = done.jury?.lead;
    switch (view) {
      case 'title':
        return ['cover', 'niko', 'exterior', 'medal'];
      case 'letters':return ['farmLetters','farm','medal','model'];
      case 'roles':
        return ['jobs', 'niko', 'medal', 'clog'];
      case 'map':
        return ['exterior', 'mapArt', 'harvest', 'niko', ...(run.reward === 'field' ? ['defence', 'portrait'] :
          run.reward === 'archive' ? ['signature'] : run.reward === 'jury' ? ['puseyFace'] : []), ...(done.wall ? ['medal'] : [])];
      case 'archive':
        return ['defence', 'clog', 'signature', 'reprint', 'portrait', 'puseyFace', 'desk'];
      case 'field':
        return ['tilt','farm','farmLetters','model','defence','clog','fieldPrint'];
      case 'jury':
        return rooms.jury?.printed
          ? ['rule','medal','clog','opinion','later','defence','portrait','farmer', 'puseyFace', 'mccormickFace', 'mccormick', 'desk']
          : ['rule','medal','clog','opinion','later'];
      case 'lens':
        return ['harvest', 'camera'];
      case 'album': {
        const page = root.querySelector('.tc-index select')?.value;
        return [
          page,
          { mccormick: 'mccormickFace', bronte: 'bronteFace', opinion: 'puseyFace', both: 'puseyFace' }[
            page
          ],
          'voices',
        ];
      }
      case 'reward':
        return run.reward === 'archive'
          ? ['signature', 'reprint', 'defence', 'clog', 'portrait']
          : run.reward === 'field'
            ? ['farm','tilt','model','defence','fieldPrint']
            : proof === 'opinion'
              ? ['opinion', 'puseyFace', 'medal', 'defence']
              : ['later', 'defence', 'farmer', 'puseyFace'];
      case 'studio': {
        const card = root.querySelector('[data-print-station][aria-pressed=true]')?.dataset.printStation;
        if (card === 'wall') return edition(wall);
        if (card === 'archive') return ['signature', 'reprint', done.archive?.first, 'edition'];
        if (card === 'field')
          return ['farm', 'tilt', rooms.lens?.kept && 'harvest', 'model', 'edition'];
        if (card === 'jury') return [proof, 'later', 'opinion', 'edition'];
        return ['edition', 'cards'];
      }
      case 'wall': {
        const state = rooms.wall || {};
        return [
          state.pending,
          'mccormick', 'mccormickFace',
          state.added,
          ...(state.cards || []),
          state.removed,
          'medal',
          'defence',
          'clog',
          'later',
          'opinion',
          'farm','harvest','tilt',
          'cards',
          state.power &&
            { archivist: 'signature', designer: 'bronte', investigator: done.field ? 'model' : 'farmer' }[
              ctx.role
            ],
        ];
      }
      case 'film': {
        const time = root.querySelector('video')?.currentTime ?? rooms.film?.time ?? 0;
        const frame = T.reel.filter((r) => r[0] <= time).pop() || T.reel[0];
        const shown =
          {
            medal: ['mccormickFace', 'portrait', 'clog'],
            hall: ['bronte','bronteFace','interior'],
            view: ['puseyFace'],
            defence: ['portrait'],
            copies: ['fileCheck', 'camera'],
            missing: ['defence', 'later'],
            horses: ['hall'],
            palace: ['cards'],
            harvest: ['camera'],
            crop: ['camera'],
            choices: ['camera', 'edition'],
            keep: ['edition'],
            dates: ['reprint'],
            repair: ['farmer'],
            change: [...(wall?.cards || []), 'cards'],
          }[frame[1]] || [];
        return [
          frame[1] === 'change' ? wall?.added : frame[2],
          ...shown,
          'movie',
          'hall',
          ...T.reel.map((r) => r[2]),
          'mccormickFace',
          'puseyFace',
          'portrait',
          'clog',
          'reprint',
          'cards',
          'desk',
        ];
      }
      case 'coda':
        return [
          T.editions.theme(wall, ctx.t).page,
          { winner: 'mccormickFace', history: 'puseyFace', inventor: 'portrait' }[T.editions.angleOf(wall)],
          ...edition(wall),
        ];
      case 'record': {
        const angle = root.querySelector('[data-kept][aria-pressed=true]')?.dataset.kept;
        return edition(angle === T.editions.angleOf(wall) ? wall : run.editions?.[angle] || wall);
      }
      case 'front':
        return edition(wall);
      case 'school':
        return ['school', 'medal', 'camera'];
      default:
        return ['niko', 'medal'];
    }
  }

  function hold(ctx) {
    const pause = document.querySelector('#dock:not([hidden]) #pause');
    let resume;
    if (pause?.getAttribute('aria-label') === ctx.t('Pause', 'Pausa')) {
      pause.click();
      // The control is replaced on every new cue. Only resume this one.
      resume = document.getElementById('pause');
    }
    const video = ctx.root.querySelector('video');
    const running = video && !video.paused && !video.ended;
    if (running) video.pause();
    return () => {
      if (resume?.isConnected) resume.click();
      if (running && video.isConnected && !video.ended) video.play().catch(() => {});
    };
  }

  T.sourceDesk = (ctx, view, trigger) => {
    const existing = document.getElementById('source-desk');
    if (existing) return existing;
    const { t, icon } = ctx;
    const { items, archive, workshop } = catalogue(ctx);
    const groups = {
      scene: [
        ...new Set(
          [...here(ctx, view), 'niko', 'voices', 'music'].filter((id) => Object.hasOwn(items, id)),
        ),
      ],
      archive,
      workshop,
    };
    const labels = {
      scene: t('Here', 'Qui'),
      archive: t('All sources', 'Tutte le fonti'),
      workshop: t('Making the game', 'Dietro il gioco'),
    };
    const back = t('Close sources', 'Chiudi le fonti');
    const d = document.createElement('dialog');
    d.id = 'source-desk';
    d.setAttribute('aria-labelledby', 'sd-heading');
    d.innerHTML = `<header><h2 id="sd-heading">${icon('book')} ${t('Sources', 'Fonti')}</h2>
      <button id="sd-close" aria-label="${back}" title="${back}" autofocus>${icon('close')}</button></header>
      <div class="sd-modes">${Object.keys(labels)
        .map((id) => `<button data-scope="${id}">${labels[id]}</button>`)
        .join('')}</div>
      <div class="sd-nav">
        <button id="sd-prev" aria-label="${t('Previous source', 'Fonte precedente')}">${icon('arrow')}</button>
        <select id="sd-index" aria-label="${t('Choose a source', 'Scegli una fonte')}"></select>
        <button id="sd-next" aria-label="${t('Next source', 'Fonte successiva')}">${icon('arrow')}</button>
      </div>
      <article id="sd-card" tabindex="0" aria-live="polite" aria-atomic="true"></article>
      <footer>${t('Web links need internet. Your place in the game is safe.', 'I siti richiedono internet. Il gioco ti aspetta qui.')}</footer>`;
    const $ = (s) => d.querySelector(s),
      index = $('#sd-index'),
      card = $('#sd-card');
    const modes = [...d.querySelectorAll('[data-scope]')];
    const site = (url, label, klass) =>
      `<a class="${klass}" href="${xml(url)}" target="_blank" rel="noopener noreferrer">${xml(label)} ↗</a>`;
    const stamp = (key) =>
      ({
        model: 'wheat',
        camera: 'photo',
        voices: 'ear',
        music: 'speak',
        movie: 'play',
        edition: 'book',
        type: 'quill',
      })[key] || 'book';
    function draw() {
      const key = index.value,
        entry = items[key];
      const { id, title, kind, detail, image, url, citation, rights, collection, created } = entry;
      const visual = entry.crop
        ? `<svg role="img" aria-label="${xml(title)}" viewBox="${entry.crop.join(' ')}"><image width="${entry.size[0]}" height="${entry.size[1]}" href="${xml(image)}"/></svg>`
        : image
          ? `<img src="${xml(image)}" alt="${xml(entry.photoAlt || title)}">`
          : icon(stamp(key));
      const official = t('Open original', 'Apri la fonte');
      const action = url
        ? site(url, entry.sourceLabel || (key === 'music' ? 'VSCO 2 CE' : official), 'sd-origin')
        : '';
      const credits = entry.credits ? site(entry.credits, t('Sources', 'Fonti'), 'sd-local') : '';
      const alt = image ? site(image, t('Local image', 'Immagine locale'), 'sd-local') : '';
      const extra =
        key === 'exterior'
          ? site(
              'https://albert.rct.uk/collections/photographs-collection/exhibitions-and-records-of-works-of-art/crystal-palace-during-the-great-exhibition-1851-view-of-north-west-corner-of-the-building',
              'Royal Collection',
              'sd-local',
            )
          : '';
      const notices =
        key === 'type'
          ? [
              ['art/LICENSE-dm-sans.txt', 'DM Sans'],
              ['art/LICENSE-gloock.txt', 'Gloock'],
              ['vendor/LICENSE-lucide.txt', 'Lucide'],
            ]
              .map(([href, name]) => site(href, name, 'sd-local'))
              .join('')
          : '';
      const crop =
        entry.crop ||
        (key === 'harvest' &&
          view === 'lens' &&
          T.lensPhoto(ctx.run.rooms.lens?.frame || 'machine', t)?.crop);
      card.dataset.sourceKey = key;
      card.dataset.catalogue = id;
      card.innerHTML = `<div class="sd-art${created ? ' sd-new' : ''}">${visual}</div>
        <div class="sd-copy">
          <small><b>${xml(kind)}</b> · ${xml(id)}</small>
          <h3>${xml(title)}</h3>
          <p>${xml(detail)}</p>
          <p class="sd-credit">${xml(citation)}</p>
          ${collection ? `<span class="sd-rights">${xml(collection)} · ${xml(rights)}</span>` : ''}
          ${crop ? `<span class="sd-rights">${t('Crop', 'Ritaglio')} · x, y, ${t('width, height', 'larghezza, altezza')} · ${crop.join(', ')} px</span>` : ''}
          <div class="sd-links">${action}${credits}${alt}${extra}${notices}</div>
        </div>`;
      card.scrollTop = 0;
    }
    function choose(group) {
      modes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.scope === group)));
      const keys = groups[group];
      index.replaceChildren(
        ...keys.map((key, i) => new Option(`${i + 1}/${keys.length}  ·  ${items[key].title}`, key)),
      );
      draw();
    }
    function move(step) {
      index.selectedIndex = (index.selectedIndex + step + index.length) % index.length;
      draw();
    }
    modes.forEach((b) => (b.onclick = () => choose(b.dataset.scope)));
    index.onchange = draw;
    $('#sd-prev').onclick = () => move(-1);
    $('#sd-next').onclick = () => move(1);
    choose('scene');
    const resume = hold(ctx);
    const close = () => d.close();
    d.onkeydown = (e) => {
      e.stopPropagation();
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.target !== index && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        move(e.key === 'ArrowLeft' ? -1 : 1);
      }
    };
    $('#sd-close').onclick = close;
    d.onclick = (e) => {
      if (e.target !== d) return;
      const rect = d.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      )
        close();
    };
    d.onclose = () => {
      d.remove();
      resume();
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
    (document.fullscreenElement || document.body).append(d);
    d.showModal();
    return d;
  };
})();
