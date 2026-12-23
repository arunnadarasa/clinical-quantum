#!/usr/bin/env python3
"""Class-41 Learning Kata K9 (Safety-Critical Quantum PL): Q-Rattle 2.0 Verified Compiler (`q-rattlec`).

Demonstrates offline at $0.00:
  1. Compiling all 6 flagship zero-PHI `.qrattle` clinical kernels (GP SMR CYP2C19, CISD1 7P0O,
     IDH1 3INM MBUndo, UQ [[306,54,18]] VEC, Day-1 OPM-MCG, NCSC PQC) to OpenQASM 3, Guppy,
     FormalGen-CQ, and Lean 4 VCs with MQT QCEC proof-carrying equivalence.
  2. Rejecting all 10 illegal compile-fail traps at compile time — including Quantum Information-Flow
     SecretPHI taint leaks (arXiv:2611.14147), Twist entangled-ancilla drops (arXiv:2611.02345),
     planar DFS-3 (arXiv:2611.13301), IQM sirius:mock FinOps trap, corrupted Verhoeff SNOMED SCTIDs,
     and HAZ-IQM-BATCH-001 mixed measurement keys (arXiv:2611.04274).
  3. Symbolic dynamic-circuit Pauli-frame simplification (arXiv:2605.28439) folding mid-circuit resets.
  4. Autonomous Qiskit -> Q-Rattle 2.0 safety-contract migration (arXiv:2610.12187).

Run offline at $0.00:
    python katas/K9_qrattle_v2_verified_compiler.py
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from clinical_quantum.qrattle import (
    compile_qrattle_corpus,
    compile_qrattle_source,
    migrate_qiskit_to_qrattle,
)


def main() -> int:
    print("=== Clinical Quantum® Class-41 Kata K9: Q-Rattle 2.0 Verified Compiler (q-rattlec) ===")

    # 1. Compile entire 16-kernel public corpus (6 valid + 10 illegal traps)
    corpus = compile_qrattle_corpus()
    assert corpus["all_valid_compiled"] is True and len(corpus["valid_kernels"]) == 6
    assert corpus["all_traps_caught_at_compile_time"] is True and len(corpus["illegal_compile_fail_kernels"]) == 10
    print(
        f"[PASS 1/4] Compiled 6/6 flagship .qrattle kernels & caught 10/10 compile-fail traps "
        f"(corpus_sha256={corpus['corpus_sha256'][:16]})."
    )

    # 2. Verify MBUndo measurement-based uncomputation lowering & symbolic reset folding
    by_name = {k["kernel_name"]: k for k in corpus["valid_kernels"]}
    k_cyp = by_name["gp_smr_cyp2c19_pgx_iceberg"]
    k_cisd = by_name["oncology_cisd1_7p0o_ferroptosis_dfs2"]
    assert k_cyp["uses_mbundo_uncomputation"] is True and "MBUndo" in k_cyp["openqasm3"]
    assert k_cyp["uses_vec_postproc"] is True and k_cyp["qcec_proof_carrying_verified"] is True
    assert k_cisd["eliminated_mid_circuit_resets"] >= 1 and "Reset-Free Pauli Frame" in k_cisd["openqasm3"]
    print(
        f"[PASS 2/4] Verified MBUndo X-basis uncomputation lowering (`gp_smr_cyp2c19_pgx_iceberg`) & "
        f"symbolic Pauli-frame reset folding (`oncology_cisd1_7p0o_ferroptosis_dfs2`, folded={k_cisd['eliminated_mid_circuit_resets']})."
    )

    # 3. Verify key new 2026 PL traps fired exact error codes
    traps = {t["source_file"]: t["error_codes"] for t in corpus["illegal_compile_fail_kernels"]}
    assert "QRATTLE_E009_PHI_TAINT_NONINTERFERENCE" in traps["fail_05_secret_phi_taint_leak.qrattle"]
    assert "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP" in traps["fail_06_entangled_ancilla_drop.qrattle"]
    assert "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK" in traps["fail_07_planar_square_grid_dfs3.qrattle"]
    assert "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED" in traps["fail_08_sirius_mock_budget_exceeded.qrattle"]
    assert "QRATTLE_E013_INVALID_SNOMED_VERHOEFF" in traps["fail_09_corrupted_snomed_verhoeff.qrattle"]
    assert "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT" in traps["fail_10_mixed_batch_and_closed_dcb0129.qrattle"]
    print("[PASS 3/4] Verified surgical E009..E014 diagnostics (PHI taint, Twist/MBUndo, DFS-3, sirius:mock, Verhoeff SNOMED, batch keys).")

    # 4. Autonomous Qiskit -> Q-Rattle 2.0 Safety-Contract Migration & Compilation
    raw_qiskit = """
from qiskit import QuantumCircuit
qc = QuantumCircuit(8)
qc.h(0)
qc.cx(0, 1)  # ancilla entanglement
qc.reset(0)
# backend = 'sirius:mock'
"""
    mig = migrate_qiskit_to_qrattle(raw_qiskit, kernel_name="migrated_cardiac_echo", snomed_code="414545008")
    assert len(mig["detected_hazards"]) >= 2
    compiled_mig = compile_qrattle_source(mig["qrattle_source"])
    assert compiled_mig.effective_cost_usd == 0.0
    assert compiled_mig.eliminated_mid_circuit_resets >= 1
    assert compiled_mig.uses_mbundo_uncomputation is True
    print(
        f"[PASS 4/4] Migrated raw Qiskit (caught {len(mig['detected_hazards'])} hazards) -> compiled Q-Rattle 2.0 "
        f"(folded_resets={compiled_mig.eliminated_mid_circuit_resets}, mbundo={compiled_mig.uses_mbundo_uncomputation}, $0.00)."
    )
    print("KATA_K9_PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
