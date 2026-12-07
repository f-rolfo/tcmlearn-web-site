# TCM Learn Website Constitution

## Core Principles

### I. Design Fidelity

- The approved design in the handoff package is the source of truth for content, layout, colors,
  typography and motion. Spanish copy MUST be reproduced verbatim.
- Changes to approved copy or design (including the voseo/"tú" voice, placeholders and known
  content gaps) MUST NOT be made without the owner's explicit approval.
- Visual changes MUST be checked side by side against the design at desktop (1440 px) and phone
  (390 px) widths before merging.

Rationale: the design was reviewed and approved; the website's job is to port it faithfully, not
to reinterpret it.

### II. Static and Private by Default

- The site MUST build to fully static files. No server routes, serverless or edge functions,
  hosted forms, databases or user accounts.
- Pages MUST NOT set cookies and MUST NOT load third-party resources at runtime; fonts and images
  are served by the site itself.
- The only allowed exception is the cookie-free analytics script defined by the hosting spec,
  loaded only on the launched production build, and the page MUST keep working with no console
  errors when that script is blocked.
- Interactivity MUST use small, plain browser scripts; no client-side framework runtime is
  shipped unless a feature proves it is required.

Rationale: a static, cookie-free site is cheap to host on Netlify's free plan, needs no consent
banner, and is fast and secure.

### III. Accessible and Motion-Respectful

- Every page MUST be fully usable by keyboard, with visible focus, and every meaningful image MUST
  have a text alternative in the page's language; decorative elements are hidden from assistive
  technologies.
- `prefers-reduced-motion: reduce` MUST disable all animation while keeping all content visible.
- Progressive enhancement: if JavaScript or a CSS feature (such as scroll-driven animations) is
  unavailable, all content MUST still be shown and all links MUST still work.
- Pages MUST work without horizontal scrolling from 320 px to 1920 px wide, and text inside white
  cards on dark sections MUST set its own dark color.

Rationale: the audience includes students, teachers and institutions on every kind of device; an
accessible page is also a better-ranked one.

### IV. Bilingual Site, English Repository

- Everything in the repository (code, comments, commit messages, branch names, pull requests,
  docs) MUST be written in English.
- Website copy is Spanish (primary) and English. Every public page MUST exist in both languages,
  declare its language, and link to its counterpart.
- The root address MUST choose the language in the visitor's browser with a small script; no
  server-side or host-level language redirects.
- Legal pages (Privacy, Terms) MUST match the app's legal texts for the same version, word for word.

Rationale: the team works in English; the audience reads Spanish and English; the app stores need
legal pages identical to what the app shows.

### V. Configuration in the Repo, Preview Before Launch

- All build, header, redirect and environment configuration MUST live in the repository
  (`netlify.toml` and the framework config). The hosting dashboard is used only to connect the
  repo, name the site and add the domain.
- Until launch, every build MUST be `noindex, nofollow` with analytics off. Launch is a single,
  reviewed change that the owner merges.
- Production deploys MUST come only from `main`; all work happens on branches with Deploy
  Previews.
- DNS changes MUST NOT touch MX, SPF, DKIM, DMARC or verification TXT records, and web records on
  Cloudflare MUST be "DNS only" (not proxied).

Rationale: a reproducible, reviewable setup copied from www.maindscode.com, which avoids surprise
production deploys, early indexing and breaking the domain's email.

## Technology and Hosting Constraints

- Stack: Astro (same as MaindsCode), static output, Node 22. Fonts self-hosted (e.g. Fontsource).
- Hosting: Netlify free plan. Canonical address is `https://www.tcmlearn.com` only; the bare domain
  and the `*.netlify.app` address redirect to it after launch.
- DNS: Cloudflare (registrar and DNS), which stays in place because the domain has Google
  Workspace email.
- Images: optimized web formats (WebP/SVG) with fixed dimensions or aspect ratios, so the layout
  does not shift while loading.
- New dependencies MUST be justified by a requirement; prefer the platform and Astro built-ins.

## Development Workflow and Quality Gates

- Work is spec-driven: specify → plan → tasks → implement, one feature per branch and pull request.
- CI runs in GitHub Actions, not in the Netlify build. Every pull request MUST pass at least a type
  check (`astro check`) and a production build. Additional checks (HTML validation, end-to-end,
  Lighthouse on a launched build) are added when the owner approves them, and CI MUST NOT contain
  placeholder steps that fail.
- Every pull request MUST get a working Deploy Preview, reviewed before merging.
- The owner decides open product questions (copy voice, store links, analytics, site name);
  agents MUST ask rather than guess, and MUST ask before producing any final packaged deliverable.
- Never commit secrets or credentials; agent folders are reviewed before committing.

## Governance

- This constitution overrides other practices in this repository. Plans and reviews MUST check
  compliance with it; any deviation MUST be written down with its reason in the feature's plan
  (Complexity Tracking) and approved by the owner.
- Amendments are made with `/speckit-constitution`, approved by the owner (Facu, MaindsCode), and
  committed with a message stating the new version.
- Versioning: MAJOR for removing or redefining a principle, MINOR for a new principle or section
  or materially expanded guidance, PATCH for wording and clarifications.
- Compliance is reviewed at every `/speckit-plan` (Constitution Check) and every pull request.

**Version**: 1.0.0 | **Ratified**: 2026-12-07 | **Last Amended**: 2026-12-07
