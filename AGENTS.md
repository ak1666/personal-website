# AGENTS.md — Repository Engineering Instructions

## Project Scope
Personal portfolio and academic/esports profile website for **Sarkyt Akezhan Beisengazyuly** (KBTU, 3rd-year B.S. in Information Systems), built for **Software Engineering TSIS #01** following a traceable vibe-coding workflow and deployed as a static site on InfinityFree.

## Repository Map
- `site/` — Production-ready static web root (`index.html`, `404.html`, `.htaccess`, `css/`, `js/`, `assets/`). Upload contents of `site/` directly into InfinityFree `htdocs/`.
- `docs/` — Software engineering artifacts: requirements, content/privacy/ethics review, design/architecture, Mermaid UML sources (`docs/diagrams/*.mmd`), testing & traceability, and AI evidence.
- `submission/` — Final compiled submission deliverables (`01_Report.pdf`, `03_AI_Evidence.pdf`, `04_Demo.txt`, `screenshots/`).

## Commands & Verification
- **Local Preview**: Open `site/index.html` in Chrome/Edge or serve `site/` via any static HTTP server.
- **Automated DOM, i18n, & Responsive Verification**: Run headless Chrome tests against `site/index.html` and `site/404.html` checking all 3 languages (`kk`, `ru`, `en`), viewports (`1440x900`, `375x812`), form validation, ARIA attributes, and console errors.
- **PDF Generation**: Use Chrome headless `--print-to-pdf` from `submission/` report HTML sources.

## Coding & Content Conventions
1. **Truthfulness & Privacy**: Never include fabricated claims, placeholder text ("Lorem ipsum", "TODO"), grades, phone numbers, home addresses, or credentials/secrets.
2. **Trilingual Parity (`kk`, `ru`, `en`)**: Every UI label, heading, bio paragraph, validation message, and `<title>` / `<meta name="description">` must exist in Kazakh (using proper Kazakh Cyrillic letters `ә, ғ, қ, ң, ө, ұ, ү, һ, і`), Russian, and English.
3. **Separation of Concerns**: Keep structure (`site/index.html`), styling (`site/css/styles.css`), translation data (`site/js/i18n-data.js`), and behavior (`site/js/main.js`) cleanly separated.
4. **Accessibility**: Use semantic HTML5 landmarks, skip-to-content link, keyboard-accessible controls, visible focus rings, `aria-pressed` / `aria-live` states, and `prefers-reduced-motion` support.
5. **Static Hosting Compatibility**: Zero build-step or server-side runtime dependencies so the site runs reliably on InfinityFree free hosting over HTTPS.

## Acceptance Criteria Summary
- Public HTTPS site loads cleanly with zero broken links/assets and no console errors.
- Language switcher switches all content & metadata between `kk`, `ru`, and `en` without losing scroll/section context.
- Responsive layout works cleanly on desktop (`>=1024px`) and mobile (`375px`) with zero horizontal overflow.
- All requirements (`FR-01`..`FR-10`, `NFR-01`..`NFR-07`) trace to verified test cases (`TC-01`..`TC-14`).
