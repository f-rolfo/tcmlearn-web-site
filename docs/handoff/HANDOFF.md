# TCM Learn website — handoff for Claude Code

Written 2026-12-07 from the design session in claude.ai. Owner: Facu (MaindsCode).

This package has everything needed to (1) build the TCM Learn marketing site in the
empty repo `f-rolfo/tcmlearn-web-site`, then (2) apply the hosting spec
(`hosting-spec-netlify.md`, Netlify free plan, copied from the www.maindscode.com setup).

## 1. What is in this package

| Path | What it is |
| --- | --- |
| `design/Main.dc.html` | The approved design, exactly as published in the claude.ai design canvas. Single page. See §4 for how to read the format. |
| `design/Main.dc.local.html` | Same file with every `/_blob/<id>` image URL rewritten to `../assets/<name>`. Use this one as the source. |
| `design/canvas.json` | Canvas index (page frame 1440 × 6800). Not needed for the build. |
| `assets/` | All images the page uses (WebP, SVG). `ASSET-MAP.txt` maps canvas blob ids to file names. |
| `tools/capture-app-screens.py` | Playwright script that re-captures the real app screens from the app prototype, if the app UI changes. |

Live design (reference only, private to Facu): https://claude.ai/artifact/LEjkwJFXmf3Z6MnTsd8jp6

## 2. Order of work

1. **Site PR**: build the page in Astro (same stack as MaindsCode) as a fully static site. Do not change content or design; port it.
2. **Hosting PR**: follow `hosting-spec-netlify.md` with the inputs in §6.
3. **Launch PR**: branch `launch`, opened but not merged (spec §6).

Rules from Facu that apply here: everything in the repo (code, comments, commits, branch names, PRs, docs) is written in **English**; the website copy stays in **Spanish**. Ask Facu before producing any final packaged deliverable.

## 3. Site content and design (the port must match this)

One page, `lang="es"`, max content width 1200 px, 32 px side padding. Sections in order:

| # | id | Background | Content |
| --- | --- | --- | --- |
| Header | — | white 92 % + blur, sticky | 氣 logo tile (red gradient square) + "TCM Learn"; nav: Atlas 3D, La app, Contenido, Método, Instituciones, Nosotros; button "Hablemos" → #contacto |
| Hero | `inicio` | burgundy gradient `150deg, #9E1B24 → #86141E → #5E0B14` | All text white. Eyebrow "Acupuntura · Moxibustión · Fitoterapia · Auriculoterapia"; H1 "El contenido más completo de MTC en un solo lugar."; paragraph; two ✓ items; buttons "Descargar la app" (white, text `#86141E`) and "Ver el atlas 3D" (white outline); hint "Tocá las pestañas del celular para recorrer la app →". Right: **navigable phone** (§5.1). Background: 18 floating words (§5.4). |
| Atlas | `atlas` | dark `180deg, #1C0A0F → #2A0D15` | 2 columns. Left: eyebrow "El atlas 3D", H2 **"Atlas 3D interactivo completo"**, paragraph, "Vista" pill group (Liso / Rayos X / Órganos), "Cuerpo" pill group (Femenino / Masculino). Right: phone with the real atlas screens + point-tap demo (§5.2, §5.3). |
| Aval | — | white, 24 px padding | One row: "AVALADO POR", IAMTC logo (56 px) + "Instituto Americano de Medicina Tradicional China", 1 px divider, Fundación logo + "Fundación Cultural Tradicional China". Names `white-space: nowrap`; row wraps on phones. |
| 01 La app | `app` | white | Eyebrow "01 — La app", H2 "Una formación completa.", subtitle "La más innovadora manera de aprender." 2×2 cards Manual / Atlas 3D / Práctica / Repaso, **all in the Manual red** (`#E11D48` icon tile, `#FFF1F2` bg, `#FECDD3` border); big faded Chinese char top-right of each card. |
| 02 Contenido | `contenido` | same burgundy gradient as hero | Left: eyebrow "02 — Contenido" (white), H2 "De la teoría a la práctica." (white), subtitle "Cada disciplina con el mismo nivel de detalle, avalado por profesionales." (white). Right: 4 white cards, each a **red `#C8352B` box with the Chinese characters** (72×64) + name (dark ink) + description, text **vertically centered with the box**. Acupuntura 針灸, Auriculoterapia 耳針, Moxibustión 艾灸, Fitoterapia 中藥. |
| 03 Para quién | `para-quien` | white | Eyebrow "03 — Para quién", H2 "Una app para toda la comunidad de MTC." 4 cards with a 4 px top border, **all `#E11D48`**: Estudiantes, Profesores, Instituciones, Autodidactas. |
| 04 Método | `metodo` | dark, same as Atlas | Eyebrow "04 — Método" and H2 "Cómo se estudia con TCM Learn." in white. 4 white cards; numbers /01–/04 in `#C8352B`; step names in dark ink: Leer, Ubicar, Ver, Repasar. |
| 05 Instituciones | `instituciones` | `135deg, #9F1239 → #6B0F1F → #3B0A14` | Eyebrow, H2 "Tu escuela, tu espacio propio.", paragraph — all white. Button "Pedir una demo". Right: 4 glass rows with ✓. |
| 06 Quiénes somos | `nosotros` | white | Left: MaindsCode horizontal logo (88 px tall) with the subtitle "Software · Inteligencia artificial · Cloud" **centered under the logo** in `#2563D8` (the logo's "ai" blue). Right: two paragraphs about MaindsCode. Below: "Una alianza para la Medicina China" + paragraph; then two partner cards (logo + name) each with a dashed placeholder "[Presentación … — texto a completar]". |
| Contacto | `contacto` | `160deg, #FFF1F2 → #FFF7ED → #ECFDF5` | Big 氣 in solid `#C8352B` (anchor `#descargar`), H2 "Empezá a estudiar hoy.", text in `#1C1917`, buttons "App Store — [LINK]", "Google Play — [LINK]", mailto `support@tcmlearn.com`. |
| Footer | — | `#16070B`, **thin** (14 px padding, 13 px text) | Small 氣 in `#E0473B` + "© 2026 TCM Learn"; links Privacidad, Términos, Soporte (mailto), "ES · EN". |

Exact copy for every card and paragraph is in `design/Main.dc.local.html` (markup and the `renderVals()` data arrays at the bottom). Copy it verbatim.

**Type**: Space Grotesk (headings, 500/600/700), Inter (body), Noto Serif TC (Chinese, 400/600/900), from Google Fonts in the design. Self-hosting them (e.g. `@fontsource`) is fine and keeps the site cookie-free; the look must not change.

**Section eyebrow style**: 13 px, 600, letter-spacing 0.14em, uppercase.

**Gotcha already fixed once**: sections with a dark/burgundy background set `color: #fff` on the section, so any text inside **white cards** must set its own dark color (`#1C1917`), or it disappears.

## 4. Reading the design file format

`Main.dc.html` is a "Design Component" file, not plain HTML:

- `<helmet><style>…</style></helmet>` holds the global CSS (classes `.wrap .h .zh .eb .btn .g2 .g4 .card .rv .blob .dm .tab`, all keyframes, the `@media (max-width:900px)` rules). Port it as the page stylesheet.
- `{{ name }}` holes read from `renderVals()` in the `<script type="text/x-dc">` class at the bottom. That class holds the **data** (tiles, features, areas, audiences, steps, inst, bgWords, image maps) and the **state** (`tab`, `mode`, `sex`, `pt`, `auto`).
- `<sc-for list="{{items}}" as="x">` = loop; `<sc-if value="{{cond}}">` = conditional.
- `onClick="{{fn}}"` binds handlers returned by `renderVals()`.

In Astro: render the static lists at build time (`.map()` in the `.astro` file) and replace the state logic with a small vanilla script (§5). Unused leftovers in the data (`marquee`, `tabletShots` naming, `modes` dropdown bits, `tiles`, `merList`, `videos`, `decks`, `dots`, SVG body paths) can be dropped; only what is rendered matters.

## 5. Interactions (vanilla JS, no framework runtime needed)

### 5.1 Hero phone (navigable)
- 322 × 662 px stack of 5 real screenshots (`phone-inicio/manual/atlas/practica/repaso.webp`), absolutely positioned; only the active one has `opacity: 1`, others 0, `transition: opacity .35s`.
- 5 transparent `<button aria-label="Inicio|Manual|Atlas|Práctica|Repaso">` laid over the tab bar: container `left:22px; right:22px; top:574px; height:62px`, 5 equal grid columns. Only action allowed: switch tab. Default tab: Inicio.

### 5.2 Atlas phone (views)
- 360 px wide, `aspect-ratio: 644 / 1324`, stack of 6 screenshots `phone-atlas-{liso|xray|organs}-{m|f}.webp`, cross-fade `opacity .6s`.
- Pills set `mode` and `sex`. Selected pill: white bg, dark text (Vista); `#C8352B` bg (Cuerpo).
- **Auto tour** until the user clicks a Vista pill: every 7.2 s advance Liso → Rayos X → Órganos → Liso, and flip sex each time it returns to Liso. Start state: Liso, Masculino.

### 5.3 Point-tap demo (only while the view is Liso)
Overlay on the atlas phone, 7 s loop (`animation-iteration-count: infinite`), restarted when Liso is shown:
- Point: `left: 50%`, `top: 34.7%` (male) / `35.2%` (female). **Placed by eye on the Vaso Concepción line at nipple level — Facu should confirm it sits on VC17.**
- Finger: 40 px circle `rgba(31,26,21,.35)` with white border, keyframes `fing` (appear 10–15 %, press 18–20 %, gone by 25 %).
- Ripple: 26 px ring `#C8352B`, `rip` (19–32 %, scale .3 → 2.8, fade).
- Selected marker: 15 px ring `#C8352B` + 18 % fill, `selm` (in 19–23 %, hold to 86 %, out by 90 %). The marker is a website addition; the app shows no highlight in captures.
- Card: `phone-sheet-vc17.webp` (real app sheet "Centro del Tórax 膻中") at `left: 6.83%; top: 54.5%; width: 85.7%`, keyframes `card`: hidden to 21 %, rises 20 px → 0 with fade by 24 % (≈ 200 ms, matches app spec 005 bottom-sheet motion), holds to 86 %, fades out by 90 %.
- Exact keyframes are in the design `<helmet>` (`.dm`, `fing`, `rip`, `selm`, `card`).

### 5.4 Hero background words
18 items (Chinese + Spanish, list in `bgWords`), absolutely positioned at the given `x`/`y` %, white at alpha 0.05–0.09, **never rotated**, each drifting with `animation: drift <dur> ease-in-out <delay> infinite alternate` (`translate: 18px -22px`). `aria-hidden`.

### 5.5 Scroll reveal
`.rv` elements fade/slide in with CSS scroll-driven animation:
`animation: rv linear both; animation-timeline: view(); animation-range: entry 0% entry 60%` inside `@supports (animation-timeline: view())`. Range must end at `entry 60%` (an earlier `cover 28%` left the last sections half-transparent). No JS fallback needed: unsupported browsers just show everything.

### 5.6 Motion and accessibility
`@media (prefers-reduced-motion: reduce) { * { animation: none !important } }` — keep it. All images have Spanish `alt` text in the design; keep them.

## 6. Hosting spec inputs (for `hosting-spec-netlify.md`)

| Input | Value | Source |
| --- | --- | --- |
| Domain | `tcmlearn.com` | Registered 2026-11-26 |
| Registrar / DNS host | **Cloudflare** (Cloudflare Registrar, Cloudflare DNS, account of `frolfo@maindscode.com`) | Project doc `claude/infrastructure-setup.md` |
| Email on this domain? | **Yes — Google Workspace** (tcmlearn.com is a user alias domain of maindscode.com). Records in use: MX `smtp.google.com`, SPF, DKIM `google._domainkey`, DMARC `_dmarc`, Google site-verification TXT. | Same doc |
| Netlify site name | **TBD — ask Facu** (suggested `tcmlearn`) | |
| Analytics | **TBD — ask Facu** (Umami or none) | |
| Contact links to track | `mailto:support@tcmlearn.com` (contact section + footer). App Store / Google Play links once they exist. **Confirm with Facu.** | |

DNS consequences (add these to `docs/launch.md`):
- Email exists → DNS **stays in Cloudflare** (it also cannot move: Cloudflare Registrar requires Cloudflare DNS). Use the "external DNS" option of the spec.
- Records to add in Cloudflare: `www` CNAME → `<SITE-NAME>.netlify.app`; `@` A → `75.2.60.5`.
- **Both records must be "DNS only" (grey cloud), not proxied.** With the orange-cloud proxy, Netlify cannot issue the Let's Encrypt certificate. The spec does not mention this; it is Cloudflare-specific.
- Today there are no `@`/`www` web records (no A, AAAA or CNAME), so nothing to remove — check again before adding.
- Never touch MX, SPF, DKIM, DMARC or the verification TXT.
- The app backend stays on AWS (Amplify, us-east-2) and a future `dev.tcmlearn.com` will use its own CNAMEs; the website on Netlify does not conflict with that.

## 7. Open questions for Facu (ask before or during the work)

1. Netlify site name (suggested `tcmlearn`).
2. Analytics: Umami Cloud or none for now.
3. Contact links to track beyond `support@tcmlearn.com`?
4. Footer "ES · EN": drop it, or build an English version? If English, the spec requires a client-side language chooser at `/` (no Netlify language redirects).
5. Privacy and Terms pages: the stores need public URLs. The texts (v1.0.0, ES + EN) are in the app prototype `docs/reference/tcmlearn_prototype.html` as `window.APP_LEGAL` / `window.APP_LEGAL_EN` (markdown). Build `/privacidad` and `/terminos` from them in this repo?
6. Tests: the repo has none. Is CI with `astro check` + build enough, or add HTML validation / Lighthouse (Lighthouse must run on a `SITE_LAUNCHED=true` build)?

## 8. Known content gaps (do not block the preview; noindex until launch)

- App Store / Google Play URLs are placeholders (`[LINK]`).
- Partner presentation texts (IAMTC and Fundación) are placeholders in section 06.
- `phone-repaso.webp` shows an app bug: "Nivel undefined" and labels without spaces ("4Puntos"). Fix it in the app prototype, then re-run `tools/capture-app-screens.py` and replace the image.
- Copy uses Argentine voseo ("necesitás", "Tocá", "Empezá"). App spec 005 asks for neutral Spanish with "tú". Not decided for the website — ask Facu before changing.
- IAMTC logo is a 250 KB raster WebP; an SVG or lighter file would help performance.
- The hero phone and atlas screens are screenshots of the prototype; if the app UI changes, re-capture with the script (needs the app repo and ~5 min, software WebGL).

## 9. Image post-processing used (to reproduce)

Phone captures at device scale 3, scaled to 2/3 (≈2x CSS), cropped to the black frame's bounding box, corners masked with radius 100 px (50 CSS px), saved WebP quality 88. Point sheet: same scale, corner radius 36 px, WebP q90. Partner logos: white margin trimmed and white made transparent.
