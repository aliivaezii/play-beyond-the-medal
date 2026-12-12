/* The four sparks mark specific words on scans. All overlays and reactions
   belong to the game. The two authors do not speak for the workers. */
(function () {
  'use strict';
  const { line } = window.Trail;
  line(
    'archive-start',
    'Drag the lens across the pages to catch four sparks. Tap the star for help!',
    'Trascina la lente sulle pagine per catturare quattro scintille. Tocca la stella per un aiuto!',
    'mira',
  );
  line(
    'archive-power',
    'Archivist power! Your lens pulls in sparks from farther away.',
    'Potere da archivista! La tua lente attira le scintille da più lontano.',
    'niko',
  );
  line(
    'archive-help',
    'Look for the big star. Move the lens there or tap it!',
    'Cerca la stella grande. Sposta lì la lente oppure tocca la stella!',
    'mira',
  );
  line(
    'archive-clog',
    'Pusey wrote that Hussey’s reaper sometimes jammed. What made it stop?',
    'Pusey scrisse che la mietitrice di Hussey a volte si inceppava. Che cosa la fermava?',
    'mira',
  );
  line(
    'archive-defence',
    'Hussey said he was away and the machine was set up wrong.',
    'Hussey disse che era assente e che la macchina era regolata male.',
    'mira',
  );
  line(
    'archive-signed',
    'Hussey signed his story in eighteen fifty-two, after the trials.',
    'Hussey firmò il suo racconto nel milleottocentocinquantadue, dopo le prove.',
    'mira',
  );
  line(
    'archive-copy',
    'This copy of the book was printed in eighteen ninety-seven. That’s the one we see on screen!',
    'Questa copia del libro fu stampata nel milleottocentonovantasette. È quella che vediamo sullo schermo!',
    'mira',
  );
  line(
    'archive-gap',
    'Two authors! But where are the words of the people who ran the machine?',
    'Due autori! Ma dove sono le parole di chi guidava la macchina?',
    'niko',
  );
  line(
    'archive-keep',
    'Their words are missing from these pages. Tap the empty frame to mark the gap.',
    'Su queste pagine mancano le loro parole. Tocca la cornice vuota per segnalarlo.',
    'mira',
  );

  const sparkle =
    '<svg aria-hidden="true" viewBox="0 0 52 52"><path fill="#ffc632" stroke="#74380c" stroke-width="2.6" stroke-linejoin="round" d="M26 2Q30 21 49 26Q30 30 26 50Q22 31 3 26Q22 21 26 2Z"/><path fill="#fffde1" d="M26 12Q27 24 40 26Q27 28 26 40Q24 28 12 26Q24 24 26 12Z"/></svg>';
  const quill = 'art/prop-opinion.webp';
  const hussey = '../hussey-room/assets/source-portrait.webp';
  const pusey = 'art/pusey.webp';
  const hand =
    '<svg aria-hidden="true" viewBox="0 0 36 36"><path d="M8 20v-1a2.8 2.8 0 0 1 4-2l3 2V6a3 3 0 0 1 6 0v9q3-3 5 1q4-1 5 4v4q0 4-4 8H16Q10 26 8 20Z" fill="#ffda85" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>';
  const speaker =
    '<svg class="ar-hear" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 8h4l6-5v18l-6-5H2z"/><path d="M15 8q4 4 0 8m3-11q7 7 0 14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';

  window.Trail.archive = function ({ root, role, t, state, say, sfx, finish, save, onLeave, go, icon }) {
    const magnet = role === 'archivist';
    // [file, original width, crop x/y/w/h, highlighted word centre x/y, width].
    // Coordinates use the bundled images. The text always stays on the page.
    const notes = {
      defence: {
        label: 'Hussey · p. 48',
        portrait: hussey,
        stamp: t('Bad setup?', 'Regolazione?'),
        scan: ['../hussey-room/assets/testimony-detail.webp', 1038, 8, 124, 1019, 345, 317, 302, 128],
        compact: [50, 165, 540, 255],
      },
      clog: {
        label: 'Pusey · p. 232',
        portrait: pusey,
        stamp: t('A jam!', 'Si inceppa!'),
        scan: ['../assets/jury232.jpg', 1400, 68, 1059, 643, 218, 147, 1237, 85],
        compact: [52, 1072, 386, 206],
      },
      signed: {
        label: 'Hussey · p. 49',
        stamp: t('Signed · 1852', 'Firma · 1852'),
        scan: ['art/hussey-signature.webp', 1400, 0, 24, 1400, 202, 540, 179, 100],
        compact: [120, 21, 615, 205],
      },
      copy: {
        label: t('Title page', 'Frontespizio'),
        stamp: t('Reprint · 1897', 'Ristampa · 1897'),
        scan: ['art/hussey-reprint.webp', 1000, 104, 268, 650, 168, 424, 395, 62],
        compact: [235, 250, 375, 194],
      },
    };
    const ids = Object.keys(notes);
    const found = (state.found ||= []);
    const need = () => ids.filter((id) => !found.includes(id));
    const burst = '<i class="ar-fizz" aria-hidden="true"></i>'.repeat(6);
    let focusX = 0.44,
      focusY = 0.24,
      pointer = null,
      snapped = null;

    function cropStyle(scan, crop, prefix) {
      const [, width, , , , , dx, dy, mark] = scan;
      const [x, y, w, h] = crop;
      return Object.entries({
        aspect: w / h,
        imageWidth: (100 * width) / w + '%',
        imageX: (-100 * x) / w + '%',
        imageY: (-100 * y) / h + '%',
        spotX: (100 * (dx - x)) / w + '%',
        spotY: (100 * (dy - y)) / h + '%',
        mark: (100 * mark) / w + '%',
      })
        .map(([key, value]) => `--${prefix}-${key}:${value};`)
        .join('');
    }

    function note(id, zoom) {
      const { label, portrait, scan, stamp, compact } = notes[id];
      const geometry = cropStyle(scan, scan.slice(2, 6), 'large') + cropStyle(scan, compact, 'small');
      const button = !zoom
        ? `<button type="button" class="ar-spark" data-spark="${id}" aria-label="${t('Search', 'Cerca')} · ${label}">${sparkle}${burst}</button>`
        : '';
      return `<div class="ar-slip ar-${id}" data-note="${id}">
        <div class="ar-tab">${portrait ? `<img alt="" src="${portrait}">` : ''}<span>${label}</span></div>
        <div class="ar-scan">
          <div class="ar-crop" style="${geometry}">
            <div class="ar-cut"><img alt="" draggable="false" src="${scan[0]}"></div>
            <div class="ar-word">${button}</div>
          </div>
        </div>
        <b class="ar-stamp"${zoom ? '' : ` data-voice="archive-${id}"`}>${stamp}</b>
      </div>`;
    }
    function pages(zoom = false) {
      return `<div class="ar-pages${zoom ? ' ar-zoom' : ''}">${ids.map((id) => note(id, zoom)).join('')}</div>`;
    }

    root.innerHTML = `<section class="ar-room${magnet ? ' ar-magnet' : ''}">
      <div class="ar-top">
        <h2>${t('Hunt the sparks', 'Caccia alle scintille')}</h2>
        <div class="ar-count" aria-live="polite"></div>
        <button type="button" class="ar-help" data-voice="archive-help" data-archive-help>${sparkle}<span>${t('Hint', 'Aiuto')}</span></button>
      </div>
      <div class="ar-desk">
        <div class="ar-field" tabindex="0" role="group" aria-label="${t('Move the lens with the arrow keys or use Tab to find a spark.', 'Muovi la lente con le frecce o usa Tab per trovare una scintilla.')}">
          ${pages()}
          <div class="ar-lens" aria-hidden="true">
            <div class="ar-grip"></div>
            <div class="ar-glass">${pages(true)}</div>
          </div>
        </div>
      </div>
    </section>`;
    const q = (s) => root.querySelector(s);
    const field = q('.ar-field'),
      glass = q('.ar-lens'),
      zoom = q('.ar-zoom');
    const help = q('.ar-help');
    const sparks = Object.fromEntries(ids.map((id) => [id, q(`[data-spark="${id}"]`)]));
    let rect, radius, centres, timer;

    function markFound(id) {
      root.querySelectorAll(`[data-note="${id}"]`).forEach((note) => note.classList.add('ar-found'));
      sparks[id].disabled = true;
    }
    function score() {
      q('.ar-count').innerHTML =
        `<span aria-hidden="true">${ids.map((_, i) => `<i class="${i < found.length ? 'ar-lit' : ''}">${sparkle}</i>`).join('')}</span>${found.length} / 4`;
    }
    function measure() {
      rect = field.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      zoom.style.width = rect.width + 'px';
      zoom.style.height = rect.height + 'px';
      centres = Object.fromEntries(
        ids.map((id) => {
          const r = sparks[id].getBoundingClientRect();
          return [id, [r.left + r.width / 2 - rect.left, r.top + r.height / 2 - rect.top]];
        }),
      );
      radius = glass.offsetWidth * (magnet ? 0.58 : 0.38);
      if (snapped) position(...centres[snapped]);
      else position(focusX * rect.width, focusY * rect.height);
    }
    function position(x, y) {
      focusX = Math.min(1, Math.max(0, x / rect.width));
      focusY = Math.min(1, Math.max(0, y / rect.height));
      const scale = snapped
        ? Math.min(3.2, Math.max(1.25, (glass.offsetWidth * 0.72) / sparks[snapped].parentNode.offsetWidth))
        : Math.max(1.82, 760 / rect.width);
      glass.style.left = 100 * focusX + '%';
      glass.style.top = 100 * focusY + '%';
      zoom.style.transform = `scale(${scale}) translate(${-focusX * rect.width}px, ${-focusY * rect.height}px)`;
    }
    function capture(id) {
      if (found.includes(id)) return;
      found.push(id);
      save();
      snapped = id;
      position(...centres[id]);
      sfx('spark');
      markFound(id);
      score();
      if (field.contains(document.activeElement)) field.focus({ preventScroll: true });
      if (need().length) {
        say('archive-' + id);
      } else {
        help.disabled = true;
        say(['archive-' + id, 'archive-gap', 'archive-keep']);
        timer = setTimeout(showWitnesses, 800);
      }
    }
    function search(x, y) {
      snapped = null;
      position(x, y);
      let nearest = null,
        distance = Infinity;
      for (const id of need()) {
        const [cx, cy] = centres[id];
        const d = Math.hypot(x - cx, y - cy);
        sparks[id].classList.toggle('ar-hot', d < radius * 2.2);
        if (d < distance) {
          distance = d;
          nearest = id;
        }
      }
      if (distance <= radius) capture(nearest);
    }

    function showWitnesses() {
      observer.disconnect();
      const focused = field.contains(document.activeElement) || document.activeElement === help;
      q('.ar-top h2').textContent = t('A missing voice', 'Una voce mancante');
      help.hidden = true;
      const heading = t('Mark the empty frame', 'Segna la cornice vuota');
      const replay = t('Replay clue', 'Riascolta l’indizio');
      q('.ar-desk').innerHTML = `<div class="ar-witnesses">
        <div class="ar-pair">
          <button type="button" data-voice="archive-signed" title="${replay}"><img src="${quill}" alt="">${speaker}${notes.signed.stamp}</button>
          <button type="button" data-voice="archive-copy" title="${replay}">${speaker}${notes.copy.stamp}</button>
        </div>
        <div class="ar-portraits">
          <button type="button" data-voice="archive-defence" title="${replay}">
            <span class="ar-frame"><img alt="" src="${hussey}"></span>
            <b>${speaker}Hussey</b><span>${notes.defence.stamp}</span></button>
          <button type="button" data-archive-keep data-voice="archive-keep">
            <span class="ar-frame"><span>?</span>${hand}</span>
            <b>${t('Workers', 'Operai')}</b><span>${t('No account here', 'Nessun racconto qui')}</span>
          </button>
          <button type="button" data-voice="archive-clog" title="${replay}">
            <span class="ar-frame"><img alt="" src="${pusey}"></span>
            <b>${speaker}Pusey</b><span>${notes.clog.stamp}</span></button>
        </div>
        <button type="button" class="ar-mark" tabindex="-1">${heading}</button>
      </div>`;
      // The speaker controls replay each discovery. These bookmarks keep
      // the four pages and their catalogue links available in the same scene.
      const source = { defence: 'defence', clog: 'clog', signed: 'signature', copy: 'reprint' };
      const inspect = t('Open the scans', 'Apri le scansioni');
      const pages = document.createElement('nav');
      pages.className = 'ar-sources';
      pages.setAttribute('aria-label', inspect);
      pages.innerHTML = `<strong>${icon('book')}${inspect}</strong>
        ${ids
          .map(
            (id) => `<button type="button" data-archive-source="${source[id]}">
          <img alt="" src="${notes[id].scan[0]}"><span>${notes[id].label.replace('p. ', 'p.&nbsp;')}</span>${icon('search')}
        </button>`,
          )
          .join('')}`;
      pages.addEventListener('click', (event) => {
        const page = event.target.closest('[data-archive-source]')?.dataset.archiveSource;
        if (!page) return;
        sfx('paper');
        go('album', page);
      });
      q('.ar-room').append(pages);
      const keep = q('[data-archive-keep]');
      // Children can catch sparks faster than the recordings. Keep all four
      // clues available in the final scene, including after a language change.
      root.querySelectorAll('.ar-witnesses [data-voice]:not([data-archive-keep])').forEach((button) => {
        button.addEventListener('click', () => say(button.dataset.voice));
      });
      q('.ar-mark').addEventListener('click', () => keep.click());
      if (focused) keep.focus({ preventScroll: true });
      keep.addEventListener('click', () => {
        sfx('paper');
        finish({ first: found.find((id) => id === 'clog' || id === 'defence') });
      });
    }

    const observer = new ResizeObserver(measure);
    onLeave(() => {
      clearTimeout(timer);
      observer.disconnect();
    });
    score();
    if (!need().length) {
      showWitnesses();
      say(['archive-gap', 'archive-keep']);
      return;
    }
    found.forEach(markFound);
    measure();
    observer.observe(field);
    help.addEventListener('click', () => {
      const hint = need()[0];
      if (!hint) return;
      sfx('pop');
      sparks[hint].classList.add('ar-hinted');
      say('archive-help');
    });
    const trace = (e) => {
      const { left, top } = field.getBoundingClientRect();
      search(e.clientX - left, e.clientY - top);
    };
    field.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || e.button !== 0 || !need().length) return;
      pointer = e.pointerId;
      field.setPointerCapture(pointer);
      measure();
      field.focus({ preventScroll: true });
      const target = e.target.closest('[data-spark]:enabled');
      if (target) capture(target.dataset.spark);
      else trace(e);
    });
    field.addEventListener('pointermove', (e) => {
      if (pointer === e.pointerId && need().length) trace(e);
    });
    field.addEventListener('lostpointercapture', () => {
      pointer = null;
    });
    field.addEventListener('keydown', (e) => {
      const step = Math.max(16, radius * 0.8);
      const dir = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[
        e.key
      ];
      if (!dir || !need().length) return;
      e.preventDefault();
      search(focusX * rect.width + dir[0], focusY * rect.height + dir[1]);
    });
    // Keyboard, assistive tools and browsers dispatching a click without a pointer.
    Object.entries(sparks).forEach(([id, spark]) => spark.addEventListener('click', () => capture(id)));
    say(magnet ? ['archive-start', 'archive-power'] : 'archive-start');
  };
})();
