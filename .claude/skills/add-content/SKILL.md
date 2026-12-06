---
name: add-content
description: Add or change website content (a subject, project, hobby, timeline step, link) in Kazakh, Russian and English at once. Use whenever the owner gives new facts for the site.
---
# Add content in three languages

1. Identify the section and the JSON path in `src/i18n/en.json` (e.g. `projects.items`).
2. Use only facts the owner stated. If something is missing (date, link, description), ask — do not invent.
3. Write the English text first, then Kazakh and Russian with the same meaning and the established terminology
   (check existing strings for how terms are translated).
4. Insert at the same index in `en.json`, `kk.json` and `ru.json`.
5. Run `npm run build` — the i18n parity check must pass.
6. Check the page in the preview in all three languages and at 375 px.
7. Tell the owner which kk/ru strings they should proofread.
8. Commit: `Add <thing> to <section> (kk/ru/en)`.
