/**
 * Public addresses of the site and their language counterparts.
 * Contracts: specs/001-landing-page/contracts/routes.md,
 * specs/003-support-page/contracts/support-page.md (support pages).
 */
import type { Lang } from './types';

export const SITE = 'https://www.tcmlearn.com';

export type LegalKey = 'terminos' | 'privacidad' | 'creditos';

const LEGAL_PATHS: Record<Lang, Record<LegalKey, string>> = {
  es: { terminos: '/terminos', privacidad: '/privacidad', creditos: '/creditos' },
  en: { terminos: '/en/terms', privacidad: '/en/privacy', creditos: '/en/credits' },
};

export const LEGAL_KEYS: readonly LegalKey[] = ['terminos', 'privacidad', 'creditos'];

const SUPPORT_PATHS: Record<Lang, string> = { es: '/soporte', en: '/en/support' };

/** Every content page, in sitemap order (no chooser, no 404). */
export const PUBLIC_PATHS: readonly string[] = [
  `/es/`,
  `/en/`,
  ...(['es', 'en'] as const).flatMap((lang) => LEGAL_KEYS.map((key) => LEGAL_PATHS[lang][key])),
  SUPPORT_PATHS.es,
  SUPPORT_PATHS.en,
];

export function otherLang(lang: Lang): Lang {
  return lang === 'es' ? 'en' : 'es';
}

export function landingPath(lang: Lang): string {
  return `/${lang}/`;
}

export function legalPath(lang: Lang, key: LegalKey): string {
  return LEGAL_PATHS[lang][key];
}

/** Support page (help and contact) for a language. */
export function supportPath(lang: Lang): string {
  return SUPPORT_PATHS[lang];
}

/** Last path segment of an English legal page ("terms") for a legal key. */
export function legalSlug(lang: Lang, key: LegalKey): string {
  return legalPath(lang, key).split('/').pop() as string;
}

/** Language and page identity of a public path, or undefined for the root chooser. */
function identify(path: string): { lang: Lang; page: 'landing' | 'support' | LegalKey } | undefined {
  for (const lang of ['es', 'en'] as const) {
    if (path === landingPath(lang)) return { lang, page: 'landing' };
    if (path === supportPath(lang)) return { lang, page: 'support' };
    for (const key of LEGAL_KEYS) {
      if (path === legalPath(lang, key)) return { lang, page: key };
    }
  }
  return undefined;
}

/** The same page in the other language. */
export function counterpart(path: string): string {
  const id = identify(path);
  if (!id) throw new Error(`Unknown public path: ${path}`);
  const lang = otherLang(id.lang);
  if (id.page === 'landing') return landingPath(lang);
  if (id.page === 'support') return supportPath(lang);
  return legalPath(lang, id.page);
}

/** hreflang alternates (absolute URLs) for a public path. */
export function alternates(path: string): { hreflang: string; href: string }[] {
  const id = identify(path);
  if (!id) {
    return [
      { hreflang: 'es', href: SITE + landingPath('es') },
      { hreflang: 'en', href: SITE + landingPath('en') },
      { hreflang: 'x-default', href: SITE + '/' },
    ];
  }
  const list: { hreflang: string; href: string }[] = [
    { hreflang: id.lang, href: SITE + path },
    { hreflang: otherLang(id.lang), href: SITE + counterpart(path) },
  ];
  if (id.page === 'landing') list.push({ hreflang: 'x-default', href: SITE + '/' });
  return list;
}
