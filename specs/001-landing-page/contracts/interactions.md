# Contract: Page interactions

Behavior the visitor can observe, plus the DOM hooks the scripts rely on. Values come from the
approved design (handoff §5); the exact keyframes live in the design's `<helmet>` and are ported
unchanged.

## Hero phone (`[data-hero-phone]`)

- 322 × 662 px stack of 5 screenshots `[data-screen="<key>"]`; the visible one matches the root's
  `data-tab`. Others have `opacity: 0`; transition `opacity .35s`.
- 5 `<button type="button" data-tab-btn="<key>" aria-label="<label>">` over the tab bar
  (container `left:22px; right:22px; top:574px; height:62px`, 5 equal columns), transparent,
  with a visible focus ring. The active one has `aria-current="true"`.
- Changed by feature 003 (specs/003-support-page FR-015): 4 screens and 4 buttons (Inicio,
  Manual, Atlas, Repaso) in columns 1, 2, 3 and 5 of the drawn bar; column 4 (Práctica) has no
  button until the app has practice videos.
- Initial HTML: `data-tab="inicio"`. Click → set `data-tab`. No other action.

## Atlas phone (`[data-atlas-phone]`)

- 360 px wide, `aspect-ratio: 644 / 1324`, 6 screenshots `[data-shot="<mode>-<sex>"]`, visible one
  matches `data-mode` + `data-sex`; transition `opacity .6s`.
- Controls: `role="group"` "Vista" with buttons `data-mode-btn` = liso | rx | org, and
  `role="group"` "Cuerpo" with `data-sex-btn` = f | m; selected button has `aria-pressed="true"`
  (Vista selected: white bg, dark text; Cuerpo selected: `#C8352B` bg).
- Initial HTML: `data-mode="liso" data-sex="m"`.
- Tour: if reduced motion is not requested, every 7.2 s: liso → rx → org → liso; on each arrival at
  liso, flip sex. First click on any `data-mode-btn` stops the tour permanently. Clicks on
  `data-sex-btn` change sex and do not stop the tour.

## Point-tap demo (`[data-demo]` inside the atlas phone)

- Shown only when `data-mode="liso"`; hidden (`display:none`) otherwise.
- Every time the mode becomes liso, the demo restarts at 0 % (class removed, reflow, re-added).
- 7 s infinite loop. Point at `left: 50%`, `top: 34.7%` (m) / `35.2%` (f).
- Elements and keyframes (from the design): finger 40 px (`fing`), ripple 26 px `#C8352B`
  (`rip`), selection ring 15 px `#C8352B` with 18 % fill (`selm`), sheet image
  `phone-sheet-vc17.webp` at `left: 6.83%; top: 54.5%; width: 85.7%` (`card`).
- `aria-hidden="true"` (decorative; the static screenshot alt describes the screen).

## Hero background words

- 18 `<span aria-hidden="true">` at the design's `x`/`y` %, white with alpha .05–.09, never
  rotated, `animation: drift <dur> ease-in-out <delay> infinite alternate`.

## Scroll reveal

- `.rv` elements: `@supports (animation-timeline: view())` → `animation: rv linear both;
  animation-timeline: view(); animation-range: entry 0% entry 60%`. No JS fallback.

## Language switch

- Footer link `[data-lang-switch="<target>"]` with a real `href` (see
  [routes.md](routes.md)). On click, save `localStorage['tcmlearn-lang'] = <target>` and append
  `location.hash` to the href. Storage errors are ignored; the link still navigates.

## Global

- `@media (prefers-reduced-motion: reduce) { * { animation: none !important } }`.
- No console errors with JavaScript enabled; with JavaScript disabled every link works and the
  phones show their initial states.

## Section reveal (added 2026-12-09, owner choice "desde los costados")

- Every `.rv` block on the landing page (section intros, cards, both phones, the endorsement
  strip, the contact block) is hidden until it enters the screen, then fades in once over 0.8 s:
  blocks on the left half slide in 70 px from the left, blocks on the right half from the right,
  blocks wider than 70% of the screen rise 36 px. Blocks entering together follow each other by
  80 ms. Code: `src/scripts/reveal.ts`, CSS in `src/styles/global.css`, head script in
  `src/components/LandingPage.astro`.
- Menu links scroll smoothly to their section.
- Reduced motion, no JavaScript, or a reveal script that never runs (3 s safety): everything is
  shown at once, no smooth scrolling. Legal, support, chooser and 404 pages have no reveal.

## Current section in the header (added 2026-12-10, owner request)

- The header menu link of the section the visitor is in turns red with a red underline and has
  `aria-current="true"`. A section becomes current when its top passes 40% of the screen height
  (300 px at most, so short sections are not skipped on tall screens).
- Aval and Para quién have no menu link, so the previous link stays lit. The hero and the contact
  block light none. The menu is hidden at 900 px and below, so nothing shows there.
- Landing page only. Code: `src/scripts/nav-current.ts`, styles in `src/components/Header.astro`.
