# TCM Learn website

The marketing site for TCM Learn, the app for studying Traditional Chinese Medicine, at
`https://www.tcmlearn.com`. A static Astro site in Spanish and English, with the app's legal
pages (Privacy, Terms, Credits) in both languages.

- `/` picks the language in the browser (remembered choice, then browser preference, Spanish by
  default) and forwards to `/es/` or `/en/`.
- Legal pages: `/privacidad`, `/terminos`, `/creditos` and `/en/privacy`, `/en/terms`,
  `/en/credits`.
- Support pages (help and contact, the App Store Support URL): `/soporte` and `/en/support`.
- Also built: `/robots.txt`, `/sitemap.xml` (content pages with language alternates) and a
  bilingual `404.html`.

## Requirements

Node 22.23.5, pinned in `.nvmrc` (Astro 7 needs 22.23.4 or later). With nvm: `nvm install && nvm use`.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Subset the Chinese font, then start the dev server at http://localhost:4321 |
| `npm run check` | Type-check the project (`astro check`), including both copy dictionaries |
| `npm run build` | Subset the Chinese font, then build the static site into `dist/` |
| `npm run preview` | Serve `dist/` locally |
| `npm run fonts` | Re-subset Noto Serif TC after adding new Chinese characters |
| `npm run legal:sync -- <app repo>` | Copy the legal texts from the app repo |

## Hosting

- **Netlify** (free plan) builds from `netlify.toml`: production from `main` only, a Deploy
  Preview for every pull request. The dashboard only connects the repo, names the site
  (`tcmlearn`) and adds the domain.
- **Preview-only until launch.** Two build flags, declared in `astro.config.mjs` and set per
  Netlify context in `netlify.toml`:
  - `SITE_LAUNCHED` (default `false`): while false, every page has `noindex, nofollow`.
  - `PUBLIC_UMAMI_WEBSITE_ID` (default empty): when launched and set, landing and legal pages load
    the cookie-free Umami script (never `/` or the 404 page).
  Deploy Previews always build with both off. To test a launched build locally:
  `SITE_LAUNCHED=true PUBLIC_UMAMI_WEBSITE_ID=test-id npm run build`.
- **Launch** is the `launch` branch (production flag, Umami ID, `www` redirects), merged by the
  owner by following [docs/launch.md](docs/launch.md), which also covers the Cloudflare DNS
  records (email records are never touched).
- **CI** (`.github/workflows/ci.yml`, GitHub Actions) runs `npm ci`, `npm run check` and
  `npm run build` on every pull request and push to `main`.

## Where things live

| Path | Contents |
| --- | --- |
| `src/i18n/es.ts`, `src/i18n/en.ts` | All landing page copy. Spanish is verbatim from the approved design; English is a translation |
| `src/i18n/support.ts` | Support page copy, verbatim from the owner's document (`docs/handoff/support/`) |
| `src/components/` | Header, footer, the two interactive phones and one component per section |
| `src/scripts/` | Small browser scripts: hero phone tabs, atlas views and tour, language switch |
| `src/styles/global.css` | Global styles ported from the design |
| `src/content/legal/{es,en}/` | Legal texts, byte-identical copies of the app's (do not edit here) |
| `src/components/SiteHead.astro`, `src/config.ts` | Robots and analytics tags, driven by the build flags |
| `docs/launch.md` | Owner's launch checklist (Netlify, Cloudflare DNS, Umami, after-launch checks) |
| `docs/handoff/` | The approved design and handoff notes (read-only reference) |
| `specs/001-landing-page/`, `specs/002-netlify-hosting/` | Spec, plan, tasks and validation guide for the site and its hosting |

## Updating content

- **Landing copy**: edit `src/i18n/es.ts` and `src/i18n/en.ts` together; the shared
  `LandingContent` type makes `npm run check` fail if they drift apart. Spanish copy follows the
  approved design; changes need the owner's approval.
- **Legal texts**: change them in the app repo (`content/legal/`), then from an up-to-date
  `develop` checkout run `npm run legal:sync -- ~/path/to/tcmlearn` and commit the result. The
  script fails on `[[POR COMPLETAR: …]]` markers or mismatched versions.
- **Chinese characters**: the site ships a Noto Serif TC subset with only the characters used in
  `src/`. `npm run dev` and `npm run build` regenerate it; commit the changed files in
  `src/assets/fonts/` and `src/styles/noto-serif-tc.css`.
- **App screenshots**: re-capture with `docs/handoff/tools/capture-app-screens.py` and replace the
  files in `src/assets/`.
