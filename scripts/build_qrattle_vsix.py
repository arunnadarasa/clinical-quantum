#!/usr/bin/env python3
"""Pure-Python zero-dependency Open Packaging Conventions (.vsix) packager for `editors/vscode-qrattle/`.

Builds a standards-compliant VS Code / Google Antigravity `.vsix` archive (`[Content_Types].xml`,
`extension.vsixmanifest`, `extension/*`) using ONLY Python's standard `zipfile` library — zero
`npm`, zero `vsce`, zero `node_modules` (100% air-gap safe for NHS Trusts & SDEs).
"""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import zipfile

ROOT = Path(__file__).resolve().parents[1]
EXT_DIR = ROOT / "editors" / "vscode-qrattle"

CONTENT_TYPES_XML = """<?xml version="1.0" encoding="utf-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension=".json" ContentType="application/json"/>
  <Default Extension=".js" ContentType="application/javascript"/>
  <Default Extension=".md" ContentType="text/markdown"/>
  <Default Extension=".vsixmanifest" ContentType="text/xml"/>
</Types>
"""


def _build_vsixmanifest(pkg: dict) -> str:
    return f"""<?xml version="1.0" encoding="utf-8"?>
<PackageManifest Version="2.0.0" xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011" xmlns:d="http://schemas.microsoft.com/developer/vsx-schema-design/2011">
  <Metadata>
    <Identity Language="en-US" Id="{pkg['name']}" Version="{pkg['version']}" Publisher="{pkg['publisher']}"/>
    <DisplayName>{pkg['displayName']}</DisplayName>
    <Description xml:space="preserve">{pkg['description']}</Description>
    <Tags>q-rattle,clinical-quantum,nhs-dcb0129,quantum-sensing,lsp</Tags>
    <Categories>Programming Languages,Linters,Formatters</Categories>
    <GalleryFlags>Public</GalleryFlags>
    <Properties>
      <Property Id="Microsoft.VisualStudio.Code.Engine" Value="{pkg['engines']['vscode']}"/>
      <Property Id="Microsoft.VisualStudio.Code.ExtensionDependencies" Value=""/>
      <Property Id="Microsoft.VisualStudio.Code.ExtensionKind" Value="workspace,ui"/>
    </Properties>
  </Metadata>
  <Installation>
    <InstallationTarget Id="Microsoft.VisualStudio.Code"/>
  </Installation>
  <Dependencies/>
  <Assets>
    <Asset Type="Microsoft.VisualStudio.Code.Manifest" Path="extension/package.json" Addressable="true"/>
    <Asset Type="Microsoft.VisualStudio.Services.Content.Details" Path="extension/README.md" Addressable="true"/>
  </Assets>
</PackageManifest>
"""


def build_vsix(out_path: Path) -> dict[str, object]:
    pkg = json.loads((EXT_DIR / "package.json").read_text(encoding="utf-8"))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    fixed_dt = (2026, 12, 23, 0, 0, 0)
    members: list[str] = []

    with zipfile.ZipFile(out_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for arcname, text in (
            ("[Content_Types].xml", CONTENT_TYPES_XML),
            ("extension.vsixmanifest", _build_vsixmanifest(pkg)),
        ):
            zi = zipfile.ZipInfo(arcname, date_time=fixed_dt)
            zf.writestr(zi, text.encode("utf-8"))
            members.append(arcname)

        for fp in sorted(EXT_DIR.rglob("*")):
            if fp.is_dir() or fp.name.startswith("."):
                continue
            rel = fp.relative_to(EXT_DIR).as_posix()
            arcname = f"extension/{rel}"
            zi = zipfile.ZipInfo(arcname, date_time=fixed_dt)
            zf.writestr(zi, fp.read_bytes())
            members.append(arcname)

    sha256 = hashlib.sha256(out_path.read_bytes()).hexdigest()
    return {
        "vsix_path": str(out_path),
        "version": pkg["version"],
        "member_count": len(members),
        "members": members,
        "bytes": out_path.stat().st_size,
        "sha256": sha256,
        "node_modules_required": False,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Build zero-dependency Q-Rattle VS Code / Antigravity .vsix")
    ap.add_argument(
        "--out",
        default=str(ROOT / "dist" / "clinical-quantum-qrattle-1.0.0.vsix"),
        help="Destination .vsix path (dist/ is gitignored)",
    )
    args = ap.parse_args()
    info = build_vsix(Path(args.out))
    print(json.dumps(info, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
