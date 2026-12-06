# Task #03 — Software Design and UML Architecture

## 1. Sitemap
```text
/ (index.html?lang=en|kk|ru)
├── #intro         — Profile Header (Avatar, Name, Bio, Quick Socials, Language Switcher)
├── #timeline      — Chronological Journey (2026 KBTU/Projects/CS2 -> 2024 KBTU -> 2013-2024 School #141)
├── #subjects      — Completed KBTU Coursework (OS Security, Spring Backend, Huawei AI Fundamentals)
├── #projects      — Featured Engineering Work (Ticket Booking System + Tech Stack)
├── #achievements  — CS2 Esports Achievements, Languages (KK/RU/EN/JA), & Future Plans
└── #contact       — Safe Contact Method, Validated Message Composer & Privacy Statement
/404.html          — Custom Error Fallback Page (trilingual recovery link back to /)
```

---

## 2. Low-Fidelity Wireframes

### Desktop Layout (`>= 1024px`, centered Karpathy-inspired single-column editorial flow)
```text
+-----------------------------------------------------------------------+
| [AS] Akezhan Sarkyt     [Intro][Timeline][Subjects][Project][Contact] |
|                                              [ҚАЗ][РУС][ENG]  [Theme] |
+-----------------------------------------------------------------------+
|                                                                       |
|                     (  Monogram Avatar  )                             |
|                   Sarkyt Akezhan Beisengazyuly                        |
|          3rd-year IS Student @ KBTU | Almaty | CS2 Player             |
|                   [Telegram]  [GitHub]  [Contact]                     |
|                                                                       |
|-----------------------------------------------------------------------|
| 2026          | [Current] KBTU Year 3, Ticket Booking, CS2 & Japanese |
| 2024 - Now    | [Education] KBTU — B.S. Information Systems           |
| 2013 - 2024   | [High School] #141 General Secondary School, Almaty   |
|-----------------------------------------------------------------------|
| Completed Subjects                                                    |
|  [ Security of OS ]   [ Spring Backend ]   [ Huawei AI Fundamentals ] |
|-----------------------------------------------------------------------|
| Featured Project: Ticket Booking System                               |
|  Stack badges + architecture highlights + verified test count (83)    |
|-----------------------------------------------------------------------|
| Esports, Languages & Future Plans                                     |
|  [ CS2: Best @ KBTU | 2nd in KZ ]   [ Languages ]   [ Future Plans ]  |
|-----------------------------------------------------------------------|
| Contact & Privacy Statement                                           |
|  [ Name ] [ Topic ] [ Message ] [ Open in Telegram / Copy Draft ]     |
|  Privacy: No trackers, no PII storage, no cookies.                    |
+-----------------------------------------------------------------------+
```

### Mobile Layout (`375px`, collapsible nav + stacked timeline)
```text
+-----------------------------------+
| [AS]        [ҚАЗ][РУС][ENG] [☰]   |
+-----------------------------------+
| ( Avatar )                        |
| Sarkyt Akezhan Beisengazyuly      |
| Bio + [TG] [GH]                   |
|-----------------------------------|
| 2026                              |
| KBTU Year 3, Ticket Booking...    |
|-----------------------------------|
| 2024 - Now                        |
| KBTU — Information Systems        |
|-----------------------------------|
| [Subjects] stacked cards          |
| [Project] stacked card            |
| [Achievements & Plans] stacked    |
| [Contact Form] full-width inputs  |
| [Privacy Statement]               |
+-----------------------------------+
```

---

## 3. UML Diagrams (Editable Mermaid Source)
Editable Mermaid source files are stored in the repository under `docs/diagrams/`:
1. **Sequence Diagram** (`docs/diagrams/sequence-language-contact.mmd`): Models runtime interactions between Visitor, Header, `main.js`, `i18n-data.js`/`localStorage`, and `ContactForm` for language switching and validated message submission.
2. **Component Architecture Diagram** (`docs/diagrams/component-architecture.mmd`): Models static client modules, storage, InfinityFree `.htaccess`/`404.html` boundary, and external public links.

---

## 4. Architecture, Navigation, i18n & Storage Explanation
- **Architecture**: Static Jamstack-free client-side architecture (`index.html` + `styles.css` + `i18n-data.js` + `main.js`). Because InfinityFree is a free shared Apache/PHP host, serving pure static assets eliminates runtime failures, database downtime, and framework build overhead.
- **Page & Component Structure**: Semantic single-page application structured into 6 landmark sections (`#intro`, `#timeline`, `#subjects`, `#projects`, `#achievements`, `#contact`) plus `404.html`. On desktop, sticky top navigation links smoothly scroll to sections and highlight the active section via `IntersectionObserver`. On mobile (`< 768px`), a keyboard-accessible hamburger drawer prevents header crowding while keeping the `ҚАЗ / РУС / ENG` switcher always one tap away.
- **Language-Switching Mechanism**: Every localized DOM node carries `data-i18n="key"` (or `data-i18n-placeholder` / `data-i18n-aria`). `main.js` reads `LOCALES[lang]` from `i18n-data.js`, applies text safely via `textContent` (avoiding `innerHTML` XSS risk), updates `<html lang>`, `<title>`, `<meta name="description">`, and `aria-pressed` states on switcher buttons, and preserves exact scroll position.
- **Storage Approach**: User preferences (`site_lang`, `site_theme`) are stored strictly client-side in `localStorage` wrapped in `try/catch` (for restricted/private browsing), synchronized with `?lang=kk|ru|en` URL query parameters via `history.replaceState` so shared links preserve the chosen language.

---

## 5. Design Decisions and Trade-offs
| Decision | Chosen Option | Alternative Considered | Trade-offs |
|---|---|---|---|
| **D1: Single-Page Chronological Flow vs. Multi-Page HTML** | Single-page chronological flow (`karpathy.ai` style) with sticky section nav | 5 separate HTML files (`about.html`, `projects.html`, etc.) | **Pros**: Instant `<50ms` language switching without losing navigation state, zero duplicate header/footer markup across 3 languages, cohesive narrative. **Cons**: Slightly longer vertical scroll on mobile, mitigated by compact timeline cards and sticky anchor nav. |
| **D2: Embedded JS Dictionary (`i18n-data.js`) vs. `fetch('locales/*.json')`** | Structured JS data file (`i18n-data.js`) separate from HTML/CSS | Runtime `fetch()` of 3 separate JSON files | **Pros**: Works identically on `https://` InfinityFree hosting AND local `file://` preview without CORS errors; zero network latency when switching languages. **Cons**: All 3 language strings load initially (~14 KB total), negligible compared to external frameworks. |
| **D3: Custom Tokenized CSS vs. External CSS Framework** | Custom CSS3 with CSS Custom Properties (tokens) | Bootstrap or Tailwind CDN | **Pros**: Zero CDN single-point-of-failure, `<12 KB` stylesheet, exact `karpathy.ai`-inspired typography and spacing, built-in light/dark theme tokens. **Cons**: Utility classes must be maintained manually inside `styles.css`. |

---

## 6. Reuse and Licensing
- **Project License**: MIT License (`LICENSE`).
- **Reused Inspiration**: Visual layout philosophy (chronological left-date / right-narrative timeline, centered circular avatar, restrained typography) inspired by `karpathy.ai` (no source code or assets copied).
- **Icons & Assets**: 100% original inline SVGs (`24x24` viewBox) and custom `avatar.svg` created for this repository under MIT License; zero third-party fonts or npm packages shipped in `site/`.
