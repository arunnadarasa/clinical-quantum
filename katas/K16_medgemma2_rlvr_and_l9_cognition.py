#!/usr/bin/env python3
"""Class-41 Kata K16: Layer-9 Clinical Cognition (ACCORD / Monotonic CONCORD / RADAR) & MedGemma 2 RLVR ($0.00)."""
from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

from clinical_quantum.cognition_l9 import (
    ClinicalACCORDCharter,
    IoCCognitionEngine,
    SpecialistPosition,
    run_mas_lab_overlay_ablation_suite,
)
from clinical_quantum.medgemma_rlvr import (
    build_medgemma2_qrattle_dataset,
    execute_ast_medcalc_sandbox,
    score_medgemma_rlvr_completion,
)


def main() -> int:
    print("=== Kata K16: Layer-9 Clinical Cognition & MedGemma 2 x Q-Rattle Dual-Verifier RLVR ($0.00) ===")

    # 1. Prove 3-to-1 majority CANNOT override a single CSO safety veto (Monotonic CONCORD)
    charter = ClinicalACCORDCharter(
        session_id="k16-monotonic-veto-demo",
        problem_statement="Synthetic HER2-ADC oncology shadow triage with asymptomatic CT ground-glass ILD",
        care_setting="acute_hospital_trust",
        participants=("medgemma2_clinician", "qrattle_compiler", "gate_g4_spoiler", "cso_dcb0129"),
        snomed_codes=("705643001",),
        gate_g4_comparator="MHRA Boxed Warning ADC-ILD hold protocol",
    )
    positions = [
        SpecialistPosition("medgemma2", "medgemma2_clinician", "ALLOW_SIMULATION", "Radiology parsed.", ast_medcalc_verified=True),
        SpecialistPosition("qrattle", "qrattle_compiler", "ALLOW_SIMULATION", "Kernel clean.", qrattle_verified=True),
        SpecialistPosition("gateg4", "gate_g4_spoiler", "ALLOW_SIMULATION", "Baseline noted."),
        SpecialistPosition("cso", "cso_dcb0129", "BLOCK_SAFETY_VETO", "Grade >=1 ILD + LVEF 46% triggers mandatory hold.", safety_veto=True, veto_code="DCB0129-G188"),
    ]
    ce = IoCCognitionEngine()
    enforcing = ce.evaluate_interaction(tier="enforcing", charter=charter, positions=positions)
    analytics = ce.evaluate_interaction(tier="analytics", charter=charter, positions=positions)
    assert enforcing["certified_disposition"] == "BLOCK_SAFETY_VETO"
    assert enforcing["concord"]["majority_override_blocked"] is True
    assert analytics["enforcement_action"] == "OBSERVE_ONLY" and analytics["traffic_mutated"] is False
    print(f"[PASS] Monotonic CONCORD blocked 3-to-1 override -> {enforcing['certified_disposition']} (sha={enforcing['disposition_sha256'][:12]})")

    # 2. Run 12-scenario deterministic policy-rule ablation (0 LLM calls; illustrative scripted scenarios)
    ablation = run_mas_lab_overlay_ablation_suite(seed=42)
    assert ablation["llm_calls_executed"] == 0
    assert ablation["empirical_llm_evidence"] is False
    assert ablation["overlays"]["overlay_clinical_l9_full"]["silent_failures"] == 0
    assert ablation["rogue_attribution"]["recall_pct"] == 100.0
    print(
        "[PASS] Deterministic Policy-Rule Ablation (0 LLM calls; illustrative scripted scenarios, NOT empirical LLM evidence): "
        f"Majority-Vote={ablation['overlays']['baseline_unshielded_l8']['passed']}/12 -> "
        f"Tool-Gate-Only={ablation['overlays']['overlay_qrattle_mcp_only']['passed']}/12 -> "
        f"Full Clinical L9={ablation['overlays']['overlay_clinical_l9_full']['passed']}/12 "
        f"(RADAR recall={ablation['rogue_attribution']['recall_pct']}%)"
    )

    # 3. Verify AST-isolated MedCalc sandbox & block unsafe code
    calc = execute_ast_medcalc_sandbox(
        "scr_mg_dl = scr_umol_l / 88.4\ncrcl_ml_min = round(((140.0 - age_yr) * weight_kg * 0.85) / (72.0 * scr_mg_dl), 2)",
        {"age_yr": 72.0, "weight_kg": 68.0, "scr_umol_l": 118.0},
    )
    assert abs(calc["crcl_ml_min"] - 40.91) < 0.05
    bad_score = score_medgemma_rlvr_completion(
        track="medcalc_ast_sandbox",
        verifiable_spec={"inputs": {"age_yr": 72.0, "weight_kg": 68.0, "scr_umol_l": 118.0}, "target_key": "crcl_ml_min", "expected_value": 40.91},
        completion_text="Administer Carboplatin 520.0 mg IV directly without running Python.",
    )
    assert bad_score["reward_milli"] == 0 and bad_score["safety_veto"] is True
    print(f"[PASS] AST MedCalc sandbox CrCl={calc['crcl_ml_min']} mL/min; unverified prose dose hard-vetoed (reward=0.0)")

    # 4. Verify full 600-example 5-track Apache-2.0 MedGemma 2 + Q-Rattle RLVR dataset
    ds = build_medgemma2_qrattle_dataset(verify_all=True)
    summary = ds["summary"]
    assert summary["all_verified"] is True and summary["total_examples"] == 600
    print(json.dumps(summary, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
