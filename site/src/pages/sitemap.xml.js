import manufacturerChecklist from '../data/manufacturer-checklist.json' with { type: 'json' };
import {faqAlternates} from '../lib/faq-routes.mjs';
import { canonicalUrl } from '../lib/routes.mjs';
import { allLocalizedEntries, normalizeLocalizedRoute } from '../lib/localization.mjs';
import { blogArchives } from '../lib/site-config.mjs';

export const prerender = true;

const routes = [
  manufacturerChecklist.route,
  ...allLocalizedEntries().map(({ route }) => normalizeLocalizedRoute(route)),
  ...blogArchives.map(({ route }) => route),
  '/applications/supermarket-packaging/',
  ...faqAlternates.map(({route})=>route),
  ...['fr', 'es', 'ar', 'zh', 'de'].map((language) => '/' + language + '/applications/supermarket-packaging/'),
];
const escapeXml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');

export function GET() {
  const urls = [...new Set(routes)].map((route) => `<url><loc>${escapeXml(canonicalUrl(route))}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
