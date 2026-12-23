#!/usr/bin/env python3
"""Zero-dependency internal Markdown & HTML relative-link verifier (inspired by ioc-project lychee.toml)."""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MD_LINK_RE = re.compile(r"\]\(([^)#\s]+)(?:#[^)\s]*)?\)")
HREF_RE = re.compile(r'(?:href|src)="([^"#]+)(?:#[^"]*)?"')


def main() -> int:
    broken: list[str] = []
    targets = [
        ROOT / "README.md",
        ROOT / "skills" / "README.md",
        ROOT / "docs" / "index.html",
        ROOT / "docs" / "workbench" / "index.html",
    ]
    for path in targets:
        txt = path.read_text(encoding="utf-8")
        pat = MD_LINK_RE if path.suffix == ".md" else HREF_RE
        for raw in pat.findall(txt):
            if raw.startswith(("http://", "https://", "mailto:", "data:", "javascript:")):
                continue
            clean = raw.split("?", 1)[0]
            if not clean:
                continue
            resolved = (path.parent / clean).resolve()
            if not resolved.exists():
                broken.append(f"{path.relative_to(ROOT)} -> {raw}")
    if broken:
        print("BROKEN INTERNAL LINKS:\n" + "\n".join(broken), file=sys.stderr)
        return 1
    print(f"INTERNAL_LINKS_OK ({len(targets)} files checked, 0 broken)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
