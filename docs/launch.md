# Launch record (TSIS T8)

- **Public URL:** https://adilkhan-baitursyn.infinityfree.io/
- **Repository:** https://github.com/Baitursyndilkhan/Personal-website
- **Release tag:** `v1.0` (see `git rev-parse v1.0` for the commit identifier)
- **Launch date:** 2026-12-06
- **Hosting:** InfinityFree free plan, account `if0_43627618`, free subdomain on `infinityfree.io`
- **Upload method:** InfinityFree File Manager → "Zip & Extract" of `site-v1.0.zip` (contents of `dist/`) into `htdocs/`

## Deployed-site checks (2026-12-06, built-in browser of Claude Code desktop)
| Check | Result |
|---|---|
| All 18 pages (6 pages × kk/ru/en) return 200 | PASS |
| Each page has the correct `<html lang>` and translated `<title>` | PASS |
| `http://` redirects to `https://` (`.htaccess`) | PASS — `http://…/kk/beyond/` → `https://…/kk/beyond/` |
| Unknown path returns 404 with the trilingual 404 page | PASS — status 404 |
| Assets: avatar (image/webp), favicon (svg), CSS | PASS — 200, correct content types |
| Fonts PT Serif / PT Sans load; Kazakh letters render | PASS |
| Document charset | PASS — UTF-8 |
| Mobile 375 px: no horizontal scroll, menu works | PASS — scrollWidth 375 |
| Root `/` redirects to browser language | PASS — English browser → `/en/` |

## Hosting limitations found
1. **Anti-bot check:** InfinityFree serves a JavaScript cookie check (`__test`) before any file. Non-browser
   clients (curl, link checkers, some crawlers) receive that page with status 200 instead of the real file, so
   automated link checks must run in a real browser.
2. **Cookie bound to the browser identity:** when the user agent changed mid-session (mobile emulation) while the
   HTML came from cache, the avatar request got the check page and the image did not show. A fresh load
   (first visit on a real phone) passes the check and the image loads (verified, naturalWidth 640). Not a site defect.
3. **DNS propagation:** right after creation, the local resolver still returned an old address for the subdomain
   while Google DNS (8.8.8.8) returned InfinityFree's server (185.27.134.97). InfinityFree warns this can take up to 72 h.
4. Free plan: no server-side language negotiation needed (static site), daily hit limits apply.
