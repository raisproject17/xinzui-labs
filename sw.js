const CACHE = 'xinzui-pages-v65-1';
const BASE = '/xinzui-labs';
const SHELL = ["/xinzui-labs/", "/xinzui-labs/akses-labs/", "/xinzui-labs/manifest.webmanifest", "/xinzui-labs/assets/pages-api.js", "/xinzui-labs/assets/process.js", "/xinzui-labs/app/inventory/", "/xinzui-labs/app/planogram/", "/xinzui-labs/app/jadwal-so/", "/xinzui-labs/app/daily-performance/", "/xinzui-labs/app/stock-opname/", "/xinzui-labs/app/stock-opname-v2/", "/xinzui-labs/app/report-23-24/", "/xinzui-labs/app/mutasi-per-plu/", "/xinzui-labs/app/clerk/", "/xinzui-labs/app/music-mp3/", "/xinzui-labs/app/lpb-pda/", "/xinzui-labs/app/report-39/", "/xinzui-labs/app/penjualan-kasir-sementara/", "/xinzui-labs/app/forum/", "/xinzui-labs/assets/akses-cctv.svg", "/xinzui-labs/assets/avatar-circle.png", "/xinzui-labs/assets/check-oh.webp", "/xinzui-labs/assets/clerk.webp", "/xinzui-labs/assets/daily-performance.svg", "/xinzui-labs/assets/favicon.png", "/xinzui-labs/assets/forum.svg", "/xinzui-labs/assets/icon-192.png", "/xinzui-labs/assets/icon-512.png", "/xinzui-labs/assets/icon-maskable-512.png", "/xinzui-labs/assets/inventory.svg", "/xinzui-labs/assets/jadwal-so.svg", "/xinzui-labs/assets/logo-landing.webp", "/xinzui-labs/assets/logo-portal.webp", "/xinzui-labs/assets/logo.webp", "/xinzui-labs/assets/lpb-pda.svg", "/xinzui-labs/assets/music-mp3.svg", "/xinzui-labs/assets/mutasi-per-plu.svg", "/xinzui-labs/assets/penjualan-kasir-sementara.svg", "/xinzui-labs/assets/planogram.svg", "/xinzui-labs/assets/report-23-24.svg", "/xinzui-labs/assets/report-39.svg", "/xinzui-labs/assets/stock-opname.svg"];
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
    e.respondWith(fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(req).then((r) => r || caches.match(BASE + '/'))));
    return;
  }
  if (!SHELL.includes(url.pathname)) return;
  e.respondWith(fetch(req).then((res) => {
    if (res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
    }
    return res;
  }).catch(() => caches.match(req)));
});
