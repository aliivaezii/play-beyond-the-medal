// Load this classic script beside index.html and sw.js in the Curator directory.
(async () => {
  'use strict';
  if (!isSecureContext || window !== window.top || window.crossOriginIsolated !== false ||
      !/^https?:$/.test(location.protocol) || !('serviceWorker' in navigator) ||
      typeof globalThis.WebAssembly?.Suspending !== 'function' ||
      /iPhone|iPad|Android/i.test(navigator.userAgent)) return;
  const scope = new URL('./', document.currentScript.src);
  if (scope.href !== new URL('./', location.href).href) return;
  const worker = new URL('sw.js', scope);
  const key = 'btm:coi-reload:' + scope.pathname;
  // A slow connection must not restart a visit that has already begun.
  const inputs = ['pointerdown', 'keydown', 'click'];
  let playing = false;
  const markStarted = () => { playing = true; };
  try {
    if (sessionStorage.getItem(key)) return;
    for (const type of inputs) addEventListener(type, markStarted, true);
    const sw = navigator.serviceWorker;
    const prior = await sw.getRegistration(scope.href);
    // Keep an existing offline edition if this script was put in its directory by mistake.
    if (prior?.scope === scope.href && [prior.active, prior.waiting, prior.installing]
      .some(w => w && w.scriptURL !== worker.href)) return;
    const reg = await sw.register(worker.href, { scope: scope.href, updateViaCache: 'none' });
    const target = reg.installing || reg.waiting || reg.active;
    if (!target) return;
    // The parent site's offline worker may already be ready. Wait for this worker alone.
    if (target.state !== 'activated') {
      await new Promise(resolve => {
        function changed() {
          if (!['activated', 'redundant'].includes(target.state)) return;
          target.removeEventListener('statechange', changed);
          resolve();
        }
        target.addEventListener('statechange', changed);
        changed();
      });
    }
    if (target.state !== 'activated' || sessionStorage.getItem(key) || playing) return;
    sessionStorage.setItem(key, '1');
    location.reload(); // Preserve the entry point, query string and chapter fragment.
  } catch {
    // When storage or worker registration is blocked, the map offers its labelled preview.
  } finally {
    for (const type of inputs) removeEventListener(type, markStarted, true);
  }
})();
