# Data Model: TCM Learn Landing Page

**Feature**: [spec.md](spec.md) · **Date**: 2026-12-07

The site stores no user data. The "data" is build-time content: one typed dictionary per language
for the landing page, Markdown legal documents, and image assets. The only browser-side state is
the visitor's language choice and the two phones' UI state.

## LandingContent (one per language: `src/i18n/es.ts`, `src/i18n/en.ts`)

| Field | Type | Notes / validation |
| --- | --- | --- |
| `lang` | `'es' \| 'en'` | Sets `<html lang>` |
| `meta` | `{ title, description }` | Page title and description |
| `nav` | `NavItem[]` (6) | Atlas 3D, La app, Contenido, Método, Instituciones, Nosotros; `href` is a section id |
| `header` | `{ brand, cta }` | "TCM Learn", "Hablemos" → `#contacto` |
| `hero` | `{ eyebrow, title, text, checks[2], primaryCta, secondaryCta, hint, phoneAlt }` | |
| `bgWords` | `BgWord[]` (18) | Same in both languages except `name` |
| `phoneTabs` | `PhoneTab[]` (5) | `key`: inicio, manual, atlas, practica, repaso; `label` is the button's accessible name; `alt` for the screenshot |
| `atlas` | `{ eyebrow, title, text, viewLabel, bodyLabel, views[3], bodies[2], screenAlt(view, body) }` | Views: liso, rx, org; bodies: f, m |
| `aval` | `{ label, partners: Partner[2] }` | "AVALADO POR" |
| `app` | `{ title, subtitle, features: Feature[4] }` | Manual, Atlas 3D, Práctica, Repaso |
| `contenido` | `{ title, subtitle, areas: Area[4] }` | Acupuntura 針灸, Auriculoterapia 耳針, Moxibustión 艾灸, Fitoterapia 中藥 |
| `paraQuien` | `{ title, audiences: Audience[4] }` | |
| `metodo` | `{ title, steps: Step[4] }` | n = 01–04 |
| `instituciones` | `{ title, text, cta, benefits: string[4] }` | |
| `nosotros` | `{ title, readMore, readLess, logoAlt, site, tagline, paragraphs[2], allianceTitle, allianceText, partners: PartnerCard[2], closing }` | Three equal cards: both institutions and MaindsCode (owner, 2026-12-10). Tagline "Software · Inteligencia artificial · Cloud" |
| `contacto` | `{ title, appStore, googlePlay, email }` | Store hrefs `#descargar` until real URLs exist |
| `footer` | `{ copyright, privacy, terms, support, langSwitch }` | Legal hrefs depend on language (see [contracts/routes.md](contracts/routes.md)) |

Nested types: `NavItem { label, href }`, `BgWord { zh, name, x, y, alpha, size, dur, delay }`
(no rotation field: words are never rotated), `Feature { name, zh, icon, text }`,
`Area { name, zh, text }`, `Audience { name, text }`, `Step { n, name, text }`,
`Partner { name, logo, logoAlt }`, `PartnerCard extends Partner { placeholder }`.

**Validation rules**

- Both dictionaries are typed `LandingContent`; `astro check` fails on a missing or extra key.
- Array lengths are fixed by tuple types where the design fixes them (6 nav items, 18 words,
  5 tabs, 4 cards per section).
- Spanish values equal the design file text exactly (FR-002). Chinese characters are identical in
  both languages.
- Section ids are not translated: `inicio`, `atlas`, `app`, `contenido`, `para-quien`, `metodo`,
  `instituciones`, `nosotros`, `contacto`, `descargar`.

## LegalDocument (content collection `legal`)

| Field | Source | Notes |
| --- | --- | --- |
| `key` | file name | `terminos`, `privacidad`, `creditos` |
| `lang` | folder | `es` or `en` |
| `path` | derived | see [contracts/routes.md](contracts/routes.md) |
| `title` | first `# ` heading | Used for `<title>` |
| `version`, `updated` | `**Versión:** … · **Última actualización:** …` line | Present in Terms and Privacy; Credits has none |
| `body` | Markdown | Byte-identical to the app repo file |

**Validation rules** (enforced by `npm run legal:sync`)

- No `[[POR COMPLETAR:` markers.
- Spanish and English Terms carry the same version; same for Privacy.
- All three documents exist in both languages.

## Asset

`src/assets/*.webp|svg` from the handoff: 5 hero screens, 6 atlas screens, the VC17 sheet,
2 partner logos, the MaindsCode logo. Each is imported with intrinsic width/height and given a
per-language `alt` from the dictionary.

## Browser state

| State | Where | Values | Transitions |
| --- | --- | --- | --- |
| Preferred language | `localStorage['tcmlearn-lang']` | `es`, `en` | Set when the footer switch is clicked; read only at `/` |
| Hero phone tab | `data-tab` on the hero phone | inicio (default), manual, atlas, practica, repaso | Tab button click |
| Atlas view | `data-mode` on the atlas phone | liso (default), rx, org | Tour tick or "Vista" click |
| Atlas body | `data-sex` on the atlas phone | m (default), f | "Cuerpo" click, or the tour on each return to liso |
| Atlas tour | script variable | running (default), stopped | Stops for good on the first "Vista" click; never starts under reduced motion |

Full behavior in [contracts/interactions.md](contracts/interactions.md).
