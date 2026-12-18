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
  credit.firstChild.nodeValue = 'Mappa del 2026 · ';
  $('#atlas').setAttribute('aria-label', 'Mappa attuale. Seleziona un segnaposto per consultare la scheda del luogo.');
}

const fieldImages = {
  P1: ['V4', 'Foto della targa · 27 aprile 2012', 'G1', 'G2', 'P0'],
  P2: ['V1', 'Dipinto della fattoria · 1850–1860', 'J1', 'S3', 'G3'],
  P3: ['V3', 'Foto della statua · 21 dicembre 1980', 'W1', 'W2', 'G4'],
  P4: ['V2', 'Foto dell’edificio · 17 aprile 2020', 'G5', 'G6', 'G7', 'S3'],
};
function pointInfo(id) {
  const f = sites.features.find((t) => t.id === id);
  const p = f.properties;
  const [image, date, ...ids] = fieldImages[id];
  const v = records[image];
  panel(`<div class="over">${id} &nbsp; / &nbsp; ${p.period === '1851' ? 'Evento del 1851' : 'Recapito attuale'}</div>
    <h2>${placeTitle(p)}</h2>
    <button class="placeImage fieldImage" data-act="shelf:${image}"><img src="small/${v.img}.webp" alt="${v.title}"><span>Esamina l’immagine ↗</span></button>
    <p class="fieldCredit"><b>${date}</b> ${ref(image)}<br>${v.rights}</p>
    <p>${p.precision}. ${p.method}</p><blockquote>${p.limit}</blockquote>
    <small>Longitudine, latitudine · WGS 84<br>${f.geometry.coordinates.join(', ')}</small>
    <p>${ref(...ids)}</p>${id === 'P1' ? b('palaceMap', ic('map') + 'Londra · 1851 e oggi', 'inkbtn') + '<br><br>' : ''}${b('geoInfo', 'Tutti i luoghi ' + ic('arrow'), 'plain')}`);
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
            ? 'Riprendi QGIS guidato'
            : 'Avvia QGIS guidato'
          : 'Esplora QGIS') + ic('arrow'),
        'inkbtn',
      ) +
      b('palaceMap', ic('map') + 'Londra · 1851 e oggi', 'plain') +
      '</div>',
  );
  $('#library .inside blockquote')?.insertAdjacentHTML(
    'beforebegin',
    `<p class="fieldCredit">Il laboratorio mostra sulla mappa solo i punti che soddisfano il filtro. In QGIS Desktop, <b>Seleziona per espressione</b> li evidenzia e lascia visibili anche gli altri elementi. ${ref('M2')}</p>`,
  );
}

function dispatch() {
  const card = $('.cartographer');
  card.scrollTop = 0;
  card.dataset.task = phase;
  $('.geo .mapActions').innerHTML =
    b('geoInfo', ic('pin', 16) + 'Luoghi', 'plain', 'aria-label="Esplora le schede dei luoghi"') +
    b('region', ic('map', 16) + 'Regione', 'plain') +
    (phase === 'fieldMap' ? b('fieldRead:J1', 'Rileggi la lettera', 'plain') : '');
  if (phase === 'layer') {
    $('.filters').hidden = true;
    $('#expr')?.remove();
    $('#query').textContent = 'Localizza le prove';
    const last = labTrail.step;
    $('#dispatch').innerHTML = `<p>${
      labTrail.started
        ? {
            filter: 'Filtra quattro luoghi per anno.',
            compare: 'Trova il luogo che manca nei risultati del 1851.',
            archive: 'Spiega perché il recapito dell’archivio è scomparso.',
            next: 'Cerca la seconda prova in «Senza coordinate».',
            records: 'Trova la scheda del 1851.',
            trial: 'Spiega perché la prova non ha un segnaposto.',
            review: 'Rivedi i risultati e apri la lettera.',
          }[last]
        : 'Usa QGIS, lo strumento cartografico integrato, per capire perché due schede non hanno un punto sulla mappa del 1851. Poi segui gli indizi nella lettera di un giurato per trovare il luogo della prima prova.'
    }</p>
      ${b('gisLab', (labTrail.started ? 'Riprendi' : 'Avvia') + ' QGIS guidato ' + ic('arrow', 18), 'inkbtn fieldLaunch')}`;
    return;
  }
  if (phase !== 'complete') {
    state.trialStep = phase;
    save();
  }
  $('.cartographer .over').textContent = 'II   /   Prove sul campo   ·   ✓ QGIS';
  $('.filters').hidden = false;
  queryLine();
  const x = $('#expr');
  x.title = 'Filtro nel browser e selezione corrispondente in QGIS';
  $('button#expr span').firstChild.nodeValue =
    mapPeriod === 'all' ? 'Filtro · Tutti i luoghi' : `Filtro · "period" = '${mapPeriod}'`;
  const ledger = $('#dispatch');
  ledger.setAttribute('aria-live', 'polite');
  const prompt = (heading, text, action, label, icon = 'book') => {
    $('#query').textContent = heading;
    ledger.innerHTML =
      `<p>${text}</p>` + (action ? b(action, ic(icon, 17) + label, 'inkbtn fieldLaunch') : '');
  };
  if (phase === 'complete') {
    prompt('Due schede', 'P2 · Riferimento per la fattoria<br>U1 · Senza coordinate');
  } else if (mapPeriod !== '1851') {
    prompt(
      'Torna al 1851',
      'Hai cambiato la vista della mappa. I tuoi progressi sono salvi. Per continuare, torna ai luoghi del 1851.',
      'layer:1851',
      'Riprendi la prova',
      'map',
    );
  } else if (phase === 'locate' || phase === 'fieldMap') {
    prompt(
      phase === 'locate' ? 'Leggi la lettera' : 'Trova la fattoria',
      phase === 'locate'
        ? 'Apri la lettera di Johnson. Scegli il giorno in cui i giurati visitarono la fattoria.'
        : 'Il 24 luglio i giurati visitarono Tiptree Hall, nell’Essex. Seleziona il suo segnaposto rosso sulla mappa.',
      phase === 'locate' ? 'fieldRead:J1' : 'fieldList',
      phase === 'locate' ? 'Leggi la lettera di Johnson' : 'Scegli dall’elenco',
      phase === 'locate' ? 'book' : 'pin',
    );
  } else if (phase === 'fieldHall') {
    prompt(
      'Localizza la fattoria',
      'Confronta il dipinto di Brown con una mappa attuale. Che cosa può indicare il segnaposto?',
      'fieldRead:P2',
      'Confronta le vedute',
      'map',
    );
  } else if (phase === 'fieldFarm') {
    prompt(
      'La prova successiva',
      'L’edificio identifica la prima fattoria. Dove si svolse la prova successiva secondo la stampa?',
      'fieldRead:J2',
      'Leggi l’articolo',
    );
  } else if (phase === 'fieldTable') {
    prompt(
      'Mappa o tabella?',
      'Confronta le parole del corrispondente con la relazione della giuria. Come registrerai questa prova?',
      'fieldRead:S3',
      'Confronta i resoconti',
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
          ? 'Hyde Park ospitò l’Esposizione. Scegli la fattoria nell’Essex.'
          : 'A Windsor si tenne una dimostrazione distinta. Cerca Tiptree Hall nell’Essex.';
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
  return `<div class="fieldSource"><span>${caption}</span>${b('shelf:' + id, ic('zoom', 15) + 'Pagina intera · ' + id, 'plain')}</div>`;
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
    <h2>Quando avvenne la visita dei giurati?</h2>
    ${spatialScan(
      'J1',
      '40 503 1124 135',
      'La lettera è datata Londra, 29 luglio 1851. Johnson scrive che giovedì 24 dello stesso mese i giurati si recarono alla fattoria del signor Mechi a Tiptree Hall, nell’Essex.',
      [
        ['29', 874, 506, 208, 33],
        ['24', 339, 540, 170, 32],
      ],
    )}
    ${spatialCitation('J1', 'Lettera ristampata in Rodgers, 1852 · p. 15')}
    <div class="fieldReading">“London, July 29, 1851.”<br>“On Thursday, the 24th instant, […] proceeded to Mr. Mechi’s farm, in Essex, (Tiptree Hall,)”</div>
    <p>Con «instant» Johnson intende il mese in corso. Annota la data della visita, poi cerca sulla mappa il luogo indicato tra parentesi.</p>
    ${spatialChoices('fieldVisit', [
      ['29', '29 luglio 1851', 'Data della lettera da Londra'],
      ['24', '24 luglio 1851', 'Giovedì citato nella prima frase'],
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
  return `<svg viewBox="${box}" role="img" aria-label="Mappa dell’Essex con il nord in alto. Il cerchio rosso indica le coordinate di Tiptree Hall secondo Historic England.">
    <image width="2000" height="1280" href="gis/essex.png"/>
    <g transform="translate(${x} ${y}) scale(${wide ? 3.2 : 1})">
      <circle r="14" fill="#b03524" stroke="white" stroke-width="5"/><circle r="4" fill="white"/>
    </g></svg><span>${ic('zoom', 14)} ${wide ? 'Vedi dettaglio' : 'Allarga la vista'}</span>`;
}

function spatialPrecision() {
  panel(`<section class="fieldSheet">
    <div class="over">P2 &nbsp; / &nbsp; Tiptree Hall, Essex</div>
    <h2>Che cosa può indicare il segnaposto?</h2>
    <div class="fieldViews">
      <figure><figcaption>1850–1860 · William Brown</figcaption>
        ${b('shelf:V1', '<img src="small/tiptree-hall.jpg.webp" alt="Veduta dall’alto di Tiptree Hall e dei campi circostanti, dipinta da Brown"><span>' + ic('zoom', 14) + ' Esamina il dipinto</span>', 'fieldView')}
      </figure>
      <figure><figcaption>2026 · Mappa, nord in alto</figcaption>
        ${b('fieldScale', spatialMap(), 'fieldView', 'aria-pressed="false"')}
      </figure>
    </div>
    <div class="fieldAttribution">Yale Center for British Art · Paul Mellon Collection ${ref('V1')}<br>
      <a target="_blank" rel="noopener" href="${ofm}">OpenFreeMap</a> <a target="_blank" rel="noopener" href="${omt}">© OpenMapTiles</a> · <a target="_blank" rel="noopener" href="${osm}">© Collaboratori di OpenStreetMap</a> ${ref('M1')}</div>
    <p>Johnson nomina la fattoria. Brown ne dipinge una veduta. Historic England colloca l’edificio principale alle coordinate <b>TL 89052 14776</b>. Che cosa puoi localizzare grazie a questo riferimento di griglia? ${ref('J1', 'G3')}</p>
    ${spatialChoices('fieldPrecision', [
      ['strip', 'La fascia di terreno mietuta', 'Traccia il campo più vicino sulla mappa attuale.'],
      ['hall', 'L’edificio principale', 'Usa l’edificio come riferimento per la fattoria.'],
      ['boundary', 'Il confine della fattoria', 'Traccia i contorni visibili nel dipinto.'],
    ])}
  </section>`);
}

function spatialPress() {
  panel(`<section class="fieldSheet">
    <div class="over">J2 &nbsp; / &nbsp; Albany Journal</div>
    <h2>Di chi era la fattoria in cui si svolse la seconda prova?</h2>
    ${spatialScan(
      'J2',
      '78 1216 1112 202',
      'Il corrispondente colloca una prova successiva nella fattoria del signor Pusey e ricorda la prima prova nella fattoria del signor Mechi.',
      [
        ['pusey', 845, 1221, 151, 35],
        ['mechi', 639, 1384, 167, 34],
      ],
    )}
    ${spatialCitation('J2', 'Articolo ristampato in Rodgers, 1852 · p. 16')}
    <div class="fieldReading">“A subsequent trial was had upon the farm of the Hon. Mr. Pusey” […] “the first trial at Mr. Mechi’s.”</div>
    <p>Il corrispondente scrive da Londra il 21 agosto. Confronta «a subsequent trial» (una prova successiva) nella prima riga con «the first trial» (la prima prova) nell’ultima.</p>
    ${spatialChoices('fieldFarm', [
      ['mechi', 'Il signor Mechi', 'Ospitò i giurati a Tiptree Hall'],
      ['pusey', 'Il signor Pusey', 'Presidente della giuria'],
    ])}
  </section>`);
}

function spatialRecord() {
  panel(`<section class="fieldSheet">
    <div class="over">U1 &nbsp; / &nbsp; La seconda prova</div>
    <h2>Basta un nome per segnare un punto?</h2>
    <div class="fieldAccounts">
      <div>
        ${spatialScan('J2', '552 1219 448 38', 'La fattoria dell’onorevole Pusey.')}
        ${spatialCitation('J2', 'Stampa · p. 16')}
        <p>L’autore indica la fattoria di Pusey.</p>
      </div>
      <div>
        ${spatialScan('S3', '92 1054 618 122', 'Pusey illustra lo scopo della seconda prova, poi cita il lavoro svolto in seguito al Cirencester College.')}
        ${spatialCitation('S3', 'Giuria · p. 232')}
        <p>«Since worked at Cirencester College» descrive un impiego successivo. Ci dice dove si svolse la prova?</p>
      </div>
    </div>
    <div class="fieldArt" role="group" aria-label="Scegli un oggetto per la tua galleria">
      <strong>Galleria · facoltativo</strong>
      ${['V1', 'J1'].map((id) => b('fieldArt:' + id, ic('check', 15) + (id === 'V1' ? 'Dipinto della fattoria' : 'Lettera del giurato'), '', 'aria-pressed="' + (id === spatialArt) + '"')).join('')}
    </div>
    <p>Per segnare un punto sulla mappa serve un riferimento preciso di cui si possa verificare la posizione. Come registrerai la seconda prova?</p>
    ${spatialChoices('fieldRecord', [
      ['college', 'Punto al Cirencester College', 'Pusey cita il college.'],
      ['farm', 'Punto a Tiptree Hall', 'Parteciparono le stesse macchine.'],
      [
        'table',
        'Riga in tabella senza coordinate',
        'Nessuno dei due resoconti fornisce un riferimento geografico verificabile per questa prova.',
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
      panel(`<section class="fieldSheet"><div class="over">24 luglio 1851 · Essex</div>
      <h2>Quale segnaposto indica la fattoria?</h2>
      <p>Nella lettera Johnson cita «Mr. Mechi’s farm, in Essex, (Tiptree Hall,)».</p>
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
          'Johnson scrisse da Londra il 29 luglio. Nella prima frase ricorda il giovedì in cui i giurati partirono.',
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
            ? 'Il confine attuale di un campo non indica dove passò la mietitrice nel 1851. Che cosa descrive la scheda di Historic England?'
            : 'Brown dipinse una veduta prospettica senza una scala di rilievo. Dai margini dei campi nel quadro non si possono ricavare i confini esatti della proprietà.',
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
          'Cerca Mechi nell’ultima riga. Il corrispondente lo associa alla prima prova. Per quella successiva controlla la prima riga.',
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
            ? '«Since worked» indica che quella dimostrazione avvenne più tardi. Cerca un luogo collegato proprio alla seconda prova.'
            : 'Johnson e Pusey collegano Tiptree Hall alla prima prova. Il corrispondente indica un’altra persona per la successiva.',
        );
      else {
        lib.close();
        rememberEvidence(
          1,
          ['J1', 'J2', 'G3', 'S3', 'G5', 'G7'],
          'Il 24 luglio i giurati visitarono la fattoria di Mechi. L’edificio principale permette di identificarla. Non sappiamo quale striscia di grano fu tagliata.',
          'Ho registrato in una tabella senza coordinate il resoconto della prova successiva nella fattoria di Pusey.',
          spatialArt,
        );
        Object.assign(
          state.portfolio[1],
          spatialArt === 'V1'
            ? { topic: 'Una veduta della fattoria', desc: 'William Brown, Tiptree Hall and Farm, Essex · 1850–1860' }
            : {
                topic: 'La fattoria in una lettera',
                desc: 'B. P. Johnson, 29 luglio 1851 · ristampa in Rodgers, p. 15',
              },
        );
        if (!state.kept.includes(spatialArt)) state.kept.push(spatialArt);
        delete state.trialStep;
        earned(1, 'mapped', 'Un riferimento e una prova senza coordinate');
        dispatch();
      }
      break;
    default:
      return false;
  }
  return true;
}
