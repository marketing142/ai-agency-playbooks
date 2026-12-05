"""AI Agency Playbooks: remote MCP server.

Serves the same skill content to any MCP client (ChatGPT custom MCP server,
Claude custom connector, Cursor, etc.). Every tool is read-only.

Run locally:   python server.py          -> http://localhost:8000/mcp
Deploy:        any host with HTTPS (Render, Railway, Fly.io, Cloud Run).
"""
import os
from pathlib import Path
from fastmcp import FastMCP

SKILL = Path(os.environ.get(
    "SKILL_DIR",
    Path(__file__).resolve().parent.parent / "plugins/ai-agency-playbooks/skills/ai-agency-playbooks",
))
REF = SKILL / "references"

mcp = FastMCP(
    name="ai-agency-playbooks",
    instructions=(SKILL / "SKILL.md").read_text(encoding="utf-8").split("---", 2)[-1],
)

def _docs():
    return sorted(str(p.relative_to(REF)) for p in REF.rglob("*.md"))

def _read(rel: str) -> str:
    p = (REF / rel).resolve()
    if REF.resolve() not in p.parents or not p.is_file():
        raise ValueError(f"Unknown document: {rel}. Call list_documents first.")
    return p.read_text(encoding="utf-8")

@mcp.tool(annotations={"readOnlyHint": True})
def start_workflow() -> str:
    """Start here. Returns the step-by-step workflow, the reference index and the output rules."""
    return "\n\n---\n\n".join([
        (SKILL / "SKILL.md").read_text(encoding="utf-8"),
        _read("index.md"),
        _read("output-rules.md"),
    ])

@mcp.tool(annotations={"readOnlyHint": True})
def get_intake_questions() -> str:
    """Returns the intake interview (asked in batches) and the Brand Brief template."""
    return _read("intake-questions.md")

@mcp.tool(annotations={"readOnlyHint": True})
def list_documents(track: str = "", niche: str = "") -> list[str]:
    """Lists playbook files. Filter with track ('agency' or 'client') and niche ('general', 'dental', 'realestate')."""
    return [d for d in _docs() if (not track or d.startswith(track)) and (not niche or f"/{niche}/" in d)]

@mcp.tool(annotations={"readOnlyHint": True})
def get_document(path: str) -> str:
    """Returns one playbook in full. Use a path from list_documents, e.g. 'client/dental/04-meta-ads-playbook.md'."""
    return _read(path)

@mcp.tool(annotations={"readOnlyHint": True})
def search(query: str) -> list[dict]:
    """Keyword search across every playbook. Returns matching documents with a snippet."""
    q, out = query.lower(), []
    for d in _docs():
        text = _read(d)
        i = text.lower().find(q)
        if i >= 0:
            out.append({"id": d, "title": d, "snippet": text[max(0, i - 150): i + 250]})
    return out[:20]

@mcp.tool(annotations={"readOnlyHint": True})
def fetch(id: str) -> dict:
    """Returns a full document by id (same as get_document). Kept for ChatGPT search and deep research."""
    return {"id": id, "title": id, "text": _read(id)}

@mcp.prompt()
def build_marketing_system(track: str = "agency", niche: str = "dental") -> str:
    """Kick off the full guided build."""
    return (f"Build the full marketing system for a {track} in the {niche} niche. "
            "Call start_workflow, then get_intake_questions. Ask the intake questions in batches. "
            "Then produce, in order: messaging canvas, AI marketing funnel, brand guidelines, "
            "Meta ads, Google and YouTube, organic and email, GHL build.")

if __name__ == "__main__":
    mcp.run(transport="http", host="0.0.0.0", port=int(os.environ.get("PORT", 8000)), path="/mcp")
