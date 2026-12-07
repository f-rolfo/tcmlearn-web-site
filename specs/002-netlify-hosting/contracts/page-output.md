# Contract: Page Output

What every built page and file must contain, per build settings. Rules: [data-model.md](../data-model.md).

## Head (all pages, via `SiteHead.astro`)

| Build | Robots | Umami |
| --- | --- | --- |
| default (`SITE_LAUNCHED` false) | `<meta name="robots" content="noindex, nofollow">` | absent |
| launched, ID set, landing or legal | absent | `<script defer src="https://cloud.umami.is/script.js" data-website-id="<ID>" data-domains="www.tcmlearn.com"></script>` |
| launched, ID set, chooser `/` or 404 | absent | absent |
| launched, ID empty | absent | absent |

Exactly one robots meta when present; Umami tag appears at most once per page. No other
third-party URL appears in any built file.

## Tracked links (always rendered, every build)

| Selector | Attributes |
| --- | --- |
| `#contacto a[href^="mailto:"]` | `data-umami-event="contact_email_click"` `data-umami-event-location="contact"` `data-umami-event-lang="<page lang>"` |
| `footer a[href^="mailto:"]` | `data-umami-event="contact_email_click"` `data-umami-event-location="footer"` `data-umami-event-lang="<page lang>"` |
| Contacto App Store button | `data-umami-event="app_store_click"` `data-umami-event-location="contact"` `data-umami-event-lang` |
| Contacto Google Play button | `data-umami-event="google_play_click"` `data-umami-event-location="contact"` `data-umami-event-lang` |

Visible text, `href`, classes and order are unchanged from feature 001.

## `/robots.txt`

```text
User-agent: *
Allow: /

Sitemap: https://www.tcmlearn.com/sitemap.xml
```

Served in every build (pre-launch pages are kept out of the index by the meta tag, not by
`robots.txt`, so crawlers can still read the tag).

## `/sitemap.xml`

- `Content-Type` XML; root `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">`.
- 8 `<url>` entries, in this order: `/es/`, `/en/`, `/terminos`, `/privacidad`, `/creditos`,
  `/en/terms`, `/en/privacy`, `/en/credits`, each `<loc>` = `https://www.tcmlearn.com` + path.
- Each entry has `<xhtml:link rel="alternate" hreflang=… href=…>` for every item of
  `alternates(path)` (self, counterpart, and `x-default` → `https://www.tcmlearn.com/` on landing
  pages).
- No `/`, no `/404`, no `netlify.app` or bare-domain URL.

## `/404.html`

- Served by Netlify with HTTP 404 for unknown paths.
- `<html lang="es">`; title "Página no encontrada | TCM Learn"; `SiteHead` with analytics off;
  no canonical, no hreflang.
- Content: brand mark linking to `/es/`; `<h1>` "Página no encontrada" with one Spanish line and
  a link "Ir al inicio" → `/es/`; an English block (`lang="en"`) with heading "Page not found",
  one line and a link "Go to the home page" → `/en/`.
- Uses the site's fonts, colors and focus styles. Copy is new and pending owner review.
- Has the site footer (owner decision 2026-12-07: the footer is on every page); its language
  switch goes to `/en/`.

## Footer on every page

Every built page, including the chooser `/` and `404.html`, ends with the site footer, and the
footer is always on screen: it sticks to the bottom of the window while scrolling
(`position: sticky; bottom: 0`) and takes its normal place at the end, so it never covers the
last content. On pages shorter than the window it sits at the bottom edge (`.page-fill`). Pages
without a counterpart (chooser, 404) link the switch to the other language's landing page.
