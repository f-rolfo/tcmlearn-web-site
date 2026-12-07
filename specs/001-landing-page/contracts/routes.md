# Contract: Public addresses

The site's public URL contract. Once launched, these paths are submitted to the app stores and
shared, so changing one is a breaking change that needs a redirect (hosting feature) and the
owner's approval.

Base: `https://www.tcmlearn.com` (Astro `site`).

| Path | Built file | Lang | Content | `hreflang` alternates |
| --- | --- | --- | --- | --- |
| `/` | `index.html` | — | Language chooser; no content, no analytics | `es` → `/es/`, `en` → `/en/`, `x-default` → `/` |
| `/es/` | `es/index.html` | es | Landing page | `/es/` ↔ `/en/`, `x-default` → `/` |
| `/en/` | `en/index.html` | en | Landing page | same |
| `/privacidad` | `privacidad/index.html` | es | Privacy Policy | ↔ `/en/privacy` |
| `/terminos` | `terminos/index.html` | es | Terms of Use | ↔ `/en/terms` |
| `/creditos` | `creditos/index.html` | es | 3D model and plate credits | ↔ `/en/credits` |
| `/en/privacy` | `en/privacy/index.html` | en | Privacy Policy | ↔ `/privacidad` |
| `/en/terms` | `en/terms/index.html` | en | Terms of Use | ↔ `/terminos` |
| `/en/credits` | `en/credits/index.html` | en | Credits | ↔ `/creditos` |

Rules:

- Every content page has `<link rel="canonical">` to its own absolute URL and `<link rel="alternate" hreflang>` to itself and its counterpart.
- Trailing slash: directory format (`/terminos` and `/terminos/` both serve `terminos/index.html`
  on Netlify); internal links use the form in the table.
- Landing section anchors are the same in both languages: `#inicio`, `#atlas`, `#app`,
  `#contenido`, `#para-quien`, `#metodo`, `#instituciones`, `#nosotros`, `#contacto`, `#descargar`.
- `/#<anchor>` keeps the anchor when the chooser forwards (`/#atlas` → `/en/#atlas`).

## Links inside pages

| Link | `/es/` | `/en/` | Legal pages (es / en) |
| --- | --- | --- | --- |
| Footer Privacy | `/privacidad` | `/en/privacy` | same as their language |
| Footer Terms | `/terminos` | `/en/terms` | same as their language |
| Footer Support | `mailto:support@tcmlearn.com` | same | same |
| Footer language switch | `/en/` (+ current hash) | `/es/` (+ current hash) | counterpart document |
| Header logo | `#inicio` | `#inicio` | `/es/` / `/en/` |
| Header nav, CTAs | section anchors | section anchors | `/es/#…` / `/en/#…` |
| In-document `creditos` / `terminos` / `privacidad` | — | — | rewritten to the same-language path above |
| App Store / Google Play | `#descargar` (placeholder) | same | — |
