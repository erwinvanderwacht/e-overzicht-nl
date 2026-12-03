import { SITE, INL, OPZ } from '../lib/site';
export function GET() {
  const now = new Date().toISOString();
  const pages = ['/', '/inloggen/', '/opzeggen/', ...INL.map((p) => `/inloggen/${p.slug}/`), ...OPZ.map((p) => `/opzeggen/${p.slug}/`), '/over-ons/', '/privacy/', '/disclaimer/'];
  const body = pages.map((p) => `<url><loc>${SITE}${p}</loc><lastmod>${now}</lastmod></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
