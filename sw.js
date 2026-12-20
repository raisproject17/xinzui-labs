const CACHE = 'xinzui-pages-v102-1';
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
    .then(() => self.clients.claim())
    .then(() => self.clients.matchAll({type:'window'}))
    .then((cs) => cs.forEach((c) => c.postMessage({type:'XZ_SW_V77'}))));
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
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(BASE + '/')) return;
  if (url.pathname.indexOf('/api/') !== -1) return;
  // Network-first semua HTML/app/aset handler: deploy baru langsung
  // tampil, cache lama hanya fallback offline (akar bug v73).
  const jaringan = fetch(req, { cache: 'no-cache' }).then((res) => {
    if (res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
    }
    return res;
  });
  e.waitUntil(jaringan.catch(() => null));
  e.respondWith(jaringan.catch(async () =>
    (await caches.match(req)) || (await caches.match(BASE + '/')) ||
    new Response('Offline', { status: 503 })));
});
