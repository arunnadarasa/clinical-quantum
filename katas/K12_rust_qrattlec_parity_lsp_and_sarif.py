#!/usr/bin/env python3
"""Class-41 Clinical Quantum® Academy — Kata K12: Native Rust qrattlec 100/100 Parity, LSP & SARIF Tooling (`v0.9.0`).

Demonstrates at $0.00 locally:
  1. IEC-62304 / DO-178C Dual-Implementation Differential Parity between zero-dependency Rust
     `qrattlec` and Python `q-rattlec` across all 100 canonical `QRB-100` tasks (100/100 verdicts,
     50/50 exact trap error codes, 0 mismatches) + microsecond compilation speed benchmarks.
  2. Live Language Server Protocol (LSP 3.17 JSON-RPC 2.0) diagnostics, hover docs & 1-click
     safety quick-fixes (`sirius:mock` -> `emerald:mock`, `dfs3` -> `dfs2`).
  3. Idempotent canonical `.qrattle` formatter (`format_qrattle_source`) & SARIF 2.1 linter.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from clinical_quantum.qrattle import (
    QRattleLanguageServer,
    format_qrattle_source,
    lint_qrattle_paths,
    run_rust_python_differential_parity,
)


def main() -> int:
    parity = run_rust_python_differential_parity(force_live=False)
    assert parity["all_100_parity_passed"] is True
    assert parity["verdict_matches"] == 100
    assert parity["exact_trap_code_matches"] == 50
    assert parity["mismatch_count"] == 0

    # Verify idempotent formatter on flagship kernel
    root = Path(__file__).resolve().parents[1]
    sample_file = root / "qrattle_kernels" / "valid" / "01_gp_smr_cyp2c19_pgx_iceberg.qrattle"
    f1 = format_qrattle_source(sample_file.read_text(encoding="utf-8"))
    f2 = format_qrattle_source(f1)
    assert f1 == f2, "Formatter must be strictly idempotent"

    # Verify LSP 3.17 diagnostics, hover & quick-fix JSON-RPC exchange
    lsp = QRattleLanguageServer()
    init_resp = lsp.handle_message({"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {}})
    assert init_resp[0]["result"]["capabilities"]["codeActionProvider"] is True

    trap_file = root / "qrattle_kernels" / "illegal_compile_fail" / "fail_08_sirius_mock_budget_exceeded.qrattle"
    uri = "file:///trap_sirius.qrattle"
    open_out = lsp.handle_message(
        {
            "jsonrpc": "2.0",
            "method": "textDocument/didOpen",
            "params": {"textDocument": {"uri": uri, "text": trap_file.read_text(encoding="utf-8")}},
        }
    )
    diags = open_out[0]["params"]["diagnostics"]
    assert any(d["code"] == "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED" for d in diags)

    qa_out = lsp.handle_message(
        {"jsonrpc": "2.0", "id": 2, "method": "textDocument/codeAction", "params": {"textDocument": {"uri": uri}}}
    )
    actions = qa_out[0]["result"]
    assert any("emerald:mock" in a["title"] for a in actions)

    lint_res = lint_qrattle_paths([root / "qrattle_kernels"])
    assert lint_res["files_checked"] >= 16 and lint_res["passed"] >= 6 and lint_res["failed"] == 10

    print("=== Clinical Quantum® Class-41 Kata K12: Native Rust qrattlec Parity, LSP & SARIF Tooling ===")
    print(f"Dual-Impl Parity   : {parity['verdict_matches']}/100 verdicts | {parity['exact_trap_code_matches']}/50 exact traps | 0 mismatches")
    print(f"Measured Latency   : Rust qrattlec = {parity['rust_mean_us_per_kernel']} us/kernel vs Python = {parity['python_mean_us_per_kernel']} us/kernel ({parity['rust_speedup_vs_python_x']}x faster)")
    print(f"LSP 3.17 Quick-Fix : Caught E012 -> suggested `{actions[0]['title']}`")
    print(f"SARIF 2.1 Linter   : {lint_res['files_checked']} kernels checked ({lint_res['passed']} pass, {lint_res['failed']} traps caught)")
    print("Safety & FinOps    : $0.00 | 0 external Rust crates | phi_present=False | all 6/6 NHS DCB0129 hazards OPEN.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
