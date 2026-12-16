/* Museum records are available without stamps. A stamp unlocks a personal print.
   The trial model and all visitor comments are identified separately from the page. */
(function () {
  'use strict';
  const { line } = window.Trail;
  line(
    'album-turn',
    'Use the arrows to turn the page. Tap the picture to look closer.',
    'Usa le frecce per girare pagina. Tocca l’immagine per guardarla da vicino.',
    'mira',
  );
  line(
    'album-voices',
    'These old pages have new voices. Listen to a reading.',
    'Queste vecchie pagine hanno voci nuove. Ascolta una lettura.',
    'mira',
  );
  line(
    'album-hall',
    'Look up! This picture shows the inside of the Crystal Palace.',
    'Guarda in alto! Questa immagine mostra l’interno del Palazzo di Cristallo.',
    'mira',
  );
  line(
    'album-ad',
    'This print shows a reaper. What can we tell about the people using it?',
    'Questa stampa mostra una mietitrice. Cosa sappiamo di chi la usa?',
    'mira',
  );
  line(
    'album-face',
    'Here is a picture of Hussey from the book about reapers.',
    'Ecco un ritratto di Hussey nel libro sulle mietitrici.',
    'mira',
  );
  line(
    'album-machine',
    'A drawing can show the parts. Can it tell us how well they worked?',
    'Un disegno può mostrare i pezzi. Può dirci quanto funzionavano bene?',
    'mira',
  );
  line('studio-lock', 'First, collect a stamp on the map!', 'Prima raccogli un timbro sulla mappa!', 'mira');
  line(
    'studio-press',
    'Use one token to print this card. Extra copies are free!',
    'Usa un gettone per stampare questa cartolina. Le altre copie sono gratis!',
    'mira',
  );
  line(
    'studio-save',
    'Take your card home! Tap the arrow to save it.',
    'Porta a casa la cartolina! Tocca la freccia per salvarla.',
    'mira',
  );

  const xml = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c],
    );
  const link = (url, label) =>
    `<a href="${xml(url)}" target="_blank" rel="noopener noreferrer">${xml(label)} ↗</a>`;

  // Rectangles use the pixels of the local scan. See evidence.md §§4.1–4.5.
  // Pusey’s later account and his view on the award are distinct readings.
  function records({ t, lang }) {
    const { sources } = window.MuseumAlbum;
    const cast = window.ExpeditionCast;
    const evidence = window.ExpeditionEvidence;
    const edition = t('Reports by the Juries, Class IX', 'Reports by the Juries, classe IX');
    const page = t('Philip Pusey, jury report', 'Philip Pusey, rapporto della giuria');
    const report = `${edition}, 1852, p. 232`;
    const part = (title, voice, y, height, detail, reader) => ({
      title,
      voice,
      image: sources.jury[0],
      url: sources.jury[1],
      citation: `Philip Pusey · ${report} · ${t('left column', 'colonna sinistra')}`,
      ref: `${page}, p. 232`,
      reader,
      detail,
      crop: [90, y, 627, height],
      size: [1400, 2187],
    });
    function desk(id, ref) {
      const item = evidence[id];
      return {
        title: t(item.title.en, item.title.it),
        image: item.image,
        url: item.url,
        citation: t(item.credit.en, item.credit.it),
        ref,
        voice: item.voice,
      };
    }
    function other(id, voice) {
      const [image, url, en, it, enCredit, itCredit] = sources[id];
      const title = t(en, it);
      return { title, image, url, voice, ref: title, citation: t(enCredit, itCredit) };
    }
    return {
      medal: part(
        t('The medal', 'La medaglia'),
        'card-medal',
        976,
        301,
        t(
          'The jury tested whether each reaper was good enough for a medal.',
          'La giuria verificò se ogni mietitrice meritasse una medaglia.',
        ),
      ),
      clog: part(
        t('The jam', 'Il blocco'),
        'card-clog',
        1130,
        144,
        t('Pusey reports the jam. Why did it happen?', 'Pusey racconta il blocco. Perché accadde?'),
      ),
      defence: {
        ...other('statement', 'card-defence'),
        crop: [86, 800, 1026, 215],
        size: [1196, 1920],
        citation: t(
          'Obed Hussey, A Brief Narrative, p. 48. Statement dated 1852, reprinted 1897.',
          'Obed Hussey, A Brief Narrative, p. 48. Testimonianza del 1852, ristampata nel 1897.',
        ),
        detail: t(
          'Only Hussey gives his side here. The operators’ own words are missing.',
          'Qui leggiamo la versione di Hussey. Mancano le parole di chi guidava la macchina.',
        ),
        ref: t('Hussey’s account, p. 48', 'Racconto di Hussey, p. 48'),
      },
      signature: desk('signature', t('Hussey’s date, p. 49', 'Data di Hussey, p. 49')),
      reprint: desk('reprint', t('1897 title page', 'Frontespizio del 1897')),
      later: part(
        t('A later fix', 'Una riparazione successiva'),
        'later',
        1274,
        239,
        t(
          'Thompson passed this story to Pusey. It gives us a possible cause for the earlier jam.',
          'Thompson lo raccontò a Pusey. È un indizio su una possibile causa del blocco precedente.',
        ),
      ),
      farmer: desk('laterTrial', `${page}, p. 232`),
      opinion: part(
        t('Pusey’s opinion', 'Il parere di Pusey'),
        'quest-pusey',
        1488,
        94,
        t(
          'Pusey’s personal view left the jury’s award unchanged.',
          'Il parere personale di Pusey non cambiò la decisione della giuria.',
        ),
        cast.pusey,
      ),
      farm: part(window.Trail.ui("Two farms"), 'farm-source', 1835, 147, window.Trail.ui("Pusey favoured McCormick for loose oats and barley, and Hussey for grain flattened by weather or growing on steep ridges.")),
      tilt: {...other('statement', 'tilt-source'),crop:[91,1556,1023,145],size:[1196,1920],title:window.Trail.ui("Hussey’s platform"),ref:window.Trail.ui("Hussey’s account, p. 48"),detail:window.Trail.ui("Hussey said the back of the platform rose. The worker had to push wet wheat uphill.")},
      rule: part(window.Trail.ui("The award rule"),'rule-source',973,180,window.Trail.ui("Each reaper could earn a Council Medal if it qualified.")),
      both: part(
        t('Two good reapers', 'Due buone mietitrici'),
        'heritage-two-reapers',
        1581,
        76,
        t(
          'Later on this page he compares the machines for different crops.',
          'Più avanti nella pagina confronta le macchine per colture diverse.',
        ),
        cast.pusey,
      ),
      clayton: {
        ...desk('prizeList', t('Prize list, p. 242', 'Elenco dei premi, p. 242')),
        voice: 'card-clayton',
      },
      tiles: other('clayton', 'card-clayton'),
      mccormick: {
        title: 'Cyrus McCormick',
        image: cast.mccormick.statementImage,
        url: cast.mccormick.statementUrl,
        voice: 'quest-mccormick',
        reader: cast.mccormick,
        ref: 'McCormick, p. 231',
        citation: `Cyrus McCormick · ${edition}, 1852, p. 231 · ${t('right column', 'colonna destra')}`,
        detail: t(
          'The inventor remembers his early attempts.',
          'L’inventore ricorda i suoi primi tentativi.',
        ),
      },
      bronte: {
        ...desk('visitorLetter', 'Charlotte Brontë, p. 425'),
        reader: cast.bronte,
        detail: t(
          'She describes a visit to the palace. Her letter tells us how it felt to be there.',
          'Descrive una visita al palazzo. La sua lettera ci racconta che effetto le fece.',
        ),
      },
      hall: other('hall', 'album-hall'),
      hallPrint: other('hallPrint', 'album-hall'),
      portrait: {
        ...other('portrait', 'album-face'),
        citation: t(
          'Obed Hussey, frontispiece of A Brief Narrative, reprinted 1897. Library of Congress.',
          'Obed Hussey, ritratto in A Brief Narrative, ristampa del 1897. Library of Congress.',
        ),
      },
      fieldPrint: {
        ...other('fieldPrint', 'album-ad'),
        citation: t(
          'Print reproduced by F. L. Greeno, between pp. 12–13. Original date and artist unknown.',
          'Stampa riprodotta da F. L. Greeno, tra le pp. 12 e 13. Data originale e autore ignoti.',
        ),
      },
      exterior: {
        title: t('Outside the Crystal Palace', 'Fuori dal Palazzo di Cristallo'),
        image: 'art/history/palace-1851.jpg',
        photoAlt: t(
          'Flags fly above the long glass walls of the Crystal Palace in Hyde Park.',
          'Le bandiere sventolano sopra le lunghe pareti di vetro del Palazzo di Cristallo a Hyde Park.',
        ),
        url: 'https://commons.wikimedia.org/wiki/File:Great_Exhibition,_NW_corner_of_building,_HF_Talbot,_1851.jpg',
        ref: 'Hyde Park, 1851',
        voice: 'film-cut-london',
        citation: t(
          'Hyde Park · Photo, 1851 · Reports by the Juries, 1852',
          'Hyde Park · Foto del 1851 · Reports by the Juries, 1852',
        ),
        detail: t(
          'Can you spot the flags? The catalogues disagree about who took this photo.',
          'Vedi le bandiere? I cataloghi non concordano su chi abbia scattato la foto.',
        ),
      },
      interior: {
        title: t('Under the glass roof', 'Sotto il tetto di vetro'),
        image: 'art/history/transept-1851.jpg',
        photoAlt: t(
          'A fountain stands in front of a tall tree inside the Crystal Palace.',
          'Una fontana si trova davanti a un grande albero dentro il Palazzo di Cristallo.',
        ),
        url: 'https://www.metmuseum.org/art/collection/search/263303',
        ref: 'The Met, 1982.1010.3',
        voice: 'album-hall',
        citation: t('Photo, 1851 · The Met · 1982.1010.3', 'Foto del 1851 · The Met · 1982.1010.3'),
        detail: t(
          'Look behind the fountain. A tree grew inside the palace! The reapers were tested out in the fields.',
          'Guarda dietro la fontana. Un albero cresceva dentro il palazzo! Le prove delle mietitrici si svolsero nei campi.',
        ),
      },
      harvest: {
        title: t('A later harvest', 'Una mietitura successiva'),
        image: 'art/history/field-1900-1912.jpg',
        photoAlt: t(
          'People work in a field beside a horse-drawn reaper.',
          'Alcune persone lavorano nel campo accanto a una mietitrice trainata da cavalli.',
        ),
        url: 'https://commons.wikimedia.org/wiki/File:Following_the_reaper_YORYM-S79.jpg',
        ref: 'Yorkshire Museum, YORYM S79',
        voice: 'photo-harvest',
        citation: t(
          'Photo, 1900–1912 · Yorkshire Museum · YORYM S79',
          'Foto, 1900–1912 · Yorkshire Museum · YORYM S79',
        ),
        detail: t(
          'Check the date. The 1851 trials were long over. The museum record doesn’t say who made this reaper.',
          'Controlla la data. Le prove del 1851 erano finite da tempo. La scheda del museo non dice chi costruì questa mietitrice.',
        ),
      },
    };
  }

  window.Trail.records = records;
  function facsimile(item, href = item.image) {
    if (!item.crop) return `<img alt="${xml(item.photoAlt || item.title)}" src="${xml(href)}">`;
    const [w, h] = item.size;
    return `<svg viewBox="${item.crop.join(' ')}" role="img" aria-label="${xml(item.title)}">
      <image width="${w}" height="${h}" href="${xml(href)}"/></svg>`;
  }

  // Keep the selected point in coordinates of the visible source or crop.
  // Letterboxing is outside the picture and must not shift the point of focus.
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  function hit(box, aspect, event) {
    if (!event?.detail || event.target.closest('.tc-lens')) return null;
    const width = Math.min(box.width, box.height * aspect);
    const height = width / aspect;
    return {
      x: clamp(.5 + (event.clientX - box.left - box.width / 2) / width, 0, 1),
      y: clamp(.5 + (event.clientY - box.top - box.height / 2) / height, 0, 1),
    };
  }

  // The album and photo hunt share one viewport. Magnification never changes
  // which part of the glass plate the player keeps for the print.
  window.Trail.pictureViewer = function ({ t, onLeave, sfx }) {
    const dlg = document.createElement('dialog');
    dlg.className = 'tc-viewer';
    dlg.setAttribute('aria-labelledby', 'tc-view-title');
    const control = (key, glyph, label) =>
      `<button type="button" data-viewer="${key}" aria-label="${label}" title="${label}">${glyph}</button>`;
    dlg.innerHTML = `<header>
      <h2 id="tc-view-title"></h2>
      ${control('close', '×', t('Close', 'Chiudi'))}
    </header>
    <div class="tc-view" tabindex="0" role="group" aria-describedby="tc-view-help"
      aria-label="${t('Detail view', 'Vista dettagliata')}" aria-keyshortcuts="ArrowLeft ArrowRight ArrowDown ArrowUp Home">
      <div class="tc-scan"></div>
    </div>
    <footer>
      <span id="tc-view-help">${t('Tap to zoom. Drag to move.', 'Tocca per ingrandire. Trascina per spostarti.')}</span>
      <div class="tc-view-tools">
        ${control('out', '−', t('Zoom out', 'Riduci'))}
        <output aria-live="polite"></output>
        ${control('in', '+', t('Zoom in', 'Ingrandisci'))}
        ${control('fit', t('Fit', 'Adatta'), t('Fit to screen', 'Adatta allo schermo'))}
      </div>
    </footer>`;
    const view = dlg.querySelector('.tc-view'), image = dlg.querySelector('.tc-scan');
    const button = k => dlg.querySelector('[data-viewer="' + k + '"]');
    const pointers = new Map();
    let trigger, aspect, width, height, scale, area, point, tapping;
    function draw() {
      point.x = clamp(point.x, 0, 1);
      point.y = clamp(point.y, 0, 1);
      if (scale === 1) point = { x: .5, y: .5 };
      image.style.transform = `scale(${scale}) translate3d(${-100 * point.x}%,${-100 * point.y}%,0)`;
      const percent = Math.round(scale * 100) + '%';
      const output = dlg.querySelector('output');
      if (output.value !== percent) output.value = percent;
      button('out').disabled = scale <= 1;
      button('in').disabled = scale >= 8;
      view.classList.toggle('tc-enlarged', scale > 1);
    }
    function measure() {
      if (!dlg.open) return;
      area = view.getBoundingClientRect();
      width = Math.min(area.width, area.height * aspect);
      height = width / aspect;
      image.style.width = width + 'px';
      image.style.height = height + 'px';
      draw();
    }
    const observer = new ResizeObserver(measure);
    function close() {
      observer.disconnect();
      pointers.clear();
      if (dlg.open) dlg.close();
      dlg.remove();
      trigger?.setAttribute('aria-pressed', 'false');
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    }
    onLeave(close);
    dlg.oncancel = (e) => { e.preventDefault(); close(); };
    button('close').onclick = close;
    const at = p => ({
      x: point.x + (p.x - area.left - area.width / 2) / (width * scale),
      y: point.y + (p.y - area.top - area.height / 2) / (height * scale),
    });
    function zoom(value, from, to = from) {
      const anchor = from && at(from);
      scale = clamp(value, 1, 8);
      // A pinch may move and zoom at the same time. Keep the source pixel
      // between the fingers fixed relative to their moving midpoint.
      if (anchor) {
        const after = at(to);
        point.x += anchor.x - after.x;
        point.y += anchor.y - after.y;
      }
      draw();
    }
    button('fit').onclick = () => zoom(1);
    button('in').onclick = () => zoom(scale * 1.5);
    button('out').onclick = () => zoom(scale / 1.5);
    dlg.onkeydown = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'Home' || e.key === '0') zoom(1);
      else if (e.key === '+' || e.key === '=') zoom(scale * 1.5);
      else if (e.key === '-') zoom(scale / 1.5);
      else if (e.key.startsWith('Arrow')) {
        const dx = Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft');
        const dy = Number(e.key === 'ArrowDown') - Number(e.key === 'ArrowUp');
        point.x += dx * 70 / (width * scale);
        point.y += dy * 70 / (height * scale);
        draw();
      } else return;
      e.stopPropagation();
      e.preventDefault();
    };
    const position = e => ({ x: e.clientX, y: e.clientY });
    view.addEventListener('wheel', (e) => {
      e.preventDefault();
      zoom(scale * Math.exp(-clamp(e.deltaY, -150, 150) / 400), position(e));
    }, { passive: false });
    const midpoint = () => {
      const [a, b] = pointers.values();
      if (!b) return a;
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, span: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) };
    };
    view.onpointerdown = (e) => {
      if (e.button !== 0 || pointers.size >= 2) return;
      view.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, position(e));
      tapping = pointers.size === 1 ? position(e) : null;
    };
    view.onpointermove = (e) => {
      if (!pointers.has(e.pointerId)) return;
      const before = midpoint();
      pointers.set(e.pointerId, position(e));
      const after = midpoint();
      if (tapping && Math.hypot(after.x - tapping.x, after.y - tapping.y) < 5) return;
      tapping = null;
      zoom(after.span ? scale * after.span / before.span : scale, before, after);
    };
    view.onpointerup = view.onpointercancel = view.onlostpointercapture = (e) => {
      if (!pointers.delete(e.pointerId)) return;
      if (tapping && e.type === 'pointerup') {
        point = at(position(e));
        zoom(scale >= 8 ? 1 : scale * 2);
      }
      tapping = null;
    };
    return (opener, item, source, event) => {
      const box = source.getBoundingClientRect();
      const w = item.crop?.[2] || source.naturalWidth;
      const h = item.crop?.[3] || source.naturalHeight;
      if (!w || !h) return;
      aspect = w / h;
      const focus = hit(box, aspect, event);
      point = focus || { x: .5, y: .5 };
      scale = focus ? 2 : 1;
      trigger = opener;
      trigger.setAttribute('aria-pressed', 'true');
      dlg.querySelector('h2').textContent = item.title;
      image.innerHTML = facsimile(item);
      document.body.append(dlg);
      dlg.showModal();
      measure();
      observer.observe(view);
      sfx('pop');
      view.focus({ preventScroll: true });
    };
  };

  function close(ctx) {
    return `<button type="button" class="tc-back secondary" data-collection="back">${ctx.icon('arrow')}${ctx.t('Back', 'Indietro')}</button>`;
  }

  const aliases = {
    jury: 'medal',
    statement: 'defence',
    visitorLetter: 'bronte',
    laterTrial: 'farmer',
    prizeList: 'clayton',
    pusey: 'opinion',
    hussey: 'defence',
  };

  window.Trail.album = function (ctx) {
    const { root, state, t, text, say, icon, sfx, save, back, onLeave } = ctx;
    const list = records(ctx);
    const inspect = window.Trail.pictureViewer(ctx);
    const ids = Object.keys(list);
    // Let visitors follow an idea across different kinds of evidence.
    const related = {
      exterior: ['interior', t('Step inside', 'Entra nel palazzo')],
      interior: ['hall', t('See the artist’s view', 'Guarda l’illustrazione')],
      hall: ['bronte', t('Read a visitor’s letter', 'Leggi la lettera di una visitatrice')],
      bronte: ['interior', t('Find the tree in the photo', 'Trova l’albero nella foto')],
      harvest: ['fieldPrint', t('Compare the print', 'Confronta la stampa')],
      fieldPrint: ['harvest', t('See a later harvest', 'Guarda un raccolto successivo')],
      signature: ['reprint', t('Find the printer’s date', 'Cerca la data di stampa')],
      reprint: ['signature', t('Find Hussey’s date', 'Cerca la data di Hussey')],
      medal: ['opinion', t('What did Pusey think?', 'Che ne pensava Pusey?')],
      opinion: ['medal', t('Check the jury’s decision', 'Controlla la decisione della giuria')],
      defence: ['later', t('Check a later test', 'Controlla una prova successiva')],
      clog: ['defence', t('Read Hussey’s side', 'Leggi la versione di Hussey')],
      later: ['clog', t('Compare the first jam', 'Confronta il primo blocco')],
    };
    const initial = aliases[state.page] || state.page;
    const dates = [
      ['exterior', '1851', t('Exhibition','Esposizione'), 'S7'],
      ['signature', '1852', t('Statement','Racconto'), 'S5 · p. 49'],
      ['reprint', '1897', t('Reprint','Ristampa'), 'S5'],
      ['harvest', '1900–1912', t('Harvest','Mietitura'), 'S9'],
    ];
    let index = Math.max(0, ids.indexOf(initial));
    const find = (id) => root.querySelector(`[data-collection="${id}"]`);
    function render(first, focus) {
      const item = list[ids[index]];
      const pair = related[ids[index]];
      const reader = item.reader;
      const reading = reader ? ['album-voices', item.voice] : [item.voice];
      const source = item.photoAlt
        ? `${link(item.image, t('Full photo', 'Foto intera'))} · ${link(item.url, t('Source', 'Fonte'))}`
        : item.url
          ? link(item.url, t('Original page', 'Pagina originale'))
          : '';
      const portrait = reader
        ? `<div class="tc-reader">
          <img alt="" src="${reader.portrait}"><div>${xml(reader.name)}<small>${t('Modern reading', 'Lettura moderna in italiano')}</small></div>
        </div>`
        : '';
      root.innerHTML = `<section class="tc-collection tc-album">
        <header>${close(ctx)}<h2>${t('Source album', 'Album delle fonti')}</h2>
          <div class="tc-nav">
            <button type="button" data-collection="previous" class="secondary" aria-label="${t('Previous page', 'Pagina precedente')}">${icon('arrow')}</button>
            <span aria-live="polite">${index + 1} / ${ids.length}</span>
            <button type="button" data-collection="next" class="secondary" aria-label="${t('Next page', 'Pagina successiva')}">${icon('arrow')}</button>
          </div>
        </header>
        <div class="tc-book">
          <div class="tc-left">
            <button type="button" data-collection="zoom" aria-pressed="false" aria-label="${t('Enlarge', 'Ingrandisci')}" class="tc-zoom">
              <span class="tc-window"><span class="tc-mount">${facsimile(item)}</span></span>
              <span class="tc-lens">${icon('search')}</span>
            </button>
            <div class="tc-caption">${xml(item.citation)} ${source}</div>
            ${pair ? `<button class="tc-pair" data-collection="related">${icon('book')} ${pair[1]} ${icon('arrow')}</button>` : ''}
          </div>
          <div class="tc-right">
            ${portrait}
            <h3>${xml(item.title)}</h3>
            <p class="tc-quote" data-voice="${item.voice}">${xml(text(item.voice))}</p>
            ${item.detail ? `<p>${xml(item.detail)}</p>` : ''}
            <button type="button" class="primary" data-collection="listen">${icon('ear')}${t('Listen again', 'Riascolta')}</button>
            ${ids[index] === 'bronte' ? `<button type="button" class="tc-retelling secondary"
              data-collection="witness" data-voice="witness-bronte">${icon('play')}${t('Hear a modern reading', 'Ascolta una lettura tradotta')}</button>` : ''}
            ${
              reader
                ? `<details><summary>${t('Portrait credit', 'Fonte del ritratto')}</summary>
              ${link(reader.imageSource, reader.credit)}</details>`
                : ''
            }
          </div>
        </div>
        <label class="tc-index">${icon('book')}${t('Find a page', 'Trova una pagina')}
          <select aria-label="${t('Find a page', 'Trova una pagina')}">${ids.map((k, i) => `<option value="${k}"${i === index ? ' selected' : ''}>${i + 1} · ${xml(list[k].title)}</option>`).join('')}</select>
        </label>
        <nav class="tc-chronology" aria-label="${t('Follow the dates', 'Segui le date')}">
          ${dates.map(([page, year, what, id]) => `<button type="button" aria-current="${page === ids[index] ? 'step' : 'false'}" data-collection="date-${page}" title="${what} · ${id}"><b>${year}</b>${what}</button>`).join('')}
        </nav>
      </section>`;
      for (const [page] of dates) find('date-' + page).onclick = () => {
        turn(ids.indexOf(page), 'date-' + page);
        root.querySelector('.tc-book').scrollIntoView({block:'nearest'});
      };
      find('back').onclick = back;
      find('previous').onclick = () => turn(index - 1, 'previous');
      find('next').onclick = () => turn(index + 1, 'next');
      find('listen').onclick = () => say(reading);
      if (find('witness')) find('witness').onclick = () => say('witness-bronte');
      if (pair) find('related').onclick = () => turn(ids.indexOf(pair[0]), 'related');
      const chooser = root.querySelector('select');
      chooser.onchange = () => turn(ids.indexOf(chooser.value), 'index');
      const zoom = find('zoom');
      zoom.setAttribute('aria-haspopup', 'dialog');
      zoom.onclick = (e) => inspect(zoom, item, zoom.querySelector('.tc-mount > *'), e);
      if (focus) (focus === 'index' ? chooser : find(focus) || find('listen')).focus({ preventScroll: true });
      say(first ? [...reading, 'album-turn'] : reading);
    }
    function turn(n, focus) {
      index = (n + ids.length) % ids.length;
      state.page = ids[index];
      save();
      sfx('paper');
      render(false, focus);
    }
    function pageKeys(e) {
      if (e.target.tagName === 'SELECT' || e.altKey || e.ctrlKey || e.metaKey) return;
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      if (e.key === 'ArrowLeft') turn(index - 1, 'previous');
      else turn(index + 1, 'next');
    }
    root.addEventListener('keydown', pageKeys);
    onLeave(() => root.removeEventListener('keydown', pageKeys));
    render(true);
  };

  const stamps = ['archive', 'field', 'jury', 'wall'];
  const symbols = { archive: 'search', field: 'wheat', jury: 'quill', wall: 'gallery' };

  function plate(id, ctx, list) {
    const { run, text, t } = ctx;
    const earned = run.done[id];
    const label = {
      medal: t('Medal', 'Medaglia'),
      clog: t('Jam', 'Blocco'),farm:window.Trail.ui("Two farms"),harvest:window.Trail.ui("My photo"),
      defence: t('Hussey’s account', 'Racconto di Hussey'),
      opinion: t('Opinion', 'Parere'),
      later: t('Later test', 'Altra prova'),
      clayton: t('Tile prize', 'Premio per le tegole'),
    };
    const source = {
      archive: 'signature',
      field: 'farm',
      jury: earned.lead === 'opinion' ? 'opinion' : 'later',
      wall: id === 'wall' ? window.Trail.editions.theme(earned, t).page : 'medal',
    }[id];
    const title = {
      archive: t('Hussey’s two dates', 'Le due date di Hussey'),
      field: window.Trail.ui("A job for each reaper"),
      jury: list[source].title,
      wall: id === 'wall' ? window.Trail.editions.theme(earned, t).title : '',
    }[id];
    const refs = [source];
    const notes = [];
    const swap = [];
    const voices = [];
    if (id === 'archive') {
      voices.push('archive-signed', 'archive-copy');
      notes.push(
        t(
          'Hussey signed his account on 1 January 1852. My scan shows a copy printed in 1897.',
          'Hussey firmò il suo racconto il 1° gennaio 1852. La mia scansione mostra una copia stampata nel 1897.',
        ),
      );
      refs.push('reprint');
      if (['defence', 'clog'].includes(earned.first)) {
        const first = earned.first;
        notes.push(t('My first clue was ', 'Il mio primo indizio era ') + label[first] + '.');
        refs.push(first);
      }
    } else if (id === 'field') {
      voices.push('farm-source','tilt-source');
      notes.push(text('farm-source'),text('tilt-source'));
      refs.push('tilt');
    } else if (id === 'jury') {
      voices.push(source === 'later' ? 'later' : 'card-opinion');
      notes.push(text(voices[0]), list[source].detail);
    } else {
      voices.push(window.Trail.editions.finalKey(earned), 'card-medal', earned.caption);
      notes.push(text(voices[0]));
      refs.push('medal');
      if (earned.note) voices.push(earned.note);
      notes.push(text('card-medal'), window.Trail.ui('Niko')+' · ' + text(earned.caption));
      if (earned.note) notes.push(text(earned.note));
      notes.push(earned.cards.map((k) => label[k]).join(' → '));
      refs.push(...earned.cards);
      if (earned.before && earned.removed && earned.added && window.Trail.caption) {
        swap.push(
          t('My last swap', 'Il mio ultimo scambio') +
            ' · ' +
            label[earned.removed] +
            ' → ' +
            label[earned.added],
        );
        swap.push(t('Before', 'Prima') + ' · ' + text(window.Trail.caption(earned.before)));
        swap.push(t('Niko now asks', 'Ora Niko chiede') + ' · ' + text('ask-' + earned.added));
        refs.push(earned.removed);
      }
      if (earned.note === 'note-field') refs.push('tilt');
      if (earned.note === 'note-archivist') refs.push('signature');
      if (earned.note === 'note-designer') refs.push('bronte');
      if (earned.noteText) swap.push(t('My note', 'La mia nota') + ' · ' + earned.noteText);
    }
    const photo = window.Trail.lensPhoto(
      id === 'field' ? run.rooms.lens?.kept : id === 'wall' ? earned.photo : null,
      t,
    );
    if (photo) refs.push('harvest');
    const records = refs.map((k) => list[k]).filter(Boolean);
    const links = records.filter((s, i) => records.findIndex((r) => r.url === s.url) === i);
    const key = { signature: 'signature', mccormick: 'machine', fieldPrint: 'fieldPrint', defence: 'defence' }[source] || 'report';
    return {
      title,
      subject: list[source],
      notes,
      swap,
      links,
      voices,
      bytes: source==='harvest'?window.HarvestPlate:window.MuseumPrintPlates[key],
      photo,
      record: id === 'wall' ? window.Trail.recordData(ctx, earned) : null,
    };
  }

  function wrap(text, length) {
    const lines = [''];
    for (const word of text
      .split(/\s+/)
      .flatMap((w) => w.match(new RegExp('.{1,' + length + '}', 'gu')) || [])) {
      const last = lines.length - 1;
      if (lines[last].length && lines[last].length + 1 + word.length > length) lines.push(word);
      else lines[last] += (lines[last].length ? ' ' : '') + word;
    }
    return lines;
  }

  function printFile(data, id, { lang, t }) {
    const { title, subject, notes, swap, links, bytes, photo, record } = data;
    const description = [...notes, ...swap, ...links.map((r) => r.citation)].join(' ');
    const width = 1000;
    const rtl = lang === 'fa';
    const start = rtl ? 'x="940" direction="rtl"' : 'x="58"';
    const measure = document.createElement('canvas').getContext('2d');
    let y = 470;
    function paragraph(value, size, max, weight) {
      measure.font = weight + ' ' + size + 'px Arial';
      const lines = [];
      for (let part of wrap(value, max)) {
        while (measure.measureText(part).width > 875) {
          const chars = Array.from(part);
          let n = chars.length;
          while (n > 1 && measure.measureText(chars.slice(0, n).join('')).width > 875) n--;
          const gap = chars.slice(0, n).lastIndexOf(' ');
          if (gap > n * 0.6) n = gap;
          lines.push(chars.slice(0, n).join(''));
          part = chars.slice(n).join('').trimStart();
        }
        if (part) lines.push(part);
      }
      const markup = lines
        .map((str) => {
          const line = `<text ${start} y="${y}" font-size="${size}" font-weight="${weight}">${xml(str)}</text>`;
          y += size + 8;
          return line;
        })
        .join('');
      y += 6;
      return markup;
    }
    let body = notes.map((v, i) => paragraph(v, 25, 61, i ? 400 : 700)).join('');
    if (swap.length) {
      y += 14;
      body += swap.map((v, i) => paragraph(v, 22, 72, i ? 400 : 700)).join('');
    }
    if (photo) {
      body += paragraph(photo.label + ' · ' + photo.date + ' · ' + photo.ref, 21, 72, 700);
      body += `<svg x="58" y="${y}" width="300" height="200" viewBox="${photo.crop.join(' ')}" overflow="hidden"><image href="${window.HarvestPlate}" width="1500" height="1200"/></svg>`;
      y += 232;
      body += paragraph(photo.question, 20, 73, 400);
    }
    const divider = y;
    y += 41;
    const credit = paragraph(subject.citation, 20, 77, 400);
    const sourceLinks = links
      .map((item) => {
        const label = `<a href="${xml(item.url)}" target="_blank"><text ${start} y="${y}" fill="#12635e" font-size="18" text-decoration="underline">${xml(item.ref)} ↗</text></a>`;
        y += 28;
        return label;
      })
      .join('');
    const height = y + 34;
    measure.font = 'bold 43px Georgia, serif';
    const titleSize = Math.min(43, 43 * 770 / Math.max(1, measure.measureText(title).width));
    // Size the nested viewport to the exact crop. Extra space in a generic
    // letterboxed viewport would expose neighbouring words from the full scan.
    const scale = subject.crop && Math.min(886 / subject.crop[2], 254 / subject.crop[3]);
    const w = subject.crop && scale * subject.crop[2],
      h = subject.crop && scale * subject.crop[3];
    const scan = subject.crop
      ? `<svg x="${500 - w / 2}" y="${273 - h / 2}" width="${w}" height="${h}" viewBox="${subject.crop.join(' ')}" overflow="hidden">
          <image width="${subject.size[0]}" height="${subject.size[1]}" href="${bytes}"/></svg>`
      : `<image x="57" y="146" width="886" height="254" preserveAspectRatio="xMidYMid meet" href="${bytes}"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:dc="http://purl.org/dc/elements/1.1/" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xml:lang="${lang}" role="img" aria-labelledby="name description">
      <title id="name">${xml(title)}</title><desc id="description">${xml(description)}</desc>
      <metadata><rdf:RDF><rdf:Description rdf:about=""><dc:title>${xml(title)}</dc:title>
        <dc:language>${lang}</dc:language><dc:format>image/svg+xml</dc:format>
        ${record ? `<dc:identifier>${xml(record.identifier)}</dc:identifier><dc:creator>Beyond the Medal · ${xml(record.decisions.role)}</dc:creator>${record.recordCreated ? `<dc:date>${record.recordCreated}</dc:date>` : ''}<dc:subject>${xml(record.angle)}</dc:subject>` : ''}
        ${photo ? `<dc:relation>YORYM S79 · crop XYWH ${photo.crop.join(' ')}</dc:relation>` : ''}
        <dc:description>${xml(description)}</dc:description>
        ${links.map((s) => `<dc:source>${xml(s.url)}</dc:source>`).join('')}
      </rdf:Description></rdf:RDF></metadata>
      <rect width="1000" height="${height}" rx="30" fill="#163e40"/>
      <rect x="14" y="14" width="972" height="${height - 28}" rx="20" fill="#fff6db"/>
      <g fill="#183e40" font-family="Arial, Helvetica, sans-serif">
        <text x="56" y="59" font-size="18" font-weight="700" letter-spacing="${rtl ? 0 : 2}">BEYOND THE MEDAL · ${t('MY COLLECTION', 'LA MIA COLLEZIONE')}</text>
        <text ${rtl ? 'x="836" direction="rtl"' : 'x="54"'} y="112" font-family="Georgia, serif" font-size="${titleSize}" font-weight="700">${xml(title)}</text>
        <circle cx="900" cy="79" r="44" fill="#ffca52" stroke="#183e40" stroke-width="3"/>
        <text x="900" y="90" text-anchor="middle" font-weight="700" font-size="30">0${stamps.indexOf(id) + 1}</text>
        <rect x="46" y="135" width="908" height="276" rx="8" fill="#ead49c"/>
        ${scan}${body}
        <path d="M56 ${divider}h888" stroke="#b89961" stroke-width="2" stroke-dasharray="6 6"/>
        ${credit}${sourceLinks}
      </g>
    </svg>`;
  }

  // Only print visitors need the embedded scans. Local script URLs also
  // work when someone opens a freshly extracted ZIP without a server.
  const pending = new Map();
  function plateFile(src, key) {
    if (window[key]) return Promise.resolve();
    if (!pending.has(src)) pending.set(src, new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = src;
      el.onload = () => window[key] ? resolve() : reject();
      el.onerror = reject;
      document.head.appendChild(el);
    }).catch(() => {
      pending.delete(src);
      throw new Error(src);
    }));
    return pending.get(src);
  }
  window.Trail.studio = function (ctx) {
    const {root, onLeave, t, back} = ctx;
    if (!Object.keys(ctx.run.done).length || (window.MuseumPrintPlates && window.HarvestPlate)) {
      studio(ctx);
      return;
    }
    let active = true;
    onLeave(() => {active = false;});
    function load() {
      root.innerHTML = `<section class="paper tc-empty"><p role="status">${t('Preparing your prints…','Prepariamo le tue stampe…')}</p><button class="secondary" data-collection="back">${t('Back','Indietro')}</button></section>`;
      root.querySelector('[data-collection=back]').onclick = back;
      Promise.all([plateFile('expedition-print-plates.js', 'MuseumPrintPlates'), plateFile('photo-plate.js', 'HarvestPlate')])
        .then(() => {if (active) studio(ctx);}, () => {
          if (!active) return;
          const label = root.querySelector('[role=status]');
          label.textContent = t('The scans could not load. Check your connection.', 'Impossibile caricare le scansioni. Controlla la connessione.');
          const retry = document.createElement('button');
          retry.textContent = t('Try again','Riprova');
          retry.className = 'primary';
          retry.onclick = load;
          label.after(retry);
        });
    }
    load();
  };
  function studio(ctx) {
    const { root, run, state, t, lang, icon, say, sfx, back, save, onLeave } = ctx;
    const list = records(ctx);
    const title = {
      archive: t('Archive', 'Archivio'),
      field: t('Field', 'Campo'),
      jury: t('Jury', 'Giuria'),
      wall: t('Front page', 'Prima pagina'),
    };
    let url = null;
    const available = (id) => stamps.includes(id) && !!run.done[id];
    let choice = available(state.choice) ? state.choice : [...stamps].reverse().find(available);
    function release() {
      if (url) URL.revokeObjectURL(url);
      url = null;
    }
    onLeave(release);

    function render(mode) {
      release();
      const issued = run.prints.includes(choice);
      const actions = stamps
        .map((id) => {
          const own = run.prints.includes(id);
          const info = own
            ? t('Free copy', 'Copia gratis')
            : available(id)
              ? '1 ◈'
              : t('Need a stamp', 'Serve il timbro');
          return `<button type="button" class="tc-tab" data-print-station="${id}" data-voice="map-${id}" aria-pressed="${id === choice}" data-locked="${!available(id)}">
          ${icon(symbols[id])}<span>${title[id]}<small>${info}</small></span></button>`;
        })
        .join('');
      let content = `<div class="tc-empty">${icon('medal')}<h3>${t('Collect a stamp to make your first print!', 'Raccogli un timbro per la tua prima stampa!')}</h3></div>`;
      let lines = ['studio-lock'];
      if (choice) {
        const proof = plate(choice, ctx, list);
        let button = `<button class="primary" type="button" id="press-print" data-voice="studio-press" ${run.tokens < 1 ? 'disabled' : ''}>
          ${icon('book')}${t('Print', 'Stampa')} · 1 ◈</button>`;
        if (issued) {
          const svg = printFile(proof, choice, ctx);
          url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
          button = `<a class="primary" id="save-print" data-voice="studio-save" href="${url}" download="${proof.record?.identifier || 'beyond-the-medal-' + choice}-${lang}.svg">
            ${icon('arrow')}${t('Save card', 'Salva cartolina')}</a>`;
        }
        const read = issued ? 'studio-save' : 'studio-press';
        lines = mode === 'issue' ? [read] : [...proof.voices, read];
        content = `<article class="tc-proof ${mode === 'issue' ? 'tc-issued' : ''}">
          <div class="tc-left">
            <div class="tc-mount">${facsimile(proof.subject)}</div>
            <div class="tc-caption">${xml(proof.subject.citation)}</div>
            <div class="tc-links">${proof.links.map((s) => link(s.url, s.ref)).join(' ')}</div>
          </div>
          <div class="tc-right">
            <h3>${xml(proof.title)}</h3>
            ${proof.notes.map((note) => `<p>${xml(note)}</p>`).join('')}
            ${button}
          </div>
        </article>`;
      }
      root.innerHTML = `<section class="tc-collection tc-studio">
        <header>${close(ctx)}<h2>${t('Print studio', 'Stamperia')}</h2>
          <span class="tc-tokens" aria-live="polite">${t('Tokens', 'Gettoni')} · ${run.tokens} ◈</span>
        </header>
        <div class="tc-tabs">${actions}</div>
        ${content}
      </section>`;
      root.querySelector('[data-collection="back"]').onclick = back;
      root.querySelectorAll('[data-print-station]').forEach((button) => {
        button.onclick = () => {
          const id = button.dataset.printStation;
          if (!available(id)) {
            sfx('tick');
            say(['studio-lock', 'map-' + id]);
            return;
          }
          choice = state.choice = id;
          save();
          sfx('paper');
          render('select');
        };
      });
      const press = root.querySelector('#press-print');
      if (press)
        press.onclick = () => {
          if (!available(choice) || run.prints.includes(choice) || run.tokens < 1) return;
          press.disabled = true;
          run.prints.push(choice);
          run.tokens--;
          save();
          ctx.refreshHUD();
          sfx('spark');
          render('issue');
        };
      if (mode === 'issue') root.querySelector('#save-print').focus({ preventScroll: true });
      if (mode === 'select')
        root.querySelector('[data-print-station][aria-pressed=true]').focus({ preventScroll: true });
      say(mode === 'open' && choice ? ['print-home', ...lines] : lines);
    }
    render('open');
  };
})();
