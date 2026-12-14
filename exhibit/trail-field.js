/* A toy field experiment. The four stop counts come from the game design.
   Neither the illustration nor the settings reconstruct an 1851 trial. */
(function () {
  'use strict';
  const { line } = window.Trail;

  line(
    'field-start',
    'Our toy reaper jammed three times! Change one thing and try to beat it.',
    'La nostra piccola mietitrice si è bloccata tre volte! Cambia una cosa e prova a fare meglio.',
    'mira',
  );
  line(
    'field-flags',
    'Your scout flags mark where the wheel will stick.',
    'Le tue bandierine indicano dove si bloccherà la ruota.',
    'mira',
  );
  line(
    'field-ad',
    'Tap the old print. Can you spot the horses pulling the reaper?',
    'Tocca la vecchia stampa. Vedi i cavalli che trainano la mietitrice?',
    'niko',
  );
  line(
    'field-counts',
    'The print shows two horses. Our game made up the number of stops.',
    'Nella stampa si vedono due cavalli. Il numero di fermate è inventato per il gioco.',
    'mira',
  );
  line('field-lower', 'Lower the blade.', 'Sposta la lama in basso.', 'mira');
  line('field-raise', 'Raise the blade.', 'Sposta la lama in alto.', 'mira');
  line('field-dry', 'Dry the grain.', 'Asciuga il grano.', 'mira');
  line('field-wet', 'Dampen the grain.', 'Bagna il grano.', 'mira');
  line('field-go', 'Press Go!', 'Premi Via!', 'mira');
  line('field-jam', 'Stuck! Tap the glowing wheel.', 'Si è bloccata! Tocca la ruota luminosa.', 'mira');
  line(
    'field-blade',
    'Just one stop! You lowered the blade and kept the grain damp.',
    'Si è fermata una volta sola! Hai abbassato la lama e il grano è rimasto umido.',
    'niko',
  );
  line(
    'field-crop',
    'Two stops! You dried the grain and kept the blade high.',
    'Si è fermata due volte! Hai asciugato il grano e la lama è rimasta alta.',
    'niko',
  );
  line(
    'field-keep',
    'Keep this model result or play again.',
    'Conserva il risultato del modellino o gioca ancora.',
    'mira',
  );
  line(
    'field-both',
    'No stops! But which change helped? Put one thing back and go again.',
    'Non si è mai fermata! Ma quale modifica è servita? Rimetti a posto una cosa e riprova.',
    'mira',
  );
  line(
    'field-same',
    'Three stops again. Change one thing and try another run!',
    'Si è fermata ancora tre volte. Cambia una cosa e riprova!',
    'mira',
  );

  const row = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const rotate = (n, element) => row(n, (i) => `<g transform="rotate(${(i * 360) / n})">${element}</g>`);

  // A cut-paper panorama. Shorter screens see the middle of the same landscape.
  function panorama() {
    return `
    <defs>
      <linearGradient id="tf-sky" x2="0" y2="1">
        <stop stop-color="#6ac8dd"/><stop offset=".64" stop-color="#fff5c3"/>
      </linearGradient>
      <linearGradient id="tf-earth" x2="0" y2="1">
        <stop stop-color="#e1ae53"/><stop offset="1" stop-color="#a66037"/>
      </linearGradient>
      <linearGradient id="tf-hill" x2="0" y2="1">
        <stop stop-color="#aaca67"/><stop offset="1" stop-color="#599751"/>
      </linearGradient>
      <pattern id="tf-stripes" width="70" height="70" patternUnits="userSpaceOnUse" patternTransform="rotate(58)">
        <rect x="0" width="16" height="70" fill="#ffef97"/>
      </pattern>
      <g id="tf-cloud" fill="#fffbea">
        <path d="M0 0Q-6 -19 20 -19Q28 -56 65 -36Q79 -36 84 -19Q112 -19 111 0Z"/>
        <path d="M16 -1H134M67 8H122" stroke="#fffbea" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g id="tf-tree">
        <path d="M-25 -37Q-32 -54 -14 -79Q5 -103 22 -61Q37 -31 17 -18Q-12 -6 -25 -37" fill="#256858"/>
        <path d="M-25 -37Q-32 -54 -14 -79Q2 -101 11 -62Q16 -18 -25 -37" fill="#478c56"/>
        <path d="M-21 -61Q-7 -94 6 -74Q-5 -80 -9 -52" fill="#a8c85b"/>
        <path d="M0 0L-3 -51M-4 -21L-15 -36M-3 -27L9 -46" stroke="#594432" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g id="tf-fence" stroke="#764530" stroke-width="2">
        <path d="M-2 0H63V10H-2M-2 18H63V27H-2" fill="#cf8951"/>
        <path d="M0 32V-7L5 -12L12 -7V32" fill="#eda45f"/>
        <path d="M3 -6V24M14 3H58" stroke="#ffcd86"/>
        <circle cx="7" cy="3" r="1"/>
      </g>
      <g id="tf-flower">
        ${rotate(6, '<ellipse cy="-6" ry="6" rx="3.3" fill="#fffbea"/>')}
        <circle r="5" fill="#ed962e"/>
      </g>
    </defs>
    <rect width="1000" height="360" fill="url(#tf-sky)"/>
    <g class="tf-horizon">
    <g transform="translate(346 65)">
      ${rotate(12, '<path d="M0 -43V-51" stroke="#fff4b1" stroke-width="4" stroke-linecap="round"/>')}
      <circle r="35" fill="#ffe574" stroke="#fff5c4" stroke-width="5"/>
      <path d="M-25 -7Q-22 -22 -7 -23" stroke="#fffbe0" stroke-width="5" fill="none" stroke-linecap="round"/>
    </g>
    <g opacity=".95">
      <use href="#tf-cloud" x="48" y="58"/><use href="#tf-cloud" x="417" y="89"/>
      <use href="#tf-cloud" x="775" y="67"/>
      <use href="#tf-cloud" transform="translate(210 96)scale(.62)"/>
      <use href="#tf-cloud" transform="translate(667 48)scale(.55)"/>
    </g>
    <path d="M462 39q6 -2 12 6q4 -9 12 -9M492 28q5 -2 9 4q3 -6 9 -7M535 53q6 -2 12 6q4 -9 12 -9" stroke="#428681" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M0 139Q96 100 185 144Q277 99 423 135Q571 87 675 127Q856 90 1000 118V244H0" fill="#7fb996"/>
    <path d="M0 155Q180 91 352 139T676 135Q818 90 1000 142V240H0" fill="#c6d46b"/>
    <path d="M0 153Q160 92 352 140T676 135Q818 90 1000 142V240H0" fill="url(#tf-stripes)" opacity=".55"/>
    <path d="M200 225Q490 137 596 140Q841 118 1000 181V278H200" fill="url(#tf-hill)"/>
    <path d="M587 147C640 147 560 164 662 165Q757 175 657 202H544C724 163 494 181 587 147" fill="#fccd70"/>
    <g transform="translate(601 141)" stroke-linejoin="round" stroke="#70412c" stroke-width="2.5">
      <ellipse cx="9" cy="5" rx="43" ry="5" fill="#518a47" stroke="none"/>
      <path d="M-25 3L-17 -69H17L25 3Z" fill="#ffe9ad"/>
      <path d="M8 -69L9 3H25L17 -69" fill="#e9a963" stroke="none"/>
      <path d="M-23 -66L-7 -86Q0 -92 6 -86L23 -66Z" fill="#b64534"/>
      <path d="M-7 3V-11A7 7 0 0 1 7 -11V3M-4 -39H4V-29H-4Z" fill="#39685b"/>
      <g transform="translate(0 -61)">
        <g class="tf-sails">
          ${rotate(4, '<path d="M0 0V-56H-12L-9 -20H0" fill="#fffce1"/><path d="M0 -47H-11M0 -38H-10M0 -29H-9" stroke-width="1.5"/>')}
          <circle r="6" fill="#ec833e"/>
        </g>
      </g>
    </g>
    <g transform="translate(312 155)" stroke="#75412f" stroke-linejoin="round" stroke-width="2">
      <path d="M-35 5V-21L-13 -44H28L40 -23V5Z" fill="#bf4934"/>
      <path d="M-38 -19L-14 -47H29L45 -19H1L-14 -40L-32 -19Z" fill="#385963"/>
      <path d="M-24 5V-14H-7V5ZM-19 -25H-13V-19H-19Z" fill="#5a3827" stroke="#ffe2a1"/>
      <path d="M-23 4L-8 -13M-23 -13L-8 4M14 -10H29M14 0H29" stroke="#ffe2a1"/>
    </g>
    ${[39, 90, 116, 230, 256, 364, 387, 524, 542, 661, 686, 817, 903, 953]
      .map(
        (x, i) =>
          `<use href="#tf-tree" transform="translate(${x} ${161 + (i % 4) * 3})scale(${0.5 + (i % 5) * 0.1})"/>`,
      )
      .join('')}
    <path d="M0 125Q217 155 381 177T701 166T1000 143V236H0" fill="url(#tf-hill)"/>
    ${row(96, (i) => `<circle cx="${(i * 61) % 1000}" cy="${174 + ((i * 19) % 28)}" r="${(i % 3) + 1}" fill="${i % 2 ? '#fcea78' : '#fdf9dd'}"/>`)}
    </g>
    <g class="tf-ground">
    <g transform="translate(-10 196)">${row(17, (i) => `<use href="#tf-fence" x="${i * 60}"/>`)}</g>
    <rect y="225" width="1000" height="135" fill="url(#tf-earth)"/>
    <path d="M0 311H1000" stroke="#ffde85" stroke-width="7"/>
    <path d="M0 317H1000" stroke="#724530" stroke-width="6"/>
    ${row(63, (i) => `<path d="M${i * 16} ${322 + ((i * 23) % 21)}l5 -1" stroke="#7b4830" stroke-width="4" stroke-linecap="round"/>`)}
    <g fill="#4a883e">
      ${row(44, (i) => `<ellipse cx="${i * 24}" cy="${368 + ((i * 19) % 15)}" rx="33" ry="${27 + (i % 4) * 6}"/>`)}
    </g>
    <g stroke="#c3cf54" stroke-width="4" stroke-linecap="round">
      ${row(70, (i) => `<path d="M${i * 15} ${349 + ((i * 23) % 17)}l-6 -9m6 9l5 -7"/>`)}
    </g>
    ${row(18, (i) => `<use href="#tf-flower" transform="translate(${(i * 153) % 1000} ${343 + ((i * 5) % 17)})scale(${0.45 + (i % 4) * 0.2})"/>`)}
    </g>
    `;
  }

  function wheat() {
    return `
    <defs>
      <g id="tf-stalk" stroke-linecap="round">
        <path d="M0 0V-87" stroke="#985a22" stroke-width="5"/>
        <path d="M0 0V-86" stroke="#ffe897" stroke-width="3"/>
        <path d="M0 -24Q-20 -32 -12 -48M0 -11Q17 -22 13 -39" fill="#fff3ac"/>
        <path d="M0 -55Q-11 -64 0 -86Q11 -69 0 -55" fill="#fbbe33" stroke="#a76418" stroke-width="1.5"/>
        <path d="M0 -56L-5 -62M0 -66L-6 -72M0 -76L3 -80M0 -60L6 -66M0 -70L4 -74" stroke="#fff1a1" stroke-width="3"/>
      </g>
      <pattern id="tf-rows" width="69" height="118" patternUnits="userSpaceOnUse" y="185">
        <rect y="46" width="69" height="72" fill="#e39326"/>
        ${row(5, (i) => `<use href="#tf-stalk" transform="translate(${i * 13 + 6} 102) rotate(${((i * 7) % 20) - 10})scale(1 ${0.9 + ((i * 3) % 5) * 0.06})"/>`)}
        ${row(4, (i) => `<use href="#tf-stalk" transform="translate(${i * 15 + 8} 118) rotate(${i * 5 - 8})scale(1 ${0.68 + ((i * 3) % 4) * 0.08})"/>`)}
      </pattern>
      <pattern id="tf-stubble" width="25" height="84" patternUnits="userSpaceOnUse" y="222">
        <path d="M6 80L2 65M13 80V62M20 80L23 65" stroke="#9e6129" stroke-width="6" stroke-linecap="round"/>
        <path d="M6 79L2 64M13 79V61M20 79L23 64" stroke="#ffdf77" stroke-width="4" stroke-linecap="round"/>
      </pattern>
      <g id="tf-drop">
        <path d="M0 -10Q-14 8 0 9Q14 8 0 -10" fill="#66cff1" stroke="#276882" stroke-width="2.5"/>
        <path d="M-3 -1Q-6 4 -2 5" stroke="white" fill="none" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <clipPath id="tf-trim"><rect class="tf-trim" y="155" height="151"/></clipPath>
    </defs>
    <rect class="tf-stubble" y="270" height="36" fill="url(#tf-stubble)"/>
    <g clip-path="url(#tf-trim)">
      <rect width="1000" y="185" height="118" fill="url(#tf-rows)"/>
      <g class="tf-dew">${row(12, (i) => `<use href="#tf-drop" x="${i * 80 + 27}" y="${202 + ((i * 71) % 24)}"/>`)}</g>
    </g>
    `;
  }

  function cart() {
    return `
    <g class="tf-cart">
      <ellipse cx="46" cy="47" rx="119" ry="9" fill="#783d23" opacity=".62"/>
      <g class="tf-machine" stroke="#342e28" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
        <g transform="translate(82 21)">
          <g class="tf-small">
            <circle r="24" fill="#a16b3a"/>
            <circle r="17" fill="#fcb347"/>
            ${rotate(6, '<path d="M0 0V-16" stroke="#7f4e2c"/>')}
            <path d="M0 -21H6" stroke="#fff4ab"/>
            <circle r="7" fill="#e55138"/>
          </g>
        </g>
        <path d="M-61 -9L-70 -43L21 -45L61 -23L93 -6L93 8H-45Z" fill="#bf3a2a"/>
        <path d="M-53 -17H22L15 -40H-62Z" fill="#f87147" stroke="none"/>
        <path d="M-65 -43H19L56 -24H-63Z" fill="#ec563e"/>
        <path d="M-58 -36H16" stroke="#ffc362"/>
        <path d="M-55 -41L-65 -73M-64 -73H-35L-17 -41M-73 -73H-52" fill="none" stroke-width="8"/>
        <path d="M-73 -74H-52" stroke="#f68442"/>
        <path d="M17 -46L31 -67L42 -37" fill="#fac349"/>
        <path d="M-9 -46L-13 -79" stroke-width="6"/>
        <circle cx="-13" cy="-79" r="7" fill="#e65d42"/>
        <path d="M24 -15L86 0L125 -33" fill="none" stroke-width="15"/>
        <path d="M24 -16L86 -1L125 -34" fill="none" stroke="#ffbb34" stroke-width="8"/>
        <g class="tf-cut">
          <g transform="translate(119 -32)">
            <g class="tf-reel">
              <circle r="42" stroke="#753f29" stroke-width="8" fill="#f38a27" fill-opacity=".26"/>
              <circle r="42" stroke="#ffcb65" stroke-width="3" fill="none"/>
              ${rotate(6, '<path d="M0 0V-44M-6 -44H6" stroke-width="9"/><path d="M0 0V-44M-6 -44H6" stroke="#e85a35" stroke-width="4"/>')}
              <path d="M-7 -44H7" stroke="#fff4ab" stroke-width="6"/>
              <circle r="11" fill="#fdaf30"/><circle r="3" fill="#fff7d1" stroke="none"/>
            </g>
          </g>
          <path d="M59 2H145L180 -8L167 8L74 17Z" fill="#6ba6b7"/>
          <path d="M67 5H143L166 0" fill="none" stroke="#eaf9f4" stroke-width="3"/>
          <path d="M30 -4L111 -31" stroke-width="7"/>
        </g>
        <g class="tf-big">
          <circle r="45" fill="#364747"/><circle r="37" fill="#9c462b"/>
          <circle r="33" fill="#813d2c" stroke="#ffd573" stroke-width="5"/>
          ${rotate(10, '<path d="M0 0V-33" stroke="#ee9c3c" stroke-width="6"/><path d="M-3 -39H3" stroke="#62716a" stroke-width="3"/>')}
          <circle r="14" fill="#ed633d"/><circle r="7" fill="#fff6cc"/>
          <path d="M-5 -39H5" stroke="#fff6cc" stroke-width="5"/>
        </g>
        <path d="M-48 -16Q-32 -57 1 -53Q36 -52 47 -16L40 -14Q24 -48 1 -45Q-28 -44 -40 -11Z" fill="#ffb63d"/>
        <path d="M48 1H97" stroke-width="7"/>
        <g class="tf-crank">
          <path d="M0 0H72" stroke-width="10"/>
          <path d="M0 0H72" stroke="#f4b65b" stroke-width="5"/>
          <circle r="7" fill="#e45838" stroke-width="3"/><circle r="3" fill="#fff1b0" stroke="none"/>
          <circle cx="72" r="5" fill="#ffcf66" stroke-width="3"/>
        </g>
      </g>
      <g class="tf-flakes">
        ${row(10, (i) => `<path style="--dx:${-24 - i * 18}px;--dy:${-57 - ((i * 37) % 80)}px;--delay:${-i * 0.079}s" d="M83 -32l12 -7" stroke="${i % 2 ? '#fff7b2' : '#f49826'}" stroke-linecap="round" stroke-width="${3 + (i % 4)}"/>`)}
      </g>
    </g>`;
  }

  const icon = {
    blade:
      '<path d="M3 27H30L43 21L36 33H8Z" fill="#88c6cc"/><path d="M8 30H30" stroke="#fff"/><path d="M22 4V21M14 13L22 21L30 13" fill="none"/>',
    crop: '<path d="M15 40Q2 28 17 10Q38 22 17 40" fill="#79d8ec"/><path d="M11 24Q7 32 14 33" stroke="white" fill="none"/><circle cx="32" cy="14" r="9" fill="#ffc847"/><path d="M32 2V0M41 6L43 4M44 15H46M21 5L19 3"/>',
    go: '<path d="M10 5Q10 1 15 4L40 19Q44 22 40 25L15 40Q10 43 10 39Z" fill="#146c65"/>',
    again: '<path d="M8 17A16 16 0 1 1 7 28M6 5V18H19" stroke-width="5" fill="none"/>',
    keep: '<path d="M5 22L17 35L40 8" stroke-width="8" fill="none"/>',
    stop: '<path d="M14 3H30L41 14V30L30 41H14L3 30V14Z" fill="#ef714d"/><path d="M16 15V29M28 15V29" stroke="#fff6db" stroke-width="6"/>',
    wheat:
      '<path d="M6 39L32 10" stroke-width="4"/><path d="M17 29Q3 30 6 15Q17 18 17 29Q26 26 31 34Q21 39 17 29M26 19Q13 17 18 5Q27 9 26 19Q35 16 41 24Q32 29 26 19M30 14Q28 2 41 3Q41 14 30 14" fill="#ffc843"/>',
  };

  function art(name) {
    return `<svg viewBox="0 0 44 44" aria-hidden="true" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${icon[name]}</svg>`;
  }

  window.Trail.field = function (ctx) {
    const { root, role, t, state, say, sfx, finish, onLeave, save, go, icon } = ctx;
    const scout = role === 'investigator';
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const low = () => !!state.blade;
    const dry = () => !!state.crop;
    const changed = () => low() !== dry();
    const variable = () => (low() ? 'blade' : 'crop');
    const stops = () => 3 - Number(dry()) - Number(low()) * 2;
    const mark = (n) => n / (stops() + 1);
    const driving = () => state.phase === 'drive' || state.phase === 'jam';
    const done = () => state.phase === 'finish';
    const select = (selector) => root.querySelector(selector);
    const control = (key) => select(`[data-field="${key}"]`);
    const focus = (key) => control(key).focus({ preventScroll: true });
    const copy = {
      blade: [t('High blade', 'Lama alta'), t('Low blade', 'Lama bassa')],
      crop: [t('Damp grain', 'Grano umido'), t('Dry grain', 'Grano asciutto')],
      go: t('Go!', 'Via!'),
      again: t('Play again', 'Rigioca'),
      keep: t('Keep clue', 'Prendi indizio'),
      wheel: t('Tap the wheel!', 'Tocca la ruota!'),
    };
    root.innerHTML = `
      <section class="tf-field">
        <header class="tf-intro">
          <h2>${art('wheat')}${t('Harvest time', 'La mietitura')}</h2>
          <div class="tf-model">${t('Toy model', 'Modellino')}</div>
          <div class="tf-score" role="status">${art('stop')}
            <span>${t('Stops', 'Fermate')}</span>
            <b>3</b><span>→</span><strong>?</strong>
          </div>
        </header>
        <div class="tf-workspace">
          <div class="tf-stage">
            <svg class="tf-scene" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${panorama()}<g class="tf-lane">${wheat()}${cart()}</g><g class="tf-flags"></g></svg>
            <button type="button" class="tf-wheel" data-field="wheel" data-voice="field-jam" hidden>
              <span>${copy.wheel}</span>
            </button>
            <div class="tf-flag" hidden></div>
            <div class="tf-meter" aria-hidden="true"><div><i></i></div></div>
            <div class="tf-bonus" hidden>
              <span role="status">${window.Trail.language.bonus[document.documentElement.lang] || 'Bonus'} <b>0 / 3</b></span>
              ${row(3, (i) => `<button type="button" data-sheaf="${i}" aria-label="${t('Collect wheat', 'Raccogli il grano')} ${i + 1}">${art('wheat')}</button>`)}
            </div>
          </div>
          <div class="tf-actions"></div>
          <button type="button" class="tf-ad" data-field-source="fieldPrint" data-voice="field-ad">
            <img src="../assets/hussey.jpg" draggable="false" alt="${t('Two horses pull a reaper.', 'Due cavalli trainano una mietitrice.')}">
            <span>
              <b>${t('Hussey’s reaper', 'Mietitrice di Hussey')}</b>
              <small>${t('Undated print', 'Stampa senza data')}</small>
              <strong>${t('Our stop count is made up.', 'Il numero di fermate è inventato.')}</strong>
            </span>
            <i aria-hidden="true">${icon('search')}</i>
          </button>
        </div>
      </section>`;
    const field = select('.tf-field');
    const scene = select('.tf-scene');
    const wheel = control('wheel');
    const big = select('.tf-big');
    const small = select('.tf-small');
    const reel = select('.tf-reel');
    const machine = select('.tf-cart');
    const crank = select('.tf-crank');
    const lane = select('.tf-lane');
    const ground = select('.tf-ground');
    const horizon = select('.tf-horizon');
    const stage = select('.tf-stage');
    const bonus = select('.tf-bonus');
    const sheaves = [...bonus.querySelectorAll('button')];
    const tally = bonus.querySelector('b');
    const trim = select('.tf-trim');
    const stubble = select('.tf-stubble');
    const flag = select('.tf-flag');
    const score = select('.tf-score strong');
    const actions = select('.tf-actions');
    const meter = select('.tf-meter i');
    // The local file matches Commons, reproduced by Greeno (X5).
    // It illustrates how a reaper was drawn, not the outcome of a field trial.
    const advert = select('.tf-ad');
    advert.onclick = () => {
      sfx('paper');
      go('album', advert.dataset.fieldSource);
    };
    const layout = {};
    const resumed = state.phase === 'drive' && Number.isFinite(state.distance);
    let progress = done() ? 1 : resumed ? state.distance : mark(state.count || 0);
    let frame;
    let active = true;
    let returning = false;
    let keyboardRun = false;
    let lastZone = -1;

    // Optional side challenge. It never changes the experiment or blocks a clue.
    // At a jam, missed ears can be rescued. Keyboard and reduced-motion play
    // let the player gather the ears at any time, including at the finish.
    function updateBonus() {
      const zone = Math.min(2, Math.floor(progress * 3));
      const untimed = keyboardRun || reduced.matches;
      const caught = state.sheaves || 0;
      const count = sheaves.filter((_, i) => caught & (1 << i)).length;
      lastZone = zone;
      tally.textContent = count + ' / 3';
      bonus.hidden = !driving() && !done();
      bonus.classList.toggle('tf-full', count === 3);
      const call = select('.tf-call span');
      if (call)
        call.textContent =
          count === 3
            ? t('Full basket!', 'Cesto pieno!')
            : !untimed && caught & (1 << zone)
              ? t('Keep cutting…', 'Continua a tagliare…')
              : t('Tap the golden wheat!', 'Tocca le spighe dorate!');
      const focused = bonus.contains(document.activeElement);
      sheaves.forEach((b, i) => {
        const kept = !!(caught & (1 << i));
        const lit =
          untimed ||
          (state.phase === 'jam' && i <= zone) ||
          (state.phase === 'drive' && i === zone && !returning);
        b.disabled = kept || !lit;
        if (kept !== b.classList.contains('tf-kept')) {
          b.classList.toggle('tf-kept', kept);
          b.innerHTML = kept ? art('keep') : art('wheat');
        }
      });
      if (focused && !bonus.contains(document.activeElement))
        sheaves.find((b) => !b.disabled)?.focus({ preventScroll: true });
    }

    sheaves.forEach((b, i) => {
      b.onclick = () => {
        if (b.disabled) return;
        state.sheaves = (state.sheaves || 0) | (1 << i);
        updateBonus();
        sfx(state.sheaves === 7 ? 'spark' : 'pop');
        save();
      };
    });

    function position() {
      const distance = layout.track * progress;
      const x = layout.start + distance;
      const front = x + 120;
      // Travel, wheel angles and the crank share the same distance. The pin
      // rides a 21-unit radius and the 72-unit connecting rod ends on y=1.
      const theta = distance / 45;
      const angle = (theta * 180) / Math.PI;
      const cx = 21 * Math.cos(theta),
        cy = 21 * Math.sin(theta);
      const tilt = (Math.asin((1 - cy) / 72) * 180) / Math.PI;
      const camera = layout.pan * progress;
      if (layout.pan) {
        const shift = `translate(${-camera} 0)`;
        ground.setAttribute('transform', shift);
        lane.setAttribute('transform', shift);
      }
      machine.setAttribute('transform', `translate(${x} 263)`);
      big.setAttribute('transform', `rotate(${angle})`);
      small.setAttribute('transform', `rotate(${(angle * 45) / 24})`);
      reel.setAttribute('transform', `rotate(${angle * 1.25})`);
      crank.setAttribute('transform', `translate(${cx} ${cy}) rotate(${tilt})`);
      trim.setAttribute('x', front);
      trim.setAttribute('width', layout.track * (1 - progress));
      meter.style.transform = `scaleX(${progress})`;
      if (!wheel.hidden) wheel.style.left = `${(100 * (x - camera)) / layout.width}%`;
      if (state.phase === 'drive') state.distance = returning ? 0 : progress;
      if (state.phase === 'drive' && Math.floor(progress * 3) !== lastZone) updateBonus();
    }

    function flags() {
      // Only investigators get a live forecast when testing settings.
      select('.tf-flags').innerHTML =
        !scout || done()
          ? ''
          : row(stops(), (i) => {
              if (i < (state.count || 0)) return '';
              const x = layout.start + (layout.track - layout.pan) * mark(i + 1);
              return `<g transform="translate(${x} 166)" stroke="#452e24" stroke-width="3" stroke-linejoin="round">
          <path d="M0 -21V33"/><path d="M0 -23L28 -14L0 -4Z" fill="#fa6645"/>
          <circle cy="-23" r="3" fill="#ffcc47"/>
        </g>`;
            });
    }

    function resize() {
      const w = stage.clientWidth;
      const landscape = matchMedia('(orientation: landscape) and (max-height: 520px)').matches;
      const width = landscape ? 940 : Math.max(530, Math.min(1000, Math.round(w * 0.81 + 224)));
      // On phones follow the machine across a full-length row. Calm mode has
      // a fixed camera, plus only the movement needed to locate the next jam.
      const pan = reduced.matches ? 0 : 1000 - width;
      Object.assign(layout, { width, pan, start: 92, track: width + pan - 287 });
      lane.removeAttribute('transform');
      ground.removeAttribute('transform');
      horizon.setAttribute('transform', `translate(${(width - 1000) / 2} 0)`);
      scene.setAttribute('viewBox', `0 0 ${width} 360`);
      scene.style.aspectRatio = `${width} / 360`;
      wheel.style.width = `${11600 / width}%`;
      stubble.setAttribute('x', layout.start + 120);
      stubble.setAttribute('width', layout.track);
      position();
      flags();
      updateBonus();
    }

    const bladeCue = () => (low() ? 'field-raise' : 'field-lower');
    const cropCue = () => (dry() ? 'field-wet' : 'field-dry');
    function setting(key, voice) {
      const value = Number(!!state[key]);
      return `<button type="button" class="tf-setting" data-field="${key}" data-voice="${voice}" aria-pressed="${!!value}">
        ${art(key)}<span>${copy[key][value]}</span>
        <i class="tf-switch" aria-hidden="true"></i>
      </button>`;
    }

    function button(key, voice) {
      return `<button type="button" class="${key === 'again' ? 'secondary' : 'primary'}" data-field="${key}" data-voice="${voice}">${art(key)}${copy[key]}</button>`;
    }

    function show() {
      field.dataset.phase = state.phase || 'setup';
      field.classList.toggle('tf-low', low());
      field.classList.toggle('tf-dry', dry());
      field.classList.toggle('tf-discovery', done() && changed());
      advert.dataset.voice = done() && changed() ? 'field-counts' : 'field-ad';
      wheel.hidden = state.phase !== 'jam';
      score.textContent = driving() || done() ? state.count : '?';
      flag.hidden = !done();
      if (done()) {
        flag.textContent = changed()
          ? t('Fewer stops!', 'Meno fermate!')
          : low()
            ? t('Two changes! Undo one.', 'Due modifiche! Annullane una.')
            : t('Same run! Change one thing.', 'Stessa prova! Cambia una cosa.');
      }
      if (driving()) {
        actions.innerHTML = wheel.hidden
          ? `<div class="tf-current tf-call">${art('wheat')}<span></span></div>`
          : `<div class="tf-current">${art('blade')}${copy.blade[Number(low())]}</div>
          <div class="tf-current">${art('crop')}${copy.crop[Number(dry())]}</div>
          <div class="tf-current">${art('stop') + t('Stuck!', 'Bloccata!')}</div>`;
      } else if (done() && changed()) {
        const key = variable();
        actions.innerHTML = `<div class="tf-difference">${art(key)}<span>${copy[key][0]} → ${copy[key][1]}</span></div>
          ${button('again', 'field-keep')}${button('keep', 'field-keep')}`;
      } else {
        actions.innerHTML =
          setting('blade', bladeCue()) + setting('crop', cropCue()) + button('go', 'field-go');
      }
      position();
      flags();
      updateBonus();
    }

    function announce() {
      if (state.phase === 'jam') return say('field-jam');
      if (state.phase === 'drive') return say([]);
      if (done() && changed()) return say(['field-' + variable(), 'field-counts', 'field-keep']);
      const intro = done() ? (low() ? 'field-both' : 'field-same') : 'field-start';
      say([
        intro,
        ...(scout && !done() ? ['field-flags'] : []),
        bladeCue(),
        cropCue(),
        'field-go',
        'field-ad',
      ]);
    }

    function checkpoint() {
      state.count = (state.count || 0) + (progress < 1 ? 1 : 0);
      state.phase = progress < 1 ? 'jam' : 'finish';
      delete state.distance;
      save();
      sfx(done() ? (changed() ? 'win' : 'spark') : 'jam');
      const shouldFocus =
        field.contains(document.activeElement) || document.activeElement === document.body;
      show();
      announce();
      if (shouldFocus) focus(!done() ? 'wheel' : changed() ? 'keep' : 'blade');
    }

    function travel(reset = false) {
      cancelAnimationFrame(frame);
      returning = reset;
      const start = progress;
      const end = reset ? 0 : mark((state.count || 0) + 1);
      const span = Math.max(0, end - start);
      const duration = reset ? (reduced.matches ? 1750 : 1250) : (2900 + 620 * (stops() + 1)) * span;
      let prev,
        elapsed = 0;
      function step(now) {
        if (!active) return;
        const dt = now - (prev ?? now);
        prev = now;
        // A sleeping tab, a source lookup or a dropped frame must never send
        // the machine straight to a jam or consume an entire bonus window.
        if (document.hidden || document.getElementById('source-desk')?.open) {
          frame = requestAnimationFrame(step);
          return;
        }
        elapsed += Math.min(50, dt);
        const p = duration ? Math.min(1, elapsed / duration) : 1;
        if (p === 1) {
          progress = end;
          if (reset) {
            returning = false;
            position();
            updateBonus();
            if (state.phase === 'drive') travel();
          } else checkpoint();
          return;
        }
        if (dt && elapsed) {
          // Short acceleration and braking ramps around a steady cutting speed.
          const ramp = 0.16;
          const move =
            p < ramp
              ? (p * p) / (2 * ramp)
              : p > 1 - ramp
                ? 1 - ramp - ((1 - p) * (1 - p)) / (2 * ramp)
                : p - ramp / 2;
          progress = start + ((end - start) * move) / (1 - ramp);
          position();
        }
        frame = requestAnimationFrame(step);
      }
      frame = requestAnimationFrame(step);
    }

    function play(event) {
      const key = event.target.closest('[data-field]')?.dataset.field;
      if (!key || !active) return;
      if (key === 'wheel' && state.phase !== 'jam') return;
      if (driving() && key !== 'wheel') return;
      if (key === 'keep') {
        if (done() && changed()) finish({ variable: variable(), stops: stops() });
        return;
      }
      if (key !== 'wheel') {
        state.count = 0;
        state.sheaves = 0;
        if (progress && !returning) travel(true);
      }
      if (key === 'go' || key === 'wheel') {
        state.phase = 'drive';
        if (key === 'go') keyboardRun = event.detail === 0;
        else if (event.detail === 0) keyboardRun = true;
        sfx(key === 'go' ? 'whoosh' : 'pop');
        save();
        show();
        say([]);
        if (keyboardRun) sheaves.find((b) => !b.disabled)?.focus({ preventScroll: true });
        if (!returning) travel();
      } else {
        state.phase = 'setup';
        if (key === 'again') {
          state.blade = state.crop = false;
        } else {
          const cue = key === 'blade' ? bladeCue() : cropCue();
          state[key] = !state[key];
          say(cue);
        }
        sfx('click');
        save();
        show();
        if (key === 'again') announce();
        focus(key === 'again' ? 'blade' : key);
      }
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    reduced.addEventListener('change', resize);
    field.addEventListener('click', play);
    onLeave(() => {
      active = false;
      if (state.phase === 'drive') save();
      reduced.removeEventListener('change', resize);
      observer.disconnect();
      cancelAnimationFrame(frame);
      field.removeEventListener('click', play);
    });
    show();
    announce();
    if (state.phase === 'drive') travel();
  };
})();
