#!/usr/bin/env python3
"""Class-41 Kata K13: NHS Blue-Ocean Stack — Day-1 Quantum Sensing (E021–E025), 50-Kernel IR Round-Trip,
125/125 Rust RLVR Oracle, Stdio MCP Server, NHS SDE SARIF Gate & Zero-Dep .vsix Extension ($0.00).

Run offline:
    PYTHONPATH=src python3 katas/K13_nhs_sensing_ir_roundtrip_mcp_rlvr_vsix.py
"""
from __future__ import annotations

import io
import json
from pathlib import Path
import tempfile

from clinical_quantum.mcp_server import run_stdio_mcp_server
from clinical_quantum.qrattle.differential import run_qrb125_rust_parity_and_rlvr_benchmark
from clinical_quantum.qrattle.ir_roundtrip import run_50_kernel_ir_roundtrip_suite
from clinical_quantum.qrattle.sensing_benchmark import run_qrb125_benchmark
from clinical_quantum.sde_gate import run_nhs_sde_gate

ROOT = Path(__file__).resolve().parents[1]


def main() -> int:
    # 1. Composable QRB-125 = Frozen QRB-100 + Day-1 NHS QRB-Sense-25 (E021–E025)
    b125 = run_qrb125_benchmark(live_sdk=False)
    assert b125["all_125_passed"] is True
    assert b125["total_tasks"] == 125 and b125["error_classes_count"] == 25

    # 2. 50-Kernel Cross-Compiler Native IR Round-Trip (OpenQASM 3.1 + HUGR 0.18 + QREF 0.11 + CPTP)
    ir50 = run_50_kernel_ir_roundtrip_suite(live_sdk=False)
    assert ir50["all_50_roundtrip_verified"] is True
    assert ir50["openqasm3_passed"] == 50 and ir50["hugr_passed"] == 50 and ir50["qref_passed"] == 50

    # 3. 125/125 Python-vs-Rust Dual-Impl Parity + High-Throughput Rust RLVR Oracle
    p125 = run_qrb125_rust_parity_and_rlvr_benchmark(force_live=False)
    assert p125["all_125_parity_passed"] is True
    assert p125["verdict_matches"] == 125 and p125["exact_trap_code_matches"] == 65

    # 4. Zero-Dep Stdio MCP Server Smoke Check (initialize -> tools/list -> qrattle_rlvr_score)
    opm_src = (ROOT / "qrattle_kernels" / "sensing" / "01_opm_mcg_acute_chest_pain.qrattle").read_text(encoding="utf-8")
    in_buf = io.BytesIO(
        "\n".join(
            json.dumps(m)
            for m in (
                {"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {}},
                {"jsonrpc": "2.0", "id": 2, "method": "tools/list", "params": {}},
                {"jsonrpc": "2.0", "id": 3, "method": "tools/call", "params": {"name": "qrattle_rlvr_score", "arguments": {"source": opm_src}}},
            )
        ).encode("utf-8")
        + b"\n"
    )
    out_buf = io.BytesIO()
    assert run_stdio_mcp_server(in_buf, out_buf) == 0
    replies = [json.loads(line) for line in out_buf.getvalue().decode("utf-8").splitlines() if line.strip()]
    assert len(replies) == 3 and len(replies[1]["result"]["tools"]) == 6
    score_payload = json.loads(replies[2]["result"]["content"][0]["text"])
    assert score_payload["rlvr_reward_milli"] == 1000

    # 5. NHS SDE SARIF Gate Pass on Valid + Sensing Flagships, Block on Traps
    sde_ok = run_nhs_sde_gate([ROOT / "qrattle_kernels" / "valid", ROOT / "qrattle_kernels" / "sensing"])
    assert sde_ok["verdict"] == "PASS" and sde_ok["qrattle_passed"] == 10

    with tempfile.TemporaryDirectory() as td:
        bad_py = Path(td) / "unsafe_sde_script.py"
        bad_py.write_text('import strawberryfields\nbackend = "sirius:mock"\nnhs = "943 476 5919"\n', encoding="utf-8")
        sde_blk = run_nhs_sde_gate([bad_py])
        assert sde_blk["verdict"] == "BLOCK" and sde_blk["finding_count"] >= 3

    print(
        json.dumps(
            {
                "kata": "K13_nhs_sensing_ir_roundtrip_mcp_rlvr_vsix",
                "qrb125_passed": b125["all_125_passed"],
                "ir50_roundtrip_verified": ir50["all_50_roundtrip_verified"],
                "rust_125_parity_passed": p125["all_125_parity_passed"],
                "rust_rlvr_rollouts_per_sec": p125["rlvr_oracle"]["rollouts_per_sec"],
                "mcp_tools_exposed": len(replies[1]["result"]["tools"]),
                "sde_gate_valid_verdict": sde_ok["verdict"],
                "effective_cost_usd": 0.0,
            },
            indent=2,
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
