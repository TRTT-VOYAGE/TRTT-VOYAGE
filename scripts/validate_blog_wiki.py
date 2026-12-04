from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
WIKI = ROOT / "wiki"
REQUIRED = [
    "Home.md",
    "News-Categories.md",
    "Editorial-Workflow.md",
    "Theme-and-Menu.md",
    "Publishing-Safety.md",
    "Content-Sources.md",
    "Repository-Map.md",
    "T4-Audit.md",
]

errors = []
for name in REQUIRED:
    path = WIKI / name
    if not path.is_file():
        errors.append(f"Missing Wiki page: wiki/{name}")

link_pattern = re.compile(r"!?\[[^\]]*\]\(([^)]+)\)")
for md in WIKI.glob("*.md"):
    text = md.read_text(encoding="utf-8")
    for target in link_pattern.findall(text):
        target = target.strip().split("#", 1)[0]
        if not target or re.match(r"^(?:https?:|mailto:|#)", target, re.I):
            continue
        resolved = (md.parent / target).resolve()
        if not resolved.exists():
            errors.append(f"{md.relative_to(ROOT)}: broken local link: {target}")

if errors:
    print("\n".join(errors))
    sys.exit(1)

print(f"PASS: {len(REQUIRED)} required Wiki pages exist; local Markdown links resolve.")
