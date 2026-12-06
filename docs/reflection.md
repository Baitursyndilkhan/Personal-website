# Reflection (DRAFT — edit into your own words before submitting)

> Draft written by the AI from what happened in this project. Change anything that does not match your experience; the brief grades *your* reflection. Target: 400–600 words.

I built my trilingual personal website in one evening with Claude Code. The first thing I learned was that the deadline changes how you plan. The assistant read the brief and pointed out that the deadline was the same day, so instead of a long design phase we time-boxed every task. I still did the parts in the order the brief asks for, but in small slices: requirements, design, a first working version, deployment, then tests and a review.

The most useful thing I did was to give the AI context instead of long prompts. I wrote AGENTS.md with the scope, commands, conventions and acceptance criteria, and added four project subagents and three skills. Because of this, later requests could be short ("go") and the AI still followed the rules: all text in three JSON files, no invented facts, no private data, contrast of at least 4.5:1. A build script fails if one language is missing a line, so I never had to search for untranslated text by hand.

The biggest weakness of the AI was content. In the first draft it wrote plausible sentences about me that I never said, for example that I grew up in Taldykorgan and that volleyball "teaches teamwork". They sounded natural, which is exactly why they were dangerous. After that I added "truthful content only" as a rule, and during the review we checked every claim against evidence. One claim, "labs 1–10", turned out to be false when we looked at my GitHub repository, because some labs are missing. A personal website is a public statement about me, so I am responsible for every line, not the AI.

Deployment was harder than coding. InfinityFree's free subdomain did not open on my computer because my network still had an old DNS answer. The AI did not guess: it compared answers from my provider and from five public DNS services and showed that only my network was wrong. The host also sets an anti-bot cookie, which made my privacy text ("no cookies") false. I would not have noticed this without the agentic review.

The agentic review taught me not to accept suggestions automatically. I accepted most findings, such as the clipped focus ring and the sticky header hiding focused elements. I corrected some: a strict Content-Security-Policy would have broken the host's anti-bot page, so I added only HSTS and Permissions-Policy. I rejected others, for example a "duplicate navigation" warning, because one of the two menus is always hidden with display:none. Each decision needed a reason I could check.

If I did this again, I would start the hosting account first, because DNS needs time, and I would write the content myself in English before asking the AI to build anything. I would also ask a native speaker to read the Kazakh and Russian pages earlier instead of at the end.

Overall, vibe coding made me fast, but not careless only because of the checks: the parity script, automated tests on the built site, browser checks at 375 px, and a review I had to judge myself. The AI wrote most of the code; I made the decisions and I am accountable for the result.
