# Quickstart: Validating Netlify Hosting, Preview Mode and Launch

Contracts: [hosting-config.md](contracts/hosting-config.md), [page-output.md](contracts/page-output.md).

## Prerequisites

- Node 22.23.5 (`nvm use` reads `.nvmrc`), `npm ci`.
- For browser checks: Chrome plus a throwaway Playwright script outside the repo (as in feature
  001), unless the owner approves adding test tooling.
- For scenarios 8–10: the GitHub repo connected to Netlify (owner step) and a test pull request.

## Local scenarios

1. **Gates**: `npm run check` → 0 errors; `npm run build` → 10 pages (9 + 404) plus
   `dist/sitemap.xml` and `dist/robots.txt`.
2. **Pre-launch build** (default `npm run build`): every `dist/**/*.html` has exactly one
   `<meta name="robots" content="noindex, nofollow">`; `grep -r umami dist` finds only the
   `data-umami-*` attributes, no `cloud.umami.is`.
3. **Launched build**: `SITE_LAUNCHED=true PUBLIC_UMAMI_WEBSITE_ID=test-id npm run build` →
   no robots meta anywhere; the Umami tag (with `data-domains="www.tcmlearn.com"` and
   `data-website-id="test-id"`) on the 8 content pages and not in `dist/index.html` or
   `dist/404.html`.
4. **Launched, no ID**: `SITE_LAUNCHED=true npm run build` → no robots meta, no Umami tag.
5. **Tracked links**: on `/es/` and `/en/`, the 4 links carry the event, location and lang
   attributes of [page-output.md](contracts/page-output.md); the footer link on each legal page
   carries location `footer`.
6. **Blocked analytics**: serve the launched build (`npm run preview`), block
   `cloud.umami.is` in the browser, load `/es/`, `/en/`, `/terminos`: zero page errors, all
   interactions from feature 001 still work.
7. **robots.txt, sitemap, 404**: `dist/robots.txt` matches the contract; `dist/sitemap.xml` is
   well-formed XML with 8 `<url>` entries and correct alternates (e.g. `/terminos` ↔
   `/en/terms`); `dist/404.html` has both languages and links to `/es/` and `/en/`.

## Netlify and GitHub scenarios (after the owner connects the repo)

8. **Pull request**: push the branch, open a draft pull request to `main` → the `CI / quality`
   check passes and Netlify posts a Deploy Preview link within 10 minutes (SC-001).
9. **Preview behavior**: on the Deploy Preview, `curl -sI` any page shows the four security
   headers; `/_astro/*` assets show `Cache-Control: public, max-age=31536000, immutable`;
   pages carry the noindex meta; `/does-not-exist` returns 404 with the bilingual page.
10. **Trailing slashes (R7)**: on the preview, `/terminos`, `/terminos/`, `/en/terms`, `/es`,
    `/es/` each answer 200 or one redirect to a working page. If `/terminos` redirects to
    `/terminos/`, apply the R7 fallback and repeat.
11. **No production deploy from branches**: pushing a non-`main` branch creates no production
    deploy (Netlify deploy list).

## Launch scenarios (owner, from `docs/launch.md`)

12. **Launch pull request review**: the `launch` diff only touches the production context and adds
    the two redirects; its Deploy Preview still has noindex and no analytics.
13. **After launch** (SC-006): `curl -sI https://tcmlearn.com/` and
    `curl -sI https://tcmlearn.netlify.app/` → 301 to `https://www.tcmlearn.com/`; public pages
    show the four headers and no robots meta; a test click appears in Umami; a test email to the
    domain arrives; sitemap submitted in Google Search Console.
14. **Rebuild from repo** (SC-007): a fresh Netlify site with only repo, name and domain set
    produces the same deploy (spot-check headers, flags and pages).

## Results (2026-12-07, local, branch `002-netlify-hosting`)

Node 22.23.5; headless Chrome via a throwaway Playwright + axe script outside the repo.

| # | Result | Notes |
| --- | --- | --- |
| 1 | Pass | `astro check` 0 errors; build: 10 pages plus `sitemap.xml` and `robots.txt` |
| 2 | Pass | Default build: all 10 HTML files have exactly one `noindex, nofollow`; no `cloud.umami.is` in any file |
| 3 | Pass | Launched + `test-id`: no robots meta; Umami tag (`defer`, `data-website-id="test-id"`, `data-domains="www.tcmlearn.com"`) on the 8 content pages, not on `/` or `404.html` |
| 4 | Pass | Launched without ID: no robots meta, no Umami |
| 5 | Pass | `/es/`, `/en/`: 4 tracked links each (`app_store_click`, `google_play_click`, `contact_email_click` ×2) with location and the page's lang; every legal page: footer `contact_email_click`, location `footer` |
| 6 | Pass | Umami blocked on `/es/`, `/en/`, `/terminos` (launched build): zero page errors; hero tabs still work |
| 7 | Pass | `robots.txt` matches; `sitemap.xml` well-formed, 8 URLs, `/terminos` ↔ `/en/terms` alternates; `404.html` bilingual, links to `/es/` and `/en/`, no canonical/hreflang, axe clean, no horizontal scroll at 1440 and 320 px |
| 8 | Pass | Pull request #1: `CI / quality` passes; Netlify Deploy Preview posted |
| 9 | Pass | Preview: four security headers, `/_astro/*` immutable cache, `X-Robots-Tag: noindex` from Netlify plus the meta; unknown address → 404 with the bilingual page |
| 10 | Pass after fix | `directory` format redirected `/terminos` → `/terminos/`; with `preserve`, all 8 content addresses answer 200 exactly, `/terminos/` → 301 `/terminos`, `/es` → 301 `/es/` |
| 11 | Pass | Production built only from `main` (empty), none from branches |
| 12 | Not run | `launch` branch not created yet (needs this feature committed) |
| 13–14 | Owner, after launch | SC-006 and SC-007 |

Feature 001's 51 browser checks re-run on the pre-launch build: 51/51 pass.

### Owner follow-ups

- **404 page needs approval** before the site pull request leaves draft (constitution I): new
  copy "Página no encontrada / La dirección que buscás no existe o cambió. / Ir al inicio" and
  "Page not found / The address you are looking for does not exist or has moved. / Go to the home
  page"; layout = site header, 氣 mark, two centered blocks with the site's red and dark buttons.
- **Umami website ID** for the `launch` pull request.
- **Trailing slashes** (R7) to be confirmed on the first Deploy Preview.
- **Branch protection** on `main` after the first green CI run.
- **Extra CI checks** (Playwright + axe, HTML validation, Lighthouse on a launched build): only if
  approved.
