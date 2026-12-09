# Quickstart: Validating the Support Page

Contract: [contracts/support-page.md](contracts/support-page.md).

## Local

1. `npm run check` → 0 errors; `npm run build` → 12 pages (10 + 2 support), `dist/soporte.html`
   and `dist/en/support.html` exist.
2. `npm run preview`; open `/soporte` and `/en/support` at 1440, 390 and 320 px: title, contact
   block, 6 questions with visible answers, company line, legal links; no horizontal scroll;
   axe clean; text matches the owner's document word for word (compare the rendered text of each
   section with §4).
3. Links: the email opens `mailto:support@tcmlearn.com` and carries `location=support`; the
   deletion link is `https://app.tcmlearn.com/eliminar-cuenta`; Privacy/Terms go to the same
   language's pages; the footer switch goes to the counterpart.
4. Footer: on `/es/`, `/terminos`, `/soporte`, `/`, `/404.html` the footer's "Soporte" goes to
   `/soporte`; on `/en/`, `/en/terms`, `/en/support` "Support" goes to `/en/support`.
5. Sitemap: 10 URLs, `/soporte` ↔ `/en/support` alternates.
6. Landing: no "video" in `dist/es/index.html` / `dist/en/index.html` visible text or meta
   description; hero button reads the announcement and wraps cleanly at 320 px; hero phone has
   4 tabs, each still switches its screen and sits over its drawn icon (screenshot each).
7. Regression: feature 001's browser checks (adjusted for 4 hero tabs) and feature 002's flag
   checks (noindex default; Umami on content pages incl. support in a launched test build).

## On the Deploy Preview

8. `/soporte` and `/en/support` → 200 without redirect; `/soporte/` → one redirect to `/soporte`.

## Owner, before resubmitting to Apple

9. A test email to `support@tcmlearn.com` reaches someone; written permission from both
   endorsing institutions confirmed; App Store Connect › version 1.0 › Support URL =
   `https://www.tcmlearn.com/soporte`, saved.

## Results (2026-12-09, local build)

| Step | Result |
| --- | --- |
| 1 | `npm run check` 0 errors; 12 pages; `dist/soporte.html`, `dist/en/support.html` |
| 2 | Both pages at 1440/390/320: contract order, 6 visible answers, no `<details>`, no horizontal scroll, axe clean; all 25 text lines per language match §4 |
| 3 | Email `mailto:support@tcmlearn.com` with `location=support` and `lang`; deletion link `https://app.tcmlearn.com/eliminar-cuenta`; legal links and ES·EN switch to the same/counterpart language |
| 4 | Footer "Soporte"/"Support" correct on all 8 checked pages (landing, legal, support, 404 in both languages); no `mailto:` in any footer; clicking it opens `/soporte` |
| 5 | Sitemap 10 URLs with the `/soporte` ↔ `/en/support` alternates |
| 6 | No "video" on either landing page (text or meta); no `[LINK]`/"a completar"/"text to come" in `dist`; hero button wraps to two lines at 320 px; 4 hero tabs in columns 1, 2, 3, 5, each switches its screen |
| 7 | Flags: default build noindex on 12/12, no Umami; launched test build Umami on the 10 content pages only. 11 pages × 2 widths: sticky footer visible, no errors, no third-party requests, axe clean; chooser picks the language; atlas buttons work with and without reduced motion |
| 8 | Deploy Preview #4: `/soporte`, `/en/support` 200 without redirect (a request made before the deploy finished briefly returned a cached 404); `/soporte/` one 301 to `/soporte`; noindex; footer link and 10-URL sitemap |
| 9 | Owner |

Owner follow-ups before resubmitting to Apple: send a test email to `support@tcmlearn.com`;
confirm written permission from both institutions; set the Support URL in App Store Connect to
`https://www.tcmlearn.com/soporte`; re-capture the app screenshots without the Práctica tab if
they show it.
