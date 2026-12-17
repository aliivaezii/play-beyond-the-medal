/* The build manifest contains only first-party, content-verified game assets. */
'use strict';
importScripts('./exhibit/expedition-pack.js');

const game = new URL('./', self.location.href);
const root = new URL('exhibit/', game);
const prefix = 'btm-expedition:' + root.pathname + ':';
const cacheName = prefix + (self.ExpeditionPack.storyCache || self.ExpeditionPack.version);
const storyHome = new URL('index.html', game).href;
function curatorURL(url) {
  const language = (url.searchParams.get('lang') || '').toLowerCase();
  if ((url.searchParams.get('edition') || '').toLowerCase() === 'story' ||
      ['it','fa','fr','de','es','nl','zh','tr'].includes(language)) return null;
  const dest = new URL('./curator/', url);
  dest.search = url.search;
  dest.hash = url.hash;
  // Remove only redundant English routing flags. Keep the remaining query
  // intact, including duplicate keys and percent-encoded values.
  if (language === 'en') {
    dest.search = url.search.slice(1).split('&').filter(pair =>
      (new URLSearchParams(pair).get('lang') || '').toLowerCase() !== 'en'
    ).join('&');
  }
  return dest;
}
const files = new Map(self.ExpeditionPack.assets.map(([path, hash]) => [new URL(path, root).href, hash]));
const launcher = new URL('update.html', game);
// The published game needs only the selected language. Older classroom
// activities share the English and Italian media and must work offline too.
const legacy = files.has(new URL('workshop.html', root).href);
const languageFiles = new Map();
const shared = [];
for (const pair of files) {
  const path = new URL(pair[0]).pathname;
  const language = path.match(/\/(?:audio\/trail\/|film\/history-)([a-z]{2})(?:\/|\.mp4$)/)?.[1];
  if (!language || (legacy && ['en', 'it'].includes(language))) shared.push(pair);
  else {
    if (!languageFiles.has(language)) languageFiles.set(language, []);
    languageFiles.get(language).push(pair);
  }
}
const downloads = new Map();
// A playing clip may have put a 206 response into the HTTP cache. Cache.put
// requires a complete response. Keep integrity checks on both attempts.
async function completeAsset(url, integrity, cacheMode) {
  const load = cache => fetch(new Request(url, { integrity, priority: 'low', cache }));
  try {
    const response = await load(cacheMode);
    if (response.status === 200) return response;
  } catch { /* Retry a transient network or validation error once. */ }
  const fresh = await load('reload');
  if (fresh.status !== 200) throw new Error('Incomplete offline asset');
  return fresh;
}

async function saveLanguage(lang) {
  const cache = await caches.open(cacheName);
  const saved = new Set((await cache.keys()).map(key => key.url));
  const queue = (languageFiles.get(lang) || []).filter(([url]) => !saved.has(url)).values();
  let partial = false;
  await Promise.all(Array.from({ length: 3 }, async () => {
    for (const [url, integrity] of queue) {
      try {
        await cache.put(url, await completeAsset(url, integrity, 'default'));
      } catch (error) {
        if (error.name === 'QuotaExceededError' || !self.navigator.onLine) throw error;
        partial = true;
      }
    }
  }));
  if (partial) throw new Error('Language unavailable offline');
}
self.addEventListener('message', event => {
  const { data, source } = event;
  if (data?.type !== 'btm-media' || !source?.url.startsWith(game.href)) return;
  const { lang } = data;
  if (!languageFiles.has(lang) && !(legacy && ['en', 'it'].includes(lang))) return;
  if (!downloads.has(lang)) {
    downloads.set(lang, saveLanguage(lang).then(() => 'ready', () => 'partial')
      .finally(() => downloads.delete(lang)));
  }
  event.waitUntil(downloads.get(lang).then(status => source.postMessage({type: 'btm-media', lang, status})));
});

// Only the public update page can ask a verified, waiting worker to take over.
// In particular, never interrupt a game in a different tab or app window.
self.addEventListener('message', (event) => {
  const { data, source, ports } = event;
  const port = ports[0];
  if (data?.type !== 'btm-edition' || !port || !source?.url) return;
  const sender = new URL(source.url);
  if (sender.origin !== launcher.origin || sender.pathname !== launcher.pathname) return;
  if (data.version !== self.ExpeditionPack.version) return port.postMessage('different');
  if (!data.activate) return port.postMessage('current');
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const inScope = windows.filter(client => client.url.startsWith(game.href));
    if (inScope.length !== 1 || inScope[0].id !== source.id) return port.postMessage('busy');
    await self.skipWaiting();
    port.postMessage('activating');
  })());
});

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const existed = await caches.has(cacheName);
      const cache = await caches.open(cacheName);
      // A route-only update shares every verified Story asset except the
      // HTML shell. Replace just that response after a complete integrity
      // check. Existing tabs finish normally and all language saves remain.
      if (existed && self.ExpeditionPack.storyCache) {
        const present = new Set((await cache.keys()).map(key => key.url));
        if (shared.every(([url]) => url === storyHome || present.has(url))) {
          await cache.put(storyHome, await completeAsset(storyHome, files.get(storyHome), 'reload'));
          return;
        }
      }
      // Recheck downloaded media on upgrade without fetching unused languages.
      const previousName = (await caches.keys()).find(n => n.startsWith(prefix) && n !== cacheName);
      const previous = previousName && await caches.open(previousName);
      const saved = new Set(previous ? (await previous.keys()).map(key => key.url) : []);
      const retained = [...languageFiles.values()].flat().filter(([url]) => saved.has(url));
      const remaining = [...shared, ...retained].values();
      const workers = Array.from({ length: 3 }, async () => {
        for (const [url, hash] of remaining) {
          if (previous) {
            const cached = await previous.match(url);
            if (cached?.ok) {
              const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', await cached.clone().arrayBuffer()));
              if ('sha256-' + btoa(String.fromCharCode(...digest)) === hash) {
                await cache.put(url, cached);
                continue;
              }
            }
          }
          await cache.put(url, await completeAsset(url, hash, 'reload'));
        }
      });
      const results = await Promise.allSettled(workers);
      if (results.some((result) => result.status === 'rejected')) {
        if (!existed) await caches.delete(cacheName);
        throw new Error('Incomplete expedition installation');
      }
      // Let tabs using the previous release finish with its matching code and audio.
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => name.startsWith(prefix) && name !== cacheName)
          .map((name) => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  );
});

async function mediaRange(response, range) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  // A full 200 response is valid when a server does not process a multirange.
  if (!match || (!match[1] && !match[2])) return response;
  const blob = await response.blob();
  const size = blob.size;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= size || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
  }
  return new Response(blob.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': response.headers.get('Content-Type') || 'application/octet-stream',
      'Accept-Ranges': 'bytes',
      'Content-Length': String(end - start + 1),
      'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
    },
  });
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== root.origin) return;
  const entry = new URL('index.html', root);
  // Only intercept the root and launcher. Curator owns its narrower scope.
  // A connectivity flag may be true on a disconnected network. Check the
  // small public landing page before leaving the installed exhibition.
  const gate = request.mode === 'navigate' &&
    (url.pathname === game.pathname || url.pathname === new URL(storyHome).pathname ||
     url.pathname === launcher.pathname);
  const target = gate && curatorURL(url);
  if (target) {
    event.respondWith((async () => {
      if (self.navigator.onLine !== false) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 6500);
        try {
          const page = await fetch(new URL('curator/', game), {
            cache: 'no-cache', signal: controller.signal, redirect: 'error',
          });
          if (page.ok) return Response.redirect(target.href, 302);
        } catch { /* The installed Story edition is still available. */ }
        finally { clearTimeout(timer); }
      }
      // An explicit selector prevents a false-positive network state from
      // sending a cached fallback back to Curator, even after a refresh.
      const story = new URL('./', game);
      story.search = url.search;
      story.hash = url.hash;
      story.searchParams.set('edition', 'story');
      return Response.redirect(story.href, 302);
    })());
    return;
  }
  // Keep the launcher fresh. A phone with this worker can also follow the
  // update link offline and play the installed game at its normal base URL.
  if (request.mode === 'navigate' && url.pathname === launcher.pathname) {
    event.respondWith((async () => {
      const requestTimeout = new AbortController();
      const timer = setTimeout(() => requestTimeout.abort(), 10000);
      try {
        const page = await fetch(request, { cache: 'no-store', signal: requestTimeout.signal });
        if (page.ok) return page;
      } catch { /* Slow or unavailable network. */ }
      finally { clearTimeout(timer); }
      const story = new URL('./', game);
      story.search = url.search;
      story.hash = url.hash;
      story.searchParams.set('edition', 'story');
      return Response.redirect(story.href, 302);
    })());
    return;
  }
  const workshop = new URL('workshop.html', root);
  const isEntry =
    request.mode === 'navigate' && (url.pathname === root.pathname || url.pathname === entry.pathname);
  const isRedirect =
    request.mode === 'navigate' &&
    (url.pathname === game.pathname || url.pathname === game.pathname + 'index.html');
  const assetUrl =
    request.mode === 'navigate' && url.pathname === workshop.pathname
      ? workshop.href
      : isEntry
        ? entry.href
        : isRedirect
          ? new URL('index.html', game).href
          : url.href;
  if (!files.has(assetUrl)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      const response = await cache.match(assetUrl);
      if (!response) return fetch(request);
      const range = request.headers.get('Range');
      return range ? mediaRange(response, range) : response;
    })(),
  );
});
