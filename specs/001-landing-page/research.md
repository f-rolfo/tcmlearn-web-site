# Research: TCM Learn Landing Page

**Feature**: [spec.md](spec.md) · **Plan**: [plan.md](plan.md) · **Date**: 2026-12-07

Each entry: Decision, Rationale, Alternatives considered.

## R1. Framework and version

- **Decision**: Astro 7 (latest 7.x, currently 7.4.x), static output (`output: 'static'`), TypeScript
  strict, `@astrojs/check` for `npm run check`. `package.json` `engines.node` is `>=22.23.4` (Astro
  7's own requirement). Netlify's `NODE_VERSION = "22"` resolves to the latest 22.x, which
  satisfies it.
- **Rationale**: the handoff and the constitution fix Astro (same stack as MaindsCode). Astro
  renders the static lists at build time and ships zero framework JavaScript.
- **Alternatives**: plain HTML (no build-time i18n, typed content or hashed assets); a component
  framework island (React/Preact) for the phones — rejected by Constitution II, the interactions
  are a few state toggles.
- **Local setup note**: the machine has Node 22.22.0, below Astro 7's minimum. Node must be
  upgraded to ≥ 22.23.4 before `npm install` (see [quickstart.md](quickstart.md)).

## R2. URL structure and language choice at `/`

- **Decision**:

  | Address | Content |
  | --- | --- |
  | `/` | Language chooser (no content), picks `/es/` or `/en/` in the browser |
  | `/es/`, `/en/` | Landing page in Spanish / English |
  | `/privacidad`, `/terminos`, `/creditos` | Legal pages in Spanish |
  | `/en/privacy`, `/en/terms`, `/en/credits` | Legal pages in English |

  Full contract in [contracts/routes.md](contracts/routes.md).
- **Rationale**:
  - The app repo's `content/legal/README.md` and specs 049/059 already name `/terminos`,
    `/privacidad` and `/creditos` as the website's public addresses submitted to the stores, so
    the Spanish legal pages keep those exact, unprefixed paths.
  - The hosting spec forbids host-level language redirects and expects a root "language chooser"
    page without analytics; a prefixed `/es/` + `/en/` pair with a chooser at `/` matches that
    and the MaindsCode setup.
  - English legal slugs are English words, so the addresses read naturally in English store
    listings.
- **Alternatives**: Spanish at `/` and English at `/en/` (rejected: `/` would then be a content
  page that also redirects English visitors, which mixes both roles and conflicts with the hosting
  spec's chooser); `/en/terminos` (rejected: Spanish words in English URLs).

## R3. Language chooser behavior

- **Decision**: `/` carries an inline script in `<head>` that runs before paint:
  1. If `localStorage['tcmlearn-lang']` is `es` or `en`, use it.
  2. Otherwise walk `navigator.languages` and take the first entry whose primary subtag is `es`
     or `en`; default `es`.
  3. `location.replace('/<lang>/' + location.hash)`.

  The body shows two plain links (Español / English) so the page is never blank, and a
  `<noscript><meta http-equiv="refresh" content="0; url=/es/"></noscript>` sends no-JS visitors to
  Spanish. The footer switch saves the choice to `localStorage` on click; it is still a normal
  link, so it works without JavaScript. `localStorage` is not a cookie and is never sent to a
  server.
- **Rationale**: meets FR-021 (browser-side, remembers choice, English only when preferred) and
  the "never blank" edge case.
- **Alternatives**: cookie (rejected: Constitution II); only `navigator.language` (rejected: it
  ignores the visitor's full preference list).

## R4. Content and translations

- **Decision**: all landing copy lives in two typed TypeScript dictionaries, `src/i18n/es.ts` and
  `src/i18n/en.ts`, both satisfying one `LandingContent` type (see
  [data-model.md](data-model.md)). Spanish strings are copied verbatim from
  `design/Main.dc.local.html` (markup and `renderVals()`); English strings are a translation of
  them, reviewed by the owner before launch. Section components receive the dictionary and never
  hold copy themselves.
- **Rationale**: a missing or misspelled English key fails `astro check`, so the two languages
  cannot drift apart structurally (FR-001, SC-009). One component tree renders both languages, so
  design fidelity is maintained once.
- **Alternatives**: Astro content collections in Markdown/YAML (weaker typing for nested lists);
  an i18n library (unneeded for two static languages).

## R5. Legal pages source and rendering

- **Decision**:
  - Source of truth stays in the app repo, `f-rolfo/tcmlearn`, `content/legal/{terminos,privacidad,creditos}.md`
    and `content/legal/en/*.md` (v1.0.0, 2026-11-27).
  - This repo keeps verbatim copies in `src/content/legal/{es,en}/` and a small Node script,
    `npm run legal:sync -- <path-to-app-repo>`, copies them and fails if a file still contains
    `[[POR COMPLETAR:` or if the Spanish and English Terms versions differ.
  - An Astro content collection (`glob` loader) renders them with Astro's built-in Markdown; a
    tiny plugin rewrites the documents' relative links (`creditos`, `terminos`,
    `privacidad`) to the right language path, so the Markdown files stay byte-identical to the app.
    *Implementation note*: Astro 7's default Markdown processor is Sätteri, which no longer runs
    rehype plugins; the rewrite is a Sätteri mdast plugin (`src/lib/legal-links.mjs`) passed via
    `markdown.processor: satteri({ mdastPlugins })`, which needs `@astrojs/markdown-satteri` as a
    direct dependency.
  - `/creditos` (+ `/en/credits`) is built too, because both Privacy and Terms link to it; without
    it those links would 404.
- **Rationale**: word-for-word match with the app (SC-010, Constitution IV) with no manual
  copy-editing; drift is fixed by re-running the sync.
- **Findings**:
  - The local `develop` checkout of the app repo is 119 commits behind `origin/develop`, and
    branch `154-auriculotherapy-atlas` adds a credits update (ear model and 氣 mark). The sync must
    run from an up-to-date `develop`, not from a stale checkout.
  - The app does not open these website addresses itself (it uses its own in-app routes
    `/terminos`, `/privacidad`), so the website paths only need to match what is submitted to the
    stores.
- **Alternatives**: fetch the texts from GitHub at build time (rejected: private repo, Netlify
  build would need a token); git submodule (rejected: heavy for three files per language);
  paste by hand (rejected: drift risk).

## R6. Fonts

- **Decision**: self-host with Fontsource: `@fontsource-variable/space-grotesk`,
  `@fontsource-variable/inter`, and `@fontsource/noto-serif-tc` weights 400, 600, 900. All
  `font-display: swap`.
- **Rationale**: no third-party requests and no cookies (FR-019, SC-007) with the same faces as
  the design. Fontsource splits Noto Serif TC into many `unicode-range` chunks, so the browser
  downloads only the chunks containing the ~40 Chinese characters the page uses, not the full CJK
  font.
- **Alternatives**: Google Fonts CDN (rejected: third-party request); manual subsetting with
  `pyftsubset` (better size, but a build step to maintain; revisit only if Lighthouse flags font
  weight).
- **Revised during implementation (2026-12-07)**: Lighthouse did flag it. Fontsource's chunked
  Noto Serif TC added ~400 KB of render-blocking CSS and ~1.7 MB of font chunks for 30
  characters (FCP 6.5–7.5 s, failing SC-004). Now `scripts/subset-noto.mjs` subsets Fontsource's
  Traditional Chinese file per weight (400, 600, 900) to the characters found in `src/` with
  `subset-font` (harfbuzz, dev dependency), fails if a glyph is missing, and writes
  `src/assets/fonts/noto-serif-tc-*.woff2` (~8.7 KB each) plus `src/styles/noto-serif-tc.css`.
  It runs before `dev` and `build`. Result: FCP 1.8 s, LCP 2.3 s, performance 97.

## R7. Images

- **Decision**: put the handoff assets in `src/assets/`, import them in components and render them
  as plain `<img>` with the imported `src`, `width` and `height` (not Astro's `<Image>`, which
  would re-compress the already-optimized WebP), so they get hashed `/_astro/` names (cacheable
  forever per the hosting spec) and explicit `width`/`height`. Hero phone screens and the first
  atlas screen load eagerly; everything below the fold uses `loading="lazy"`.
- **Rationale**: no layout shift (SC-004, edge case "slow connection"); long-lived caching.
- **Alternatives**: `public/` folder (no hashing, no automatic dimensions).

## R8. Interactions

- **Decision**: two small TypeScript modules bundled by Astro (`<script>` in the component):
  - `hero-phone.ts`: five `<button>`s set `data-tab` on the phone root; CSS shows the matching
    screen with an opacity transition (0.35 s).
  - `atlas-phone.ts`: state `{ mode, sex, auto }`; buttons in two `role="group"` option sets with
    `aria-pressed`; a `setInterval(7200)` tour that stops on the first "Vista" choice; the
    point-tap demo is a CSS-only overlay shown when `mode === 'liso'`, restarted by removing and
    re-adding its class (forced reflow) on each return to Liso.
  - Both are progressive enhancements: the server-rendered HTML already shows Inicio and
    Liso/Masculino, so a JS failure leaves a correct static page.
  - Under `prefers-reduced-motion: reduce`, the tour does not start (state stays as picked) and
    the CSS rule from the design disables all animations.
- **Rationale**: FR-011 to FR-015, FR-017, Constitution II; matches handoff §5.
- **Alternatives**: Web Components (more code for no benefit), framework islands (Constitution II).

## R9. Styles

- **Decision**: port the design's `<helmet><style>` block to `src/styles/global.css` almost
  verbatim (classes `.wrap .h .zh .eb .btn .g2 .g4 .card .rv .dm .tab`, keyframes, the 900 px
  media query, reduced-motion rule). Inline `style="…"` from the design moves into scoped
  `<style>` blocks per section component. Unused design leftovers (`marquee`, `tiles`, `merList`,
  `videos`, `decks`, `dots`, SVG body paths, `mq`, `scan`, `dash` keyframes) are dropped.
- **Rationale**: lowest risk of visual drift (Constitution I) while keeping components readable.
- **Alternatives**: Tailwind or a CSS framework (rewrite risk, new dependency).

## R10. Verification within the constitution's gates

- **Decision**: the required gate for this feature is `npm run check` (`astro check`) and
  `npm run build`, per the constitution. Success criteria that need a browser (SC-001, SC-005,
  SC-006, SC-007, SC-008) are verified by the [quickstart.md](quickstart.md) runbook with tools run
  through `npx` (Lighthouse accessibility, a 320 px viewport, DevTools network/cookie panels) and
  a side-by-side visual review against the approved design.
- **Proposal for the owner** (not in scope unless approved, per the constitution's quality
  gates): a Playwright + axe suite that automates SC-005, SC-007, SC-008, the nav/CTA targets
  (SC-002) and the language chooser (SC-009). It would add `@playwright/test` and
  `@axe-core/playwright` as dev dependencies and an `npm test` script.
- **Rationale**: the constitution requires owner approval before adding test tooling.

## R11. Scope boundaries confirmed

- Hosting files (`netlify.toml`, CI workflow, sitemap, `robots.txt`, 404 page, `SITE_LAUNCHED` /
  Umami flags, `docs/launch.md`) belong to the next feature. This feature only sets Astro's
  `site: 'https://www.tcmlearn.com'` because canonical and `hreflang` links need absolute URLs.
- Contact links get no analytics attributes yet; the hosting feature adds them.
- Header nav is hidden below 900 px with no menu button, exactly as in the design.
