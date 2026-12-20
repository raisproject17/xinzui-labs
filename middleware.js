export const config = {
  matcher: ['/xinzui-labs/app/:path*', '/app/:path*'],
};
export default function middleware(req) {
  const cookie = req.headers.get('cookie') || '';
  const adaSesi = /(?:^|;\s*)(?:portal_token|portal_admin)=[^;]+/
    .test(cookie);
  if (adaSesi) return;
  const tujuan = new URL('/xinzui-labs/', req.url);
  return Response.redirect(tujuan, 302);
}
