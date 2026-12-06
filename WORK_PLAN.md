# TSIS #01 — Vibe-Coded Personal Website: Work Plan

**Deadline (from the brief, p.52): December 06, 2026 23:59:59 — today.**
Plan below is time-boxed for tonight (~6 h from 18:00). If your real deadline is later, the same phases stretch to two iterations across days.

Submission = email to `kibo.kz.contact.01@gmail.com`, subject `Software Engineering - TSIS #01 - <Surname Name>` (NOT to z.aldamuratov@kbtu.kz), with:
`01_Report.pdf`, `02_Source` (GitHub link), `03_AI_Evidence.pdf`, `04_Demo.txt`.

---

## 0. Decisions to make now (blocking)

| # | Decision | Recommendation |
|---|----------|----------------|
| D1 | Design direction (see §1) | **B — "Steppe Editorial"** |
| D2 | Stack | **Astro (static output)** → upload `dist/` to InfinityFree. Node 24 + git already installed. Built-in i18n routing gives real `/kk/ /ru/ /en/` pages with correct `lang` + per-language `<title>`/meta, and keeps content (JSON/MD) separate from presentation — both are graded. Fallback if Astro fights us: plain HTML + a tiny build script. |
| D3 | Template base | Start from an MIT-licensed Astro theme only for structure (layout, i18n wiring), then restyle fully — never ship a recognizable template (identical sites = fail). License recorded in `LICENSES.md`. |
| D4 | Auth | **Skip** (optional; a cosmetic login gets zero credit and adds risk). |
| D5 | Contact | Email link via a role alias / obfuscated `mailto`, plus GitHub/LinkedIn. No phone, address, grades. |

---

## 1. Design variants (non-generic)

All three are trilingual, mobile-first, and pass the "required content" list. They differ in identity.

**A — "Terminal Log" (engineer / CLI)**
Dark, monospace, the site reads like a shell session: `$ whoami`, `$ cat education.md`, `$ ls projects/`. Language switch is a command (`--lang kk`). Typing animation on load, respects `prefers-reduced-motion`.
+ Instantly signals SE student, cheap to build. − Popular idea; readability of long Kazakh/Russian text in mono is weaker.

**B — "Steppe Editorial" (recommended)**
Magazine-style layout, big serif display type + clean sans body, palette from the Kazakh flag (sky blue `#00AFCA`, sun gold `#FEC50C`) on warm off-white, thin geometric *qoshqar-müiz* ornament as section dividers (drawn as our own SVG — no copyright issue). Chronological "journey" for education (school → KBTU → plans), Karpathy-style restraint.
+ Distinctive, culturally yours, makes the trilingual requirement feel intentional; very unlikely a classmate looks the same. − Needs care with ornament so it stays tasteful; serif must support Kazakh glyphs (ә ғ қ ң ө ұ ү һ і) — use e.g. *PT Serif* / *Noto Serif* (OFL).

**C — "Bento Dashboard"**
Grid of cards like a personal dashboard: now-studying card, subjects tag cloud, project cards, achievements counter, map-less "based in Almaty" card. Hover/scroll animations.
+ Modern, great on mobile (cards stack). − The most "template-looking" of the three; high risk of resembling classmates who use the same bento kits.

Starting-point templates to evaluate (licenses to be verified before use, recorded in `LICENSES.md`):
- Astro official i18n example / `astro` minimal starter (MIT) — cleanest base for B.
- HTML5 UP templates (CC BY 3.0, attribution required) — only if we drop Astro.
- Tailwind CSS (MIT) for utility styling — optional; plain CSS custom properties is enough for B.

---

## 2. Claude Code setup (context engineering = graded in T7)

```
.
├── AGENTS.md              # required by brief: scope, commands, conventions, acceptance criteria
├── CLAUDE.md              # one line: @AGENTS.md  + Claude-specific notes
├── .claude/
│   ├── settings.json      # UserPromptSubmit hook → logs every prompt (DONE)
│   ├── hooks/log_prompt.py
│   ├── agents/
│   │   ├── i18n-reviewer.md      # checks kk/ru/en parity, untranslated strings, lang attrs, UTF-8
│   │   ├── a11y-auditor.md       # semantic HTML, alt text, contrast, keyboard nav, titles
│   │   ├── requirements-reviewer.md  # code vs FR/NFR/AC table, flags fabricated claims & secrets
│   │   └── test-runner.md        # runs build, link check, Lighthouse/pa11y, fills traceability table
│   └── skills/
│       ├── add-content/SKILL.md      # add a section/item in all 3 languages at once
│       ├── release-check/SKILL.md    # Definition-of-Done checklist before upload
│       └── ai-evidence/SKILL.md      # turns prompts.jsonl + transcript into 03_AI_Evidence
└── docs/
    ├── ai-evidence/prompts.jsonl     # auto-logged prompts (DONE)
    ├── requirements.md  design.md  diagrams/*.mmd  tests.md  reflection.md
```

Built-in tools we'll also use: `/code-review` for the T7 agentic review (record ≥3 accepted, 1 corrected, 1 rejected suggestion), the built-in browser for checking the deployed site, superpowers plan/verification skills for process.

Prompt logging: the hook writes `{timestamp, session_id, tool, prompt}` per prompt. Full responses come from the session transcript (export at the end). Note: the hook becomes active from the next session in this folder; this session's prompts are logged manually.

---

## 3. Timeline for tonight

| Time | Phase (brief task) | Output | Checkpoint |
|------|--------------------|--------|-----------|
| 18:00–18:40 | **T1 Requirements** + **T2 Privacy** | `docs/requirements.md`: audience, scope, risks; FR-01..08+, NFR-01..06+ (responsive, usability, a11y, privacy, security, performance, maintainability); US-01..06 with Given/When/Then AC; backlog (2 iterations); content inventory kk/ru/en with public/private/omitted + asset sources; privacy & ethics risk note | CP1 |
| 18:40–19:10 | **T3 Design** | Sitemap, desktop+mobile wireframes (ASCII/Excalidraw), Mermaid use-case/sequence + component diagram, architecture + i18n + storage explanation, 2 design decisions with trade-offs | CP2 |
| 19:10–19:20 | Repo setup | `git init`, GitHub repo, AGENTS.md, CLAUDE.md, agents, skills, README, LICENSES.md | |
| 19:20–20:40 | **T4 Implementation** (iteration 1) | Exact initial prompt + first usable output saved; Astro site, all sections in EN first, meaningful commits | CP3 |
| 20:40–21:20 | **T5 Three languages** (iteration 2) | KK + RU content you review yourself; switcher on every page keeps the same page; nav/buttons/meta translated | |
| 21:20–22:00 | **T6 Testing** + **T7 Review** | ≥12 tests (nav, lang switch, responsive, links, a11y, browsers, 404, deployed checks), traceability AC→test→result, one human tester, `/code-review` + subagents, accepted/corrected/rejected log | CP4 |
| 22:00–22:40 | **T8 Deploy** | InfinityFree account + subdomain (you do sign-up), upload `dist/`, HTTPS, retest live, git tag `v1.0`, screenshots | |
| 22:40–23:30 | Report & evidence | `01_Report.pdf`, `03_AI_Evidence.pdf` (≥6 exchanges: planning, implementation, testing, debugging, refactoring, review + your evaluation), `04_Demo.txt`, 400–600 word reflection | CP5 |
| 23:30–23:50 | Send email | You send it | |

---

## 4. What I need from you

1. Pick a design direction (A / B / C or a mix).
2. Your content (whatever you're comfortable publishing): name, KBTU major + year, previous school, interests, achievements, completed subjects, extracurriculars, projects (+ links), future plans, contact links, a photo if you want one.
3. Confirm the deadline really is tonight.
4. Things only you can do: create the GitHub repo/login, InfinityFree account, find a human tester, review the Kazakh/Russian translations, send the email.
