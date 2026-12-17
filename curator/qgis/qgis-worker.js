// SPDX-License-Identifier: GPL-2.0-or-later
// QGIS Core runs on this device. The local HTTP server serves static files only.
import { qgis, QGIS_JS_VERSION } from './runtime/dist/qgis.js';

const filters = new Map([
  ['all', 'TRUE'],
  ['1851', '"period" = \'1851\''],
  ['today', '"period" = \'today\''],
  ['first_trial', '"role" = \'first_trial\''],
]);
const views = ['region', 'london', 'essex', 'windsor'];
const moduleFile = name => new URL(name, import.meta.url);

async function local(path) {
  const response = await fetch(moduleFile(path), { mode: 'same-origin', redirect: 'error' });
  if (!response.ok) throw new Error('Unable to load the local map file ' + path);
  return response;
}

async function start() {
  if (!globalThis.crossOriginIsolated || typeof SharedArrayBuffer !== 'function')
    throw new Error('Open the exhibition through the local server with cross-origin isolation enabled.');
  if (typeof WebAssembly?.Suspending !== 'function')
    throw new Error('This browser lacks WebAssembly JSPI support. Try a current desktop version of Chrome or Edge.');

  const { api, fs } = await qgis();
  const file = 'Beyond_the_Medal.qgs';
  const base = '/tmp/medal/';
  fs.mkdir(base.slice(0, -1));
  let project = await (await local('../gis/' + file)).text();
  // The game draws responsive place names over the returned points.
  // Leave native labels enabled in the original desktop project.
  project = project.replace('labelsEnabled="1"', 'labelsEnabled="0"');
  // Only the in-memory copy changes. The WebAssembly GDAL build reads these
  // georeferenced GeoTIFFs in place of the desktop PNG + XML/PGW datasets.
  for (const view of views) project = project.replaceAll('./' + view + '.png', './' + view + '.tif');
  fs.writeFile(base + file, project);
  for (const name of ['places.geojson', 'unlocated.csv', ...views.map(v => v + '.tif')]) {
    const folder = name.endsWith('.tif') ? './raster/' : '../gis/';
    const data = await (await local(folder + name)).arrayBuffer();
    fs.writeFile(base + name, new Uint8Array(data));
  }
  if (!await api.loadProject(base + file)) throw new Error('QGIS could not load the exhibition project.');
  const layers = new Map();
  for (const entry of api.layerTreeRoot().findLayers()) {
    const layer = entry.layer();
    if (!layer?.isValid()) throw new Error('Unable to open the QGIS layer ' + entry.name);
    layers.set(entry.layerId().split('_')[0], layer);
  }
  const places = layers.get('places'), table = layers.get('unlocated');
  if (places?.featureCount() !== 4 || places.crs() !== 'EPSG:4326' || table?.featureCount() !== 2 ||
      views.some(view => layers.get(view)?.crs() !== 'EPSG:3857'))
    throw new Error('The active QGIS layers differ from the exhibition project.');
  return { api, layers, places, table };
}

// QGIS exposes a single project in this runtime. Serialize layer changes with
// feature requests so a fast second click always sees the unfiltered data.
let singleton, queue = Promise.resolve();
function run(action) {
  const result = queue.then(async () => {
    singleton ??= start();
    return action(await singleton);
  });
  queue = result.catch(() => {});
  return result;
}

function readFeatures(api, layer, expression, attributes) {
  const request = new api.QgsFeatureRequest();
  request.setFilterExpression(expression);
  const it = layer.getFeatures(request);
  const records = [];
  try {
    let feature;
    while ((feature = it.nextFeature())) {
      const row = Object.fromEntries(attributes.map(k => [k, feature.attribute(k)]));
      if (feature.hasGeometry()) {
        const geometry = feature.geometry();
        row.geometry = JSON.parse(geometry.asJson(8));
        geometry.delete?.();
      } else row.geometry = null;
      records.push(row);
      feature.delete?.();
    }
  } finally {
    it.close();
    it.delete?.();
    request.delete?.();
  }
  return records.sort((a, b) => a.id.localeCompare(b.id));
}

export async function selectPlaces(key) {
  if (!filters.has(key)) throw new RangeError('Unknown place selection.');
  const expression = filters.get(key);
  return run(({ api, places, table }) => {
    const rows = readFeatures(api, places, expression, ['id', 'title', 'period', 'role', 'precision', 'evidence', 'limit']);
    const unlocated = readFeatures(api, table, 'TRUE', ['id', 'record', 'period', 'evidence', 'reason']);
    return {
      engine: 'QGIS Core', version: QGIS_JS_VERSION, expression,
      ids: rows.map(r => r.id), count: rows.length, total: places.featureCount(),
      crs: places.crs(), rows, unlocated,
    };
  });
}

// Render directly from QGIS at the extent of the selected georeferenced base.
// A temporary provider subset displays just the matches and is then removed.
export async function renderMap(key, view = 'region', width = 1000) {
  if (!filters.has(key) || !views.includes(view)) throw new RangeError('Unknown map request.');
  if (!Number.isInteger(width) || width < 100 || width > 2400) throw new RangeError('Choose a width from 100 to 2400.');
  return run(async ({ api, places, layers }) => {
    const base = layers.get(view).id();
    const extent = api.fullExtent([base]);
    const subset = key === 'all' ? '' : filters.get(key);
    try {
      if (subset && !places.setSubsetString(subset)) throw new Error('QGIS could not filter this view.');
      return await api.renderImage('EPSG:3857', extent, width, Math.round(width * 0.64), 1, [places.id(), base]);
    } finally {
      extent.delete?.();
      if (subset && !places.setSubsetString('')) throw new Error('QGIS could not restore the full places layer.');
    }
  });
}
