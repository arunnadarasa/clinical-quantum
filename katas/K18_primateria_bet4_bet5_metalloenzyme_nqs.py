#!/usr/bin/env python3
"""Class-41 Kata K18: Bet 4 -> Bet 5 Clinical Metalloenzyme Stress-Test & Gate G4 NQS Engine ($0.00).

Demonstrates:
  1. Deterministic offline recomputation across all 1,240 converged CC-BY-4.0 open-shell 3d
     transition-metal complexes (`primateria/mbgfnet-open-shell-3d-gw-dataset`, extending
     MBGF-Net `arXiv:2407.20384`) — quantifying UKS-PBE0 spin contamination (|Δ<S²>|) and
     PBE0 -> G0W0 gap discrepancies (~2.60 eV / ~60 kcal/mol).
  2. Zero-leakage deterministic ID (`test_random`) vs unseen-metal OOD (`test_unseen_metal`:
     Co, Ni) Ridge baseline compared honestly against the 1.0 kcal/mol (1.594 mHa) chemical
     accuracy bar and Primateria's published `SATE` (`arXiv:2611.12002`) / `WavefunctionBench`
     benchmarks (explicitly separated as `PUBLISHED_LITERATURE_BENCHMARK`).
  3. 3-Tier "Bet 4 -> Bet 5" Clinical Metalloenzyme Triage across 5 NHS targets
     (`CYP2C19`, `CYP2C9`, `CISD1 [2Fe-2S] 7P0O`, `NDM-1 di-Zn`, `IDH1 R132H Mn2+`),
     combining Gate G4 NQS spoilers with Verhoeff SNOMED CT, official 5-gene CPIC PGx vetoes,
     and 6/6 OPEN NHS DCB0129 safety invariants.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

from clinical_quantum import run_primateria_bet4_bet5_audit, triage_metalloenzyme_bet4_bet5


def main() -> int:
    audit = run_primateria_bet4_bet5_audit()
    ds = audit["dataset_audit_1240_complexes"]
    ridge = audit["deterministic_id_vs_ood_ridge_baseline"]
    panel = audit["nhs_clinical_metalloenzyme_panel"]

    assert ds["total_complexes"] == 1240
    assert ds["spin_contamination_ge_0_10_count"] == 358
    assert ds["severe_spin_breaking_ge_0_50_count"] == 124
    assert ds["broken_symmetry_singlets_count"] == 84
    assert ridge["channels"]["alpha"]["clears_1kcal_chemical_accuracy"] is False
    assert panel["all_snomed_codes_verhoeff_valid"] is True
    assert panel["cpic_vetoes_triggered_count"] == 2
    assert audit["governance_locks"]["unconditional_bqp_advantage"] is False
    assert audit["governance_locks"]["all_6_nhs_dcb0129_hazards_open"] is True

    # Spot-check live triage across all 3 tiers
    t1 = triage_metalloenzyme_bet4_bet5(target_name="NDM-1 non-covalent", metal="Zn", metal_centers=2, delta_s2=0.0)
    t2 = triage_metalloenzyme_bet4_bet5(target_name="IDH1 Mn2+ cofactor", metal="Mn", metal_centers=1, delta_s2=0.14, covalent_bond_breaking=True)
    t3 = triage_metalloenzyme_bet4_bet5(
        target_name="CISD1 [2Fe-2S] 7P0O",
        metal="Fe",
        metal_centers=2,
        delta_s2=1.45,
        snomed_sctid="363346000",
    )
    assert t1["triage_tier"] == "TIER_1_WIRE_C_DFT_OR_BOLTZ"
    assert t2["triage_tier"] == "TIER_2_WIRE_C_NQS_GW_GATE_G4_SPOILER"
    assert t3["triage_tier"] == "TIER_3_WIRE_Q_MULTIREF_FTQC_WITH_BET5"

    print(
        json.dumps(
            {
                "kata": "K18_primateria_bet4_bet5_metalloenzyme_nqs",
                "status": "PASS",
                "audit_sha256": audit["audit_sha256"],
                "complexes_audited": ds["total_complexes"],
                "spin_contaminated_pct": ds["spin_contamination_ge_0_10_pct"],
                "severe_spin_breaking_pct": ds["severe_spin_breaking_ge_0_50_pct"],
                "pbe0_to_gw_alpha_mae_eV": ds["pbe0_to_gw_gap_alpha_mae_eV"],
                "ridge_ood_alpha_mae_kcal_mol": ridge["channels"]["alpha"]["ridge_ood_mae_kcal_mol"],
                "nhs_panel_tiers": panel["tier_counts"],
                "cpic_vetoes_triggered": panel["cpic_vetoes_triggered_count"],
                "cost_usd": 0.0,
            },
            indent=2,
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
