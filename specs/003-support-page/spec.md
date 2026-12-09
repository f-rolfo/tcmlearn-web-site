# Feature Specification: Support Page for the App Store Review

**Feature Branch**: `003-support-page` (from `remove-partner-placeholders`, pull request #3)

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "/Users/facundo/Downloads/Especificacion_pagina_soporte_TCM_Learn.md" (copied to `docs/handoff/support/support-page-spec.md`). Apple rejected the app under guideline 1.5 (Safety): the Support URL must lead to a page where people can ask questions and get help. Today the footer's "Soporte" only opens an email and `/soporte` returns 404.

## Overview

Add a public support page in both languages, `https://www.tcmlearn.com/soporte` (Spanish, the
address entered as **Support URL** in App Store Connect) and `https://www.tcmlearn.com/en/support`
(English), with the site's header, footer and look. Each page has a contact block, six
frequently asked questions with their answers always visible, and the company and legal links.
The footer's "Soporte" / "Support" link moves from the email to the support page of its
language. The rest of the site is cleaned of everything an App Store reviewer should not find:
placeholder texts, `[LINK]` buttons and the mention of practice videos that are not yet in the app.

All page copy is provided verbatim by the owner in Spanish and English
(`docs/handoff/support/support-page-spec.md` §4).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - An App Store reviewer or a user finds how to get help (Priority: P1)

Someone opens the Support URL from the App Store listing (or taps "Soporte" in the site footer)
and, without signing in, sees how to contact support, how fast they will get an answer, what to
include in their message, and answers to the most common questions.

**Why this priority**: Apple rejected the app for this; the app cannot be resubmitted without it.

**Independent Test**: Open `https://www.tcmlearn.com/soporte` on a phone and a computer, signed
out: it loads directly (no redirect, no error) and shows the title, the contact block with the
support email, the six questions with visible answers, the company details and the legal links.

**Acceptance Scenarios**:

1. **Given** a visitor who is not signed in, **When** they open `/soporte` or `/en/support`,
   **Then** the page loads directly with a success status, never a redirect to the app or a
   not-found page.
2. **Given** the support page, **When** it loads, **Then** the content appears in this order:
   title and introduction; contact block (email link, response time, what to include); the six
   frequently asked questions; company details and links to Privacy and Terms.
3. **Given** the frequently asked questions, **When** the page loads, **Then** every answer is
   visible without any interaction.
4. **Given** the contact block, **When** the visitor taps the email, **Then** their mail app opens
   a message to `support@tcmlearn.com`.
5. **Given** the account-deletion answer, **When** the visitor taps the web link, **Then** it
   opens `https://app.tcmlearn.com/eliminar-cuenta`.
6. **Given** the Spanish page, **When** the visitor uses the ES · EN switch, **Then** they land on
   `/en/support`, and the other way round.

---

### User Story 2 - The footer's support link leads to the support page (Priority: P1)

On every page of the site, "Soporte" (Spanish) or "Support" (English) in the footer opens the
support page in the same language instead of opening an email.

**Why this priority**: the reviewer and users reach support from any page; the email is still one
tap away on the support page itself.

**Independent Test**: from each page kind (landing, legal, language chooser, not-found page) in
each language, tap the footer's support link and land on the support page of that language.

**Acceptance Scenarios**:

1. **Given** any Spanish page (landing, legal, chooser, 404), **When** the visitor taps "Soporte"
   in the footer, **Then** `/soporte` opens.
2. **Given** any English page, **When** the visitor taps "Support", **Then** `/en/support` opens.

---

### User Story 3 - Nothing unfinished is visible to the reviewer (Priority: P1)

The reviewer browses the whole site and finds no placeholder text, no `[LINK]` button and no
promise of features the app does not have yet.

**Why this priority**: the handoff lists these as required before resubmitting.

**Independent Test**: search every page of the built site, in both languages, for `[LINK]`,
"a completar", "text to come" and the video mentions in scope; none remain.

**Acceptance Scenarios**:

1. **Given** the built site, **When** every page is searched, **Then** there are no `[LINK]`
   buttons and no partner placeholder texts (already done in pull request #3, which this feature
   builds on).
2. **Given** the landing pages, **When** the hero paragraph is read, **Then** it no longer mentions
   practice videos, in either language: "Manual, atlas 3D de puntos y repaso inteligente. Todo lo
   que necesitás para estudiar MTC, en español y en tu bolsillo." / "A manual, a 3D point atlas
   and smart review. Everything you need to study TCM, in your pocket."
3. **Given** the other video mentions on the landing pages (the "Práctica" feature text and the
   method step "Ver"), **When** the page is read, **Then** they no longer mention videos (owner answer Q2 = B), with the wording in FR-013.

---

### Edge Cases

- **Address variants**: `/soporte/` and `/en/support/` reach the same page (a single redirect to
  the canonical address is fine); the canonical addresses answer directly.
- **Pre-launch**: while the site is not launched, the support pages are reachable but carry the
  same noindex instruction as every other page; after launch they are indexable and in the
  sitemap.
- **Analytics after launch**: the support pages are content pages and count page views; the email
  link on them is tracked like the other support email links (location `support`).
- **The page title** uses the owner's wording "Soporte — TCM Learn" / "Support — TCM Learn" (dash,
  not the site's usual "| TCM Learn" suffix).
- **Response time**: "2 días hábiles" / "2 business days", confirmed by the owner (Q1 = A).
- **Hero "Descargar la app" button**: it points to the contact section, which no longer has store
  buttons; its text changes to an announcement (Q3 = C, FR-014).
- **Hero phone "Práctica" screen**: the app screenshot behind the hero phone's "Práctica" tab
  shows a video screen ("Continuar viendo", "Videos"); see FR-015.

## Requirements *(mandatory)*

### Functional Requirements

**Support page**

- **FR-001**: The site MUST serve a Spanish support page at `/soporte` and an English one at
  `/en/support`, each loading directly with a success status, without sign-in.
- **FR-002**: Each page MUST use the site's header, footer (always visible, as on every page),
  fonts and colors, with `lang="es"` / `lang="en"`.
- **FR-003**: Each page MUST show, in order: the title ("Soporte" / "Support") and introduction;
  the contact block (email link to `support@tcmlearn.com`, the response time, and the three things
  to include); the frequently asked questions heading and the six questions with their answers;
  the company line ("TCM Learn es un producto de MaindsCode LLC, 30 N Gould St Ste R, Sheridan,
  WY 82801, Estados Unidos." and its English version) and links to Privacy and Terms in the same
  language.
- **FR-004**: The copy MUST be exactly the owner's text in `docs/handoff/support/support-page-spec.md`
  §4, including in-app labels in quotes and the "›" navigation separators.
- **FR-005**: Every answer MUST be visible without interaction (no collapsed sections).
- **FR-006**: The account-deletion answer MUST link to `https://app.tcmlearn.com/eliminar-cuenta`.
- **FR-007**: Document title MUST be "Soporte — TCM Learn" / "Support — TCM Learn"; the meta
  description MUST be the introduction paragraph of each language.
- **FR-008**: The two pages MUST be language counterparts: canonical and language-alternate links
  pair them, the footer's ES · EN switch goes from one to the other, and both appear in the
  sitemap.
- **FR-009**: The support pages MUST follow the site's pre-launch and launch rules (noindex before
  launch; analytics only after launch); the email link carries the tracking attributes with
  location `support` and the page language.

**Rest of the site**

- **FR-010**: The footer's support link MUST point to `/soporte` on Spanish pages and to
  `/en/support` on English pages (the chooser and the 404 page are Spanish), and MUST NOT open the
  email directly.
- **FR-011**: The hero paragraph MUST drop "videos de práctica" / "practice videos" in both
  languages, with the wording in User Story 3, scenario 2; the meta description of the landing
  pages, which repeats it, changes with it.
- **FR-012**: No page MAY contain `[LINK]` or placeholder texts ("texto a completar", "text to
  come").
- **FR-013**: The other video mentions on the landing pages MUST be rewritten without videos
  (owner Q2 = B; wording approved by the owner 2026-12-09):
  - "Práctica" feature card: "Técnicas organizadas por categoría, para aprender cómo se hace antes
    de hacerlo." / "Techniques organized by category, so you learn how it's done before you do
    it."
  - Method step 03: name "Practicar" / "Practice"; text "Aprendés la técnica antes de aplicarla." /
    "Learn the technique before you apply it."
- **FR-014**: The hero's primary button MUST read "Próximamente en App Store y Google Play" /
  "Coming soon to the App Store and Google Play" (owner Q3 = C) and keep leading to the contact
  section.
- **FR-015**: The hero phone MUST no longer offer the "Práctica" screen, which shows videos the
  app does not have yet (owner: the app has no practice videos; option A). Its tab button and its
  screen are removed in both languages; the remaining four tabs (Inicio, Manual, Atlas, Repaso)
  keep working. The app's own tab bar is drawn inside every screenshot, so its "Práctica" icon
  stays visible but does nothing; replacing the screenshots with current captures from the app is
  a follow-up for the owner (`docs/handoff/tools/capture-app-screens.py`).

### Key Entities

- **Support page**: language, address, title, introduction, contact block (email, response time,
  three items), six questions (question, answer), company line, legal links.
- **Footer support link**: label per language, destination per language.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: `/soporte` and `/en/support` answer with a success status, signed out, on phone and
  desktop widths, with no redirect: 2 of 2.
- **SC-002**: 100 % of pages (landing, legal, chooser, 404, support; both languages) have a footer
  support link that opens the support page of their language.
- **SC-003**: All 6 answers per page are visible on load, with no interaction.
- **SC-004**: 0 occurrences of `[LINK]`, "texto a completar", "text to come" and of "video" in
  the landing copy, across the built site.
- **SC-005**: A reviewer finds the contact email, the response time and the account-deletion
  instructions within 30 seconds of opening the page.
- **SC-006**: The support pages pass the site's accessibility check with no critical or serious
  issues and have no horizontal scrolling at 320 px.

## Assumptions

- This feature builds on pull request #3 (partner placeholders and store buttons removed); both
  reach `main` together, or #3 first.
- The copy in the owner's document is final apart from the response time; the English page uses
  the owner's English text as given.
- In-app labels quoted in the answers ("Unirme con un código", "Información personal", etc.)
  match the app as of 2026-12-09; the owner is responsible for keeping them in sync.
- The company line and legal links use the existing Privacy and Terms pages of each language.
- Owner actions outside the repo: confirm written permission from the two endorsing institutions;
  send a test email to `support@tcmlearn.com`; set the Support URL to
  `https://www.tcmlearn.com/soporte` in App Store Connect (version 1.0) and resubmit.
- The site does not need to be launched (indexed, with analytics) for the review; reachable
  pre-launch pages are enough.
