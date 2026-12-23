#!/usr/bin/env python3
"""Class-41 Kata K15: Day-1 NHS Clinical Biophysical Sensing & Pathway Lab ($0.00 Offline).

Exercises:
  1. Real 3D Biot-Savart Adult OPM-MCG D-Optimal Array Optimization (arXiv:2611.17976 — 14/16 ch vs 36 ch)
  2. Real Automated 2-Dipole Maternal+Fetal OPM-fMCG Forward-Model Separation (arXiv:2610.32682)
  3. Live Coupling to Q-Rattle E021-E025 / H-MEDQ-04 Abstention (proving degraded scans auto-abstain!)
  4. Honest NHS 10-Year Health Plan Pathway Sensitivity Model (simulation_only=True, 6/6 DCB0129 OPEN)

Run offline:
    PYTHONPATH=src python3 katas/K15_day1_opm_mcg_fmcg_biophysics_and_nhs_pathways.py
"""
from __future__ import annotations

import json

from clinical_quantum.sensing_biophysics import run_day1_sensing_biophysics_suite


def main() -> int:
    suite = run_day1_sensing_biophysics_suite(seed=42)
    adult = suite["adult_opm_mcg"]
    fetal = suite["fetal_mcg"]

    a16 = next(r for r in adult["arrays"] if r["config_id"] == "16ch_opm_d_optimal")
    a14 = next(r for r in adult["arrays"] if r["config_id"] == "14ch_opm_hybrid")
    assert a16["pearson_r_full_map"] > 0.99 and a16["qrattle_gate_clean"]["qrattle_compiled"] is True
    assert a14["pearson_r_full_map"] > 0.99 and a14["qrattle_gate_clean"]["qrattle_compiled"] is True
    assert adult["all_degraded_scans_abstained_e022"] is True

    f_norm = fetal["scenarios"][0]
    f_arr = fetal["scenarios"][1]
    assert f_norm["separated_fvcg_corr"] > 0.95 and f_arr["separated_fvcg_corr"] > 0.95
    assert fetal["clean_scenarios_passed"] is True
    assert fetal["degraded_scenario_abstained_e022"] is True

    print(
        json.dumps(
            {
                "kata": "K15_day1_opm_mcg_fmcg_biophysics_and_nhs_pathways",
                "adult_16ch_pearson_r": a16["pearson_r_full_map"],
                "adult_14ch_pearson_r": a14["pearson_r_full_map"],
                "adult_all_degraded_abstained_e022": adult["all_degraded_scans_abstained_e022"],
                "fetal_normal_sep_corr": f_norm["separated_fvcg_corr"],
                "fetal_tachy_est_hr_bpm": f_arr["estimated_fetal_hr_bpm"],
                "fetal_degraded_abstained_e022": fetal["degraded_scenario_abstained_e022"],
                "biophysics_sha256": suite["biophysics_sha256"][:16],
                "effective_cost_usd": 0.0,
            },
            indent=2,
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
