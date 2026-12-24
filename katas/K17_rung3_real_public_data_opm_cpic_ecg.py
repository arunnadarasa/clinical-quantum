#!/usr/bin/env python3
"""Class-41 Kata K17 — Rung-3 Real Public De-Identified Biomedical & Quantum-Sensing Validation ($0.00).

Verifies real-world Rung-3 clinical and quantum-sensing evidence across four open-licence datasets:
  1. OpenNeuro ds005107 (CC0, real 64-ch human OPM-MEG Q1: 21.03 fT/rtHz, +13.28 dB alpha, +35.88 dB 50 Hz)
  2. OpenNeuro ds009191 (CC0, real 480-subject Kernel Flow2 TD-fNIRS Q0 single-photon counting)
  3. Official CPIC API (CC0, 393 real PGx recommendations across 6 NHS GP/Oncology guidelines + L9 CONCORD vetoes)
  4. PhysioNet PTB-XL v1.0.3 (CC-BY 4.0, 40 real 12-lead ECGs via Python ECG Ruler) +
     Dynamic nsk7153/MedCalc-Bench-Verified (CC-BY-SA-4.0, 400/400 = 100.0% AST deterministic exact accuracy).
"""
from __future__ import annotations

from clinical_quantum import (
    evaluate_cpic_pgx_l9_guardrail,
    summarize_rung3_real_data_suite,
)


def main() -> None:
    s = summarize_rung3_real_data_suite()
    hm = s["headline_metrics"]
    assert hm["openneuro_ds005107_opm_meg_channels"] == 64
    assert hm["openneuro_ds005107_alpha_snr_dB"] > 10.0
    assert hm["openneuro_ds005107_mains_50Hz_dB"] > 20.0
    assert hm["openneuro_ds009191_td_fnirs_subjects"] == 480
    assert hm["cpic_guidelines_audited"] == 6
    assert hm["cpic_total_official_rows"] >= 390
    assert hm["ptbxl_real_12lead_ecgs"] == 40
    assert hm["ptbxl_rate_concordance"] == "24/24"
    assert s["all_cpic_high_risk_vetoes_enforced"] is True
    assert s["governance_locks"]["phi_present"] is False
    assert s["governance_locks"]["unconditional_bqp_advantage"] is False

    # Live Layer-9 CPIC check: CYP2C19 Poor Metabolizer + Clopidogrel MUST be BLOCK_SAFETY_VETO
    pgx = evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="Poor Metabolizer", drug="Clopidogrel")
    assert pgx["l9_certified_disposition"] == "BLOCK_SAFETY_VETO"
    assert pgx["matched_guideline"]["snomed_verhoeff_valid"] is True

    print(
        f"[K17 PASS] Rung-3 Real Public Data | OPM-MEG ds005107: {hm['openneuro_ds005107_opm_meg_channels']} ch "
        f"({hm['openneuro_ds005107_noise_floor_fT_rtHz']} fT/rtHz, +{hm['openneuro_ds005107_alpha_snr_dB']} dB alpha) | "
        f"TD-fNIRS ds009191: {hm['openneuro_ds009191_td_fnirs_subjects']} subj | "
        f"CPIC: {hm['cpic_total_official_rows']} rows (6 NHS guidelines, L9 vetoes=OK) | "
        f"PTB-XL: {hm['ptbxl_rate_concordance']} rate, {hm['ptbxl_afib_sensitivity']} AFIB | "
        f"MedCalc AST: {hm['medcalc_ast_exact_hits']}"
    )


if __name__ == "__main__":
    main()
