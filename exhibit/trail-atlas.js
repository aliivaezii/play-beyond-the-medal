/* Each path and its buttons share a coordinate system, independent of word
   length, RTL direction and the space left by the caption dock. */
(() => {
  'use strict';
  // Centre of each round marker, in percentages of the illustrated panel.
  const layouts = {
    wide: {
      lens: [19,28], jury: [57,26], wall: [83,30],
      archive: [23,56], field: [70,65], film: [88,78],
    },
    tall: {
      jury: [25,25], wall: [75,26],
      archive: [25,49], field: [75,51],
      lens: [25,70], film: [75,76],
    },
    short: {
      lens: [15,19], jury: [57,19], wall: [84,19],
      archive: [22,65], field: [65,65], film: [88,65],
    },
  };
  function path(mode, {lens, jury, wall, archive, field, film}) {
    if (mode === 'tall') return [
      'M',jury,'Q 48 30',wall,'C 92 31 64 42',field,
      'Q 56 56',archive,'C 9 44 31 37',jury,
      'M',archive,'C 46 58 11 67',lens,
      'Q 50 68',film,'C 63 68 90 61',field,
    ].join(' ');
    return [
      'M',lens,'C 32 12 41 36',jury,'Q 71 39',wall,
      'C 99 40 77 55',film,
      'M',lens,'Q 12 44',archive,'Q 41 82',field,'Q 73 37',jury,
    ].join(' ');
  }

  window.Trail.alignMap = root => {
    const atlas = root.querySelector('.atlas');
    const trail = atlas.querySelector('.route');
    const pins = [...atlas.querySelectorAll('[data-mission]')];
    const panel = document.createElement('div');
    panel.className = 'atlas-view';
    panel.innerHTML = '<div class="atlas-land" aria-hidden="true"></div>';
    atlas.insertBefore(panel, trail);
    panel.append(trail, ...pins, atlas.querySelector('.map-niko'));
    trail.setAttribute('viewBox','0 0 100 100');
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    line.setAttribute('vector-effect','non-scaling-stroke');
    trail.replaceChildren(line);

    // If a translated hint would cover a button, let it flow just below
    // the board instead. Keep the existing live region and tap positions.
    const message = atlas.querySelector('#map-message');
    root.append(message);
    function placeMessage() {
      if (message.hidden) return;
      message.classList.remove('inline-notice');
      const box = message.getBoundingClientRect();
      if (pins.some(pin => {
        const p = pin.getBoundingClientRect();
        return p.left < box.right && p.right > box.left &&
          p.top < box.bottom + 8 && p.bottom > box.top - 8;
      })) message.classList.add('inline-notice');
    }

    function place() {
      const w = atlas.clientWidth, h = atlas.clientHeight;
      const mode = (w < 540 || w < h * 1.14) ? 'tall' :
        (h < 426 || w < 790) ? 'short' : 'wide';
      if (mode === atlas.dataset.layout) return;
      atlas.dataset.layout = mode;
      const points = layouts[mode];
      for (const pin of pins) {
        const [x,y] = points[pin.dataset.mission];
        pin.style.left = x + '%';
        pin.style.top = y + '%';
      }
      line.setAttribute('d', path(mode, points));
    }
    place();
    const notices = new MutationObserver(placeMessage);
    notices.observe(message, {childList:true, attributeFilter:['hidden']});
    const observer = new ResizeObserver(() => { place(); placeMessage(); });
    observer.observe(atlas);
    return () => { observer.disconnect(); notices.disconnect(); };
  };
})();
