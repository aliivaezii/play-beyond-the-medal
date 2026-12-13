/* Run the farmer's news along six movable tracks. The subsequent repair
   is a separate report from Thompson, revealed by operating the press. */
(() => {
  'use strict';
  const { line } = window.Trail;
  line(
    'press-compare',
    'Which clue helps us check Hussey’s story?',
    'Quale indizio ci aiuta a verificare il racconto di Hussey?',
    'niko',
  );
  line(
    'press-fix',
    'Thompson said Hussey fixed a similar problem at a later test.',
    'Secondo Thompson, in una prova successiva Hussey risolse un problema simile.',
  );
  line(
    'press-result-later',
    'Hussey fixed a similar problem later. A bad setup could explain the jam. We still need the workers’ side.',
    'Più tardi Hussey risolse un problema simile. Forse la macchina si bloccò per una regolazione sbagliata. Manca la versione degli operai.',
    'niko',
  );
  line(
    'press-result-opinion',
    'Pusey thought Hussey deserved a medal. That tells us what he thought was fair. We still don’t know why the machine jammed.',
    'Per Pusey, Hussey meritava una medaglia. Ora sappiamo cosa gli sembrava giusto. Ma perché si bloccò la macchina?',
    'niko',
  );
  window.Trail.jury = ({ root, role, state: s, t, save, say, sfx, finish, icon, text, go }) => {
    const $ = (q) => root.querySelector(q);
    const turns = [2, 2, 4, 4, 2, 2];
    const hand = role === 'designer';
    // Clockwise turns away from horizontal, or a bend from west to south.
    // The lower right bend takes news coming from the north to the west.
    if (!s.rot) s.rot = [1, 0, 2, 1, 1, 0];
    const goal = [0, 0, 0, 1, 0, 0];
    const track = [
      'M0 50H100',
      'M0 50H100',
      'M0 50Q50 50 50 100',
      'M0 50Q50 50 50 0',
      'M0 50H100',
      'M0 50H100',
    ];
    const label = [t('Farmer', 'Agricoltore'), '', '', 'Thompson', '', 'Pusey'];
    function report() {
      // Original pixels: source width, crop x/y/w/h, then the highlighted phrase.
      // Keep these as live crops so magnification always uses the source scan.
      const scans = {
        defence: [
          '../hussey-room/assets/testimony-detail.webp',
          1038,
          12,
          253,
          490,
          97,
          88,
          286,
          298,
          32,
          'improperly adjusted',
        ],
        opinion: [
          '../assets/jury232.jpg',
          1400,
          94,
          1487,
          380,
          73,
          104,
          1510,
          260,
          24,
          'own individual opinion',
        ],
        later: ['../assets/jury232.jpg', 1400, 94, 1440, 380, 73, 139, 1463, 170, 24, 'mal-adjustment'],
      };
      const clip = (id) => {
        const [src, width, x, y, w, h, left, top, length, height, phrase] = scans[id];
        const pct = (n, base) => (100 * n) / base + '%';
        const label = t('Zoom in', 'Ingrandisci') + ' · ' + phrase;
        return `<button class="jp-zoom" data-fragment="${id}" aria-pressed="false"
          aria-label="${label}" aria-describedby="jp-hint jp-${id}" style="--jp-ratio:${w}/${h}">
          <span class="jp-print">
            <img src="${src}" draggable="false" alt="" style="width:${pct(width, w)};left:${pct(-x, w)};top:${pct(-y, h)}">
            <i style="left:${pct(left - x, w)};top:${pct(top - y, h)};width:${pct(length, w)};height:${pct(height, h)}"></i>
          </span>
          <span class="jp-loupe">${icon('search')}</span>
        </button><input class="jp-pan" type="range" min="0" max="100" step="1"
          aria-label="${t('Slide to read the enlarged line','Scorri per leggere la riga ingrandita')} · ${phrase}" hidden>`;
      };
      const source = (id) => {
        const citation = id === 'defence' ? 'Hussey · p. 48' : 'Pusey · p. 232';
        const name = t('Open the page', 'Apri la pagina') + ' · ' + citation;
        return `<button class="jp-source" data-source="${id}" title="${name}" aria-label="${name}" aria-describedby="jp-${id}">
          ${icon('book')}${id === 'defence' ? citation : ''}
        </button>`;
      };
      const choice = (id, voice, name) => `<article class="jp-clue">
        ${clip(id)}
        <p id="jp-${id}" data-voice="${voice}">${text(voice)}</p>
        <div class="jp-actions">
          ${source(id)}
          <button class="primary" data-lead="${id}" aria-describedby="jp-${id}">${icon(id)} ${name}</button>
        </div>
      </article>`;
      root.innerHTML = `<section class="jp-sheet paper">
        <h2 tabindex="-1" data-voice="press-compare">${text('press-compare')}</h2>
        <div class="jp-case">
          <div class="jp-account">
            <img src="../hussey-room/assets/source-portrait.webp" alt="">
            <div>${source('defence')}<p id="jp-defence" data-voice="card-defence">${text('card-defence')}</p></div>
          </div>
          ${clip('defence')}
        </div>
        <div class="jp-byline">
          <small>${t('Pusey’s jury report', 'Rapporto di Pusey')} · 1852 · p. 232</small>
          <span id="jp-hint">${icon('search')} ${t('Tap or drag to zoom', 'Tocca o trascina per ingrandire')}</span>
        </div>
        <div class="jp-evidence">
          ${choice('opinion', 'card-opinion', t('Pick the opinion', 'Scelgo il parere'))}
          ${choice('later', 'press-fix', t('Pick the repair', 'Scelgo la riparazione'))}
        </div>
      </section>`;
      root.querySelectorAll('[data-fragment]').forEach(attachLens);
      root
        .querySelectorAll('[data-source]')
        .forEach((b) => (b.onclick = () => go('album', b.dataset.source)));
      root
        .querySelectorAll('[data-lead]')
        .forEach((b) => (b.onclick = () => finish({ lead: b.dataset.lead })));
      $('.jp-sheet h2').focus({ preventScroll: true });
      say(['card-defence', 'press-compare', 'card-opinion', 'press-fix']);
    }

    function attachLens(button) {
      // Start on the whole marked phrase. Pusey's opinion starts at the left margin.
      const centre = { defence: 45, opinion: 7, later: 35 }[button.dataset.fragment];
      let start,
        dragged,
        position = centre;
      const active = () => button.getAttribute('aria-pressed') === 'true';
      const handle = button.nextElementSibling;
      handle.oninput = () => zoom(true, +handle.value);
      function zoom(on, x = centre) {
        if (on && !active()) say($('#jp-' + button.dataset.fragment).dataset.voice);
        position = Math.max(0, Math.min(100, x));
        button.style.setProperty('--jp-focus', position + '%');
        button.setAttribute('aria-pressed', String(on));
        handle.hidden = !on;
        handle.value = Math.round(position);
      }
      button.onpointerdown = (event) => {
        if (!event.isPrimary || event.button !== 0) return;
        start = event.clientX;
        dragged = false;
        button.setPointerCapture(event.pointerId);
      };
      button.onpointermove = (event) => {
        if (!button.hasPointerCapture(event.pointerId)) return;
        if (!dragged && Math.abs(event.clientX - start) < 5) return;
        const rect = button.getBoundingClientRect();
        dragged = true;
        button.classList.add('jp-moving');
        zoom(true, (100 * (event.clientX - rect.left)) / rect.width);
      };
      button.onlostpointercapture = () => button.classList.remove('jp-moving');
      button.onclick = (event) => {
        if (!dragged || !event.detail) zoom(!active());
      };
      button.onkeydown = (event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        zoom(true, position + (event.key === 'ArrowLeft' ? -12 : 12));
      };
    }
    if (s.printed) {
      report();
      return;
    }
    root.innerHTML = `<section class="jp">
      <div class="jp-top"><h2>${t('Fix the news tracks', 'Ripara i binari')}</h2>
      <button class="secondary" id="jp-help" data-voice="press-help">✦ ${t('Hint', 'Aiuto')}</button></div>
      <div class="jp-desk"><div class="jp-box">
        <div class="jp-track">${[0, 1, 2, 5, 4, 3]
          .map(
            (
              i,
            ) => `<button data-track="${i}" aria-label="${t('Turn track', 'Gira binario')} ${i + 1} ${label[i]}">
        <svg viewBox="0 0 100 100" aria-hidden="true">
           <path class="jp-guide" d="${track[i]}" />
           <g><path class="jp-channel" d="${track[i]}" /><path class="jp-rail" d="${track[i]}"/><path class="jp-news" d="${track[i]}"/></g>
        </svg>
        ${label[i] ? `<small>${label[i]}</small>` : ''}
        </button>`,
          )
          .join('')}</div>
        <div class="jp-route"><i data-voice="farmer">${icon('wheat')}</i>➜<i data-voice="thompson">${icon('talk')}</i>➜<i data-voice="pusey">${icon('quill')}</i></div>
      </div>
      <div class="jp-engine">
        <div class="jp-gears">${icon('gear')}${icon('gear')}</div>
        <div class="jp-letter">${icon('book')} <b>p. 232</b></div>
        <div class="jp-roller"></div>
        <button id="jp-lever" class="primary" data-voice="print-page">${icon('arrow')} ${t('Print', 'Stampa')}</button>
      </div></div>
      <div class="jp-progress" aria-live="polite"></div></section>`;
    const buttons = Array.from(root.querySelectorAll('[data-track]')).sort(
      (a, b) => a.dataset.track - b.dataset.track,
    );
    const connected = () => s.rot.findIndex((r, i) => r % turns[i] !== goal[i]);
    let reached = 0;
    function draw(silent = false) {
      const pos = connected(),
        n = pos < 0 ? 6 : pos;
      buttons.forEach((b, i) => {
        const angle = (s.rot[i] - goal[i]) * 90;
        b.querySelector('g').style.transform = 'rotate(' + angle + 'deg)';
        b.classList.toggle('jp-on', i < n);
        b.disabled = i < n;
        b.classList.toggle('jp-next', i === pos);
        b.classList.toggle('jp-power', hand);
      });
      $('.jp-progress').innerHTML =
        `<strong>${n}/6</strong> ${n === 6 ? text('print-page') : t('Tap the tracks. Keep the gold line going!', 'Tocca i binari e continua la linea dorata!')}`;
      $('.jp-engine').classList.toggle('jp-ready', n === 6);
      $('#jp-lever').disabled = n < 6;
      $('#jp-help').disabled = n === 6;
      if (!silent) {
        if (n === 6) {
          sfx('spark');
          say([
            ...(reached < 1 ? ['farmer'] : []),
            ...(reached < 4 ? ['thompson'] : []),
            'pusey',
            'print-page',
          ]);
        } else if (n >= 4 && reached < 4) {
          sfx('pop');
          say(reached === 0 ? ['farmer', 'thompson'] : 'thompson');
        } else if (n >= 1 && reached === 0) {
          sfx('pop');
          say('farmer');
        } else sfx('click');
      }
      reached = n;
    }
    function turn(i, help = false) {
      const focused = document.activeElement === buttons[i];
      if (help) {
        while (s.rot[i] % turns[i] !== goal[i]) s.rot[i]++;
      } else s.rot[i]++;
      draw();
      save();
      if (focused && buttons[i].disabled)
        (buttons[connected()] || $('#jp-lever')).focus({ preventScroll: true });
    }
    buttons.forEach((b, i) => (b.onclick = () => turn(i)));
    $('#jp-help').onclick = () => {
      const i = connected();
      if (i !== -1) turn(i, true);
    };
    $('#jp-lever').onclick = () => {
      if (connected() !== -1) return;
      s.printed = true;
      save();
      sfx('paper');
      report();
    };
    draw(true);
    say(
      connected() === -1
        ? ['pusey', 'print-page']
        : ['press', ...(hand ? ['press-guide'] : []), 'press-help'],
    );
  };
})();
