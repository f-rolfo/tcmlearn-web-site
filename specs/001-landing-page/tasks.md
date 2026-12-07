---

description: "Task list for the TCM Learn landing page"
---

# Tasks: TCM Learn Landing Page

**Input**: Design documents from `/specs/001-landing-page/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts/routes.md](contracts/routes.md),
[contracts/interactions.md](contracts/interactions.md), [quickstart.md](quickstart.md)

**Tests**: No automated test tasks. The spec does not request them, and the constitution only
allows extra test tooling after the owner approves it (research R10). Each phase ends with a
`npm run check` + `npm run build` gate and the matching [quickstart.md](quickstart.md) scenarios.

**Organization**: Tasks are grouped by user story so each story can be built and checked on its own.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on unfinished tasks)
- **[Story]**: User story from spec.md (US1–US5)

## Sources every task may need

- **Design (source of truth)**: `docs/handoff/design/Main.dc.local.html` (copied in T002). Global
  CSS is in its `<helmet><style>`; markup and inline styles in the body; data arrays (`bgWords`,
  `features`, `areas`, `audiences`, `steps`, `inst`, image maps) in `renderVals()` at the bottom.
  Format explained in `docs/handoff/HANDOFF.md` §4; section table in §3; interactions in §5.
- **Copy rule**: Spanish text is copied verbatim from the design, including voseo ("Tocá",
  "Empezá", "podés"). Never edit copy or design values without the owner's approval.
- **Repo language**: code, comments, commits and docs in English.
- **Dark-section rule**: text inside white cards on dark or burgundy sections sets
  `color: #1C1917` itself (sections set `color: #fff`).
- **Images**: import each file from `src/assets/` and render a plain
  `<img src={img.src} width={img.width} height={img.height} alt=… loading=… decoding="async">`.
  Do not use Astro's `<Image>`: it would re-compress the already-optimized WebP files (research R7).
- **Scroll reveal**: keep every `class="rv"` exactly where the design has it (FR-016).

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project scaffold, dependencies, reference material, assets

- [X] T001 Confirm `node -v` is ≥ 22.23.4 (Astro 7 minimum; this machine had 22.22.0). If it is lower, stop and ask the owner to upgrade Node (e.g. `brew upgrade node@22`); do not continue with an older Node.
- [X] T002 Copy the handoff reference into the repo: from `/Users/facundo/Downloads/tcmlearn-website-handoff.zip` extract (into a fresh temp folder) and copy `HANDOFF.md`, `hosting-spec-netlify.md`, `design/Main.dc.local.html`, `assets/ASSET-MAP.txt` and `tools/capture-app-screens.py` to `docs/handoff/` (keeping the `design/`, `tools/` subfolders); add `docs/handoff/README.md` (English, 3–5 lines) saying these are the approved design and handoff notes, read-only reference.
- [X] T003 Create `package.json` (name `tcmlearn-web-site`, `"private": true`, `"type": "module"`, `"engines": { "node": ">=22.23.4" }`, scripts `dev`, `build`, `preview` (astro), `check` (`astro check`), `legal:sync` (`node scripts/sync-legal.mjs`)), then `npm install astro@^7 @fontsource-variable/space-grotesk @fontsource-variable/inter @fontsource/noto-serif-tc` and `npm install -D @astrojs/check typescript`; commit `package-lock.json`.
- [X] T004 [P] Create `astro.config.mjs` with `site: 'https://www.tcmlearn.com'`, `output: 'static'`, `trailingSlash: 'ignore'`, `build.format: 'directory'`; no integrations yet.
- [X] T005 [P] Create `tsconfig.json` extending `astro/tsconfigs/strict` (include `.astro/types.d.ts`, `**/*`; exclude `dist`).
- [X] T006 [P] Create `.gitignore` with `node_modules/`, `dist/`, `.astro/`, `.env*`, `.DS_Store`, and `.claude/settings.local.json`.
- [X] T007 [P] Copy the 15 images from the handoff `assets/` folder into `src/assets/` with the same names: `phone-{inicio,manual,atlas,practica,repaso}.webp`, `phone-atlas-{liso,xray,organs}-{m,f}.webp`, `phone-sheet-vc17.webp`, `logo-iamtc.webp`, `logo-fundacion.webp`, `maindscode-logo-horizontal.svg`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Styles, fonts, content types, base layout and route helpers used by every story

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T008 Port the design's `<helmet><style>` block to `src/styles/global.css` verbatim (classes `.wrap .h .zh .eb .btn .g2 .g4 .card .nav .tab .dm .rv`, keyframes `fade drift bob fing rip selm card rv`, the `@supports (animation-timeline: view())` rule with `animation-range: entry 0% entry 60%`, the `@media (max-width:900px)` rules, and `@media (prefers-reduced-motion: reduce) { * { animation: none !important } }`). Change only the `font-family` names to the self-hosted ones (`'Space Grotesk Variable'`, `'Inter Variable'`, `'Noto Serif TC'`) with the original fallbacks. Drop only unused keyframes `mq sh dash pulse scan` and `.mer`. Add a visible `:focus-visible` outline (2 px `#C8102E`, offset 2 px; white on dark sections).
- [X] T009 [P] Define the `LandingContent` type and nested types in `src/i18n/types.ts` exactly as in data-model.md: `NavItem { label, href }`, `BgWord { zh, name, x, y, alpha, size, dur, delay }` (no rotation field: "words are never rotated"), `PhoneTab { key, label, alt }` with key `'inicio' | 'manual' | 'atlas' | 'practica' | 'repaso'`, `Feature { name, zh, icon, text }`, `Area { name, zh, text }`, `Audience { name, text }`, `Step { n, name, text }`, `Partner { name, logo, logoAlt }`, `PartnerCard extends Partner { placeholder }`; top-level fields `lang meta nav header hero bgWords phoneTabs atlas aval app contenido paraQuien metodo instituciones nosotros contacto footer`. Use fixed-length tuples: "6 nav items, 18 words, 5 tabs, 4 cards per section". `atlas.screenAlt` is a function `(view: 'liso'|'rx'|'org', body: 'f'|'m') => string`.
- [X] T010 [P] Create `src/i18n/routes.ts`: `landingPath(lang)` → `/es/` | `/en/`; `legalPath(lang, key)` with keys `terminos|privacidad|creditos` → es `/terminos` `/privacidad` `/creditos`, en `/en/terms` `/en/privacy` `/en/credits`; `counterpart(path)` for every path in contracts/routes.md; `alternates(path)` returning `[{ hreflang, href }]` absolute URLs on `https://www.tcmlearn.com` (landing pages also get `x-default` → `/`).
- [X] T011 Create `src/layouts/Base.astro` (props: `lang`, `title`, `description`, `path`): `<html lang>`, charset, viewport, `<title>`, meta description, `<link rel="canonical">` to `Astro.site + path`, `<link rel="alternate" hreflang>` from `alternates(path)`, imports `@fontsource-variable/space-grotesk`, `@fontsource-variable/inter`, `@fontsource/noto-serif-tc/400.css`, `/600.css`, `/900.css`, and `src/styles/global.css`; renders `<slot />`. No robots meta and no analytics (hosting feature adds them).
- [X] T012 Create `src/components/Header.astro` (props: `t: LandingContent`, `onLanding: boolean`): sticky, white 92 % with backdrop blur; 氣 logo tile (red gradient square, `.zh`) + "TCM Learn" linking `#inicio` (or the landing path when not on the landing page); `nav.nav.navl` with the 6 items; "Hablemos" `.btn` → `#contacto`. Markup and inline styles from the design header.
- [X] T013 Create `src/components/Footer.astro` (props: `t`, `lang`, `path`): background `#16070B`, thin (14 px padding, 13 px text): small 氣 in `#E0473B` + "© 2026 TCM Learn"; links Privacidad/Términos to `legalPath(lang, …)`, Soporte `mailto:support@tcmlearn.com`, and the language item as `<a data-lang-switch="<other>" href="<counterpart(path)>">` showing "ES · EN" with the current language visually marked (the script is added in US5).

**Checkpoint**: Foundation ready; user stories can start.

---

## Phase 3: User Story 1 - Understand the app and how to get it (Priority: P1) 🎯 MVP

**Goal**: The Spanish landing page at `/es/` with all informational sections, static phones,
working navigation and contact links.

**Independent Test**: quickstart scenarios 4, 5, 10 and 15 on `/es/` (the US3 sections may still
be missing).

- [X] T014 [US1] Create `src/i18n/es.ts` exporting `es: LandingContent` with every string copied verbatim from `docs/handoff/design/Main.dc.local.html`: nav, header, hero (eyebrow "Acupuntura · Moxibustión · Fitoterapia · Auriculoterapia", H1 "El contenido más completo de MTC en un solo lugar.", paragraph, two ✓ items, "Descargar la app", "Ver el atlas 3D", hint "Tocá las pestañas del celular para recorrer la app →"), the 18 `bgWords` (drop `rot`), `phoneTabs` (labels Inicio, Manual, Atlas, Práctica, Repaso; alt `'Pantalla <key> de la app TCM Learn'`), atlas texts and `screenAlt` (`'Atlas 3D en el celular, vista <Liso|Rayos X|Órganos>, cuerpo <masculino|femenino>'`), aval, app features, contenido areas, paraQuien audiences, metodo steps, instituciones benefits, nosotros texts and partner placeholders, contacto ("Empezá a estudiar hoy.", "App Store — [LINK]", "Google Play — [LINK]", support email), footer. `meta.title` = the design's own `<title>` ("TCM Learn — Medicina China para estudiar en serio"; the analysis wrongly said the design had none) and `meta.description` = the hero paragraph (not in the design; pending owner approval, listed in T049's results).
- [X] T015 [P] [US1] Create `src/components/HeroPhone.astro` (static part): `<div data-hero-phone data-tab="inicio">` 322 × 662 px with the five screenshots stacked absolutely as `<img src={…} data-screen="<key>" alt={tab.alt} width height>` (Inicio eager, others lazy), CSS `[data-screen]{opacity:0;transition:opacity .35s}` and `[data-tab="inicio"] [data-screen="inicio"]{opacity:1}` for each key, plus the five tab `<button type="button" data-tab-btn aria-label>` in a grid container at `left:22px; right:22px; top:574px; height:62px` (no script yet).
- [X] T016 [P] [US1] Create `src/components/AtlasPhone.astro` (static part): `<div data-atlas-phone data-mode="liso" data-sex="m">` 360 px wide, `aspect-ratio: 644 / 1324`, six `<img data-shot="<mode>-<sex>">` from `phone-atlas-{liso→liso, rx→xray, org→organs}-{m,f}.webp` with `alt={t.atlas.screenAlt(mode, sex)}`, CSS cross-fade `opacity .6s` keyed on `data-mode`/`data-sex`; the "Vista" `role="group"` (Liso / Rayos X / Órganos, `data-mode-btn`) and "Cuerpo" `role="group"` (Femenino / Masculino, `data-sex-btn`) pill groups with `aria-pressed` set for the initial state; selected Vista pill white bg + dark text, selected Cuerpo pill `#C8352B` bg. Controls render outside the phone, per the design.
- [X] T017 [P] [US1] Create `src/components/sections/Hero.astro`: `section#inicio`, background `linear-gradient(150deg, #9E1B24, #86141E, #5E0B14)`, all text white; eyebrow, H1, paragraph, ✓ items, buttons "Descargar la app" (white, text `#86141E`, href `#descargar`) and "Ver el atlas 3D" (white outline, href `#atlas`), hint; right column `HeroPhone`; the 18 background words as `<span aria-hidden="true" class="zh">` at `left:x; top:y`, `color: rgba(255,255,255,<alpha>)`, `font-size:size`, never rotated, `animation: drift <dur> ease-in-out <delay> infinite alternate`.
- [X] T018 [P] [US1] Create `src/components/sections/Atlas.astro`: `section#atlas`, background `linear-gradient(180deg, #1C0A0F, #2A0D15)`, 2 columns (`.g2`): left eyebrow "El atlas 3D", H2 "Atlas 3D interactivo completo", paragraph, and the AtlasPhone controls; right the AtlasPhone.
- [X] T019 [P] [US1] Create `src/components/sections/AppFeatures.astro`: `section#app`, white; eyebrow "01 — La app", H2 "Una formación completa.", subtitle "La más innovadora manera de aprender."; `.g4`/2×2 cards Manual, Atlas 3D, Práctica, Repaso, all in Manual red (icon tile `#E11D48`, card bg `#FFF1F2`, border `#FECDD3`), the SVG icon path from the design's `I` map, the big faded Chinese char top-right; `.rv` on cards as in the design.
- [X] T020 [P] [US1] Create `src/components/sections/Contenido.astro`: `section#contenido`, same burgundy gradient as the hero, left eyebrow/H2/subtitle in white; right 4 white cards, each a 72×64 `#C8352B` box with the Chinese characters (`.zh`, white) + name in `#1C1917` + description, text vertically centered with the box.
- [X] T021 [P] [US1] Create `src/components/sections/ParaQuien.astro`: `section#para-quien`, white; eyebrow "03 — Para quién", H2 "Una app para toda la comunidad de MTC."; 4 cards with a 4 px top border `#E11D48`: Estudiantes, Profesores, Instituciones, Autodidactas.
- [X] T022 [P] [US1] Create `src/components/sections/Metodo.astro`: `section#metodo`, dark gradient as Atlas; eyebrow "04 — Método" and H2 "Cómo se estudia con TCM Learn." in white; 4 white cards, numbers /01–/04 in `#C8352B`, step names and text in `#1C1917`.
- [X] T023 [P] [US1] Create `src/components/sections/Contacto.astro`: `section#contacto`, background `linear-gradient(160deg, #FFF1F2, #FFF7ED, #ECFDF5)`; big 氣 in solid `#C8352B` carrying `id="descargar"`; H2 "Empezá a estudiar hoy."; text `#1C1917`; buttons "App Store — [LINK]" and "Google Play — [LINK]" (href `#descargar` placeholder), mailto `support@tcmlearn.com`.
- [X] T024 [US1] Create `src/components/LandingPage.astro` (prop `t: LandingContent`) inside `Base`, rendering in this order: Header, Hero, Atlas, AppFeatures, Contenido, ParaQuien, Metodo, Contacto, Footer. Leave a comment where the US3 sections go: `Aval` between Atlas and AppFeatures, `Instituciones` and `Nosotros` between Metodo and Contacto.
- [X] T025 [US1] Create `src/pages/es/index.astro` rendering `LandingPage` with `es` and `path="/es/"`; run `npm run check` and `npm run build`, then verify quickstart scenarios 4 (minus US3 sections), 5, 10 and 15 at 1440 px and 390 px against the design.

**Checkpoint**: `/es/` is a working MVP: informative, navigable, responsive, store and email links.

---

## Phase 4: User Story 2 - Explore the app through its real screens (Priority: P2)

**Goal**: Hero tabs, atlas views with auto tour, and the point-tap demo, per contracts/interactions.md.

**Independent Test**: quickstart scenarios 6, 7 and 8.

- [X] T026 [P] [US2] Create `src/scripts/hero-phone.ts`: for each `[data-hero-phone]`, clicking a `[data-tab-btn]` sets the root's `data-tab` to the button's key and moves `aria-current="true"` to it; nothing else. Import it from a `<script>` in `src/components/HeroPhone.astro`.
- [X] T027 [P] [US2] Add the point-tap demo markup to `src/components/AtlasPhone.astro`: `<div data-demo aria-hidden="true">` absolutely over the phone, containing finger (40 px circle `rgba(31,26,21,.35)`, white border, `.dm` + `animation-name: fing`), ripple (26 px ring `#C8352B`, `rip`), selection ring (15 px ring `#C8352B` with 18 % fill, `selm`), all at `left: 50%; top: 34.7%` for `data-sex="m"` and `35.2%` for `f`; and the sheet `<img src={phone-sheet-vc17.webp} alt="">` at `left: 6.83%; top: 54.5%; width: 85.7%` with `animation: card 7s ease-out infinite`. CSS: `[data-demo]{display:none}` and `[data-mode="liso"] [data-demo]{display:block}`.
- [X] T028 [US2] Create `src/scripts/atlas-phone.ts` and import it from `src/components/AtlasPhone.astro`: state `{ mode: 'liso', sex: 'm', auto: true }` read from the DOM; `render()` writes `data-mode`/`data-sex` and `aria-pressed`; when mode becomes `liso` restart the demo (remove its animation class, force reflow with `offsetWidth`, re-add); unless `matchMedia('(prefers-reduced-motion: reduce)').matches`, start `setInterval(7200)` advancing liso → rx → org → liso and flipping sex on each arrival at liso; the first `[data-mode-btn]` click clears the interval for good; `[data-sex-btn]` clicks only change sex.
- [X] T029 [US2] Verify quickstart scenarios 6, 7, 8 and 15 (no-JS still shows Inicio and Liso/Masculino) in the browser, plus `npm run check` and `npm run build`.

**Checkpoint**: Both phones are interactive; the page still works without JavaScript.

---

## Phase 5: User Story 3 - Trust the content and the people behind it (Priority: P3)

**Goal**: Endorsement row, institutions section and "Quiénes somos" section.

**Independent Test**: spec US3 acceptance scenarios 1–3 on `/es/`.

- [X] T030 [P] [US3] Create `src/components/sections/Aval.astro`: white, 24 px vertical padding, one row: "AVALADO POR", IAMTC logo (56 px tall) + "Instituto Americano de Medicina Tradicional China", 1 px divider, Fundación logo + "Fundación Cultural Tradicional China"; names `white-space: nowrap`; the row wraps (`flex-wrap: wrap`) on phones. Logos as plain `<img loading="lazy">` with their design alt texts.
- [X] T031 [P] [US3] Create `src/components/sections/Instituciones.astro`: `section#instituciones`, background `linear-gradient(135deg, #9F1239, #6B0F1F, #3B0A14)`; eyebrow, H2 "Tu escuela, tu espacio propio.", paragraph, all white; button "Pedir una demo" (white bg, text `#9F1239`, href `#contacto`); right 4 glass rows with ✓ from `t.instituciones.benefits`.
- [X] T032 [P] [US3] Create `src/components/sections/Nosotros.astro`: `section#nosotros`, white; left the MaindsCode horizontal logo (88 px tall) with "Software · Inteligencia artificial · Cloud" centered under it in `#2563D8`; right two paragraphs; below "Una alianza para la Medicina China" + paragraph, then two partner cards (logo + name) each with the dashed placeholder "[Presentación … — texto a completar]" exactly as in the design.
- [X] T033 [US3] Insert `Aval` after Atlas and `Instituciones`, `Nosotros` after Metodo in `src/components/LandingPage.astro` (final order per spec FR-001); verify US3 scenarios, the 320 px wrap of institution names, and `npm run check` + `npm run build`.

**Checkpoint**: `/es/` contains every section of the design in order.

---

## Phase 6: User Story 4 - Comfortable, accessible experience (Priority: P3)

**Goal**: Reduced motion, keyboard, screen reader and progressive enhancement verified and fixed.

**Independent Test**: quickstart scenarios 9, 12 and 15.

- [X] T034 [US4] Keyboard pass over `/es/` in the browser: Tab reaches every link, both phones' buttons and both pill groups in visual order with a visible focus ring (fix styles in `src/styles/global.css` or the component's scoped style if not); the hero tab buttons announce Inicio/Manual/Atlas/Práctica/Repaso.
- [X] T035 [US4] Run quickstart scenario 12 (`npx lighthouse … --only-categories=accessibility`) on `/es/`; fix every failing audit of critical/serious impact (contrast, names, landmarks, heading order) in the affected component without changing design colors or copy; if a fix would need a design change, list it for the owner instead.
- [X] T036 [US4] Verify quickstart scenario 9 (OS reduce-motion: no drift, no reveal, no demo motion, no tour) and scenario 15 (JS disabled); fix any content left invisible (e.g. `.rv` starting at opacity 0 outside `@supports`) in `src/styles/global.css`.

**Checkpoint**: Spanish page meets SC-005, SC-006, SC-008.

---

## Phase 7: User Story 5 - English site and legal pages (Priority: P2, built last because it reuses everything above)

**Goal**: `/en/` landing, the language chooser at `/`, the footer switch, and the six legal pages.

**Independent Test**: quickstart scenarios 1, 2, 3, 13 and 14.

- [X] T037 [P] [US5] Create `src/i18n/en.ts` exporting `en: LandingContent`, a faithful English translation of every string in `src/i18n/es.ts` (natural marketing English, "you" voice; Chinese characters unchanged; `[LINK]` and partner placeholders kept as placeholders in English; image alts translated, e.g. "TCM Learn app <Home|Manual|Atlas|Practice|Review> screen"). Add a header comment: "English copy pending owner review before launch."
- [X] T038 [P] [US5] Create `scripts/sync-legal.mjs` (Node, no dependencies): takes the app repo path as the first argument; copies `content/legal/{terminos,privacidad,creditos}.md` to `src/content/legal/es/` and `content/legal/en/{terminos,privacidad,creditos}.md` to `src/content/legal/en/` byte-for-byte; fails with a clear message if a source file is missing, if any file contains `[[POR COMPLETAR:`, or if the `**Versión:** x.y.z` of a Spanish Terms/Privacy file differs from the `**Version:** x.y.z` of its English file; prints the copied files and versions. Warn (not fail) if the app repo's current branch is not `develop` or is behind its upstream.
- [X] T039 [US5] Run `npm run legal:sync -- /Users/facundo/Documents/Claude/Projects/TCMLearn/tcmlearn` after asking the owner to update that checkout (it was 119 commits behind `origin/develop`); commit the six files in `src/content/legal/` unchanged.
- [X] T040 [US5] Create `src/content.config.ts` defining collection `legal` with the `glob` loader over `src/content/legal/**/*.md` (id like `es/terminos`); and add to `astro.config.mjs` a small rehype plugin (inline function, no dependency) that, for files under `src/content/legal/en/`, rewrites relative hrefs `creditos`, `terminos`, `privacidad` to `/en/credits`, `/en/terms`, `/en/privacy`, and under `es/` to `/creditos`, `/terminos`, `/privacidad`.
- [X] T041 [P] [US5] Create `src/layouts/Legal.astro` and `src/styles/legal.css`: `Base` + `Header` (logo links to the landing page of the same language, nav hidden or linking to `/<lang>/#…`) + readable prose column (max 720 px, design typography, headings in Space Grotesk, links `#C8102E`) + `Footer` with the counterpart language link; title from the document's first `#` heading.
- [X] T042 [US5] Create `src/pages/[legal].astro` (getStaticPaths over `es/terminos`, `es/privacidad`, `es/creditos` → `/terminos`, `/privacidad`, `/creditos`) and `src/pages/en/[legal].astro` (`en/*` → `/en/terms`, `/en/privacy`, `/en/credits`), both rendering the entry with `Legal.astro`, `lang`, and `path` from `src/i18n/routes.ts`.
- [X] T043 [P] [US5] Create `src/pages/en/index.astro` rendering `LandingPage` with `en` and `path="/en/"`.
- [X] T044 [P] [US5] Create `src/scripts/lang-switch.ts` and import it in `src/components/Footer.astro`: on click of `[data-lang-switch]`, `try { localStorage.setItem('tcmlearn-lang', target) } catch {}`, and on landing pages append `location.hash` to the href before navigating.
- [X] T045 [US5] Create `src/pages/index.astro` (language chooser): minimal `Base`-like head with `hreflang` es/en/x-default and an inline `<script is:inline>` that runs first: stored `localStorage['tcmlearn-lang']` if `es`/`en`, else the first `navigator.languages` entry whose primary subtag is `es` or `en`, default `es`; then `location.replace('/' + lang + '/' + location.hash)`. Body: logo and two links "Español" → `/es/`, "English" → `/en/`. Add `<noscript><meta http-equiv="refresh" content="0; url=/es/"></noscript>` in the head.
- [X] T046 [US5] Run `npm run check` and `npm run build`; confirm `dist/` has every file in contracts/routes.md; run quickstart scenarios 1, 2, 3, 13 and 14.

**Checkpoint**: Both languages, chooser and legal pages work; every link in contracts/routes.md resolves.

---

## Phase 8: Polish & Cross-Cutting Concerns

- [X] T047 [P] Write `README.md` (English): what the site is, Node requirement, `npm install`, `npm run dev|check|build|preview`, how to refresh legal texts with `npm run legal:sync -- <app repo>`, where the design reference lives (`docs/handoff/`), and that hosting/CI arrive in the next feature.
- [X] T048 Run quickstart scenario 11 (no cookies, no third-party requests) on `/`, `/es/`, `/en/` and one legal page; fix any external request in the affected file.
- [ ] T049 Run the full [quickstart.md](quickstart.md) (scenarios 1–16) on a fresh `npm run build && npm run preview` and the side-by-side design review at 1440 px and 390 px, including a first-time-visitor check that download and contact are found within 10 s (SC-003). Repeat scenarios 5–10 and 13 in Safari (macOS and iOS at 390 px) and Firefox; scroll reveal should simply be absent in browsers without scroll-driven animations, with all content visible (FR-020); record results and any owner follow-ups (English copy review, VC17 point position, store URLs, partner texts, Playwright + axe proposal) in `specs/001-landing-page/quickstart.md` under a new "Results" section.

---

## Dependencies & Execution Order

- **Setup (Phase 1)** → **Foundational (Phase 2)** → user stories.
- **US1 (Phase 3)** depends on Phase 2. It is the MVP.
- **US2 (Phase 4)** depends on T015/T016 (static phones) from US1.
- **US3 (Phase 5)** depends on T024 (LandingPage composition) from US1; independent of US2.
- **US4 (Phase 6)** checks everything built so far; run after US1–US3 (it can start after US1).
- **US5 (Phase 7)** depends on US1 (and benefits from US2–US4 being done, since `/en/` reuses the
  same components). T038–T042 (legal) only depend on Phase 2 and can start right after it.
- **Polish (Phase 8)** after all stories.

Within phases: T014 before T024; section components (T017–T023) need T014's types only through
`LandingContent`, so they can be written in parallel with it; T027 before T028; T039 after T038;
T040 and T041 before T042.

## Parallel Examples

```text
# Phase 1, after T003:
T004 astro.config.mjs | T005 tsconfig.json | T006 .gitignore | T007 src/assets/

# Phase 2:
T009 src/i18n/types.ts | T010 src/i18n/routes.ts   (then T011–T013)

# US1, after T014:
T015 HeroPhone | T016 AtlasPhone | T017 Hero | T018 Atlas | T019 AppFeatures
T020 Contenido | T021 ParaQuien | T022 Metodo | T023 Contacto

# US2:
T026 hero-phone.ts | T027 demo markup   (then T028)

# US3:
T030 Aval | T031 Instituciones | T032 Nosotros   (then T033)

# US5:
T037 en.ts | T038 sync-legal.mjs | T041 Legal layout | T043 /en/ page | T044 lang-switch.ts
```

## Implementation Strategy

1. **MVP**: Phases 1–3 → `/es/` informative page. Stop, review against the design with the owner.
2. **Increment 2**: US2 (interactive phones) → review.
3. **Increment 3**: US3 + US4 → complete, accessible Spanish page.
4. **Increment 4**: US5 → English page, chooser, legal pages (store addresses ready).
5. **Polish**, then open the Site PR as a **draft** against `main` and review it locally with
   `npm run preview`. Do **not** connect Netlify yet. Build the hosting feature (002: Netlify,
   noindex preview mode, CI, sitemap, 404) on a branch created from `001-landing-page`; it adds
   `netlify.toml` with the pre-launch, no-index settings. Connect Netlify only once that file
   exists, so every pull request gets a Deploy Preview from then on. Merge the hosting work into
   `001-landing-page`, check its Deploy Preview, then merge into `main`. `main` must never receive
   the site without the no-index mode (Constitution V).
