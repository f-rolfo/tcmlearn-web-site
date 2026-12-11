/**
 * Shape of the landing page copy. One object per language (es.ts, en.ts) must satisfy it,
 * so a missing or extra English key fails `npm run check`.
 * See specs/001-landing-page/data-model.md.
 */

import type { LegalKey } from './routes';

export type Lang = 'es' | 'en';
export type PhoneTabKey = 'inicio' | 'manual' | 'atlas' | 'repaso';
export type AtlasView = 'liso' | 'rx' | 'org';
export type AtlasBody = 'f' | 'm';
export type IconName = 'yin' | 'script' | 'target' | 'needle' | 'brain';

type Four<T> = readonly [T, T, T, T];
type Tuple<T, N extends number, R extends readonly T[] = []> = R['length'] extends N
  ? R
  : Tuple<T, N, readonly [...R, T]>;

export interface NavItem {
  label: string;
  /** In-page anchor, e.g. "#atlas". */
  href: string;
}

/** A floating word in the hero background. Words are never rotated. */
export interface BgWord {
  zh: string;
  name: string;
  x: string;
  y: string;
  alpha: string;
  size: string;
  dur: string;
  delay: string;
}

export interface PhoneTab {
  key: PhoneTabKey;
  /** Accessible name of the tab button. */
  label: string;
  /** Text alternative of the screenshot. */
  alt: string;
}

export interface Feature {
  name: string;
  zh: string;
  icon: IconName;
  text: string;
}

export interface Area {
  name: string;
  zh: string;
  text: string;
}

export interface Audience {
  name: string;
  text: string;
}

export interface Step {
  n: string;
  name: string;
  text: string;
}

export interface Partner {
  name: string;
  logo: 'iamtc' | 'fundacion';
  logoAlt: string;
}

/**
 * Partner card in Quiénes somos: logo, name and the institution's own presentation
 * (docs/handoff/partners/quienes-somos.md, owner 2026-12-09).
 */
export interface PartnerCard extends Partner {
  subtitle: string;
  paragraphs: readonly string[];
  motto: string;
  site: { label: string; href: string };
}

/** Closing lines under the two partner cards. */
export interface PartnersClosing {
  lines: readonly [string, string];
  text: string;
  signature: string;
}

/** Not-found page copy (new, not in the design; pending owner review). */
export interface NotFoundContent {
  title: string;
  heading: string;
  text: string;
  homeLink: string;
}

export interface LandingContent {
  lang: Lang;
  meta: { title: string; description: string };
  nav: readonly [NavItem, NavItem, NavItem, NavItem, NavItem, NavItem];
  header: { brand: string; navLabel: string; cta: string };
  hero: {
    eyebrow: string;
    title: string;
    text: string;
    checks: readonly [string, string];
    hint: string;
    tabsLabel: string;
  };
  bgWords: Tuple<BgWord, 18>;
  phoneTabs: readonly [PhoneTab, PhoneTab, PhoneTab, PhoneTab];
  atlas: {
    eyebrow: string;
    title: string;
    text: string;
    viewLabel: string;
    bodyLabel: string;
    views: readonly [{ key: 'liso'; name: string }, { key: 'rx'; name: string }, { key: 'org'; name: string }];
    bodies: readonly [{ key: 'f'; name: string }, { key: 'm'; name: string }];
    screenAlt: (view: AtlasView, body: AtlasBody) => string;
  };
  aval: { label: string; partners: readonly [Partner, Partner] };
  app: { title: string; subtitle: string; features: Four<Feature> };
  contenido: { title: string; subtitle: string; areas: Four<Area> };
  paraQuien: { title: string; audiences: Four<Audience> };
  metodo: { titleLines: readonly [string, string]; steps: Four<Step> };
  instituciones: {
    titleLines: readonly [string, string];
    text: string;
    cta: string;
    benefits: Four<string>;
  };
  nosotros: {
    title: string;
    readMore: string;
    readLess: string;
    logoAlt: string;
    site: { label: string; href: string };
    tagline: string;
    paragraphs: readonly [string, string];
    allianceTitle: string;
    /** May use **bold** (src/lib/inline.ts). */
    allianceText: string;
    partners: readonly [PartnerCard, PartnerCard];
    closing: PartnersClosing;
  };
  /** Store badges: group label, badge alt texts, and the tag on a store that is not live yet. */
  stores: { label: string; googlePlay: string; appStore: string; appStoreSoon: string; soon: string };
  contacto: { title: string; text: string; email: string };
  footer: { copyright: string; privacy: string; terms: string; support: string; langSwitchLabel: string };
  notFound: NotFoundContent;
}

/** A paragraph or a bullet list; strings may use **bold** and [label](url) (src/lib/inline.ts). */
export type Block = { p: string } | { ul: readonly string[] };

export interface Faq {
  q: string;
  a: readonly Block[];
}

/** Support page copy (/soporte, /en/support), verbatim from docs/handoff/support/support-page-spec.md §4. */
export interface SupportContent {
  lang: Lang;
  meta: { title: string; description: string };
  title: string;
  intro: string;
  contact: {
    heading: string;
    emailLabel: string;
    email: string;
    text: string;
    items: readonly [string, string, string];
  };
  faq: { heading: string; items: readonly [Faq, Faq, Faq, Faq, Faq, Faq] };
  company: string;
  legal: readonly [{ label: string; key: LegalKey }, { label: string; key: LegalKey }];
}
