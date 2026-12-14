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
    zh: [[1,2],[1],[1],[1,2],[1,2],[1],[1],[1],[1,2],[1],[1,2],[1,2],[1,2],[1,2],[1,2],[1,2],[1],[1]],
    tr: [[2,8],[3],[4],[4,8],[6,11],[4],[2],[3],[3,7],[3],[6,10],[2,6],[4,9],[4,8],[4,9],[4,8],[8],[2]],
    fa: [[2, 9], [4], [7], [5, 10], [6, 12], [6], [4], [7], [4, 11], [5], [9, 12], [8, 13], [5, 11], [5, 11], [6, 10], [5, 10], [11], [3]],
    fr: [[2, 13], [6], [7], [6, 13], [7, 12], [3], [5], [5], [5, 12], [5], [10, 14], [7, 12], [6, 12], [4, 10], [7, 12], [6, 9], [10], [4]],
    de: [[2, 9], [5], [5], [3, 9], [5, 12], [6], [3], [6], [5, 10], [5], [6, 10], [6, 11], [5, 14], [5, 12], [9, 13], [6, 9], [11], [4]],
    es: [[2, 10], [5], [7], [4, 10], [7, 12], [3], [5], [5], [3, 9], [4], [10, 14], [5, 10], [6, 12], [4, 11], [6, 11], [6, 9], [10], [3]],
    nl: [[2, 9], [5], [5], [3, 10], [4, 11], [6], [3], [6], [4, 10], [5], [7, 11], [6, 12], [7, 14], [5, 12], [8, 12], [6, 9], [11], [4]],
  };
  T.language = { choices, bonus, trigger, choose, supported, audio, translate };
})();
