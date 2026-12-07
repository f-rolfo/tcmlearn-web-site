# Contract: Hosting Configuration

What the repository promises Netlify, GitHub Actions and the owner. Decisions: [research.md](../research.md).

## `.nvmrc`

Exactly `22.23.5` (one line). Netlify and CI both read it; `package.json` `engines.node` stays
`>=22.23.4`.

## `netlify.toml` (pre-launch, on `002-netlify-hosting`)

```toml
[build]
  command = "npm run build"
  publish = "dist"

# Preview-only until launch (docs/launch.md). Only the launch pull request changes production.
[context.production.environment]
  SITE_LAUNCHED = "false"
  PUBLIC_UMAMI_WEBSITE_ID = ""

# Previews are never launched, even after launch.
[context.deploy-preview.environment]
  SITE_LAUNCHED = "false"
  PUBLIC_UMAMI_WEBSITE_ID = ""

[context.branch-deploy.environment]
  SITE_LAUNCHED = "false"
  PUBLIC_UMAMI_WEBSITE_ID = ""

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

Invariants: no `[[redirects]]` before launch; no `[functions]`, `[[edge_functions]]`, forms or
`Language`/`Country` conditions ever; no `NODE_VERSION` (comes from `.nvmrc`).

Dashboard (owner, once): import the GitHub repo `f-rolfo/tcmlearn-web-site`, leave build settings
empty (file wins), production branch `main`, Deploy Previews on for pull requests, branch deploys
off, site name `tcmlearn`, then add the domain (see `docs/launch.md`).

## `astro.config.mjs` addition

```js
env: {
  schema: {
    SITE_LAUNCHED: envField.boolean({ context: 'server', access: 'public', default: false }),
    PUBLIC_UMAMI_WEBSITE_ID: envField.string({ context: 'server', access: 'public', default: '' }),
  },
},
```

`site` stays `https://www.tcmlearn.com`.

## `.github/workflows/ci.yml`

- Triggers: `pull_request` (any branch), `push` to `main`.
- One job `quality`, `ubuntu-latest`, `timeout-minutes: 15`.
- Steps, in order: `actions/checkout@v4`; `actions/setup-node@v4` with
  `node-version-file: .nvmrc` and `cache: npm`; `npm ci`; `npm run check`; `npm run build`.
- Nothing else until the owner approves more checks.

## Launch diff (branch `launch`, draft pull request until the ID exists)

```diff
 [context.production.environment]
-  SITE_LAUNCHED = "false"
-  PUBLIC_UMAMI_WEBSITE_ID = ""
+  SITE_LAUNCHED = "true"
+  PUBLIC_UMAMI_WEBSITE_ID = "<umami-website-id>"
+
+# www.tcmlearn.com is the only public address.
+[[redirects]]
+  from = "https://tcmlearn.com/*"
+  to = "https://www.tcmlearn.com/:splat"
+  status = 301
+  force = true
+
+[[redirects]]
+  from = "https://tcmlearn.netlify.app/*"
+  to = "https://www.tcmlearn.com/:splat"
+  status = 301
+  force = true
```

The deploy-preview and branch-deploy contexts are not touched. Only the owner merges, after the
domain shows HTTPS in Netlify.
