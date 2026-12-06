# Agentic code review (TSIS T7)

**Date:** 2026-12-06, about 18:50
**Tool:** Claude Code desktop, Claude Opus 5.5. It ran three project subagents in parallel, each defined in `.claude/agents/`:

| Agent | What it checked | Findings |
|---|---|---|
| `requirements-reviewer` | Code against FR/NFR/AC, security, privacy, truthfulness, maintainability | RR-01 … RR-13 |
| `a11y-auditor` | WCAG 2.2 AA, with contrast ratios computed from the CSS | A11Y-01 … A11Y-09 |
| `i18n-reviewer` | kk/ru/en completeness, consistency, Kazakh orthography | I18N-01 … I18N-16 |

The agents could not edit files. Every important finding was checked against the code, the build or the live site before we acted on it.

## Accepted suggestions (applied as the reviewer proposed)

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

## Corrected suggestions (the idea was right, but the proposed fix was changed)

| ID | Suggestion | Why it was changed | What was done |
|---|---|---|---|
| RR-07 | Add HSTS, Permissions-Policy and a strict CSP (`script-src 'self'`), moving the inline scripts out | HSTS and Permissions-Policy are safe. A strict CSP from `.htaccess` would also apply to InfinityFree's anti-bot challenge page, which depends on its own inline JavaScript (verified while debugging DEF-03). It would also block Astro's inlined module script and the root language redirect. The site has no user input and no third-party scripts, so the extra protection is small and the risk of breaking the live site is high | Added `Strict-Transport-Security` and `Permissions-Policy`. CSP is deferred and documented as a known limitation |
| RR-03 | Remove or verify embellished claims ("read a lot", "folding, sewing…", "labs 1–10", "a bonus lab", "2024 – present") | We checked each claim against evidence instead of deleting them all. The GitHub API shows Web-Dev has Lab1–4 and Lab7–10, so "labs 1–10" was **false** and was removed. Database-labs does contain `bonus_lab.sql`, so "bonus lab" is **true** and was kept. "Read a lot" and the bookbinding steps were rewritten in the owner's own words. "2024 – present" follows from "third year in December 2026" and stays, flagged for the owner to confirm | Rewrote the false and unsupported parts, kept the verified ones |
| I18N-01 | Rename Calculus to the official KBTU Kazakh name «Есептеу» | «Есептеу» on its own reads as "calculation" to a general Kazakh reader | «Есептеу 1 және 2 (математикалық талдау)»: the official name plus a clarification |
| RR-10 | Delete unused keys `ui.ornamentAlt` and `meta.pages.notFound`, and fix the duplicate nav landmarks | `ornamentAlt` really was unused, so it was deleted. But I18N-03 showed `meta.pages.notFound` *should* be used, so it was wired into 404 instead of being deleted | Deleted one key, used the other. The landmark part was rejected (see below) |

## Rejected suggestions

| ID | Suggestion | Reason, with evidence |
|---|---|---|
| RR-04 | Relabel "completed subjects" as "subjects in the curriculum" | The owner sent the curriculum file himself as "what I studied" (prompt log, 18:05) and is in his third year, so years 1–2 are done. The claim comes from the owner, not the AI |
| RR-10 (landmarks) | Render the nav only once, because two `nav` elements share `aria-label="Menu"` | Only one nav is ever in the accessibility tree: `.nav-desktop` is `display:none` below 70 rem and `.nav-toggle` is `display:none` above it, and `display:none` removes an element from the tree. Checked in the browser at 375 px and 1024 px |
| RR-09 | Move the root `<title>` and "© 2026" into the i18n files | The root page's title is deliberately trilingual, so it isn't untranslated text. The year has no language. Not worth the extra keys |
| I18N-12 | Change «деректер базасы» to «деректер қоры» | Both are used in Kazakh. «Деректер базасы» is the widespread form in Kazakhstani IT education, and changing it in four places without the official curriculum term could make the text less consistent. Left for the owner's native-speaker review |
| RR-05, RR-06 | Add achievements and a public email | Not rejected on the merits. Only the owner can supply these facts, and inventing them would break AGENTS.md. Recorded as backlog #9 and as open questions to the owner |

## Result
Build passes, `npm test` passes all automated checks (TC-02…TC-11), and the release is redeployed as v1.1.
