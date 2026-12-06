"""UserPromptSubmit hook: append each user prompt to docs/ai-evidence/prompts.jsonl (TSIS T7 evidence)."""
import json, os, sys, datetime

data = json.loads(sys.stdin.buffer.read().decode("utf-8") or "{}")
root = os.environ.get("CLAUDE_PROJECT_DIR") or os.getcwd()
out = os.path.join(root, "docs", "ai-evidence", "prompts.jsonl")
os.makedirs(os.path.dirname(out), exist_ok=True)
entry = {
    "timestamp": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
    "session_id": data.get("session_id"),
    "tool": "Claude Code (desktop app)",
    "prompt": data.get("prompt", ""),
}
with open(out, "a", encoding="utf-8") as f:
    f.write(json.dumps(entry, ensure_ascii=False) + "\n")
