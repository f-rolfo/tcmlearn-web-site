# Contract: Support Pages and Related Site Changes

Data: [data-model.md](../data-model.md). Copy: `docs/handoff/support/support-page-spec.md` §4.

## Addresses

| Path | Served from | Status | Counterpart |
| --- | --- | --- | --- |
| `/soporte` | `dist/soporte.html` | 200 | `/en/support` |
| `/en/support` | `dist/en/support.html` | 200 | `/soporte` |
| `/soporte/`, `/en/support/` | — | one redirect to the slash-less address (Netlify) | — |

## Document (each language)

- `<html lang="es|en">`, `<title>` "Soporte — TCM Learn" / "Support — TCM Learn",
  `<meta name="description">` = the introduction paragraph.
- Canonical `https://www.tcmlearn.com/soporte` (or `/en/support`); hreflang `es`, `en` pairs; no
  `x-default`.
- `SiteHead` rules as every content page: noindex before launch, Umami after launch.
- Body order: site header → `<main>`: `<h1>` title, intro `<p>`; contact block (`<h2>` Contacto,
  `<p>` with "Email:" and `<a href="mailto:support@tcmlearn.com" data-umami-event="contact_email_click"
  data-umami-event-location="support" data-umami-event-lang="es|en">`, the response-time `<p>`,
  a `<ul>` with 3 items); `<h2>` Preguntas frecuentes and 6 × (`<h3>` question + answer blocks,
  all visible, no `<details>`); `<hr>`; company `<p>`; a `<p>` with the two legal links joined by
  " · " → sticky site footer.
- The account-deletion answer links to `https://app.tcmlearn.com/eliminar-cuenta`.
- No horizontal scroll at 320 px; axe: no critical or serious issues.

## Footer (every page)

"Soporte" → `/soporte` on Spanish pages (landing, legal, support, chooser, 404); "Support" →
`/en/support` on English pages. No `mailto:` and no `data-umami-*` on this link.

## Sitemap

10 URLs: the previous 8 plus `/soporte` and `/en/support`, each with its pair of alternates.

## Landing pages

- Hero paragraph and meta description without videos (research R6).
- Práctica card text and method step 03 without videos (research R6).
- Hero primary button label "Próximamente en App Store y Google Play" / "Coming soon to the App
  Store and Google Play", `href="#descargar"`.
- Hero phone: 4 buttons (Inicio, Manual, Atlas, Repaso) in grid columns 1, 2, 3, 5; no
  `data-screen="practica"` image; tab switching works as before.
- No occurrence of "video" in the landing copy of either language.
