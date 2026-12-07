# Quickstart: build and validate the landing page

**Feature**: [spec.md](spec.md) · **Contracts**: [routes](contracts/routes.md),
[interactions](contracts/interactions.md)

## Prerequisites

- Node ≥ 22.23.4 (Astro 7's minimum). `node -v` on this machine shows 22.22.0, so upgrade first,
  e.g. `brew upgrade node@22` or `nvm install 22`.
- The app repo `f-rolfo/tcmlearn`, checked out and up to date on `develop` (the local checkout at
  `~/Documents/Claude/Projects/TCMLearn/tcmlearn` is 119 commits behind: `git pull` first).
- The reference design: the claude.ai design link in the handoff (private to the owner).

## Setup and build

```sh
npm install
npm run legal:sync -- ~/Documents/Claude/Projects/TCMLearn/tcmlearn   # copies content/legal
npm run check      # astro check: types, including both language dictionaries
npm run build      # static output in dist/
npm run preview    # serves dist/ at http://localhost:4321
```

Expected: `check` and `build` finish with no errors; `legal:sync` reports 6 files copied and no
`[[POR COMPLETAR:` markers. `dist/` contains every built file listed in
[contracts/routes.md](contracts/routes.md).

## Validation scenarios

| # | Scenario | Steps | Expected |
| --- | --- | --- | --- |
| 1 | Language chooser (US5, SC-009) | Open `/` with the browser in English, then in Spanish, then in French. Then open `/#atlas`. | English → `/en/`; Spanish and French → `/es/`; `/#atlas` lands on the atlas section. |
| 2 | Remembered choice | On `/es/`, click "ES · EN" → English; open `/` again. | Goes to `/en/` even with a Spanish browser. |
| 3 | No-JS root | Disable JavaScript, open `/`. | Redirects to `/es/`; links to both languages visible. |
| 4 | Design fidelity (SC-001) | Compare `/es/` with the design at 1440 px and 390 px. | Same copy, order, colors and layout. |
| 5 | Nav and CTAs (SC-002) | Click each nav item, "Hablemos", "Descargar la app", "Ver el atlas 3D", "Pedir una demo", both email links. | Each lands on the target in [routes.md](contracts/routes.md); mail client opens for support@tcmlearn.com. |
| 6 | Hero phone (US2) | Click the 5 tab areas; then Tab to them with the keyboard and press Enter. | Screen changes each time; focus ring visible. |
| 7 | Atlas tour (US2) | Wait 30 s without clicking; then click "Rayos X"; wait 15 s; click "Femenino". | Tour cycles liso → rx → org → liso with body flipping on liso; after "Rayos X" it stops; "Femenino" switches body. |
| 8 | Point demo (US2) | Select Liso; watch 2 loops; switch to Órganos, back to Liso. | Finger, ripple, ring, sheet in order every 7 s; hidden in Órganos; restarts from the start on return. |
| 9 | Reduced motion (SC-006) | Enable "Reduce motion" in the OS; reload. | Nothing animates; tour does not run; all content visible. |
| 10 | Narrow phone (SC-008) | DevTools, 320 px wide, scroll all of `/es/` and `/en/` and a legal page. | No horizontal scroll; institution names wrap as whole names. |
| 11 | Privacy (SC-007) | DevTools → Network (disable cache) and Application → Cookies; load `/es/`. | All requests to the site's own origin; zero cookies. |
| 12 | Accessibility (SC-005) | `npx lighthouse http://localhost:4321/es/ --only-categories=accessibility --view` (and `/en/`). | No failing audits of critical/serious impact; score ≥ 95. |
| 13 | Legal pages (SC-010) | Open the six legal paths; click their internal links and the language switch. | Text matches the app's Markdown; links stay in the same language; switch goes to the counterpart. |
| 14 | English parity (US5) | Scroll `/en/` next to `/es/`. | Same sections, images and interactions; all copy and image alt text in English; `<html lang="en">`. |
| 15 | No-JS page | Disable JavaScript, open `/es/`. | All content visible; hero shows Inicio, atlas shows Liso / Masculino; all links work. |
| 16 | Load speed and stability (SC-004) | `npx lighthouse http://localhost:4321/es/ --only-categories=performance --view` (mobile emulation, the default), and `/en/`. | First contentful paint (the hero headline) ≤ 2 s, layout shift (CLS) ≤ 0.1; record the scores. |

## Results (2026-12-07, branch `001-landing-page`)

Run on a fresh `npm run build && npm run preview`, Node 22.23.5, Chrome (headless, via a
throwaway Playwright script outside the repo), Lighthouse 12 (mobile emulation).

| # | Result | Notes |
| --- | --- | --- |
| 1 | Pass | en-US → `/en/`; es-AR and fr-FR → `/es/`; `/#atlas` → `/en/#atlas` |
| 2 | Pass | Footer switch keeps the section (`/es/#metodo` → `/en/#metodo`); `/` then honors the choice |
| 3 | Pass | No-JS `/` refreshes to `/es/` |
| 4 | Pass (by eye) | Screenshots at 1440, 390 and 320 px reviewed against the design markup. Final side-by-side with the live design is for the owner |
| 5 | Pass | All in-page targets exist; Hablemos/Pedir una demo → `#contacto`, Descargar → `#descargar`, Ver el atlas → `#atlas`; 2 support mailto links |
| 6 | Pass | 5 tabs switch screens; `aria-current` follows |
| 7 | Pass | Tour liso-m → rx-m → org-m → liso-f → rx-f; body pick keeps it; view pick stops it for good |
| 8 | Pass | Demo only in Liso; restarts on return; female point position applied |
| 9 | Pass | Reduced motion: 0 animated elements, no tour, all `.rv` content visible |
| 10 | Pass | No horizontal scroll at 320 px on landing and legal pages. Fixed during the run: institution names wrap between words below 560 px (they were clipped), hero phone scales to 90 % below 360 px |
| 11 | Pass | Zero third-party requests, zero cookies, zero console errors |
| 12 | Pass | Lighthouse accessibility 100 on `/es/` and `/en/`; axe: no critical/serious issues on `/es/`, `/en/`, `/terminos`, `/en/privacy` |
| 13 | Pass | 6 legal pages return 200; internal links stay in their language; switch goes to the counterpart; files byte-identical to app `develop` (6087782b) |
| 14 | Pass | `/en/` has `lang="en"` and the same 10 sections in the same order |
| 15 | Pass | JS disabled: hero shows Inicio, atlas Liso / Masculino |
| 16 | Pass | FCP 1.8 s, LCP 2.3 s, CLS ≤ 0.021, performance 97 (after subsetting the Chinese font; it was FCP 6.5–7.5 s) |

Not run here: Safari (macOS/iOS) and Firefox passes of scenarios 5–10 and 13 (T049), and the
"find download/contact within 10 s" first-visitor check (SC-003). Both need a person.

### Owner follow-ups

- **English copy**: review `src/i18n/en.ts` (translated here; app terms follow the app's English UI).
- **Page title**: the design's own `<title>` is used ("TCM Learn — Medicina China para estudiar
  en serio"); the meta description is the hero paragraph (not in the design).
- **Store addresses**: the Terms say Privacy is at `https://app.tcmlearn.com/privacidad` (the app's
  web build). Decide which address goes in the store listings: `app.tcmlearn.com/…` or
  `www.tcmlearn.com/…` (this site).
- **Credits**: synced from `develop`, which does not yet include branch `154-auriculotherapy-atlas`'s
  ear-model credit; re-run `npm run legal:sync` after it merges.
- **VC17 point position**, **store URLs**, **partner texts**, **repaso screenshot bug**: unchanged,
  shipped as designed.
- **Design departures at narrow widths**: institution names wrap below 560 px; hero phone at 90 %
  below 360 px; keyboard focus rings added.
- **Test suite**: the Playwright + axe checks used here could become `npm test` if approved (R10).

### Note from feature 002 (hosting)

Feature 002 adds `<meta name="robots" content="noindex, nofollow">` to every page until launch
and the Umami script on launched content pages; this changes nothing else for feature 001.
All 51 checks above were re-run on the pre-launch build after feature 002 (2026-12-07): 51/51
pass, still zero third-party requests and zero cookies.
