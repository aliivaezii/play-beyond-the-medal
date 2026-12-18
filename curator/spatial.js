'use strict';
// Retain the original Leaflet map, navigation, layers, filters and GeoJSON export.
// Each passage uses the original page image. The coordinates below are image pixels.

let spatialArt = 'V1';
function field() {
  // Load the full-resolution farm view while the visitor compares the records.
  const farmView = new Image();
  farmView.src = 'media/tiptree-hall.jpg';
  beginLabTrail();
  spatialArt = state.portfolio[1]?.art === 'J1' ? 'J1' : 'V1';
  spatialBaseField();
  // A return visit can resume at the last document, even after reloading the page.
  if (
    state.analysis &&
    ['locate', 'fieldMap', 'fieldHall', 'fieldFarm', 'fieldTable'].includes(state.trialStep)
  ) {
    phase = state.trialStep;
    hush();
    host.hidden = true;
    voiceName = '';
    layer('1851');
    if (phase === 'fieldMap') narrate('tiptree');
  }
  const credit = $('.mapCredit');
  credit.firstChild.nodeValue = '2026 map · ';
  $('#atlas').setAttribute('aria-label', 'Modern map. Use the place markers to inspect the records.');
}

const fieldImages = {
  P1: ['V4', 'Plaque photograph · 27 April 2012', 'G1', 'G2', 'P0'],
  P2: ['V1', 'Farm painting · 1850–1860', 'J1', 'S3', 'G3'],
  P3: ['V3', 'Statue photograph · 21 December 1980', 'W1', 'W2', 'G4'],
  P4: ['V2', 'Building photograph · 17 April 2020', 'G5', 'G6', 'G7', 'S3'],
};
function pointInfo(id) {
  const f = sites.features.find((t) => t.id === id);
  const p = f.properties;
  const [image, date, ...ids] = fieldImages[id];
  const v = records[image];
  panel(`<div class="over">${id} &nbsp; / &nbsp; ${p.period === '1851' ? 'Event in 1851' : 'Present-day contact'}</div>
    <h2>${placeTitle(p)}</h2>
    <button class="placeImage fieldImage" data-act="shelf:${image}"><img src="small/${v.img}.webp" alt="${v.title}"><span>Inspect image ↗</span></button>
    <p class="fieldCredit"><b>${date}</b> ${ref(image)}<br>${v.rights}</p>
    <p>${p.precision}. ${p.method}</p><blockquote>${p.limit}</blockquote>
    <small>Longitude, latitude · WGS 84<br>${f.geometry.coordinates.join(', ')}</small>
    <p>${ref(...ids)}</p>${id === 'P1' ? b('palaceMap', ic('map') + 'London · 1851 and now', 'inkbtn') + '<br><br>' : ''}${b('geoInfo', 'All places ' + ic('arrow'), 'plain')}`);
}

function geoInfo() {
  spatialBaseInfo();
  $('#library .inside > p').insertAdjacentHTML(
    'afterend',
    '<div class="fieldResources">' +
      b(
        'gisLab',
        (phase === 'layer'
          ? labTrail.started
            ? 'Resume guided QGIS'
            : 'Start guided QGIS'
          : 'Explore QGIS') + ic('arrow'),
        'inkbtn',
      ) +
      b('palaceMap', ic('map') + 'London · 1851 and now', 'plain') +
      '</div>',
  );
  $('#library .inside blockquote')?.insertAdjacentHTML(
    'beforebegin',
    `<p class="fieldCredit">The lab filters the map to matching points. In QGIS Desktop, <b>Select by Expression</b> highlights matches and leaves the other features visible. ${ref('M2')}</p>`,
  );
}

function dispatch() {
  const card = $('.cartographer');
  card.scrollTop = 0;
  card.dataset.task = phase;
  $('.geo .mapActions').innerHTML =
    b('geoInfo', ic('pin', 16) + 'Places', 'plain', 'aria-label="Explore place records"') +
    b('region', ic('map', 16) + 'Region', 'plain') +
    (phase === 'fieldMap' ? b('fieldRead:J1', 'Reread letter', 'plain') : '');
  if (phase === 'layer') {
    $('.filters').hidden = true;
    $('#expr')?.remove();
    $('#query').textContent = 'Map the trials';
    const last = labTrail.step;
    $('#dispatch').innerHTML = `<p>${
      labTrail.started
        ? {
            filter: 'Filter four places by year.',
            compare: 'Find the place missing from the 1851 results.',
            archive: 'Explain why the archive contact disappeared.',
            next: 'Look for the second trial in Unlocated.',
            records: 'Find the record dated 1851.',
            trial: 'Explain why the trial has no pin.',
            review: 'See your findings and open the letter.',
          }[last]
        : 'Use QGIS, the built-in map tool, to find out why two records have no pin in 1851. Then follow a juror’s letter to the first trial.'
    }</p>
      ${b('gisLab', (labTrail.started ? 'Resume' : 'Start') + ' guided QGIS ' + ic('arrow', 18), 'inkbtn fieldLaunch')}`;
    return;
  }
  if (phase !== 'complete') {
    state.trialStep = phase;
    save();
  }
  $('.cartographer .over').textContent = 'II   /   Field trials   ·   ✓ QGIS';
  $('.filters').hidden = false;
  queryLine();
  const x = $('#expr');
  x.title = 'Browser filter and matching QGIS selection';
  $('button#expr span').firstChild.nodeValue =
    mapPeriod === 'all' ? 'Filter · All places' : `Filter · "period" = '${mapPeriod}'`;
  const ledger = $('#dispatch');
  ledger.setAttribute('aria-live', 'polite');
  const prompt = (heading, text, action, label, icon = 'book') => {
    $('#query').textContent = heading;
    ledger.innerHTML =
      `<p>${text}</p>` + (action ? b(action, ic(icon, 17) + label, 'inkbtn fieldLaunch') : '');
  };
  if (phase === 'complete') {
    prompt('Two records', 'P2 · Farm landmark<br>U1 · No coordinates');
  } else if (mapPeriod !== '1851') {
    prompt(
      'Return to 1851',
      'You changed the map view. Your work is saved. Return to the 1851 places to continue.',
      'layer:1851',
      'Resume the trial',
      'map',
    );
  } else if (phase === 'locate' || phase === 'fieldMap') {
    prompt(
      phase === 'locate' ? 'Read the letter' : 'Find the farm',
      phase === 'locate'
        ? 'Open Johnson’s letter. Choose the day the jurors visited the farm.'
        : 'On 24 July the jurors visited Tiptree Hall in Essex. Select its red pin on the map.',
      phase === 'locate' ? 'fieldRead:J1' : 'fieldList',
      phase === 'locate' ? 'Read Johnson’s letter' : 'Choose from a list',
      phase === 'locate' ? 'book' : 'pin',
    );
  } else if (phase === 'fieldHall') {
    prompt(
      'Map the farm',
      'Compare Brown’s painting with a modern map. What can the pin stand for?',
      'fieldRead:P2',
      'Compare views',
      'map',
    );
  } else if (phase === 'fieldFarm') {
    prompt(
      'The next trial',
      'The hall marks the first farm. Where does the press place the later trial?',
      'fieldRead:J2',
      'Read the press account',
    );
  } else if (phase === 'fieldTable') {
    prompt(
      'Map or table?',
      'Compare the correspondent’s words with the jury report. How will you record this trial?',
      'fieldRead:S3',
      'Compare accounts',
    );
  }
}

function pickPlace(id) {
  if (id === 'city') return focusMap('london');
  const site = sites.features.find((t) => t.id === id);
  if (mapPeriod === '1851' && phase === 'locate') return spatialLetter();
  if (mapPeriod === '1851' && (phase === 'fieldMap' || phase === 'fieldHall')) {
    if (id !== 'P2') {
      const clue =
        id === 'P1'
          ? 'Hyde Park hosted the exhibition. Choose the farm in Essex.'
          : 'Windsor was a separate demonstration. Look for Tiptree Hall in Essex.';
      if (lib.open && $('.fieldResponse')) return spatialRetry(clue);
      return notify(clue);
    }
    if (lib.open) lib.close();
    phase = 'fieldHall';
    dispatch();
    focusMap('essex');
    return spatialPrecision();
  }
  focusMap(site.properties.view);
  pointInfo(id);
}

// The two marked phrases can be selected on the page or with identical text controls below it.
function spatialScan(id, box, alt, marks = []) {
  const jury = id === 'S3';
  const [w, h] = jury ? [1400, 2187] : [1243, 2100];
  const ink = marks
    .map(
      ([action, x, y, width, height]) =>
        `<rect data-act="fieldInk:${action}" x="${x}" y="${y}" width="${width}" height="${height}" rx="4"/>`,
    )
    .join('');
  return `<svg class="fieldScan" viewBox="${box}" role="img" aria-label="${alt}">
    <image width="${w}" height="${h}" href="media/${records[id].img}"/>${ink}</svg>`;
}

function spatialCitation(id, caption) {
  return `<div class="fieldSource"><span>${caption}</span>${b('shelf:' + id, ic('zoom', 15) + 'Full page · ' + id, 'plain')}</div>`;
}

function spatialChoices(action, choices) {
  return `<div class="fieldChoices">${choices
    .map(([key, title, explanation]) =>
      b(
        action + ':' + key,
        `<span><strong>${title}</strong>${explanation ? ' · ' + explanation : ''}</span>` + ic('arrow', 16),
        'entry',
      ),
    )
    .join('')}</div>
    <p class="fieldResponse" role="status" aria-live="polite"></p>`;
}

function spatialLetter() {
  panel(`<section class="fieldSheet">
    <div class="over">J1 &nbsp; / &nbsp; B. P. Johnson · 1851</div>
    <h2>When did the jurors visit?</h2>
    ${spatialScan(
      'J1',
      '40 503 1124 135',
      'The letter is dated London, July 29, 1851. Johnson says the jurors went to Mr. Mechi’s farm at Tiptree Hall in Essex on Thursday, the 24th instant.',
      [
        ['29', 874, 506, 208, 33],
        ['24', 339, 540, 170, 32],
      ],
    )}
    ${spatialCitation('J1', 'Letter reprinted in Rodgers, 1852 · p. 15')}
    <div class="fieldReading">“London, July 29, 1851.”<br>“On Thursday, the 24th instant, […] proceeded to Mr. Mechi’s farm, in Essex, (Tiptree Hall,)”</div>
    <p>Johnson uses “instant” to mean the current month. Record the visit date, then find the place in parentheses on the map.</p>
    ${spatialChoices('fieldVisit', [
      ['29', '29 July 1851', 'London dateline'],
      ['24', '24 July 1851', 'Thursday in the opening sentence'],
    ])}
  </section>`);
}

// Project the real P2 point onto the same EPSG:3857 bounds as the Leaflet overlay.
// The painting is a perspective view and never serves as a registered layer.
function spatialMap(wide = false) {
  const [lng, lat] = sites.features.find((f) => f.id === 'P2').geometry.coordinates;
  const [l, t, r, d] = atlas.essex.bounds;
  const p = L.CRS.EPSG3857.latLngToPoint(L.latLng(lat, lng), 0).divideBy(256);
  const x = (2000 * (p.x - l)) / (r - l);
  const y = (1280 * (p.y - t)) / (d - t);
  const box = wide ? '0 0 2000 1280' : [x - 310, y - 211, 620, 397].join(' ');
  return `<svg viewBox="${box}" role="img" aria-label="North-up map of Essex. The red circle marks Historic England’s grid reference for Tiptree Hall.">
    <image width="2000" height="1280" href="gis/essex.png"/>
    <g transform="translate(${x} ${y}) scale(${wide ? 3.2 : 1})">
      <circle r="14" fill="#b03524" stroke="white" stroke-width="5"/><circle r="4" fill="white"/>
    </g></svg><span>${ic('zoom', 14)} ${wide ? 'See detail' : 'See wider area'}</span>`;
}

function spatialPrecision() {
  panel(`<section class="fieldSheet">
    <div class="over">P2 &nbsp; / &nbsp; Tiptree Hall, Essex</div>
    <h2>What can the pin mark?</h2>
    <div class="fieldViews">
      <figure><figcaption>1850–1860 · William Brown</figcaption>
        ${b('shelf:V1', '<img src="small/tiptree-hall.jpg.webp" alt="Brown’s elevated view of Tiptree Hall and its surrounding fields"><span>' + ic('zoom', 14) + ' Inspect painting</span>', 'fieldView')}
      </figure>
      <figure><figcaption>2026 · Map, north up</figcaption>
        ${b('fieldScale', spatialMap(), 'fieldView', 'aria-pressed="false"')}
      </figure>
    </div>
    <div class="fieldAttribution">Yale Center for British Art · Paul Mellon Collection ${ref('V1')}<br>
      <a target="_blank" rel="noopener" href="${ofm}">OpenFreeMap</a> <a target="_blank" rel="noopener" href="${omt}">© OpenMapTiles</a> · <a target="_blank" rel="noopener" href="${osm}">© OpenStreetMap contributors</a> ${ref('M1')}</div>
    <p>Johnson names the farm. Brown gives a painter’s view. Historic England lists the hall at <b>TL 89052 14776</b>. Which feature can you place from that grid reference? ${ref('J1', 'G3')}</p>
    ${spatialChoices('fieldPrecision', [
      ['strip', 'The cutting strip', 'Trace the nearest field on the modern map.'],
      ['hall', 'The hall', 'Use the building as a landmark for the farm.'],
      ['boundary', 'The farm boundary', 'Trace the edges in the painting.'],
    ])}
  </section>`);
}

function spatialPress() {
  panel(`<section class="fieldSheet">
    <div class="over">J2 &nbsp; / &nbsp; Albany Journal</div>
    <h2>Whose farm hosted the second trial?</h2>
    ${spatialScan(
      'J2',
      '78 1216 1112 202',
      'The correspondent places a subsequent trial on the farm of Mr. Pusey and refers to the first trial at Mr. Mechi’s.',
      [
        ['pusey', 845, 1221, 151, 35],
        ['mechi', 639, 1384, 167, 34],
      ],
    )}
    ${spatialCitation('J2', 'Press account reprinted in Rodgers, 1852 · p. 16')}
    <div class="fieldReading">“A subsequent trial was had upon the farm of the Hon. Mr. Pusey” […] “the first trial at Mr. Mechi’s.”</div>
    <p>The correspondent writes from London under the date 21 August. Compare “a subsequent trial” in the first line with “the first trial” in the last.</p>
    ${spatialChoices('fieldFarm', [
      ['mechi', 'Mr Mechi', 'Host at Tiptree Hall'],
      ['pusey', 'Mr Pusey', 'Jury chairman'],
    ])}
  </section>`);
}

function spatialRecord() {
  panel(`<section class="fieldSheet">
    <div class="over">U1 &nbsp; / &nbsp; The second trial</div>
    <h2>Does a name justify a pin?</h2>
    <div class="fieldAccounts">
      <div>
        ${spatialScan('J2', '552 1219 448 38', 'The farm of the Hon. Mr. Pusey.')}
        ${spatialCitation('J2', 'Press · p. 16')}
        <p>The writer names Pusey’s farm.</p>
      </div>
      <div>
        ${spatialScan('S3', '92 1054 618 122', 'Pusey discusses the purpose of the second trial, then mentions later work at Cirencester College.')}
        ${spatialCitation('S3', 'Jury · p. 232')}
        <p>“Since worked at Cirencester College” describes later work. Does it locate the trial?</p>
      </div>
    </div>
    <div class="fieldArt" role="group" aria-label="Select an object for your gallery">
      <strong>Gallery · optional</strong>
      ${['V1', 'J1'].map((id) => b('fieldArt:' + id, ic('check', 15) + (id === 'V1' ? 'Farm painting' : 'Juror’s letter'), '', 'aria-pressed="' + (id === spatialArt) + '"')).join('')}
    </div>
    <p>Our map needs a named landmark and a traceable position. How will you record the second trial?</p>
    ${spatialChoices('fieldRecord', [
      ['college', 'Point at Cirencester College', 'Pusey mentions the college.'],
      ['farm', 'Point at Tiptree Hall', 'The same machines took part.'],
      [
        'table',
        'Table row without coordinates',
        'Neither account gives a verifiable landmark for this trial.',
      ],
    ])}
  </section>`);
}

function spatialRetry(message) {
  const out = $('.fieldResponse');
  out.textContent = message;
  out.scrollIntoView({ block: 'nearest' });
  fx('miss');
}
function spatialAdvance(nextPhase) {
  lib.close();
  phase = nextPhase;
  dispatch();
  fx('yes');
  if (phase === 'fieldMap') narrate('tiptree');
  const target = phase === 'fieldMap' ? $('#atlas [data-pin="P2"]') : $('.fieldLaunch');
  target?.focus({ preventScroll: true });
}

function spatialAction(act, k) {
  if (cur !== 1) return false;
  if (act === 'fieldInk') act = ['24', '29'].includes(k) ? 'fieldVisit' : 'fieldFarm';
  switch (act) {
    case 'fieldList':
      panel(`<section class="fieldSheet"><div class="over">24 July 1851 · Essex</div>
      <h2>Which pin marks the farm?</h2>
      <p>Johnson names “Mr. Mechi’s farm, in Essex, (Tiptree Hall,)” in his letter.</p>
      ${spatialChoices(
        'choosePin',
        sites.features.filter((f) => f.properties.period === '1851').map((f) => [f.id, f.properties.title]),
      )}</section>`);
      break;
    case 'choosePin':
      pickPlace(k);
      break;
    case 'fieldRead':
      if (k === 'J1') spatialLetter();
      if (k === 'P2') spatialPrecision();
      if (k === 'J2') spatialPress();
      if (k === 'S3') spatialRecord();
      break;
    case 'fieldVisit':
      if (!['locate', 'fieldMap'].includes(phase)) break;
      if (k === '24') {
        focusMap('region', true);
        spatialAdvance('fieldMap');
      } else
        spatialRetry(
          'Johnson wrote from London on 29 July. His first sentence looks back to the Thursday when the jurors set out.',
        );
      break;
    case 'fieldScale': {
      const btn = $('[data-act="fieldScale"]');
      const wide = btn.getAttribute('aria-pressed') !== 'true';
      btn.innerHTML = spatialMap(wide);
      btn.setAttribute('aria-pressed', String(wide));
      break;
    }
    case 'fieldPrecision':
      if (phase !== 'fieldHall') break;
      if (k === 'hall') {
        spatialAdvance('fieldFarm');
        host.hidden = true;
        voiceName = '';
      } else
        spatialRetry(
          k === 'strip'
            ? 'A modern field edge cannot establish where a reaper cut in 1851. Which feature does the listing describe?'
            : 'Brown painted a perspective view without a survey scale. Its field edges cannot supply a measured property boundary.',
        );
      break;
    case 'fieldFarm':
      if (phase !== 'fieldFarm') break;
      if (k === 'pusey') {
        phase = 'fieldTable';
        dispatch();
        fx('yes');
        spatialRecord();
      } else
        spatialRetry(
          'Find Mechi in the last line. The correspondent links him to the first trial. Check the first line for the later one.',
        );
      break;
    case 'fieldArt':
      spatialArt = k;
      $$('.fieldArt button').forEach((el) =>
        el.setAttribute('aria-pressed', el.dataset.act === 'fieldArt:' + k),
      );
      break;
    case 'fieldRecord':
      if (phase !== 'fieldTable') break;
      if (k !== 'table')
        spatialRetry(
          k === 'college'
            ? '“Since worked” places that demonstration later. Look for a location tied specifically to the second trial.'
            : 'Johnson and Pusey tie Tiptree Hall to the first trial. The correspondent names a different host for the next one.',
        );
      else {
        lib.close();
        rememberEvidence(
          1,
          ['J1', 'J2', 'G3', 'S3', 'G5', 'G7'],
          'On 24 July the jurors visited Mechi’s farm. The hall marks the farm. The exact strip remains unknown.',
          'I kept the later account of Pusey’s farm in a table without coordinates.',
          spatialArt,
        );
        Object.assign(
          state.portfolio[1],
          spatialArt === 'V1'
            ? { topic: 'The farm in view', desc: 'William Brown, Tiptree Hall and Farm, Essex · 1850–1860' }
            : {
                topic: 'The farm in a letter',
                desc: 'B. P. Johnson, 29 July 1851 · reprinted in Rodgers, p. 15',
              },
        );
        if (!state.kept.includes(spatialArt)) state.kept.push(spatialArt);
        delete state.trialStep;
        earned(1, 'mapped', 'One landmark, one unlocated trial');
        dispatch();
      }
      break;
    default:
      return false;
  }
  return true;
}
