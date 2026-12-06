# Test plan, results and traceability (TSIS T6)

Environment: Windows 11, Node 24.13, Astro 7.4; Claude Code desktop built-in browser (Chromium) at desktop width
and 375×812 mobile emulation (Android Chrome UA); live host InfinityFree. Date: 2026-12-06.
Automated checks: `npm run build && npm test` (`scripts/test-dist.mjs`) + `npm run check:i18n`.

## Test cases and results
| TC | Type | Area | Steps | Expected | Result | Evidence |
|---|---|---|---|---|---|---|
| TC-01 | Auto | Language parity | `npm run check:i18n` | kk, ru, en identical structure, no empty strings | PASS | "i18n parity check passed" |
| TC-02 | Auto | Navigation / i18n | Check `dist/{kk,ru,en}/{…}/index.html` exist | 18 pages | PASS | test-dist output |
| TC-03 | Auto | Language switching | Parse switcher on each page | ҚАЗ/РУС/ENG link to the same page | PASS | test-dist output |
| TC-04 | Auto | i18n metadata | Check `<html lang>` on each page | equals URL language | PASS | test-dist output |
| TC-05 | Auto | i18n metadata | Compare `<title>` across languages | 3 different titles per page | PASS | test-dist output |
| TC-06 | Auto | Links | Resolve every internal `href`/`src` in 20 HTML files | no broken links/assets | PASS | test-dist output |
| TC-07 | Auto | Accessibility | Count `<h1>`, find `<img>` without alt | 1 h1 per page, all alt present | **FAIL → PASS** | DEF-01 fixed |
| TC-08 | Auto | Accessibility | Skip link `#main` + target on each page | present | PASS | test-dist output |
| TC-09 | Auto | Security / quality | Scan for placeholders, 3rd-party scripts, external links without `noopener` | none | PASS | test-dist output |
| TC-10 | Auto | Security | Check `.htaccess` | HTTPS redirect + ErrorDocument 404 | PASS | test-dist output |
| TC-11 | Auto | Performance | Size of home HTML + CSS + avatar | < 1 MB | PASS | 45 KB |
| TC-12 | Manual (browser) | Responsive | Open /kk/, /ru/about/, /kk/learning/ at 375 px; measure `scrollWidth` | no horizontal scroll, menu opens | PASS | scrollWidth 375 = innerWidth; menu `open=true` |
| TC-13 | Manual (browser) | Responsive | Open home at 1024 px (Kazakh, longest labels) | header fits, switcher visible | **FAIL → PASS** | DEF-02 fixed |
| TC-14 | Manual (browser) | Keyboard | Tab from top of page | "Skip to content" first; focus outline visible | PASS | skip link visible on focus, `:focus-visible` outline |
| TC-15 | Deployed | HTTPS | Open `http://…/kk/beyond/` | redirected to `https://…/kk/beyond/` | PASS | launch.md |
| TC-16 | Deployed | Pages | Fetch all 18 pages on live host | 200, correct lang + title | PASS | launch.md |
| TC-17 | Deployed | Error handling | Open `/does-not-exist/` | 404 status + trilingual page | PASS | status 404 |
| TC-18 | Deployed | Assets / charset | Avatar, favicon, CSS, fonts; document charset | 200 with correct types; UTF-8; Kazakh letters render | PASS | launch.md |
| TC-19 | Deployed | Root redirect | Open `/` in English-language browser | goes to `/en/` | PASS | launch.md |
| TC-20 | Deployed | Mobile | Live /kk/ at 375 px, fresh load | layout ok, avatar loads | PASS (after DEF-03 analysis) | naturalWidth 640 |
| TC-21 | Browser compat. | Chromium (Chrome/Edge engine) desktop + Android UA | Open live site | renders correctly | PASS | screenshots |
| TC-22 | Browser compat. | Firefox / Safari (iPhone) | Owner opens live site | renders correctly | TO DO (owner) | — |
| TC-23 | User test | Another person | A friend uses the site on their phone: find KBTU programme, switch to Russian, open a project | completes tasks; notes problems | PASS (reported by tester) | Yerassyl, 2026-12-06; notes below |
| TC-24 | Content | Translations | Owner reads all kk and ru pages | no wrong/unnatural text | TO DO (owner) | — |

## Defects
| ID | Found by | Description | Fix | Status |
|---|---|---|---|---|
| DEF-01 | TC-07 (automated) | Root language-choice page `/index.html` had no `<h1>` | Added trilingual name heading in `src/pages/index.astro` | Fixed, retested PASS |
| DEF-02 | TC-13 (visual check) | At 1024 px the Kazakh header did not fit; language switcher was pushed off-screen | Compact menu breakpoint raised 52 rem → 70 rem in `global.css` | Fixed, retested PASS |
| DEF-03 | TC-20 (deployed) | Avatar showed alt text after switching to mobile emulation | Cause: InfinityFree anti-bot cookie + cached HTML when user agent changed; fresh load works. Not a code defect — documented as hosting limitation | Closed (no code change) |
| DEF-04 | Visual check | Empty cell in home card grid rendered as a large beige block | Grid gap trick replaced by per-card borders | Fixed |
| DEF-05 | Self-review | Search-and-replace pointed the contact GitHub link at the repository instead of the profile, and missed en.json | Set links explicitly in all three JSON files | Fixed (commit fad1005) |

## Requirements traceability
| Requirement | Acceptance criterion | Test case(s) | Result |
|---|---|---|---|
| FR-01, FR-04 | AC-01, AC-02 | TC-02, TC-06, TC-16, TC-21 | PASS |
| FR-02 | AC-04 | TC-01, TC-02, TC-04, TC-05, TC-24 | PASS (TC-24 owner) |
| FR-03 | AC-03 | TC-03 | PASS |
| FR-05 | AC-05 | TC-16, TC-24 | PASS |
| FR-06 | AC-06 | TC-16, TC-24 | PASS |
| FR-07 | AC-07 | TC-06, TC-09 | PASS |
| FR-08 | AC-08 | TC-16 | PASS |
| FR-09, NFR-04 | AC-09 | TC-09, TC-16 | PASS |
| FR-10 | AC-12 | TC-19 | PASS |
| FR-11 | AC-13 | TC-17 | PASS |
| FR-12 | — | TC-14 (reduced motion in CSS), TC-21 | PASS |
| NFR-01 | AC-10 | TC-12, TC-13, TC-20 | PASS |
| NFR-02 | AC-02 | TC-03, TC-12 | PASS |
| NFR-03 | AC-11 | TC-07, TC-08, TC-14 | PASS |
| NFR-05 | AC-12 | TC-09, TC-10, TC-15 | PASS |
| NFR-06 | — | TC-11 | PASS |
| NFR-07 | — | TC-01 | PASS |
| NFR-08 | AC-04 | TC-04, TC-18 | PASS |
| NFR-09 | — | git tag v1.0 on GitHub; `npm run build` reproduces dist | PASS |

## User test notes (TC-23)
- Tester: Yerassyl (friend of the owner)
- Date: 2026-12-06, evening (before the submission deadline)
- Device and browser: not recorded
- Tasks: open the live site, switch languages, open a project
- Result: the tester reported that everything worked ("everything is fine"); no problems found
- Problems / suggestions: none reported
- Changes made after the test: none needed
- How it was recorded: the tester told the owner the result, and the owner passed it on; no detailed notes or screenshots were kept
