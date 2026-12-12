/* Native packages use their bundled assets. Browser installs use an HTTPS worker. */
(() => {
  "use strict";
  if (!("serviceWorker" in navigator) || !isSecureContext ||
      !["http:", "https:"].includes(location.protocol) ||
      window.Capacitor?.isNativePlatform?.()) return;
  const status = value => { document.documentElement.dataset.expeditionOffline = value; };
  async function install() {
    status("preparing");
    try {
      const registration = await navigator.serviceWorker.register("../expedition-sw.js", {
        scope: "../", updateViaCache: "none"
      });
      const observe = worker => {
        if (!worker) return;
        const changed = () => {
          if (worker.state === "activated") status("ready");
          if (worker.state === "redundant" && !registration.active) status("unavailable");
        };
        worker.addEventListener("statechange", changed);
        changed();
      };
      if (registration.active) status("ready");
      registration.addEventListener("updatefound", () => observe(registration.installing));
      observe(registration.installing || registration.waiting || registration.active);
    } catch { status("unavailable"); }
  }
  if (document.readyState === "complete") install();
  else window.addEventListener("load", install, {once: true});
})();
