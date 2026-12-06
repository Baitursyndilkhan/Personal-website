import sys, re, markdown, html
src, out = sys.argv[1], sys.argv[2]
text = open(src, encoding='utf-8').read()
mermaids = []
def keep(m):
    mermaids.append(m.group(1)); return f"\n\nMERMAID{len(mermaids)-1}\n\n"
text = re.sub(r"```mermaid\n(.*?)```", keep, text, flags=re.S)
body = markdown.markdown(text, extensions=['tables', 'fenced_code', 'sane_lists'])
for i, m in enumerate(mermaids):
    body = body.replace(f"<p>MERMAID{i}</p>", f'<pre class="mermaid">{html.escape(m)}</pre>')
page = f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{html.escape(src)}</title>
<style>body{{font:11pt/1.45 'Segoe UI',Arial,sans-serif;max-width:48rem;margin:2rem auto;color:#1b1f24}}
table{{border-collapse:collapse;width:100%;font-size:9pt;margin:1em 0}}td,th{{border:1px solid #999;padding:3px 5px;vertical-align:top}}
th{{background:#eee}}pre{{background:#f5f5f5;padding:.5em;white-space:pre-wrap;font-size:8.5pt}}code{{font-size:9pt}}
h1{{page-break-before:always;border-bottom:2px solid #006b7d}}h1:first-of-type{{page-break-before:avoid}}blockquote{{border-left:3px solid #ccc;margin:0;padding-left:1em;color:#333}}
pre.mermaid{{background:none}}</style>
<script type="module">import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';mermaid.initialize({{startOnLoad:true}});</script>
</head><body>{body}</body></html>"""
open(out, 'w', encoding='utf-8').write(page)
