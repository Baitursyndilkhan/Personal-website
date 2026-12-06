# Design — "Steppe Editorial" personal website (TSIS #01)

Status: draft, awaiting approval · 2026-12-06

## Intent
A personal site for a KBTU Software Engineering student, built for TSIS #01. It must satisfy the brief's
required content and engineering evidence, in Kazakh, Russian and English, and look clearly personal
and non-generic (identical/similar sites fail the course).

**Audience:** teachers/TAs grading TSIS #01 first; later recruiters, internship mentors, classmates.
**Success:** every Definition-of-Done item passes on the live HTTPS URL; the site feels unmistakably "mine".

## Goals / non-goals / anti-goals
- Goals: all required content (home, education, subjects, hobbies/achievements/extracurricular, projects,
  future plans, contact + privacy statement); kk/ru/en parity; desktop + mobile; accessible; fast.
- Non-goals: authentication, CMS, backend, blog, analytics, contact form with server storage.
- Anti-goals: looks like a stock template; fabricated or inflated claims; private data (phone, address,
  grades, documents, ID numbers); untranslated strings; broken assets on InfinityFree.

## Approaches considered
| | Approach | Trade-off | Verdict |
|---|---|---|---|
| 1 | **Astro static site**, i18n routing, content in JSON per language | Needs Node build; output is plain HTML/CSS → perfect for InfinityFree | **Chosen** |
| 2 | Plain HTML + JS dictionary swap (single page set) | No build, but `lang`/`<title>` change only via JS, weaker a11y/SEO, content mixed in JS | Rejected |
| 3 | PHP includes on InfinityFree | Server-side i18n, but harder to test locally, adds attack surface | Rejected |

## Visual system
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

## Structure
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

## Architecture
- `src/content/{kk,ru,en}.json` — all text; one schema, so missing keys fail the build (parity check).
- `src/components/` — Header, LangSwitcher, Section, Timeline, ProjectCard, Ornament, Footer.
- `src/pages/[lang]/…` — static routes generated for the 3 languages; each sets `<html lang>`,
  translated `<title>` and meta description, `hreflang` alternates.
- `public/` — fonts, images (with recorded source/owner), favicon, `.htaccess` (HTTPS redirect, 404).
- No storage beyond static files; no cookies; no third-party scripts.

## Design decisions (for the report)
1. Static Astro build vs runtime JS translation — chose build-time pages for correct `lang`, metadata,
   no-JS support; cost: a build step and Node dependency.
2. Own CSS with custom properties vs Tailwind — chose own CSS for a distinctive look and fewer
   dependencies; cost: more hand-written CSS.

## Left to the builder
Exact spacing scale, component internals, animation timings, test tooling choice (e.g. linkinator,
pa11y/Lighthouse).

## Open: needed from the owner
Real content (see WORK_PLAN.md §4), and a photo decision (none / one public photo).
