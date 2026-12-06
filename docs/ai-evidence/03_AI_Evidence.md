# 03 — AI Evidence (TSIS #01)

**Student:** Baitursyn Adilkhan · **Date:** 2026-12-06
**Vibe-coding platform / tool:** Claude Code, desktop app (Code tab), Windows 11
**Model:** Claude Opus 5.5 (`claude-opus-5-5`); project subagents ran on the same model
**Repository:** https://github.com/Baitursyndilkhan/Personal-website · **Live site:** https://adilkhan-baitursyn.infinityfree.io/

## How the evidence was collected
- **Prompts:** a `UserPromptSubmit` hook (`.claude/hooks/log_prompt.py`, configured in `.claude/settings.json`) appended every prompt, with a timestamp, to `docs/ai-evidence/prompts.jsonl`. Prompt #1 was logged by hand because the hook was installed during that first turn. Entries 16–18 in the log are reports that subagents handed back, not prompts I typed. Entry 12 is a screenshot I sent with no text.
- **Complete responses:** the full session transcript, including every tool call and the subagent transcripts, was exported with Claude Code's *Export* function and is attached as the appendix (`claude-session-export.zip`). Below, each exchange shows the exact prompt and the assistant's complete final answer for that turn. Tool calls are summarised under "What the AI did".
- **Context engineering:** I did not rely on vague prompts. The assistant was given:
  - the TSIS brief PDF and my KBTU curriculum PDF
  - `AGENTS.md`: scope, commands, conventions and acceptance criteria
  - `CLAUDE.md`: Claude-specific notes
  - the design doc and `docs/requirements.md`
  - the repository map in AGENTS.md
  - three project skills (`add-content`, `release-check`, `ai-evidence`) and four project subagents (`i18n-reviewer`, `a11y-auditor`, `requirements-reviewer`, `test-runner`)

---

## Exchange 1 — Planning (17:45)
**Exact prompt** (the brief PDF was attached):
> @"Lesson #14 - Software Engineering - TSIS #01.pdf"
> i want to do my personal website according to this tsis i dont want a generic design help me to use claude md files agents anf skill for improving my site also it will be great if we sue template ready frontend designs first suggest me variants also log all the prompts i write now create a work plan

**What the AI did:**
1. Extracted the 55-page brief to text.
2. Installed and tested the prompt-logging hook, including a check that Kazakh text is stored correctly.
3. Wrote `WORK_PLAN.md`.

**Complete response:**
> I read the TSIS brief and wrote a work plan in WORK_PLAN.md. Prompt logging is set up.
>
> **Your deadline is tonight.** Page 52 of the brief says December 06, 2026 23:59:59, which is today, and it's about 18:00 here. So the plan fits into roughly 6 hours. If you actually have more time, tell me and we'll split it into two iterations over more days.
>
> **Design options.** None of them should look generic, because the brief fails anyone whose site is identical or very similar to another student's:
> - **A — Terminal Log:** a dark site that reads like a command line (`$ whoami`, `$ ls projects/`). It clearly says "software engineer" and is quick to build, but the idea is common, and long Kazakh or Russian text is harder to read in a monospace font.
> - **B — Steppe Editorial (my pick):** a magazine-style layout with big serif headings, colours from the Kazakh flag (sky blue and gold), and a thin Kazakh ornament between sections that we draw ourselves. Your education is told as a timeline: school → KBTU → plans. It's distinctive, makes the three languages feel intentional, and a classmate is unlikely to end up with the same look.
> - **C — Bento Dashboard:** a modern grid of cards. It works well on phones, but it's the most likely to look like a template other students also use.
>
> **Using a ready template.** I recommend Astro … We would only use a template for the structure, then restyle all of it. Every reused piece gets its licence written down, because the brief requires that.
>
> **How we'll use Claude files, agents and skills:** `AGENTS.md` (required by the brief; `CLAUDE.md` points to it); 4 agents (languages match, accessibility, code vs requirements, tests); 3 skills (add content in three languages, pre-release checklist, build `03_AI_Evidence`); the built-in `/code-review` for the "agent reviews your code" task.
>
> **Prompt log.** Each prompt you write is saved with the time to `docs/ai-evidence/prompts.jsonl` … The brief also wants full responses, and those come from exporting the session at the end.
>
> **What I need from you after you pick a design:** your content (only what you're comfortable publishing), confirm the deadline, and the steps that are yours (GitHub and InfinityFree accounts, a tester, checking translations, sending the email to kibo.kz.contact.01@gmail.com, not to z.aldamuratov@kbtu.kz).

**Output used:** WORK_PLAN.md; the three design variants; the prompt-logging hook.
**Problems found:** none at this stage. The AI noticed on its own that the deadline was the same day.
**My evaluation:** useful. The deadline warning changed the whole plan. The variants differed in a meaningful way and weren't just colour changes.

## Exchange 2 — Design (17:57)
**Exact prompt:**
> B: Steppe Editorial

**What the AI did:** wrote `docs/design/2026-12-06-steppe-editorial-design.md`, which covers:
- intent, goals, non-goals and anti-goals
- 3 approaches compared (Astro static, chosen; plain JS dictionary; PHP)
- palette, type and ornament
- sitemap and architecture
- 2 design decisions with their trade-offs

**Complete response (abridged headings, full text in the appendix):**
> I wrote the design for Steppe Editorial in the design doc. Your prompts now save to the log on their own …
> **What the design says:** Look — warm off-white background, sky blue for accents, gold only for highlights … PT Serif and a clean sans font, both free with all the Kazakh letters (ә ғ қ ң ө ұ ү һ і). Ornament — our own ram's-horn ornament as thin lines between sections … Pages, each in kk, ru and en: Home, About & Journey, Learning, Projects, Beyond class, Contact with a short privacy statement, a 404 page. Language switch keeps you on the same page … How it's built: Astro makes plain web pages to upload to InfinityFree. All text sits in one file per language, and the build fails if one language is missing a line …
> **What I need to start building:** name, KBTU major and year, previous school; subjects; hobbies, achievements; projects; plans; contact links; photo decision. You can write it all in English …

**Output used:** the design doc, which became the "Design" section of the report.
**My evaluation:** good. The "build fails if a language is missing a line" idea became an automated quality gate (NFR-07).

## Exchange 3 — Implementation: the first generation (18:05)
**Exact initial generation prompt** (with the curriculum PDF and my avatar image attached):
> @"C:\Users\bAd1sh0k\Downloads\6В06102_Вычислительная_техника_и_программное_обеспечение (6).PDF"
> Baitursyn Adilkhan i studied at Bilim innovation Lyecyem in Taldyqorgan now i am thirf year at kbtu 1 semester i will send file with what i studied and github where all my projects are about hobbies i love reading and making books its book binding i made several books and notebooks also i played voleyball  and football i want to be a ML engineer git hub Baitursyndilkhan Bad1sh@k and ohoto

**What the AI did:**
1. Read the curriculum, which is a scanned PDF. It rendered the pages to images and read the English page.
2. Found my GitHub account and its two repositories through the GitHub API.
3. Scaffolded Astro 7 and wrote the en/ru/kk JSON files, the layout, components, CSS and the parity-check script.
4. Converted the photo to WebP.
5. Built 20 pages and checked them in the browser at desktop and 375 px widths.

**First usable output:** commit `934899b` "Add first version of trilingual personal website (Steppe Editorial)". The build log reported "20 page(s) built".

**Complete response (key parts; full text in the appendix):**
> The first version of your site works. It builds into 20 pages … I checked it on a desktop-width window and a phone-width one: the menu works, nothing scrolls sideways, the Kazakh letters show correctly, and the language buttons keep you on the same page. …
> **Things you should know:** 1. The cat photo: the brief says every photo needs a known source and owner … 2. I left out anything you didn't tell me. My first draft had a few invented lines, like "teaches teamwork", so I removed them … The Journey page says you started at KBTU in 2024. That's my guess from "third year" … 3. Achievements are thin … 4. Email … 5. "Bad1sh@k": I wasn't sure what that is … 6. Translations: please read the Kazakh and Russian pages yourself … 7. Curriculum PDF: I only used the subject names from it …

**Problems found:**
1. The first English draft contained **fabricated statements**: "where I got interested in mathematics and computers", "I grew up in Taldykorgan", "I like to understand how things work from the inside" and "teaches teamwork". The AI removed them itself before showing me the result.
2. At 1024 px the Kazakh header overflowed (DEF-02).
3. An empty grid cell was drawn as a beige block (DEF-04).

**Changes made:**
- Rewrote the content so it uses only facts I gave.
- Raised the menu breakpoint (DEF-02).
- Switched the cards to per-card borders (DEF-04).

**Verification:** browser screenshots, `scrollWidth` = 375 on mobile, and switcher links checked with JavaScript.
**My evaluation:** fast and mostly correct. The main risk was fabricated personal claims, which is why "truthful content only" is now a rule in AGENTS.md.

## Exchange 4 — Deployment and debugging (18:38)
**Exact prompt:**
> site is not working

**What the AI did:** compared DNS answers from my local resolver and from public resolvers, and loaded the site in the built-in browser.

**Complete response:**
> The site itself is working; I loaded it again just now in the Browser pane. The problem is your internet connection's DNS, the system that turns a web address into a server address. Your subdomain was created about half an hour ago:
>
> | Who I asked | Address it gives for your subdomain |
> |---|---|
> | Your network (router or internet provider) | `199.59.243.225`: an old, wrong address that isn't InfinityFree |
> | Google DNS (8.8.8.8) | `185.27.134.97`: InfinityFree, correct |
> | Cloudflare DNS (1.1.1.1) | `185.27.134.97`: InfinityFree, correct |
>
> So your browser goes to the wrong server. InfinityFree warns that this can take up to 72 hours to clear … Clearing your PC's DNS cache won't help, because the old address is coming from your router or internet provider.
> **Fix it now in your browser:** Chrome → Settings → Privacy and security → Security → Use secure DNS → Google … **Or check on your phone:** turn Wi-Fi off and use mobile data …

The follow-up was a screenshot showing the setting locked, because my Chrome is "managed". The AI answered with Windows DNS settings, `ipconfig /flushdns` and testing on my phone.

**Problems found:** the first fix the AI suggested, the Chrome secure-DNS setting, was blocked on my managed browser, so it gave me alternatives.
**Verification:** the site opened after I applied the fix ("it works").
**My evaluation:** correct diagnosis from evidence (DNS answers compared) rather than guessing. This became a documented hosting limitation.

## Exchange 5 — Testing: will the teacher see it? (18:46)
**Exact prompt:**
> it works but if ny teacher tries to see my website

**What the AI did:** queried 5 public DNS services.

**Complete response:**
> Your teacher should be able to open it. I checked the five big public DNS services, and all of them already send your address to InfinityFree's server (`185.27.134.97`): Google, Cloudflare, Quad9, OpenDNS, Yandex (common in Kazakhstan) — all correct.
> Your PC failed because your home router or internet provider had remembered an old address from before your subdomain existed … It will also clear itself on your network within a few hours.
> **To be safe before you submit:** 1. Test from different networks … this can also count as the "test with another person" … 2. Note it in `04_Demo.txt` under known limitations … 3. Don't change the subdomain or delete and recreate the hosting account …

**Output used:** the known-limitations text in `04_Demo.txt`, and test case TC-23.
**My evaluation:** a good test from the user's point of view: it checks access from outside my own network.

## Exchange 6 — Testing, review and refactoring (18:51)
**Exact prompt:**
> go

(This came after the AI listed what was left: requirements, privacy, diagrams, tests, agentic review, evidence and the report.)

**What the AI did:**
1. Wrote `docs/requirements.md`: 12 FR, 9 NFR, 8 user stories, 13 acceptance criteria, risks, the backlog, the content inventory and the privacy assessment.
2. Started 3 review subagents in parallel.
3. Wrote the Mermaid diagrams.
4. Wrote `scripts/test-dist.mjs` (automated checks). Its first run **found DEF-01**: the root page had no `<h1>`. The AI fixed it and the test passed on rerun.
5. Triaged 38 reviewer findings and applied the fixes.
6. Built, committed, tagged `v1.1` (`b242cda`) and pushed.

**Response:** the reviewer reports, the decisions and the evidence are in `docs/ai-evidence/agentic-review.md`, and the full text is in the appendix. Summary of the decisions:

| Decision | Items |
|---|---|
| Accepted (≥3) | RR-01 false "no cookies" statement · RR-02 third-party emails in the public repo · RR-08 programme name · A11Y-01 clipped focus ring · A11Y-02 sticky header covering focused elements · A11Y-04 hidden heading without JS · A11Y-06 label-in-name · A11Y-08/09 · I18N-02…16 (12 translation fixes) |
| Corrected (≥1) | RR-07 CSP: only HSTS and Permissions-Policy added, because a strict CSP would break InfinityFree's anti-bot page · RR-03 claims checked against the GitHub API ("labs 1–10" was false and removed; "bonus lab" was true and kept) · I18N-01 official Kazakh term plus a clarification · RR-10 unused key wired in rather than deleted |
| Rejected (≥1) | RR-04 relabel "completed subjects" (I supplied the list myself) · RR-10 duplicate nav landmark (only one nav is ever visible, because of `display:none`) · RR-09 · I18N-12 (left for my native-speaker review) |

**Verification:** `npm run build` (parity check) and `npm test` (all automated checks pass), plus a visual check in the browser.
**My evaluation:** the agents found real problems the first version missed. The most important was that the privacy statement was **false** on the live host because of the hosting cookie. Not every suggestion was right: the strict CSP would have broken the site, and the "duplicate landmark" finding missed that one of the two navs is always hidden. I checked each one before deciding.

## Exchange 7 — Version control (18:15)
**Exact prompt:**
> Commit the working tree changes with a sensible message.

**Complete response:**
> I committed everything to the `main` branch as `934899b` "Add first version of trilingual personal website (Steppe Editorial)", and there's nothing left uncommitted. It isn't pushed anywhere yet, because there's no GitHub repo. When you're ready, the next steps are: 1. Create an empty GitHub repo … 2. Send me your achievements … 3. I'll write the requirements doc and the tests while you set up InfinityFree hosting.

**My evaluation:** a correct, descriptive commit message with the AI co-author trailer. Later commits stayed small and meaningful (see `git log`).

---

## AI-use record
| Date / time | Tool | Prompt summary | Output used | Problems found | Changes made | Verification source |
|---|---|---|---|---|---|---|
| 12-06 17:45 | Claude Code / Opus 5.5 | Brief → variants, work plan, prompt log | WORK_PLAN.md, hook | — | — | hook pipe-test with Kazakh text |
| 12-06 17:57 | same | Choose design B | design doc | — | — | my review |
| 12-06 18:05 | same | My facts + curriculum + photo → site | first version (934899b) | invented claims; header overflow; grid gap | content rewritten; CSS fixes | browser screenshots, JS checks |
| 12-06 18:16–18:35 | same + built-in browser | Push to GitHub, deploy to InfinityFree | repo, `site-v1.0.zip`, launch record | wrong link replacement (DEF-05); CAPTCHA and sign-in done by me | links fixed (fad1005) | GitHub API; live checks of 18 pages |
| 12-06 18:38–18:46 | same | Site not opening; can the teacher see it | DNS diagnosis, limitation text | local DNS stale; Chrome secure DNS locked | Windows DNS / phone test | nslookup against 5 resolvers |
| 12-06 18:51–19:00 | same + 3 subagents | Requirements, tests, agentic review | requirements.md, tests.md, diagrams, test-dist.mjs, review log, v1.1 | DEF-01; 38 review findings | accepted / corrected / rejected (see table) | `npm run build`, `npm test`, browser |

## Overall evaluation
The AI did most of the typing. I made the decisions and supplied all the facts:
- the design choice
- what personal information to publish
- account sign-ins and the CAPTCHA
- the subdomain
- final judgement on the review findings

The biggest weakness of AI-generated content was **plausible but invented personal details**. The biggest strength was **verification**: automated parity and dist checks, browser checks on the live host, and DNS diagnosis. Every claim on the site now traces back to something I said, a file I gave, or a public repository.
