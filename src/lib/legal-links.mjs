/**
 * Sätteri (Astro's Markdown processor) plugin for the legal texts.
 *
 * The legal Markdown files link to each other with bare relative names ("creditos",
 * "terminos", "privacidad"), as in the app. Rewrite those links to this site's
 * same-language addresses (specs/001-landing-page/contracts/routes.md), so the files
 * stay byte-identical to the app's. Other Markdown files are left alone.
 */
const PATHS = {
  es: { creditos: '/creditos', terminos: '/terminos', privacidad: '/privacidad' },
  en: { creditos: '/en/credits', terminos: '/en/terms', privacidad: '/en/privacy' },
};

/** @type {import('satteri').MdastPluginEntry} */
export default function legalLinks(ctx) {
  const match = ctx.fileURL?.pathname.match(/\/content\/legal\/(es|en)\//);
  if (!match) return null;
  const map = PATHS[/** @type {'es' | 'en'} */ (match[1])];
  return {
    name: 'legal-links',
    link(node, visit) {
      if (Object.hasOwn(map, node.url)) visit.setProperty(node, 'url', map[/** @type {keyof typeof map} */ (node.url)]);
    },
  };
}
