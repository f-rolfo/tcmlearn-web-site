# Feature Specification: TCM Learn Landing Page

**Feature Branch**: `001-landing-page`

**Created**: 2026-12-07

**Status**: Draft

**Input**: User description: "/Users/facundo/Downloads/tcmlearn-website-handoff.zip /Users/facundo/Downloads/website-handoff.md" — the design handoff package for the TCM Learn marketing website (approved single-page design, image assets, and handoff notes). This feature covers step 1 of the handoff ("Site PR"): building the public landing page exactly as designed, plus an English version of it and the public Privacy and Terms pages in both languages (clarified 2026-12-07). Hosting, CI and launch configuration (handoff steps 2 and 3) are a separate, later feature.

## Overview

TCM Learn is a mobile app for studying Traditional Chinese Medicine (MTC): acupuncture, moxibustion, herbal medicine and auriculotherapy, with a manual, an interactive 3D atlas, technique videos and spaced-repetition review. The website is a one-page marketing site, in Spanish and English, that explains the app, shows its real screens, presents its endorsing institutions and the company behind it (MaindsCode), and points visitors to download the app or get in touch.

The approved design is the source of truth. The Spanish page must match it in content, layout, colors, typography and motion, with copy reproduced verbatim from the design file. The English page is the same page with translated copy. The site also publishes the app's Privacy Policy and Terms of Use, which the app stores require as public addresses.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Understand the app and how to get it (Priority: P1)

A prospective learner (student, teacher, self-taught practitioner) arrives at the site, reads in a few seconds what TCM Learn is, scrolls through what the app offers, which disciplines it covers, who it is for and how studying works, and finds where to download the app or write to support.

**Why this priority**: This is the reason the site exists. With only this story built (static content, no interactions), the site already informs visitors and routes them to the stores or to support.

**Independent Test**: Open the page on desktop and on a phone; confirm every section from the handoff table appears in order with its exact copy, the header navigation jumps to each section, and the download and contact actions are reachable.

**Acceptance Scenarios**:

1. **Given** a visitor on a desktop browser, **When** the page loads, **Then** they see the sticky header (logo, nav, "Hablemos" button) and the hero with the headline "El contenido más completo de MTC en un solo lugar." and the buttons "Descargar la app" and "Ver el atlas 3D".
2. **Given** the visitor is anywhere on the page, **When** they click a header nav item (Atlas 3D, La app, Contenido, Método, Instituciones, Nosotros), **Then** the page scrolls to that section and the header stays visible.
3. **Given** the visitor clicks "Hablemos" or "Descargar la app", **When** the page scrolls, **Then** it lands on the contact section with the App Store and Google Play buttons and the support email link.
4. **Given** the visitor clicks the support email link in the contact section or the footer, **Then** their mail client opens addressed to support@tcmlearn.com.
5. **Given** a visitor on a phone (viewport narrower than 900 px), **When** they scroll the page, **Then** every section is readable without horizontal scrolling, multi-column layouts stack into one column, and the endorsement row wraps without breaking institution names.

---

### User Story 2 - Explore the app through its real screens (Priority: P2)

A visitor wants to see what the app actually looks like before downloading. In the hero they tap the tabs of a phone mock-up to move between the app's five main screens. In the atlas section they switch between the three body views and the two body types, and watch a short demo of tapping an acupuncture point and seeing its information sheet.

**Why this priority**: The interactive phones are the page's main differentiator and the strongest proof of the product, but the page still works without them.

**Independent Test**: In the hero, tap each of the five tabs and confirm the screen changes; in the atlas section, wait to observe the automatic tour, then pick a view and a body and confirm the shown screen matches; watch the point-tap demo in the Liso view.

**Acceptance Scenarios**:

1. **Given** the page has loaded, **Then** the hero phone shows the Inicio screen.
2. **Given** the hero phone, **When** the visitor taps the Manual, Atlas, Práctica, Repaso or Inicio tab area, **Then** the phone cross-fades to that screen and nothing else happens.
3. **Given** the visitor has not interacted with the atlas controls, **Then** the atlas phone starts on Liso / Masculino and every 7.2 seconds advances Liso → Rayos X → Órganos → Liso, switching body type each time it returns to Liso.
4. **Given** the automatic tour is running, **When** the visitor picks a "Vista" option, **Then** the tour stops for good and the phone shows the picked view.
5. **Given** any atlas state, **When** the visitor picks a "Cuerpo" option, **Then** the phone shows the same view for the picked body, and the picked options are visibly highlighted.
6. **Given** the atlas phone shows the Liso view, **Then** a 7-second looping demo plays: a finger appears, presses the point on the chest (Vaso Concepción line, nipple level), a ripple and a selection ring appear, and the app's "Centro del Tórax 膻中" sheet rises from below, holds, and fades out; the demo restarts whenever Liso is shown again and is hidden in the other views.

---

### User Story 3 - Trust the content and the people behind it (Priority: P3)

An institution, a teacher, or a careful student wants to know whether the content is reliable and who builds the app. They see the endorsing institutions near the top, the section for institutions with the "Pedir una demo" action, and the "Quiénes somos" section about MaindsCode and its partnership with the two institutions.

**Why this priority**: Credibility drives institutional sales and adoption, but it builds on the content from P1.

**Independent Test**: Confirm the endorsement row shows both institutions with their logos and full names, the institutions section shows its four benefits and its demo action, and the "Quiénes somos" section shows the MaindsCode logo and texts and the two partner cards.

**Acceptance Scenarios**:

1. **Given** the visitor scrolls past the atlas section, **Then** they see "AVALADO POR" followed by the IAMTC logo and name and the Fundación logo and name, separated by a thin divider.
2. **Given** the institutions section, **When** the visitor clicks "Pedir una demo", **Then** they reach a way to contact the team (the contact section).
3. **Given** the "Quiénes somos" section, **Then** it shows the MaindsCode logo with the subtitle "Software · Inteligencia artificial · Cloud" centered beneath it, the two paragraphs about MaindsCode, the "Una alianza para la Medicina China" block, and the two partner cards with their placeholder presentation texts.

---

### User Story 4 - Comfortable, accessible experience for every visitor (Priority: P3)

A visitor who prefers reduced motion, uses a screen reader, or navigates by keyboard can use the whole page.

**Why this priority**: Required for a public site and part of the approved design; it refines the experience of all other stories.

**Independent Test**: Turn on the operating system's reduced-motion setting and reload; navigate with the keyboard only; inspect the page with a screen reader or accessibility checker.

**Acceptance Scenarios**:

1. **Given** the visitor's system asks for reduced motion, **When** the page loads, **Then** no element animates (no drifting background words, no reveal-on-scroll, no automatic point demo motion), and all content is fully visible.
2. **Given** a keyboard-only visitor, **When** they press Tab through the page, **Then** every link, button, phone tab and atlas option can be reached and activated, with a visible focus indicator.
3. **Given** a screen reader, **Then** every meaningful image has a Spanish text alternative, the phone tab buttons are announced by their names (Inicio, Manual, Atlas, Práctica, Repaso), and the decorative background words are ignored.
4. **Given** a browser that does not support scroll-linked reveal animations, **Then** all sections are shown fully, without the reveal effect.

---

### User Story 5 - Read the site and the legal texts in English or Spanish (Priority: P2)

An English-speaking visitor, or an app-store reviewer, opens the site's main address and lands on the page in their language. From the footer they can switch language and open the Privacy Policy and the Terms of Use, which the app stores link to.

**Why this priority**: The stores need public Privacy and Terms addresses before the app can be published, and the app already ships in both languages. The English landing page widens the audience but depends on P1.

**Independent Test**: Open the site's main address with the browser set to English, then to Spanish; switch language from the footer; open Privacidad / Términos (Spanish) and Privacy / Terms (English) and compare their text with the app's legal texts v1.0.0.

**Acceptance Scenarios**:

1. **Given** a first-time visitor whose browser prefers English, **When** they open the site's main address, **Then** they are taken to the English page; a visitor preferring Spanish, or any other language, is taken to the Spanish page.
2. **Given** a visitor on either page, **When** they use the footer language switch, **Then** they land on the same page in the other language, and later visits to the main address go to the language they picked.
3. **Given** the English page, **Then** every section, interaction and image of the Spanish page is present, with all copy and image text alternatives in English, and the page declares itself as English.
4. **Given** a visitor on either language, **When** they click the Privacy or Terms footer link, **Then** they open that document in the same language, with its full text, version and date as in the app.
5. **Given** an app-store reviewer, **When** they open the Privacy or Terms address directly, **Then** the page loads without passing through the language chooser and links to the same document in the other language.

---

### Edge Cases

- **JavaScript disabled or failing**: all static content, navigation and links still work; the hero phone shows the Inicio screen and the atlas phone shows Liso / Masculino without the tour.
- **Fast repeated clicks** on phone tabs or atlas options: the final choice wins; screens never show blended or empty states for more than the cross-fade duration.
- **Visitor picks a "Cuerpo" option during the automatic tour**: the body changes immediately and the tour continues (only a "Vista" choice stops it).
- **Slow connection**: text is readable before the phone screenshots finish loading; images reserve their space so the layout does not jump.
- **Very wide screens**: content stays within the 1200 px content width, centered; section backgrounds still span the full width.
- **Very narrow phones (320 px wide)**: no horizontal scrolling; institution names wrap onto new lines as whole names.
- **Text inside white cards on dark or burgundy sections**: always rendered in dark ink so it never disappears against the white card.
- **Store links not yet available**: the App Store and Google Play buttons are shown with their placeholder targets as in the design until real URLs exist.
- **Browser with no language preference, or JavaScript disabled at the main address**: the visitor still reaches the Spanish page (or a plain choice of both languages); the main address never shows a blank page.
- **Visitor shares a link to a section of the English page** (e.g. the atlas): it opens the English page at that section, not the language chooser.
- **Legal texts change in the app**: the website shows the version the app shows; updating them is a content update, not a redesign.

## Requirements *(mandatory)*

### Functional Requirements

**Page structure and content**

- **FR-001**: The site MUST present the landing page in Spanish and in English, each at its own stable address and declared in its language, each containing, in this order: header, hero (`inicio`), atlas (`atlas`), endorsement row, "01 La app" (`app`), "02 Contenido" (`contenido`), "03 Para quién" (`para-quien`), "04 Método" (`metodo`), "05 Instituciones" (`instituciones`), "06 Quiénes somos" (`nosotros`), contact (`contacto`, with the download anchor `descargar`), and footer.
- **FR-002**: On the Spanish page, all visible copy, image text alternatives, colors, background gradients, typography (heading, body and Chinese typefaces and weights), spacing, content width (1200 px) and side padding (32 px) MUST match the approved design file in the handoff package; copy MUST be reproduced verbatim, including the Argentine voseo forms ("Tocá", "Empezá", "podés"). The English page MUST match the same design with all copy and image text alternatives translated into English; Chinese characters stay as they are.
- **FR-003**: Each section MUST be reachable by a stable in-page address using its section id, and the header nav items MUST link to Atlas 3D, La app, Contenido, Método, Instituciones and Nosotros.
- **FR-004**: The header MUST stay visible at the top while scrolling, with a translucent white background.
- **FR-005**: "Hablemos", "Descargar la app" and "Pedir una demo" MUST take the visitor to the contact section; "Ver el atlas 3D" MUST take the visitor to the atlas section.
- **FR-006**: The contact section and footer MUST link to `mailto:support@tcmlearn.com`; the contact section MUST show App Store and Google Play buttons using placeholder destinations until real store URLs are provided.
- **FR-007**: The "La app" section MUST show four feature cards (Manual, Atlas 3D, Práctica, Repaso); "Contenido" four discipline cards (Acupuntura 針灸, Auriculoterapia 耳針, Moxibustión 艾灸, Fitoterapia 中藥) with the name and description vertically centered against the red character box; "Para quién" four audience cards; "Método" four numbered steps (Leer, Ubicar, Ver, Repasar); "Instituciones" four benefit rows — all with the exact texts from the design.
- **FR-008**: Text inside white cards placed on dark or burgundy sections MUST use the dark ink color so it stays legible.
- **FR-009**: The endorsement row MUST show both institutions' logos and full names, never breaking a name across lines, and MUST wrap onto multiple lines on narrow screens.
- **FR-010**: The footer MUST be the thin variant from the design, with the small 氣 mark, "© 2026 TCM Learn", and links Privacidad, Términos, Soporte, and the language switch (FR-021); Privacidad/Términos MUST open the legal pages in the current language (FR-022).

**Interactions**

- **FR-011**: The hero phone MUST show one of five real app screens (Inicio, Manual, Atlas, Práctica, Repaso), default Inicio, switched by five labeled tap areas over the phone's tab bar, with a cross-fade of about 0.35 s. Switching screens is the only action the phone allows.
- **FR-012**: The atlas phone MUST show one of six real atlas screens (views Liso, Rayos X, Órganos × bodies Femenino, Masculino), selected by a "Vista" option group and a "Cuerpo" option group, with a cross-fade of about 0.6 s and the selected options highlighted as in the design.
- **FR-013**: Until the visitor picks a "Vista" option, the atlas phone MUST run an automatic tour starting at Liso / Masculino, advancing every 7.2 s through Liso → Rayos X → Órganos → Liso and switching body type on each return to Liso.
- **FR-014**: While the Liso view is shown, the atlas phone MUST play the 7-second looping point-tap demo (finger, ripple, selection ring, and the real "Centro del Tórax 膻中" information sheet), with the timing and positions given in the design; it MUST restart when Liso is shown again and MUST NOT appear in the other views.
- **FR-015**: The hero background MUST show the 18 Chinese/Spanish words from the design at their positions and opacities, upright (never rotated), slowly drifting, and hidden from assistive technologies.
- **FR-016**: Sections marked for reveal MUST fade and slide in as they enter the viewport, completing by the time 60 % of the entry range has passed; where the browser cannot do this, content MUST simply be shown.

**Accessibility, performance and privacy**

- **FR-017**: When the visitor's system requests reduced motion, the page MUST disable all animations while keeping all content visible.
- **FR-018**: Every interactive element MUST be operable by keyboard with a visible focus indicator, and every meaningful image MUST carry a text alternative in the page's language (on the Spanish page, the one from the design).
- **FR-019**: The page MUST be fully static — no accounts, forms, server-side processing or data collection — and MUST NOT set cookies or load third-party resources at runtime (fonts and images are served by the site itself).
- **FR-020**: The page MUST render correctly in the current versions of the major desktop and mobile browsers (Chrome, Safari, Firefox, Edge) at viewport widths from 320 px to 1920 px.

**Open scope items**

**Languages and legal pages**

- **FR-021**: The footer "ES · EN" item MUST switch between the Spanish and English versions of the current page, showing the current language as selected. The site's main address MUST send first-time visitors to English when their browser prefers English and to Spanish otherwise, MUST remember a language the visitor picked, and MUST make this choice in the visitor's browser (not on the server). Each page MUST tell search engines about its other-language version.
- **FR-022**: The site MUST publish the Privacy Policy, the Terms of Use and the Credits page they link to as standalone pages in Spanish and English, at stable addresses suitable for the app-store listings (Spanish at `/privacidad`, `/terminos`, `/creditos`, the addresses the app project already reserves for the stores), with text taken from the app's legal texts v1.0.0 in each language (the same texts the app shows) and their version and date. They MUST use the site's header, footer and typography, be readable on phones, and link to the same document in the other language.

### Key Entities *(content, not stored data)*

- **Section**: a named, addressable block of the page with an id, background treatment, eyebrow, heading and content.
- **App screen**: a real screenshot of the app (5 hero screens, 6 atlas screens, 1 point sheet) with its Spanish text alternative.
- **Content card**: a feature, discipline, audience, method step or institution benefit, each with a name, optional Chinese characters, and descriptive text.
- **Partner**: an endorsing institution (IAMTC, Fundación Cultural Tradicional China) with logo, full name and a presentation text (placeholder for now).
- **Legal document**: Privacy Policy, Terms of Use or Credits, in Spanish and English, with version (v1.0.0), date and full text matching the app.
- **Language version**: Spanish or English rendering of a page, with its own address and a link to its counterpart.
- **Background word**: a Chinese term with its Spanish name, position, size, opacity and drift timing.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A side-by-side review against the approved design at 1440 px and 390 px widths finds no differences in copy, section order, colors or layout beyond sub-pixel rendering differences.
- **SC-002**: 100 % of header nav items, call-to-action buttons and contact links reach their intended destination on first click, on desktop and on phones.
- **SC-003**: A first-time visitor can find how to download the app or contact support within 10 seconds of the page loading.
- **SC-004**: The main headline and hero text are visible within 2 seconds on a typical mobile connection, and the layout does not shift noticeably while images load.
- **SC-005**: An automated accessibility audit of the page reports no critical or serious issues, and all interactive elements can be operated by keyboard alone.
- **SC-006**: With reduced motion requested, zero elements animate and 100 % of the content is visible.
- **SC-007**: The page sets zero cookies and makes zero requests to third-party domains when loaded.
- **SC-008**: At 320 px wide, no section causes horizontal scrolling.
- **SC-009**: A visitor whose browser prefers English reaches the English page from the main address with no visible intermediate page and no extra click, and every page has a working link to its other-language version.
- **SC-010**: The Privacy, Terms and Credits pages in both languages match the app's legal texts v1.0.0 word for word, and each has a public address that can be pasted into the App Store and Google Play listings.

## Assumptions

- Scope is the landing page (handoff step 1) in Spanish and English, plus the Privacy, Terms and Credits pages in both languages. Hosting on Netlify, the preview-only/noindex mode, analytics, CI, sitemap, robots file, 404 page and launch configuration are delivered by a later hosting feature; the open hosting questions (Netlify site name, analytics, tracked links) are deferred to it.
- The page must not change the approved content or design; known content gaps are shipped as designed: placeholder store links (`[LINK]`), placeholder partner presentation texts, and the current `phone-repaso` screenshot (which shows an app bug to be fixed in the app and re-captured later).
- The English landing copy is translated during this feature from the Spanish design copy, and the owner reviews it before launch. No separate English design exists.
- The legal texts come from the app prototype (`docs/reference/tcmlearn_prototype.html`, `window.APP_LEGAL` and `window.APP_LEGAL_EN`, markdown, v1.0.0); access to that repository or file is needed during implementation.
- The website keeps the Argentine voseo copy from the design; aligning with the app's neutral "tú" is a separate content decision for the owner.
- The point-tap demo position on the chest is used as given in the design; the owner will confirm visually that it sits on VC17.
- The IAMTC logo is used as provided; replacing it with a lighter file is a later optimization.
- Footer "Soporte" stays a link to support@tcmlearn.com in both languages.
- Fonts are self-hosted so the page loads nothing from third parties and stays cookie-free, without changing the look.
- Everything in the repository (code, comments, commits, docs) is written in English; only the website copy is Spanish.
- The project constitution is not yet ratified; no additional project-wide constraints apply beyond the handoff rules.
