/* Four clues are aligned to words and dates on the original scans. All overlays and reactions
   belong to the game. The two authors do not speak for the workers. */
(function () {
  'use strict';
  const { line } = window.Trail;
  line(
    'archive-start',
    'Drag the handle to search each page. Find two words and two dates. Tap the star for a hint!',
    'Trascina il manico della lente su ogni pagina. Cerca due parole e due date. Tocca la stella per un aiuto!',
    'mira',
  );
  line(
    'archive-power',
    'Archivist power! Your lens spots clues from farther away.',
    'Potere da archivista! La tua lente trova gli indizi da più lontano.',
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
    // Scan: [file, original width, crop x/y/w/h, hit centre x/y].
    // Ink: [first x, last x, baseline y] measured on the original image.
    // The target can be much larger than the letters underlined on the scan.
    const notes = {
      defence: {
        label: 'Hussey · p. 48',
        portrait: hussey,
        stamp: t('Bad setup?', 'Regolazione?'),
        scan: ['../hussey-room/assets/testimony-detail.webp', 1038, 8, 124, 1019, 345, 320, 302],
        ink: [260, 380, 317], word: 'adjusted',
        compact: [50, 165, 540, 255],
      },
      clog: {
        label: 'Pusey · p. 232',
        portrait: pusey,
        stamp: t('A jam!', 'Si inceppa!'),
        scan: ['../assets/jury232.jpg', 1400, 68, 1059, 643, 218, 147, 1237],
        ink: [107, 187, 1249], word: 'clogged',
        compact: [52, 1072, 386, 206],
      },
      signed: {
        label: 'Hussey · p. 49',
        stamp: t('Signed · 1852', 'Firma · 1852'),
        scan: ['art/hussey-signature.webp', 1400, 0, 24, 1400, 202, 540, 179],
        ink: [500, 581, 205], word: '1852',
        compact: [120, 21, 615, 205],
      },
      copy: {
        label: t('Title page', 'Frontespizio'),
        stamp: t('Reprint · 1897', 'Ristampa · 1897'),
        scan: ['art/hussey-reprint.webp', 1000, 104, 268, 650, 168, 421, 395],
        ink: [396, 446, 408], word: '1897',
        compact: [235, 250, 375, 194],
      },
    };
    const ids = Object.keys(notes);
    const found = (state.found ||= []);
    const need = () => ids.filter((id) => !found.includes(id));
    const burst = '<i class="ar-fizz" aria-hidden="true"></i>'.repeat(6);
    let focusX = 0.77, focusY = 0.24;
    let drag, frame, rect, centres, radius, diameter, reach, timer, fieldHeight;
    const clamp = (x, min, max) => Math.min(max, Math.max(min, x));

    function cropStyle({scan, ink}, crop, prefix) {
      const [, width, , , , , dx, dy] = scan;
      const [start, end, baseline] = ink;
      const [x, y, w, h] = crop;
      return Object.entries({
        aspect: w / h,
        imageWidth: (100 * width) / w + '%',
        imageX: (-100 * x) / w + '%',
        imageY: (-100 * y) / h + '%',
        spotX: (100 * (dx - x)) / w + '%',
        spotY: (100 * (dy - y)) / h + '%',
        inkX: (100 * (start - x)) / w + '%',
        inkY: (100 * (baseline - y)) / h + '%',
        mark: (100 * (end - start)) / w + '%',
      })
        .map(([key, value]) => `--${prefix}-${key}:${value};`)
        .join('');
    }

    function note(id, zoom) {
      const { label, portrait, scan, stamp, compact } = notes[id];
      const geometry = cropStyle(notes[id], scan.slice(2, 6), 'large') + cropStyle(notes[id], compact, 'small');
      const button = !zoom
        ? `<button type="button" class="ar-spark" data-spark="${id}" aria-label="${t('Search', 'Cerca')} · ${label}"></button>`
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
    // Keep the discoveries visible beside the witness cards too. The inset
    // repeats the marked pixels, never a retyped version of the source.
    function clipping(id) {
      const {scan, ink: [start, end, y]} = notes[id];
      const w = (end - start) * 1.16;
      const box = [(start + end - w) / 2, y - w * .53, w, w * .64];
      return `<span class="ar-sample" aria-hidden="true" style="${cropStyle(notes[id], box, 'large')}">
        <span class="ar-cut"><img alt="" src="${scan[0]}"><span class="ar-ink"></span></span>
      </span>`;
    }

    root.innerHTML = `<section class="ar-room${magnet ? ' ar-magnet' : ''}">
      <div class="ar-top">
        <h2>${t('Hidden clues', 'Indizi nascosti')}</h2>
        <div class="ar-count" aria-live="polite"></div>
        <button type="button" class="ar-help" data-voice="archive-help" data-archive-help>${sparkle}<span>${t('Hint', 'Aiuto')}</span></button>
        <button type="button" class="ar-help" data-archive-review hidden></button>
      </div>
      <div class="ar-desk">
        <div class="ar-field" tabindex="0" role="group" aria-label="${t('Move the lens with the arrow keys or press Tab to search each page.', 'Muovi la lente con le frecce o usa Tab per cercare in ogni pagina.')}">
          ${pages()}
          <div class="ar-rail" aria-hidden="true">${hand}${t('Slide to search', 'Scorri per cercare')}</div>
          <div class="ar-lens" aria-hidden="true">
            <div class="ar-hinge"><div class="ar-grip"></div></div>
            <div class="ar-glass">${pages(true)}</div>
          </div>
        </div>
      </div>
      <label class="ar-tools">
        <span>${icon('search')}${t('Zoom', 'Zoom')}</span>
        <input type="range" min="1.5" max="4" step="0.1" value="${innerWidth < 720 ? 2.5 : 2}" aria-label="${t('Lens zoom', 'Ingrandimento della lente')}">
        <output></output>
      </label>
    </section>`;
    const q = (s) => root.querySelector(s);
    const field = q('.ar-field'),
      glass = q('.ar-lens'),
      zoom = q('.ar-zoom');
    const help = q('.ar-help'), paper = q('.ar-pages'), desk = q('.ar-desk');
    const review = q('[data-archive-review]'), tools = q('.ar-tools');
    const hinge = q('.ar-hinge'), grip = q('.ar-grip'), scale = q('.ar-tools input'), dial = q('.ar-tools output');
    const sparks = Object.fromEntries(ids.map((id) => [id, q(`[data-spark="${id}"]`)]));

    function markFound(id, fresh = false) {
      root.querySelectorAll(`[data-note="${id}"]`).forEach((note) => {
        note.classList.add('ar-found');
        const ink = document.createElement('span');
        ink.className = fresh ? 'ar-ink ar-writing' : 'ar-ink';
        ink.setAttribute('aria-hidden', 'true');
        note.querySelector('.ar-cut').append(ink);
      });
      sparks[id].disabled = true;
      sparks[id].setAttribute('aria-label', notes[id].label + ' · ' + t('Underlined', 'Sottolineato') + ' · ' + notes[id].word);
      sparks[id].classList.remove('ar-hinted');
      sparks[id].innerHTML = fresh ? burst : '';
    }
    function score() {
      q('.ar-count').innerHTML =
        `<span aria-hidden="true">${ids.map((_, i) => `<i class="${i < found.length ? 'ar-lit' : ''}">${sparkle}</i>`).join('')}</span>${found.length} / 4`;
    }
    function measure() {
      rect = paper.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      zoom.style.width = rect.width + 'px';
      zoom.style.height = rect.height + 'px';
      centres = Object.fromEntries(ids.map((id) => {
        const r = sparks[id].getBoundingClientRect();
        return [id, [r.left + r.width / 2 - rect.left, r.top + r.height / 2 - rect.top]];
      }));
      fieldHeight = field.clientHeight;
      diameter = glass.offsetWidth;
      reach = diameter / 2 + 32;
      radius = diameter * (magnet ? 0.36 : 0.24);
      if (!drag) position(focusX * rect.width, focusY * rect.height);
    }

    // The sample point is in page coordinates. The glass may move inward at
    // an edge while still magnifying that exact point. A pivot keeps the wood
    // under the finger even in the bottom corners of a narrow phone.
    function position(x, y, finger) {
      x = clamp(x, 0, rect.width);
      y = clamp(y, 0, rect.height);
      focusX = x / rect.width;
      focusY = y / rect.height;
      const rim = diameter / 2 + 3;
      let cx = clamp(x, rim, rect.width - rim);
      let cy = clamp(y, rim, fieldHeight - rim);
      let dx = 0, dy = reach;
      if (finger) {
        cy = Math.max(rim - rect.top, finger.y - reach);
        dy = finger.y - cy;
        // At the extreme top of a scrolled screen make room beside the
        // finger, instead of obscuring the glass or clipping its contents.
        if (dy < reach) {
          const side = finger.x < rect.width / 2 ? 1 : -1;
          cx = clamp(finger.x + side * Math.sqrt(Math.max(0, reach ** 2 - dy ** 2)), rim, rect.width - rim);
        }
        dx = finger.x - cx;
      } else if (cy + reach + 36 > fieldHeight) {
        // Rest the handle sideways if there isn't room beneath the glass.
        dy = (fieldHeight - cy - 14) * reach / (reach + 36);
        dx = (cx < rect.width / 2 ? 1 : -1) * Math.sqrt(reach ** 2 - dy ** 2);
      }
      glass.style.transform = `translate3d(${cx - diameter / 2}px,${cy - diameter / 2}px,0)`;
      hinge.style.transform = `rotate(${-Math.atan2(dx, dy)}rad)`;
      grip.style.height = Math.hypot(dx, dy) - diameter / 2 + 37 + 'px';
      zoom.style.transform = `scale(${scale.value}) translate3d(${-x}px,${-y}px,0)`;
    }
    function magnify() {
      dial.value = Number(scale.value).toFixed(1) + '×';
      position(focusX * rect.width, focusY * rect.height);
    }
    function capture(id) {
      if (found.includes(id)) return;
      found.push(id);
      save();
      sfx('spark');
      markFound(id, true);
      score();
      if (field.contains(document.activeElement)) field.focus({ preventScroll: true });
      if (need().length) {
        say('archive-' + id);
      } else {
        help.disabled = true;
        say(['archive-' + id, 'archive-gap']);
        if (!drag) revealAfterReading();
      }
    }
    function search(x, y, finger) {
      position(x, y, finger);
      let nearest, distance = radius;
      for (const id of need()) {
        const [cx, cy] = centres[id];
        const d = Math.hypot(x - cx, y - cy);
        if (d <= distance) {
          distance = d;
          nearest = id;
        }
      }
      if (nearest) capture(nearest);
    }

    function revealAfterReading() {
      // The final underline gets a full reading pause after the hand lifts.
      // Keep the original, zoomable desk for a return visit at any time.
      desk.classList.add('ar-collected');
      timer = setTimeout(showWitnesses, 2200);
    }

    function showWitnesses() {
      cancelAnimationFrame(frame);
      desk.classList.remove('ar-lift', 'ar-collected');
      const focused = desk.contains(document.activeElement) || document.activeElement === help;
      help.hidden = true;
      review.hidden = false;
      const heading = window.Trail.ui("What did the workers say?");
      const replay = t('Replay clue', 'Riascolta l’indizio');
      const result = document.createElement('div');
      result.className = 'ar-desk ar-result';
      desk.after(result);
      result.innerHTML = `<div class="ar-witnesses">
        <div class="ar-pair">
          <button type="button" data-voice="archive-signed" title="${replay}"><img src="${quill}" alt="">${speaker}${notes.signed.stamp}</button>
          <button type="button" data-voice="archive-copy" title="${replay}">${speaker}${notes.copy.stamp}</button>
        </div>
        <div class="ar-portraits">
          <button type="button" data-voice="archive-defence" title="${replay}">
            <span class="ar-frame"><img alt="" src="${hussey}"></span>
            <b>${speaker}${window.Trail.ui("Hussey")}</b><span>${notes.defence.stamp}</span></button>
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
            (id) => `<button type="button" data-archive-source="${source[id]}" aria-label="${notes[id].label} · ${notes[id].word}">
          ${clipping(id)}<span>${notes[id].label.replace('p. ', 'p.&nbsp;')}</span>${icon('search')}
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
      function display(reading) {
        result.hidden = reading;
        desk.hidden = tools.hidden = !reading;
        q('.ar-top h2').textContent = reading ? t('Your clues', 'I tuoi indizi') : t('A missing voice', 'Una voce mancante');
        review.textContent = reading ? t('Back', 'Indietro') : t('Review clues', 'Rivedi indizi');
        if (reading) measure();
      }
      display(!!state.reviewing);
      review.onclick = () => {
        state.reviewing = !state.reviewing;
        save();
        display(state.reviewing);
        (state.reviewing ? field : keep).focus({preventScroll: true});
      };
      // Children can catch sparks faster than the recordings. Keep all four
      // clues available in the final scene, including after a language change.
      root.querySelectorAll('.ar-witnesses [data-voice]:not([data-archive-keep])').forEach((button) => {
        button.addEventListener('click', () => say(button.dataset.voice));
      });
      q('.ar-mark').addEventListener('click', () => keep.click());
      if (focused) keep.focus({ preventScroll: true });
      function writeStory(){
        root.innerHTML=`<section class="ar-write paper">
         <div class="ar-question"><img src="art/trail-pose-0.webp" alt="${window.Trail.ui("Niko")}"><div><small>${window.Trail.ui("Niko’s new draft")}</small><h2>${window.Trail.ui("“The workers caused the jam!”")}</h2></div></div>
         <p id="ar-why" role="status">${window.Trail.ui("Which line can we print?")}</p>
         <div class="ar-options"><button data-write="blame"><img src="art/prop-clog.webp" alt="">${window.Trail.ui("Blame the crew")}</button><button data-write="defence"><img src="${hussey}" alt="">${window.Trail.ui("Hussey blamed the setup")}</button><button data-write="gap"><b>?</b>${window.Trail.ui("What did the crew see?")}</button></div>
         <div class="actions"><button class="secondary" data-archive-source="defence">${icon('book')} ${window.Trail.ui("Hussey’s words")}</button></div></section>`;
        q('[data-archive-source]').onclick=()=>go('album','defence');
        root.querySelectorAll('[data-write]').forEach(b=>b.onclick=()=>{
          const byline=b.dataset.write;
          if(byline==='blame'){
            sfx('jam');say('case-archive-retry');q('#ar-why').textContent=window.Trail.ui("Hussey was away. We only have his side.");b.classList.add('reconsider');return
          }
          finish({byline,first:found.find(id=>id==='clog'||id==='defence')})
        });
        say('archive-ask')
      }
      if(state.writing){writeStory();return}
      keep.addEventListener('click', () => {
        sfx('paper');
        state.writing=true;save();writeStory();
      });
    }

    const observer = new ResizeObserver(measure);
    onLeave(() => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      observer.disconnect();
    });
    score();
    found.forEach(id => markFound(id));
    measure();
    observer.observe(paper);
    magnify();
    scale.addEventListener('input', magnify);
    help.addEventListener('click', () => {
      const hint = need()[0];
      if (!hint) return;
      sfx('pop');
      sparks[hint].classList.add('ar-hinted');
      sparks[hint].innerHTML = sparkle;
      say('archive-help');
    });
    function trace() {
      frame = null;
      if (!drag) return;
      const { x, y, handle } = drag;
      search(x, handle ? y - reach : y, handle ? drag : null);
    }
    field.addEventListener('pointerdown', (e) => {
      if (drag || !e.isPrimary || e.button !== 0 || desk.classList.contains('ar-collected')) return;
      e.preventDefault();
      measure();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      const gripBox = grip.getBoundingClientRect();
      const onGrip = e.clientX >= gripBox.left - 10 && e.clientX <= gripBox.right + 10 &&
        e.clientY >= gripBox.top && e.clientY <= gripBox.bottom;
      drag = {
        id: e.pointerId, x, y, startX: x, startY: y, moved: false,
        handle: e.pointerType !== 'mouse' || onGrip, onGrip,
        target: e.target.closest('[data-spark]:enabled')?.dataset.spark
      };
      field.setPointerCapture(e.pointerId);
      field.focus({ preventScroll: true });
      desk.classList.add('ar-lift');
      // Don't discover anything on initial contact. A quick tap examines
      // the tapped spot. Once the handle moves, only the glass investigates.
      if (drag.handle) position(x, y - reach, drag);
      else position(x, y);
    });
    field.addEventListener('pointermove', (e) => {
      if (drag?.id !== e.pointerId) return;
      rect = paper.getBoundingClientRect();
      drag.x = e.clientX - rect.left;
      drag.y = e.clientY - rect.top;
      if (!drag.moved && Math.hypot(drag.x - drag.startX, drag.y - drag.startY) < 4) return;
      drag.moved = true;
      if (!frame) frame = requestAnimationFrame(trace);
    });
    function release(e) {
      if (drag?.id !== e.pointerId) return;
      cancelAnimationFrame(frame);
      frame = null;
      if (e.type === 'pointerup') {
        if (drag.moved || (drag.onGrip && !drag.target)) trace();
        else if (drag.target) {
          position(...centres[drag.target]);
          capture(drag.target);
        } else search(drag.x, drag.y);
      }
      drag = null;
      desk.classList.remove('ar-lift');
      position(focusX * rect.width, focusY * rect.height);
      if (!need().length && review.hidden) revealAfterReading();
    }
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      field.addEventListener(event, release);
    }
    field.addEventListener('keydown', (e) => {
      const step = Math.max(16, radius * 0.8);
      const dir = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[
        e.key
      ];
      if (!dir) return;
      e.preventDefault();
      search(focusX * rect.width + dir[0], focusY * rect.height + dir[1]);
    });
    // Keyboard, assistive tools and browsers dispatching a click without a pointer.
    Object.entries(sparks).forEach(([id, spark]) => spark.addEventListener('click', (e) => {
      if (e.detail !== 0) return;
      position(...centres[id]);
      capture(id);
    }));
    if (!need().length) {
      showWitnesses();
      if(!state.writing)say(state.reviewing ? 'archive-' + found[found.length - 1] : 'archive-gap');
    } else say(magnet ? ['archive-start', 'archive-power'] : 'archive-start');
  };
})();
