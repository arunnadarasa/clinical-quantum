#!/usr/bin/env python3
"""Class-41 Learning Kata K4 (Quantum Scientists): Zero-Confounding SKQD & Gate G4 Classical Spoilers.

Run offline at $0.00:
    python katas/K4_zero_confounding_skqd_and_gate_g4.py
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from clinical_quantum.recipes import run_recipe_via_middleware
from clinical_quantum.skqd import run_skqd_dual_regime_suite


def main() -> int:
    print("=== Clinical Quantum® Class-41 Kata K4: Zero-Confounding SKQD & Gate G4 MILP Spoiler ===")

    # 1. Zero-Confounding Identical-Recovery Invariant across localized & delocalized regimes
    skqd = run_skqd_dual_regime_suite(include_pyscf=False)
    loc = skqd["localized_sparse_regime"]
    deloc = skqd["delocalized_negative_control"]
    assert loc["skqd_beats_uniform_control"] is True, loc
    assert loc["zero_confounding_identical_subspace_eval"] is True, loc
    assert deloc["zero_confounding_identical_subspace_eval"] is True, deloc
    print(
        f"[PASS 1/2] Zero-Confounding SKQD PASS: localized error={loc['skqd_abs_error']:.5f} "
        f"vs Uniform={loc['uniform_control_abs_error']:.5f}; delocalized control={deloc['verdict']}."
    )

    # 2. Honest Gate G4 benchmark: 10-node 3D NDM-1 steric binding pocket (Analog Rydberg vs SciPy HiGHS MILP)
    r7 = run_recipe_via_middleware("R7", seed=42)
    assert r7["status"] == "DISPATCHED_AND_VERIFIED", r7
    m = r7["payload"]["metrics"]
    assert m["exact_match_within_1e6"] is True
    assert "CLASSICAL_MILP_WINS" in r7["payload"]["gate_g4_verdict"]
    print(
        f"[PASS 2/2] Recipe R7 Gate G4 PASS: Rydberg MWIS={m['rydberg_exact_mwis_obj']:.3f} == "
        f"Classical HiGHS MILP={m['classical_milp_mwis_obj']:.3f} ({m['classical_milp_ms']:.1f} ms) -> "
        "Classical MILP honestly wins at N=10."
    )
    print("KATA_K4_PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
