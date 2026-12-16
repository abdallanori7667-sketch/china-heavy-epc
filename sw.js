/* China Heavy EPC Pro — network-only service worker.
   Exists solely so the app is installable on the shop PC.
   It caches NOTHING: every request goes straight to the network,
   so the catalog stays online-only and always up to date. */
self.addEventListener("install", function (event) {
  self.skipWaiting();
});
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("fetch", function (event) {
  event.respondWith(fetch(event.request));
});
