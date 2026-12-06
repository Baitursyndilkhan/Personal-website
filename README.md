# Adilkhan Baitursyn — personal website

Trilingual (Қазақша / Русский / English) personal website built for **KBTU Software Engineering, TSIS #01**
("Vibe-Coded Personal Website"), with a documented AI-assisted workflow.

- Design: "Steppe Editorial" — [design doc](docs/design/2026-12-06-steppe-editorial-design.md)
- Stack: [Astro](https://astro.build) static build, hand-written CSS, no runtime dependencies
- Hosting: InfinityFree (HTTPS subdomain)
- AI workflow: Claude Code (desktop) with project instructions in [AGENTS.md](AGENTS.md) / [CLAUDE.md](CLAUDE.md),
  subagents in `.claude/agents/`, skills in `.claude/skills/`, prompts auto-logged to `docs/ai-evidence/prompts.jsonl`

## Run locally
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # language parity check + static build into dist/
```

## Deploy
Upload the contents of `dist/` (including the hidden `.htaccess`) into `htdocs/` on InfinityFree via File Manager or FTP.

## Licenses
Code: MIT. Third-party components: see [LICENSES.md](LICENSES.md).
