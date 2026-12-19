const CACHE = 'xinzui-pages-v71-1';
const BASE = '/xinzui-labs';
const SHELL = ["/xinzui-labs/", "/xinzui-labs/manifest.webmanifest", "/xinzui-labs/assets/pages-api.js", "/xinzui-labs/assets/process.js", "/xinzui-labs/assets/logo-landing.webp", "/xinzui-labs/assets/favicon.png", "/xinzui-labs/assets/icon-192.png"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => Promise.allSettled(SHELL.map((u) => c.add(u))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const tujuan = (e.notification.data && e.notification.data.url) || (BASE + '/#chat');
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then((list) => {
      for (const c of list) {
        if ('focus' in c) { c.navigate(tujuan).catch(() => {}); return c.focus(); }
      }
      return clients.openWindow(tujuan);
    }));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // API Worker cross-origin: selalu network, tidak di-cache.
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(BASE + '/')) return;
  // API proxy same-origin Vercel: selalu network, tidak di-cache.
  if (url.pathname.indexOf('/api/') !== -1) return;
  if (req.mode === 'navigate') {
    // Network cepat menang; >400ms pakai cache shell, update background.
    const jaringan = fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      }
      return res;
    });
    e.waitUntil(jaringan.catch(() => null));
    e.respondWith((async () => {
      const cache = await caches.match(req) || await caches.match(BASE + '/');
      if (!cache) return jaringan.catch(() => caches.match(BASE + '/'));
      return Promise.race([
        jaringan.catch(() => cache),
        new Promise((res) => setTimeout(() => res(cache), 400)),
      ]);
    })());
    return;
  }
  const asetShell = SHELL.includes(url.pathname) ||
    url.pathname.startsWith(BASE + '/assets/') ||
    url.pathname.startsWith(BASE + '/app/');
  if (!asetShell) return;
  const jaringan = fetch(req).then((res) => {
    if (res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
    }
    return res;
  });
  e.waitUntil(jaringan.catch(() => null));
  e.respondWith(caches.match(req).then((c) => c || jaringan));
});
