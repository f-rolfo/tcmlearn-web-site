# Feature Specification: Netlify Hosting, Preview Mode and Launch

**Feature Branch**: `002-netlify-hosting`

**Created**: 2026-12-07

**Status**: Draft

**Input**: User description: "docs/handoff/hosting-spec-netlify.md" — the hosting spec copied from the www.maindscode.com setup, with the TCM Learn inputs from `docs/handoff/HANDOFF.md` §6.

## Overview

The TCM Learn website (feature 001: landing pages in Spanish and English, language chooser, legal pages) exists in the repository but is not published anywhere. This feature prepares it to be hosted on Netlify's free plan with: automatic checks on every change, a private-looking "preview-only" mode until launch (not indexed by search engines, no analytics), a written launch checklist for the domain `tcmlearn.com` (DNS at Cloudflare, email on Google Workspace that must keep working), and a prepared but unmerged launch change that turns the site public at `https://www.tcmlearn.com` only.

It adds hosting, checks and launch configuration only. It does not change the site's content or design.

Inputs (handoff §6; site name, analytics and tracked links confirmed by the owner on 2026-12-07):

| Input | Value |
| --- | --- |
| Domain | `tcmlearn.com` |
| Registrar / DNS host | Cloudflare (registrar and DNS) |
| Email on this domain | Yes, Google Workspace (MX, SPF, DKIM, DMARC, site-verification records in use) |
| Netlify site name | `tcmlearn` (→ `tcmlearn.netlify.app`) |
| Analytics | Umami Cloud (cookie-free, free plan); the owner creates the site and supplies its ID |
| Contact links to track | `mailto:support@tcmlearn.com` (contact section and footer) and the App Store and Google Play buttons (contact section). The store buttons are still placeholders, so their clicks count from launch and record download interest |

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Every change is checked and previewable before it ships (Priority: P1)

The owner (or an agent working for them) opens a pull request. Automatic checks confirm the site still type-checks and builds, and a private preview link shows exactly what the change looks like. Nothing reaches the public site until the owner merges into the main branch.

**Why this priority**: Required by the constitution for every pull request, and it unblocks the landing-page pull request, which is waiting for a preview.

**Independent Test**: Open a pull request with a small change; the checks run and pass, and a working preview link appears on the pull request.

**Acceptance Scenarios**:

1. **Given** a pull request against the main branch, **When** it is opened or updated, **Then** the automatic checks run the type check and the production build and report pass/fail on the pull request.
2. **Given** a pull request, **When** the hosting service builds it, **Then** a preview address is posted on the pull request and serves the built site.
3. **Given** the repository, **When** anyone reads the hosting configuration, **Then** build, headers, redirects and environment flags are all defined in files in the repository; nothing needed to rebuild the site lives only in the hosting dashboard (except connecting the repository, naming the site and adding the domain).
4. **Given** a branch other than main, **When** it is pushed, **Then** no production deploy happens.

---

### User Story 2 - The site stays hidden from search engines and untracked until launch (Priority: P1)

Before launch, the site may be reachable at its preview and production addresses (for reviews and for app-store reviewers reading the legal pages), but search engines are told not to index it and no analytics run.

**Why this priority**: Prevents early indexing of an unfinished site (placeholders, unreviewed English copy) and keeps the pre-launch site free of tracking.

**Independent Test**: Build with default settings and inspect every page: each tells search engines not to index or follow it, and no analytics script is present.

**Acceptance Scenarios**:

1. **Given** the default build (production before launch and every preview), **When** any page is loaded, **Then** it carries a "noindex, nofollow" instruction and loads no analytics script.
2. **Given** a build with the site marked as launched and an analytics ID set, **When** a content page (landing or legal, in either language) is loaded, **Then** it carries no robots restriction and loads the cookie-free analytics script configured for `www.tcmlearn.com` only.
3. **Given** a launched build, **When** the language chooser at `/` or the 404 page is loaded, **Then** neither loads analytics.
4. **Given** a launched build, **When** a visitor's browser blocks the analytics service, **Then** the page works fully and shows no errors in the console.
5. **Given** any build, **When** a visitor clicks a tracked contact link, **Then** the link carries an event name, its location on the page (contact or footer) and the page language, so the click is counted once analytics are active; without analytics the attributes do nothing.

---

### User Story 3 - Search engines and lost visitors are handled well (Priority: P2)

Once public, search engines find a sitemap and robots file that point to `https://www.tcmlearn.com`, and a visitor who mistypes an address sees a helpful "page not found" page in both languages instead of a generic error.

**Why this priority**: Needed for a correct launch, but only matters once the site is public.

**Independent Test**: Request the robots file, the sitemap and a made-up address on a build.

**Acceptance Scenarios**:

1. **Given** any build, **When** the robots file is requested, **Then** it allows all crawlers and points to the sitemap at `https://www.tcmlearn.com`.
2. **Given** any build, **When** the sitemap is requested, **Then** it lists every content page (both landing pages and the six legal pages) with `https://www.tcmlearn.com` addresses and their language alternates, and does not list the 404 page.
3. **Given** a visitor at an address that does not exist, **When** the page loads, **Then** they see a "page not found" page with the site's look, text in Spanish and English, and links to the Spanish and English home pages, served with a "not found" status.

---

### User Story 4 - The owner can launch safely without breaking email (Priority: P2)

The owner follows a written checklist in the repository to connect the hosting service, point `tcmlearn.com` at it from Cloudflare, and launch. The checklist uses the real values for this domain and protects the Google Workspace email records.

**Why this priority**: The owner does the launch steps by hand; mistakes here could take down company email or block the HTTPS certificate.

**Independent Test**: A reviewer reads the checklist and confirms each step names the real domain, registrar, site name and records, and that every DNS step avoids email records.

**Acceptance Scenarios**:

1. **Given** the launch checklist, **When** the owner reads the hosting setup, **Then** it explains connecting the repository once, leaving build settings to the repository files, using main as the production branch, renaming the site, and confirming a preview on a test pull request.
2. **Given** the checklist's domain section, **When** the owner follows it, **Then** DNS stays at Cloudflare (the domain has email and Cloudflare Registrar requires Cloudflare DNS), they add `www` CNAME → `tcmlearn.netlify.app` and `@` A → `75.2.60.5` (Netlify's load balancer), both set to **DNS only** (not proxied), set `www.tcmlearn.com` as the primary domain, check for and remove any old web records on `@`/`www`, never touch MX, SPF, DKIM, DMARC or verification records, and send a test email afterwards.
3. **Given** the checklist's analytics section, **When** analytics are enabled, **Then** it explains creating the site in the analytics service for `www.tcmlearn.com` and where its ID goes.
4. **Given** the checklist's after-launch section, **Then** it lists the checks: the bare domain and the hosting address redirect permanently to `https://www.tcmlearn.com/`, the four security headers are present, a test click appears in analytics, email still works, and the sitemap is submitted to Google Search Console.

---

### User Story 5 - Launch is one reviewed change, ready and waiting (Priority: P3)

A separate change, prepared but not merged, switches the production site to launched mode and makes `https://www.tcmlearn.com` the only public address. The owner merges it after the domain shows HTTPS.

**Why this priority**: Only useful once the domain is connected; preparing it now makes launch a single click.

**Independent Test**: Inspect the prepared change: it flips the production launch flag, sets the analytics ID (if any), and adds permanent redirects from the bare domain and the hosting address to `www`.

**Acceptance Scenarios**:

1. **Given** the prepared launch change, **When** it is reviewed, **Then** it only changes production settings: launch flag on, analytics ID set (if analytics were chosen), and permanent redirects from `https://tcmlearn.com/*` and `https://tcmlearn.netlify.app/*` to the same path on `https://www.tcmlearn.com`.
2. **Given** the analytics ID is not available yet, **When** the launch change is prepared, **Then** it is marked as a draft with a note saying what is missing.
3. **Given** the launch change, **Then** it is not merged by anyone but the owner.

---

### Edge Cases

- **Analytics service blocked or down**: pages behave identically and log no errors.
- **Preview builds**: always behave like pre-launch (noindex, no analytics), even after launch, so previews are never indexed or counted.
- **Old web records in Cloudflare** (none today per the handoff): the checklist tells the owner to look again before adding records and to remove any `@`/`www` A, AAAA or CNAME pointing elsewhere.
- **Proxied (orange-cloud) records**: block the hosting service's certificate; the checklist requires "DNS only".
- **A future `dev.tcmlearn.com`** (app backend on AWS): uses its own records and does not conflict with this setup.
- **Legal pages needed by the app stores before launch**: they are reachable at the hosting address while noindexed; noindex does not block access.
- **Addresses with or without a trailing slash** (`/terminos` and `/terminos/`): both work.
- **Language chooser at `/`**: never loads analytics; in launched mode it is not marked noindex, since it is the `x-default` address.

## Requirements *(mandatory)*

### Functional Requirements

**Configuration in the repository**

- **FR-001**: Build command, published folder, build runtime version, response headers, redirects and environment flags MUST be defined in files in the repository. The hosting dashboard is used only to connect the repository, name the site and add the domain.
- **FR-002**: Every response MUST carry these security headers: content-type sniffing disabled, framing denied, referrer policy "strict-origin-when-cross-origin", and a permissions policy disabling camera, microphone and geolocation.
- **FR-003**: Fingerprinted build assets (whose file names change when their content changes) MUST be cacheable by browsers for one year as immutable.
- **FR-004**: Production deploys MUST come only from the main branch; other branches and pull requests produce previews only.
- **FR-005**: The site MUST use no serverless functions, hosted forms, edge functions or host-level language redirects.

**Preview-only mode and analytics**

- **FR-006**: The build MUST read two settings at build time: a "site launched" flag (default off) and an analytics site ID (default empty). Production keeps the flag off until the launch change; previews never turn it on.
- **FR-007**: While the site is not launched, every page MUST carry a "noindex, nofollow" robots instruction and MUST NOT load analytics.
- **FR-008**: When the site is launched and an analytics ID is set, content pages (landing and legal, both languages) MUST load the cookie-free analytics script, restricted to the domain `www.tcmlearn.com`; the language chooser and the 404 page MUST NOT load it; no page carries the robots restriction. If the site is launched without an analytics ID, no page carries the robots restriction and none loads analytics.
- **FR-009**: Tracked links MUST always carry an event name, a location (`contact` or `footer`) and the page language as attributes; they MUST have no effect when analytics are not loaded. Tracked links: the support email link (contact section and footer: one event name, two locations) and the App Store and Google Play buttons (contact section: one event name each).
- **FR-010**: Blocking or failing to load the analytics script MUST NOT break the page or produce console errors.

**Search and errors**

- **FR-011**: A robots file MUST allow all crawlers and point to the sitemap on `https://www.tcmlearn.com`.
- **FR-012**: A sitemap MUST be generated at build time listing both landing pages and the six legal pages with `https://www.tcmlearn.com` addresses and language alternates, excluding the 404 page and the language chooser.
- **FR-013**: Unknown addresses MUST return a "not found" status with a bilingual (Spanish and English) not-found page in the site's style, linking to `/es/` and `/en/`.

**Checks**

- **FR-014**: Every pull request and every push to main MUST run automatic checks: dependency install from the lockfile, type check and production build, on the same runtime version as the hosting build. Checks run outside the hosting build; the hosting build only builds.
- **FR-015**: The checks MUST contain only steps for tools the repository actually has; no placeholder steps. Additional checks (HTML validation, browser tests, Lighthouse) are added only if the owner approves them.

**Launch documentation and launch change**

- **FR-016**: The repository MUST contain a launch checklist (`docs/launch.md`) with the real inputs, covering: connecting the hosting service once; domain and DNS for the Cloudflare + Google Workspace case (records, "DNS only", primary domain, removing old web records, never touching email records, propagation, test email); analytics setup; after-launch verification; adding branch protection requiring the checks on main.
- **FR-017**: A launch change MUST be prepared on a branch named `launch` and proposed but not merged: production launch flag on, analytics ID set, and permanent (301) redirects from `https://tcmlearn.com/*` and `https://tcmlearn.netlify.app/*` to `https://www.tcmlearn.com/:path`. If the analytics ID is not available, the proposal is a draft with a note.

### Key Entities

- **Build settings**: "site launched" (on/off), "analytics site ID" (text), per deploy context (production vs previews).
- **Tracked link**: a contact link with event name, location and language attributes.
- **DNS record plan**: the records to add (`www` CNAME, `@` A), their proxy status, and the records never to touch.
- **Launch change**: the prepared, unmerged set of production setting and redirect changes.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A pull request receives both a check result and a working preview link within 10 minutes of being opened, with no manual action in the hosting dashboard.
- **SC-002**: With default settings, 100 % of built pages carry the noindex instruction and 0 pages load analytics.
- **SC-003**: With the site marked launched and a test analytics ID, 0 pages carry the noindex instruction, 100 % of content pages (and 0 of the chooser and 404) load analytics restricted to `www.tcmlearn.com`, and pages show 0 console errors with analytics blocked.
- **SC-004**: 100 % of tracked links (support email in contact and footer, both store buttons) carry the event, location and language attributes.
- **SC-005**: Requests for unknown addresses return the not-found page with a "not found" status; the robots file and sitemap reference only `https://www.tcmlearn.com` addresses.
- **SC-006**: After launch (owner-run): the bare domain and the hosting address answer with a permanent redirect to `https://www.tcmlearn.com/`, the public site shows all four security headers, and a test email to the domain arrives.
- **SC-007**: Rebuilding the site from the repository alone (fresh hosting site, only repository connected, name and domain set) produces an identical deployment.

## Assumptions

- Feature 001 (landing and legal pages) is the site being hosted; this feature is built on top of its branch and both reach main together, per the analysis decision (feature 001 tasks, Implementation Strategy). The hosting service is connected only after this feature's configuration exists, so main never receives the site without preview-only mode.
- The hosting plan is Netlify's free plan; production deploys use build credits, so changes are merged in batches.
- DNS stays at Cloudflare: the domain has Google Workspace email, and Cloudflare Registrar requires Cloudflare DNS. Today there are no `@`/`www` web records (handoff §6), so nothing needs removing, but the checklist says to check again.
- The analytics script, if chosen, is Umami Cloud's (cookie-free, no consent banner needed); its domain restriction must be `www.tcmlearn.com` (MaindsCode's inconsistency is not copied).
- The required checks are the type check and the build, per the constitution. HTML validation, browser tests (the Playwright + axe checks used in feature 001) and Lighthouse are not included unless the owner approves them; if Lighthouse is approved, it runs on a launched build.
- The not-found page is one page with both languages, because the host serves a single 404 page for all unknown addresses.
- The language chooser at `/` is left out of the sitemap because it has no content; it remains the `x-default` alternate.
- The app's backend stays on AWS (Amplify, `app.tcmlearn.com`); a future `dev.tcmlearn.com` uses its own records.
- Which legal address goes in the store listings (`www.tcmlearn.com/…` or `app.tcmlearn.com/…`) is an open owner decision from feature 001, outside this feature.
- The owner performs the hosting-dashboard, Cloudflare, analytics and Search Console steps and merges the launch change.
