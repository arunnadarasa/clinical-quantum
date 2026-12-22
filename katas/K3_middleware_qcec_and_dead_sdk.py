#!/usr/bin/env python3
"""Class-41 Learning Kata K3 (Quantum Scientists): OpenMedQ-MW, Rust Parity, HAZ-IQM-BATCH-001 & QCEC.

Run offline at $0.00:
    python katas/K3_middleware_qcec_and_dead_sdk.py
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from clinical_quantum.middleware import run_middleware_adversarial_self_test
from clinical_quantum.sdk_hygiene_and_qcec import run_local_qcec_verification_suite


def main() -> int:
    print("=== Clinical Quantum® Class-41 Kata K3: OpenMedQ-MW, Rust Parity & Formal QCEC ===")

    # 1. Run 8-case OpenMedQ-MW adversarial safety self-test (Zero-PHI, FinOps, Topology, Freeze-Lock, Dead-SDK, QCEC, Batch Split)
    mw_res = run_middleware_adversarial_self_test()
    assert mw_res["all_8_adversarial_cases_passed"] is True, mw_res
    assert mw_res["lean4_theorem_count"] == 13
    assert mw_res["lean4_proof_present"] is True
    print(
        f"[PASS 1/2] OpenMedQ-MW 8/8 adversarial safety cases PASSED "
        f"(Rust modes={mw_res['rust_kernel_modes']}, Lean 4={mw_res['lean4_theorem_count']} theorems, sha256={mw_res['self_test_sha256'][:16]})"
    )

    # 2. Run formal unitary equivalence verification (MQT QCEC / PyZX / exact unitary fallback)
    qcec = run_local_qcec_verification_suite()
    assert qcec["all_4_equivalence_checks_passed"] is True, qcec
    bug_case = [c for c in qcec["cases"] if "ADVERSARIAL" in c["label"]][0]
    assert bug_case["equivalent"] is False
    print(
        f"[PASS 2/2] Formal Circuit Equivalence 4/4 PASSED (engine={bug_case['verifier_engine']}); "
        f"silent phase-flip bug caught with fidelity={bug_case['process_fidelity']:.6f}"
    )
    print("KATA_K3_PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
