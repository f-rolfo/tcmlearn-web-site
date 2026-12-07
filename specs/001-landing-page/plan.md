# Implementation Plan: TCM Learn Landing Page

**Branch**: `001-landing-page` | **Date**: 2026-12-07 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-landing-page/spec.md`

## Summary

Port the approved single-page design from the handoff package to a fully static Astro site,
in Spanish (verbatim) and English (translated), with a browser-side language chooser at `/`, and
publish the app's Privacy, Terms and Credits documents in both languages at the addresses the app
repo already reserves for the stores (`/privacidad`, `/terminos`, `/creditos`; English under
`/en/`). Copy lives in two typed dictionaries rendered by one component tree. Images and fonts
are self-hosted. The two phone mock-ups are progressive enhancements driven by two small vanilla
TypeScript modules plus the design's CSS keyframes. Hosting, CI and launch are the next feature.

## Technical Context

**Language/Version**: TypeScript (strict) and CSS; Node ≥ 22.23.4

**Primary Dependencies**: Astro 7.x, `@astrojs/markdown-satteri` (legal link plugin),
`@astrojs/check` + `typescript` (dev), `@fontsource-variable/space-grotesk`,
`@fontsource-variable/inter`, `@fontsource/noto-serif-tc` (source for the subset), `subset-font` +
`harfbuzzjs` (dev, Chinese font subsetting; research R6 revision)

**Storage**: N/A. Build-time content in `src/i18n/*.ts` and `src/content/legal/**.md`; browser
`localStorage` for the language choice only

**Testing**: `npm run check` (astro check) + `npm run build` as the required gate (constitution);
browser validation by the [quickstart.md](quickstart.md) runbook. Automated Playwright + axe suite
proposed, pending owner approval (research R10)

**Target Platform**: Static files served by Netlify; current Chrome, Safari, Firefox, Edge on
desktop and mobile, 320–1920 px wide

**Project Type**: Static website (single Astro project)

**Performance Goals**: Hero headline visible < 2 s on a typical mobile connection; no noticeable
layout shift (all images sized); Lighthouse accessibility ≥ 95

**Constraints**: No cookies, no third-party runtime requests, no framework runtime, no backend;
reduced motion disables all animation; works without JavaScript

**Scale/Scope**: 9 built pages (chooser, 2 landing, 6 legal); 12 landing sections; 15 images;
2 interactive widgets; ~40 distinct Chinese characters

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Check | Status |
| --- | --- | --- |
| I. Design Fidelity | Spanish copy verbatim from the design; design CSS ported nearly verbatim; side-by-side review in quickstart #4; known gaps shipped as designed | Pass |
| II. Static and Private | Static output; self-hosted fonts and images; `localStorage` only (no cookies); no analytics in this feature; no framework runtime | Pass |
| III. Accessible and Motion-Respectful | Real `<button>`s with labels, `aria-pressed`, focus rings; Spanish/English alt texts; reduced-motion rule kept and tour disabled; SSR initial states for no-JS | Pass |
| IV. Bilingual Site, English Repository | `/es/` + `/en/`, `hreflang`, client-side chooser at `/`; legal Markdown byte-identical to the app; repo text in English | Pass |
| V. Configuration in the Repo, Preview Before Launch | Only Astro config in this feature; `netlify.toml`, noindex mode and launch flow are the next feature, before any production deploy | Pass (deferred items tracked) |
| Quality gates | `check` + `build` scripts added; no placeholder test steps; extra test tooling only on approval | Pass |

**Post-design re-check (after Phase 1)**: still Pass. Two notes, no violations:

- The Credits pages (`/creditos`, `/en/credits`) extend FR-022 because both Privacy and Terms link
  to Credits; without them the legal pages would have broken links. Spec updated accordingly.
- No production deploy may happen before the hosting feature adds the noindex preview mode
  (Constitution V). Deploy Previews (Constitution workflow gate) start once the hosting feature
  connects Netlify; the Site PR stays a draft until the hosting work is stacked on it and has a
  working preview (tasks.md, Implementation Strategy).

## Project Structure

### Documentation (this feature)

```text
specs/001-landing-page/
├── plan.md              # This file
├── research.md          # Phase 0: decisions R1–R11
├── data-model.md        # Phase 1: content dictionaries, legal documents, browser state
├── quickstart.md        # Phase 1: build + 15 validation scenarios
├── contracts/
│   ├── routes.md        # Public addresses, hreflang, link targets
│   └── interactions.md  # Phones, demo, reveal, language switch behavior
├── checklists/
│   └── requirements.md  # Spec quality checklist
└── tasks.md             # Phase 2 (/speckit-tasks)
```

### Source Code (repository root)

```text
astro.config.mjs            # site: https://www.tcmlearn.com, static output, Sätteri legal-link plugin
package.json                # scripts: dev, build, preview, check, fonts, legal:sync; engines.node >=22.23.4
tsconfig.json               # astro/tsconfigs/strict
scripts/
├── sync-legal.mjs          # copies content/legal from the app repo, validates markers and versions
└── subset-noto.mjs         # subsets Noto Serif TC to the Chinese characters used (runs before dev/build)
src/
├── assets/                 # handoff images (WebP, SVG); fonts/ holds the generated Noto subsets
├── lib/legal-links.mjs     # Sätteri plugin: legal documents' relative links → same-language paths
├── content.config.ts       # `legal` collection (glob loader over src/content/legal)
├── content/legal/
│   ├── es/{terminos,privacidad,creditos}.md
│   └── en/{terminos,privacidad,creditos}.md
├── i18n/
│   ├── types.ts            # LandingContent type
│   ├── es.ts               # verbatim design copy
│   ├── en.ts               # English translation
│   ├── routes.ts           # path helpers (landing, legal counterpart, hreflang pairs)
│   ├── icons.ts            # icon paths from the design
│   └── images.ts           # imported image assets
├── layouts/
│   ├── Base.astro          # <html lang>, meta, fonts, canonical, hreflang, global.css
│   └── Legal.astro         # header + footer + prose styles for documents
├── components/
│   ├── Header.astro
│   ├── Footer.astro        # includes the language switch
│   ├── LandingPage.astro   # composes the sections from a LandingContent
│   ├── HeroPhone.astro     # + <script> hero-phone
│   ├── AtlasPhone.astro    # atlas screens + point-tap demo markup
│   ├── AtlasControls.astro # "Vista" / "Cuerpo" option groups + <script> atlas-phone
│   └── sections/
│       ├── Hero.astro  Atlas.astro  Aval.astro  AppFeatures.astro  Contenido.astro
│       ├── ParaQuien.astro  Metodo.astro  Instituciones.astro  Nosotros.astro
│       └── Contacto.astro
├── scripts/
│   ├── hero-phone.ts
│   ├── atlas-phone.ts
│   └── lang-switch.ts
├── styles/
│   ├── global.css          # ported from the design <helmet>
│   ├── noto-serif-tc.css   # generated by scripts/subset-noto.mjs
│   └── legal.css
└── pages/
    ├── index.astro         # language chooser
    ├── es/index.astro
    ├── en/index.astro
    ├── [legal].astro       # /privacidad, /terminos, /creditos
    └── en/[legal].astro    # /en/privacy, /en/terms, /en/credits
```

**Structure Decision**: a single Astro project at the repo root. Section components hold markup
and scoped styles only; all copy comes from `src/i18n`, all legal text from `src/content/legal`.
Hosting files (`netlify.toml`, `.github/workflows/`, `public/robots.txt`, `src/pages/404.astro`,
`docs/launch.md`) are intentionally absent; the hosting feature adds them.

## Implementation notes for /speckit-tasks

- Suggested order: scaffold + fonts + global CSS → `LandingContent` type and Spanish dictionary →
  static sections (US1, MVP) → phones and demo (US2) → aval/nosotros polish (US3) →
  accessibility pass (US4) → English dictionary, chooser, language switch, legal sync and pages
  (US5).
- Open owner inputs, none blocking the build: English copy review before launch; VC17 point
  position confirmation; approval of the proposed Playwright + axe suite (R10); real store URLs
  and partner texts (shipped as placeholders).
- Node must be upgraded locally before `npm install` (R1).

## Complexity Tracking

No constitution violations to justify.
