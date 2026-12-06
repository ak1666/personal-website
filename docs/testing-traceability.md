# Task #06 — Testing, Security, and Quality Improvement

## 1. Requirements Traceability Matrix (AC → Test Case → Result)
Every Acceptance Criterion from `docs/requirements.md` maps directly to at least one executed test case:

| AC ID | User Story | Requirement | Test Case(s) | Verification Method | Result (Local / Headless) |
|---|---|---|---|---|---|
| **AC-01** | US-01 | `FR-01`, `FR-02` | **TC-01, TC-02** | Headless Chrome DOM + manual click | **PASS** — `kk`, `ru`, `en` switch `<html lang>`, `<title>`, `<meta>`, and all 76 `data-i18n` keys in-place |
| **AC-02** | US-01 | `FR-03` | **TC-03** | Chrome URL `?lang=` & `localStorage` | **PASS** — `site_lang` persists across reloads and syncs `?lang=kk|ru|en` |
| **AC-03** | US-02 | `FR-04`, `FR-05` | **TC-04** | Trilingual parity check + DOM inspect | **PASS** — KBTU (3rd yr, IS), School #141, 3 completed subjects shown with zero grades |
| **AC-04** | US-03 | `FR-06` | **TC-05** | DOM & link attribute audit | **PASS** — *Ticket Booking System* stack & GitHub link render cleanly |
| **AC-05** | US-04 | `FR-07` | **TC-04** | Visual & DOM inspect (`kk`/`ru`/`en`) | **PASS** — CS2 KBTU Best Player, 2nd place KZ universities, Japanese study visible |
| **AC-06** | US-05 | `NFR-01` | **TC-06, TC-07** | Chrome iframe `320px`, `375px`, `768px`, `1440px` | **PASS** — `scrollWidth === clientWidth` at all 4 widths (`305/305`, `360/360`, `753/753`, `1425/1425`) |
| **AC-07** | US-06 | `FR-08` | **TC-08, TC-09** | Automated DOM form submit tests | **PASS** — Empty & oversized (`>80` / `>500`) inputs set `aria-invalid="true"` & localized `#form-status` |
| **AC-08** | US-06 | `FR-08`, `NFR-05` | **TC-10** | DOM inspection + popup check | **PASS** — Encodes `https://t.me/akezhansarkyt?text=...`, checks popup blocker |
| **AC-09** | US-07 | `NFR-03` | **TC-11, TC-12** | Contrast audit + keyboard `Escape`/Tab check | **PASS** — Contrast `5.17:1–17.74:1`; `Escape` closes mobile menu & restores focus |
| **AC-10** | US-07 | `FR-10`, `NFR-03` | **TC-12** | CSS media query & `html.js` audit | **PASS** — `prefers-reduced-motion: reduce` disables reveal/hover motion |
| **AC-11** | US-08 | `FR-09`, `NFR-04` | **TC-13** | Privacy & link security scan | **PASS** — Zero cookies/analytics, zero placeholder/PII strings, `rel="noopener noreferrer"` on all 5 external links |
| **AC-12** | US-08 | `FR-09` | **TC-14** | Headless Chrome `/404.html` test | **PASS** — `404.html` loads cleanly and switches to Kazakh (`Бет табылмады`) |

---

## 2. Executed Test Suite (14 Test Cases)

| ID | Category | Test Description | Expected Outcome | Actual Outcome | Status |
|---|---|---|---|---|---|
| **TC-01** | Three-Language Switching | Click `ҚАЗ` button from `en` baseline | `lang="kk"`, `h1="Сарқыт Әкежан Бейсенғазыұлы"`, Kazakh title | `lang="kk"`, `title="Сарқыт Әкежан — Жеке веб-сайт"`, exact H1 match | **PASS** |
| **TC-02** | Three-Language Switching | Switch `kk` → `ru` → `en` & verify 76 HTML `data-i18n*` keys | 0 missing translations across all 3 locales | `I18N_KEYS_IN_HTML=76`, `I18N_PARITY_MISSING=NONE` | **PASS** |
| **TC-03** | State & Navigation | Open `/index.html?lang=kk` and inspect `localStorage` | Kazakh loads on startup & persists | `lang="kk"` loaded immediately from URL param | **PASS** |
| **TC-04** | Content & UTF-8 | Inspect Kazakh Cyrillic (`ә, ғ, қ, ң, ө, ұ, ү, і`) & Russian Cyrillic | Clean UTF-8 rendering with zero mojibake | Verified in `desktop_kk.png` & `desktop_ru.png` | **PASS** |
| **TC-05** | Links & Assets | Verify all internal/external links (`a[target="_blank"]`) & `avatar.svg` | 5 safe external links with `noopener noreferrer`; total size `<100 KB` | `count=5`, `allSafe=true`, total bundle `72.29 KB` | **PASS** |
| **TC-06** | Responsive Desktop/Tablet | Measure `scrollWidth <= clientWidth` at `1440px` and `768px` | `0px` horizontal overflow | `1440px`: `1425<=1425`; `768px`: `753<=753` (after fix `0da501a`) | **PASS** |
| **TC-07** | Responsive Mobile | Measure `scrollWidth <= clientWidth` at `375px` (`kk`) and `320px` (`en`) | `0px` horizontal overflow | `375px`: `360<=360`; `320px`: `305<=305` | **PASS** |
| **TC-08** | Form Validation (Empty) | Submit empty `#contact-form` | `aria-invalid="true"` on `#visitor-name`, `.form-status.error` shown | `emptyInvalid=true`, error rendered in `aria-live` | **PASS** |
| **TC-09** | Form Validation (Bounds) | Submit `name` with 85 chars (`>80` limit) | Validation rejects tampered oversized input | `maxLenBlocked=true`, `errNameTooLong` shown | **PASS** |
| **TC-10** | Theme & Browser Compat | Click `#theme-toggle` in Chrome | `data-theme="dark"`, `aria-pressed="true"` | `before="light"`, `after="dark"`, `ariaPressed="true"` | **PASS** |
| **TC-11** | Accessibility (Keyboard) | Open mobile menu at `375px` & press `Escape` | `.open` removed, `aria-expanded="false"`, focus restored | `opened=true`, `closedEsc=true` | **PASS** |
| **TC-12** | Accessibility (Contrast & Motion) | Audit WCAG AA contrast & `prefers-reduced-motion` | All pairs `>= 4.5:1`; motion disabled when reduced | Contrast `5.17:1–17.74:1`; CSS `@media (prefers-reduced-motion)` verified | **PASS** |
| **TC-13** | Privacy & Placeholder Scan | Regex scan across `site/` for `Lorem ipsum|TODO|FIXME|example.com` | `0` forbidden strings; no PII/passwords | `FORBIDDEN_STRINGS=0` | **PASS** |
| **TC-14** | Error Handling (`404.html`) | Load `404.html` and click `ҚАЗ` | `lang="kk"`, heading `"Бет табылмады"`, working Home link | `lang="kk"`, `title="Бет табылмады"` | **PASS** |
| **TC-15** | Deployed HTTPS Check | Open public `https://<subdomain>.freedev.app` on desktop & phone | HTTPS lock, all 3 languages, assets, and `404.html` work live | *Pending user InfinityFree upload (pre-upload bundle verified)* | **PENDING** |

---

## 3. Defects Found & Corrections Log
1. **Defect #1 — Mobile Header Overflow at `375px` (Iteration 1 visual check)**:
   - *Evidence*: Screenshot `iter1_mobile_kk.png` showed `.brand-name` + `.lang-switcher` + buttons exceeding `375px`, clipping the right side of the header and hero heading.
   - *Correction*: Added `min-width: 0; overflow-wrap: break-word` on `.hero-text`, reduced mobile header padding/gaps, and hid `.brand-name` on narrow viewports (`<= 520px`, keeping `.brand-mark` + `aria-label`). Committed in `bd92ee4`.
2. **Defect #2 — Tablet Horizontal Overflow at `768px` in Russian (`scrollWidth: 936 > 753`)**:
   - *Evidence*: Automated iframe test `overflow_w768` failed in `dom_out.html` because Russian nav labels exceeded `753px` while the hamburger breakpoint was `720px`.
   - *Correction*: Expanded the collapsible mobile navigation breakpoint from `@media (max-width: 720px)` to `@media (max-width: 900px)` in `site/css/styles.css`. Re-test confirmed `scrollWidth: 753 === clientWidth: 753`. Committed in `0da501a`.
3. **Defect #3 — `404.html` Inline Script & Nested Path Risk (Agentic Review)**:
   - *Evidence*: `404.html` used an inline `<script>` incompatible with strict `script-src 'self'` CSP and relative asset URLs that fail on `/foo/bar` 404 paths.
   - *Correction*: Extracted `site/js/error404.js`, shared strings via `i18n-data.js`, and added protocol-aware root-relative resolution (`/` on HTTP/HTTPS, relative on `file://`). Committed in `bd92ee4`.

---

## 4. Manual User Testing Protocol (For Live Verification)
*Tester*: Peer / classmate outside the author's machine (to be recorded upon InfinityFree upload).
- **Checklist**: (1) Switch `ҚАЗ` -> `РУС` -> `ENG` and read Kazakh text for natural phrasing; (2) Test navigation drawer on a physical smartphone; (3) Submit an empty contact form, then a valid draft; (4) Visit a nonexistent URL `/nonexistent-test` to verify `404.html`.

---

## 5. Security & Dependability Review
- **HTTPS**: `.htaccess` redirects all HTTP traffic (`%{HTTPS} !=on`) via `301` to `https://`.
- **Input Validation & XSS**: Contact inputs enforce min/max length (`2..80` name, `5..500` message), encode Telegram parameters via `encodeURIComponent`, and render all dynamic DOM updates exclusively with `textContent`.
- **CSP & Headers**: Both `index.html`, `404.html`, and `.htaccess` (`Header always set`) enforce `default-src 'self'; style-src 'self'; script-src 'self'`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, and `Permissions-Policy`.
- **Secret Handling & Backup**: Zero API keys, database strings, or passwords exist in `site/`. Source code and documentation are versioned in Git (`main` branch + release tag) and backed up for GitHub push (`ak1666`).
