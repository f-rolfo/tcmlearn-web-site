# Launch checklist: www.tcmlearn.com

The site's only public address is **`https://www.tcmlearn.com`**. After launch, `tcmlearn.com`
(without www) and Netlify's internal address `tcmlearn.netlify.app` both redirect to it.

Until launch the site is **preview-only**: every page has `noindex, nofollow` and analytics is
off (`SITE_LAUNCHED = "false"` in `netlify.toml`). Launch is one pull request, branch `launch`,
that only the owner merges. Production deploys come only from `main`; every other change gets
a Deploy Preview on its pull request.

## 1. Connect Netlify (once)

1. Netlify → **Add new site → Import an existing project → GitHub** →
   `f-rolfo/tcmlearn-web-site`.
2. Leave the build settings empty: `netlify.toml` sets the build command (`npm run build`), the
   output folder (`dist`) and the flags; `.nvmrc` sets Node 22.23.5.
3. **Production branch**: `main`. **Deploy Previews**: on, for pull requests. **Branch deploys**:
   off.
4. **Site configuration → Site details → Change site name**: `tcmlearn` (the site becomes
   `tcmlearn.netlify.app`).
5. Open (or re-run) a pull request and confirm a Deploy Preview link appears on it.

Nothing else is configured in the dashboard; do not add environment variables there.

## 2. Domain at Cloudflare

`tcmlearn.com` is registered at Cloudflare, which also hosts its DNS, and the domain has
**Google Workspace email** (MX, SPF, DKIM, DMARC and verification records). **Keep DNS at
Cloudflare**: Cloudflare Registrar requires Cloudflare DNS, and moving nameservers would break
email. Only two web records are added.

1. Netlify → **Domain management → Add a domain** → `www.tcmlearn.com` → choose **external DNS**
   and set it as the **primary domain**. Netlify also adds `tcmlearn.com` and redirects it to
   `www`.
2. Cloudflare → `tcmlearn.com` → **DNS → Records**:
   1. Look first for any `A`, `AAAA` or `CNAME` record on `@` or `www` that points elsewhere
      (none existed when this was written). Delete those, and only those.
   2. Add `www` → **CNAME** → `tcmlearn.netlify.app`, proxy status **DNS only** (grey cloud).
   3. Add `@` → **A** → `75.2.60.5` (Netlify's load balancer), proxy status **DNS only**.
   4. **Do not touch** MX records, TXT records (SPF, DKIM, DMARC, `google-site-verification`) or
      any other record. Proxied (orange-cloud) web records block Netlify's certificate.
3. Wait for DNS to propagate (minutes, up to 48 h). Netlify then issues the Let's Encrypt
   certificate; **Domain management** shows HTTPS as active.
4. Check email still works: send a message to `support@tcmlearn.com` and confirm it arrives.

The app's backend stays on AWS (`app.tcmlearn.com`); a future `dev.tcmlearn.com` uses its own
records and does not conflict with these.

## 3. Analytics (Umami Cloud)

The site launched without analytics (owner decision, 2026-12-09). To turn Umami on later, do steps
1–2, put the ID in `PUBLIC_UMAMI_WEBSITE_ID` under `[context.production.environment]` in
`netlify.toml` (a small pull request), and run the Umami checks in section 5.

1. In Umami Cloud, add a website with domain `www.tcmlearn.com` and copy its **website ID**.
2. Check the current free-plan limits (monthly events, data retention) at umami.is/pricing.
3. The ID goes into the `launch` pull request (section 4). The site sends Umami only:
   - page views on the landing, legal and support pages (never on `/` or the 404 page);
   - `contact_email_click` (support email, `location` = `contact` on the landing page or
     `support` on `/soporte` and `/en/support`). The footer's "Soporte" link opens the support
     page, so it shows up as a page view, not as an event.
   - `google_play_click` and `app_store_click` (official store badges, `location` = `hero` or
     `contact`). The App Store badge shows "Próximamente" and sends nothing until
     `APP_STORE_URL` in `src/config.ts` is set.
   Every event also carries `lang` (`es` or `en`).

Umami is cookie-free, so no consent banner is needed. It counts only on `www.tcmlearn.com`, never
on previews or `tcmlearn.netlify.app`.

## 4. Launch pull request

The branch `launch` holds this change to `netlify.toml` (only the production context; previews
stay preview-only):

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

1. Replace `<umami-website-id>` with the ID from section 3 and take the pull request out of draft.
2. Check its Deploy Preview (still `noindex`, no analytics: that is expected for previews).
3. Merge it **only after** the site is in `main` and Netlify shows HTTPS active for
   `www.tcmlearn.com`.

## 5. After the production deploy

- `curl -sI https://tcmlearn.com/` and `curl -sI https://tcmlearn.netlify.app/` → `301` with
  `location: https://www.tcmlearn.com/`.
- `curl -sI https://www.tcmlearn.com/es/` shows the four security headers: `x-content-type-options:
  nosniff`, `x-frame-options: DENY`, `referrer-policy: strict-origin-when-cross-origin`,
  `permissions-policy: camera=(), microphone=(), geolocation=()`.
- `https://www.tcmlearn.com/es/` and `/en/` have **no** `<meta name="robots">` tag and load
  `cloud.umami.is/script.js`.
- `/terminos`, `/privacidad`, `/creditos` and `/en/terms`, `/en/privacy`, `/en/credits` open.
- `/soporte` and `/en/support` open. Click the support email once; a `contact_email_click`
  event appears in Umami.
- Send a test email to `support@tcmlearn.com`; it still arrives.
- Google Search Console: add the property for `https://www.tcmlearn.com` and submit
  `https://www.tcmlearn.com/sitemap.xml`.

## 6. Branch protection

After the first green CI run: GitHub → **Settings → Branches → Add rule** for `main` → require a
pull request and the status check **`quality`** (workflow `CI`) to pass before merging.
