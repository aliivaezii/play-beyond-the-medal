'use strict';

/* This is a contemporary viewing room. All objects link to the same records
   as the category tabs. The last column is the aspect ratio of the full scan. */
const salonHighlights = [
  ['I1', 'Litografia colorata a mano · 1851', 3811 / 2848],
  ['V1', 'Dipinto a olio · 1850–1860', 5529 / 3805],
  ['H4', 'Stampa all’albumina · 1859–1864 circa', 648 / 740],
  ['S3', 'Relazione a stampa · 1852', 1400 / 2187],
  ['H3', 'Ritratto riprodotto nel 1900', 673 / 767],
  ['P0', 'Stampa dell’esposizione · 1851', 6113 / 4049],
  ['H1', 'Incisione · Data ignota', 518 / 640],
  ['V5', 'Progetto del 1845 · Riproduzione del 1912', 1778 / 898],
  ['X5', 'Illustrazione · Data ignota', 1170 / 886],
  ['H2', 'Ritratto nell’edizione del 1897', 682 / 793]
];
let salonIndex = 0;
function salon() {
  openMuseum();
  const m = museum();
  const n = salonHighlights.length;
  const item = (offset) => salonHighlights[(salonIndex + offset + n) % n];
  const count = (i) => String(i).padStart(2, '0');
  const bay = (side, offset) => {
    const [id] = item(offset);
    return `<div class="slWall sl${side}">
      <div class="slMould" aria-hidden="true"></div>
      <div class="slLamp" aria-hidden="true"></div>
      <div class="slPort">${b('shelf:' + id,
        '<span class="slMount"><img draggable="false" alt=""></span>',
        'slFrame')}</div>
      <div class="slPlate" aria-hidden="true"><span></span></div>
      <div class="slPanel" aria-hidden="true"></div>
    </div>`;
  };
  m.innerHTML = rail(-2) + `
    <div class="salon" role="region" aria-label="Opere in evidenza" tabindex="-1">
      <div class="slRoom">
        <div class="slCeiling" aria-hidden="true"></div>
        <div class="slFloor" aria-hidden="true"></div>
        ${bay('Front', 0)}${bay('West', -1)}${bay('East', 1)}
      </div>
      <div class="slNav">
        <button class="slStep" type="button" data-step="-1" aria-label="Opera precedente">${ic('back', 25)}</button>
        <div class="slLabel" aria-live="polite" aria-atomic="true">
          <span class="slCounter"></span>
          <h2></h2>
          <div class="slCredit"></div>
        </div>
        <button class="slStep" type="button" data-step="1" aria-label="Opera successiva">${ic('arrow', 25)}</button>
        ${b('shelf:' + item(0)[0], ic('zoom', 19) + ' Esamina l’opera', 'slInspect')}
      </div>
      <div class="slHint" aria-hidden="true">
        <svg width="26" height="16" viewBox="0 0 26 16" stroke="currentColor" fill="none" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8h6m-2-4L2 8l4 4m18-4h-6m2-4 4 4-4 4"/><circle cx="13" cy="8" r="2"/></svg>Trascina per girarti
      </div>
    </div>`;
  const el = m.querySelector('.salon');
  const roomEl = el.querySelector('.slRoom');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let dragFrom = null;
  let blockClick = false;
  let movement = null;
  function show(step) {
    salonIndex = (salonIndex + step + n) % n;
    const [key, caption] = item(0);
    for (const [pos, offset] of [['Front', 0], ['West', -1], ['East', 1]]) {
      const wall = el.querySelector('.sl' + pos);
      const [id, , ratio] = item(offset);
      const button = wall.querySelector('.slFrame');
      button.dataset.act = 'shelf:' + id;
      button.setAttribute('aria-label', 'Esamina ' + titleOf(id));
      button.title = titleOf(id);
      button.style.setProperty('--slRatio', ratio);
      button.querySelector('img').src = 'media/' + records[id].img;
      wall.querySelector('.slPlate span').textContent = id;
    }
    el.querySelector('.slInspect').dataset.act = 'shelf:' + key;
    el.querySelector('.slCounter').textContent = 'In evidenza  ' + count(salonIndex + 1) + '  /  ' + count(n);
    el.querySelector('.slLabel h2').textContent = titleOf(key);
    el.querySelector('.slCredit').textContent = caption;
    if (step && !reduced.matches && roomEl.animate) {
      // Only the viewpoint shifts. The prints themselves stay flat and still.
      movement?.cancel();
      movement = roomEl.animate([
        { transform: 'translateX(' + step * 3 + '%) scale(1.09)' },
        { transform: 'translateX(0) scale(1)' },
      ], {duration: 420, easing: 'cubic-bezier(.15,.64,.26,1)'});
    }
  }
  el.addEventListener('keydown', (event) => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      event.stopPropagation();
      show(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  el.addEventListener('click', (event) => {
    if (blockClick && event.detail) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    const arrow = event.target.closest('[data-step]');
    if (arrow) show(Number(arrow.dataset.step));
  }, true);
  el.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    blockClick = false;
    if (event.target.closest('.slNav')) return;
    dragFrom = { pointer: event.pointerId, x: event.clientX, y: event.clientY };
  });
  el.addEventListener('pointermove', (event) => {
    if (dragFrom?.pointer !== event.pointerId) return;
    const dx = event.clientX - dragFrom.x;
    if (!blockClick && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(event.clientY - dragFrom.y)) {
      blockClick = true;
      el.setPointerCapture(event.pointerId);
      movement?.cancel();
      el.classList.add('slTurning');
    }
    if (!blockClick || reduced.matches) return;
    const pan = Math.max(-4, Math.min(4, dx / el.clientWidth * 21));
    roomEl.style.transform = 'translateX(' + pan + '%) scale(' + (1 + Math.abs(pan) / 45) + ')';
  });
  function release(event) {
    if (dragFrom?.pointer !== event.pointerId) return;
    // A touch starts with implicit capture on the print. Transferring it to
    // the room dispatches a bubbling lostpointercapture on that child.
    if (event.type === 'lostpointercapture' && event.target !== el) return;
    const distance = event.clientX - dragFrom.x;
    dragFrom = null;
    el.classList.remove('slTurning');
    roomEl.style.removeProperty('transform');
    if (blockClick && event.type === 'pointerup' && Math.abs(distance) > Math.min(42, el.clientWidth / 10)) {
      show(distance < 0 ? 1 : -1);
    }
  }
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(name, release);
  show(0);
  m.scrollTop = 0;
  el.focus({preventScroll: true});
}
