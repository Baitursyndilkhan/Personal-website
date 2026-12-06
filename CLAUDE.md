@AGENTS.md

## Claude Code notes
- Every user prompt is logged automatically to `docs/ai-evidence/prompts.jsonl` (hook in `.claude/settings.json`).
  This is TSIS evidence — never delete or rewrite that file.
- Project subagents live in `.claude/agents/` (i18n-reviewer, a11y-auditor, requirements-reviewer, test-runner);
  project skills in `.claude/skills/` (add-content, release-check, ai-evidence). Prefer them over ad-hoc work.
- After changing content or styles: run `npm run build`, then check the page in the browser preview
  (`.claude/launch.json` → "site") at desktop and 375 px widths.
- The owner reviews Kazakh and Russian text personally; flag any translation you are unsure about.
