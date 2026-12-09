# Implementation Plan: Support Page for the App Store Review

**Branch**: `003-support-page` (from `remove-partner-placeholders`, pull request #3) | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/003-support-page/spec.md`

## Summary

Add `/soporte` and `/en/support` as a new public page kind ("support") next to landing and
legal pages: the owner's verbatim copy as a typed `SupportContent` object per language, rendered
by one `SupportPage.astro` component inside the existing document layout (`Legal.astro`, renamed
in role to "document page": header, prose column, sticky footer). Routes, hreflang pairs and the
sitemap learn the new page through `src/i18n/routes.ts`. The footer's support link becomes a
link to the support page of its language. Landing copy loses every video mention (hero
paragraph and meta description, Práctica card, method step 03), the hero button becomes the
"coming soon" announcement, and the hero phone drops its Práctica screen while the remaining
four buttons stay aligned over the screenshot's drawn tab bar.

## Technical Context

**Language/Version**: TypeScript (strict) in Astro 7.4 components; Node 22.23.5 (`.nvmrc`)

**Primary Dependencies**: none new

**Storage**: N/A (static pages)

**Testing**: `npm run check` + `npm run build` (CI gate); behavior checks from
[quickstart.md](quickstart.md) with a throwaway Playwright + axe script outside the repo, as in
features 001 and 002

**Target Platform**: Netlify static hosting at `https://www.tcmlearn.com` (pre-launch: noindex)

**Project Type**: static website (new page kind + copy changes)

**Performance Goals**: same as the rest of the site (text-only page, no images or scripts beyond
the shared footer language switch)

**Constraints**: copy verbatim from `docs/handoff/support/support-page-spec.md` §4; answers always
visible; canonical addresses answer 200 without a redirect (build format `preserve` from
feature 002 already gives `soporte.html`, `en/support.html`); no new third-party resources

**Scale/Scope**: 2 new pages, 1 new content type, ~8 edited files

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle / rule | Status | How the plan complies |
| --- | --- | --- |
| I. Design Fidelity | ✅ | Copy changes, the support page and the hero phone change are all owner-requested or owner-approved (2026-12-09, spec Q1–Q3, FR-013–FR-015); the support page reuses the approved legal-page look; Spanish copy is the owner's verbatim text |
| II. Static and Private by Default | ✅ | Static pages, no new third-party requests; Umami only after launch via the existing `SiteHead` |
| III. Accessible and Motion-Respectful | ✅ | Real headings (h1, h2, h3), lists and links; no collapsed content; the hero phone's remaining buttons keep their labels and `aria-current` |
| IV. Bilingual Site, English Repository | ✅ | Both languages with hreflang pairs; code, comments and docs in English |
| V. Configuration in the Repo, Preview Before Launch | ✅ | No hosting change; the pages inherit noindex until launch and are reviewed on the pull request's Deploy Preview |
| Workflow gates | ✅ | CI unchanged (check + build); manual checks scripted outside the repo |

No violations.

**Post-design re-check**: still passes; the design adds no dependency and no runtime script.

## Project Structure

### Documentation (this feature)

```text
specs/003-support-page/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── support-page.md
├── checklists/requirements.md
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── i18n/
│   ├── types.ts              # + SupportContent, Block; PhoneTabKey drops 'practica'
│   ├── support.ts            # NEW: supportEs / supportEn, the owner's verbatim copy
│   ├── routes.ts             # + support paths ('/soporte', '/en/support'); identify/counterpart/PUBLIC_PATHS learn them
│   ├── es.ts / en.ts         # hero text, Práctica card, method step 03, primaryCta, phoneTabs (4), footer label kept
│   └── images.ts             # PHONE_SCREENS without 'practica'
├── lib/
│   └── inline.ts             # NEW: tiny inline formatter (**bold**, [text](url)) with HTML escaping
├── layouts/
│   └── Legal.astro           # + optional description prop (used by the support page)
├── components/
│   ├── SupportPage.astro     # NEW: renders a SupportContent (h1, intro, contact, FAQ, company line, legal links)
│   ├── Footer.astro          # support link → support page of the language (no mailto)
│   └── HeroPhone.astro       # each button placed in its own grid column so the 4 remaining tabs stay over their drawn icons
└── pages/
    ├── soporte.astro         # NEW
    └── en/support.astro      # NEW
docs/handoff/support/support-page-spec.md   # owner's source document (read-only reference)
```

**Structure Decision**: same single Astro project. Support copy lives next to the other copy in
`src/i18n/` as typed data (not Markdown) so the contact email can carry tracking attributes and
the FAQ structure is checked by `astro check`.

## Complexity Tracking

No constitution violations to justify.
