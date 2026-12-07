# Research: Netlify Hosting, Preview Mode and Launch

Inputs: [spec.md](spec.md), `docs/handoff/hosting-spec-netlify.md`, the constitution, and the
working MaindsCode setup the hosting spec was copied from (`netlify.toml`, `astro.config.mjs`,
`.github/workflows/ci.yml`, `docs/launch.md` in that repo). No open clarifications remain.

## R1. Build flags through `astro:env`

- **Decision**: declare `SITE_LAUNCHED` (`envField.boolean`, `context: 'server'`,
  `access: 'public'`, default `false`) and `PUBLIC_UMAMI_WEBSITE_ID` (`envField.string`, same
  context/access, default `''`) in `astro.config.mjs` `env.schema`; read them in one module
  (`src/config.ts`) re-exporting from `astro:env/server`. Static output evaluates them at build
  time, so the values are baked into the HTML.
- **Rationale**: the hosting spec mandates the typed env mechanism; it is built into Astro 7
  (`envField` exported from `astro/config`), validated at build, typed for `astro check`, and the
  same pattern already works on MaindsCode.
- **Alternatives**: `import.meta.env` strings (untyped, `"false"` is truthy); a JSON config file
  (would need editing for launch instead of a Netlify context value).

## R2. Per-context values in `netlify.toml`

- **Decision**: `[context.production.environment]` sets `SITE_LAUNCHED = "false"` and
  `PUBLIC_UMAMI_WEBSITE_ID = ""`; `[context.deploy-preview.environment]` and
  `[context.branch-deploy.environment]` set the same two values explicitly and are **never**
  changed by the launch diff.
- **Rationale**: FR-006 and the spec's edge case "previews always behave like pre-launch, even
  after launch". Values in `netlify.toml` take precedence over dashboard values for builds, so a
  stray dashboard variable cannot launch a preview.
- **Alternatives**: relying on schema defaults for previews (MaindsCode does this; a dashboard
  variable could then flip previews).

## R3. Sitemap: hand-written endpoint instead of `@astrojs/sitemap`

- **Decision**: `src/pages/sitemap.xml.ts`, a static `GET` endpoint that emits a `<urlset>` with
  the 8 content URLs (`/es/`, `/en/`, 3 Spanish legal, 3 English legal) and, for each, `xhtml:link`
  alternates from the existing `alternates()` helper in `src/i18n/routes.ts`. File name
  `sitemap.xml`; `robots.txt` points to `https://www.tcmlearn.com/sitemap.xml`.
- **Rationale**: `@astrojs/sitemap`'s i18n option pairs pages by locale prefix only (`/x` ↔
  `/en/x`), so it cannot pair `/terminos` with `/en/terms`; it would emit wrong or missing
  alternates. The route helpers already know the true pairs and are the single source of truth
  (feature 001 contract). Eight URLs need no index file. No new dependency.
- **Alternatives**: `@astrojs/sitemap` 3.7 with a `serialize` hook (more code than the endpoint,
  plus a dependency); a static `public/sitemap.xml` (would drift from the routes).

## R4. Robots meta and Umami tag in one head component

- **Decision**: `src/components/SiteHead.astro` renders `<meta name="robots" content="noindex,
  nofollow">` when `!SITE_LAUNCHED`, and the Umami tag when `SITE_LAUNCHED && UMAMI_ID &&
  analytics` (prop, default `true`). `Base.astro` (landing, legal) uses it with analytics on;
  the chooser (`index.astro`, which has its own `<head>`) and `404.astro` use it with
  `analytics={false}`.
- **Rationale**: FR-007/FR-008 apply to every page including the chooser, which does not use
  `Base.astro`; one component avoids two copies of the rule.
- **Umami tag**: `<script defer src="https://cloud.umami.is/script.js" data-website-id={id}
  data-domains="www.tcmlearn.com"></script>`. `defer` keeps it off the critical path;
  `data-domains` with `www` (MaindsCode's inconsistency not copied) also stops counting on
  `tcmlearn.netlify.app` and previews.
- **Blocked script (FR-010)**: a blocked `<script src>` produces a network error entry but no
  JavaScript exception; no site code calls `umami.*`, so nothing throws. Verified in quickstart
  by blocking the domain and asserting zero `pageerror`/console errors (network-failure log
  entries from the browser's request blocking are not page errors).

## R5. Tracked links and event names

- **Decision**: always-rendered attributes:
  - support email (Contacto and Footer): `data-umami-event="contact_email_click"`,
    `data-umami-event-location="contact" | "footer"`, `data-umami-event-lang="es" | "en"`;
  - App Store button: `data-umami-event="app_store_click"`, location `contact`, lang;
  - Google Play button: `data-umami-event="google_play_click"`, location `contact`, lang.
- **Rationale**: owner answer Q3 = B; snake_case names match MaindsCode's `contact_email_click`
  so dashboards look alike; location and lang as event properties (Umami
  `data-umami-event-{key}`).
- **Note**: the store buttons are still `href="#descargar"` placeholders, so a click would be
  counted even before their real links exist. That is harmless (it measures download intent) and
  is called out in `docs/launch.md`.

## R6. Node version: `.nvmrc` as the single source

- **Decision**: add `.nvmrc` with `22.23.5`. Netlify reads it automatically (no `NODE_VERSION` in
  `netlify.toml`); CI uses `actions/setup-node` with `node-version-file: .nvmrc`. `package.json`
  `engines` stays `>=22.23.4`.
- **Rationale**: Astro 7 requires ≥ 22.23.4 and the hosting spec's `NODE_VERSION = "22"` relies
  on Netlify resolving "22" to a new enough patch; pinning removes that guess and keeps the build
  and CI on the same runtime (FR-014).
- **Alternatives**: `NODE_VERSION = "22.23.5"` in `netlify.toml` plus a literal in CI (two places
  to update).

## R7. Trailing slashes and canonical addresses on Netlify

- **Decision**: keep Astro's `build.format: 'directory'` and `trailingSlash: 'ignore'` from
  feature 001 for now; verify on the first Deploy Preview that `/terminos`, `/terminos/`, `/es`
  and `/es/` all answer (200 or a single redirect to a working page). If Netlify redirects
  `/terminos` → `/terminos/` (canonical and store-facing addresses have no slash), switch to
  `build.format: 'preserve'` (`[legal].astro` → `terminos.html`, served at `/terminos`) in this
  feature, re-run the checks, and record the result.
- **Rationale**: the store-reserved legal addresses are slash-less and must answer directly;
  Netlify's handling of directory indexes without a slash can't be confirmed locally without
  emulating Netlify, and the preview is the real thing.
- **Alternatives**: decide now without evidence; add explicit redirect rules (they are not
  needed if the format serves both).
- **Result (2026-12-07, Deploy Preview of #1)**: with `directory`, Netlify answered `/terminos`
  (and every slash-less page) with `301` to `/terminos/`. Switched to `build.format: 'preserve'`;
  local checks re-run (flags, analytics, 404, footer, feature 001's 51): all pass.

## R8. 404 page

- **Decision**: `src/pages/404.astro` → `dist/404.html` (Netlify serves it with status 404 for any
  unknown path). One page in both languages: `lang="es"` on `<html>`, the English block wrapped
  in `lang="en"`; a heading "Página no encontrada" / "Page not found", one line each, links to
  `/es/` ("Ir al inicio") and `/en/` ("Go to the home page"); the site header brand and footer
  colors; `SiteHead` with analytics off; no canonical or hreflang links; excluded from the sitemap
  by construction (R3).
- **Rationale**: FR-013 and the spec's assumption that the host serves one 404 for all paths.
  The copy is new (the design has no 404) and is listed for owner review.

## R9. CI workflow

- **Decision**: `.github/workflows/ci.yml` on `pull_request` and `push` to `main`, one job on
  `ubuntu-latest`, 15-minute timeout: `actions/checkout@v4`, `actions/setup-node@v4`
  (`node-version-file: .nvmrc`, `cache: npm`), `npm ci`, `npm run check`, `npm run build`.
- **Rationale**: FR-014/FR-015 and the constitution: only steps for tools the repo has. `npm run
  build` also re-runs the font subsetting; CI then fails if a Chinese character lacks a glyph.
- **Not included** (owner approval needed): `npm test`, HTML validation, Playwright + axe,
  Lighthouse CI on a launched build.
- **Branch protection** (owner, after the first green run): require the `quality` check on
  `main`; documented in `docs/launch.md`.
