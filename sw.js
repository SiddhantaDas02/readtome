// keeps the app usable offline: fresh copy when online, saved copy otherwise
const CACHE = "readtome-app";
const CDN = "https://cdn.jsdelivr.net/npm/";
const FILES = ["./", "index.html", "manifest.json", "icon.png", CDN+"jszip@3.10.1/dist/jszip.min.js", CDN+"mammoth@1.8.0/mammoth.browser.min.js",
  CDN+"pdfjs-dist@4.10.38/legacy/build/pdf.min.mjs", CDN+"pdfjs-dist@4.10.38/legacy/build/pdf.worker.min.mjs"];
// save everything on the first visit, so books open without internet afterwards
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(f => c.add(f))))); });
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || (u.origin !== location.origin && u.hostname !== "cdn.jsdelivr.net")) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
