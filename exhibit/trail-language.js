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
  const supported = code => typeof code === 'string' && Object.prototype.hasOwnProperty.call(choices, code);
  const audio = code => code;
  const translate = (code, en, it) => {
    if (code === 'it') return T.storyIt?.[en] ?? it ?? en;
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
      <div class="speech-pace" role="group" aria-label="${T.ui('Voice speed')}">
        <b lang="${code}" dir="auto">${T.ui('Voice speed')}</b>
        ${[.85,1,1.1].map(n=>`<button data-pace="${n}" aria-pressed="${n===T.sound.speed()}">${n}×</button>`).join('')}
      </div>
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
      if(target?.dataset.pace){
        T.sound.speedSelect(Number(target.dataset.pace));
        dialog.querySelectorAll('[data-pace]').forEach(b=>b.setAttribute('aria-pressed',String(b===target)));
        return;
      }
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
  T.language = { choices, bonus, trigger, choose, supported, audio, translate };
})();
