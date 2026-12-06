# Task #01 — Requirements Baseline and Agile Plan

## 1. Project Overview & Target Audience
**Project**: Trilingual Personal Website for **Sarkyt Akezhan Beisengazyuly** (3rd-year B.S. in Information Systems, KBTU).
**Target Audience**:
1. Software Engineering course instructors & Teaching Assistants evaluating TSIS #01 engineering rigor.
2. Tech recruiters, internship mentors, and backend engineering peers reviewing KBTU coursework and the *Ticket Booking System* project.
3. Esports teammates, university tournament organizers, and CS2 community contacts.

**User Goals**:
- Quickly understand Akezhan's academic background (KBTU, Information Systems, School #141 Almaty), technical coursework, and software engineering capabilities.
- Inspect verified project evidence (*Ticket Booking System*) and competitive CS2 achievements without navigating cluttered pages.
- Read all content seamlessly in **Kazakh**, **Russian**, or **English** on both desktop and mobile devices.
- Reach Akezhan safely via public contact channels while respecting personal privacy.

## 2. Scope, Constraints, Risks & Exclusions
- **In Scope**: Single-page responsive portfolio with chronological timeline, dedicated semantic sections (Intro, Timeline/Education, Subjects, Projects, Esports & Hobbies, Future Plans, Contact & Privacy), trilingual i18n (`kk`/`ru`/`en`), light/dark theme toggle, accessible navigation, client-side contact message composer/validation, custom `404.html`, and InfinityFree HTTPS deployment.
- **Constraints**:
  - Free static hosting on InfinityFree (`htdocs/`) — no paid domain/hosting, no Node.js server runtime required in production.
  - Strict privacy boundary: no home address, phone number, personal IDs, course grades, or unapproved third-party photos.
  - Deadline: December 6, 2026, 23:59:59.
- **Risks**:
  1. Incomplete or machine-awkward Kazakh/Russian translations -> Mitigated by explicit Kazakh Cyrillic review (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`) and parity checks across all keys.
  2. External CDN blocking or slow loads on InfinityFree -> Mitigated by zero external runtime CSS/JS/font dependencies.
  3. Broken form behavior on static hosting without PHP mail server -> Mitigated by validated client-side composer with instant Telegram/copy handoff and graceful error messages.
- **Exclusions**:
  - No user authentication/login portal (since no private photos or restricted areas are published; cosmetic login pages earn no credit).
  - No server-side database or paid analytics trackers.

---

## 3. Functional Requirements (10 FRs)
| ID | Requirement | Priority |
|---|---|---|
| **FR-01** | **Trilingual Content Rendering**: The website shall render all essential content, navigation labels, section headings, buttons, and footer privacy text in Kazakh (`kk`), Russian (`ru`), and English (`en`). | Must |
| **FR-02** | **In-Place Language Switching**: A visitor shall be able to switch among `ҚАЗ`, `РУС`, and `ENG` from the persistent top header on any viewport without losing their current section or scroll position. | Must |
| **FR-03** | **Language Metadata & Persistence**: Switching languages shall update `<html lang>`, `<title>`, `<meta name="description">`, URL query parameter (`?lang=`), and `localStorage` preference. | Must |
| **FR-04** | **Profile & Chronological Timeline**: The website shall present Akezhan's KBTU education (3rd year, Information Systems), previous high school (#141, Almaty), and milestones in a chronological timeline inspired by `karpathy.ai`. | Must |
| **FR-05** | **Completed Subjects Portfolio**: The website shall display accurate descriptions of completed KBTU courses (*Security of Operational Systems*, *Spring Backend*, *Huawei AI Fundamentals*) without publishing grades. | Must |
| **FR-06** | **Project Showcase**: The website shall showcase the *Ticket Booking System* project with accurate architecture/stack details (Java 25, Spring Boot 3.3.5, PostgreSQL, React 18, Vite) and safe links. | Must |
| **FR-07** | **Achievements, Hobbies & Future Plans**: The website shall present CS2 achievements (*Best Player of KBTU*, *2nd Place among universities in Kazakhstan*), language learning (*Japanese*), and future engineering/esports plans. | Must |
| **FR-08** | **Safe Contact & Validation**: The website shall provide public Telegram (`@akezhansarkyt`) and GitHub (`ak1666`) links plus a validated contact message composer that displays localized validation errors and prepares a Telegram/clipboard message without exposing private personal data. | Must |
| **FR-09** | **Privacy Statement & Graceful 404**: The website shall display a concise privacy statement explaining no tracking/no PII collection, and provide a trilingual/helpful `404.html` page. | Should |
| **FR-10** | **Theme Toggle & Motion Enhancement**: The website shall provide a light/dark theme toggle persisted in `localStorage` and subtle scroll/entrance animations that respect `prefers-reduced-motion`. | Could |

---

## 4. Non-Functional Requirements (7 NFRs)
| ID | Category | Requirement |
|---|---|---|
| **NFR-01** | **Responsiveness** | All sections, navigation controls, timeline rows, and forms shall adapt cleanly from `320px` mobile screens to `1440px+` desktop displays with zero horizontal overflow. |
| **NFR-02** | **Usability** | A first-time visitor shall be able to locate education, project evidence, language switcher, and contact method within 2 clicks/scrolls, with clear active section feedback. |
| **NFR-03** | **Accessibility** | The site shall use semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`), skip-to-content link, keyboard-focusable controls, visible focus outlines, `aria-pressed` states, `aria-live` status updates, and WCAG AA contrast (`>= 4.5:1`). |
| **NFR-04** | **Privacy** | Zero private identifiers (phone number, home address, IIN, grades, documents) and zero third-party tracking scripts or cookies shall be present. |
| **NFR-05** | **Security** | Production deployment shall enforce HTTPS (`.htaccess`), use `rel="noopener noreferrer"` on all external links, neutralize HTML injection in form previews via `textContent`, and include zero hardcoded credentials. |
| **NFR-06** | **Performance** | Total initial transfer size (without optional user photo) shall stay under `100 KB` with zero external render-blocking CDN dependencies and instant (`< 50 ms`) client-side language switching. |
| **NFR-07** | **Maintainability** | Structure (`index.html`), styling (`styles.css`), i18n text (`i18n-data.js`), and behavior (`main.js`) shall be modularly separated so adding a 4th language (e.g., Japanese) requires only adding a new locale key object. |

---

## 5. User Stories & Acceptance Criteria (8 Stories, 12+ ACs)
- **US-01** *(Language Switching)*: As a multilingual recruiter or instructor, I want to switch between Kazakh, Russian, and English at any time so I can read the profile in my preferred language.
  - **AC-01**: *Given* the page is loaded in English, *When* the user clicks `ҚАЗ` in the header, *Then* all visible headings, navigation items, timeline entries, buttons, and `<html lang="kk">` update immediately without reloading or resetting scroll position.
  - **AC-02**: *Given* the user selected `ru`, *When* the page is refreshed, *Then* Russian remains active via `localStorage` or `?lang=ru`.
- **US-02** *(Academic Verification)*: As an instructor, I want to inspect Akezhan's KBTU major, high school, and completed subjects so I can verify truthful academic content without grades.
  - **AC-03**: *Given* the user views the Education & Timeline section, *When* they read the entries in any of the 3 languages, *Then* KBTU (3rd year, Information Systems), School #141 (Almaty), and all 3 completed subjects appear with accurate descriptions and zero grades.
- **US-03** *(Project Inspection)*: As a technical reviewer, I want to review the *Ticket Booking System* summary and stack so I can evaluate engineering skills.
  - **AC-04**: *Given* the user navigates to Projects, *When* they view the Ticket Booking card, *Then* the stack (Java 25, Spring Boot 3.3.5, PostgreSQL, React 18, Vite) and safe links render without broken URLs.
- **US-04** *(Esports & Interests)*: As a visitor, I want to read about CS2 achievements and language learning so I get a complete picture of Akezhan beyond coursework.
  - **AC-05**: *Given* the user scrolls to Achievements & Hobbies, *When* rendered in `kk`, `ru`, or `en`, *Then* KBTU Best Player, 2nd Place among Kazakhstan universities in CS2, and Japanese language learning are accurately displayed.
- **US-05** *(Mobile Usability)*: As a mobile visitor, I want a responsive navigation menu and readable single-column layout so I can browse comfortably on a smartphone.
  - **AC-06**: *Given* a `375x812` mobile viewport, *When* the user opens the mobile menu toggle and navigates sections, *Then* all text wraps cleanly with `0px` horizontal overflow and `>= 44px` touch targets.
- **US-06** *(Safe Contact & Validation)*: As a visitor, I want to send a message or reach Akezhan on Telegram with clear validation feedback so I know my inquiry is properly formatted.
  - **AC-07**: *Given* an empty or invalid contact form submission, *When* the user clicks Send, *Then* localized inline validation errors appear in `aria-live` without submitting or reloading.
  - **AC-08**: *Given* valid name and message inputs, *When* the user submits the form, *Then* a safe encoded Telegram draft action and copy-to-clipboard confirmation appear without storing PII on any server.
- **US-07** *(Accessibility & Reduced Motion)*: As a keyboard-only or screen-reader user, I want skip links, semantic landmarks, and high contrast so I can navigate independently.
  - **AC-09**: *Given* keyboard-only navigation (`Tab`), *When* pressing Tab from page load, *Then* the skip-to-content link is first focusable, all interactive buttons have visible focus rings, and theme contrast meets WCAG AA.
  - **AC-10**: *Given* `prefers-reduced-motion: reduce`, *When* the page loads and scrolls, *Then* reveal animations are disabled/instant.
- **US-08** *(Graceful Errors & Privacy)*: As a security-conscious visitor, I want a privacy notice and custom 404 fallback so broken URLs fail gracefully and data handling is transparent.
  - **AC-11**: *Given* the user scrolls to the footer, *When* inspecting the privacy statement, *Then* it clearly states no cookies/trackers or private data storage are used.
  - **AC-12**: *Given* a visitor opens `404.html`, *When* the page renders, *Then* it displays a clean localized message and a working link back to `index.html`.

---

## 6. Prioritized Backlog & Two-Iteration Agile Plan
| Backlog ID | Story / Task | Priority | Iteration | Status |
|---|---|---|---|---|
| BL-01 | Define baseline requirements, privacy rules, sitemap & wireframes | High | Iteration 1 | Done |
| BL-02 | Build semantic HTML5 layout (`karpathy.ai` chronological style) + base CSS | High | Iteration 1 | Done |
| BL-03 | Implement complete `kk`/`ru`/`en` dictionary & dynamic switcher (`FR-01`..`FR-03`) | High | Iteration 1 | Done |
| BL-04 | Populate truthful KBTU, School #141, TicketBooking, CS2 & Japanese content (`FR-04`..`FR-07`) | High | Iteration 1 | Done |
| BL-05 | Implement validated Contact composer, Privacy Statement & `404.html` (`FR-08`, `FR-09`) | Medium | Iteration 2 | Done |
| BL-06 | Add Light/Dark theme toggle, subtle reveal animations & mobile drawer (`FR-10`, `NFR-01`) | Medium | Iteration 2 | Done |
| BL-07 | Execute independent agentic review & apply accepted/corrected fixes | High | Iteration 2 | Done |
| BL-08 | Run headless Chrome automated tests (14 TCs) + manual user test + InfinityFree launch | High | Iteration 2 | In Progress (Hosted check pending user upload) |

### Supervision Checkpoint Change Log
- **Checkpoint #01 (Requirements Approval)**: Confirmed strict Kazakh Cyrillic orthography (`Сарқыт Әкежан Бейсенғазыұлы`), removed all private identifiers/grades, scoped out authentication because no restricted content exists.
- **Checkpoint #02 (Design Approval)**: Selected `karpathy.ai` chronological timeline layout over multi-page architecture to minimize navigation friction across 3 languages on free static hosting.
- **Checkpoint #03 (Prototype Review)**: Saved Iteration 1 prototype; identified need for stronger mobile menu ARIA state management, `?lang=` URL sync, and explicit copy-fallback in contact composer.
- **Checkpoint #04 (Quality & Agentic Review)**: Incorporated 4 agentic review improvements (CSP/security meta & `.htaccess` headers, keyboard Escape handler for mobile menu, strict input length/URL safety, and complete `404.html` localization).
- **Checkpoint #05 (Launch Review)**: Finalized production `site/` bundle, verified local/headless tests, and prepared InfinityFree HTTPS deployment package.
