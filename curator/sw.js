// Isolation for this exhibition only. No asset caching, prefetching or cache deletion.
'use strict';
const base = new URL(self.registration.scope);
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('Range')) return;
  const url = new URL(request.url);
  if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return;
  const entry = request.mode === 'navigate' &&
    (url.pathname === base.pathname || url.pathname === base.pathname + 'index.html');
  if (!entry && request.destination !== 'worker' && request.destination !== 'sharedworker') return;
  // Leave native video seeking, streamed WebAssembly and other resources to the browser.
  event.respondWith(fetch(request).then(response => {
    if (response.status !== 200 || response.redirected) return response;
    const headers = new Headers(response.headers);
    if (entry) headers.set('Cross-Origin-Opener-Policy', 'same-origin');
    headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
    return new Response(response.body, {
      status: response.status, statusText: response.statusText, headers
    });
  }));
});
