# Tasks: Support Page for the App Store Review

**Input**: Design documents from `specs/003-support-page/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/support-page.md](contracts/support-page.md), [quickstart.md](quickstart.md)

**Tests**: no test tasks (not requested; CI stays check + build). Validation tasks run
[quickstart.md](quickstart.md) with a throwaway Playwright + axe script outside the repo.

**Conventions**: Node 22.23.5 (`nvm use`). Code, comments and docs in English; page copy is the
owner's verbatim Spanish and English from `docs/handoff/support/support-page-spec.md` §4.
Commit, push and merge only when the owner asks.

## Format: `[ID] [P?] [Story] Description`

---

## Phase 1: Setup

- [X] T001 Confirm the branch `003-support-page` is based on `remove-partner-placeholders` (pull request #3) and that `npm run check` and `npm run build` pass before any change (10 pages)

---

## Phase 2: Foundational (blocks US1 and US2)

- [X] T002 Add support routes to `src/i18n/routes.ts`: `export function supportPath(lang: Lang): string` returning `'/soporte'` for `es` and `'/en/support'` for `en`; extend `identify()` with a `'support'` page kind so `counterpart()` and `alternates()` pair the two (no `x-default`); append both paths to `PUBLIC_PATHS` after the legal paths (Spanish, then English); update the header comment to point to `specs/003-support-page/contracts/support-page.md`
- [X] T003 [P] Create `src/lib/inline.ts` exporting `inline(text: string): string`: HTML-escape `&`, `<`, `>`, `"` first, then convert `**x**` to `<strong>x</strong>` and `[label](url)` to `<a href="url">label</a>`; nothing else (data-model: "strings may use `**bold**` and `[text](url)` only")
- [X] T004 [P] Add to `src/i18n/types.ts`: `export type Block = { p: string } | { ul: readonly string[] }`; `export interface SupportContent` with `lang: Lang`, `meta: { title: string; description: string }`, `title`, `intro`, `contact: { heading; emailLabel; email; text; items: readonly [string, string, string] }`, `faq: { heading; items: readonly [Faq, Faq, Faq, Faq, Faq, Faq] }` where `Faq = { q: string; a: readonly Block[] }`, `company: string`, `legal: readonly [{ label: string; key: LegalKey }, { label: string; key: LegalKey }]` (import `LegalKey` as a type from `./routes`)

**Checkpoint**: `npm run check` passes.

---

## Phase 3: User Story 1 — A reviewer or user finds how to get help (P1) 🎯 MVP

**Goal**: `/soporte` and `/en/support` with the owner's copy, signed out, 200, answers visible.

**Independent test**: quickstart 2, 3 and 5 (and 8 on the Deploy Preview).

- [X] T005 [US1] Create `src/i18n/support.ts` exporting `supportEs: SupportContent` and `supportEn: SupportContent` with the owner's text copied **verbatim** from `docs/handoff/support/support-page-spec.md` §4 (Spanish and English): `meta.title` "Soporte — TCM Learn" / "Support — TCM Learn"; `meta.description` = `intro`; the 3 contact items; the 6 questions in order with answers as `p`/`ul` blocks keeping `**bold**`, the quoted in-app labels, the "›" separators and `[app.tcmlearn.com/eliminar-cuenta](https://app.tcmlearn.com/eliminar-cuenta)`; `company` with `**MaindsCode LLC**`; `legal` = Privacy (`privacidad`) then Terms (`terminos`) with the owner's labels; response time "2 días hábiles" / "2 business days" (owner Q1 = A)
- [X] T006 [P] [US1] Add an optional `description?: string` prop to `src/layouts/Legal.astro` and pass it to `Base`; nothing else changes for the legal pages
- [X] T007 [US1] Create `src/components/SupportPage.astro` (prop `s: SupportContent`): inside `<Legal lang={s.lang} title={s.meta.title} description={s.meta.description} path={supportPath(s.lang)}>` render `<h1>` title, intro `<p>`; a `<section class="support-contact">` with `<h2>` heading, `<p><strong>{emailLabel}</strong> <a href="mailto:…" data-umami-event="contact_email_click" data-umami-event-location="support" data-umami-event-lang={s.lang}>{email}</a></p>`, the text `<p>` and a `<ul>` of the 3 items; `<h2>` FAQ heading and for each item an `<h3>` plus its blocks (`<p set:html={inline(...)}>` / `<ul>` of `<li set:html>`), never `<details>`; `<hr>`; company `<p set:html={inline(company)}>`; a `<p>` with the two legal links (`legalPath(s.lang, key)`) joined by " · "; scoped styles only for `.support-contact` (light background `#fffbf8`, `1px solid #f3dada` border, 16px radius, 24px padding) — everything else from `legal.css`
- [X] T008 [P] [US1] Create `src/pages/soporte.astro` rendering `<SupportPage s={supportEs} />`
- [X] T009 [P] [US1] Create `src/pages/en/support.astro` rendering `<SupportPage s={supportEn} />`
- [X] T010 [US1] Validate quickstart 1–3 and 5: `npm run check` 0 errors; build 12 pages with `dist/soporte.html` and `dist/en/support.html`; at 1440/390/320 px the order matches the contract, all 6 answers visible, no horizontal scroll, axe clean; rendered text equals §4 word for word (script: compare each heading/paragraph/list item); email link attributes, deletion link, legal links and ES·EN switch correct; sitemap has 10 URLs with `/soporte` ↔ `/en/support`

**Checkpoint**: the support pages are complete.

---

## Phase 4: User Story 2 — Footer support link leads to the support page (P1)

**Goal**: "Soporte"/"Support" in every footer opens the support page of its language.

**Independent test**: quickstart 4.

- [X] T011 [US2] In `src/components/Footer.astro` replace the `mailto:` support link (and its `data-umami-*` attributes) with `<a href={supportPath(lang)}>{t.footer.support}</a>`; update the header comment
- [X] T012 [US2] Validate quickstart 4: footer link targets on `/es/`, `/terminos`, `/soporte`, `/`, `/404.html` → `/soporte`; on `/en/`, `/en/terms`, `/en/support` → `/en/support`; no `mailto:` left in any footer

---

## Phase 5: User Story 3 — Nothing unfinished visible to the reviewer (P1)

**Goal**: no video promises, the "coming soon" hero button, the hero phone without Práctica.

**Independent test**: quickstart 6.

- [X] T013 [P] [US3] In `src/i18n/es.ts` set `heroText` to "Manual, atlas 3D de puntos y repaso inteligente. Todo lo que necesitás para estudiar MTC, en español y en tu bolsillo."; Práctica feature `text` to "Técnicas organizadas por categoría, para aprender cómo se hace antes de hacerlo."; method step 03 to `{ n: '03', name: 'Practicar', text: 'Aprendés la técnica antes de aplicarla.' }`; `hero.primaryCta` to "Próximamente en App Store y Google Play"; remove the `practica` entry from `phoneTabs`
- [X] T014 [P] [US3] In `src/i18n/en.ts` set `heroText` to "A manual, a 3D point atlas and smart review. Everything you need to study TCM, in your pocket."; Practice feature `text` to "Techniques organized by category, so you learn how it's done before you do it."; method step 03 to `{ n: '03', name: 'Practice', text: 'Learn the technique before you apply it.' }`; `hero.primaryCta` to "Coming soon to the App Store and Google Play"; remove the `practica` entry from `phoneTabs`
- [X] T015 [US3] In `src/i18n/types.ts` make `PhoneTabKey = 'inicio' | 'manual' | 'atlas' | 'repaso'` and `phoneTabs` a 4-tuple; in `src/i18n/images.ts` drop `practica` from `PHONE_SCREENS` and its import, with a comment that `src/assets/phone-practica.webp` is kept for when practice videos ship
- [X] T016 [US3] In `src/components/HeroPhone.astro` give each tab button an explicit grid column from a slot map `{ inicio: 1, manual: 2, atlas: 3, repaso: 5 }` (inline `style="grid-column: N"`) so buttons stay over their drawn icons in the 5-column grid; column 4 (the drawn Práctica icon) has no button; update the header comment (four screens, why column 4 is empty); remove the `[data-tab='practica']` CSS rule
- [X] T017 [US3] Validate quickstart 6: no "video" (case-insensitive) in the visible text or meta description of `dist/es/index.html` and `dist/en/index.html`; no `[LINK]`, "a completar", "text to come" anywhere in `dist`; the hero button wraps cleanly at 320 px (screenshot); each of the 4 hero tabs switches to its screen and its button rect is centered over the expected fifth of the bar (columns 1, 2, 3, 5)

---

## Phase 6: Polish & Cross-Cutting

- [X] T018 [P] Update `docs/launch.md` §3: events are `contact_email_click` with `location` = `contact` or `support`; the footer link is now navigation (support page views count instead)
- [X] T019 [P] Update `specs/002-netlify-hosting/data-model.md` page kinds (add Support) and tracked links (footer link no longer tracked; support page email with location `support`), and `specs/001-landing-page/contracts/interactions.md` hero phone (4 tabs, column 4 empty) with a note "changed by feature 003"
- [X] T020 [P] Update `README.md`: list `/soporte` and `/en/support` with the other pages, and `src/i18n/support.ts` in "Where things live"
- [X] T021 Regression (quickstart 7): rebuild; feature 002 flag checks (default: noindex on all 12 pages, no Umami; launched test build: Umami on the 10 content pages incl. support, not on `/` or 404); feature 001-style browser checks adjusted for 4 hero tabs (chooser, atlas tour, reduced motion, no third-party requests, axe on landing/legal/support/404, no horizontal scroll at 320 px)
- [X] T022 Add a "Results" section to [quickstart.md](quickstart.md) and mark completed tasks `[X]`; list owner follow-ups: test email, institutions' written permission, App Store Connect Support URL, new app screenshots without the Práctica tab
- [X] T023 When the owner asks: commit on `003-support-page`, push, open a pull request to `main` (body: summary, spec link, checks, owner follow-ups, attribution line), then run quickstart 8 on its Deploy Preview (`/soporte` and `/en/support` 200 without redirect; `/soporte/` one redirect)

---

## Dependencies & Execution Order

- T001 → Foundational (T002–T004) → US1 (T005–T010) and US2 (T011–T012); US2 needs T002 only.
- US3 (T013–T017) is independent of US1/US2 (different files) and can start after T001.
- T015 must follow T013 and T014 (the tuple type changes); T016 after T015.
- Polish after the stories; T023 last.

## Parallel Opportunities

- T003 ∥ T004 (after T002 or alongside it).
- T006 ∥ T008 ∥ T009 once T005 and T007 exist (T008/T009 need T007).
- T013 ∥ T014; US3 ∥ US1.
- T018 ∥ T019 ∥ T020.

## Implementation Strategy

1. **MVP = US1 + US2**: the support pages and the footer link are what Apple asked for.
2. **US3** in the same pull request: required by the owner's document before resubmitting.
3. One pull request to `main` after #3 (or with it), reviewed on its Deploy Preview, then the
   owner sets the Support URL in App Store Connect.
