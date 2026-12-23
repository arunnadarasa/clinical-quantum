#!/usr/bin/env python3
"""Class-41 Learning Kata K8 (Frontier QEC, Diagnostics & Sovereign Interop): Dec 23 2026 Upgrade.

Demonstrates offline at $0.00:
  1. IBM Virtual Error Cancellation (VEC, arXiv:2610.12400v2) classical 1/F bias cancellation (0 extra qubits)
  2. Next-Gen FTQC Sizer: Surface O(d) vs Zero-Aux BB Dissection (2612.37397) vs Preskill UQ Single-Shot (2612.37575)
  3. Fast Entanglement Spectroscopy (2612.36851) S_2 Gate G4 probe separating 1D MPS vs 3D dipolar regimes
  4. MQSC ibm-qdmi-device bridge + Google Research Raw NMR Wire.C boundary (2612.28288)
  5. NIST/NCSC PQC hygiene blocking pre-mainnet crypto L1 PQC + Apache-2.0 <-> AGPL-3.0 clean FDP boundary

Run offline at $0.00:
    python katas/K8_vec_single_shot_qldpc_and_qdmi.py
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from clinical_quantum.formalgen import compose_and_verify_pipeline
from clinical_quantum.frontier_qec_and_diagnostics import (
    compare_ftqc_qec_architectures,
    run_fast_entanglement_spectroscopy_probe,
    run_frontier_dec23_suite,
    simulate_virtual_error_cancellation,
)
from clinical_quantum.triage import evaluate_proposal_triage


def main() -> int:
    print("=== Clinical Quantum® Class-41 Kata K8: VEC, Single-Shot qLDPC, S_2 Probe & QDMI ===")

    # 1. Virtual Error Cancellation (VEC, arXiv:2610.12400v2) — 0 extra qubits, static Freeze-Lock safe
    vec = simulate_virtual_error_cancellation(seed=42)
    assert vec["extra_physical_qubits_required"] == 0
    assert vec["ai4quantum_freeze_lock_compatible"] is True
    assert vec["bias_suppression_factor_x"] > 10.0
    print(
        f"[PASS 1/5] VEC suppressed logical bias {vec['bias_suppression_factor_x']}x "
        f"({vec['raw_noisy_estimate']} -> {vec['vec_postprocessed_estimate']} vs true {vec['true_expectation']}) "
        f"at 0 extra qubits."
    )

    # 2. FTQC Architecture Sizer: Surface O(d) vs Zero-Aux BB Dissection vs Preskill UQ Single-Shot
    ftqc = compare_ftqc_qec_architectures(logical_qubits_needed=54)
    by_arch = {a["architecture_id"]: a for a in ftqc["architectures"]}
    assert by_arch["BB_QLDPC_ZERO_AUX_DISSECTION"]["auxiliary_surgery_qubits"] == 0
    assert by_arch["UQ_SINGLE_SHOT_306_54_18"]["syndrome_rounds_per_surgery"] == 2
    assert by_arch["UQ_SINGLE_SHOT_306_54_18"]["space_reduction_vs_surface_x"] > 40.0
    print(
        f"[PASS 2/5] FTQC Sizer (54 logical q): BB Dissection aux=0 ({by_arch['BB_QLDPC_ZERO_AUX_DISSECTION']['space_reduction_vs_surface_x']}x space cut); "
        f"UQ Single-Shot {by_arch['UQ_SINGLE_SHOT_306_54_18']['syndrome_rounds_per_surgery']} rounds "
        f"({by_arch['UQ_SINGLE_SHOT_306_54_18']['space_reduction_vs_surface_x']}x space, {by_arch['UQ_SINGLE_SHOT_306_54_18']['time_reduction_vs_surface_x']}x time cut)."
    )

    # 3. Fast Entanglement Spectroscopy (2612.36851) S_2 Gate G4 probe
    ent = run_fast_entanglement_spectroscopy_probe(seed=42)
    assert ent["separation_verified"] is True
    print(
        f"[PASS 3/5] Fast Entanglement Spectroscopy separated quasi-1D (S2={ent['low_entanglement_regime']['renyi2_entropy_S2_nats']} nats -> Wire.C) "
        f"from 3D dipolar cluster (S2={ent['high_entanglement_regime']['renyi2_entropy_S2_nats']} nats -> track R2/R5)."
    )

    # 4. FormalGen-CQ MQSC ibm-qdmi-device + VEC Certified 6-Stage Chain
    chain = compose_and_verify_pipeline(
        (
            "M02_PDB_PYSCF_ACTIVE_SITE",
            "M06_IBM_QISKIT_SQD_COMPILE",
            "M14_MQT_QCEC_QASM3_HH_ION",
            "M25_MQSC_IBM_QDMI_BRIDGE",
            "M27_VEC_SYNDROME_POSTPROC",
            "M21_GATE_G4_SPOILER_AUDIT",
        )
    )
    assert chain["certified_formal_composition"] is True
    print(f"[PASS 4/5] MQSC ibm-qdmi-device + VEC 6-stage chain certified (sha256={chain['certificate_sha256'][:16]}).")

    # 5. Google Raw NMR Gate G4 Boundary (Wire.C) & Pre-Mainnet Crypto PQC Quarantine
    t_nmr = evaluate_proposal_triage(
        proposal_title="Routine Organic 1D NMR Structure Elucidation",
        pitch_text="Run QPU circuits for routine 1H NMR and 13C NMR organic structure elucidation.",
    )
    t_pqc = evaluate_proposal_triage(
        proposal_title="GP Practice PQC Blockchain Rollout",
        pitch_text="Deploy Dytallix pre-mainnet L1 PQC for primary care records.",
    )
    assert t_nmr["assigned_wire"] == "WIRE_C_CLASSICAL_ONLY" and not t_nmr["allowed_to_proceed"]
    assert t_pqc["verdict"] == "BLOCKED_UNVERIFIED_CRYPTO_PQC" and not t_pqc["allowed_to_proceed"]

    suite = run_frontier_dec23_suite(seed=42)
    assert suite["epistemic_locks"]["cost_usd"] == 0.0
    print(
        f"[PASS 5/5] Google Raw NMR -> Wire.C & unverified crypto PQC -> BLOCKED "
        f"(frontier_suite_sha256={suite['frontier_suite_sha256'][:16]})."
    )
    print("KATA_K8_PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
