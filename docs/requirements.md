# Requirements baseline, Agile plan, content & privacy (TSIS T1, T2)

Project: trilingual personal website of Adilkhan Baitursyn · Version 1.0 · 2026-12-06

## 1. Context

### 1.1 Target audience and user goals
| Audience | Goal on the site |
|---|---|
| Teacher / teaching assistants (primary) | Verify required content, three languages, quality, and trace engineering evidence |
| Internship mentors, recruiters | Quickly understand who Adilkhan is, what he studied, his projects and how to contact him |
| Classmates, friends, family (kk/ru speakers) | Read about his studies and hobbies in their own language |

### 1.2 Scope
In scope: static website with Home, Journey (education + future plans), Learning (completed subjects),
Projects, Beyond class (hobbies, activities), Contact (links + privacy statement), 404 page; Kazakh, Russian and
English; desktop and mobile; deployment on InfinityFree free subdomain over HTTPS.

### 1.3 Constraints
- Free hosting only (InfinityFree), no purchased domain or subscriptions.
- Static files only (no Node runtime on the host); PHP available but not needed.
- Deadline: 2026-12-06 23:59:59 (single-day schedule, two iterations).
- Work individually; truthful content; no private identifiers, address, phone, grades or documents.

### 1.4 Exclusions (out of scope)
Authentication/private area, contact form storing data, blog/CMS, analytics, cookies, comments, newsletter.

### 1.5 Risks
| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | Design looks like classmates' sites (course failure rule) | Medium | High | Own "Steppe Editorial" design, own SVG ornament, no copied template |
| R-02 | Missing or wrong translations | Medium | High | Build-time parity check; i18n-reviewer agent; owner proofreads kk/ru |
| R-03 | AI fabricates facts about the owner | High | High | Only owner-stated facts; requirements-reviewer checks truthfulness; invented lines removed (see AI evidence) |
| R-04 | Oversharing personal data | Low | High | Content classification (section 5); no phone/address/grades/documents |
| R-05 | InfinityFree DNS/SSL delay or anti-bot page breaks access | Medium | Medium | Early deploy; test from several networks; document limitation |
| R-06 | Not enough time before deadline | High | High | Time-boxed plan, MVP first, docs in parallel |
| R-07 | Copyright of images | Medium | Medium | Asset inventory with sources; avatar marked as unknown source; own SVGs |

## 2. Functional requirements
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

## 3. Non-functional requirements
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

## 4. User stories and acceptance criteria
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

## 5. Agile plan

### 5.1 Prioritised backlog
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

### 5.2 Iterations and checkpoint changes
| Iteration / checkpoint | Planned | What changed after review |
|---|---|---|
| Iteration 1 — CP1 Requirements (17:45–18:00) | Brief analysed, 3 design variants, work plan | Owner chose variant B "Steppe Editorial"; deadline found to be same day → plan compressed to one evening |
| CP2 Design (18:00) | Design doc, Astro static approach | Approved by owner by sending content |
| CP3 Prototype (18:05–18:20) | First build, 20 pages | Self-review removed AI-invented claims ("teaches teamwork", "grew up in Taldykorgan", "interested in mathematics"); header overflow fixed (menu breakpoint 52→70 rem); empty grid cell fixed |
| Iteration 2 — Deploy (18:20–18:45) | GitHub + InfinityFree | Wrong GitHub link replacement fixed; DNS propagation issue documented |
| CP4 Quality review | Tests, agent review | See tests.md and AI evidence: accepted / corrected / rejected suggestions |
| CP5 Launch | v1.0 tag, report | — |

## 6. Content inventory (T2)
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

## 7. Privacy and ethical risk assessment (T2)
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
