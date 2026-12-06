#!/usr/bin/env bash
# Rebuild submission/01_Report.* and 03_AI_Evidence.* from docs/, then copy to Downloads.
set -e
cd "$(dirname "$0")/.."
python - <<'PY'
import re
def rd(p): return open(p,encoding='utf-8').read().strip()
def demote(s): return re.sub(r'^(#+) ', lambda m: '#'+m.group(1)+' ', s, flags=re.M)
head=open('submission/01_Report.md',encoding='utf-8').read().split('\n\n---\n\n')[0]
parts=[head,
 "# 1. Requirements, backlog and privacy\n\n"+demote(rd('docs/requirements.md')),
 "# 2. Design\n\n"+demote(rd('docs/design/2026-12-06-steppe-editorial-design.md')),
 "## Sitemap and wireframes\n\n"+demote(demote(rd('docs/diagrams/sitemap-wireframes.md'))),
 "## Diagram: language switch (sequence)\n\n```mermaid\n"+rd('docs/diagrams/sequence-language-switch.mmd')+"\n```",
 "## Diagram: components\n\n```mermaid\n"+rd('docs/diagrams/components.mmd')+"\n```",
 "# 3. Testing\n\n"+demote(rd('docs/tests.md')),
 "# 4. Agentic review\n\n"+demote(rd('docs/ai-evidence/agentic-review.md')),
 "# 5. Launch\n\n"+demote(rd('docs/launch.md')),
 "# 6. Reflection\n\n"+demote(rd('docs/reflection.md'))]
open('submission/01_Report.md','w',encoding='utf-8',newline='\n').write('\n\n---\n\n'.join(parts)+'\n')
PY
python scripts/md2html.py submission/01_Report.md submission/01_Report.html
python scripts/md2html.py docs/ai-evidence/03_AI_Evidence.md submission/03_AI_Evidence.html
M=$(cygpath -m "$PWD/submission"); UD=$(cygpath -m "$TEMP/chromeprof-tsis")
for n in 01_Report 03_AI_Evidence; do
  "/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --user-data-dir="$UD" --disable-gpu --no-pdf-header-footer --virtual-time-budget=20000 --print-to-pdf="$M/$n.pdf" "file:///$M/$n.html" 2>&1 | grep -i written
done
D=/c/Users/bAd1sh0k/Downloads/TSIS01_submission; mkdir -p "$D"
cp submission/01_Report.pdf submission/03_AI_Evidence.pdf submission/04_Demo.txt "$D/"
