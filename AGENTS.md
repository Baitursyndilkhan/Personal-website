# AGENTS.md — instructions for AI coding agents

Personal website of Adilkhan Baitursyn (KBTU, 6B06102 Computer Technology and Software), built for
**Software Engineering TSIS #01**. Design: "Steppe Editorial" — see `docs/design/2026-12-06-steppe-editorial-design.md`.

## Scope
- In: static trilingual (kk / ru / en) site — Home, Journey, Learning, Projects, Beyond class, Contact (+ privacy), 404.
- Out: authentication, backend, forms that store data, analytics, cookies, third-party scripts.

## Commands
| Task | Command |
|---|---|
| Install | `npm install` |
| Dev server | `npm run dev` → http://localhost:4321 |
| Language parity check | `npm run check:i18n` |
| Production build | `npm run build` (runs parity check first) → `dist/` |
| Preview build | `npm run preview` |
| Deploy | upload the **contents** of `dist/` (incl. `.htaccess`) to InfinityFree `htdocs/` |

## Repository map
- `src/i18n/{kk,ru,en}.json` — ALL visible text. Same structure in every file; `en` is the reference.
- `src/i18n/index.ts` — languages, `t(lang)`, `pageUrl(lang, page)`.
- `src/pages/[lang]/*.astro` — one template per page, generated for each language.
- `src/components/` — Header, LangSwitcher, Footer, PageTitle, Ornament (own SVG).
- `src/layouts/Base.astro` — `<html lang>`, title, meta, hreflang, skip link, reveal-on-scroll script.
- `src/styles/global.css` — design tokens + all styles. No CSS framework.
- `public/` — favicon, `img/avatar.webp`, `.htaccess` (HTTPS redirect, 404, security headers).
- `scripts/check-i18n.mjs` — fails the build on missing/extra/empty translations.
- `docs/` — requirements, design, diagrams, tests, AI evidence (`docs/ai-evidence/prompts.jsonl` is auto-logged).

## Conventions
- Never hard-code user-facing text in `.astro` files: add a key to **all three** JSON files.
- Truthful content only. Do not invent achievements, grades, dates, technologies or feelings. If a fact is
  unknown, ask the owner — never use placeholder text in a release.
- Never publish: phone number, home address, grades, documents, ID numbers, secrets.
- Semantic HTML, one `<h1>` per page, every `<img>` has meaningful `alt` (empty only if decorative).
- Text colour contrast ≥ 4.5:1 (use `--ink`, `--ink-soft`, `--sky-text`; `--sky`/`--sun` are decorative only).
- Motion must respect `prefers-reduced-motion`; content must be visible without JavaScript.
- Every reused third-party asset/package is listed in `LICENSES.md`.
- Commits: small and meaningful, imperative mood (`Add Kazakh translation for Learning page`).

## Acceptance criteria (summary — full list in docs/requirements.md)
- `npm run build` passes (incl. i18n parity) with zero errors.
- Every page exists in kk, ru, en; the language switcher keeps the visitor on the same page.
- No horizontal scrolling at 375 px; navigation usable by keyboard; skip link works.
- Live site loads over HTTPS with no broken links or missing assets; Kazakh letters (ә ғ қ ң ө ұ ү һ і) render.
