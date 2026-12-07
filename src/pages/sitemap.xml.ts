/**
 * /sitemap.xml: every content page with its language alternates. Hand-written because
 * @astrojs/sitemap can only pair pages by locale prefix and cannot pair /terminos with
 * /en/terms (specs/002-netlify-hosting/research.md R3).
 */
import type { APIRoute } from 'astro';
import { SITE, PUBLIC_PATHS, alternates } from '../i18n/routes';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export const GET: APIRoute = () => {
  const urls = PUBLIC_PATHS.map((path) => {
    const links = alternates(path)
      .map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${escape(alt.href)}"/>`)
      .join('\n');
    return `  <url>\n    <loc>${escape(SITE + path)}</loc>\n${links}\n  </url>`;
  }).join('\n');
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urls +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
