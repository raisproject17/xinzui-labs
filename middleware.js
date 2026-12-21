export const config = {
  matcher: ['/xinzui-labs/app/:path*', '/app/:path*',
    '/xinzui-labs/akses-labs/:path*', '/akses-labs/:path*',
    '/api/:path*'],
};
export default function middleware(req) {
  // Domain lama dimatikan: middleware menang atas rewrite app/admin.
  if (req.headers.get('host') === 'portal.weare.web.id') {
    const tujuan = new URL(req.url);
    tujuan.protocol = 'https:';
    tujuan.host = 'www.portal.xinzuilabs.xyz';
    return Response.redirect(tujuan, 307);
  }
  // Gate cookie hanya modul app; Panel Admin memuat form login sendiri.
  if (!new URL(req.url).pathname.includes('/app/')) return;
  const cookie = req.headers.get('cookie') || '';
  const adaSesi = /(?:^|;\s*)(?:portal_token|portal_admin)=[^;]+/
    .test(cookie);
  if (adaSesi) return;
  const tujuan = new URL('/xinzui-labs/', req.url);
  return Response.redirect(tujuan, 302);
}
