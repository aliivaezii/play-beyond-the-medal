/* One investigation and save format. A language changes the presentation of
   evidence, never its scan, catalogue ID, puzzle slot IDs or visitor's notes. */
(() => {
  'use strict';
  const T = window.Trail;
  // Keep the global menu in English so it is easy to switch back.
  const choices = {
    en: 'English', it: 'Italian', fa: 'Persian', fr: 'French', de: 'German',
    es: 'Spanish', nl: 'Dutch', zh: 'Chinese', tr: 'Turkish',
  };
  const bonus = {fa:'جایزه', es:'Extra', zh:'奖励'};
  const supported = code => typeof code === 'string' && Object.hasOwn(choices, code);
  const audio = code => code;
  const translate = (code, en, it) => {
    if (code === 'it') return it ?? en;
    if (code === 'en' || typeof en !== 'string') return en;
    return T.translations[code]?.[en] ?? en;
  };
  const globe = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M2.5 12h19M4.6 6.1Q12 10 19.4 6.1M4.6 17.9Q12 14 19.4 17.9"/></svg>';
  function trigger(code) {
    const name = choices[code], title = 'Choose your language';
    return `<button data-nav="languages" aria-haspopup="dialog" aria-label="${title} · ${name}" title="${title}">${globe}<b>${name}</b><abbr>${code.toUpperCase()}</abbr><i aria-hidden="true"></i></button>`;
  }
  function choose(code, button, onSelect, ctx) {
    const dialog = document.createElement('dialog');
    dialog.id = 'language-picker';
    dialog.lang = 'en';
    dialog.dir = 'ltr';
    dialog.setAttribute('aria-labelledby', 'language-heading');
    const { t, icon } = ctx;
    dialog.innerHTML = `<header>${globe}<h2 id="language-heading">Choose your language</h2>
      <button id="close-languages" aria-label="Close">×</button></header>
      <div class="language-options">${Object.entries(choices).map(([id, name]) =>
        `<button data-nav="${id}"
          aria-pressed="${code === id}" ${code === id ? 'autofocus' : ''}>
          <b>${name}</b>${id === code ? icon('check') : ''}
        </button>`).join('')}</div>`;
    const video = document.querySelector('#scene video');
    const playing = video && !video.paused;
    if (playing) video.pause();
    const pause = document.querySelector('#dock:not([hidden]) #pause');
    const speaking = pause && pause.getAttribute('aria-label') === t('Pause', 'Pausa');
    if (speaking) pause.click();
    let changed = false;
    function close() {
      if (!dialog.isConnected) return;
      dialog.remove();
      if (!changed) {
        if (speaking) document.querySelector('#dock #pause')?.click();
        if (playing && video.isConnected) video.play().catch(() => {});
        button.focus({preventScroll: true});
      }
    }
    dialog.onclose = close;
    dialog.onclick = event => {
      const target = event.target.closest('button');
      if (!target && event.target !== dialog) return;
      const next = target?.dataset.nav;
      changed = supported(next) && next !== code;
      dialog.close();
      close();
      if (changed) {
        onSelect(next);
        if (playing) document.querySelector('#scene video')?.play().catch(() => {});
        document.querySelector('[data-nav=languages]')?.focus({preventScroll: true});
      }
    };
    document.body.append(dialog);
    dialog.showModal();
  }
  // Phrase boundaries for each scene, in reel order.
  // Phrases end at natural breaks for this language. Each shot starts afresh.
  T.subtitleCuts = {
    fa: [[2,7],[3],[5],[4,9],[4,10],[6],[4],[4],[3,7],[4],[8,13],[7,11],[4,10],[5,10],[6,11],[5,9],[11],[3]],
    de: [[2,9],[5],[5],[3,8],[5,12],[6],[3],[6],[2,5],[5],[6,10],[6,11],[5,14],[5,12],[6,11],[6,9],[11],[4]],
    zh: [[1,2],[1],[1],[1,2],[1,2],[1],[1],[1],[1,2],[1],[1,2],[1,2],[1,2],[1,2],[1,2],[1,2],[1],[1]],
    fr: [[2,13],[4],[7],[6,13],[7,12],[3],[5],[5],[5,12],[5],[10,14],[7,12],[6,14],[4,10],[7,12],[6,9],[10],[4]],
    es: [[2,10],[4],[7],[4,10],[7,12],[3],[5],[5],[3,9],[4],[10,14],[5,10],[6,12],[4,11],[6,11],[6,9],[10],[3]],
    nl: [[2,7],[3],[4],[3,7],[4,11],[6],[3],[6],[2,6],[5],[7,11],[4,9],[4,11],[4,9],[8,12],[3,6],[11],[4]],
    tr: [[2,7],[3],[4],[4,8],[6,11],[4],[2],[3],[3,7],[3],[6,10],[2,5],[4,9],[2,7],[4,9],[2,5],[8],[2]],
  };
  // Absolute seconds from tools/time_trail_captions.py, shared by the movie and player.
  T.subtitleTimes = {
    fa: [[3.183,5.168],[9.084],[13.832],[20.662,23.117],[28.236,29.842],[34.413],[39.323],[45.541],[50.999,53.748],[59.996],[67.13,69.525],[74.958,76.689],[80.772,85.172],[88.626,90.542],[96.699,98.994],[103.472,104.475],[113.795],[120.498]],
    de: [[2.493,5.142],[8.384],[14.479],[20.6,22.85],[28.854,31.049],[34.572],[39.636],[45.482],[50.913,54.191],[59.577],[66.802,69.017],[74.336,76.182],[80.707,84.2],[88.482,90.328],[96.386,98.506],[103.806,104.819],[114.269],[120.533]],
    zh: [[2.533,4.808],[8.803],[14.09],[20.899,23.414],[28.494,30.663],[34.559],[39.74],[45.31],[51.395,54.562],[59.867],[67.43,69.655],[74.107,76.287],[81.094,84.706],[87.716,91.643],[96.934,99.324],[103.445,105.071],[114.103],[120.522]],
    fr: [[2.672,5.236],[8.058],[14.809],[21.023,23.482],[29.3,31.191],[34.058],[39.337],[45.417],[51.142,53.996],[59.734],[66.81,67.927],[74.362,76.397],[80.957,84.284],[88.387,90.786],[96.745,98.451],[103.612,104.814],[112.912],[120.822]],
    es: [[2.638,5.332],[8.158],[14.83],[20.876,22.857],[29.258,31.239],[34.013],[39.407],[45.082],[51.188,54.47],[59.793],[67.269,68.979],[74.281,75.822],[80.822,84.279],[88.613,90.771],[96.281,98.157],[103.302,104.38],[112.229],[120.752]],
    nl: [[2.734,5.009],[7.905],[14.39],[20.83,23.02],[28.183,30.912],[34.821],[39.453],[45.824],[51.046,54.319],[59.793],[66.768,69.287],[73.703,75.599],[80.496,84.521],[88.684,91.802],[96.503,99.027],[103.392,104.864],[114.35],[120.775]],
    tr: [[2.483,4.903],[8.002],[14.633],[20.952,23.227],[28.696,30.762],[34.776],[39.101],[45.718],[51.007,54.355],[59.555],[66.846,68.847],[73.843,75.978],[80.922,84.514],[88.053,89.884],[96.806,99.006],[103.229,104.821],[113.187],[120.672]],
  };
  T.language = { choices, bonus, trigger, choose, supported, audio, translate };
})();
