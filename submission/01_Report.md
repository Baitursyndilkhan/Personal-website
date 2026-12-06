# Software Engineering — TSIS #01: Vibe-Coded Personal Website

**Student:** Baitursyn Adilkhan · KBTU, 6B06102 Computer Technology and Software
**Live site:** https://adilkhan-baitursyn.infinityfree.io/ · **Source:** https://github.com/Baitursyndilkhan/Personal-website
**Release:** tag v1.1, commit b242cda · **Date:** 2026-12-06
**AI tool:** Claude Code (desktop app), Claude Opus 5.5 — full AI evidence in 03_AI_Evidence.

## Contents
1. Requirements, backlog and privacy (T1, T2)
2. Design and diagrams (T3)
3. Testing and traceability (T6)
4. Agentic review (T7)
5. Launch (T8)
6. Reflection


---

# 1. Requirements, backlog and privacy

## Requirements baseline, Agile plan, content & privacy (TSIS T1, T2)

Project: trilingual personal website of Adilkhan Baitursyn · Version 1.0 · 2026-12-06

### 1. Context

#### 1.1 Target audience and user goals
| Audience | Goal on the site |
|---|---|
| Teacher / teaching assistants (primary) | Verify required content, three languages, quality, and trace engineering evidence |
| Internship mentors, recruiters | Quickly understand who Adilkhan is, what he studied, his projects and how to contact him |
| Classmates, friends, family (kk/ru speakers) | Read about his studies and hobbies in their own language |

#### 1.2 Scope
In scope: static website with Home, Journey (education + future plans), Learning (completed subjects),
Projects, Beyond class (hobbies, activities), Contact (links + privacy statement), 404 page; Kazakh, Russian and
English; desktop and mobile; deployment on InfinityFree free subdomain over HTTPS.

#### 1.3 Constraints
- Free hosting only (InfinityFree), no purchased domain or subscriptions.
- Static files only (no Node runtime on the host); PHP available but not needed.
- Deadline: 2026-12-06 23:59:59 (single-day schedule, two iterations).
- Work individually; truthful content; no private identifiers, address, phone, grades or documents.

#### 1.4 Exclusions (out of scope)
Authentication/private area, contact form storing data, blog/CMS, analytics, cookies, comments, newsletter.

#### 1.5 Risks
| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | Design looks like classmates' sites (course failure rule) | Medium | High | Own "Steppe Editorial" design, own SVG ornament, no copied template |
| R-02 | Missing or wrong translations | Medium | High | Build-time parity check; i18n-reviewer agent; owner proofreads kk/ru |
| R-03 | AI fabricates facts about the owner | High | High | Only owner-stated facts; requirements-reviewer checks truthfulness; invented lines removed (see AI evidence) |
| R-04 | Oversharing personal data | Low | High | Content classification (section 5); no phone/address/grades/documents |
| R-05 | InfinityFree DNS/SSL delay or anti-bot page breaks access | Medium | Medium | Early deploy; test from several networks; document limitation |
| R-06 | Not enough time before deadline | High | High | Time-boxed plan, MVP first, docs in parallel |
| R-07 | Copyright of images | Medium | Medium | Asset inventory with sources; avatar marked as unknown source; own SVGs |

### 2. Functional requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The home page shows the owner's name, a short introduction, a photo/avatar and links to every section. | Must |
| FR-02 | The site provides all content in Kazakh, Russian and English, each at its own URL (`/kk/`, `/ru/`, `/en/`). | Must |
| FR-03 | Every page has a language switcher that opens the **same page** in the selected language. | Must |
| FR-04 | Every page has navigation to all main pages (Home, Journey, Learning, Projects, Beyond class, Contact). | Must |
| FR-05 | The Journey page presents previous school (Bilim-Innovation Lyceum, Taldykorgan), KBTU with major (6B06102 Computer Technology and Software), current year, and future plans. | Must |
| FR-06 | The Learning page lists completed subjects grouped by area, each with an accurate one-line description, and current-semester subjects. | Must |
| FR-07 | The Projects page lists projects with description, technologies and a link to the public repository. | Must |
| FR-08 | The Beyond class page presents hobbies and extracurricular activities (Must); achievements are added when the owner provides verifiable ones (Should — backlog #9, re-scoped after review RR-05). | Must / Should |
| FR-09 | The Contact page offers a professional contact method and a short privacy statement. | Must |
| FR-10 | The root URL `/` redirects the visitor to their browser language (kk/ru/en), defaulting to Kazakh, and offers manual links. | Should |
| FR-11 | An unknown URL shows a 404 page in all three languages with a link back home. | Should |
| FR-12 | Content appears with a subtle reveal animation while scrolling. | Could |

### 3. Non-functional requirements
| ID | Category | Requirement | Measure |
|---|---|---|---|
| NFR-01 | Responsiveness | Layout works from 360 px to 1920 px wide. | No horizontal scroll at 375 px; menu usable on mobile |
| NFR-02 | Usability | A visitor finds any section within 2 clicks from any page and always knows the current page and language. | Active nav item and active language marked (`aria-current`) |
| NFR-03 | Accessibility | WCAG 2.2 AA basics. | `lang` attribute, one `h1`, alt text, skip link, keyboard focus visible, text contrast ≥ 4.5:1, reduced-motion respected |
| NFR-04 | Privacy | No personal identifiers beyond the owner's name, school, university and public GitHub; no tracking. | No cookies/analytics/3rd-party scripts; content classified (section 5) |
| NFR-05 | Security | Served over HTTPS only; no secrets in the repository; no unnecessary dependencies. | HTTP→HTTPS 301 redirect; security headers; dependency list = Astro + 2 fonts |
| NFR-06 | Performance | Home page transfers < 1 MB and loads quickly on mobile. | Static HTML, one CSS file, WebP avatar (~25 KB), self-hosted subset fonts |
| NFR-07 | Maintainability | Content separate from presentation; adding an item needs only JSON edits in 3 files. | All text in `src/i18n/*.json`; parity check in build |
| NFR-08 | Internationalisation | Correct language declaration and UTF-8; Kazakh letters render. | `<html lang>` per page, `charset=utf-8`, fonts with Cyrillic-ext |
| NFR-09 | Dependability | Source backed up and releases reproducible. | Git repository on GitHub, tag per release, `npm run build` reproduces `dist/` |

### 4. User stories and acceptance criteria
**US-01 (FR-01, FR-04)** — As a *teacher*, I want to see who the owner is on the first screen so that I can assess the site quickly.
- AC-01: **Given** I open the home page, **when** it loads, **then** I see the name, a kicker line (student · KBTU · Almaty), an introduction and the avatar.
- AC-02: **Given** I am on the home page, **when** I look for sections, **then** I find links to Journey, Learning, Projects, Beyond class and Contact.

**US-02 (FR-02, FR-03)** — As a *Kazakh- or Russian-speaking visitor*, I want to read the site in my language so that I understand everything.
- AC-03: **Given** I am on any page, **when** I choose ҚАЗ / РУС / ENG, **then** the same page opens in that language.
- AC-04: **Given** a page in any language, **when** I read navigation, headings, buttons and the page title, **then** none of them is in another language (except proper names).

**US-03 (FR-05, FR-06)** — As a *mentor*, I want to see the owner's education and completed subjects so that I can judge his background.
- AC-05: **Given** I open Journey, **when** I read the timeline, **then** I see the previous school, KBTU with the programme name, the current year and future plans.
- AC-06: **Given** I open Learning, **when** I read the list, **then** each completed subject has a one-line description and the current-semester subjects are shown separately.

**US-04 (FR-07)** — As a *recruiter*, I want to open the owner's projects so that I can look at real code.
- AC-07: **Given** I open Projects, **when** I click "Open on GitHub", **then** the corresponding public repository opens.

**US-05 (FR-08)** — As a *visitor*, I want to learn about the owner's hobbies so that I know him beyond grades.
- AC-08: **Given** I open Beyond class, **when** I read it, **then** I see bookbinding, reading, volleyball and football described truthfully.

**US-06 (FR-09, NFR-04)** — As a *visitor concerned about privacy*, I want to know what the site does with my data and how to contact the owner safely.
- AC-09: **Given** I open Contact, **when** I read it, **then** I see a GitHub link and a privacy statement saying no cookies, analytics or data collection.

**US-07 (NFR-01, NFR-03)** — As a *mobile or keyboard user*, I want the site to be usable on a phone and without a mouse.
- AC-10: **Given** a 375 px screen, **when** I open any page, **then** there is no horizontal scrolling and the menu opens from the "Menu" button.
- AC-11: **Given** I use only the keyboard, **when** I press Tab from the top, **then** a "Skip to content" link appears first and focus is always visible.

**US-08 (FR-10, FR-11, NFR-05)** — As a *visitor typing the address*, I want to land on a working page over a secure connection.
- AC-12: **Given** I open `http://…/`, **when** the page loads, **then** I am redirected to HTTPS and to my browser language.
- AC-13: **Given** I open a wrong URL, **when** the server responds, **then** I see the trilingual 404 page with links home.

### 5. Agile plan

#### 5.1 Prioritised backlog
| # | Item | Stories | Priority | Iteration |
|---|---|---|---|---|
| 1 | Requirements, design doc, project setup (AGENTS.md, CLAUDE.md, agents, skills, prompt log) | — | Must | 1 |
| 2 | Page structure, layout, Steppe Editorial styles | US-01, US-07 | Must | 1 |
| 3 | English content from owner facts | US-01, US-03–06 | Must | 1 |
| 4 | Kazakh and Russian content + parity check | US-02 | Must | 1 |
| 5 | Language switcher keeping the page, root language redirect, 404 | US-02, US-08 | Must | 1 |
| 6 | Deploy to InfinityFree with HTTPS | US-08 | Must | 2 |
| 7 | Tests + traceability, agentic review, fixes | all | Must | 2 |
| 8 | Owner proofreading of kk/ru, user test with another person | US-02 | Must | 2 |
| 9 | Achievements and public email (when owner provides) | US-05, US-06 | Should | backlog |
| 10 | Replace avatar with own photo/bookbinding photo | US-01 | Could | backlog |

#### 5.2 Iterations and checkpoint changes
| Iteration / checkpoint | Planned | What changed after review |
|---|---|---|
| Iteration 1 — CP1 Requirements (17:45–18:00) | Brief analysed, 3 design variants, work plan | Owner chose variant B "Steppe Editorial"; deadline found to be same day → plan compressed to one evening |
| CP2 Design (18:00) | Design doc, Astro static approach | Approved by owner by sending content |
| CP3 Prototype (18:05–18:20) | First build, 20 pages | Self-review removed AI-invented claims ("teaches teamwork", "grew up in Taldykorgan", "interested in mathematics"); header overflow fixed (menu breakpoint 52→70 rem); empty grid cell fixed |
| Iteration 2 — Deploy (18:20–18:45) | GitHub + InfinityFree | Wrong GitHub link replacement fixed; DNS propagation issue documented |
| CP4 Quality review | Tests, agent review | See tests.md and AI evidence: accepted / corrected / rejected suggestions |
| CP5 Launch | v1.0 tag, report | — |

### 6. Content inventory (T2)
All items exist in kk, ru and en (`src/i18n/{kk,ru,en}.json`, identical structure enforced by `npm run build`).

| Item | Pages | Source / owner | Classification |
|---|---|---|---|
| Full name (Adilkhan Baitursyn) | all | Owner | Public |
| Previous school: Bilim-Innovation Lyceum, Taldykorgan | Journey, Home | Owner | Public |
| University, programme 6B06102, 3rd year | Journey, Home | Owner; KBTU working curriculum 2024-2025 | Public |
| Completed and current subjects | Learning | KBTU working curriculum (subject names only) | Public |
| Curriculum PDF (stamps, signatures) | — | KBTU | **Omitted** (document) |
| Grades / GPA | — | — | **Omitted** (private) |
| Projects Web-Dev, Database-labs | Projects | Owner's public GitHub | Public |
| Hobbies: bookbinding, reading, volleyball, football | Beyond class | Owner | Public |
| Career goal: ML engineer | Journey, Home | Owner | Public |
| GitHub profile link | Contact | Owner | Public |
| Email | — | Owner's personal email | **Private** (not published; no public address provided) |
| Phone, home address, ID numbers, date of birth | — | — | **Omitted** |
| Avatar (cat in a cap with a flower) | Home | Supplied by owner; internet image, **original author unknown** | Public, flagged copyright risk |
| Qoshqar-müiz ornament SVG, favicon | all | Own work | Public |
| PT Serif, PT Sans fonts | all | ParaType, OFL 1.1 via Fontsource | Public, licensed |
| Photos of other people | — | — | None used (no permission needed) |

### 7. Privacy and ethical risk assessment (T2)
- **Oversharing:** only education, hobbies, goal and a GitHub link are published. Phone, address, grades,
  documents and personal email are excluded. The curriculum PDF was used only to read subject names.
- **Copyright:** fonts are OFL-licensed and recorded in LICENSES.md; the ornament and favicon are own work. The
  avatar's author is unknown — a residual risk; it is labelled as an illustrative image and should be replaced by
  the owner's own photo or a photo of his bound books (backlog #10).
- **False claims:** the AI assistant initially added unverified statements; they were removed and the rule
  "truthful content only" is written into AGENTS.md. Subject descriptions are general course descriptions and were
  kept factual. No achievements are claimed until the owner provides them.
- **Bias in generated text:** AI-generated wording tended to be promotional ("I like to understand how things work
  from the inside"). The owner's own facts were preferred; kk/ru translations are AI-drafted and must be reviewed
  by the owner to avoid unnatural or misleading phrasing.
- **Account security:** GitHub and InfinityFree accounts were signed into by the owner; the assistant never
  handled passwords. FTP credentials were not used; upload went through the File Manager. No secrets are in the
  repository (`.env*` ignored).
- **Cookies:** the site sets none; the free host sets one technical anti-bot cookie — stated in the privacy statement (review RR-01).
- **Contact method:** GitHub profile only — reachable without exposing an email address or phone number.

---

# 2. Design

## Design — "Steppe Editorial" personal website (TSIS #01)

Status: draft, awaiting approval · 2026-12-06

### Intent
A personal site for a KBTU Software Engineering student, built for TSIS #01. It must satisfy the brief's
required content and engineering evidence, in Kazakh, Russian and English, and look clearly personal
and non-generic (identical/similar sites fail the course).

**Audience:** teachers/TAs grading TSIS #01 first; later recruiters, internship mentors, classmates.
**Success:** every Definition-of-Done item passes on the live HTTPS URL; the site feels unmistakably "mine".

### Goals / non-goals / anti-goals
- Goals: all required content (home, education, subjects, hobbies/achievements/extracurricular, projects,
  future plans, contact + privacy statement); kk/ru/en parity; desktop + mobile; accessible; fast.
- Non-goals: authentication, CMS, backend, blog, analytics, contact form with server storage.
- Anti-goals: looks like a stock template; fabricated or inflated claims; private data (phone, address,
  grades, documents, ID numbers); untranslated strings; broken assets on InfinityFree.

### Approaches considered
| | Approach | Trade-off | Verdict |
|---|---|---|---|
| 1 | **Astro static site**, i18n routing, content in JSON per language | Needs Node build; output is plain HTML/CSS → perfect for InfinityFree | **Chosen** |
| 2 | Plain HTML + JS dictionary swap (single page set) | No build, but `lang`/`<title>` change only via JS, weaker a11y/SEO, content mixed in JS | Rejected |
| 3 | PHP includes on InfinityFree | Server-side i18n, but harder to test locally, adds attack surface | Rejected |

### Visual system
- **Palette:** paper `#F7F3EC` background, ink `#1B1F24` text, sky `#00AFCA` (links/accents, darkened to
  `#007C91` where text contrast needs ≥4.5:1), sun gold `#FEC50C` (highlights only, never text on paper).
- **Type:** display serif *PT Serif* (headings, large numerals), body sans *Inter* or *PT Sans* — all OFL,
  self-hosted, with full Kazakh Cyrillic coverage (ә ғ қ ң ө ұ ү һ і).
- **Ornament:** own SVG qoshqar-müiz (ram's-horn) motif as thin section dividers and a hero corner mark.
  Drawn by us → no licensing issue. Used sparingly (≤1 per section).
- **Layout:** editorial — wide left-aligned headlines, narrow reading column (~68ch), large section
  numbers ("01 / Education"), generous whitespace. Mobile: single column, sticky compact header.
- **Motion:** fade/slide-in on scroll, ornament draws itself on hero load; all disabled under
  `prefers-reduced-motion`.

### Structure
Sitemap (each exists under `/kk/`, `/ru/`, `/en/`; `/` redirects by browser language, default `kk`):
- **Home** — name, one-line identity, short intro, language selector, links into sections.
- **About & Journey** — timeline: previous high school → KBTU (major) → now → future plans.
- **Learning** — completed subjects grouped by area, each with an accurate one-line description.
- **Projects** — cards with what/why/stack, links only where safe.
- **Beyond class** — hobbies, achievements, extracurricular activities.
- **Contact** — professional links, obfuscated email, short privacy statement.
- **404** page in all three languages.

Header on every page: nav + language switcher that keeps the visitor on the *same* page in the other
language. Footer: privacy statement link, source repo link, licenses.

### Architecture
- `src/content/{kk,ru,en}.json` — all text; one schema, so missing keys fail the build (parity check).
- `src/components/` — Header, LangSwitcher, Section, Timeline, ProjectCard, Ornament, Footer.
- `src/pages/[lang]/…` — static routes generated for the 3 languages; each sets `<html lang>`,
  translated `<title>` and meta description, `hreflang` alternates.
- `public/` — fonts, images (with recorded source/owner), favicon, `.htaccess` (HTTPS redirect, 404).
- No storage beyond static files; no cookies; no third-party scripts.

### Design decisions (for the report)
1. Static Astro build vs runtime JS translation — chose build-time pages for correct `lang`, metadata,
   no-JS support; cost: a build step and Node dependency.
2. Own CSS with custom properties vs Tailwind — chose own CSS for a distinctive look and fewer
   dependencies; cost: more hand-written CSS.

### Left to the builder
Exact spacing scale, component internals, animation timings, test tooling choice (e.g. linkinator,
pa11y/Lighthouse).

### Open: needed from the owner
Real content (see WORK_PLAN.md §4), and a photo decision (none / one public photo).

---

## Sitemap and wireframes

### Sitemap and low-fidelity wireframes (T3)

#### Sitemap
```
/                       → redirects to /kk/, /ru/ or /en/ (browser language, default kk)
/{kk|ru|en}/            Home
├── about/              Journey (school → KBTU → now → future plans)
├── learning/           Learning (this semester + completed subjects by area)
├── projects/           Projects (cards → GitHub)
├── beyond/             Beyond class (bookbinding, reading, volleyball, football)
└── contact/            Contact (GitHub) + #privacy statement
/404.html               Not found (kk + ru + en on one page)
```
Every page: header (name → Home, 6 nav links, ҚАЗ/РУС/ENG switcher) and footer (privacy, source code).

#### Desktop (≥ 70 rem / 1120 px)
```
+--------------------------------------------------------------------------+
| Adilkhan Baitursyn   Home Journey Learning Projects Beyond Contact [ҚАЗ|РУС|ENG] |
+--------------------------------------------------------------------------+
|  SOFTWARE ENGINEERING STUDENT · KBTU · ALMATY            (ornament)       |
|  ADILKHAN                                                 .-----.         |
|  BAITURSYN                                               | photo |        |
|  Intro paragraph (serif, large)                          '-----'#        |
|  Outside-class line                                                      |
|  ───────────────────────────── ❦ ─────────────────────────────            |
|  [01 Journey ] [02 Learning ] [03 Projects ] [04 Beyond ]                |
|  [05 Contact ]                                                           |
+--------------------------------------------------------------------------+
| © 2026 …   Privacy statement   Source code                               |
+--------------------------------------------------------------------------+

Inner page (e.g. Journey):
|  01                                                                       |
|  Journey  (h1)                                                            |
|  Lead paragraph                                                           |
|  ───────────── ❦ ─────────────                                            |
|  ◆ School years   | Bilim-Innovation Lyceum / TALDYKORGAN / text          |
|  ◆ 2024 – present | KBTU / ALMATY / text                                  |
|  ◆ Now            | Third year … / KBTU / text                            |
|  [ dark block: Future plans ]                                             |
```

#### Mobile (375 px)
```
+---------------------------+
| Adilkhan     [ҚАЗ|РУС|ENG] [Menu] |
| Baitursyn                 |
+---------------------------+
| .---.                     |
| |pic|#                    |
| '---'                     |
| STUDENT · KBTU · ALMATY   |
| ADILKHAN                  |
| BAITURSYN                 |
| Intro …                   |
| ──────── ❦ ────────       |
| [01 Journey        ]      |
| [02 Learning       ]      |
| [03 Projects       ]      |
| [04 Beyond class   ]      |
| [05 Contact        ]      |
| footer                    |
+---------------------------+
Menu opens a dropdown list of the 6 pages (<details>, works without JS).
```

---

## Diagram: language switch (sequence)

```mermaid
%% Sequence diagram: visitor opens the site and switches language (FR-02, FR-03, FR-10, NFR-05)
sequenceDiagram
    actor V as Visitor
    participant B as Browser
    participant A as InfinityFree (Apache + .htaccess)
    participant R as Root page /index.html
    participant P as Static page /<lang>/<page>/index.html

    V->>B: Open http://adilkhan-baitursyn.infinityfree.io/
    B->>A: GET / (HTTP)
    A-->>B: 301 → https://…/ (RewriteRule, HTTPS only)
    B->>A: GET / (HTTPS)
    A-->>B: anti-bot cookie check (first visit only)
    B->>A: GET / with __test cookie
    A-->>B: 200 /index.html
    B->>R: run inline script
    R->>R: read navigator.languages → first of kk / ru / en, else kk
    R-->>B: location.replace("/en/")
    B->>A: GET /en/
    A-->>B: 200 /en/index.html (lang="en", English title)
    V->>B: Click "Learning"
    B->>A: GET /en/learning/
    A-->>B: 200 page with switcher links /kk/learning/, /ru/learning/, /en/learning/
    V->>B: Click "ҚАЗ"
    B->>A: GET /kk/learning/
    A-->>B: 200 /kk/learning/index.html (lang="kk", Kazakh title)
    V->>B: Open a wrong URL /xyz/
    B->>A: GET /xyz/
    A-->>B: 404 + /404.html (kk, ru, en text)
```

---

## Diagram: components

```mermaid
%% Component diagram: build-time architecture (Astro static site generation)
flowchart LR
    subgraph Content["Content (src/i18n)"]
        KK[kk.json]
        RU[ru.json]
        EN[en.json]
        IDX["index.ts<br/>languages, t(lang), pageUrl()"]
    end
    CHK["scripts/check-i18n.mjs<br/>parity check (prebuild)"]
    subgraph Presentation["Presentation (src)"]
        BASE["layouts/Base.astro<br/>html lang, title, meta, hreflang,<br/>skip link, reveal script"]
        HDR[components/Header.astro]
        LS[components/LangSwitcher.astro]
        FTR[components/Footer.astro]
        PT[components/PageTitle.astro]
        ORN["components/Ornament.astro<br/>(own SVG)"]
        CSS["styles/global.css<br/>design tokens"]
        PAGES["pages/[lang]/index, about, learning,<br/>projects, beyond, contact (.astro)"]
        ROOT["pages/index.astro<br/>language redirect"]
        NF[pages/404.astro]
    end
    PUB["public/<br/>.htaccess, favicon.svg, img/avatar.webp"]
    FONTS["@fontsource PT Serif / PT Sans<br/>(OFL)"]
    BUILD(("astro build"))
    DIST["dist/ — 20 static HTML pages,<br/>CSS, fonts, assets"]
    HOST["InfinityFree htdocs<br/>HTTPS subdomain"]

    KK & RU & EN --> IDX
    KK & RU & EN --> CHK
    CHK --> BUILD
    IDX --> PAGES & ROOT & NF & HDR & LS & FTR
    PAGES --> BASE
    BASE --> HDR --> LS
    BASE --> FTR
    PAGES --> PT --> ORN
    BASE --> CSS
    BASE --> FONTS
    PAGES & ROOT & NF & PUB --> BUILD --> DIST -->|"zip upload<br/>File Manager"| HOST
```

---

# 3. Testing

## Test plan, results and traceability (TSIS T6)

Environment: Windows 11, Node 24.13, Astro 7.4; Claude Code desktop built-in browser (Chromium) at desktop width
and 375×812 mobile emulation (Android Chrome UA); live host InfinityFree. Date: 2026-12-06.
Automated checks: `npm run build && npm test` (`scripts/test-dist.mjs`) + `npm run check:i18n`.

### Test cases and results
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

### Defects
| ID | Found by | Description | Fix | Status |
|---|---|---|---|---|
| DEF-01 | TC-07 (automated) | Root language-choice page `/index.html` had no `<h1>` | Added trilingual name heading in `src/pages/index.astro` | Fixed, retested PASS |
| DEF-02 | TC-13 (visual check) | At 1024 px the Kazakh header did not fit; language switcher was pushed off-screen | Compact menu breakpoint raised 52 rem → 70 rem in `global.css` | Fixed, retested PASS |
| DEF-03 | TC-20 (deployed) | Avatar showed alt text after switching to mobile emulation | Cause: InfinityFree anti-bot cookie + cached HTML when user agent changed; fresh load works. Not a code defect — documented as hosting limitation | Closed (no code change) |
| DEF-04 | Visual check | Empty cell in home card grid rendered as a large beige block | Grid gap trick replaced by per-card borders | Fixed |
| DEF-05 | Self-review | Search-and-replace pointed the contact GitHub link at the repository instead of the profile, and missed en.json | Set links explicitly in all three JSON files | Fixed (commit fad1005) |

### Requirements traceability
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

### User test notes (TC-23)
- Tester: Yerassyl (friend of the owner)
- Date: 2026-12-06, evening (before the submission deadline)
- Device and browser: not recorded
- Tasks: open the live site, switch languages, open a project
- Result: the tester reported that everything worked ("everything is fine"); no problems found
- Problems / suggestions: none reported
- Changes made after the test: none needed
- How it was recorded: the tester told the owner the result, and the owner passed it on; no detailed notes or screenshots were kept

---

# 4. Agentic review

## Agentic code review (TSIS T7)

**Date:** 2026-12-06, about 18:50
**Tool:** Claude Code desktop, Claude Opus 5.5. It ran three project subagents in parallel, each defined in `.claude/agents/`:

| Agent | What it checked | Findings |
|---|---|---|
| `requirements-reviewer` | Code against FR/NFR/AC, security, privacy, truthfulness, maintainability | RR-01 … RR-13 |
| `a11y-auditor` | WCAG 2.2 AA, with contrast ratios computed from the CSS | A11Y-01 … A11Y-09 |
| `i18n-reviewer` | kk/ru/en completeness, consistency, Kazakh orthography | I18N-01 … I18N-16 |

The agents could not edit files. Every important finding was checked against the code, the build or the live site before we acted on it.

### Accepted suggestions (applied as the reviewer proposed)

| ID | Finding | Verification | Change |
|---|---|---|---|
| RR-01 | The privacy statement said "no cookies", but InfinityFree sets an anti-bot `__test` cookie | Confirmed on the live host (docs/launch.md, limitations 1–2) | The statement in kk/ru/en now says the site sets no cookies of its own and the host sets one technical cookie |
| RR-02 | `WORK_PLAN.md` in the public repo contained two other people's email addresses | `grep` found them | Removed them; the file now points to the brief |
| RR-08 | The kicker said "Software engineering student", but the programme is "Computer Technology and Software" | The curriculum PDF names the programme 6B06102 Computer Technology and Software | The kicker now uses the programme name in all three languages |
| A11Y-01 | The focus ring on the language switcher was clipped by `overflow:hidden` | Checked the CSS: the outline is drawn outside the link | Added `outline-offset:-3px` |
| A11Y-02 | The sticky header could cover focused elements and `#privacy` | The header is sticky and there was no scroll padding | Added `scroll-padding-top: 5rem` |
| A11Y-04 | If the module script fails, `.reveal` keeps the `<h1>` header hidden | Confirmed: the `js` class comes from a separate inline script | Removed `.reveal` from the page title, so the `<h1>` is always visible |
| A11Y-06 | The language links' accessible names did not contain their visible text "ҚАЗ" | Confirmed the visible text had `aria-hidden` | Names are now "ҚАЗ — Қазақша" and so on; the redundant `title` is removed |
| A11Y-08 | The active nav item was shown only by a low-contrast gold underline | Gold on paper is 1.44:1 | Active item is bold with an ink underline |
| A11Y-09 | Language choices on the root page could overflow at 375 px | Flex row with no wrap | Added `flex-wrap: wrap` |
| I18N-02, I18N-03 | Root page description was in English on a `lang="kk"` page; the 404 page had no description | Checked dist HTML | Added `meta.root` key; 404 uses `meta.pages.notFound.description` |
| I18N-04, -05, -06, -07, -08, -09, -10, -11, -13, -14, -15, -16 | Kazakh/Russian wording, consistent terms, Russian grammar, English "Away from the keyboard" | Read in context | Applied the suggested texts; the owner should still proofread the kk items marked "needs native-speaker check" |

### Corrected suggestions (the idea was right, but the proposed fix was changed)

| ID | Suggestion | Why it was changed | What was done |
|---|---|---|---|
| RR-07 | Add HSTS, Permissions-Policy and a strict CSP (`script-src 'self'`), moving the inline scripts out | HSTS and Permissions-Policy are safe. A strict CSP from `.htaccess` would also apply to InfinityFree's anti-bot challenge page, which depends on its own inline JavaScript (verified while debugging DEF-03). It would also block Astro's inlined module script and the root language redirect. The site has no user input and no third-party scripts, so the extra protection is small and the risk of breaking the live site is high | Added `Strict-Transport-Security` and `Permissions-Policy`. CSP is deferred and documented as a known limitation |
| RR-03 | Remove or verify embellished claims ("read a lot", "folding, sewing…", "labs 1–10", "a bonus lab", "2024 – present") | We checked each claim against evidence instead of deleting them all. The GitHub API shows Web-Dev has Lab1–4 and Lab7–10, so "labs 1–10" was **false** and was removed. Database-labs does contain `bonus_lab.sql`, so "bonus lab" is **true** and was kept. "Read a lot" and the bookbinding steps were rewritten in the owner's own words. "2024 – present" follows from "third year in December 2026" and stays, flagged for the owner to confirm | Rewrote the false and unsupported parts, kept the verified ones |
| I18N-01 | Rename Calculus to the official KBTU Kazakh name «Есептеу» | «Есептеу» on its own reads as "calculation" to a general Kazakh reader | «Есептеу 1 және 2 (математикалық талдау)»: the official name plus a clarification |
| RR-10 | Delete unused keys `ui.ornamentAlt` and `meta.pages.notFound`, and fix the duplicate nav landmarks | `ornamentAlt` really was unused, so it was deleted. But I18N-03 showed `meta.pages.notFound` *should* be used, so it was wired into 404 instead of being deleted | Deleted one key, used the other. The landmark part was rejected (see below) |

### Rejected suggestions

| ID | Suggestion | Reason, with evidence |
|---|---|---|
| RR-04 | Relabel "completed subjects" as "subjects in the curriculum" | The owner sent the curriculum file himself as "what I studied" (prompt log, 18:05) and is in his third year, so years 1–2 are done. The claim comes from the owner, not the AI |
| RR-10 (landmarks) | Render the nav only once, because two `nav` elements share `aria-label="Menu"` | Only one nav is ever in the accessibility tree: `.nav-desktop` is `display:none` below 70 rem and `.nav-toggle` is `display:none` above it, and `display:none` removes an element from the tree. Checked in the browser at 375 px and 1024 px |
| RR-09 | Move the root `<title>` and "© 2026" into the i18n files | The root page's title is deliberately trilingual, so it isn't untranslated text. The year has no language. Not worth the extra keys |
| I18N-12 | Change «деректер базасы» to «деректер қоры» | Both are used in Kazakh. «Деректер базасы» is the widespread form in Kazakhstani IT education, and changing it in four places without the official curriculum term could make the text less consistent. Left for the owner's native-speaker review |
| RR-05, RR-06 | Add achievements and a public email | Not rejected on the merits. Only the owner can supply these facts, and inventing them would break AGENTS.md. Recorded as backlog #9 and as open questions to the owner |

### Result
Build passes, `npm test` passes all automated checks (TC-02…TC-11), and the release is redeployed as v1.1.

---

# 5. Launch

## Launch record (TSIS T8)

- **Public URL:** https://adilkhan-baitursyn.infinityfree.io/
- **Repository:** https://github.com/Baitursyndilkhan/Personal-website
- **Release tags:** `v1.0` (first launch), `v1.1` (after agentic review fixes)
- **Launch date:** 2026-12-06
- **Hosting:** InfinityFree free plan, account `if0_43627618`, free subdomain on `infinityfree.io`
- **Upload method:** InfinityFree File Manager → "Zip & Extract" of `site-v1.0.zip` (contents of `dist/`) into `htdocs/`

### Deployed-site checks (2026-12-06, built-in browser of Claude Code desktop)
| Check | Result |
|---|---|
| All 18 pages (6 pages × kk/ru/en) return 200 | PASS |
| Each page has the correct `<html lang>` and translated `<title>` | PASS |
| `http://` redirects to `https://` (`.htaccess`) | PASS — `http://…/kk/beyond/` → `https://…/kk/beyond/` |
| Unknown path returns 404 with the trilingual 404 page | PASS — status 404 |
| Assets: avatar (image/webp), favicon (svg), CSS | PASS — 200, correct content types |
| Fonts PT Serif / PT Sans load; Kazakh letters render | PASS |
| Document charset | PASS — UTF-8 |
| Mobile 375 px: no horizontal scroll, menu works | PASS — scrollWidth 375 |
| Root `/` redirects to browser language | PASS — English browser → `/en/` |

### Hosting limitations found
1. **Anti-bot check:** InfinityFree serves a JavaScript cookie check (`__test`) before any file. Non-browser
   clients (curl, link checkers, some crawlers) receive that page with status 200 instead of the real file, so
   automated link checks must run in a real browser.
2. **Cookie bound to the browser identity:** when the user agent changed mid-session (mobile emulation) while the
   HTML came from cache, the avatar request got the check page and the image did not show. A fresh load
   (first visit on a real phone) passes the check and the image loads (verified, naturalWidth 640). Not a site defect.
3. **DNS propagation:** right after creation, the local resolver still returned an old address for the subdomain
   while Google DNS (8.8.8.8) returned InfinityFree's server (185.27.134.97). InfinityFree warns this can take up to 72 h.
4. Free plan: no server-side language negotiation needed (static site), daily hit limits apply.

### v1.1 redeploy (2026-12-06, evening)
- Uploading the full `site-v1.1.zip` with File Manager "Zip & Extract" failed ("Invalid response from server"), and the live site stayed on v1.0.
- Fix: a smaller zip with only the 22 files that changed since v1.0 (18 language pages, root `index.html`, `404.html`, `.htaccess`, one CSS file; 63 KB). It extracted successfully.
- Verified on the live site, bypassing the browser cache: all 18 language pages return 200 with the correct `lang` and the v1.1 stylesheet; the root page and 404 have one `<h1>`; the privacy text mentions the host's technical cookie; the `Strict-Transport-Security` header is sent; the avatar loads. Kazakh contact page checked visually at 375 px.

---

# 6. Reflection

## Reflection (DRAFT — edit into your own words before submitting)

> Draft written by the AI from what happened in this project. Change anything that does not match your experience; the brief grades *your* reflection. Target: 400–600 words.

I built my trilingual personal website in one evening with Claude Code. The first thing I learned was that the deadline changes how you plan. The assistant read the brief and pointed out that the deadline was the same day, so instead of a long design phase we time-boxed every task. I still did the parts in the order the brief asks for, but in small slices: requirements, design, a first working version, deployment, then tests and a review.

The most useful thing I did was to give the AI context instead of long prompts. I wrote AGENTS.md with the scope, commands, conventions and acceptance criteria, and added four project subagents and three skills. Because of this, later requests could be short ("go") and the AI still followed the rules: all text in three JSON files, no invented facts, no private data, contrast of at least 4.5:1. A build script fails if one language is missing a line, so I never had to search for untranslated text by hand.

The biggest weakness of the AI was content. In the first draft it wrote plausible sentences about me that I never said, for example that I grew up in Taldykorgan and that volleyball "teaches teamwork". They sounded natural, which is exactly why they were dangerous. After that I added "truthful content only" as a rule, and during the review we checked every claim against evidence. One claim, "labs 1–10", turned out to be false when we looked at my GitHub repository, because some labs are missing. A personal website is a public statement about me, so I am responsible for every line, not the AI.

Deployment was harder than coding. InfinityFree's free subdomain did not open on my computer because my network still had an old DNS answer. The AI did not guess: it compared answers from my provider and from five public DNS services and showed that only my network was wrong. The host also sets an anti-bot cookie, which made my privacy text ("no cookies") false. I would not have noticed this without the agentic review.

The agentic review taught me not to accept suggestions automatically. I accepted most findings, such as the clipped focus ring and the sticky header hiding focused elements. I corrected some: a strict Content-Security-Policy would have broken the host's anti-bot page, so I added only HSTS and Permissions-Policy. I rejected others, for example a "duplicate navigation" warning, because one of the two menus is always hidden with display:none. Each decision needed a reason I could check.

If I did this again, I would start the hosting account first, because DNS needs time, and I would write the content myself in English before asking the AI to build anything. I would also ask a native speaker to read the Kazakh and Russian pages earlier instead of at the end.

Overall, vibe coding made me fast, but not careless only because of the checks: the parity script, automated tests on the built site, browser checks at 375 px, and a review I had to judge myself. The AI wrote most of the code; I made the decisions and I am accountable for the result.
