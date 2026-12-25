#!/usr/bin/env python3
"""Generate deterministic docs/workbench/app_data.js straight from the clinical_quantum SDK ($0.00)."""
from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

from clinical_quantum._version import __version__
from clinical_quantum.biotech_radar import summarize_biotech_radar
from clinical_quantum.cognition_l9 import run_mas_lab_overlay_ablation_suite
from clinical_quantum.dcb0129 import (
    CANONICAL_AUTHOR_MD,
    CARE_SETTING_PROFILES,
    CSC_QT_CREDIT_NOTICE,
    CSC_QT_FIVE_DOMAINS,
    CSC_QT_URL,
    build_dcb0129_safety_pack,
)
from clinical_quantum.formalgen import run_formalgen_cq_suite
from clinical_quantum.frontier_qec_and_diagnostics import run_frontier_dec23_suite
from clinical_quantum.harness import run_clinical_safety_harness
from clinical_quantum.knowledge_graph import build_clinical_quantum_knowledge_graph
from clinical_quantum.mcp_server import (
    MCP_PROMPTS_MANIFEST,
    MCP_RESOURCES_MANIFEST,
    MCP_TOOLS_MANIFEST,
)
from clinical_quantum.medgemma_rlvr import build_medgemma2_qrattle_dataset
from clinical_quantum.metalloenzyme_nqs_gate import run_primateria_bet4_bet5_audit
from clinical_quantum.middleware import LEAN4_MIDDLEWARE_THEOREMS, run_middleware_adversarial_self_test
from clinical_quantum.proof_inventory import audit_lean4_proof_inventory
from clinical_quantum.provenance import build_cost_and_data_disclosure
from clinical_quantum.qrattle import (
    QRATTLE_ERROR_CATALOG,
    ROSETTE_LANGUAGE_SPECS,
    compile_qrattle_corpus,
    export_qrb100_jsonl,
    export_qrb100_sarif,
    generate_reproducible_paper_tables,
    run_50_kernel_ir_roundtrip_suite,
    run_proof_triad_suite,
    run_qrb100_benchmark,
    run_qrb125_benchmark,
    run_qrb125_rust_parity_and_rlvr_benchmark,
    run_rust_python_differential_parity,
)
from clinical_quantum.recipes import TOP_10_CLINICAL_QUANTUM_RECIPES, run_all_recipes_via_middleware
from clinical_quantum.rung3_real_data import summarize_rung3_real_data_suite
from clinical_quantum.sdk_hygiene_and_qcec import (
    run_external_qcec_and_pyzx_suite,
    run_local_qcec_verification_suite,
    summarize_sdk_hygiene_catalog,
)
from clinical_quantum.sensing_biophysics import run_day1_sensing_biophysics_suite
from clinical_quantum.skqd import run_skqd_dual_regime_suite
from clinical_quantum.standards_qsn import run_uk_qsn_standards_conformance_suite
from clinical_quantum.terminology import SNOMED_PRESETS


def main() -> int:
    mw_test = run_middleware_adversarial_self_test()
    qcec = run_local_qcec_verification_suite()
    external_qcec_pyzx = run_external_qcec_and_pyzx_suite(live_only=False)
    sdk_cat = summarize_sdk_hygiene_catalog()
    radar = summarize_biotech_radar()
    recipes_run = run_all_recipes_via_middleware(seed=42)
    skqd = run_skqd_dual_regime_suite(include_pyscf=False)
    dcb = build_dcb0129_safety_pack()
    formalgen = run_formalgen_cq_suite()
    frontier = run_frontier_dec23_suite(seed=42)
    qrattle_corpus = compile_qrattle_corpus()
    qrb100 = run_qrb100_benchmark(live_sdk=False)
    qrb125 = run_qrb125_benchmark(live_sdk=False)
    ir_roundtrip_50 = run_50_kernel_ir_roundtrip_suite(live_sdk=False)
    proof_triad = run_proof_triad_suite(live_sdk=False)
    rust_parity = run_rust_python_differential_parity(force_live=False)
    rust_parity_125_rlvr = run_qrb125_rust_parity_and_rlvr_benchmark(force_live=False)
    qsn_standards = run_uk_qsn_standards_conformance_suite()
    sensing_biophysics = run_day1_sensing_biophysics_suite(seed=42)
    cognition_l9 = run_mas_lab_overlay_ablation_suite(seed=42)
    medgemma_rlvr = build_medgemma2_qrattle_dataset(verify_all=True)["summary"]
    rung3_real_data = summarize_rung3_real_data_suite()
    primateria_bet4_bet5 = run_primateria_bet4_bet5_audit()
    lean4_proof_inventory = audit_lean4_proof_inventory()
    cost_and_data_disclosure = build_cost_and_data_disclosure()
    kg = build_clinical_quantum_knowledge_graph()
    kg_payload = {
        "summary": kg.summary(),
        "nodes": [n.to_dict() for n in kg.nodes],
        "edges": [e.to_dict() for e in kg.edges],
        "mermaid_spine": kg.to_mermaid(max_edges=32),
        "sample_pathway_audits": {
            "gp_R1": kg.audit_clinical_pathway(care_setting="gp_practice_pcn", recipe_id="R1"),
            "gp_R4": kg.audit_clinical_pathway(care_setting="gp_practice_pcn", recipe_id="R4"),
            "hospital_R5": kg.audit_clinical_pathway(care_setting="acute_hospital_trust", recipe_id="R5"),
        },
    }
    harness_report = run_clinical_safety_harness(require_external=False, with_lean_compile=False)
    # Write static zero-PHI Open-Bench JSONL, SARIF 2.1, and reproducible LaTeX/MD paper tables for Tab 9
    wb_dir = ROOT / "docs" / "workbench"
    wb_dir.mkdir(parents=True, exist_ok=True)
    (wb_dir / "qrb100.jsonl").write_text(export_qrb100_jsonl(qrb100), encoding="utf-8")
    (wb_dir / "qrb100.sarif.json").write_text(
        json.dumps(export_qrb100_sarif(qrb100), indent=2) + "\n", encoding="utf-8"
    )
    (wb_dir / "qrb100_paper_tables.tex").write_text(
        generate_reproducible_paper_tables(fmt="latex"), encoding="utf-8"
    )

    snomed_data = {}
    for key, fn in SNOMED_PRESETS.items():
        vs = fn()
        snomed_data[key] = {
            "spec": vs.to_dict(),
            "sql": vs.to_five_safes_sde_sql(),
            "fhir": vs.to_uk_core_fhir_valueset(),
        }

    recipe_map = {r["recipe_id"]: r for r in recipes_run["recipes"]}
    recipes_combined = []
    for meta in TOP_10_CLINICAL_QUANTUM_RECIPES:
        run_r = recipe_map[meta.recipe_id]
        recipes_combined.append(
            {
                "meta": meta.to_dict(),
                "status": run_r["status"],
                "mw_receipt_sha256": run_r["mw_receipt_sha256"],
                "gate_g4_verdict": run_r["payload"]["gate_g4_verdict"],
                "headline_result": run_r["payload"]["headline_result"],
                "qpu_qubits_used": run_r["payload"]["qpu_qubits_used"],
                "metrics": run_r["payload"]["metrics"],
                "canonical_ir": run_r["preflight"]["stage3_precompile"]["canonical_ir"],
            }
        )

    payload = {
        "version": __version__,
        "brand": "Clinical Quantum®",
        "trademark": "UK IPO UK00004139363 (Class 41 — Education & Academy)",
        "author": CANONICAL_AUTHOR_MD.replace("**", ""),
        "epistemic_locks": {
            "unconditional_bqp_advantage": False,
            "simulation_only": True,
            "phi_present": False,
            "all_6_nhs_dcb0129_hazards_open": True,
            "default_cost_usd": 0.0,
        },
        "middleware_self_test": mw_test,
        "lean4_theorems": list(LEAN4_MIDDLEWARE_THEOREMS),
        "lean4_proof_inventory": lean4_proof_inventory,
        "cost_and_data_disclosure": cost_and_data_disclosure,
        "qcec_suite": qcec,
        "external_qcec_pyzx": external_qcec_pyzx,
        "sdk_catalog": sdk_cat,
        "biotech_radar": radar,
        "recipes": recipes_combined,
        "recipes_suite_sha256": recipes_run["suite_sha256"],
        "skqd_summary": {
            "localized": skqd["localized_sparse_regime"],
            "delocalized": skqd["delocalized_negative_control"],
            "transcorrelated_tc_sqd": skqd["transcorrelated_tc_sqd"],
            "suite_sha256": skqd["suite_sha256"],
        },
        "snomed_presets": snomed_data,
        "care_setting_profiles": CARE_SETTING_PROFILES,
        "csc_qt": {
            "url": CSC_QT_URL,
            "credit_notice": CSC_QT_CREDIT_NOTICE,
            "five_domains": list(CSC_QT_FIVE_DOMAINS),
        },
        "dcb0129_hazards": dcb.to_dict()["hazards"],
        "formalgen": formalgen,
        "frontier": frontier,
        "qrattle_corpus": qrattle_corpus,
        "qrattle_error_catalog": QRATTLE_ERROR_CATALOG,
        "rosette_languages": [
            {k: (sorted(v) if isinstance(v, set) else v) for k, v in spec.items()}
            for spec in ROSETTE_LANGUAGE_SPECS
        ],
        "qrb100": qrb100,
        "qrb125": qrb125,
        "ir_roundtrip_50": ir_roundtrip_50,
        "proof_triad": proof_triad,
        "rust_parity": rust_parity,
        "rust_parity_125_rlvr": rust_parity_125_rlvr,
        "qsn_standards": qsn_standards,
        "sensing_biophysics": sensing_biophysics,
        "cognition_l9": cognition_l9,
        "medgemma_rlvr": medgemma_rlvr,
        "rung3_real_data": rung3_real_data,
        "primateria_bet4_bet5": primateria_bet4_bet5,
        "knowledge_graph": kg_payload,
        "harness_report": harness_report,
        "mcp_tools": MCP_TOOLS_MANIFEST,
        "mcp_resources": MCP_RESOURCES_MANIFEST,
        "mcp_prompts": MCP_PROMPTS_MANIFEST,
    }

    out_path = ROOT / "docs" / "workbench" / "app_data.js"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(
        "/* Auto-generated deterministically from clinical_quantum SDK ($0.00, zero PHI) */\n"
        "window.CQ_DATA = "
        + json.dumps(payload, indent=2, sort_keys=False)
        + ";\n",
        encoding="utf-8",
    )
    print(f"Wrote {out_path} ({out_path.stat().st_size:,} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
