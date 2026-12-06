---
name: release-check
description: Definition-of-Done checklist before uploading a release to InfinityFree or submitting TSIS #01. Use before every deploy.
---
# Release check

Go through every item; report PASS/FAIL with evidence. Stop at the first blocker and report it.

1. `npm run build` succeeds (includes i18n parity).
2. `git status` is clean; the release commit is tagged (`git tag vX.Y`).
3. No placeholder text: `grep -rniE "lorem|todo|tbd|example\.invalid|xxx" src public` returns nothing relevant
   (the `site` URL in `astro.config.mjs` must be the real InfinityFree HTTPS URL).
4. No private data or secrets in `src/`, `public/`, `docs/` (phone, address, grades, passwords, tokens).
5. `LICENSES.md` lists every reused package/asset.
6. `dist/.htaccess` exists.
7. Run the `test-runner` agent locally; all TCs PASS or have a recorded defect.
8. After upload: run `test-runner` against the HTTPS URL; check kk/ru/en, every nav path, images, 404, mobile.
9. Update `04_Demo.txt` data: public URL, final commit hash (`git rev-parse HEAD`), known limitations.
