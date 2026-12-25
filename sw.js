// keeps the app usable offline: fresh copy when online, saved copy otherwise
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
    : get().catch(() => caches.match(e.request)));
});
