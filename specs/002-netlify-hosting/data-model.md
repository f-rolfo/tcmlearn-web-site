# Data Model: Netlify Hosting, Preview Mode and Launch

No runtime data; these are the build-time settings and fixed structures the feature defines.

## Build settings

| Field | Type | Default | Source |
| --- | --- | --- | --- |
| `SITE_LAUNCHED` | boolean | `false` | `astro.config.mjs` env schema; value per Netlify context in `netlify.toml` |
| `PUBLIC_UMAMI_WEBSITE_ID` | string (UUID or empty) | `''` | same |

Values per deploy context:

| Context | Before launch | After the `launch` branch is merged |
| --- | --- | --- |
| production (`main`) | `false`, `''` | `true`, `<Umami website ID>` |
| deploy-preview (pull requests) | `false`, `''` | `false`, `''` (never changes) |
| branch-deploy | `false`, `''` | `false`, `''` (never changes) |
| local / CI | schema defaults (`false`, `''`) unless set in the shell | same |

Derived state for a page (rules from FR-007/FR-008):

| Condition | Robots meta | Umami tag |
| --- | --- | --- |
| `SITE_LAUNCHED = false` | `noindex, nofollow` | no |
| `SITE_LAUNCHED = true`, ID empty | none | no |
| `SITE_LAUNCHED = true`, ID set, content page | none | yes |
| `SITE_LAUNCHED = true`, ID set, chooser or 404 | none | no |

## Page kinds

| Kind | Paths | In sitemap | Analytics allowed |
| --- | --- | --- | --- |
| Landing | `/es/`, `/en/` | yes | yes |
| Legal | `/terminos`, `/privacidad`, `/creditos`, `/en/terms`, `/en/privacy`, `/en/credits` | yes | yes |
| Support | `/soporte`, `/en/support` (added by feature 003) | yes | yes |
| Chooser | `/` | no (it is the `x-default` alternate) | no |
| Not found | any unknown path → `404.html` | no | no |

Sitemap entry: `loc` = `https://www.tcmlearn.com` + path; alternates = `alternates(path)` from
`src/i18n/routes.ts` (the page itself, its counterpart, and `x-default` for landing pages).

## Tracked link

| Link | Location values | `data-umami-event` | Extra attributes |
| --- | --- | --- | --- |
| Support email `mailto:support@tcmlearn.com` | `contact` (Contacto section), `support` (support page) | `contact_email_click` | `data-umami-event-location`, `data-umami-event-lang` (`es`/`en`) |
| App Store button | `contact` | `app_store_click` | same |
| Google Play button | `contact` | `google_play_click` | same |

Validation: every rendered instance carries all three attributes (SC-004).

Changed by feature 003 (specs/003-support-page): the footer "Soporte" link now opens the support
page and is no longer tracked; the support page's email link carries location `support`. The App
Store and Google Play buttons were removed until their links exist.

## DNS record plan (Cloudflare, `tcmlearn.com`)

| Name | Type | Value | Proxy | Action |
| --- | --- | --- | --- | --- |
| `www` | CNAME | `tcmlearn.netlify.app` | DNS only | add |
| `@` | A | `75.2.60.5` | DNS only | add |
| `@`, `www` | A / AAAA / CNAME pointing elsewhere | — | — | remove if present (none today) |
| MX, SPF/DKIM/DMARC TXT, `google-site-verification` TXT | — | — | — | never touch |
| `dev` (future app backend) | per AWS | — | — | out of scope, no conflict |

## Launch change (branch `launch`)

| Change | Value |
| --- | --- |
| `[context.production.environment] SITE_LAUNCHED` | `"false"` → `"true"` |
| `[context.production.environment] PUBLIC_UMAMI_WEBSITE_ID` | `""` → owner's Umami website ID |
| Redirect | `https://tcmlearn.com/*` → `https://www.tcmlearn.com/:splat`, 301, force |
| Redirect | `https://tcmlearn.netlify.app/*` → `https://www.tcmlearn.com/:splat`, 301, force |

States: **prepared** (branch pushed, draft pull request with "needs Umami ID") → **ready**
(ID filled, pull request out of draft) → **merged by the owner** after the domain shows HTTPS in
Netlify → **verified** (after-launch checks in `docs/launch.md`).
