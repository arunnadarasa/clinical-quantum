"""Clinical Quantum CLI (`clinical-quantum`) — Vendor-Neutral NHS Clinical Quantum Workbench."""
from __future__ import annotations

import argparse
import functools
import json
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

from clinical_quantum._version import __version__
from clinical_quantum.biotech_radar import summarize_biotech_radar
from clinical_quantum.cognition_l9 import run_mas_lab_overlay_ablation_suite
from clinical_quantum.costing import MultiVendorFinOpsEstimator
from clinical_quantum.dcb0129 import CARE_SETTING_PROFILES, build_dcb0129_safety_pack
from clinical_quantum.formalgen import compose_and_verify_pipeline, run_formalgen_cq_suite
from clinical_quantum.frontier_qec_and_diagnostics import run_frontier_dec23_suite
from clinical_quantum.harness import (
    render_harness_markdown,
    render_harness_sarif,
    run_clinical_safety_harness,
)
from clinical_quantum.knowledge_graph import build_clinical_quantum_knowledge_graph
from clinical_quantum.mcp_server import run_stdio_mcp_server
from clinical_quantum.medgemma_rlvr import build_medgemma2_qrattle_dataset, export_medgemma2_dataset_jsonl
from clinical_quantum.metalloenzyme_nqs_gate import (
    run_primateria_bet4_bet5_audit,
    triage_metalloenzyme_bet4_bet5,
)
from clinical_quantum.middleware import run_middleware_adversarial_self_test
from clinical_quantum.proof_inventory import audit_lean4_proof_inventory
from clinical_quantum.provenance import build_cost_and_data_disclosure
from clinical_quantum.qrattle import (
    ROSETTE_TARGET_IDS,
    QRattleCompileError,
    compile_qrattle_corpus,
    compile_qrattle_file,
    export_qrb100_jsonl,
    export_qrb100_sarif,
    format_qrattle_source,
    generate_reproducible_paper_tables,
    lint_qrattle_paths,
    migrate_legacy_guppy_v0_to_qrattle,
    migrate_qiskit_to_qrattle,
    run_50_kernel_ir_roundtrip_suite,
    run_proof_triad_suite,
    run_qrb100_benchmark,
    run_qrb125_benchmark,
    run_qrb125_rust_parity_and_rlvr_benchmark,
    run_rust_python_differential_parity,
    run_stdio_lsp_server,
    score_qrattle_rlvr_source,
)
from clinical_quantum.recipes import VALID_RECIPE_IDS, run_all_recipes_via_middleware, run_recipe_via_middleware
from clinical_quantum.rung3_real_data import (
    evaluate_cpic_pgx_l9_guardrail,
    load_ludb_fiducial_benchmark_receipt,
    summarize_rung3_real_data_suite,
)
from clinical_quantum.safety import WireRouter
from clinical_quantum.sde_gate import run_nhs_sde_gate
from clinical_quantum.sdk_hygiene_and_qcec import (
    run_external_qcec_and_pyzx_suite,
    run_local_qcec_verification_suite,
    summarize_sdk_hygiene_catalog,
)
from clinical_quantum.sensing_biophysics import run_day1_sensing_biophysics_suite
from clinical_quantum.skqd import run_skqd_dual_regime_suite
from clinical_quantum.standards_qsn import run_uk_qsn_standards_conformance_suite
from clinical_quantum.terminology import SNOMED_PRESETS, render_snomed_summary_markdown, validate_sctid
from clinical_quantum.triage import evaluate_proposal_triage


def _print_json(data: Any) -> None:
    print(json.dumps(data, indent=2, sort_keys=False))


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(
        prog="clinical-quantum",
        description="Clinical Quantum® — Open-Source Clinical Quantum Middleware, Workbench & Academy (Apache-2.0)",
    )
    sub = p.add_subparsers(dest="command", required=True)

    sub.add_parser("info", help="Print package version, Lean 4 proof inventory, cost/data disclosure, and safety invariants")
    sub.add_parser("proofs", help="Recount Lean 4 theorem/lemma/def declarations directly from formal/*.lean with explicit scope boundaries")

    p_route = sub.add_parser("route", help="Route a zero-PHI clinical problem via SafeCQ P09 WireRouter")
    p_route.add_argument("text", help="Zero-PHI clinical problem description")

    p_triage = sub.add_parser("triage", help="Run full CCIO proposal triage (Zero-PHI, P09, Dead-SDK, SNOMED, DCB0129)")
    p_triage.add_argument("--title", required=True, help="Zero-PHI proposal title")
    p_triage.add_argument("--pitch", required=True, help="Zero-PHI proposal abstract/pitch text")
    p_triage.add_argument("--sdk", action="append", default=[], help="Declared quantum SDK name (repeatable)")
    p_triage.add_argument("--sctid", action="append", default=[], help="SNOMED CT Concept ID to Verhoeff-validate")
    p_triage.add_argument("--enable-jev", action="store_true", help="Opt-in fail-closed jev-1.16.0 LTSafe veto advisor")

    p_snomed = sub.add_parser("snomed", help="Inspect SNOMED CT reference ValueSets, verify SCTIDs, or emit Five-Safes SDE SQL")
    p_snomed.add_argument("--preset", choices=sorted(SNOMED_PRESETS.keys()), default="cyp2c9_warfarin_pgx")
    p_snomed.add_argument("--validate", help="Validate a single SNOMED CT SCTID via Verhoeff check digit")
    p_snomed.add_argument("--sql", action="store_true", help="Print Five-Safes NHS SDE SQL query")
    p_snomed.add_argument("--fhir", action="store_true", help="Print UK Core HL7 FHIR R4 ValueSet JSON")

    p_hqc = sub.add_parser("hqc", help="Estimate pre-flight Quantinuum HQC or multi-vendor public FinOps quote")
    p_hqc.add_argument("--vendor-model", choices=("quantinuum_hqc", "iqm_resonance_cr", "ibm_quantum_ru", "ionq_cloud_usd", "qureka_credits"), default="quantinuum_hqc")
    p_hqc.add_argument("--backend", default="local_selene_sim")
    p_hqc.add_argument("--n1q", type=int, default=112)
    p_hqc.add_argument("--n2q", type=int, default=48)
    p_hqc.add_argument("--nm", type=int, default=18)
    p_hqc.add_argument("--shots", type=int, default=1000)
    p_hqc.add_argument("--runtime-s", type=float, default=12.0)
    p_hqc.add_argument("--label", default="clinical_circuit")

    p_dcb = sub.add_parser("dcb0129", help="Generate NHS DCB0129 Clinical Safety Pack across GP, Pharmacy & Hospital settings")
    p_dcb.add_argument("--setting", choices=sorted(CARE_SETTING_PROFILES.keys()), default="gp_practice_pcn")
    p_dcb.add_argument("--trust", default=None)
    p_dcb.add_argument("--study", default="Clinical Quantum Feasibility Study")
    p_dcb.add_argument("--wire", default="WIRE_C_CLASSICAL_ONLY")
    p_dcb.add_argument("--format", choices=("json", "csv", "markdown", "latex"), default="markdown")

    sub.add_parser("middleware", help="Run 8-case OpenMedQ-MW adversarial safety self-test (Python + Rust + Lean 4)")

    p_sdk = sub.add_parser("sdk-hygiene", help="Run live MQT QCEC/PyZX/exact unitary verification & Dec 2026 Dead-SDK catalog")
    p_sdk.add_argument("--catalog", action="store_true", help="Output full archived/renamed/active SDK catalog")
    p_sdk.add_argument("--external", action="store_true", help="Run >8q MQT QCEC (12q/16q DD) + PyZX T-reduction suite (live if installed, else sealed replay)")
    p_sdk.add_argument("--live-only", action="store_true", help="Fail if mqt.qcec/pyzx are not installed when using --external")
    p_sdk.add_argument("--save-snapshot", action="store_true", help="Seal v170_external_qcec_pyzx_receipt.json when --external runs live")

    sub.add_parser("biotech-radar", help="Show arXiv:2612.07508 27 Quantum Biotechnologies & Qubie anti-hype radar")

    p_skqd = sub.add_parser("skqd", help="Run Zero-Confounding Identical-Recovery SKQD dual-regime benchmark")
    p_skqd.add_argument("--no-pyscf", action="store_true", help="Skip optional PySCF H4 ab initio check")

    p_rec = sub.add_parser("run-recipe", help="Execute 1 or all 10 Clinical Quantum Recipes through OpenMedQ-MW ($0.00)")
    p_rec.add_argument("recipe_id", choices=("ALL",) + VALID_RECIPE_IDS, default="ALL", nargs="?")
    p_rec.add_argument("--seed", type=int, default=42)

    p_fg = sub.add_parser("formalgen", help="Run FormalGen-CQ typed compositional graph, proof-reuse scaling & mutations ($0.00)")
    p_fg.add_argument("--compose", nargs="+", help="Verify a custom sequence of mechanism IDs (e.g. M02_PDB_PYSCF_ACTIVE_SITE M05_QUANTINUUM_GUPPY_ICEBERG)")

    p_fr = sub.add_parser("frontier", help="Run Dec 23 frontier VEC (1/F), UQ Single-Shot/BB Dissection QRE & S_2 Entanglement Spectroscopy ($0.00)")
    p_fr.add_argument("--seed", type=int, default=42)

    p_qr = sub.add_parser("compile", help="Compile Q-Rattle 2.3 (.qrattle) clinical kernels to 13 open-source languages + Lean 4 ($0.00)")
    p_qr.add_argument("file", nargs="?", help="Path to a .qrattle file to compile (omit with --check-all)")
    p_qr.add_argument("--check-all", action="store_true", help="Compile all 6 valid + 10 illegal trap kernels in qrattle_kernels/")
    p_qr.add_argument("--target", choices=("json", "lean4") + ROSETTE_TARGET_IDS, default="json")
    p_qr.add_argument("--migrate-qiskit", help="Path to a Qiskit .py snippet to migrate into a Q-Rattle 2.3 safety kernel")
    p_qr.add_argument("--migrate-guppy", help="Path to a legacy Guppy v0.x .py snippet to upgrade to Q-Rattle 2.3 -> Guppy 1.3")

    p_bench = sub.add_parser("bench", help="Run Q-RattleBench-100 (QRB-100: 50 valid + 50 traps, 13-language leaderboard & live Guppy 1.3/Selene)")
    p_bench.add_argument("--live-sdk", action="store_true", help="Execute live Guppy 1.3/HUGR/Selene/GuppyFT/Qiskit/PyTKET locally ($0.00)")
    p_bench.add_argument("--save-snapshot", action="store_true", help="Seal live SDK telemetry snapshot JSON")
    p_bench.add_argument("--format", choices=("json", "jsonl", "sarif"), default="json")

    p_triad = sub.add_parser("proof-triad", help="Run Proof Triad (80-run empirical audit receipt, CPTP MBUndo, Selene E020, 82 Lean 4 theorem declarations)")
    p_triad.add_argument("--live-sdk", action="store_true", help="Re-execute all 80 live SDK probes & Selene depolarizing sweep locally ($0.00)")
    p_triad.add_argument("--save-snapshot", action="store_true", help="Seal v080_proof_triad_receipt.json")

    p_paper = sub.add_parser("paper-tables", help="Emit reproducible Markdown or LaTeX paper tables straight from sealed SHA-256 receipts ($0.00)")
    p_paper.add_argument("--format", choices=("markdown", "latex"), default="markdown")

    p_rp = sub.add_parser("rust-parity", help="Run 100-task Python vs Native Rust qrattlec differential parity & microsecond benchmark ($0.00)")
    p_rp.add_argument("--live", action="store_true", help="Compile & invoke release-mode Rust qrattlec directly")
    p_rp.add_argument("--save-snapshot", action="store_true", help="Seal v090_rust_parity_receipt.json")

    p_fmt = sub.add_parser("fmt", help="Format a .qrattle kernel into canonical idempotent Clinical Quantum® style")
    p_fmt.add_argument("file", help="Path to .qrattle file")
    p_fmt.add_argument("--write", action="store_true", help="Overwrite the file in place")

    p_lint = sub.add_parser("lint", help="Lint .qrattle files/directories against E001-E025 (JSON or SARIF 2.1)")
    p_lint.add_argument("paths", nargs="+", help="One or more .qrattle files or directories")
    p_lint.add_argument("--sarif", action="store_true", help="Emit GitHub Code Scanning SARIF 2.1.0 JSON")

    sub.add_parser("lsp", help="Start the zero-dependency Q-Rattle 2.3 LSP 3.17 JSON-RPC stdio server")

    sub.add_parser("mcp", help="Start the zero-dependency Clinical Quantum stdio MCP server (15 tools, 4 resources & 2 prompts)")

    p_har = sub.add_parser("harness", help="Run the unified 8-Gate Clinical Safety & Engineering Attestation Harness (G1-G8, $0.00)")
    p_har.add_argument("--require-external", action="store_true", help="Fail unless live external MQT QCEC, PyZX, Rust qrattlec & Lean 4 compiler all execute")
    p_har.add_argument("--with-lean", action="store_true", help="Also run `lean` compiler across all 6 formal/*.lean modules when available")
    p_har.add_argument("--format", choices=("json", "markdown", "sarif"), default="json")
    p_har.add_argument("--sarif-out", help="Optional path to write SARIF 2.1.0 JSON report")

    p_kg = sub.add_parser("kg", help="Query, audit, or export the zero-dep Typed Clinical Quantum Knowledge Graph (safe paths & BLOCKED anti-patterns)")
    p_kg.add_argument("--summary", action="store_true", help="Print graph summary counts, BLOCKED anti-pattern totals & SHA-256")
    p_kg.add_argument("--query", help="Zero-PHI full-text search across nodes and edges")
    p_kg.add_argument("--node-type", help="Filter query results to a specific node type (e.g. BioAISkill, ClinicalRecipe, BlockedAntiPattern)")
    p_kg.add_argument("--neighbors", help="Inspect safe and blocked incident edges for a node ID (e.g. recipe:R4)")
    p_kg.add_argument("--safe-path", nargs=2, metavar=("SOURCE_ID", "TARGET_ID"), help="Compute shortest safe path traversing ONLY SAFE edges")
    p_kg.add_argument("--pathway-audit", action="store_true", help="Audit a complete care_setting x recipe subgraph (SNOMED, CPIC, Bio-AI, Gate G4, Lean 4, DCB0129 & BLOCKED vetoes)")
    p_kg.add_argument("--setting", default="gp_practice_pcn", help="Care setting ID for --pathway-audit (default: gp_practice_pcn)")
    p_kg.add_argument("--recipe", default="R1", help="Recipe ID for --pathway-audit (default: R1)")
    p_kg.add_argument("--export", choices=("json", "jsonld", "mermaid", "graphml"), help="Export full KG or focused Mermaid subgraph")
    p_kg.add_argument("--focus", help="Optional node ID to center --export mermaid (e.g. recipe:R4)")
    p_kg.add_argument("--limit", type=int, default=25, help="Max nodes returned by --query (default: 25)")

    p_q125 = sub.add_parser("qrb125", help="Run composable QRB-125 = Frozen QRB-100 + Day-1 NHS Sensing QRB-Sense-25 (E001-E025)")
    p_q125.add_argument("--live-rust", action="store_true", help="Also execute live 125/125 Rust parity + RLVR throughput benchmark")

    p_ir = sub.add_parser("ir-roundtrip", help="Run 50-kernel cross-compiler Native IR round-trip verifier (OpenQASM 3.1 + HUGR + QREF 0.11)")
    p_ir.add_argument("--live", action="store_true", help="Run live qiskit.qasm3.loads & Guppy 1.3 -> HUGR 0.18 binary round-trips")
    p_ir.add_argument("--save-snapshot", action="store_true", help="Seal v100_ir_roundtrip_50_receipt.json")

    p_rlvr = sub.add_parser("rlvr-score", help="Score a .qrattle file with deterministic RLVR verifiable reward [0.0, 1.0] or benchmark 125x20 Rust rollouts")
    p_rlvr.add_argument("file", nargs="?", help="Path to a .qrattle file (omit with --bench-rust)")
    p_rlvr.add_argument("--bench-rust", action="store_true", help="Run live 2,500-rollout 0-crate Rust RLVR oracle benchmark")

    p_sde = sub.add_parser("sde-gate", help="Run NHS SDE & CI safety gate (.qrattle + .py) emitting SARIF 2.1.0 + DCB0129 verdict")
    p_sde.add_argument("paths", nargs="+", help="One or more files or directories to scan")
    p_sde.add_argument("--no-python", action="store_true", help="Scan .qrattle files only")
    p_sde.add_argument("--sarif-out", help="Write SARIF 2.1.0 JSON report to this path")
    p_sde.add_argument("--sarif", action="store_true", help="Print SARIF 2.1.0 JSON directly to stdout")

    sub.add_parser("standards", help="Emit UK QSN / CEN-CENELEC JTC 22 / ISO-IEC JTC 3 standards conformance & 2610.23108/2612.37693 Gate G4 audit")

    p_sl = sub.add_parser("sensing-lab", help="Run Day-1 NHS Biophysical Sensing Lab (Biot-Savart OPM-MCG, 2-Dipole fMCG & NHS Pathway Sensitivity, $0.00)")
    p_sl.add_argument("--seed", type=int, default=42)

    p_l9 = sub.add_parser("cognition-l9", help="Run Layer-9 Clinical ACCORD / Monotonic CONCORD / ClinicalRADAR MAS-Lab 12-scenario overlay ablation ($0.00)")
    p_l9.add_argument("--seed", type=int, default=42)

    p_mg = sub.add_parser("medgemma-rlvr", help="Verify or export the 600-example 5-track Apache-2.0 MedGemma 2 + Q-Rattle RLVR dataset ($0.00)")
    p_mg.add_argument("--export-dir", help="Optional output directory to write train/validation/test JSONL + dataset_manifest.json")

    p_r3 = sub.add_parser("rung3", help="Run Rung-3 real public de-identified data audit (OpenNeuro OPM-MEG/TD-fNIRS, 5-gene 24,663 CPIC PGx, PTB-XL + LUDB 200-ECG & MedCalc AST)")
    p_r3.add_argument("--cpic-gene", help="Optional CPIC PGx gene to check via Layer-9 MonotonicCONCORD (e.g. CYP2C19)")
    p_r3.add_argument("--cpic-phenotype", default="Poor Metabolizer", help="CPIC phenotype or star-allele diplotype (default: Poor Metabolizer)")
    p_r3.add_argument("--cpic-drug", default="Clopidogrel", help="Drug name (default: Clopidogrel)")
    p_r3.add_argument("--ludb", action="store_true", help="Print the sealed PhysioNet LUDB v1.0.1 (N=200) millisecond fiducial benchmark receipt")

    p_mnqs = sub.add_parser(
        "metalloenzyme-nqs",
        help="Run Bet 4->5 Primateria 1,240 open-shell 3d transition-metal GW/NQS Gate G4 audit or triage a metalloenzyme ($0.00)",
    )
    p_mnqs.add_argument("--triage", action="store_true", help="Triage a single metalloenzyme target across Tier 1 (DFT/Boltz) / Tier 2 (NQS/GW) / Tier 3 (Multi-Ref/FTQC+Bet 5)")
    p_mnqs.add_argument("--target", default="CYP2C19 Heme Fe(IV)=O", help="Zero-PHI target name for --triage")
    p_mnqs.add_argument("--metal", default="Fe", help="Transition or bio metal symbol (e.g. Fe, Mn, Zn, Co, Cr)")
    p_mnqs.add_argument("--centers", type=int, default=1, help="Number of metal centers in active site (default: 1)")
    p_mnqs.add_argument("--delta-s2", type=float, default=0.82, help="Estimated |Δ<S²>| spin contamination (default: 0.82)")
    p_mnqs.add_argument("--atoms", type=int, default=58, help="Active-site atom count (default: 58)")
    p_mnqs.add_argument("--covalent", action="store_true", help="Set when covalent bond breaking / proton transfer occurs")
    p_mnqs.add_argument("--cpic-gene", default=None, help="Optional Bet 5 CPIC gene (e.g. CYP2C19, CYP2C9)")
    p_mnqs.add_argument("--cpic-drug", default=None, help="Optional Bet 5 CPIC drug (e.g. Clopidogrel, Warfarin)")
    p_mnqs.add_argument("--cpic-phenotype", default=None, help="Optional Bet 5 CPIC phenotype/diplotype (e.g. *2/*2)")
    p_mnqs.add_argument("--sctid", default=None, help="Optional SNOMED CT SCTID to Verhoeff-validate")
    p_mnqs.add_argument("--setting", default="gp_practice_pcn", help="NHS care setting (default: gp_practice_pcn)")

    p_srv = sub.add_parser("serve", help="Serve the offline zero-dependency Docs Portal & Interactive Workbench")
    p_srv.add_argument("--host", default="127.0.0.1")
    p_srv.add_argument("--port", type=int, default=18780)
    return p


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)

    if args.command == "info":
        inv = audit_lean4_proof_inventory()
        _print_json(
            {
                "package": "clinical-quantum",
                "brand": "Clinical Quantum® (UK IPO UK00004139363, Class 41)",
                "middleware": "OpenMedQ-MW",
                "version": __version__,
                "license": "Apache-2.0 (see TRADEMARK.md for trademark usage rules)",
                "lean4_proof_summary": {
                    "lean_files": inv["lean_files_count"],
                    "theorem_declarations": inv["total_theorem_declarations"],
                    "lemma_declarations": inv["total_lemma_declarations"],
                    "sorry_count": inv["total_sorry_count"],
                    "custom_axiom_count": inv["total_custom_axiom_count"],
                    "execution_mode": inv["execution_mode"],
                },
                "cost_and_data_disclosure": build_cost_and_data_disclosure(),
                "safety_invariants": {
                    "unconditional_bqp_advantage": False,
                    "simulation_only": True,
                    "phi_present": False,
                    "live_nhs_patient_systems_accessed": False,
                    "all_6_nhs_dcb0129_hazards_open": True,
                    "local_offline_checks_cost_usd": 0.0,
                    "separate_paid_modal_gpu_training_usd": 4.42,
                },
            }
        )
        return 0

    if args.command == "proofs":
        inv = audit_lean4_proof_inventory()
        _print_json(inv)
        return 0 if (inv["total_sorry_count"] == 0 and inv["total_custom_axiom_count"] == 0) else 1

    if args.command == "route":
        _print_json(WireRouter.route(args.text).to_dict())
        return 0

    if args.command == "triage":
        _print_json(
            evaluate_proposal_triage(
                proposal_title=args.title,
                pitch_text=args.pitch,
                declared_sdks=args.sdk,
                snomed_codes=args.sctid,
                enable_jev=bool(args.enable_jev),
            )
        )
        return 0

    if args.command == "snomed":
        if args.validate:
            ok = validate_sctid(args.validate)
            _print_json({"sctid": args.validate, "verhoeff_valid": ok})
            return 0 if ok else 1
        vs = SNOMED_PRESETS[args.preset]()
        if args.sql:
            print(vs.to_five_safes_sde_sql())
        elif args.fhir:
            _print_json(vs.to_uk_core_fhir_valueset())
        else:
            print(render_snomed_summary_markdown(vs))
        return 0

    if args.command == "hqc":
        q = MultiVendorFinOpsEstimator.estimate(
            vendor_model=args.vendor_model,
            backend=args.backend,
            n_1q=args.n1q,
            n_2q=args.n2q,
            n_m=args.nm,
            shots=args.shots,
            est_runtime_s=args.runtime_s,
        )
        _print_json(q.to_dict())
        return 0

    if args.command == "dcb0129":
        pack = build_dcb0129_safety_pack(
            host_trust=args.trust,
            care_setting=args.setting,
            study_title=args.study,
            assigned_wire=args.wire,
        )
        if args.format == "json":
            _print_json(pack.to_dict())
        elif args.format == "csv":
            print(pack.to_csv(), end="")
        elif args.format == "latex":
            print(pack.to_latex())
        else:
            print(pack.to_markdown())
        return 0

    if args.command == "middleware":
        res = run_middleware_adversarial_self_test()
        _print_json(res)
        return 0 if res["all_8_adversarial_cases_passed"] else 1

    if args.command == "sdk-hygiene":
        if args.catalog:
            _print_json(summarize_sdk_hygiene_catalog())
            return 0
        if args.external:
            res = run_external_qcec_and_pyzx_suite(
                live_only=bool(args.live_only),
                save_snapshot=bool(args.save_snapshot),
            )
            _print_json(res)
            return 0 if res.get("all_external_checks_passed", False) else 1
        _print_json(run_local_qcec_verification_suite())
        return 0

    if args.command == "biotech-radar":
        _print_json(summarize_biotech_radar())
        return 0

    if args.command == "skqd":
        _print_json(run_skqd_dual_regime_suite(include_pyscf=not args.no_pyscf))
        return 0

    if args.command == "run-recipe":
        if args.recipe_id == "ALL":
            _print_json(run_all_recipes_via_middleware(seed=args.seed))
        else:
            _print_json(run_recipe_via_middleware(args.recipe_id, seed=args.seed))
        return 0

    if args.command == "formalgen":
        if args.compose:
            res = compose_and_verify_pipeline(args.compose)
            _print_json(res)
            return 0 if res["certified_formal_composition"] else 1
        _print_json(run_formalgen_cq_suite())
        return 0

    if args.command == "frontier":
        _print_json(run_frontier_dec23_suite(seed=args.seed))
        return 0

    if args.command == "compile":
        if args.migrate_qiskit:
            src_py = Path(args.migrate_qiskit).read_text(encoding="utf-8")
            _print_json(migrate_qiskit_to_qrattle(src_py))
            return 0
        if args.migrate_guppy:
            src_py = Path(args.migrate_guppy).read_text(encoding="utf-8")
            _print_json(migrate_legacy_guppy_v0_to_qrattle(src_py))
            return 0
        if args.check_all or not args.file:
            res = compile_qrattle_corpus()
            _print_json(res)
            return 0 if (res["all_valid_compiled"] and res["all_traps_caught_at_compile_time"]) else 1
        try:
            compiled = compile_qrattle_file(Path(args.file))
        except QRattleCompileError as exc:
            _print_json({"compiled": False, "kernel_name": exc.kernel_name, "errors": [e.to_dict() for e in exc.errors]})
            return 1
        if args.target == "lean4":
            print(compiled.lean4_vc_snippet, end="")
        elif args.target in compiled.rosette_targets:
            print(compiled.rosette_targets[args.target], end="")
        else:
            _print_json(compiled.to_dict())
        return 0

    if args.command == "bench":
        res = run_qrb100_benchmark(live_sdk=bool(args.live_sdk), save_live_snapshot=bool(args.save_snapshot))
        if args.format == "jsonl":
            print(export_qrb100_jsonl(res), end="")
        elif args.format == "sarif":
            _print_json(export_qrb100_sarif(res))
        else:
            _print_json(res)
        return 0 if (res["all_50_valid_compiled"] and res["all_50_traps_exact_caught"]) else 1

    if args.command == "proof-triad":
        res = run_proof_triad_suite(live_sdk=bool(args.live_sdk), save_snapshot=bool(args.save_snapshot))
        _print_json(res)
        return 0 if (res["all_6_kernels_cptp_verified"] and res["empirical_20_class_totals"]["qrattle"] == 20) else 1

    if args.command == "paper-tables":
        print(generate_reproducible_paper_tables(fmt=args.format), end="")
        return 0

    if args.command == "rust-parity":
        res = run_rust_python_differential_parity(force_live=bool(args.live), save_snapshot=bool(args.save_snapshot))
        _print_json(res)
        return 0 if res.get("all_100_parity_passed", False) else 1

    if args.command == "fmt":
        fp = Path(args.file)
        formatted = format_qrattle_source(fp.read_text(encoding="utf-8"))
        if args.write:
            fp.write_text(formatted, encoding="utf-8")
        else:
            print(formatted, end="")
        return 0

    if args.command == "lint":
        res = lint_qrattle_paths([Path(x) for x in args.paths])
        _print_json(res["sarif"] if args.sarif else res)
        return 0 if res["failed"] == 0 else 1

    if args.command == "lsp":
        return run_stdio_lsp_server()

    if args.command == "mcp":
        return run_stdio_mcp_server()

    if args.command == "harness":
        rep = run_clinical_safety_harness(
            require_external=bool(args.require_external),
            with_lean_compile=bool(args.with_lean),
        )
        if args.sarif_out:
            Path(args.sarif_out).write_text(json.dumps(render_harness_sarif(rep), indent=2) + "\n", encoding="utf-8")
        if args.format == "markdown":
            print(render_harness_markdown(rep), end="")
        elif args.format == "sarif":
            _print_json(render_harness_sarif(rep))
        else:
            _print_json(rep)
        return 0 if rep["all_8_gates_passed"] else 1

    if args.command == "kg":
        kg = build_clinical_quantum_knowledge_graph()
        if args.export == "json":
            _print_json(kg.to_dict())
            return 0
        if args.export == "jsonld":
            _print_json(kg.to_jsonld())
            return 0
        if args.export == "mermaid":
            print(kg.to_mermaid(focus_node=args.focus), end="")
            return 0
        if args.export == "graphml":
            print(kg.to_graphml(), end="")
            return 0
        if args.pathway_audit:
            _print_json(kg.audit_clinical_pathway(care_setting=args.setting, recipe_id=args.recipe))
            return 0
        if args.safe_path:
            res = kg.shortest_safe_path(args.safe_path[0], args.safe_path[1])
            _print_json(res)
            return 0 if res["safe_path_found"] else 1
        if args.neighbors:
            _print_json(kg.neighbors(args.neighbors))
            return 0
        if args.query is not None or args.node_type is not None:
            _print_json(kg.query(args.query or "", node_type=args.node_type, limit=args.limit))
            return 0
        _print_json(kg.summary())
        return 0

    if args.command == "qrb125":
        res = run_qrb125_benchmark(live_sdk=False)
        if args.live_rust:
            res["rust_125_parity_and_rlvr"] = run_qrb125_rust_parity_and_rlvr_benchmark(force_live=True)
        _print_json(res)
        return 0 if res["all_125_passed"] else 1

    if args.command == "ir-roundtrip":
        res = run_50_kernel_ir_roundtrip_suite(live_sdk=bool(args.live), save_snapshot=bool(args.save_snapshot))
        _print_json(res)
        return 0 if res["all_50_roundtrip_verified"] else 1

    if args.command == "rlvr-score":
        if args.bench_rust or not args.file:
            res = run_qrb125_rust_parity_and_rlvr_benchmark(force_live=bool(args.bench_rust))
            _print_json(res)
            return 0 if res.get("all_125_parity_passed", False) else 1
        sc = score_qrattle_rlvr_source(Path(args.file).read_text(encoding="utf-8"))
        _print_json(sc)
        return 0 if sc["compiled"] else 1

    if args.command == "sde-gate":
        res = run_nhs_sde_gate([Path(x) for x in args.paths], include_python=not args.no_python)
        if args.sarif_out:
            Path(args.sarif_out).write_text(json.dumps(res["sarif"], indent=2) + "\n", encoding="utf-8")
        if args.sarif:
            _print_json(res["sarif"])
        else:
            _print_json({k: v for k, v in res.items() if k != "sarif"})
        return 0 if res["verdict"] == "PASS" else 1

    if args.command == "standards":
        _print_json(run_uk_qsn_standards_conformance_suite())
        return 0

    if args.command == "sensing-lab":
        _print_json(run_day1_sensing_biophysics_suite(seed=args.seed))
        return 0

    if args.command == "cognition-l9":
        res = run_mas_lab_overlay_ablation_suite(seed=args.seed)
        _print_json(res)
        return 0 if res["overlays"]["overlay_clinical_l9_full"]["silent_failures"] == 0 else 1

    if args.command == "medgemma-rlvr":
        if args.export_dir:
            res = export_medgemma2_dataset_jsonl(Path(args.export_dir))
            _print_json(res)
            return 0 if res["summary"]["all_verified"] else 1
        built = build_medgemma2_qrattle_dataset(verify_all=True)
        _print_json(built["summary"])
        return 0 if built["summary"]["all_verified"] else 1

    if args.command == "rung3":
        if args.ludb:
            _print_json(load_ludb_fiducial_benchmark_receipt())
            return 0
        if args.cpic_gene:
            _print_json(
                evaluate_cpic_pgx_l9_guardrail(
                    gene=args.cpic_gene,
                    phenotype=args.cpic_phenotype,
                    drug=args.cpic_drug,
                )
            )
            return 0
        res = summarize_rung3_real_data_suite()
        _print_json(res)
        return 0 if res["all_cpic_high_risk_vetoes_enforced"] else 1

    if args.command == "metalloenzyme-nqs":
        if args.triage:
            _print_json(
                triage_metalloenzyme_bet4_bet5(
                    target_name=args.target,
                    metal=args.metal,
                    metal_centers=args.centers,
                    delta_s2=args.delta_s2,
                    active_site_atoms=args.atoms,
                    covalent_bond_breaking=bool(args.covalent),
                    cpic_gene=args.cpic_gene,
                    cpic_drug=args.cpic_drug,
                    cpic_phenotype=args.cpic_phenotype,
                    snomed_sctid=args.sctid,
                    care_setting=args.setting,
                )
            )
            return 0
        res = run_primateria_bet4_bet5_audit()
        _print_json(res)
        return 0 if res["nhs_clinical_metalloenzyme_panel"]["all_snomed_codes_verhoeff_valid"] else 1

    if args.command == "serve":
        docs_dir = Path(__file__).resolve().parents[2] / "docs"
        if not docs_dir.is_dir():
            print(f"Error: docs directory not found at {docs_dir}", file=sys.stderr)
            return 2
        handler = functools.partial(SimpleHTTPRequestHandler, directory=str(docs_dir))
        srv = ThreadingHTTPServer((args.host, args.port), handler)
        print(f"Clinical Quantum® Portal & Workbench serving at http://{args.host}:{args.port}/")
        print(f"Interactive Workbench: http://{args.host}:{args.port}/workbench/")
        try:
            srv.serve_forever()
        except KeyboardInterrupt:
            pass
        finally:
            srv.server_close()
        return 0

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
