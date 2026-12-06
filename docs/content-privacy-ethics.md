# Task #02 — Content, Privacy and Ethical Review

## 1. Trilingual Content Inventory (`kk` / `ru` / `en`)
Every section and UI control is authored across all three required languages with consistent structure and terminology:

| Section / Element | Kazakh (`kk`) | Russian (`ru`) | English (`en`) | Source / Verification |
|---|---|---|---|---|
| **Page Title & Meta** | Сарқыт Әкежан — Жеке веб-сайт | Саркыт Акежан — Персональный сайт | Akezhan Sarkyt — Personal Website | Author-verified |
| **Navigation** | Бет басы, Хронология, Пәндер, Жоба, Жетістіктер, Байланыс | Начало, Хронология, Дисциплины, Проект, Достижения, Контакты | Intro, Timeline, Subjects, Project, Achievements, Contact | Author-verified |
| **Hero / Intro** | Сарқыт Әкежан Бейсенғазыұлы — ҚБТУ 3-курс, Ақпараттық жүйелер, Алматы | Саркыт Акежан Бейсенгазыулы — КБТУ 3 курс, Информационные системы, Алматы | Sarkyt Akezhan Beisengazyuly — KBTU 3rd year, Information Systems, Almaty | User input |
| **Timeline** | 2026 (ҚБТУ, Ticket Booking, CS2, Жапон тілі), 2024–қазір (ҚБТУ), 2013–2024 (№141 мектеп) | 2026 (КБТУ, Ticket Booking, CS2, Японский), 2024–н.в. (КБТУ), 2013–2024 (Школа №141) | 2026 (KBTU, Ticket Booking, CS2, Japanese), 2024–Present (KBTU), 2013–2024 (School #141) | User input |
| **Completed Subjects** | Операциялық жүйелер қауіпсіздігі, Spring Backend, Huawei AI негіздері | Безопасность операционных систем, Spring Backend, Основы ИИ Huawei | Security of Operational Systems, Spring Backend, Huawei AI Fundamentals | User input |
| **Project Showcase** | Ticket Booking System (Java 25, Spring Boot 3.3.5, PostgreSQL, React 18, Vite) | Ticket Booking System (Java 25, Spring Boot 3.3.5, PostgreSQL, React 18, Vite) | Ticket Booking System (Java 25, Spring Boot 3.3.5, PostgreSQL, React 18, Vite) | Local repo `TicketBooking/README.md` |
| **Achievements & Hobbies** | CS2 турнирлері, ҚБТУ үздік ойыншысы, ҚР ЖОО арасында 2-орын, жапон тілін үйрену | Турниры по CS2, лучший игрок КБТУ, 2-е место среди вузов РК, изучение японского | CS2 tournaments, Best Player of KBTU, 2nd place among KZ universities, learning Japanese | User input |
| **Future Plans** | Backend/қауіпсіздік инженерлігі, CS2 Pro бағыты, жапон тілін дамыту | Backend и безопасность систем, развитие в CS2 Pro, углубление японского | Backend & security engineering, pursuing pro-level CS2, advancing Japanese | User input |
| **Contact & Privacy** | Telegram (`@akezhansarkyt`), GitHub (`ak1666`), хабарлама формасы, құпиялылық туралы ескертпе | Telegram (`@akezhansarkyt`), GitHub (`ak1666`), форма сообщения, заявление о конфиденциальности | Telegram (`@akezhansarkyt`), GitHub (`ak1666`), message composer, privacy statement | User input |

---

## 2. Asset & Media Source / Owner Inventory
| Asset | File Path | Source | Owner / License | Notes |
|---|---|---|---|---|
| Monogram Avatar | `site/assets/avatar.svg` | Custom-created SVG for this project | Sarkyt Akezhan (MIT) | Placeholder until optional personal photo (`profile.jpg`) is added |
| UI Icons (Telegram, GitHub, Globe, Sun/Moon, Arrow, Shield) | Inline `<svg>` in `site/index.html` | Custom minimal 24×24 stroke paths authored for this site | Sarkyt Akezhan (MIT) | Zero external icon library dependencies |
| CSS Stylesheet | `site/css/styles.css` | Original stylesheet inspired by `karpathy.ai` layout | Sarkyt Akezhan (MIT) | Uses system font stack (no external font tracking) |
| Trilingual Data & App JS | `site/js/i18n-data.js`, `site/js/main.js` | Original ES6+ scripts authored via AI-assisted workflow | Sarkyt Akezhan (MIT) | Verified line by line |

---

## 3. Personal Data Classification (`Public` / `Private` / `Omitted`)
| Personal Detail | Classification | Rationale |
|---|---|---|
| Full name (EN, RU, KK) | **Public** | Required for academic portfolio identity |
| City (Almaty), University (KBTU), Major (Information Systems, 3rd year) | **Public** | Explicitly required by TSIS #01 brief |
| Previous high school (#141 General Secondary School) | **Public** | Explicitly required by TSIS #01 brief; street address omitted |
| Completed subject names & skill summaries | **Public** | Explicitly required; **grades omitted** per brief |
| *Ticket Booking System* architectural summary | **Public** | Safe academic portfolio evidence; local DB passwords & secrets omitted |
| CS2 achievements & language learning (Japanese) | **Public** | Truthful extracurriculars approved by owner |
| Telegram handle (`@akezhansarkyt`) & GitHub (`ak1666`) | **Public** | Safe professional/public contact channels |
| Personal email (`akezhan.sarkyt@gmail.com`) | **Omitted** | Found in local git config; kept off public page to reduce spam since Telegram was chosen |
| Phone number, home address, IIN / student ID card, transcript/grades | **Private / Omitted** | Strictly prohibited by TSIS #01 privacy rules |
| InfinityFree / GitHub passwords | **Private / Omitted** | Never stored in repository or submission files |

---

## 4. Privacy & Ethical Risk Assessment
1. **Oversharing Risk**: Publishing exact street addresses, personal phone numbers, student ID numbers, or grades creates identity-theft and doxxing risks. **Mitigation**: Only city-level location (Almaty), institution names, course names without grades, and public Telegram/GitHub handles are published.
2. **Copyright & Licensing Risk**: Copying CSS/JS templates or unattributed stock photos violates copyright and academic integrity. **Mitigation**: All HTML, CSS, JS, and SVG icons were authored cleanly from scratch under MIT License, with explicit attribution of layout inspiration (`karpathy.ai`).
3. **False Claims & AI Hallucination Risk**: LLMs often invent GPA numbers, fake internships, or non-existent certificates. **Mitigation**: Every claim in `i18n-data.js` was cross-checked directly against Akezhan's stated facts and the actual `TicketBooking/README.md` stack (`Java 25`, `Spring Boot 3.3.5`, `PostgreSQL`, `React 18`, `Vite`, `83 tests`).
4. **Bias in Generated Text**: AI-generated bios can exaggerate ("world-class", "expert") or misrepresent Kazakh names using Russian transliteration rules. **Mitigation**: Tone is grounded and factual ("3rd-year student", "aspiring CS2 pro player"), and the Kazakh name strictly uses Kazakh letters (`Сарқыт Әкежан Бейсенғазыұлы`).
5. **Account & Hosting Security Risk**: Static sites on shared hosting can suffer from insecure links, XSS in interactive forms, or exposed config files. **Mitigation**: Enforced HTTPS via `.htaccess`, sanitized DOM updates using `textContent` (never `innerHTML` with user input), `rel="noopener noreferrer"` on external links, and zero `.env` or secret files in `site/`.

---

## 5. Safe Contact Method
Visitors can contact Akezhan via:
- Direct public links to **Telegram** (`https://t.me/akezhansarkyt`) and **GitHub** (`https://github.com/ak1666`).
- An accessible **client-side Message Composer** (Name, Topic, Message) that validates fields locally in `kk`/`ru`/`en`, formats the message safely in memory, and opens a pre-filled Telegram share link or copies the draft to the clipboard—requiring **zero backend email credentials, zero database storage, and zero exposure of personal email or phone numbers**.
