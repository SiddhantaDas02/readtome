// keeps the app usable offline: fresh copy when online, saved copy when offline or slow
const CACHE = "readtome-app";
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || (u.origin !== location.origin && u.hostname !== "cdn.jsdelivr.net")) return;
  const get = () => fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  });
  // the outside libraries never change for a given version: use the saved copy first
  e.respondWith(u.hostname === "cdn.jsdelivr.net" ? caches.match(e.request).then(hit => hit || get())
    // on a slow connection, open the saved copy after a moment; the fresh one is still stored for next time
    : new Promise((done, fail) => {
      const saved = () => caches.match(e.request);
      const slow = setTimeout(() => saved().then(hit => hit && done(hit)), 1500);
      get().then(done, () => saved().then(hit => hit ? done(hit) : fail())).finally(() => clearTimeout(slow));
    }));
});
