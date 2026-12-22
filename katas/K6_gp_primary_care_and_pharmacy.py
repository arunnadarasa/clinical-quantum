#!/usr/bin/env python3
"""Class-41 Learning Kata K6 (GP Practices, PCNs & Community Pharmacy): Primary Care Governance.

Run offline at $0.00:
    python katas/K6_gp_primary_care_and_pharmacy.py
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from clinical_quantum.costing import MultiVendorFinOpsEstimator
from clinical_quantum.dcb0129 import build_dcb0129_safety_pack
from clinical_quantum.terminology import snomed_gp_smr_pgx, snomed_gp_urgent_triage_amr_memory
from clinical_quantum.triage import evaluate_proposal_triage


def main() -> int:
    print("=== Clinical Quantum® Class-41 Kata K6: GP Practices, PCNs & Community Pharmacy ===")

    # 1. Block tabular EMIS / SystmOne GP appointment QML hype (SafeCQ P09 -> Wire.C)
    r_gp_qml = evaluate_proposal_triage(
        proposal_title="GP Practice EMIS Quantum Triage Assistant",
        pitch_text="Deploy variational quantum machine learning on EMIS Web and SystmOne GP appointment records.",
        care_setting="gp_practice_pcn",
    )
    assert r_gp_qml["assigned_wire"] == "WIRE_C_CLASSICAL_ONLY", r_gp_qml
    assert not r_gp_qml["allowed_to_proceed"]
    print(f"[PASS 1/5] SafeCQ P09 redirected EMIS/SystmOne GP QML pitch -> {r_gp_qml['verdict']}")

    # 2. Approve actionable Primary Care NCSC Post-Quantum Cryptography (Wire.PQC) migration
    r_gp_pqc = evaluate_proposal_triage(
        proposal_title="PCN & Community Pharmacy Longitudinal Record PQC Migration",
        pitch_text="Migrate GP clinical record TLS gateways and electronic prescription encryption to NIST/NCSC post-quantum cryptography (ML-KEM/ML-DSA).",
        care_setting="gp_practice_pcn",
    )
    assert r_gp_pqc["allowed_to_proceed"] is True, r_gp_pqc
    assert r_gp_pqc["assigned_wire"] == "WIRE_PQC_CYBER_MIGRATION"
    print(f"[PASS 2/5] GP & Community Pharmacy NCSC PQC migration approved -> {r_gp_pqc['verdict']}")

    # 3. Verify live-validated GP Structured Medication Review SNOMED CT ValueSet & Five-Safes SDE SQL
    vs_smr = snomed_gp_smr_pgx()
    vs_tri = snomed_gp_urgent_triage_amr_memory()
    sql = vs_smr.to_five_safes_sde_sql()
    assert "386952008" in sql  # Clopidogrel (CYP2C19)
    assert "387584000" in sql  # Simvastatin (SLCO1B1)
    assert "WHEN raw_n < 10 THEN NULL" in sql
    print(
        f"[PASS 3/5] Verified GP SMR ({len(vs_smr.concepts)} codes) & Urgent Triage ({len(vs_tri.concepts)} codes) "
        f"SNOMED ValueSets + Five-Safes SDE SQL"
    )

    # 4. Generate GP Practice / PCN NHS DCB0129 Clinical Safety Pack (all 6/6 hazards OPEN)
    pack = build_dcb0129_safety_pack(
        care_setting="gp_practice_pcn",
        study_title="PCN Clopidogrel CYP2C19 & Statin SLCO1B1 Pharmacogenomics Scoping",
        assigned_wire="WIRE_Q_FTQC_TARGET",
        snomed_codes=[c.code for c in vs_smr.concepts],
    )
    assert "GP Partner" in pack.clinical_lead_role
    assert pack.all_6_hazards_open is True
    print(f"[PASS 4/5] Sealed GP/PCN DCB0129 Pack (Lead: {pack.clinical_lead_role}, sha256={pack.safety_pack_sha256[:16]})")

    # 5. Verify Multi-Vendor Public FinOps Estimator cites public docs & blocks paid traps at $0.00
    q_quant = MultiVendorFinOpsEstimator.estimate(vendor_model="quantinuum_hqc", backend="Helios-1E-lite")
    q_iqm = MultiVendorFinOpsEstimator.estimate(vendor_model="iqm_resonance_cr", backend="sirius:mock")
    assert "docs.quantinuum.com" in q_quant.public_docs_source
    assert q_quant.allowed_under_zero_cost_lock is True and q_quant.effective_cost_under_mw_lock == 0.0
    assert q_iqm.allowed_under_zero_cost_lock is False
    print(
        f"[PASS 5/5] Multi-Vendor Public FinOps verified: Quantinuum HQC ({q_quant.reference_billable_cost} HQC ref / "
        f"0.00 HQC hosted); IQM sirius:mock blocked ({q_iqm.reference_billable_cost} cr trap)."
    )
    print("KATA_K6_PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
