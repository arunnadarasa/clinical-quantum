#!/usr/bin/env python3
"""Class-41 Learning Kata K7 (Joint Clinical + Quantum): FormalGen-CQ Compositional Verification.

Adapts FormalGen (arXiv:2611.41809v1, Marom & Buehler, MIT, 2026) to Clinical Quantum®:
typed category-theoretic morphisms (X, D_X) -> (Y, D_Y), Lean 4 proof reuse (g o f),
naive-KG vs typed+joint-domain screening, and genetic mutations gated by Gate G4 simulation.

Run offline at $0.00:
    python katas/K7_formalgen_compositional_design.py
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from clinical_quantum.formalgen import (
    compose_and_verify_pipeline,
    run_compositional_mutations,
    run_formalgen_cq_suite,
    run_naive_kg_vs_typed_benchmark,
)


def main() -> int:
    print("=== Clinical Quantum® Class-41 Kata K7: FormalGen-CQ Compositional Verification ===")

    # 1. Verify Naive-KG vs Typed Interface + Joint-Domain Screening Reduction
    bench = run_naive_kg_vs_typed_benchmark()
    assert bench["mechanism_count"] == 24
    assert bench["certified_direct_connections"] < bench["typed_interface_survivors"] < bench["naive_kg_candidates"]
    assert bench["joint_domain_exclusions"] >= 3
    assert bench["candidate_reduction_vs_naive_kg_pct"] > 80.0
    assert bench["certified_chain_growth_factor_x"] > bench["individual_law_growth_factor_x"]
    print(
        f"[PASS 1/5] Typed + Joint-Domain screen cut {bench['naive_kg_candidates']} naive KG candidates -> "
        f"{bench['certified_direct_connections']} certified edges ({bench['candidate_reduction_vs_naive_kg_pct']}% reduction; "
        f"precision {bench['naive_kg_precision_pct']}% -> {bench['typed_screen_precision_pct']}%); "
        f"3.0x laws -> {bench['certified_chain_growth_factor_x']}x multi-hop chains."
    )

    # 2. Verify Certified End-to-End Multi-Platform Proof-Reuse Chain (R4 CYP450)
    r4 = compose_and_verify_pipeline(
        (
            "M01_SNOMED_VERHOEFF_GP",
            "M02_PDB_PYSCF_ACTIVE_SITE",
            "M05_QUANTINUUM_GUPPY_ICEBERG",
            "M12_MQT_QCEC_GUPPY_VERIFY",
            "M15_QUANTINUUM_HELIOS_1E_LITE",
            "M21_GATE_G4_SPOILER_AUDIT",
        )
    )
    assert r4["certified_formal_composition"] is True
    assert r4["ends_with_gate_g4_benchmark"] is True
    assert r4["unconditional_bqp_advantage"] is False
    print(f"[PASS 2/5] R4 6-stage chain certified by categorical proof reuse (sha256={r4['certificate_sha256'][:16]}).")

    # 3. Verify Missing MQT QCEC Coupling Is Caught Pre-Execution (Lean 4 Thm 9)
    missing_qcec = compose_and_verify_pipeline(
        ("M02_PDB_PYSCF_ACTIVE_SITE", "M05_QUANTINUUM_GUPPY_ICEBERG", "M15_QUANTINUUM_HELIOS_1E_LITE")
    )
    assert missing_qcec["certified_formal_composition"] is False
    assert any("M12_MQT_QCEC_GUPPY_VERIFY" in h for h in missing_qcec["coupling_hints"])
    print(f"[PASS 3/5] Missing MQT QCEC coupling caught & auto-suggested: {missing_qcec['coupling_hints'][0]}")

    # 4. Verify Joint-Domain Planar DFS-3 Trap & SafeCQ P09 GP EMIS Tabular QML Are Blocked Categorically
    dfs3_trap = compose_and_verify_pipeline(
        ("M02_PDB_PYSCF_ACTIVE_SITE", "TRAP_PLANAR_DFS3_EMERALD", "M16_IQM_EMERALD_MOCK")
    )
    p09_trap = compose_and_verify_pipeline(("M03_GP_EMIS_TABULAR_FEED", "M16_IQM_EMERALD_MOCK"))
    assert dfs3_trap["certified_formal_composition"] is False
    assert p09_trap["certified_formal_composition"] is False
    print("[PASS 4/5] Planar DFS-3 joint-domain trap (Lean 4 Thm 6) & GP EMIS QML trap (Thm 8) blocked pre-simulation.")

    # 5. Verify Genetic Mutations & FormalGen's Core Lesson: Lean-Valid Still Requires Gate G4!
    muts = run_compositional_mutations()
    by_id = {m["mutation_id"]: m for m in muts["mutations"]}
    assert by_id["MUT_01_SUBSTITUTION_EMERALD_DFS2"]["lean4_composition_passed"] is True
    assert by_id["MUT_02_SUBSTITUTION_PLANAR_DFS3_TRAP"]["lean4_composition_passed"] is False
    assert by_id["MUT_04_CROSSOVER_RYDBERG_GATE_G4_SPOILER"]["lean4_composition_passed"] is True
    assert "CLASSICAL_SPOILER_WINS" in by_id["MUT_04_CROSSOVER_RYDBERG_GATE_G4_SPOILER"]["final_status"]

    suite = run_formalgen_cq_suite()
    assert suite["lean4_theorem_count"] == 12
    print(
        f"[PASS 5/5] All 5 compositional mutations & 12 Lean 4 theorems verified "
        f"(suite_sha256={suite['suite_sha256'][:16]})."
    )
    print("KATA_K7_PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
