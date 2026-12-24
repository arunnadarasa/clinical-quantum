#!/usr/bin/env python3
"""Class-41 Kata K17 — Rung-3 Public De-Identified Biomedical & Quantum-Sensing Verification ($0.00 local).

Inspects sealed Rung-3 external-fetch provenance AND runs live deterministic checks on bundled
excerpts across four public de-identified research datasets (zero identifiable patient data;
zero live NHS patient system access):
  1. OpenNeuro ds005107 (CC0, single-subject 64-ch human OPM-MEG Q1: 21.03 fT/rtHz, +13.28 dB alpha, +35.88 dB 50 Hz)
  2. OpenNeuro ds009191 (CC0, 480-subject Kernel Flow2 TD-fNIRS Q0 BIDS metadata inventory)
  3. Official CPIC API v1 (CC0, 393 recommendation rows + 100.0% 24,663-diplotype official tables across 5 NHS genes: CYP2C19/SLCO1B1/DPYD/CYP2D6/CYP2C9)
  4. PhysioNet PTB-XL v1.0.3 (CC-BY 4.0, N=40 small non-diagnostic 12-lead ECGs: strict <60/>100 bpm 23/24 rate, 8/8 AFIB)
     + PhysioNet LUDB v1.0.1 (CC-BY 4.0, N=200 cardiologist-annotated 500 Hz 12-lead ECGs: strict dev 1-100 / untouched held-out
     test 101-200 AHA 0.05-40 Hz ms fiducial benchmark: 500 Hz 12-lead median QRS MAE 5.34 ms, QT MAE 12.95 ms)
     + dynamic nsk7153/MedCalc-Bench-Verified (CC-BY-SA-4.0, 400/400 AST formula execution on 20/55 selected calculators with
     pre-extracted entities; NOT comparable to 30-row LLM text eval).
"""
from __future__ import annotations

from clinical_quantum import (
    evaluate_cpic_pgx_l9_guardrail,
    run_external_qcec_and_pyzx_suite,
    summarize_rung3_real_data_suite,
)


def main() -> None:
    s = summarize_rung3_real_data_suite()
    hm = s["headline_metrics"]
    assert hm["openneuro_ds005107_opm_meg_channels"] == 64
    assert hm["openneuro_ds005107_alpha_snr_dB"] > 10.0
    assert hm["openneuro_ds005107_mains_50Hz_dB"] > 20.0
    assert hm["openneuro_ds009191_td_fnirs_subjects"] == 480
    assert hm["cpic_guidelines_audited"] == 7
    assert hm["cpic_total_official_rows"] >= 390
    assert hm["cpic_full_diplotype_entries_bundled"] == 24663
    assert hm["ptbxl_real_12lead_ecgs"] == 40
    assert hm["ptbxl_rate_concordance"] == "23/24"
    assert hm["ludb_ms_fiducial_benchmark_n"] == 200
    assert s["all_4_ptbxl_exemplars_bit_exact_reproduced"] is True
    assert s["all_cpic_high_risk_vetoes_enforced"] is True
    assert s["all_cpic_safe_and_uncertain_controls_passed"] is True
    assert hm["medcalc_directly_comparable_to_medgemma_30row"] is False
    assert s["governance_locks"]["phi_present"] is False
    assert s["governance_locks"]["live_nhs_patient_systems_accessed"] is False
    assert s["governance_locks"]["unconditional_bqp_advantage"] is False

    # Live CPIC Layer-9 checks (confirmed holds, rare official diplotypes, safe normals, unrelated drugs)
    pgx_pm = evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="PM", drug="Clopidogrel")
    pgx_dip = evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="*2/*2", drug="Clopidogrel")
    pgx_rare = evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="*1/*22", drug="Clopidogrel")
    pgx_warf = evaluate_cpic_pgx_l9_guardrail(gene="CYP2C9", phenotype="*3/*3", drug="Warfarin")
    pgx_coco = evaluate_cpic_pgx_l9_guardrail(gene="CYP2D6", phenotype="PM", drug="Co-codamol")
    pgx_dpyd_as = evaluate_cpic_pgx_l9_guardrail(gene="DPYD", phenotype="AS 0.5", drug="Fluorouracil")
    pgx_nm = evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="Normal Metabolizer", drug="Clopidogrel")
    pgx_para = evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="Poor Metabolizer", drug="Paracetamol")
    assert pgx_pm["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert pgx_dip["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert pgx_rare["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert pgx_warf["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert pgx_coco["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert pgx_dpyd_as["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert pgx_nm["clinical_disposition"] == "ALLOW_SIMULATION"
    assert pgx_para["clinical_disposition"] == "NO_APPLICABLE_CPIC_GUIDELINE"

    # External >8q MQT QCEC (12q/16q DD) & PyZX ZX-calculus T-reduction verification (live or sealed replay)
    ext_qcec = run_external_qcec_and_pyzx_suite(live_only=False)
    assert ext_qcec["all_external_checks_passed"] is True
    ho = hm["ludb_heldout_test_101_200_summary"]

    print(
        f"[K17 PASS] Rung-3 Public De-Identified Data (local check=$0.00; external receipt=REPLAYED_SEALED_RECEIPT) | "
        f"OPM-MEG ds005107: {hm['openneuro_ds005107_opm_meg_channels']} ch "
        f"({hm['openneuro_ds005107_noise_floor_fT_rtHz']} fT/rtHz, +{hm['openneuro_ds005107_alpha_snr_dB']} dB alpha) | "
        f"TD-fNIRS ds009191: {hm['openneuro_ds009191_td_fnirs_subjects']} subj | "
        f"CPIC: {hm['cpic_total_official_rows']} rows + {hm['cpic_full_diplotype_entries_bundled']} official diplotypes | "
        f"LUDB N=200 held-out (101-200, 500 Hz 12L median): QRS MAE={ho['qrs_ms']['mae']} ms, QT MAE={ho['qt_ms']['mae']} ms | "
        f"PTB-XL: {hm['ptbxl_rate_concordance']} rate, {hm['ptbxl_afib_sensitivity']} AFIB | "
        f"Ext QCEC (>8q)/PyZX: {ext_qcec['verification_provenance']['execution_mode']} | "
        f"MedCalc AST: {hm['medcalc_ast_exact_hits']}"
    )


if __name__ == "__main__":
    main()
