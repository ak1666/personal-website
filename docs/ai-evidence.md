# Task #07 — AI Workflow, Context Engineering & Agentic Code Review

**Platform & Tools Used**: Google Antigravity IDE (`Antigravity` agentic workspace) powered by **Gemini 4 Hydrogen** (primary coordinator + independent `research` subagent for code review), plus local Git (`2.55.0`) and headless Google Chrome for DOM/visual verification.

---

## 1. Initial Prompt & First Usable Output (Task #04 Evidence)
- **Exact Initial Context-Engineered Prompt**:
  > Build a trilingual (`kk`, `ru`, `en`) personal website for **Sarkyt Akezhan Beisengazyuly** (Kazakh: **Сарқыт Әкежан Бейсенғазыұлы**; Russian: **Саркыт Акежан Бейсенгазыулы**), 3rd-year Information Systems student at KBTU (Almaty), previous high school #141, completed subjects (*Security of Operational Systems*, *Spring Backend*, *Huawei AI Fundamentals*), featured project *Ticket Booking System* (Java 25, Spring Boot 3.3.5, PostgreSQL, React 18, Vite, 83 tests), CS2 esports achievements (*Best Player of KBTU*, *2nd Place among Kazakhstan universities*), learning Japanese, public links Telegram `@akezhansarkyt` and GitHub `ak1666`. Follow `docs/requirements.md` and `docs/design-architecture.md` (`karpathy.ai` chronological timeline style), use zero external CDN dependencies, keep content separate in `i18n-data.js`, and strictly omit phone, home address, grades, or fabricated claims.
- **First Usable Output**: Committed at Git hash `f5f533e` (`site/index.html`, `site/css/styles.css`, `site/js/i18n-data.js`, `site/js/main.js`, `site/404.html`, `site/.htaccess`, `site/assets/avatar.svg`) — producing a functional 63.2 KB static trilingual portfolio.

---

## 2. Six Meaningful AI Exchanges (Context-Engineered Workflow)

### Exchange 1 — Planning & Requirements Engineering (`Gemini 4 Hydrogen`)
- **Prompt Summary**: Supplied all 55 slides of TSIS #01 + verified personal profile facts + `TicketBooking/README.md` stack, requesting a privacy-safe requirements baseline (`FR-01`..`FR-10`, `NFR-01`..`NFR-07`, 8 user stories, Given/When/Then ACs) and a 2-iteration backlog before any code generation.
- **Response & Output Used**: Produced `docs/requirements.md`, `docs/content-privacy-ethics.md`, and `docs/design-architecture.md` with editable Mermaid `.mmd` diagrams (committed at `aec6e32`).
- **Verification & Evaluation**: Verified every FR/NFR ID matched TSIS #01 slides 18–23, removed personal email found in local `.gitconfig` from public display to prevent spam, and enforced strict Kazakh Cyrillic spelling.

### Exchange 2 — Implementation (`Gemini 4 Hydrogen`)
- **Prompt Summary**: Context-engineered with `AGENTS.md`, `docs/requirements.md`, `docs/design-architecture.md`, and `TicketBooking/README.md`. Requested Iteration 1 implementation separating HTML, CSS tokens, JS i18n dictionary, and DOM controller.
- **Response & Output Used**: Generated the complete Iteration 1 `site/` bundle (`f5f533e`) with chronological timeline, 3-language switcher, theme toggle, and validated Telegram composer.
- **Problems Found & Fixed**: Visual screenshot at `375px` (`iter1_mobile_kk.png`) revealed horizontal header overflow caused by `.brand-name` + language switcher width.

### Exchange 3 — Agentic Code Review (`research` Subagent — Independent Code Reviewer)
- **Prompt Summary**: Provided repository map and asked an independent read-only reviewer subagent to audit `site/` and `docs/requirements.md` for requirements gaps, security (CSP, XSS, `.htaccess`), accessibility (ARIA, keyboard, WCAG contrast), and maintainability.
- **Response & Output Used**: Returned 18 structured findings with exact file paths/lines and verified WCAG contrast ratios (`5.17:1` to `17.74:1`).
- **Verification**: Independently checked every line reference in `site/` before accepting, correcting, or rejecting each suggestion (detailed in Section 3).

### Exchange 4 — Refactoring & Security/Accessibility Hardening (`Gemini 4 Hydrogen`)
- **Prompt Summary**: Supplied verified Iteration 2 change list: extract `site/js/init.js` (zero-FOWT + progressive `.reveal`), extract `site/js/error404.js`, tighten CSP (`style-src 'self'`), add `Escape` handler, `aria-current="location"`, `aria-invalid`, max-length checks, and `t.me/akezhansarkyt?text=` direct handoff.
- **Response & Output Used**: Implemented and committed Iteration 2 (`bd92ee4`), deriving `SUPPORTED_LANGS` dynamically from `Object.keys(LOCALES)`.
- **Verification**: Re-inspected all diff hunks and confirmed zero inline scripts remained in `index.html` or `404.html`.

### Exchange 5 — Automated Testing (`Gemini 4 Hydrogen` + Headless Chrome)
- **Prompt Summary**: Requested a browser-executed verification suite (`test_runner.html`) testing `1440px`, `768px`, `375px`, and `320px` viewports, language switching, Kazakh UTF-8 rendering, theme toggle, mobile `Escape` key, form bounds validation, external link `rel`, and `404.html`.
- **Response & Output Used**: Built `test_runner.html` served over local `HttpListener` and executed via headless Chrome `--dump-dom`.
- **Problems Found**: Test `overflow_w768` caught a real tablet regression: Russian nav labels overflowed `768px` (`scrollWidth: 936 > clientWidth: 753`) because the mobile drawer breakpoint was `720px`.

### Exchange 6 — Debugging Responsive Breakpoint (`Gemini 4 Hydrogen`)
- **Prompt Summary**: Supplied exact `overflow_w768` measurement (`936px` vs `753px`) and `site/css/styles.css` lines 704–797, asking for a minimal fix preserving desktop layout while eliminating tablet overflow.
- **Response & Output Used**: Widened the collapsible nav media query from `720px` to `900px` (`0da501a`).
- **Verification**: Re-ran the full Chrome DOM suite and verified all 12 automated assertions passed (`overflow_w768`: `753 <= 753`, `overflow_w375`: `360 <= 360`, `overflow_w320`: `305 <= 305`).

---

## 3. Agentic Review Decisions (Accepted, Corrected, Rejected)

### Accepted Suggestions (6 Major Improvements Implemented)
1. **Progressive `.reveal` + No-FOWT `js/init.js`**: Accepted reviewer's finding that `.reveal { opacity: 0 }` hid the page if JS failed; gated animations behind `html.js` set synchronously in `site/js/init.js`, which also eliminated dark-theme flash-of-white. *(Verified: `index.html:10`, `styles.css:667`)*
2. **Mobile Keyboard `Escape`, Focus Return & `aria-current="location"`**: Accepted finding that mobile menu lacked `Escape`/outside-click closing and `aria-current`; implemented in `site/js/main.js` with bottom-scroll fallback for `#contact`. *(Verified: automated `mobile_menu_escape` test passed)*
3. **Contact Form Max-Length, `aria-invalid`, Direct Telegram Link & Popup Check**: Accepted finding that `t.me/share/url` opened a generic picker and `maxlength` was only HTML-enforced; switched to `https://t.me/akezhansarkyt?text=...`, added `MAX_NAME_LEN=80`/`MAX_MESSAGE_LEN=500` checks, `aria-invalid`, and `window.open` null check. *(Verified: `form_validation` test passed)*
4. **Preserve Section Scroll & Re-translate `#form-status` on Language Switch**: Accepted finding; added `getTopVisibleSection()` scroll-delta compensation and `lastStatusKey` re-translation in `applyLanguage()`.
5. **Extract `404.html` Inline Script & Tighten CSP**: Accepted finding; moved logic to `site/js/error404.js` backed by `i18n-data.js` (satisfying `NFR-07`), tightened CSP to `style-src 'self'`, and added `Header always set` in `.htaccess`.
6. **Touch Targets `>= 44px` & Header Overflow Fix**: Accepted finding; set `44px` touch targets on mobile and hid `.brand-name` below `520px`.

### Corrected Suggestion (1)
- **Reviewer Suggestion**: Unconditionally replace `href="css/styles.css"` and `href="index.html"` in `site/404.html` with root-relative `/css/styles.css` and `/index.html` so Apache 404 responses on nested paths (`/foo/bar`) still load styles.
- **Why Corrected**: Unconditional `/css/styles.css` breaks local `file://` testing (`file:///C:/css/styles.css` does not exist) and any subdirectory preview.
- **Corrected Implementation**: Kept relative defaults in `site/404.html` for `file://` compatibility and updated `site/js/error404.js` to switch CSS and Home links to root-relative `/css/styles.css` and `/index.html?lang=...` whenever `window.location.protocol !== "file:"`.

### Rejected Suggestion (1)
- **Reviewer Suggestion**: Add `RewriteCond %{HTTP:X-Forwarded-Proto} !https` in `site/.htaccess` alongside `RewriteCond %{HTTPS} !=on` to handle reverse-proxy SSL termination.
- **Why Rejected**: Combining `HTTPS != on` with `X-Forwarded-Proto` without verifying InfinityFree's exact Apache/proxy headers risks two issues: (a) a client spoofing `X-Forwarded-Proto: https` over plain HTTP can bypass the HTTPS redirect when Apache checks `AND`, and (b) on free hosting origins behind proxy SSL where `%{HTTPS}` remains `off`, adding an `AND` condition does not resolve loops unless `OR` + trusted proxy verification is configured. Keeping clean `RewriteCond %{HTTPS} !=on` (or InfinityFree's native SSL enforcement) is safer and simpler.
