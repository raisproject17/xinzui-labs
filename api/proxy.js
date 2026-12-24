// XINZUI.LABS Vercel: proxy API same-origin ke Worker portal.
// Allowlist path API saja; origin target dari env PORTAL_API_ORIGIN
// (non-secret) dengan allowlist persis satu origin Worker.
export const config = { api: { bodyParser: false } };
const ORIGIN_BOLEH = ['https://api.xinzuilabs.xyz',
  'https://api.weare.web.id', 'https://portal.weare.web.id'];
const PATH_API = /^(api\/[a-z0-9/_-]+|app\/[a-z0-9-]+\/api\/[a-z0-9/_-]+|app\/(ikt-online|cctv)\/api\/(sat|cctv|lokal)(\/[a-z0-9/_.\-:%~!$&'()*+,;=:@]*)?|app\/check-oh\/oh\/api\/[a-z0-9/_-]+|oh\/api\/[a-z0-9/_-]+)\/?$/i;
export default async function handler(req, res) {
  const tolak = (status, pesan) => {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify({ ok: false, pesan }));
  };
  if (!['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method))
    return tolak(405, 'Method ditolak');
  const url = new URL(req.url, 'https://xinzui-labs.vercel.app');
  const path = String(url.searchParams.get('__path') || '');
  url.searchParams.delete('__path');
  if (!PATH_API.test(path) || path.includes('..') ||
      /[\\?#\s]/.test(path)) return tolak(404, 'Tidak ditemukan');
  // <img>/<audio>/download native tidak bisa kirim header
  // X-Portal-Client: GET file/export/stream boleh tanpa header,
  // auth cookie sesi/admin tetap wajib dicek Worker upstream
  // (tanpa sesi 401). Path lain tetap wajib header shim fetch.
  const pathBersih = path.replace(/\/+$/, '');
  const nativeGet = ['api/portal/admin/file', 'api/portal/file',
    'app/stock-opname-v2/api/export', 'app/music-mp3/api/stream',
    'app/inventory/api/gambar']
    .includes(pathBersih) ||
    // Navigasi tab baru tunnel relay (BUKA CCTV/PORTAL SAT/URL
    // LOKAL): browser tidak kirim header shim; auth cookie sesi
    // admin tetap dicek Worker (tanpa sesi/admin 403).
    /^app\/(ikt-online|cctv)\/api\/(sat|cctv|lokal)(\/|$)/.test(pathBersih);
  const tunnelRelay =
    /^app\/(ikt-online|cctv)\/api\/(sat|cctv|lokal)(\/|$)/.test(pathBersih);
  if (req.headers['x-portal-client'] !== 'vercel' &&
      !(nativeGet && ['GET', 'HEAD'].includes(req.method)) &&
      !(tunnelRelay && ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)))
    return tolak(403, 'Client ditolak');
  const originEnv = String(process.env.PORTAL_API_ORIGIN || ORIGIN_BOLEH[0])
    .replace(/\/+$/, '');
  const origin = ORIGIN_BOLEH.includes(originEnv) ? originEnv
    : ORIGIN_BOLEH[0];
  const qs = url.searchParams.toString();
  const target = origin + '/' + path + (qs ? '?' + qs : '');
  const headers = {};
  for (const [k, v] of Object.entries(req.headers)) {
    const lk = k.toLowerCase();
    if (['host', 'connection', 'content-length', 'origin', 'referer',
         'x-portal-client', 'x-portal-proxy'].includes(lk) ||
        lk.startsWith('x-portal-') || lk.startsWith('cf-') ||
        lk.startsWith('x-forwarded-') || lk.startsWith('x-vercel-')) continue;
    headers[k] = v;
  }
  headers['origin'] = 'https://www.portal.xinzuilabs.xyz';
  headers['x-portal-client'] = 'vercel';
  headers['x-portal-proxy'] = '1';
  let body;
  if (!['GET', 'HEAD'].includes(req.method)) {
    const chunks = []; let total = 0;
    for await (const c of req) {
      total += c.length;
      if (total > 2 * 1024 * 1024) return tolak(413, 'Data terlalu besar');
      chunks.push(c);
    }
    body = Buffer.concat(chunks);
  }
  let r;
  const bolehRetry = ['api/portal/check', 'api/portal/login']
    .includes(pathBersih);
  for (let coba = 0; ; coba++) {
    try {
      r = await fetch(target, { method: req.method, headers, body,
        redirect: 'manual', signal: AbortSignal.timeout(30000) });
    } catch {
      if (bolehRetry && coba === 0) continue;
      return tolak(502, 'Server lambat, coba lagi');
    }
    if (r.status >= 500 && bolehRetry && coba === 0) {
      try { await r.body.cancel(); } catch {}
      continue;
    }
    break;
  }
  res.statusCode = r.status;
  r.headers.forEach((v, k) => {
    if (['content-encoding', 'content-length', 'transfer-encoding',
         'connection', 'set-cookie'].includes(k)) return;
    res.setHeader(k, v);
  });
  if (!(nativeGet && r.headers.get('cache-control')))
    res.setHeader('Cache-Control',
      req.method === 'GET' && pathBersih === 'api/portal/catalog'
        ? 'private, max-age=30, stale-while-revalidate=120' : 'no-store');
  const cookies = typeof r.headers.getSetCookie === 'function'
    ? r.headers.getSetCookie() : [];
  if (cookies.length) res.setHeader('set-cookie', cookies);
  if (!r.body) return res.end();
  try {
    const reader = r.body.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      res.write(Buffer.from(value));
    }
  } catch {
    if (!res.headersSent) return tolak(502, 'Server lambat, coba lagi');
  }
  res.end();
}
