# Hosting Spec — Static site on Netlify

Owner: Facu (MaindsCode) · Written 2026-12-07

## Goal

Prepare this repository to be hosted on **Netlify's free plan**, with tests in GitHub Actions, a preview-only mode until launch, and a custom domain served only at `https://www.<DOMAIN>`. This copies the setup already running for www.maindscode.com (repo `f-rolfo/maindscode`; see `docs/launch.md` and `netlify.toml` there).

The site already exists in this repo. **Do not change its content or design.** This work only adds hosting, CI and launch configuration.

## Inputs (fill in before starting)

| Input | Value | Notes |
| --- | --- | --- |
| Domain | `<DOMAIN>` | e.g. `example.com` |
| Registrar / DNS host | `<REGISTRAR>` | e.g. Squarespace, GoDaddy, NIC Argentina |
| Email on this domain? | `<yes: PROVIDER / no>` | e.g. Google Workspace. Decides the DNS option (see Domain and DNS) |
| Netlify site name | `<SITE-NAME>` | Becomes `<SITE-NAME>.netlify.app` |
| Analytics | `<Umami / none>` | Umami Cloud free plan, cookie-free |
| Contact links to track | `<list>` | e.g. email, WhatsApp, phone |

If an input is still a placeholder, ask the owner before using it. Never guess a domain or a site name.

## Step 0 — Inspect the repo first

Before writing anything, report:

1. Framework and version, build command, and output folder (`dist/`, `build/`, `out/`…).
2. Whether the build is fully static (no server routes, functions or forms that need a backend). If something needs a backend, stop and report it; it is out of scope.
3. Node version required, and whether `package.json` has `engines`.
4. Existing tests, linters and type checks, and their npm scripts.
5. Whether a `404` page, `robots.txt` and a sitemap already exist.
6. If the site is multilingual, how `/` chooses the language.

Adapt every file below to what you find. The examples assume Astro (as in MaindsCode); for another framework, keep the same behavior and change only the framework-specific parts.

## Hard rules

- **All configuration lives in the repo.** Build, headers, redirects and environment flags go in `netlify.toml`. Nothing is configured only in the Netlify dashboard, except connecting the repo, naming the site and adding the domain.
- **Tests run in GitHub Actions, not in the Netlify build.** The Netlify build command only builds.
- **Production deploys cost credits.** Production deploys only from `main`; all work happens on branches with Deploy Previews. Merge in batches.
- **No Netlify Functions, Forms, Edge Functions or language-based redirects.** If the site is multilingual, `/` chooses the language with a small client-side script (Netlify's `Language` redirect condition is unreliable with Chrome's `Accept-Language`).
- **Never touch the domain's MX or TXT records**, and never propose moving nameservers when the domain has email.

## 1. `netlify.toml` (pre-launch version)

```toml
[build]
  command = "npm run build"
  publish = "dist"            # adapt to the real output folder

[build.environment]
  NODE_VERSION = "22"         # match the repo's requirement

# Preview-only until launch: production stays noindex with analytics off.
[context.production.environment]
  SITE_LAUNCHED = "false"
  PUBLIC_UMAMI_WEBSITE_ID = ""

# Hashed build assets can be cached forever (adapt the folder: Astro uses /_astro/)
[[headers]]
  for = "/_astro/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    X-Frame-Options = "DENY"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), microphone=(), geolocation=()"
```

Do **not** add the `www` redirects yet; they go in the launch PR (section 6).

## 2. Site files

- **Canonical URL** set to `https://www.<DOMAIN>` in the framework config (Astro: `site`), used for canonical tags, `hreflang` and the sitemap.
- **Sitemap** generated at build (Astro: `@astrojs/sitemap`), excluding the 404 page.
- **`robots.txt`**: `User-agent: *`, `Allow: /`, `Sitemap: https://www.<DOMAIN>/sitemap-index.xml` (adapt the sitemap file name).
- **404 page** built to `404.html` at the output root; Netlify serves it automatically for unknown paths.
- **Build-time flags** `SITE_LAUNCHED` (boolean, default `false`) and `PUBLIC_UMAMI_WEBSITE_ID` (string, default empty), read at build time through the framework's typed env mechanism (Astro: `envField` schema in `astro.config.mjs`).

## 3. Preview-only mode

While `SITE_LAUNCHED` is false (the default everywhere, including Deploy Previews):

- Every page has `<meta name="robots" content="noindex, nofollow">`.
- No analytics script is loaded.

When `SITE_LAUNCHED` is true **and** `PUBLIC_UMAMI_WEBSITE_ID` is set:

- No robots meta tag.
- On content pages only (not the 404 or the root language chooser), load:

```html
<script defer src="https://cloud.umami.is/script.js"
  data-website-id="<ID>" data-domains="www.<DOMAIN>"></script>
```

- Contact links carry event attributes, e.g. `data-umami-event="contact_email_click"` plus `data-umami-event-location` (`contact` / `footer`) and, if multilingual, `data-umami-event-lang`. The attributes are always rendered; they do nothing without the script.
- If `cloud.umami.is` is blocked, the page must work with no console errors.

`data-domains` must be **`www.<DOMAIN>`** (with www), the only public address. (MaindsCode has an inconsistency here; do not copy it.)

## 4. CI — `.github/workflows/ci.yml`

```yaml
name: CI
on:
  pull_request:
  push:
    branches: [main]
jobs:
  quality:
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run check      # type check, if the repo has one
      - run: npm run build
      - run: npm test           # if the repo has tests
```

Add these steps only if the repo already has (or the owner asks for) the tools: HTML validation, Playwright e2e, and Lighthouse CI. Lighthouse must run on a `SITE_LAUNCHED=true` build so the pre-launch `noindex` doesn't lower the SEO score. Use only scripts that exist; don't add placeholder steps that fail.

After merging, tell the owner to add a branch protection rule on `main` requiring the `quality` job.

## 5. `docs/launch.md`

Write a launch checklist in the repo, following MaindsCode's `docs/launch.md`, with the real inputs filled in. It must cover:

**Connect Netlify (once):** Add new site → Import from GitHub → this repo; leave build settings empty (read from `netlify.toml`); production branch `main`; rename the site to `<SITE-NAME>`; confirm a Deploy Preview appears on a test PR.

**Domain and DNS — choose by the "Email on this domain?" input:**

| Domain has email? | DNS stays at | Records to add |
| --- | --- | --- |
| Yes (e.g. Google Workspace) | `<REGISTRAR>` | `www` CNAME → `<SITE-NAME>.netlify.app`; `@` A → `75.2.60.5` |
| No | Can move to Netlify DNS | Netlify → Set up Netlify DNS, then change nameservers at the registrar |

For the external-DNS case, the doc must also say:

1. In Netlify → Domain management → Add a domain: `www.<DOMAIN>`, external DNS, set as **primary domain** (Netlify adds the bare domain too).
2. Remove old `A`, `AAAA` or `CNAME` records on `@` and `www` that point elsewhere (an old `AAAA` on `@` must go).
3. Do not touch MX, SPF, DKIM or verification TXT records.
4. Wait for propagation (minutes to 48 h); Netlify then issues the Let's Encrypt certificate.
5. Send a test email to the domain's address to confirm email still works.

**Analytics:** create the site in Umami Cloud for `www.<DOMAIN>`, copy its website ID, check current free-plan limits.

## 6. Launch PR (prepare it, don't merge it)

On a branch named `launch`, change `netlify.toml`:

```toml
[context.production.environment]
  SITE_LAUNCHED = "true"
  PUBLIC_UMAMI_WEBSITE_ID = "<UMAMI-ID>"

# www.<DOMAIN> is the only public address
[[redirects]]
  from = "https://<DOMAIN>/*"
  to = "https://www.<DOMAIN>/:splat"
  status = 301
  force = true

[[redirects]]
  from = "https://<SITE-NAME>.netlify.app/*"
  to = "https://www.<DOMAIN>/:splat"
  status = 301
  force = true
```

Open the PR but **do not merge it**: the owner merges after the domain shows HTTPS in Netlify. If the Umami ID isn't available yet, leave the PR as a draft with a note.

## Acceptance criteria

- [ ] `npm run build` produces the static site in the folder `netlify.toml` publishes, with no manual Netlify settings.
- [ ] A pull request gets a working Deploy Preview, and CI runs and passes on it.
- [ ] With the default build, every page is `noindex, nofollow` and no analytics script loads.
- [ ] With `SITE_LAUNCHED=true PUBLIC_UMAMI_WEBSITE_ID=test-id`, no robots tag, Umami loads with `data-domains="www.<DOMAIN>"`, contact links carry event attributes, and blocking Umami causes no errors.
- [ ] Unknown URLs return the 404 page.
- [ ] `robots.txt` and the sitemap point to `https://www.<DOMAIN>`.
- [ ] `docs/launch.md` exists with the real inputs and the correct DNS option.
- [ ] The `launch` PR exists, unmerged.

After launch (done by the owner, listed in `docs/launch.md`):

- [ ] `curl -sI https://<DOMAIN>/` and `curl -sI https://<SITE-NAME>.netlify.app/` return `301` to `https://www.<DOMAIN>/`.
- [ ] `curl -sI https://www.<DOMAIN>/` shows the 4 security headers.
- [ ] A test click shows up in Umami; the domain's email still works.
- [ ] Sitemap submitted in Google Search Console.
