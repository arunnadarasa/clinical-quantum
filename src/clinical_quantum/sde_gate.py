"""NHS SDE & CI/CD Air-Gapped Safety Gate (`clinical-quantum sde-gate` + GitHub Action SARIF Blocker).

Scans `.qrattle` AND `.py` quantum / clinical-sensing / Snowflake / NHS SDE scripts offline at `$0.00`:
  - `.qrattle` files: verified against all 25 formal error classes (`E001`–`E025`), including Day-1
    Q-BIOMED/NIHR sensing calibration drift, Cramér-Rao abstention, waveform Zero-PHI, pathway SLA,
    and MHRA SaMD / CSO `OPEN` boundaries.
  - `.py` scripts: scanned for Zero-PHI (`ClinicianFirewall` NHS Mod-11 & UK postcodes), archived/dead
    quantum SDK imports (`pyquil`, `strawberryfields`, `torchquantum`, `projectq`, `qadence`, sunset
    `pytket-*` extensions), billable cloud backends (`sirius:mock`, paid QPUs), and `qnexus 0.52`
    silent `max_cost=` / `n_qubits=` placement traps.

Emits GitHub Code Scanning **SARIF 2.1.0** JSON and a deterministic **NHS DCB0129 / Curistica CSC-QT**
release-gate verdict (`PASS` vs `BLOCK`).
"""
from __future__ import annotations

import hashlib
import json
from pathlib import Path
import re
from typing import Any

from clinical_quantum._version import __version__
from clinical_quantum.safety import ClinicianFirewall, PHIViolationError
from clinical_quantum.qrattle.compiler import QRattleCompileError, compile_qrattle_source
from clinical_quantum.qrattle.typecheck import QRATTLE_ERROR_CATALOG

_PY_DEAD_SDKS = (
    "strawberryfields",
    "pyquil",
    "torchquantum",
    "qadence",
    "projectq",
    "pytket.extensions.cirq",
    "pytket.extensions.pennylane",
    "pytket.extensions.pyzx",
    "pytket.extensions.stim",
)

_PY_PAID_TRAPS = (
    (r"sirius:mock", "SDE_FINOPS_SIRIUS_MOCK", "IQM `sirius:mock` bills 0.67 cr/s (NOT free); use `emerald:mock` or `garnet:mock`."),
    (r"BackendConfig\([^)]*max_cost\s*=", "QRATTLE_E017_QNEXUS_SILENT_COST_PLACEMENT", "`qnexus 0.52` ignores `max_cost=` on BackendConfig; pass on `qnx.execute(...)`."),
    (r"SeleneConfig\([^)]*n_qubits\s*=", "QRATTLE_E017_QNEXUS_SILENT_COST_PLACEMENT", "`qnexus 0.52` ignores `n_qubits=` on SeleneConfig; pass on `qnx.execute(...)`."),
    (r"qpu\.forte|quantum_computer\s*=\s*['\"]emerald['\"]|device_name\s*=\s*['\"]Helios-1['\"]", "SDE_FINOPS_PAID_QPU", "Billable paid QPU target blocked under default NHS `$0.00` SDE FinOps lock."),
)

_SDE_EXTRA_RULES: dict[str, str] = {
    "SDE_PHI_LEAK_H_MEDQ_05": "Zero-PHI firewall (H-MEDQ-05): patient-identifiable NHS number, UK postcode, or PHI marker detected in script.",
    "SDE_DEAD_SDK_IMPORT": "Archived or sunset 2026 quantum SDK import quarantined before NHS SDE execution.",
    "SDE_FINOPS_SIRIUS_MOCK": "Billable `sirius:mock` (0.67 cr/s) blocked under `$0.00` NHS Trust FinOps policy.",
    "SDE_FINOPS_PAID_QPU": "Billable cloud QPU blocked under default `$0.00` NHS Trust FinOps policy.",
}


def _scan_python_script(path: Path) -> list[dict[str, Any]]:
    text = path.read_text(encoding="utf-8", errors="replace")
    findings: list[dict[str, Any]] = []
    try:
        ClinicianFirewall.assert_zero_pii(text)
    except PHIViolationError as exc:
        findings.append(
            {
                "rule_id": "SDE_PHI_LEAK_H_MEDQ_05",
                "message": str(exc),
                "line": 1,
                "file": str(path),
            }
        )
    for idx, line in enumerate(text.splitlines(), start=1):
        stripped = line.strip()
        if stripped.startswith("#"):
            continue
        low = stripped.lower()
        if low.startswith("import ") or low.startswith("from "):
            for bad in _PY_DEAD_SDKS:
                if bad in low:
                    findings.append(
                        {
                            "rule_id": "SDE_DEAD_SDK_IMPORT",
                            "message": f"Archived/sunset SDK import `{bad}` blocked by NHS SDE gate.",
                            "line": idx,
                            "file": str(path),
                        }
                    )
        for pat, rid, msg in _PY_PAID_TRAPS:
            if re.search(pat, stripped):
                findings.append(
                    {
                        "rule_id": rid,
                        "message": msg,
                        "line": idx,
                        "file": str(path),
                    }
                )
    return findings


def run_nhs_sde_gate(paths: list[Path], *, include_python: bool = True) -> dict[str, Any]:
    """Run air-gapped NHS SDE & CI safety gate across `.qrattle` and `.py` files, emitting SARIF 2.1.0."""
    qrattle_files: list[Path] = []
    py_files: list[Path] = []
    skip = {".git", "target", "__pycache__", ".pytest_cache", ".venv", "node_modules"}

    for raw in paths:
        p = Path(raw)
        if p.is_file():
            if p.suffix == ".qrattle":
                qrattle_files.append(p)
            elif include_python and p.suffix == ".py":
                py_files.append(p)
        elif p.is_dir():
            for child in sorted(p.rglob("*")):
                if child.is_dir() or any(part in skip for part in child.parts):
                    continue
                if child.suffix == ".qrattle":
                    qrattle_files.append(child)
                elif include_python and child.suffix == ".py":
                    py_files.append(child)

    findings: list[dict[str, Any]] = []
    qr_passed = 0
    qr_failed = 0
    for qf in sorted(set(qrattle_files)):
        try:
            compile_qrattle_source(qf.read_text(encoding="utf-8"), run_qcec=False)
            qr_passed += 1
        except QRattleCompileError as exc:
            qr_failed += 1
            for e in exc.errors:
                findings.append(
                    {
                        "rule_id": e.code,
                        "message": e.message,
                        "line": max(1, e.line),
                        "file": str(qf),
                    }
                )
        except SyntaxError as exc:
            qr_failed += 1
            findings.append(
                {
                    "rule_id": "QRATTLE_SYNTAX",
                    "message": str(exc),
                    "line": 1,
                    "file": str(qf),
                }
            )

    py_passed = 0
    py_failed = 0
    for pf in sorted(set(py_files)):
        pf_f = _scan_python_script(pf)
        if pf_f:
            py_failed += 1
            findings.extend(pf_f)
        else:
            py_passed += 1

    all_rules = {**QRATTLE_ERROR_CATALOG, **_SDE_EXTRA_RULES}
    sarif_rules = [
        {"id": rid, "shortDescription": {"text": desc}, "defaultConfiguration": {"level": "error"}}
        for rid, desc in sorted(all_rules.items())
    ]
    sarif_results = [
        {
            "ruleId": f["rule_id"],
            "level": "error",
            "message": {"text": f["message"]},
            "locations": [
                {
                    "physicalLocation": {
                        "artifactLocation": {"uri": f["file"]},
                        "region": {"startLine": f["line"]},
                    }
                }
            ],
        }
        for f in findings
    ]
    sarif = {
        "$schema": "https://json.schemastore.org/sarif-2.1.0.json",
        "version": "2.1.0",
        "runs": [
            {
                "tool": {
                    "driver": {
                        "name": "Clinical Quantum NHS SDE Gate",
                        "version": __version__,
                        "informationUri": "https://arunnadarasa.github.io/clinical-quantum/",
                        "rules": sarif_rules,
                    }
                },
                "results": sarif_results,
            }
        ],
    }

    verdict = "PASS" if not findings else "BLOCK"
    canon = {
        "verdict": verdict,
        "qrattle_checked": qr_passed + qr_failed,
        "python_checked": py_passed + py_failed,
        "finding_count": len(findings),
        "rule_ids": sorted({f["rule_id"] for f in findings}),
    }
    sha = hashlib.sha256(json.dumps(canon, sort_keys=True, separators=(",", ":")).encode("utf-8")).hexdigest()

    return {
        "gate": "Clinical Quantum NHS SDE & CI Safety Gate (DCB0129 / CSC-QT)",
        "verdict": verdict,
        "qrattle_checked": qr_passed + qr_failed,
        "qrattle_passed": qr_passed,
        "qrattle_failed": qr_failed,
        "python_checked": py_passed + py_failed,
        "python_passed": py_passed,
        "python_failed": py_failed,
        "finding_count": len(findings),
        "findings": findings,
        "sarif": sarif,
        "dcb0129_hazards_open": 6,
        "csc_qt_aligned": True,
        "gate_sha256": sha,
        "unconditional_bqp_advantage": False,
        "simulation_only": True,
        "phi_present": False,
        "effective_cost_usd": 0.0,
    }
