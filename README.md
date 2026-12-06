# Sarkyt Akezhan Beisengazyuly — Personal Website (TSIS #01)

A trilingual (**Kazakh / Russian / English**), responsive, accessible personal website built through a traceable AI-assisted ("vibe-coding") software engineering workflow for **Software Engineering — TSIS #01 (KBTU)**.

Inspired by the restrained chronological storytelling aesthetic of [karpathy.ai](https://karpathy.ai), the site presents Akezhan's education at KBTU and School #141 (Almaty), completed coursework, the **Ticket Booking System** engineering project, competitive Counter-Strike 2 (CS2) achievements, future plans, and a privacy-conscious contact experience.

## Structure

```text
akezhan-personal-site/
├── AGENTS.md                         # Engineering rules, scope, and acceptance criteria
├── LICENSE                           # MIT License
├── README.md                         # Project overview and deployment guide
├── docs/
│   ├── requirements.md               # T1: Scope, FR/NFR, User Stories, Agile Backlog
│   ├── content-privacy-ethics.md     # T2: 3-language inventory, classification, risk assessment
│   ├── design-architecture.md        # T3: Sitemap, wireframes, architecture, trade-offs, reuse
│   ├── testing-traceability.md       # T6: Traceability matrix, 14 test cases, security review
│   ├── ai-evidence.md                # T7: 6+ AI exchanges & agentic review findings
│   └── diagrams/
│       ├── sequence-language-contact.mmd
│       └── component-architecture.mmd
├── site/                             # Upload contents of this folder to InfinityFree htdocs/
│   ├── index.html
│   ├── 404.html
│   ├── .htaccess
│   ├── css/styles.css
│   ├── js/i18n-data.js
│   ├── js/main.js
│   └── assets/avatar.svg
└── submission/
    ├── 01_Report.pdf
    ├── 03_AI_Evidence.pdf
    ├── 04_Demo.txt
    └── screenshots/
```

## Features
- **Complete Trilingual Support (`ҚАЗ` / `РУС` / `ENG`)**: Switches all visible copy, navigation, timeline entries, form labels, validation errors, `<html lang>`, `<title>`, and `<meta name="description">` in-place while preserving URL parameter (`?lang=kk|ru|en`) and `localStorage` preference.
- **Chronological Timeline + Portfolio Sections**: Covers KBTU Information Systems (3rd year), #141 General Secondary School, completed subjects (*Security of Operational Systems*, *Spring Backend*, *Huawei AI Fundamentals*), *Ticket Booking System* full-stack project, CS2 esports achievements (*Best Player of KBTU*, *2nd Place among universities in Kazakhstan*), language learning (*Japanese*), and future plans.
- **Accessibility & Restrained Motion**: Semantic landmarks, skip link, keyboard navigation, ARIA live announcements, high-contrast light/dark theme toggle, and `prefers-reduced-motion` support.
- **Privacy-First Contact**: Public Telegram (`@akezhansarkyt`) and GitHub (`ak1666`) links, explicit Privacy Statement, and a client-side validated message composer that opens Telegram or a pre-filled draft without storing personal data on a server.

## Replacing the Profile Avatar
The site ships with a clean geometric monogram (`site/assets/avatar.svg`). To use a personal photograph later:
1. Place your photo at `site/assets/profile.jpg`.
2. Update the `<img src="assets/avatar.svg" ...>` in `site/index.html` to `assets/profile.jpg` (or keep `onerror` fallback to `assets/avatar.svg`).

## Deploying to InfinityFree
1. Log in to your InfinityFree Hosting Account and open **File Manager** -> `htdocs/`.
2. Upload all files and folders **inside `site/`** (`index.html`, `404.html`, `.htaccess`, `css/`, `js/`, `assets/`) directly into `htdocs/`.
3. Enable Free SSL in InfinityFree (SSL Certificates) and verify the site loads over `https://<your-subdomain>.freedev.app/`.

## Tech Stack & Reuse Attribution
- Vanilla HTML5, CSS3 (Custom Properties, Grid/Flexbox), and ES6+ JavaScript — zero external runtime dependencies.
- Custom inline vector icons (no third-party icon fonts required).
- Layout inspiration: restrained chronological timeline structure inspired by `karpathy.ai` (original code and design implementation authored for this project under MIT License).
