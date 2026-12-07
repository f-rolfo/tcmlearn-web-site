# TCM Learn website

The marketing site for TCM Learn, the app for studying Traditional Chinese Medicine, at
`https://www.tcmlearn.com`. A static Astro site in Spanish and English, with the app's legal
pages (Privacy, Terms, Credits) in both languages.

- `/` picks the language in the browser (remembered choice, then browser preference, Spanish by
  default) and forwards to `/es/` or `/en/`.
- Legal pages: `/privacidad`, `/terminos`, `/creditos` and `/en/privacy`, `/en/terms`,
  `/en/credits`.
- Hosting (Netlify), CI, sitemap, `robots.txt` and the 404 page arrive with the hosting feature
  (`docs/handoff/hosting-spec-netlify.md`).

## Requirements

Node 22.23.4 or later (Astro 7's minimum). With nvm: `nvm install 22 && nvm use 22`.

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

## Where things live

| Path | Contents |
| --- | --- |
| `src/i18n/es.ts`, `src/i18n/en.ts` | All landing page copy. Spanish is verbatim from the approved design; English is a translation |
| `src/components/` | Header, footer, the two interactive phones and one component per section |
| `src/scripts/` | Small browser scripts: hero phone tabs, atlas views and tour, language switch |
| `src/styles/global.css` | Global styles ported from the design |
| `src/content/legal/{es,en}/` | Legal texts, byte-identical copies of the app's (do not edit here) |
| `docs/handoff/` | The approved design and handoff notes (read-only reference) |
| `specs/001-landing-page/` | Spec, plan, tasks and validation guide for this site |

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
