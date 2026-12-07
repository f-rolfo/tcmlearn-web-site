# Tasks: Netlify Hosting, Preview Mode and Launch

**Input**: Design documents from `specs/002-netlify-hosting/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/](contracts/), [quickstart.md](quickstart.md)

**Tests**: no test tasks. The spec asks for none, and the constitution allows only type check +
build in CI without owner approval. Validation tasks run [quickstart.md](quickstart.md)
scenarios by hand (throwaway scripts outside the repo, as in feature 001).

**Conventions**: commands run with Node 22.23.5 (`nvm use`). Everything written in English.
Commit only when the owner asks; pushing, opening pull requests and the Netlify, Cloudflare and
Umami steps are confirmed with the owner first.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: can run in parallel (different files, no dependency on unfinished tasks)
- **[Story]**: US1–US5 from [spec.md](spec.md)

---

## Phase 1: Setup

- [X] T001 [P] Create `.nvmrc` containing exactly `22.23.5` (one line) per research R6; leave `package.json` `engines.node` at `>=22.23.4`
- [X] T002 [P] Create `netlify.toml` with `[build]` (`command = "npm run build"`, `publish = "dist"`), the three `[context.production|deploy-preview|branch-deploy.environment]` blocks each with `SITE_LAUNCHED = "false"` and `PUBLIC_UMAMI_WEBSITE_ID = ""`, the `/_astro/*` cache header and the `/*` security headers, exactly as in [contracts/hosting-config.md](contracts/hosting-config.md); no `[[redirects]]`, no `NODE_VERSION`, no functions/forms/edge functions; English comments as in the contract

---

## Phase 2: Foundational (blocks US2 and US3)

- [X] T003 Add the `env.schema` to `astro.config.mjs` (import `envField` from `astro/config`): `SITE_LAUNCHED: envField.boolean({ context: 'server', access: 'public', default: false })` and `PUBLIC_UMAMI_WEBSITE_ID: envField.string({ context: 'server', access: 'public', default: '' })` (research R1); keep `site`, `output`, `trailingSlash`, `build` and `markdown` unchanged
- [X] T004 Create `src/config.ts` re-exporting `SITE_LAUNCHED` and `PUBLIC_UMAMI_WEBSITE_ID as UMAMI_WEBSITE_ID` from `astro:env/server`, plus `UMAMI_SCRIPT = 'https://cloud.umami.is/script.js'` and `UMAMI_DOMAINS = 'www.tcmlearn.com'`, with a header comment pointing to [contracts/page-output.md](contracts/page-output.md)
- [X] T005 Create `src/components/SiteHead.astro` (prop `analytics?: boolean`, default `true`): renders `<meta name="robots" content="noindex, nofollow">` when `!SITE_LAUNCHED`; renders `<script defer src={UMAMI_SCRIPT} data-website-id={UMAMI_WEBSITE_ID} data-domains={UMAMI_DOMAINS}></script>` only when `SITE_LAUNCHED && UMAMI_WEBSITE_ID && analytics` (data-model "Derived state" table); nothing else
- [X] T006 Run `npm run check` and `npm run build`; both pass with 9 pages (the flags exist but are not used by pages yet)

**Checkpoint**: flags typed and readable; the head component exists.

---

## Phase 3: User Story 1 — Every change is checked and previewable (P1) 🎯 MVP

**Goal**: CI on every pull request and push to `main`; Netlify builds Deploy Previews from the repo files only.

**Independent test**: a pull request gets a passing `CI / quality` check and a working Deploy Preview link (quickstart 8–11).

- [X] T007 [P] [US1] Create `.github/workflows/ci.yml`: `name: CI`; on `pull_request` and `push` to `branches: [main]`; job `quality` on `ubuntu-latest`, `timeout-minutes: 15`; steps `actions/checkout@v4`, `actions/setup-node@v4` with `node-version-file: .nvmrc` and `cache: npm`, `run: npm ci`, `run: npm run check`, `run: npm run build`; nothing else (research R9, FR-015)
- [X] T008 [US1] Ask the owner, then push `001-landing-page` and `002-netlify-hosting` to `origin` and open a **draft** pull request `002-netlify-hosting` → `main` titled "Netlify hosting, preview mode and CI" (body: summary, link to the spec, "do not merge: hosting merges into the site branch first", the attribution line); confirm the `CI / quality` check runs and passes (runs after T032's commit; body also says the new 404 page needs owner approval before the site pull request leaves draft)
- [X] T009 [US1] Owner step (guide them with [contracts/hosting-config.md](contracts/hosting-config.md) §Dashboard): import `f-rolfo/tcmlearn-web-site` in Netlify, leave build settings empty, production branch `main`, Deploy Previews on, branch deploys off, rename the site to `tcmlearn`; then re-run the preview on the draft pull request and confirm a Deploy Preview link appears (SC-001)
- [X] T010 [US1] On the Deploy Preview run quickstart 9 and 11: `curl -sI` a page shows `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`; an `/_astro/*` file shows `Cache-Control: public, max-age=31536000, immutable`; no production deploy was created; `curl -sI <preview>/does-not-exist` returns `404` and the body is the bilingual not-found page (SC-005)
- [X] T011 [US1] Run quickstart 10 (research R7) on the Deploy Preview: `/terminos`, `/terminos/`, `/en/terms`, `/es`, `/es/` each answer 200 or one redirect to a working page; if `/terminos` redirects to `/terminos/`, set `build.format: 'preserve'` in `astro.config.mjs`, rebuild, re-check locally (9 pages, legal pages at `dist/terminos.html` etc.) and on the new preview, and record the outcome in [research.md](research.md) R7; if the fallback was applied, re-run T016, T023 and T030 on the new build

**Checkpoint**: checks and previews work; nothing reaches production.

---

## Phase 4: User Story 2 — Hidden from search engines and untracked until launch (P1)

**Goal**: pre-launch builds are noindex without analytics; launched builds load Umami only on content pages; tracked links carry their attributes.

**Independent test**: quickstart 2–6.

- [X] T012 [US2] Use `<SiteHead />` (analytics on) inside `<head>` of `src/layouts/Base.astro`, before `<slot name="head" />`; update the header comment (it currently says the hosting feature adds robots and analytics)
- [X] T013 [P] [US2] Use `<SiteHead analytics={false} />` inside `<head>` of `src/pages/index.astro` (the language chooser), after the viewport meta and before the inline redirect script, so the chooser is noindex before launch and never loads analytics
- [X] T014 [P] [US2] In `src/components/sections/Contacto.astro` add to the App Store link `data-umami-event="app_store_click"`, to the Google Play link `data-umami-event="google_play_click"`, to the support `mailto:` link `data-umami-event="contact_email_click"`, and to all three `data-umami-event-location="contact"` and `data-umami-event-lang={t.lang}` (`LandingContent.lang`); text, `href`, classes and order unchanged
- [X] T015 [P] [US2] In `src/components/Footer.astro` add to the support `mailto:` link `data-umami-event="contact_email_click"`, `data-umami-event-location="footer"`, `data-umami-event-lang={lang}`
- [X] T016 [US2] Validate quickstart 2–5: default build → every `dist/**/*.html` has exactly one robots meta and no `cloud.umami.is`; `SITE_LAUNCHED=true PUBLIC_UMAMI_WEBSITE_ID=test-id npm run build` → no robots meta, Umami tag with `data-website-id="test-id"` and `data-domains="www.tcmlearn.com"` on the 8 content pages only (not `dist/index.html`); `SITE_LAUNCHED=true npm run build` → neither; tracked-link attributes present on `/es/`, `/en/` (4 each) and the footer of every legal page (SC-002, SC-003, SC-004)
- [X] T017 [US2] Validate quickstart 6: serve the launched test build with `npm run preview`, block `cloud.umami.is` in the browser, load `/es/`, `/en/`, `/terminos`: zero page errors, hero tabs, atlas tour and language switch still work (FR-010); then rebuild with defaults so `dist/` is pre-launch again

**Checkpoint**: preview-only mode and analytics wiring complete.

---

## Phase 5: User Story 3 — Search engines and lost visitors (P2)

**Goal**: `robots.txt`, a correct bilingual sitemap and a bilingual 404 page.

**Independent test**: quickstart 7 locally and the 404 part of quickstart 9 on a preview.

- [X] T018 [P] [US3] Create `public/robots.txt` with exactly `User-agent: *`, `Allow: /`, a blank line, `Sitemap: https://www.tcmlearn.com/sitemap.xml` (contract page-output §robots.txt)
- [X] T019 [P] [US3] Add `export const PUBLIC_PATHS: readonly string[]` to `src/i18n/routes.ts` listing, in order, `landingPath('es')`, `landingPath('en')`, the three Spanish legal paths and the three English legal paths (built from `LEGAL_KEYS` and `legalPath`)
- [X] T020 [US3] Create `src/pages/sitemap.xml.ts`: a static `GET` returning `Content-Type: application/xml; charset=utf-8` and a `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">` with one `<url>` per `PUBLIC_PATHS` entry: `<loc>` = `SITE + path` and one `<xhtml:link rel="alternate" hreflang=… href=…/>` per item of `alternates(path)`; no `/`, no 404 (research R3)
- [X] T021 [P] [US3] Add `notFound` strings to the content: in `src/i18n/types.ts` a `NotFoundContent` type (`title`, `heading`, `text`, `homeLink`); in `src/i18n/es.ts` `{ title: 'Página no encontrada | TCM Learn', heading: 'Página no encontrada', text: 'La dirección que buscás no existe o cambió.', homeLink: 'Ir al inicio' }`; in `src/i18n/en.ts` `{ title: 'Page not found | TCM Learn', heading: 'Page not found', text: 'The address you are looking for does not exist or has moved.', homeLink: 'Go to the home page' }` (new copy, pending owner review)
- [X] T022 [US3] Create `src/pages/404.astro` per contract page-output §404: `<html lang="es">`, title from `es.notFound.title`, global styles and fonts as in `Base.astro` but **no** canonical or hreflang, `<SiteHead analytics={false} />`; body with the brand mark linking to `/es/`, a Spanish block (`<h1>`, text, link → `/es/`) and an English block wrapped in `lang="en"` (`<h2>`, text, link → `/en/`); site colors and fonts, no scripts; centered, readable at 320 px
- [X] T023 [US3] Validate quickstart 7: `npm run check` and `npm run build` pass with 10 pages; `dist/robots.txt` matches; `dist/sitemap.xml` parses as XML, has 8 `<url>` entries with `https://www.tcmlearn.com` locs and `/terminos` ↔ `/en/terms` alternates; `dist/404.html` has both languages, the robots meta (default build) and no Umami in a launched test build; screenshot `dist/404.html` at 1440 and 320 px and check it against the site's look; axe shows no critical/serious issues on it

**Checkpoint**: crawl files and the not-found page work in any build.

---

## Phase 6: User Story 4 — Safe launch without breaking email (P2)

**Goal**: the owner's launch checklist with real values.

**Independent test**: a reviewer reads `docs/launch.md` and finds every value real and every DNS step email-safe.

- [X] T024 [US4] Write `docs/launch.md` in English, sections: **Overview** (only public address `https://www.tcmlearn.com`; preview-only until the `launch` pull request; production only from `main`); **1. Connect Netlify (once)** (import the repo, leave build settings to `netlify.toml`, production branch `main`, Deploy Previews on, branch deploys off, rename site to `tcmlearn`, confirm a preview on a test pull request); **2. Domain at Cloudflare** (keep DNS at Cloudflare because the domain has Google Workspace email and Cloudflare Registrar requires Cloudflare DNS; in Netlify add `www.tcmlearn.com` as primary with external DNS; in Cloudflare look again for and remove any `@`/`www` A, AAAA or CNAME pointing elsewhere; add `www` CNAME → `tcmlearn.netlify.app` and `@` A → `75.2.60.5`, both **DNS only (grey cloud)**; never touch MX, SPF, DKIM, DMARC or verification TXT records; wait for propagation and the Let's Encrypt certificate; send a test email to `support@tcmlearn.com`; a future `dev.tcmlearn.com` uses its own records); **3. Analytics (Umami Cloud)** (create the website for `www.tcmlearn.com`, copy the website ID, check free-plan limits; the ID goes in the `launch` pull request; tracked events `contact_email_click`, `app_store_click`, `google_play_click` with `location` and `lang`; store buttons count clicks even while they are placeholders); **4. Launch pull request** (the diff from [contracts/hosting-config.md](contracts/hosting-config.md), merge only after HTTPS shows in Netlify); **5. After launch** (quickstart 13 commands: 301s from `tcmlearn.com` and `tcmlearn.netlify.app`, four headers, no robots meta, test click in Umami, test email, submit `https://www.tcmlearn.com/sitemap.xml` in Google Search Console); **6. Branch protection** (require the `quality` check on `main` after the first green run)
- [X] T025 [US4] Review `docs/launch.md` against spec US4 scenarios 1–4 and FR-016: every value is real (`tcmlearn`, `tcmlearn.com`, Cloudflare, `75.2.60.5`, `support@tcmlearn.com`) and no step touches email records or proxies a web record

**Checkpoint**: the owner can launch by following one document.

---

## Phase 7: User Story 5 — Launch is one reviewed change (P3)

**Goal**: a `launch` branch with only the production switch and the `www` redirects, proposed as a draft.

**Independent test**: the `launch` diff matches contract §Launch diff; its preview stays noindex (quickstart 12).

- [X] T026 [US5] After this feature's commit, create branch `launch` from `002-netlify-hosting` and change only `netlify.toml`: production `SITE_LAUNCHED = "true"`, `PUBLIC_UMAMI_WEBSITE_ID = "<umami-website-id>"` (placeholder until the owner supplies it), and the two `[[redirects]]` (`https://tcmlearn.com/*` and `https://tcmlearn.netlify.app/*` → `https://www.tcmlearn.com/:splat`, `status = 301`, `force = true`); deploy-preview and branch-deploy blocks untouched; commit "feat: launch www.tcmlearn.com" (with the attribution line) only when the owner asks
- [X] T027 [US5] Ask the owner, then push `launch` and open a **draft** pull request `launch` → `main` with the note "Needs the Umami website ID; merge only after the domain shows HTTPS in Netlify, and after the site and hosting branches are in `main`. Owner merges."; confirm its Deploy Preview is still noindex with no Umami (quickstart 12)

**Checkpoint**: launch is one click for the owner once the domain and ID are ready.

---

## Phase 8: Polish & Cross-Cutting

- [X] T028 [P] Update `README.md`: replace the "Hosting … arrive with the hosting feature" line with a Hosting section (Netlify from `main`, Deploy Previews on pull requests, `.nvmrc`, the two build flags and how to test a launched build locally, `robots.txt`/sitemap/404, CI steps, link to `docs/launch.md`)
- [X] T029 [P] Record in `specs/001-landing-page/quickstart.md` Results that the hosting feature now adds the robots meta (pre-launch) so feature 001's "no robots meta" check no longer applies, and nothing else changed for 001
- [X] T030 Re-run feature 001's browser checks (the 51 from its quickstart, scratchpad script) on the default build to confirm no regression; the "no third-party requests" check must still pass pre-launch
- [X] T031 Add a "Results" section to [quickstart.md](quickstart.md) with the outcome of every scenario run, what is still owner-run (8–14 that need Netlify, Cloudflare, Umami), and owner follow-ups (404 copy review, Umami ID, trailing-slash result, branch protection, approval of extra CI checks); name SC-006 and SC-007 as owner-run after launch; list the 404 page (copy and 1440/320 screenshots) as needing owner approval before the site pull request leaves draft (constitution I)
- [X] T032 Mark completed tasks `[X]`; then, when the owner asks, commit on `002-netlify-hosting` (one commit, attribution line) and, per the agreed order, fast-forward `001-landing-page` to it so the site pull request carries hosting

---

## Dependencies & Execution Order

- **Setup (T001–T002)** → **Foundational (T003–T006)** → stories.
- **US1** (T007–T011): T007 any time after Setup; T008 needs T001–T007 committed (owner asks to commit and push); T009 is the owner's; T010–T011 need T009.
- **US2** (T012–T017): needs Foundational; independent of US1 locally.
- **US3** (T018–T023): needs Foundational (T005 for the 404 head); independent of US2.
- **US4** (T024–T025): independent; can be written at any point.
- **US5** (T026–T027): needs the feature committed (T032's commit) and the Netlify site name final (T009).
- **Polish**: after the stories it describes.

Practical order: Setup → Foundational → US2 → US3 → US4 → T007 → Polish T028–T031 → commit (T032) → T008–T011 (push, Netlify, previews) → US5.

## Parallel Opportunities

- T001 ∥ T002.
- US2: T013 ∥ T014 ∥ T015 after T012.
- US3: T018 ∥ T019 ∥ T021, then T020 and T022.
- US4 and T007 can be written alongside US2/US3 (different files).
- T028 ∥ T029.

## Implementation Strategy

1. **MVP (US1 + US2, both P1)**: configuration, CI and preview-only mode. This alone makes it safe to connect Netlify and review the site on Deploy Previews.
2. **US3**: crawl files and 404, needed before launch.
3. **US4 + US5**: documentation and the prepared launch change; launch itself is the owner's merge.
