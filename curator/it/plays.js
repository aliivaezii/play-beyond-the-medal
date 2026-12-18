'use strict';
let foundYears = [],
  linked = [],
  chosen = '',
  mapPeriod = 'all',
  mapView = 'region',
  markers = [],
  layers = {},
  touchX = 0,
  marked = [],
  scaleVal = 0,
  framing = 50;
function archive() {
  phase = 'hunt';
  foundYears = [];
  chosen = '';
  linked = [];
  stage.innerHTML = `<section class="table work"><div class="head"><div class="over">I &nbsp; / &nbsp; Archivio</div><h2>Un racconto, tre date</h2><p id="subtitle">Trova gli anni stampati &nbsp; · &nbsp; <b id="score">0 / 3</b></p></div>
 <div class="pages">
 <div class="letter paper"><div class="over">La dichiarazione dell’inventore &nbsp; ${ref('S5')}</div><img class="bodyText" src="media/hussey_statement_p48.png" alt="L’inizio del resoconto di Hussey">
 <div class="hunt sig" data-image="hussey-signature.webp"><img draggable="false" alt="Righe finali a stampa datate 1º gennaio 1852" src="media/hussey-signature.webp">${dateHit(1852, 38.6, 81)}</div>
 <div class="caption">Obed Hussey &nbsp; / &nbsp; Righe finali, p. 49 ${ref('D1')}</div></div>
 <div class="print paper"><div class="over">A Brief Narrative &nbsp; ${ref('D2')}</div>
 <div class="hunt" data-image="hussey-reprint.webp"><img draggable="false" src="media/hussey-reprint.webp" alt="Dati di stampa del 1854 e ristampa del 1897">${dateHit(1854, 41.4, 55)}${dateHit(1897, 42.4, 71.8)}</div>
 <div class="caption">Frontespizio &nbsp; / &nbsp; Storia editoriale</div></div></div><div class="glass" hidden></div>
 <div class="rail" hidden></div></section>`;
  for (const el of $$('.hunt')) {
    el.onpointermove = (e) => {
      if (phase !== 'hunt' || e.pointerType === 'touch' || e.buttons) return;
      const rect = el.getBoundingClientRect(),
        x = e.clientX - rect.left,
        y = e.clientY - rect.top,
        g = $('.glass');
      g.hidden = false;
      g.style.left = e.clientX + 'px';
      g.style.top = e.clientY + 'px';
      g.style.backgroundImage = 'url(media/' + el.dataset.image + ')';
      g.style.backgroundSize = rect.width * 2.35 + 'px ' + rect.height * 2.35 + 'px';
      g.style.backgroundPosition = 77 - x * 2.35 + 'px ' + (77 - y * 2.35) + 'px';
    };
    el.onpointerleave = () => {
      $('.glass') && ($('.glass').hidden = true);
    };
  }
  narrate('dates');
}
function dateHit(y, x, z) {
  return b('year:' + y, '', 'yearSpot', 'style="left:' + x + '%;top:' + z + '%" aria-label="Segna ' + y + '" aria-pressed="false"');
}
function takeYear(y) {
  if (phase !== 'hunt' || foundYears.includes(y)) return;
  foundYears.push(y);
  const spot = $('[data-act="year:' + y + '"]');
  spot.classList.add('found');
  spot.setAttribute('aria-pressed', 'true');
  $('#score').textContent = foundYears.length + ' / 3';
  $('.glass').hidden = true;
  fx('yes');
  if (foundYears.length === 3) {
    phase = 'timeline';
    $('.work').classList.add('arrange');
    $('#subtitle').textContent = 'A cosa si riferisce ogni anno?';
    $$('.yearSpot').forEach((el) => (el.disabled = true));
    drawRail();
    $('.token').focus({ preventScroll: true });
    narrate('timeline');
  }
}
const yearKeys = ['1852', '1854', '1897'],
  yearNames = ['Dichiarazione', 'Stampa raccolta', 'Ristampa'];
function drawRail() {
  const rail = $('.rail');
  rail.hidden = false;
  rail.innerHTML = `<div class="tokens">${['1897', '1852', '1854'].map((y) => (linked.includes(y) ? '' : b('select:' + y, y, 'token' + (y === chosen ? ' picked' : ''), 'data-token="' + y + '" aria-pressed="' + (y === chosen) + '"'))).join('')}</div>
 <div class="line"><div class="era locked"><strong>1851</strong><small>Prova sul campo</small></div>
 ${yearKeys.map((y, i) => b('put:' + y, `<strong>${linked.includes(y) ? y : '····'}</strong><small>${yearNames[i]}</small>`, 'era ' + (linked.includes(y) ? 'locked' : ''), 'data-spot="' + y + '" aria-label="' + yearNames[i] + '"')).join('')}</div>`;
  for (const dest of $$('.era.locked[data-spot]')) {
    dest.disabled = true;
    dest.setAttribute('aria-label', dest.querySelector('small').textContent + ' · ' + dest.dataset.spot);
  }
  for (const k of $$('.token'))
    k.onpointerdown = (e) => {
      if (e.button !== 0) return;
      drag = { token: k.dataset.token, x: e.clientX, y: e.clientY, node: k };
      k.setPointerCapture(e.pointerId);
    };
}
function put(y) {
  if (phase !== 'timeline' || linked.includes(y)) return;
  if (!chosen) return notify('Scegli un anno, poi la sua casella.');
  if (chosen !== y) {
    $('[data-act="year:' + chosen + '"]').animate(
      [{ background: '#a4412999' }, { background: '#a4412900' }],
      { duration: 900 },
    );
    return notify(
      chosen === '1852'
        ? 'Guarda sotto il nome dell’inventore.'
        : chosen === '1854'
          ? 'Leggi la data sotto Mills & Cox.'
          : 'Segui la riga che inizia con “Reprinted”.',
    );
  }
  linked.push(y);
  chosen = '';
  fx('yes');
  drawRail();
  $('.token')?.focus({ preventScroll: true });
  if (linked.length === 3) {
    $('#subtitle').textContent = 'La scansione conserva una copia successiva del resoconto di Hussey.';
    startStudy(0);
  }
}
document.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const x = e.clientX - drag.x,
    y = e.clientY - drag.y;
  if (Math.hypot(x, y) > 6) {
    drag.moving = true;
    drag.node.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(-5deg)';
    drag.node.classList.add('drag');
    drag.node.style.zIndex = 15;
  }
});
document.addEventListener('pointerup', (e) => {
  if (!drag) return;
  const { moving, node, token } = drag;
  drag = null;
  if (moving) {
    const v = document.elementsFromPoint(e.clientX, e.clientY).find((n) => n.dataset.spot);
    chosen = token;
    node.style.transform = '';
    drawRail();
    if (v) put(v.dataset.spot);
  }
});
document.addEventListener('pointercancel', () => {
  if (drag && phase === 'timeline') drawRail();
  drag = null;
});
function mapBounds(id) {
  const [l, t, r, d] = atlas[id].bounds;
  return L.latLngBounds([
    L.CRS.EPSG3857.pointToLatLng(L.point(l * 256, t * 256), 0),
    L.CRS.EPSG3857.pointToLatLng(L.point(r * 256, d * 256), 0),
  ]);
}
const pinLabel = {
  P1: 'Crystal Palace',
  P2: 'Tiptree Hall',
  P3: 'Windsor',
  P4: 'Recapito archivio',
  city: 'Londra · 2 luoghi',
};
function placeTitle(row) {
  return row.id === 'P4' ? 'Archivio della Royal Commission' : row.title || row.record;
}
function spatialBaseField() {
  phase = 'layer';
  mapPeriod = 'all';
  mapView = 'region';
  layers = {};
  markers = [];
  stage.innerHTML = `<section class="geo"><div id="atlas"></div><div class="mapTint"></div><div class="cartographer"><div class="over">II &nbsp; / &nbsp; Prove sul campo</div><h2 id="query">Trova la prima prova</h2>
 <div class="filters">${[
   ['all', 'Tutti'],
   ['1851', 'Eventi del 1851'],
   ['today', 'Oggi'],
 ]
   .map(([k, t]) => b('layer:' + k, t, '', 'aria-pressed="' + (k === 'all') + '"'))
   .join('')}</div>
 <div id="dispatch"></div><div class="mapActions">${b('region', ic('map', 17) + ' Regione', 'plain')}${b('geoInfo', ic('pin', 17) + ' Luoghi e QGIS', 'plain')}</div></div>
 <div class="maptools">${tool('plus', 'zoom', 'Ingrandisci')}${b('minus', '−', 'tool', 'aria-label="Riduci"')}<span>N<br>↑</span></div>
 <div class="mapCredit">Mappa attuale · <a target="_blank" rel="noopener" href="${ofm}">OpenFreeMap</a> <a target="_blank" rel="noopener" href="${omt}">© OpenMapTiles</a> · <a href="${osm}" target="_blank" rel="noopener">© OpenStreetMap contributors</a></div>
 <div id="coordinates"></div></section>`;
  scope = L.map('atlas', {
    attributionControl: false,
    zoomControl: false,
    zoomSnap: 0,
    zoomDelta: 0.6,
    minZoom: 5,
    maxZoom: 17,
    scrollWheelZoom: true,
    zoomAnimation: true,
    maxBounds: mapBounds('region').pad(0.95),
    maxBoundsViscosity: 1,
  });
  for (const id of ['region', 'london', 'essex', 'windsor'])
    layers[id] = L.imageOverlay('gis/' + id + '.png', mapBounds(id), {
      opacity: id === 'region' ? 1 : 0,
      interactive: false,
    }).addTo(scope);
  scope.on('moveend', () => {
    if (!scope) return;
    const z = scope.getZoom();
    for (const id in layers)
      if (id !== 'region') layers[id].setOpacity(z > (id === 'london' ? 12 : 10) ? 1 : 0);
    if ((mapView === 'region' && z >= 13) || (mapView === 'london' && z < 12)) {
      mapView = z >= 13 ? 'london' : 'region';
      pins();
    }
  });
  scope.on('mousemove', (e) => {
    if ($('#coordinates'))
      $('#coordinates').textContent =
        e.latlng.lat.toFixed(4) +
        '° N   ' +
        Math.abs(e.latlng.lng).toFixed(4) +
        '° ' +
        (e.latlng.lng < 0 ? 'W' : 'E');
  });
  scope.on('click', () => {
    if (phase === 'withhold') notify('La fonte non localizza il campo con precisione. Puoi lasciare vuota la geometria.');
  });
  L.control.scale({ position: 'bottomright', imperial: false, maxWidth: 112 }).addTo(scope);
  focusMap('region', true);
  dispatch();
  narrate('geo');
}
function focusMap(view, instant = false) {
  if (!scope) return;
  mapView = view;
  const el = $('#atlas'),
    w = el.clientWidth,
    h = el.clientHeight,
    mobile = innerWidth < 760 && innerHeight > innerWidth;
  const bounds = mapBounds(view);
  const pad = {
    paddingTopLeft: mobile ? [9, 15] : [w * 0.34, h * 0.08],
    paddingBottomRight: mobile ? [9, 15] : [w * 0.03, h * 0.11],
    animate: !instant && !reduce.matches,
    duration: 1.04,
  };
  scope.stop();
  if (instant || reduce.matches) scope.fitBounds(bounds, pad);
  else scope.flyToBounds(bounds, pad);
  pins();
}
function pins() {
  const previous = document.activeElement?.dataset.pin;
  markers.forEach((m) => m.remove());
  markers = [];
  const add = (id, latlng) => {
    const cls = id === 'P4' ? 'today' : id === 'city' ? 'duo' : 'history';
    let m = L.marker(latlng, {
      icon: L.divIcon({
        className: 'locator ' + cls,
        html: `<i></i><b>${pinLabel[id]}</b>`,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      }),
      keyboard: true,
      title: pinLabel[id],
      riseOnHover: true,
    }).addTo(scope);
    const pin = m.getElement();
    pin.setAttribute('aria-label', pinLabel[id]);
    pin.dataset.pin = id;
    // Leaflet focuses div icons as buttons, but the browser supplies no keyboard click.
    pin.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      event.stopPropagation();
      if (!event.repeat) pin.click();
    });
    m.on('click', () => pickPlace(id));
    markers.push(m);
  };
  const cluster = mapPeriod === 'all' && mapView !== 'london';
  sites.features.forEach((f) => {
    if (
      (mapPeriod === 'all' || mapPeriod === f.properties.period) &&
      !(cluster && f.properties.view === 'london')
    )
      add(f.id, [...f.geometry.coordinates].reverse());
  });
  if (cluster) add('city', [51.500514, -0.17246]);
  // Keep the keyboard in the map when it redraws or separates the London pair.
  if (previous) {
    const nextPin = previous === 'city' && !cluster ? 'P1'
      : cluster && ['P1', 'P4'].includes(previous) ? 'city' : previous;
    markers.find((m) => m.getElement().dataset.pin === nextPin)?.getElement().focus({ preventScroll: true });
  }
}
function layer(k) {
  mapPeriod = k;
  $$('.filters button').forEach((el) => el.setAttribute('aria-pressed', el.dataset.act === 'layer:' + k));
  if (phase === 'layer' && k === '1851') {
    phase = 'locate';
    host.hidden = true;
    hush();
    voiceName = '';
  }
  focusMap(k === 'today' ? 'london' : 'region');
  dispatch();
}
function spatialBaseInfo() {
  panel(`<h2>Luoghi e QGIS</h2><p>I cerchi rossi indicano i siti storici mediante un punto di riferimento. Un quadrato verde indica l’indirizzo attuale dell’archivio. A scala regionale Londra riunisce due punti.</p>
 ${sites.features.map((f) => b('info:' + f.id, '<b>' + f.id + '</b><span>' + placeTitle(f.properties) + '</span>' + ic('arrow'), 'entry')).join('')}
 ${mapMethod()}
 <div class="stack">${aLink('gis/guide.html', 'Esercizio QGIS')}${aLink('gis/Beyond_the_Medal.qgs', 'Progetto QGIS · serve l’intera cartella gis')}${aLink('gis/places.geojson', 'File GeoJSON')}${aLink('gis/unlocated.csv', 'Schede senza coordinate')}</div>`);
}
window.addEventListener('resize', () => {
  if (scope) {
    scope.invalidateSize();
    focusMap(mapView, true);
  }
});
const proofs = {
  press: {
    img: 'rodgers16.jpg',
    w: 1243,
    h: 2100,
    box: [75, 1210, 1110, 222],
    target: [277, 1367],
    word: 52,
    id: 'J2',
  },
  report: {
    img: 'jury232.jpg',
    w: 1400,
    h: 2187,
    box: [89, 988, 625, 300],
    target: [426.5, 1093],
    word: 41,
    id: 'S3',
  },
};
function jury() {
  phase = 'press';
  stage.innerHTML = `<section class="table debate"><div class="head"><div class="over">III &nbsp; / &nbsp; Giuria</div><h2 id="query">Trova la parola “best”</h2></div>
 <div class="proof"></div><div class="ruling"></div></section>`;
  showProof('press');
  narrate('read');
}
function showProof(name) {
  const d = proofs[name],
    p = name === 'press';
  const [x, y, w, h] = d.box;
  const mark = (a, c, len, word, alternative = false) => {
    const position = `top:${((c - y) / h) * 100}%;left:${((a - x) / w) * 100}%;width:${(len / w) * 100 + 2}%;height:${p ? 16 : 9}%`;
    const action = alternative ? '' : `data-act="word:${word}"`;
    return `<button type="button" class="juryMark ${alternative ? 'otherWord' : 'word'}" ${action} aria-label="Segna la parola ${word}" style="${position}"><span>${word}</span></button>`;
  };
  // The text and scan share three choices, a focus order and the same marked passage.
  const passage = p ? mark(277, 1367, 52, 'best') :
    `<span>The object in our second trial </span>${mark(683, 1069, 41, 'was', true)}
    ${mark(121, 1096, 41, 'not')}<span> to decide which was the </span>${mark(426.5, 1093, 41, 'best', true)}<span> implement, but whether either or both were sufficiently good to receive the Council Medal.</span>`;
  $('.proof').className = 'proof ' + name;
  $('.proof').innerHTML =
    `<div class="proofHead"><span>${p ? 'Albany Journal · Lettera del 21 agosto 1851' : 'Reports by the Juries · 1852'}</span>
 ${p ? '' : '<button type="button" class="juryText" aria-pressed="false">Leggi il testo</button>'}${ref(d.id)}</div>
 <div class="passage" role="group" aria-labelledby="query"><svg role="img" viewBox="${d.box.join(' ')}" aria-label="${p ? 'Il resoconto definisce la macchina di McCormick “best”, la migliore.' : 'The object in our second trial was not to decide which was the best implement, but whether either or both were sufficiently good to receive the Council Medal.'}"><image href="media/${d.img}" width="${d.w}" height="${d.h}"/></svg>
 ${passage}</div>
 <div class="caption">${p ? 'Ristampa in Rodgers · 1852, p. 16' : 'Philip Pusey · Class IX, p. 232'}</div>`;
  if (p) return;
  const text = $('.juryText');
  $('.passage').addEventListener('click', (event) => {
    if (event.target.closest('button') || phase !== 'not') return;
    event.stopPropagation();
    notify('Prova una delle tre parole sottolineate. Quale esclude una classifica?');
  });
  text.onclick = () => {
    notify('');
    const reading = $('.proof').classList.toggle('readingJury');
    text.setAttribute('aria-pressed', String(reading));
    text.textContent = reading ? 'Vedi la scansione' : 'Leggi il testo';
  };
  for (const candidate of $$('.otherWord'))
    candidate.onclick = (event) => {
      event.stopPropagation();
      if (phase !== 'not') return;
      notify(candidate.textContent === 'was'
        ? '“Was” colloca l’azione nel passato. Quale parola esclude una classifica delle macchine?'
        : '“Best” compare anche sul giornale. Quale parola cambia lo scopo della giuria?');
    };
}
async function matchCut() {
  phase = 'cut';
  hush();
  fx('turn');
  const el = $('.passage svg'),
    outer = el.getBoundingClientRect();
  const film = document.createElement('canvas'),
    s = Math.min(devicePixelRatio, 1.6);
  film.width = innerWidth * s;
  film.height = innerHeight * s;
  film.className = 'push';
  let ims = ['press', 'report'].map((k) => {
    let a = new Image();
    a.src = 'media/' + proofs[k].img;
    return a;
  });
  await Promise.all(ims.map((a) => a.decode().catch(() => {})));
  if (phase !== 'cut') return;
  stage.appendChild(film);
  const g = film.getContext('2d');
  g.scale(s, s);
  let secondRect;
  const open = () => {
    showProof('report');
    $('#query').textContent = 'Quale parola ribalta la tesi?';
    secondRect = $('.passage').getBoundingClientRect();
  };
  const start = performance.now();
  function frame(t) {
    if (phase !== 'cut') {
      film.remove();
      return;
    }
    let u = (t - start) / (reduce.matches ? 1 : 1840),
      side = +(u >= 0.5);
    if (side && !secondRect) open();
    const a = ims[side],
      r = side ? secondRect : outer,
      d = side ? proofs.report : proofs.press;
    const [x, y, w, h] = d.box,
      [cx, cy] = d.target;
    const z = (1 - Math.cos(Math.min(1, Math.max(0, side ? 2 - 2 * u : 2 * u)) * Math.PI)) / 2;
    const sx = r.width / w,
      sy = r.height / h;
    const px = r.left + (cx - x) * sx,
      py = r.top + (cy - y) * sy;
    const X = px + (innerWidth * 0.5 - px) * z,
      Y = py + (innerHeight * 0.47 - py) * z;
    const ratio = sx * Math.pow((innerWidth * 0.91) / d.word / sx, z);
    g.clearRect(0, 0, innerWidth, innerHeight);
    g.globalAlpha = Math.min(1, z * 14);
    g.fillStyle = '#efe5c3';
    g.fillRect(0, 0, innerWidth, innerHeight);
    g.drawImage(a, X - cx * ratio, Y - cy * ratio, a.width * ratio, a.height * ratio);
    g.fillStyle = '#f9c94762';
    g.fillRect(
      X - d.word * 0.54 * ratio,
      Y - d.word * 0.25 * ratio,
      d.word * 1.08 * ratio,
      d.word * 0.5 * ratio,
    );
    g.fillStyle = 'rgba(255,249,221,' + Math.max(0, 0.92 - Math.abs(u - 0.5) * 16) + ')';
    g.fillRect(0, 0, innerWidth, innerHeight);
    if (u < 1) requestAnimationFrame(frame);
    else {
      film.remove();
      phase = 'not';
      $('#query').tabIndex = -1;
      $('#query').focus({ preventScroll: true });
      narrate('circle');
    }
  }
  requestAnimationFrame(frame);
}
function rule() {
  phase = 'rule';
  $$('.juryMark').forEach((el) => (el.disabled = true));
  $('.word').classList.add('found');
  $('#query').textContent = 'Timbra la regola della giuria';
  $('.debate').classList.add('stampMode');
  $('.ruling').innerHTML =
    `${b('rank', 'Stilare una classifica', 'stamp')}${b('merit', 'Valutare il merito di ciascuna', 'stamp')}`;
  $('#query').focus({ preventScroll: true });
  narrate('decision');
}
function stamp(k) {
  if (phase !== 'rule') return;
  if (k === 'rank') {
    state.belief = 'rank';
    $('.word').animate([{ background: '#ffeb54' }, { background: '#ffd15a50' }], { duration: 900 });
    return notify('Leggi dopo “not to decide”. Entrambe le macchine potevano meritare il premio.');
  }
  state.belief = state.belief || 'merit';
  $('.ruling').innerHTML = `<div class="impression">Criterio di merito &nbsp; ✓</div>`;
  $('#query').textContent = 'Entrambe potevano meritare la medaglia';
  startStudy(2);
}
function photo() {
  phase = 'frame';
  scaleVal = 0;
  marked = [];
  stage.innerHTML = `<section class="darkroom"><div class="head"><div class="over">IV &nbsp; / &nbsp; Fotografia</div><h2 id="query">Chi manca nel ritaglio?</h2></div>
 <div class="negative"><i></i><div class="lens"><div class="photoPlane"><img src="media/field-1900-1912.jpg" draggable="false" alt="Following the reaper. Tre persone compaiono accanto alla macchina.">
 ${b('mark:left', '', 'person left', 'aria-label="Segna la persona a sinistra"')}${b('mark:right', '', 'person right', 'aria-label="Segna la figura più vicina ai cavalli"')}${b('mark:seated', '', 'person seated', 'aria-label="Segna la persona al centro"')}</div>
 <div class="reticle"><i></i><i></i><i></i><i></i></div></div><i></i></div>
 <div class="shutter"><span>Dettaglio</span><input id="zoom" type="range" min="0" max="100" value="0" aria-label="Allarga l’inquadratura"><span>Lastra intera</span>${b('widen', ic('fullscreen', 18), 'tool', 'aria-label="Mostra la fotografia intera"')}</div></section>`;
  $('#zoom').oninput = (e) => widen(+e.target.value);
  const lens = $('.lens');
  lens.onpointerdown = (e) => {
    if (phase === 'frame') {
      touchX = e.clientX;
      lens.setPointerCapture(e.pointerId);
    }
  };
  lens.onpointermove = (e) => {
    if (phase === 'frame' && lens.hasPointerCapture(e.pointerId)) {
      widen(Math.min(100, scaleVal + (Math.abs(e.clientX - touchX) / lens.clientWidth) * 155));
      touchX = e.clientX;
    }
  };
  narrate('frame');
}
function widen(x) {
  if (phase !== 'frame') return;
  scaleVal = x;
  $('#zoom').value = x;
  $('.photoPlane').style.transform = 'scale(' + (1 + 3.65 * (1 - x / 100)) + ')';
  if (x >= 99) {
    scaleVal = 100;
    $('#zoom').value = 100;
    $('.photoPlane').style.transform = 'scale(1)';
    phase = 'mark';
    $('.negative').classList.add('openLens');
    $('#query').textContent = 'Segna tutte e tre le persone';
    $('.shutter').innerHTML = '<span>Following the reaper &nbsp; · &nbsp; <b>0 / 3</b></span>';
    fx('turn');
  }
}
function person(k) {
  if (phase !== 'mark') return;

  if (marked.includes(k)) return;
  marked.push(k);
  $('.person.' + k).classList.add('hit');
  $('.shutter b').textContent = marked.length + ' / 3';
  fx('yes');
  if (marked.length === 3) {
    phase = 'date';
    $('#query').textContent = 'Quando fu scattata?';
    $('.shutter').innerHTML = b('catalogue', ic('book') + ' Leggi il catalogo · S9', 'brass');
    narrate('check');
  }
}
function photoRecord() {
  panel(
    `<div class="over">Yorkshire Museum · YORYM S79</div><h2>Following the reaper</h2><p>Negativo su lastra di vetro · Sydney Harold Smith o collaboratori. ${ref('S9')}</p><blockquote>Data in catalogo &nbsp; / &nbsp; 1900–1912<br>Luogo della mietitura &nbsp; / &nbsp; Da verificare</blockquote><h3>Quale didascalia può accompagnare l’immagine?</h3>${b('date:1851', 'La squadra di Tiptree · Luglio 1851', 'entry')}${b('date:1897', 'La fattoria dove fu ristampata la dichiarazione di Hussey · 1897', 'entry')}${b('date:later', 'Una mietitura successiva · 1900–1912', 'entry')}<p role="status" id="why"></p>`,
  );
}
function choosePhoto(k) {
  if (k !== 'later') {
    $('#why').textContent =
      'Confronta la data del negativo con quella della didascalia. Non conosciamo il luogo della scena.';
    return;
  }
  lib.close();
  $('.shutter').innerHTML =
    '<span>Yorkshire Museum &nbsp; · &nbsp; YORYM S79 &nbsp; · &nbsp; 1900–1912</span>';
  $('#query').textContent = 'Una mietitura successiva';
  startStudy(3);
}
const exhibits = [
  {
    title: 'Il significato della medaglia',
    pic: 'interior.jpg',
    credit: 'Absolon & Telbin, 1851 · The Met 1976.664(3) · Dettaglio',
    refs: 'S3 · P. Pusey, Reports by the Juries (1852), p. 232. J2 · Corrispondente dell’Albany Journal in Rodgers (1852), p. 16.',
  },
  {
    title: 'Il campo mancante',
    get art() {
      const cite = state.printed ? state.finalLabel?.cite : state.cites[1];
      return trialIllustrations[cite] || trialIllustrations.J1;
    },
    get credit() {
      return this.art.credit;
    },
    refs: 'J1, J2 · Rodgers, American Superiority at the World’s Fair (1852), pp. 15–16. G3 · Historic England 1224973. S3 · Pusey, Reports by the Juries (1852), p. 232.',
  },
  {
    title: 'Fuori dall’inquadratura',
    pic: 'field-1900-1912.jpg',
    credit: 'Following the reaper · 1900–1912 · Yorkshire Museum · YORYM S79',
    refs: 'Sydney Harold Smith o collaboratori, Following the reaper, 1900–1912. York Museums Trust · Public Domain Mark 1.0.',
  },
];
// Rectangles in source pixels. The G3 listing has no local page image, so credit
// Johnson's first visit separately from the modern grid reference for the hall.
const firstVisitImage = {
  pic: 'rodgers15.jpg',
  embedded: 1,
  crop: [39, 505, 1122, 262],
  heading: 'Prima visita · Fattoria di Mechi',
  context: 'Tiptree Hall, Essex · 24 luglio 1851',
  credit: 'J1 · B. P. Johnson, lettera del 29 luglio 1851 · Rodgers (1852), p. 15 · Dettaglio',
};
const trialIllustrations = {
  J1: firstVisitImage,
  G3: {
    ...firstVisitImage,
    heading: 'Prima visita · Tiptree Hall',
    context: 'G3 localizza la residenza citata da Johnson.',
  },
  J2: {
    pic: 'rodgers16.jpg',
    embedded: 3,
    crop: [68, 1223, 1128, 297],
    heading: 'Seconda prova · Fattoria di Pusey',
    context: 'L’autore colloca la prima prova nella fattoria di Mechi.',
    credit: 'J2 · Albany Journal, lettera del 21 agosto 1851 · Rodgers (1852), p. 16 · Dettaglio',
  },
  S3: {
    pic: 'jury232.jpg',
    embedded: 4,
    crop: [92, 1035, 620, 143],
    heading: 'Seconda prova · Relazione della giuria',
    context: 'Pusey cita lavori successivi al Cirencester College.',
    credit: 'S3 · P. Pusey, Reports by the Juries (1852), Class IX, p. 232 · Dettaglio a sinistra',
  },
};
let plateRun = 0;
function wall() {
  if (studioStart()) return visitStudio(state.studioPage || 'stories');
  phase = 'print';
  stage.innerHTML = `<section class="vault"><div class="gallery"></div><div class="exhibitCopy"></div><div class="hanging"><canvas id="plate" width="1280" height="1280" aria-label="La tua didascalia illustrata"></canvas>${b('large', ic('zoom', 17), 'tool', 'aria-label="Ingrandisci la didascalia"')}</div></section>`;
  displayWall();
  narrate(state.printed ? 'reward' : 'savework');
}
// The guided seal records the comparison of two views.
function visitorSeal(g) {
  g.save();
  g.translate(1084, 497);
  g.rotate(-0.16);
  const disc = (r, fill, stroke, width = 1) => {
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = width;
      g.stroke();
    }
  };
  const wax = g.createRadialGradient(-32, -32, 7, 10, 12, 102);
  wax.addColorStop(0, '#c06438');
  wax.addColorStop(0.55, '#8b341e');
  wax.addColorStop(1, '#481c12');
  const foil = '#ffdc96';
  g.shadowColor = '#210d0ac9';
  g.shadowBlur = 10;
  g.shadowOffsetY = 6;
  disc(81, wax, '#77331a', 3);
  g.shadowColor = 'transparent';
  disc(74, null, foil, 2);
  disc(66, null, foil, 1);
  g.fillStyle = foil;
  g.textAlign = 'center';
  g.font = '600 15px DM';
  g.fillText('V I S T E', 0, -28);
  g.font = '48px Gloock';
  g.fillText('2', 0, 17);
  g.font = '600 12px DM';
  g.fillText('CONFRONTATE', 0, 40);
  for (let i = 0; i < 36; i++) {
    g.rotate(Math.PI / 18);
    g.fillRect(-1, 68, 2, 3);
  }
  g.restore();
}
async function paintPlate(i) {
  const serial = ++plateRun,
    p = $('#plate'),
    g = p.getContext('2d'),
    d = exhibits[i],
    art = d.art || d,
    img = new Image();
  img.src =
    location.protocol === 'file:' && window.embedded
      ? window.embedded[art.embedded ?? i]
      : 'media/' + art.pic;
  await Promise.all([img.decode(), document.fonts.ready]);
  if (serial !== plateRun || !p.isConnected) return;
  const ink = '#133635',
    brass = '#92602e';
  g.fillStyle = '#fbf4df';
  g.fillRect(0, 0, 1280, 1280);
  g.strokeStyle = brass;
  g.lineWidth = 2;
  g.strokeRect(26, 26, 1228, 1228);
  g.strokeRect(34, 34, 1212, 1212);
  function label(t, x, y, size, c = ink, f = 'DM') {
    g.font = size + 'px ' + f;
    g.fillStyle = c;
    g.fillText(t, x, y, 1120);
  }
  function para(t, y, size, c, lh) {
    g.font = size + 'px DM';
    let line = '';
    for (const word of t.split(' ')) {
      if (g.measureText(line + word).width > 1106) {
        label(line, 84, y, size, c);
        line = '';
        y += lh;
      }
      line += word + ' ';
    }
    label(line, 84, y, size, c);
    return y;
  }
  label('O L T R E   L A   M E D A G L I A      /      L O N D R A    1 8 5 1', 83, 100, 26, brass);
  label('0' + (i + 1), 1133, 100, 38, brass, 'Gloock');
  if (i === 2) {
    g.fillStyle = '#1c3331';
    g.fillRect(84, 140, 1112, 448);
    g.drawImage(img, 360, 140, 560, 448);
  } else if (art.crop) {
    // The full passage sits above the seal. The modern captions stay on the green mount.
    const [, , w, h] = art.crop;
    const scale = Math.min(1084 / w, 256 / h);
    g.fillStyle = '#133635';
    g.fillRect(84, 140, 1112, 448);
    g.drawImage(img, ...art.crop, 640 - (w * scale) / 2, 282 - (h * scale) / 2, w * scale, h * scale);
    label(art.heading, 119, 488, 43, '#fff5db', 'Gloock');
    label(art.context, 119, 543, 30, '#efd09b');
  } else {
    g.drawImage(img, 0, 1180, img.width, (img.width * 448) / 1112, 84, 140, 1112, 448);
  }
  if (state.printed && state.finalLabel?.guided) visitorSeal(g);
  label(art.credit, 84, 630, 25, brass);
  label(d.title, 82, 709, 67, ink, 'Gloock');
  labelWriting(g, i, label, ink, brass);
  g.fillStyle = brass;
  g.fillRect(84, 1080, 1112, 2);
  para(d.refs, 1130, 26, ink, 35);
  label(
    (labelPreview ? 'Didascalia di prova' : 'Digital Heritage') +
      '     /     ' +
      (state.printed ? labelNote(state.finalLabel) : 'Bozza senza timbro') +
      (labelPreview ? '' : '     ·     4 indagini') +
      (state.finalLabel?.cite || state.cites[i]
        ? '     ·     Fonte  ' + (state.finalLabel?.cite || state.cites[i])
        : ''),
    84,
    1213,
    22,
    brass,
  );
  p.animate([{ opacity: 0.32 }, { opacity: 1 }], { duration: 420 });
}
function labelData() {
  return $('#plate').toDataURL('image/png');
}
function showLarge() {
  panel(
    `<p class="over">${state.printed ? labelNote(state.finalLabel) : 'Bozza personale'}</p><img class="bigPlate" src="${labelData()}" alt="${clean(exhibits[state.focus].title + ' · ' + exhibits[state.focus].credit)}"><p>${clean((state.printed ? state.finalLabel : draft()).text)}</p><p>${clean((state.printed ? state.finalLabel : draft()).limit)}</p><p>${ref(...[['I1', 'S3', 'J2'], ['J1', 'G3', 'S3', 'J2'], ['S9']][state.focus])}</p>`,
  );
}
function savePlate() {
  const a = document.createElement('a');
  a.href = labelData();
  const f = state.finalLabel;
  a.download = 'BTM-' + (labelPreview ? 'Prova-' : '') + (f?.guided ? 'Didascalia-' : 'Bozza-') + (state.focus + 1) + '-' + (f?.cite || 'bozza') + '.png';
  a.click();
  fx('yes');
}
function playAction(cmd, k) {
  if (cmd === 'year') takeYear(k);
  if (cmd === 'select') {
    chosen = k;
    drawRail();
    $('[data-spot]:not(.locked)')?.focus({ preventScroll: true });
  }
  if (cmd === 'put') put(k);
  if (cmd === 'layer') layer(k);
  if (cmd === 'geoInfo') geoInfo();
  if (cmd === 'info') pointInfo(k);
  if (cmd === 'region') focusMap('region');
  if (cmd === 'plus') scope.zoomIn();
  if (cmd === 'minus') scope.zoomOut();
  if (cmd === 'word') {
    if (phase === 'press') matchCut();
    else if (phase === 'not') rule();
  }
  if (cmd === 'rank' || cmd === 'merit') stamp(cmd);
  if (cmd === 'widen') widen(100);
  if (cmd === 'mark') person(k);
  if (cmd === 'catalogue') photoRecord();
  if (cmd === 'date') choosePhoto(k);
  if (cmd === 'focus') {
    state.focus = +k;
    displayWall();
    save();
  }
  if (cmd === 'seal') citationTest();
  if (cmd === 'large') showLarge();
  if (cmd === 'revise') {
    if (state.finalLabel?.guided) {
      const d = composition();
      delete d.reason;
      d.seen = [];
      delete d.view;
      state.studioPage = 'limit';
    } else state.studioPage = 'own';
    state.printed = false;
    state.finalLabel = null;
    delete draft().checked;
    state.pending = null;
    save();
    wall();
  }
  if (cmd === 'save') savePlate();
  if (cmd === 'cinema') movie(true);
}
