// XINZUI.LABS Vercel: proxy API same-origin ke Worker portal.
export const config = { api: { bodyParser: false } };
export default async function handler(req, res) {
  const url = new URL(req.url, 'https://xinzui-labs.vercel.app');
  const path = url.searchParams.get('__path') || '';
  url.searchParams.delete('__path');
  const qs = url.searchParams.toString();
  const target = 'https://portal.weare.web.id/' + path +
    (qs ? '?' + qs : '');
  const headers = {};
  for (const [k, v] of Object.entries(req.headers)) {
    if (['host', 'connection', 'content-length'].includes(k)) continue;
    headers[k] = v;
  }
  let body;
  if (!['GET', 'HEAD'].includes(req.method)) {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    body = Buffer.concat(chunks);
  }
  const r = await fetch(target, { method: req.method, headers, body,
    redirect: 'manual' });
  res.statusCode = r.status;
  r.headers.forEach((v, k) => {
    if (['content-encoding', 'content-length', 'transfer-encoding',
         'connection', 'set-cookie'].includes(k)) return;
    res.setHeader(k, v);
  });
  const cookies = typeof r.headers.getSetCookie === 'function'
    ? r.headers.getSetCookie() : [];
  if (cookies.length) res.setHeader('set-cookie', cookies);
  if (!r.body) return res.end();
  const reader = r.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    res.write(Buffer.from(value));
  }
  res.end();
}
