(function () {
  var BASE = '/xinzui-labs';
  var VERCEL = location.hostname.endsWith('.vercel.app') ||
    location.hostname === 'www.portal.xinzuilabs.xyz' ||
    location.hostname === 'portal.xinzuilabs.xyz' ||
    location.hostname === 'portal.weare.web.id';
  var API = VERCEL ? '/api' : 'https://api.xinzuilabs.xyz';
  window.__XZ_VERSI_FITUR = 195;
  window.__XZ_BASE = BASE;
  window.__XZ_API = API;
  window.__XZ_API_URL = function (v) { return urlApi(v) || v; };
  function pathApi(p) {
    return p.indexOf('/api/') === 0 || /^\/app\/[a-z0-9-]+\/api\//.test(p) ||
      p.indexOf('/oh/api/') === 0;
  }
  function urlApi(v) {
    try {
      var u = new URL(v, location.href);
      var p = u.pathname;
      if (p.indexOf(BASE + '/') === 0) p = p.slice(BASE.length);
      if (p.indexOf('/api/proxy/') === 0) return null;
      if ((u.origin === location.origin ||
           u.origin === 'https://www.portal.xinzuilabs.xyz' ||
           u.origin === 'https://portal.xinzuilabs.xyz' ||
           u.origin === 'https://api.xinzuilabs.xyz' ||
           u.origin === 'https://portal.weare.web.id' ||
           u.origin === 'https://api.weare.web.id') && pathApi(p)) {
        if (VERCEL && p.slice(-1) !== '/') p += '/';
        if (VERCEL) return '/api/proxy/?__path=' +
          encodeURIComponent(p.slice(1)) +
          (u.search ? '&' + u.search.slice(1) : '') + u.hash;
        return API + p + u.search + u.hash;
      }
    } catch (e) {}
    return null;
  }
  function headerClient(headers) {
    headers.set('X-Portal-Client', VERCEL ? 'vercel' : 'github-pages');
    if (VERCEL) headers.set('X-Portal-Proxy', '1');
    return headers;
  }
  var fetchAsli = window.fetch.bind(window);
  window.fetch = function (input, init) {
    init = init || {};
    var tujuan = null;
    if (typeof input === 'string' || input instanceof URL) {
      tujuan = urlApi(String(input));
      if (tujuan) input = tujuan;
    } else if (input && input.url) {
      tujuan = urlApi(input.url);
      if (tujuan) {
        var headers0 = new Headers(input.headers);
        headerClient(headers0);
        input = new Request(tujuan, {
          method: input.method, headers: headers0,
          body: ['GET', 'HEAD'].includes(input.method) ? undefined : input.body,
          credentials: 'include', mode: 'cors', cache: input.cache,
          redirect: input.redirect, referrer: input.referrer,
          signal: input.signal, duplex: input.duplex
        });
        return fetchAsli(input, init);
      }
    }
    if (tujuan) {
      var headers = new Headers(init.headers || {});
      headerClient(headers);
      init = Object.assign({}, init, {
        headers: headers, credentials: 'include', mode: 'cors'
      });
    }
    return fetchAsli(input, init);
  };
  // Navigasi window.open ke path API (BUKA CCTV/PORTAL SAT tunnel)
  // wajib ikut proxy same-origin; tanpa ini www membalas 302
  // Beranda karena path /app/.../api/... bukan route Vercel.
  var openAsli = window.open.bind(window);
  window.open = function (v, target, fitur) {
    var tujuan = (typeof v === 'string' && v) ? (urlApi(v) || v) : v;
    return openAsli(tujuan, target, fitur);
  };
  function betulkanNilai(v) {
    if (!v || typeof v !== 'string') return v;
    var api = urlApi(v);
    if (api) return api;
    if (v.indexOf('/assets/') === 0 || v === '/manifest.webmanifest' ||
        v === '/sw.js' || v.indexOf('/akses-labs') === 0 ||
        (/^\/app\/[a-z0-9-]+\//.test(v) && !pathApi(v))) return BASE + v;
    if (v === '/') return BASE + '/';
    if (v.indexOf('/#') === 0 || v.indexOf('/?') === 0) return BASE + v;
    return v;
  }
  function betulkanSatu(el) {
    if (!el || el.nodeType !== 1 || !el.hasAttribute) return;
    ['src', 'href', 'poster', 'action'].forEach(function (attr) {
      if (!el.hasAttribute(attr)) return;
      var lama = el.getAttribute(attr);
      var baru = betulkanNilai(lama);
      if (baru !== lama) el.setAttribute(attr, baru);
    });
  }
  function betulkan(el) {
    betulkanSatu(el);
    if (el && el.querySelectorAll) {
      el.querySelectorAll('[src],[href],[poster],[action]')
        .forEach(betulkanSatu);
    }
  }
  function mulai() {
    betulkan(document.documentElement);
    new MutationObserver(function (daftar) {
      daftar.forEach(function (m) {
        if (m.type === 'attributes') betulkanSatu(m.target);
        m.addedNodes.forEach(betulkan);
      });
    }).observe(document.documentElement, {
      subtree: true, childList: true, attributes: true,
      attributeFilter: ['src', 'href', 'poster', 'action']
    });
  }
  if (document.documentElement) mulai();
  else document.addEventListener('DOMContentLoaded', mulai);
})();