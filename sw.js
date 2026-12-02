const C = "axioma-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || !/^https?:/.test(r.url)) return;
  const h = new URL(r.url).host;
  if (/firestore\.googleapis|identitytoolkit|securetoken/.test(h)) return; // данные Firebase не кэшируем
  e.respondWith(
    fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(C).then(k => k.put(r, c)); } return x; })
      .catch(() => caches.match(r).then(m => m || caches.match("axioma.html")))
  );
});
