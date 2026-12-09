# Research: Support Page for the App Store Review

No open clarifications; owner answers are recorded in [spec.md](spec.md).

## R1. Copy as typed data, not Markdown

- **Decision**: `src/i18n/support.ts` exports `supportEs` and `supportEn` of type `SupportContent`
  (see [data-model.md](data-model.md)). Answers are arrays of blocks (`{ p }` or `{ ul }`); inline
  bold and links use a tiny formatter (`src/lib/inline.ts`) that escapes HTML first and then turns
  `**x**` into `<strong>` and `[x](url)` into `<a>`.
- **Rationale**: the contact email needs tracking attributes (FR-009), which Markdown cannot carry
  without a custom plugin; a typed object makes `astro check` fail if the two languages drift
  (same pattern as `LandingContent`); the content is short and fixed.
- **Alternatives**: Markdown files with the legal-page pipeline (no per-link attributes; the
  Sätteri plugin API for HTML properties is unverified); a content collection with front matter
  per question (more files, no gain).

## R2. Reuse the document layout

- **Decision**: render the support page inside `src/layouts/Legal.astro` (header, `legal-prose`
  column, sticky footer, `page-fill`), adding an optional `description` prop passed to `Base`.
  The title "Soporte — TCM Learn" already contains "TCM Learn", so the layout's
  " | TCM Learn" suffix is not added.
- **Rationale**: the spec asks for the same header, footer and style as the rest of the site; the
  legal pages are the closest existing page type and already pass the accessibility checks.
- **Small additions in `SupportPage.astro`**: a contact card (light background, rounded) around
  the contact block, and a top rule before the company line; everything else uses `legal.css`.

## R3. Routes

- **Decision**: add a `support` page key to `src/i18n/routes.ts`: `supportPath('es') = '/soporte'`,
  `supportPath('en') = '/en/support'`; `identify()` recognizes both, so `counterpart()` and
  `alternates()` pair them; `PUBLIC_PATHS` appends them (sitemap grows to 10 URLs).
- **Rationale**: single source of truth for addresses (feature 001 contract), and the footer
  switch and sitemap work without special cases.
- **Addresses**: with `build.format: 'preserve'` (feature 002 R7), `soporte.astro` →
  `soporte.html` and `en/support.astro` → `en/support.html`, served at the slash-less address
  with 200; the slash variants redirect once (verified pattern on Netlify for `/terminos`).

## R4. Footer support link

- **Decision**: the footer's "Soporte"/"Support" link points to `supportPath(lang)`; it no longer
  carries tracking attributes (it is navigation; the support page view is counted instead). The
  chooser and 404 page (Spanish) link to `/soporte`.
- **Consequence**: the `contact_email_click` events with location `footer` disappear; the support
  page's email link adds location `support`. `docs/launch.md` §3 and feature 002's data model are
  updated.

## R5. Hero phone without the Práctica screen

- **Decision**: remove `practica` from `phoneTabs` (both languages), from `PhoneTabKey` and from
  `PHONE_SCREENS`. Keep the tab buttons over their drawn icons by giving each button an explicit
  grid column from a fixed slot map (`inicio: 1, manual: 2, atlas: 3, repaso: 5`) in the existing
  5-column grid; column 4 (the drawn "Práctica" icon) has no button.
- **Rationale**: the app's tab bar is drawn inside every screenshot; removing a button from a
  5-column auto-placed grid would shift "Repaso" under the "Práctica" icon. The drawn icon stays
  visible but inert until new screenshots are captured (owner follow-up, spec FR-015).
- **Asset**: `src/assets/phone-practica.webp` stays in the repo (unused, not bundled) for when
  the videos arrive; a comment in `src/i18n/images.ts` records it (the handoff folder is
  read-only).

## R6. Copy changes on the landing pages

- **Hero paragraph** (also the meta description): ES "Manual, atlas 3D de puntos y repaso
  inteligente. Todo lo que necesitás para estudiar MTC, en español y en tu bolsillo." EN "A
  manual, a 3D point atlas and smart review. Everything you need to study TCM, in your pocket."
- **Práctica card**: ES "Técnicas organizadas por categoría, para aprender cómo se hace antes de
  hacerlo." EN "Techniques organized by category, so you learn how it's done before you do it."
- **Method step 03**: ES "Practicar" / "Aprendés la técnica antes de aplicarla." EN "Practice" /
  "Learn the technique before you apply it."
- **Hero primary button**: ES "Próximamente en App Store y Google Play", EN "Coming soon to the
  App Store and Google Play"; still `href="#descargar"`. The label is longer than "Descargar la
  app"; check it wraps cleanly at 320 px.
- **Unchanged**: the Contacto text "Disponible próximamente en App Store y Google Play…" (already
  consistent).
