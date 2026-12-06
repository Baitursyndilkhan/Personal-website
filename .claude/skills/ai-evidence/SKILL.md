---
name: ai-evidence
description: Build the TSIS 03_AI_Evidence document from the logged prompts and session transcripts. Use near submission time.
---
# Build AI evidence (TSIS T7 / 03_AI_Evidence.pdf)

Sources: `docs/ai-evidence/prompts.jsonl` (every prompt, timestamped) and exported session transcripts.

1. Select at least 6 meaningful exchanges covering: planning, implementation, testing, debugging, refactoring, review.
2. For each: date, tool and model (Claude Code desktop, Claude Opus 5.5), the **exact** prompt, the **complete**
   response (or the relevant full part with the rest linked), what output was used, problems found,
   changes made, how it was verified.
3. Include the initial generation prompt and first usable output (T4).
4. Add the agentic review table: ≥3 accepted, 1 corrected, 1 rejected suggestion, each with reason and evidence.
5. Add an AI-use record table: tool, date, prompt summary, output used, problems, changes, verification sources.
6. Write it to `docs/ai-evidence/03_AI_Evidence.md`; the owner exports it to PDF.
Never alter prompt text — quote it exactly, including typos.
