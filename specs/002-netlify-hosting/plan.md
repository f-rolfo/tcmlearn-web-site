# Implementation Plan: Netlify Hosting, Preview Mode and Launch

**Branch**: `002-netlify-hosting` (from `001-landing-page`) | **Date**: 2026-12-07 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/002-netlify-hosting/spec.md`

## Summary

Make the feature 001 site hostable on Netlify's free plan with all configuration in the repo:
a `netlify.toml` (build, headers, per-context flags, no redirects yet), two typed build-time
flags (`SITE_LAUNCHED`, `PUBLIC_UMAMI_WEBSITE_ID`) that drive a `noindex, nofollow` meta and the
Umami script in the shared layout, tracking attributes on the support-email and store links, a
`robots.txt`, a hand-written sitemap endpoint (the official integration cannot pair `/terminos`
with `/en/terms`), a bilingual 404 page, a GitHub Actions CI (install, `astro check`, build), the
owner's launch checklist `docs/launch.md` for Cloudflare + Google Workspace, and a prepared
`launch` branch with the production flag, the Umami ID placeholder and the `www` redirects.
The design approach follows the MaindsCode site the hosting spec was copied from, with the
`data-domains` inconsistency fixed.

## Technical Context

**Language/Version**: TypeScript (strict) in Astro 7.4 components; Node 22.23.5 pinned in a new
`.nvmrc` read by both Netlify and GitHub Actions

**Primary Dependencies**: none new. Astro's built-in `astro:env` (`envField`) for the flags;
the sitemap is a static endpoint over the existing `src/i18n/routes.ts` helpers (research R3)

**Storage**: N/A (static files)

**Testing**: `npm run check` + `npm run build` in CI (constitution gate). Behavior checks are
scripted in [quickstart.md](quickstart.md) and run by hand against local builds and the first
Deploy Preview; browser test tooling only with owner approval (open follow-up from feature 001)

**Target Platform**: Netlify free plan (static hosting, Deploy Previews), GitHub Actions
`ubuntu-latest`, DNS at Cloudflare

**Project Type**: static website (hosting and build configuration on top of feature 001)

**Performance Goals**: unchanged from feature 001 (FCP ≤ 2 s on mobile emulation); the Umami
script is `defer`red and only on launched content pages

**Constraints**: no Netlify Functions, Forms, Edge Functions or language redirects; no cookies;
the only third-party request is Umami, only on launched production content pages; email DNS
records are never touched; CI has no placeholder steps

**Scale/Scope**: 9 built pages + 404; 2 build flags; 3 tracked link kinds (4 link instances per
language); 1 CI workflow; 1 launch document; 1 prepared launch branch

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle / rule | Status | How the plan complies |
| --- | --- | --- |
| I. Design Fidelity | ✅ | No content or design change. The 404 page is new; it reuses the site's header style, colors and fonts, with copy taken from existing strings where possible and listed for owner review |
| II. Static and Private by Default | ✅ | No cookies; Umami (the constitution's single allowed exception) loads only when `SITE_LAUNCHED` and an ID are set, only on content pages, `defer`, and the page works if it is blocked |
| III. Accessible and Motion-Respectful | ✅ | 404 page has a heading, `lang`, visible links and focus styles from `global.css`; tracking attributes do not change semantics |
| IV. Bilingual Site, English Repository | ✅ | 404 page in both languages; all files, comments and docs in English |
| V. Configuration in the Repo, Preview Before Launch | ✅ | `netlify.toml`, `.nvmrc`, `astro.config.mjs` hold everything; production stays `SITE_LAUNCHED=false`; previews forced to false; launch is the separate `launch` branch merged only by the owner; DNS steps keep MX/SPF/DKIM/DMARC/TXT untouched and records "DNS only" |
| Technology constraints (Netlify free plan, `www` canonical, no functions) | ✅ | Static output only; `www` redirects added only on the `launch` branch |
| Workflow gates (CI = `astro check` + build; extra checks only if approved) | ✅ | CI runs exactly install, check, build; no test, lint or Lighthouse steps |

No violations; Complexity Tracking is empty.

**Post-design re-check (after Phase 1)**: still passes. The design adds no runtime dependency, no
third-party resource outside the launched Umami case, and nothing in the dashboard beyond
connect, name and domain.

## Project Structure

### Documentation (this feature)

```text
specs/002-netlify-hosting/
├── plan.md              # This file
├── research.md          # Phase 0: decisions R1–R9
├── data-model.md        # Phase 1: build flags, page kinds, tracked links, DNS plan, launch change
├── quickstart.md        # Phase 1: validation scenarios
├── contracts/
│   ├── hosting-config.md     # netlify.toml, .nvmrc, CI, launch diff
│   └── page-output.md        # robots meta, Umami tag, tracking attributes, robots.txt, sitemap, 404
├── checklists/requirements.md
└── tasks.md             # Phase 2 (/speckit-tasks)
```

### Source Code (repository root)

```text
netlify.toml                      # NEW: build, per-context flags, headers (no redirects pre-launch)
.nvmrc                            # NEW: 22.23.5, used by Netlify and CI
.github/workflows/ci.yml          # NEW: npm ci → npm run check → npm run build
astro.config.mjs                  # + env schema: SITE_LAUNCHED (boolean, false), PUBLIC_UMAMI_WEBSITE_ID (string, '')
public/
└── robots.txt                    # NEW: allow all, sitemap on www
src/
├── config.ts                     # NEW: re-exports the two flags from astro:env/server
├── i18n/
│   ├── routes.ts                 # + PUBLIC_PATHS list used by the sitemap
│   ├── types.ts / es.ts / en.ts  # + notFound strings (404 page)
├── layouts/
│   └── Base.astro                # + uses SiteHead (analytics on) inside <head>
├── components/
│   ├── Footer.astro              # + tracking attributes on the support link (location "footer")
│   ├── SiteHead.astro            # NEW: robots meta + Umami tag, shared by Base and the chooser
│   └── sections/Contacto.astro   # + tracking attributes on App Store, Google Play, support link (location "contact")
└── pages/
    ├── index.astro               # + SiteHead with analytics off (chooser)
    ├── 404.astro                 # NEW: bilingual not-found page, analytics off
    └── sitemap.xml.ts            # NEW: static endpoint, 8 URLs with xhtml:link alternates
docs/
└── launch.md                     # NEW: owner's launch checklist (Cloudflare + Google Workspace)
README.md                         # + hosting, flags and launch pointers
```

Outside this branch: a `launch` branch (from this one) that changes only `netlify.toml`
([contracts/hosting-config.md](contracts/hosting-config.md) §Launch diff), opened as a draft
pull request until the Umami ID exists.

**Structure Decision**: same single Astro project as feature 001. Hosting files sit at the repo
root where Netlify and GitHub expect them. The robots/analytics head logic lives in one small
component (`SiteHead.astro`) because the chooser page does not use `Base.astro`.

## Complexity Tracking

No constitution violations to justify.
