"""Zero-Dependency Q-Rattle 2.2 Canonical Formatter (`fmt`) & SARIF 2.1 Linter (`lint`).

Provides:
  - `format_qrattle_source(src)`: Deterministic, idempotent formatter canonicalizing attribute order,
    `requires`/`ensures`/`pipeline` blocks, and 4-space body indentation (`fmt(fmt(x)) == fmt(x)`).
  - `lint_qrattle_paths(paths)`: Runs `q-rattlec` (`E001`–`E020`) across files/directories and emits
    either structured JSON or standard GitHub Code Scanning **SARIF 2.1.0** reports (`$0.00`).
"""
from __future__ import annotations

from pathlib import Path
from typing import Any

from clinical_quantum.qrattle.compiler import QRattleCompileError, compile_qrattle_source
from clinical_quantum.qrattle.parser import parse_qrattle_source
from clinical_quantum.qrattle.typecheck import QRATTLE_ERROR_CATALOG

_CANONICAL_ATTR_ORDER: tuple[str, ...] = (
    "sure_box",
    "exp_only",
    "zero_phi",
    "dcb0129_open",
    "vec_postproc",
    "guppy_api",
    "pillar",
    "care_setting",
    "snomed",
    "pdb",
    "topology",
    "code",
    "backend",
    "budget",
    "freeze_lock",
    "assert_gate_g4",
    "rus_max_iter",
    "noise_p2q_ppm",
    "qnexus_cfg",
    "sdk_import",
)


def _format_literal(v: Any) -> str:
    if isinstance(v, bool):
        return "true" if v else "false"
    if isinstance(v, int):
        return str(v)
    return f'"{v}"'


def format_qrattle_source(source: str) -> str:
    """Deterministically format a `.qrattle` kernel into canonical Clinical Quantum® style (idempotent)."""
    ast = parse_qrattle_source(source)
    out: list[str] = []

    # Preserve leading header comments (before first attribute or pub fn)
    for raw in source.splitlines():
        s = raw.strip()
        if s.startswith("//"):
            out.append(s)
        elif not s:
            continue
        else:
            break

    # Emit attributes in canonical order
    emitted_attrs: set[str] = set()
    for key in _CANONICAL_ATTR_ORDER:
        if key not in ast.attributes:
            continue
        emitted_attrs.add(key)
        val = ast.attributes[key]
        if key == "budget":
            b = ast.budget
            out.append(
                f"#[budget(max_hqc={b.get('max_hqc', 0)}, max_iqm_cr={b.get('max_iqm_cr', 0)}, max_usd={b.get('max_usd', 0)})]"
            )
        elif key == "snomed":
            out.append(f'#[snomed("{", ".join(ast.snomed_codes)}")]')
        elif val == "true":
            out.append(f"#[{key}]")
        else:
            out.append(f'#[{key}("{val}")]')

    for key in sorted(ast.attributes.keys()):
        if key in emitted_attrs:
            continue
        val = ast.attributes[key]
        out.append(f"#[{key}]" if val == "true" else f'#[{key}("{val}")]')

    out.append(f"pub fn {ast.name}<const N: usize = {ast.const_n}>() -> ClinicalMeasurement<N>")

    if ast.requires:
        out.append("requires {")
        for cl in ast.requires:
            out.append(f"    {cl.lhs} {cl.op} {_format_literal(cl.rhs)};")
        out.append("}")

    if ast.ensures:
        out.append("ensures {")
        for cl in ast.ensures:
            out.append(f"    {cl.lhs} {cl.op} {_format_literal(cl.rhs)};")
        out.append("}")

    if ast.pipeline_chain:
        out.append("pipeline {")
        out.append("    " + " |> ".join(ast.pipeline_chain) + ";")
        out.append("}")

    out.append("{")
    for st in ast.statements:
        raw_clean = st.raw.strip().rstrip(";")
        out.append(f"    {raw_clean};")
    out.append("}")
    return "\n".join(out) + "\n"


def lint_qrattle_paths(paths: list[Path]) -> dict[str, Any]:
    """Lint `.qrattle` files or directories and return both summary JSON and SARIF 2.1.0 payload."""
    targets: list[Path] = []
    for p in paths:
        if p.is_dir():
            targets.extend(sorted(p.rglob("*.qrattle")))
        elif p.is_file():
            targets.append(p)

    file_reports: list[dict[str, Any]] = []
    sarif_results: list[dict[str, Any]] = []
    passed_count = 0
    failed_count = 0

    for fp in targets:
        src = fp.read_text(encoding="utf-8")
        try:
            compile_qrattle_source(src, run_qcec=False)
            passed_count += 1
            file_reports.append({"file": str(fp), "status": "PASS", "errors": []})
        except QRattleCompileError as exc:
            failed_count += 1
            errs = [e.to_dict() for e in exc.errors]
            file_reports.append({"file": str(fp), "status": "FAIL", "errors": errs})
            for e in exc.errors:
                sarif_results.append(
                    {
                        "ruleId": e.code,
                        "level": "error",
                        "message": {"text": e.message},
                        "locations": [
                            {
                                "physicalLocation": {
                                    "artifactLocation": {"uri": str(fp)},
                                    "region": {"startLine": max(1, e.line)},
                                }
                            }
                        ],
                    }
                )
        except SyntaxError as exc:
            failed_count += 1
            file_reports.append(
                {
                    "file": str(fp),
                    "status": "FAIL",
                    "errors": [{"code": "QRATTLE_SYNTAX", "message": str(exc), "line": 1}],
                }
            )
            sarif_results.append(
                {
                    "ruleId": "QRATTLE_SYNTAX",
                    "level": "error",
                    "message": {"text": str(exc)},
                    "locations": [
                        {
                            "physicalLocation": {
                                "artifactLocation": {"uri": str(fp)},
                                "region": {"startLine": 1},
                            }
                        }
                    ],
                }
            )

    rules = [
        {"id": code, "shortDescription": {"text": desc}, "defaultConfiguration": {"level": "error"}}
        for code, desc in sorted(QRATTLE_ERROR_CATALOG.items())
    ]
    sarif = {
        "$schema": "https://json.schemastore.org/sarif-2.1.0.json",
        "version": "2.1.0",
        "runs": [
            {
                "tool": {
                    "driver": {
                        "name": "q-rattlec lint (Clinical Quantum®)",
                        "version": "2.2.0",
                        "informationUri": "https://arunnadarasa.github.io/clinical-quantum/#qrattle",
                        "rules": rules,
                    }
                },
                "results": sarif_results,
            }
        ],
    }

    return {
        "linter": "q-rattlec v2.2 SARIF Linter",
        "files_checked": len(targets),
        "passed": passed_count,
        "failed": failed_count,
        "total_diagnostics": len(sarif_results),
        "reports": file_reports,
        "sarif": sarif,
    }
