"""Comprehensive offline test suite & Zero-Leak Privacy Firewall for Clinical Quantum® (v0.1.0)."""
from __future__ import annotations

import json
import os
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

from clinical_quantum import (
    LEAN4_FORMALGEN_THEOREMS,
    LEAN4_MIDDLEWARE_THEOREMS,
    LEAN4_OPSEM_THEOREMS,
    PINNED_JEV_MODEL,
    QRATTLE_ERROR_CATALOG,
    ROSETTE_TARGET_IDS,
    SNOMED_PRESETS,
    TOP_10_CLINICAL_QUANTUM_RECIPES,
    __version__,
    apply_monotonic_jev_veto,
    audit_sdk_hygiene,
    build_dcb0129_safety_pack,
    compare_ftqc_qec_architectures,
    compile_qrattle_corpus,
    compile_qrattle_source,
    compose_and_verify_pipeline,
    evaluate_biotech_dispatch_with_jev,
    evaluate_pitch_with_jev,
    evaluate_proposal_triage,
    export_qrb100_jsonl,
    export_qrb100_sarif,
    format_qrattle_source,
    generate_reproducible_paper_tables,
    lint_qrattle_paths,
    migrate_legacy_guppy_v0_to_qrattle,
    migrate_qiskit_to_qrattle,
    run_50_kernel_ir_roundtrip_suite,
    run_all_recipes_via_middleware,
    run_compositional_mutations,
    run_day1_sensing_biophysics_suite,
    run_fast_entanglement_spectroscopy_probe,
    run_formalgen_cq_suite,
    run_frontier_dec23_suite,
    run_local_qcec_verification_suite,
    run_middleware_adversarial_self_test,
    run_naive_kg_vs_typed_benchmark,
    run_nhs_sde_gate,
    run_proof_triad_suite,
    run_qrb100_benchmark,
    run_qrb125_benchmark,
    run_qrb125_rust_parity_and_rlvr_benchmark,
    run_rust_python_differential_parity,
    run_skqd_dual_regime_suite,
    run_stdio_mcp_server,
    run_uk_qsn_standards_conformance_suite,
    simulate_virtual_error_cancellation,
    summarize_biotech_radar,
    summarize_sdk_hygiene_catalog,
    validate_sctid,
    verify_claim_against_receipt_with_jev,
)
from clinical_quantum.costing import CircuitOperationCounts, HQCCostEstimator, MultiVendorFinOpsEstimator
from clinical_quantum.safety import ClinicianFirewall, PHIViolationError, WireRouter


def test_version_and_trademark_files_present() -> None:
    import xml.etree.ElementTree as ET

    assert __version__ == "1.9.0"
    assert (ROOT / "CITATION.cff").is_file()
    tm = (ROOT / "TRADEMARK.md").read_text(encoding="utf-8")
    assert "UK00004139363" in tm
    assert "Class 41" in tm
    assert (ROOT / "LICENSE").is_file()
    assert (ROOT / "SECURITY.md").is_file()
    assert (ROOT / "CONTRIBUTING.md").is_file()

    # Validate all 3 bespoke SVG brand assets parse cleanly as well-formed XML
    for svg_rel in (
        "docs/assets/clinical-quantum-mark.svg",
        "docs/assets/clinical-quantum-banner-light.svg",
        "docs/assets/clinical-quantum-banner-dark.svg",
    ):
        svg_path = ROOT / svg_rel
        assert svg_path.is_file(), f"Missing SVG asset {svg_rel}"
        root_el = ET.fromstring(svg_path.read_text(encoding="utf-8"))
        assert root_el.tag.endswith("svg")

    docs_html = (ROOT / "docs" / "index.html").read_text(encoding="utf-8")
    assert "8-Stage Primary-to-Tertiary Care Translation Lifecycle" in docs_html
    assert "5-Stage NHS Clinical-to-Quantum" not in docs_html
    assert "csc-qt.curistica.com" in docs_html
    assert "GP practices" in docs_html or "GP Practices" in docs_html


def test_zero_phi_firewall_and_safecq_p09() -> None:
    with pytest.raises(PHIViolationError):
        ClinicianFirewall.assert_zero_pii("Patient NHS 943 476 5919")
    with pytest.raises(PHIViolationError):
        ClinicianFirewall.assert_zero_pii("Contact alice@nhs.net for scan")
    ClinicianFirewall.assert_zero_pii("Public RCSB PDB 3INM IDH1 R132H zero-PHI benchmark")

    r_qml = WireRouter.route("Variational QML QRAM on tabular EHR readmission")
    assert r_qml.p09_anti_qram_triggered is True
    assert r_qml.assigned_wire.value == "WIRE_C_CLASSICAL_ONLY"

    r_gp_qml = WireRouter.route("Quantum ML classifier on EMIS Web and SystmOne GP appointment records")
    assert r_gp_qml.p09_anti_qram_triggered is True
    assert r_gp_qml.assigned_wire.value == "WIRE_C_CLASSICAL_ONLY"

    r_opm = WireRouter.route("Cryo-free wearable OPM-MCG cardiac magnetometry")
    assert r_opm.assigned_wire.value == "WIRE_Q_SENSING_TARGET"


def test_snomed_verhoeff_five_safes_sql_and_scope_gate() -> None:
    assert validate_sctid("372756006") is True  # Warfarin
    assert validate_sctid("386952008") is True  # Clopidogrel (GP SMR)
    assert validate_sctid("372756007") is False  # Mutated check digit
    assert validate_sctid("123") is False
    assert len(SNOMED_PRESETS) == 8

    for key, fn in SNOMED_PRESETS.items():
        vs = fn()
        sql = vs.to_five_safes_sde_sql()
        assert "WHEN raw_n < 10 THEN NULL" in sql
        assert "ROUND(raw_n / 5.0) * 5" in sql
        assert "SELECT *" not in sql
        fhir = vs.to_uk_core_fhir_valueset()
        assert fhir["resourceType"] == "ValueSet"

    glioma = SNOMED_PRESETS["glioma_external_ref"]()
    scope = glioma.evaluate_trust_service_scope()
    assert scope.local_trust_service_active is False
    assert scope.verdict == "EXCLUDED_NOT_DELIVERED_AT_HOST_TRUST"


def test_dcb0129_safety_pack_exports_6_open_hazards() -> None:
    pack = build_dcb0129_safety_pack(
        care_setting="gp_practice_pcn",
        study_title="PCN CYP2C19 Clopidogrel PGx Scoping",
        assigned_wire="WIRE_Q_FTQC_TARGET",
        snomed_codes=("386952008",),
    )
    assert "GP Partner" in pack.clinical_lead_role
    assert pack.all_6_hazards_open is True
    assert pack.unconditional_bqp_advantage is False
    assert pack.simulation_only is True
    assert pack.phi_present is False
    assert len(pack.hazards) == 6
    assert all(h.status == "OPEN" for h in pack.hazards)
    assert len(pack.to_csv().splitlines()) == 7
    assert "H-MEDQ-01" in pack.to_markdown()
    assert "csc-qt.curistica.com" in pack.to_markdown()
    assert len(pack.to_dict()["csc_qt_quality_bridge"]["five_domains"]) == 5
    assert r"\documentclass" in pack.to_latex()


def test_hqc_exact_formula_and_multivendor_finops() -> None:
    q = HQCCostEstimator.estimate_circuit(
        CircuitOperationCounts(label="test_c", n_1q=100, n_2q=50, n_m=20),
        shots=1000,
    )
    # 5 + ((100 + 500 + 100) / 5000) * 1000 = 5 + 140 = 145.0
    assert abs(q.total_hqc - 145.0) < 1e-9
    assert "docs.quantinuum.com" in q.formula_attribution

    mq = MultiVendorFinOpsEstimator.estimate(vendor_model="quantinuum_hqc", backend="Helios-1E-lite", n_1q=100, n_2q=50, n_m=20, shots=1000)
    assert mq.allowed_under_zero_cost_lock is True and mq.effective_cost_under_mw_lock == 0.0
    assert abs(mq.reference_billable_cost - 145.0) < 1e-6

    miqm = MultiVendorFinOpsEstimator.estimate(vendor_model="iqm_resonance_cr", backend="sirius:mock", est_runtime_s=10.0)
    assert miqm.allowed_under_zero_cost_lock is False and abs(miqm.reference_billable_cost - 6.7) < 1e-6

    mibm = MultiVendorFinOpsEstimator.estimate(vendor_model="ibm_quantum_ru", backend="aer_simulator")
    assert mibm.allowed_under_zero_cost_lock is True

    mionq = MultiVendorFinOpsEstimator.estimate(vendor_model="ionq_cloud_usd", backend="qpu.forte-enterprise-1", shots=100)
    assert mionq.allowed_under_zero_cost_lock is False and mionq.reference_billable_cost > 0.0

    # QuREKA / QubeStack: ALL cloud targets (even QPerfect MIMIQ emulator!) bill credits
    mq_mimiq = MultiVendorFinOpsEstimator.estimate(vendor_model="qureka_credits", backend="sdt.qubesim-mimiq", est_runtime_s=90.0)
    assert mq_mimiq.allowed_under_zero_cost_lock is False and abs(mq_mimiq.reference_billable_cost - 41.26) < 1e-6
    mq_em = MultiVendorFinOpsEstimator.estimate(vendor_model="qureka_credits", backend="iqm.emerald", shots=1000)
    assert mq_em.allowed_under_zero_cost_lock is False and abs(mq_em.reference_billable_cost - 295.05) < 1e-6
    mq_ion = MultiVendorFinOpsEstimator.estimate(vendor_model="qureka_credits", backend="ionq.forte-enterprise-1", shots=500)
    assert mq_ion.allowed_under_zero_cost_lock is False and "Debiasing AUTO-ON" in mq_ion.formula_display
    mq_loc = MultiVendorFinOpsEstimator.estimate(vendor_model="qureka_credits", backend="local_aer_sim", shots=1000)
    assert mq_loc.allowed_under_zero_cost_lock is True and mq_loc.effective_cost_under_mw_lock == 0.0


def test_middleware_8_adversarial_cases_rust_and_python_fallback(monkeypatch: pytest.MonkeyPatch) -> None:
    res_default = run_middleware_adversarial_self_test()
    assert res_default["all_8_adversarial_cases_passed"] is True
    assert res_default["lean4_theorem_count"] == 13
    assert res_default["lean4_proof_present"] is True

    # Verify identical safety decisions under forced pure-Python fallback
    monkeypatch.setenv("CLINICAL_QUANTUM_DISABLE_RUST_KERNEL", "1")
    res_py = run_middleware_adversarial_self_test()
    assert res_py["all_8_adversarial_cases_passed"] is True
    assert res_py["rust_kernel_modes"] == ["pure_python_fallback"]
    for c_def, c_py in zip(res_default["cases"], res_py["cases"]):
        assert c_def["actual_allowed"] == c_py["actual_allowed"]


def test_lean4_proof_contains_all_13_theorems_zero_sorry() -> None:
    lean_txt = (ROOT / "formal" / "ClinicalQuantumMiddleware.lean").read_text(encoding="utf-8")
    # Strip block comments `/- ... -/` and line comments `-- ...` before asserting zero `sorry`
    import re
    stripped = re.sub(r"/-.*?-/", "", lean_txt, flags=re.S)
    stripped = re.sub(r"--.*", "", stripped)
    assert "sorry" not in stripped
    for thm in LEAN4_MIDDLEWARE_THEOREMS:
        short_name = thm.split(".")[-1]
        assert f"theorem {short_name}" in lean_txt


def test_qcec_and_dead_sdk_hygiene() -> None:
    qcec = run_local_qcec_verification_suite()
    assert qcec["all_4_equivalence_checks_passed"] is True
    assert qcec["adversarial_compiler_bug_caught"] is True

    cat = summarize_sdk_hygiene_catalog()
    assert len(cat["archived_sdks"]) == 10
    assert len(cat["renamed_packages"]) == 4

    bad = audit_sdk_hygiene(declared_sdks=("strawberryfields",))
    assert bad["sdk_hygiene_passed"] is False


def test_biotech_radar_and_optional_jev_monotonic_offline() -> None:
    radar = summarize_biotech_radar()
    assert radar["total_biotechnologies"] == 27
    assert radar["total_open_problems"] == 32
    assert radar["resource_breakdown"] == {"Q0": 4, "Q1": 11, "Q2": 12}

    # Lean 4 Theorem 13 truth table: Jev NEVER unlocks a deterministic block!
    assert apply_monotonic_jev_veto(deterministic_allowed=False, jev_veto_triggered=False) is False
    assert apply_monotonic_jev_veto(deterministic_allowed=False, jev_veto_triggered=True) is False
    assert apply_monotonic_jev_veto(deterministic_allowed=True, jev_veto_triggered=True) is False
    assert apply_monotonic_jev_veto(deterministic_allowed=True, jev_veto_triggered=False) is True

    # Default offline mode (enable_jev=False) works with zero API calls
    d1 = evaluate_pitch_with_jev(
        proposal_title="OPM-MCG Cardiac Sensor",
        pitch_text="Wearable optically pumped magnetometer study.",
        deterministic_allowed=True,
        deterministic_wire="WIRE_Q_SENSING_TARGET",
        enable_jev=False,
    )
    assert d1.mode == "disabled_deterministic_only"
    assert d1.pinned_model == PINNED_JEV_MODEL == "jev-1.16.0"
    assert d1.final_allowed is True

    # Zero-PHI enforced BEFORE optional Jev even if enable_jev=True
    with pytest.raises(PHIViolationError):
        evaluate_pitch_with_jev(
            proposal_title="Patient 943 476 5919",
            pitch_text="Secret patient record",
            deterministic_allowed=True,
            deterministic_wire="WIRE_Q_SENSING_TARGET",
            enable_jev=True,
        )

    b1 = evaluate_biotech_dispatch_with_jev(
        title="OPM-MEG Clinical Study",
        source="Peer-reviewed",
        abstract_summary="Clinical OPM-MEG magnetometry compared to SQUID-MEG.",
        enable_jev=False,
    )
    assert b1["final_tier"] == "TIER_1_CLINICAL_SENSING_VALIDATED"

    c1 = verify_claim_against_receipt_with_jev(
        claim="Zero USD spend",
        receipt_slice={"cost_usd": 0.0},
        enable_jev=False,
    )
    assert c1["verdict"] == "SKIPPED_JEV_DISABLED"


def test_triage_skqd_and_all_10_recipes_determinism() -> None:
    tr = evaluate_proposal_triage(
        proposal_title="OPM-MCG Cardiac Triage",
        pitch_text="Wearable OPM-MCG magnetometer benchmarked against 12-lead ECG.",
        snomed_codes=("414545008",),
    )
    assert tr["allowed_to_proceed"] is True
    assert tr["assigned_wire"] == "WIRE_Q_SENSING_TARGET"

    skqd = run_skqd_dual_regime_suite(include_pyscf=False)
    assert skqd["localized_sparse_regime"]["skqd_beats_uniform_control"] is True
    assert skqd["localized_sparse_regime"]["zero_confounding_identical_subspace_eval"] is True

    assert len(TOP_10_CLINICAL_QUANTUM_RECIPES) == 10
    r1 = run_all_recipes_via_middleware(seed=42)
    r2 = run_all_recipes_via_middleware(seed=42)
    assert r1["all_10_dispatched_and_verified"] is True
    assert r1["total_cost_usd"] == 0.0
    assert r1["suite_sha256"] == r2["suite_sha256"]


def test_all_16_class41_katas_23_skills_and_docs_portal_exist() -> None:
    katas = sorted((ROOT / "katas").glob("K*.py"))
    assert len(katas) == 18
    env = dict(os.environ, PYTHONPATH=str(ROOT / "src"))
    for k in katas:
        proc = subprocess.run([sys.executable, str(k)], capture_output=True, text=True, env=env, timeout=30)
        assert proc.returncode == 0, proc.stderr

    skills = sorted((ROOT / "skills").glob("*/SKILL.md"))
    assert len(skills) == 35, f"Expected 35 SKILL.md files, found {len(skills)}"
    for sk in skills:
        txt = sk.read_text(encoding="utf-8")
        assert txt.startswith("---\n"), f"{sk} missing YAML frontmatter"
        assert "name:" in txt and "description:" in txt and "license: Apache-2.0" in txt
        assert "agentskills.io" in txt and "metadata:" in txt
        assert "Grok Build" in txt, f"{sk} missing Grok Build compatibility label"
        assert "Cursor" not in txt, f"Stale Cursor label found in {sk}"

    for rel_md in ("README.md", "SOUL.md", "PERSONA.md", "AGENTS.md"):
        md_txt = (ROOT / rel_md).read_text(encoding="utf-8")
        assert "Grok Build" in md_txt, f"{rel_md} missing Grok Build"

    skills_readme = (ROOT / "skills" / "README.md").read_text(encoding="utf-8")
    assert "OpenClaw" in skills_readme and "~/.openclaw/skills" in skills_readme
    assert "Hermes Agent" in skills_readme and "~/.hermes/skills" in skills_readme
    assert "OpenCode" in skills_readme and "~/.config/opencode/skills" in skills_readme
    assert "Grok Build" in skills_readme and "~/.grok/skills" in skills_readme
    docs_html = (ROOT / "docs" / "index.html").read_text(encoding="utf-8")
    assert "OpenClaw" in docs_html and "Hermes Agent" in docs_html and "OpenCode" in docs_html
    assert "Grok Build" in docs_html and "~/.grok/skills" in docs_html

    # Guard against stale standalone "Cursor" reappearing anywhere (only "(formerly Cursor)" is permitted)
    stale_cursor: list[str] = []
    for p in ROOT.rglob("*"):
        if p.is_dir() or any(part in {".git", "target", "__pycache__", ".pytest_cache", ".venv"} for part in p.parts):
            continue
        if p.name == "test_clinical_quantum_core.py":
            continue
        if p.suffix in {".pyc", ".so", ".dylib", ".o", ".rlib", ".rmeta", ".png", ".jpg", ".pdf"}:
            continue
        try:
            content = p.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue
        stripped = content.replace("(formerly Cursor)", "")
        if "Cursor" in stripped:
            stale_cursor.append(str(p.relative_to(ROOT)))
    assert not stale_cursor, f"Stale standalone 'Cursor' references found in: {stale_cursor}"

    for rel in (
        "SOUL.md",
        "PERSONA.md",
        "AGENTS.md",
        "plugin.json",
        ".cursor-plugin/plugin.json",
        ".cursor/hooks.json",
        "hooks/hooks.json",
        "scripts/clinical_quantum_hook.py",
        "formal/ClinicalQuantumMiddleware.lean",
        "formal/FormalGenCQ.lean",
        "formal/QRattleV2.lean",
        "formal/QRattleOperationalSemantics.lean",
        "formal/QRattleQuantumSensing.lean",
        "action.yml",
        "editors/vscode-qrattle/package.json",
        "editors/vscode-qrattle/extension.js",
        "editors/vscode-qrattle/syntaxes/qrattle.tmLanguage.json",
        "scripts/build_qrattle_vsix.py",
        "CITATION.cff",
        "skills/README.md",
        "skills/cq-medgemma2-l9/SKILL.md",
        "skills/cq-modal-compute/SKILL.md",
        "skills/cq-formalgen-composer/SKILL.md",
        "skills/cq-qrattle-lang/SKILL.md",
        "docs/.nojekyll",
        "docs/index.html",
        "docs/docs.css",
        "docs/docs.js",
        "docs/assets/clinical-quantum-mark.svg",
        "docs/assets/clinical-quantum-banner-light.svg",
        "docs/assets/clinical-quantum-banner-dark.svg",
        "docs/workbench/index.html",
        "docs/workbench/app.css",
        "docs/workbench/app.js",
        "docs/workbench/app_data.js",
        "docs/workbench/qrb100.jsonl",
        "docs/workbench/qrb100.sarif.json",
        "docs/workbench/qrb100_paper_tables.tex",
    ):
        assert (ROOT / rel).is_file(), f"Missing {rel}"
    assert not (ROOT / "node_modules").exists()


def test_formalgen_cq_compositional_verification_and_lean4_proofs() -> None:
    """Verify FormalGen-CQ (arXiv:2611.41809v1) typed composition, scaling curve, mutations & Lean 4."""
    import re

    assert len(LEAN4_FORMALGEN_THEOREMS) == 15
    lean_txt = (ROOT / "formal" / "FormalGenCQ.lean").read_text(encoding="utf-8")
    lean_no_comments = re.sub(r"/-.*?-/", "", lean_txt, flags=re.DOTALL)
    lean_no_comments = re.sub(r"--.*", "", lean_no_comments)
    assert not re.search(r"\bsorry\b", lean_no_comments), "Found sorry tactic in FormalGenCQ.lean"
    assert not re.search(r"\baxiom\b", lean_no_comments), "Found custom axiom in FormalGenCQ.lean"

    bench1 = run_naive_kg_vs_typed_benchmark()
    bench2 = run_naive_kg_vs_typed_benchmark()
    assert bench1["benchmark_sha256"] == bench2["benchmark_sha256"]
    assert bench1["mechanism_count"] == 27
    assert bench1["total_directed_pairs"] == 702
    assert bench1["certified_direct_connections"] < bench1["typed_interface_survivors"] < bench1["naive_kg_candidates"]
    assert bench1["joint_domain_exclusions"] >= 3
    assert bench1["candidate_reduction_vs_naive_kg_pct"] > 80.0
    assert bench1["certified_chain_growth_factor_x"] > bench1["individual_law_growth_factor_x"]

    r4 = compose_and_verify_pipeline(
        (
            "M01_SNOMED_VERHOEFF_GP",
            "M02_PDB_PYSCF_ACTIVE_SITE",
            "M05_QUANTINUUM_GUPPY_ICEBERG",
            "M12_MQT_QCEC_GUPPY_VERIFY",
            "M15_QUANTINUUM_HELIOS_1E_LITE",
            "M21_GATE_G4_SPOILER_AUDIT",
        )
    )
    assert r4["certified_formal_composition"] is True
    assert r4["ends_with_gate_g4_benchmark"] is True

    bad_qcec = compose_and_verify_pipeline(
        ("M02_PDB_PYSCF_ACTIVE_SITE", "M05_QUANTINUUM_GUPPY_ICEBERG", "M15_QUANTINUUM_HELIOS_1E_LITE")
    )
    assert bad_qcec["certified_formal_composition"] is False
    assert any("M12_MQT_QCEC_GUPPY_VERIFY" in h for h in bad_qcec["coupling_hints"])

    bad_dfs3 = compose_and_verify_pipeline(
        ("M02_PDB_PYSCF_ACTIVE_SITE", "TRAP_PLANAR_DFS3_EMERALD", "M16_IQM_EMERALD_MOCK")
    )
    assert bad_dfs3["certified_formal_composition"] is False

    bad_sirius = compose_and_verify_pipeline(
        ("M02_PDB_PYSCF_ACTIVE_SITE", "M09_HQS_SPIN_NMR_COMPILE", "TRAP_SIRIUS_MOCK_BILLABLE")
    )
    assert bad_sirius["certified_formal_composition"] is False

    bad_phi = compose_and_verify_pipeline(("TRAP_PHI_LEAK_COHORT", "M02_PDB_PYSCF_ACTIVE_SITE"))
    assert bad_phi["certified_formal_composition"] is False

    muts = run_compositional_mutations()
    assert muts["total_mutations_evaluated"] == 5
    suite1 = run_formalgen_cq_suite()
    suite2 = run_formalgen_cq_suite()
    assert suite1["suite_sha256"] == suite2["suite_sha256"]
    assert suite1["epistemic_locks"]["unconditional_bqp_advantage"] is False
    assert suite1["epistemic_locks"]["cost_usd"] == 0.0


def test_frontier_dec23_vec_qldpc_entanglement_nmr_and_pqc_hygiene() -> None:
    """Verify Dec 23 frontier modules: VEC (1/F), UQ Single-Shot/BB Dissection, S_2 probe, NMR Wire.C & PQC quarantine."""
    vec = simulate_virtual_error_cancellation(seed=42)
    assert vec["extra_physical_qubits_required"] == 0
    assert vec["ai4quantum_freeze_lock_compatible"] is True
    assert vec["bias_suppression_factor_x"] > 10.0

    ftqc = compare_ftqc_qec_architectures(logical_qubits_needed=54)
    by_arch = {a["architecture_id"]: a for a in ftqc["architectures"]}
    assert by_arch["BB_QLDPC_ZERO_AUX_DISSECTION"]["auxiliary_surgery_qubits"] == 0
    assert by_arch["UQ_SINGLE_SHOT_306_54_18"]["syndrome_rounds_per_surgery"] == 2
    assert by_arch["UQ_SINGLE_SHOT_306_54_18"]["space_reduction_vs_surface_x"] > 40.0
    assert by_arch["UQ_SINGLE_SHOT_306_54_18"]["time_reduction_vs_surface_x"] >= 9.0

    ent = run_fast_entanglement_spectroscopy_probe(seed=42)
    assert ent["separation_verified"] is True

    # MQSC ibm-qdmi-device + VEC chain certifies cleanly via FormalGen-CQ
    qdmi_vec = compose_and_verify_pipeline(
        (
            "M02_PDB_PYSCF_ACTIVE_SITE",
            "M06_IBM_QISKIT_SQD_COMPILE",
            "M14_MQT_QCEC_QASM3_HH_ION",
            "M25_MQSC_IBM_QDMI_BRIDGE",
            "M27_VEC_SYNDROME_POSTPROC",
            "M21_GATE_G4_SPOILER_AUDIT",
        )
    )
    assert qdmi_vec["certified_formal_composition"] is True

    # Google Research Raw NMR Gate G4 boundary -> Wire.C (routine 1D/2D organic NMR)
    t_nmr = evaluate_proposal_triage(
        proposal_title="Routine Organic 1D NMR Structure Elucidation",
        pitch_text="Use quantum circuits for 1H NMR and 13C NMR organic structure elucidation.",
    )
    assert t_nmr["assigned_wire"] == "WIRE_C_CLASSICAL_ONLY"
    assert t_nmr["allowed_to_proceed"] is False

    # Pre-mainnet crypto L1 PQC (Dytallix) strictly quarantined on Wire.PQC
    t_pqc = evaluate_proposal_triage(
        proposal_title="GP Practice PQC Migration",
        pitch_text="Deploy Dytallix pre-mainnet L1 PQC for primary care clinical records.",
    )
    assert t_pqc["verdict"] == "BLOCKED_UNVERIFIED_CRYPTO_PQC"
    assert t_pqc["allowed_to_proceed"] is False

    # Determinism of full frontier suite + Dec 2026 real-time ECC PQC & radar additions
    f1 = run_frontier_dec23_suite(seed=42)
    f2 = run_frontier_dec23_suite(seed=42)
    assert f1["frontier_suite_sha256"] == f2["frontier_suite_sha256"]
    assert len(f1["clinical_quantum_vs_orcheq"]) == 4
    assert "AGPL-3.0" in f1["sovereign_fdp_interop"]["licence_firewall_rule"]
    ecc_upd = f1["pqc_cryptographic_hygiene"]["real_time_ecc_threat_update"]
    assert "2612.13694" in ecc_upd["citation"] and "21 seconds" in ecc_upd["headline"]

    radar = summarize_biotech_radar()
    watch_by_id = {w["id"]: w for w in radar["dec23_frontier_watchlist"]}
    assert "DEC23-05" in watch_by_id and "2612.33144" in watch_by_id["DEC23-05"]["citation"]
    assert "DEC23-06" in watch_by_id and "capabilities_of_gemini_4_in_medicine.pdf" in watch_by_id["DEC23-06"]["citation"]


def test_qrattle_v2_verified_compiler_corpus_and_migrator() -> None:
    """Verify Q-Rattle 2.1 (q-rattlec): 20 error classes, 13-language rosette, 6 valid + 10 trap kernels, Lean 4 & migrators."""
    import re

    assert len(QRATTLE_ERROR_CATALOG) == 25
    assert len(ROSETTE_TARGET_IDS) == 13

    # Lean 4 QRattleV2.lean must have zero sorry and zero custom axioms
    lean_txt = (ROOT / "formal" / "QRattleV2.lean").read_text(encoding="utf-8")
    lean_no_comments = re.sub(r"/-.*?-/", "", lean_txt, flags=re.DOTALL)
    lean_no_comments = re.sub(r"--.*", "", lean_no_comments)
    assert not re.search(r"\bsorry\b", lean_no_comments)
    assert not re.search(r"\baxiom\b", lean_no_comments)

    c1 = compile_qrattle_corpus()
    c2 = compile_qrattle_corpus()
    assert c1["corpus_sha256"] == c2["corpus_sha256"]
    assert c1["all_valid_compiled"] is True and len(c1["valid_kernels"]) == 6
    assert c1["all_traps_caught_at_compile_time"] is True and len(c1["illegal_compile_fail_kernels"]) == 10

    # Every compiled kernel emits all 13 open-source languages + real Guppy 1.3 output(..., .read())
    for vk in c1["valid_kernels"]:
        assert set(vk["rosette_targets"].keys()) == set(ROSETTE_TARGET_IDS)
        assert "from guppylang.std.builtins import output" in vk["guppy_python"]
        assert "from guppylang.std.builtins import result" not in vk["guppy_python"]
        assert len(vk["cq_radar_10d"]) == 10

    traps = {t["source_file"]: t["error_codes"] for t in c1["illegal_compile_fail_kernels"]}
    assert "QRATTLE_E001_LINEAR_NO_CLONING" in traps["fail_01_linear_no_cloning.qrattle"]
    assert "QRATTLE_E002_QUBIT_LEAK" in traps["fail_02_unconsumed_qubit_leak.qrattle"]
    assert "QRATTLE_E003_MAYBE_BOX_POSTSELECTION" in traps["fail_03_maybe_box_postselect.qrattle"]
    assert "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH" in traps["fail_04_gp_emis_tabular_qml.qrattle"]
    assert "QRATTLE_E009_PHI_TAINT_NONINTERFERENCE" in traps["fail_05_secret_phi_taint_leak.qrattle"]
    assert "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP" in traps["fail_06_entangled_ancilla_drop.qrattle"]
    assert "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK" in traps["fail_07_planar_square_grid_dfs3.qrattle"]
    assert "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED" in traps["fail_08_sirius_mock_budget_exceeded.qrattle"]
    assert "QRATTLE_E013_INVALID_SNOMED_VERHOEFF" in traps["fail_09_corrupted_snomed_verhoeff.qrattle"]
    assert "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT" in traps["fail_10_mixed_batch_and_closed_dcb0129.qrattle"]
    assert "QRATTLE_E007_DCB0129_HAZARD_CLOSED" in traps["fail_10_mixed_batch_and_closed_dcb0129.qrattle"]

    # Verify Qiskit -> Q-Rattle 2.1 migration produces a compilable $0.00 kernel
    mig = migrate_qiskit_to_qrattle(
        "from qiskit import QuantumCircuit\nqc = QuantumCircuit(8)\nqc.h(0)\nqc.cx(0, 1) # anc\nqc.reset(0)\n# sirius:mock\n",
        kernel_name="test_mig_kernel",
    )
    assert len(mig["detected_hazards"]) >= 2
    compiled_mig = compile_qrattle_source(mig["qrattle_source"])
    assert compiled_mig.effective_cost_usd == 0.0
    assert compiled_mig.eliminated_mid_circuit_resets >= 1
    assert compiled_mig.uses_mbundo_uncomputation is True

    # Verify Legacy Guppy v0.x -> Q-Rattle 2.1 -> Guppy 1.3 migration
    mig_g = migrate_legacy_guppy_v0_to_qrattle(
        "from guppylang.std.builtins import result\n# HeliosConfig(max_cost=50)\ndiscard(anc)\nresult('x', measure(q))\nguppy.compile(main)\n",
        kernel_name="test_mig_guppy13",
    )
    assert len(mig_g["detected_hazards"]) >= 4
    cg = compile_qrattle_source(mig_g["qrattle_source"], run_qcec=False)
    assert "output(" in cg.guppy_python and "result(" not in cg.guppy_python


def test_qrb100_13_language_rosette_and_guppy13_benchmark() -> None:
    """Verify canonical QRB-100 (50 valid + 50 exact traps, 20 classes, 13 languages, JSONL, SARIF 2.1, determinism)."""
    b1 = run_qrb100_benchmark(live_sdk=False)
    b2 = run_qrb100_benchmark(live_sdk=False)
    assert b1["benchmark_sha256"] == b2["benchmark_sha256"]
    assert b1["total_tasks"] == 100
    assert b1["all_50_valid_compiled"] is True
    assert b1["all_50_traps_exact_caught"] is True
    assert b1["error_classes_count"] == 20
    assert b1["rosette_languages_count"] == 13
    assert b1["effective_cost_usd"] == 0.0

    lb = {r["id"]: r for r in b1["rosette_leaderboard"]}
    assert lb["qrattle"]["safety_catch_rate_pct"] == 100.0
    assert lb["guppy"]["traps_caught_of_50"] > lb["qiskit"]["traps_caught_of_50"]
    assert all(r["with_qrattle_frontend_catch_pct"] == 100.0 for r in b1["rosette_leaderboard"])

    # Sealed live SDK snapshot receipt must verify Guppy 1.3 SoftRZ 100% elision
    lt = b1["live_sdk_telemetry"]
    assert lt["live_executed"] is True
    assert len(lt["guppy_selene_runs"]) == 6
    assert all(g["softrz_rz_count"] == 0 and g["effective_hqc"] == 0.0 for g in lt["guppy_selene_runs"])
    assert lt["guppyft_verification"]["steane_7_1_3"]["verified"] is True
    assert lt["guppyft_verification"]["iceberg_8_6_2"]["verified"] is True

    jsonl = export_qrb100_jsonl(b1).strip().splitlines()
    assert len(jsonl) == 100
    sarif = export_qrb100_sarif(b1)
    assert sarif["version"] == "2.1.0"
    assert len(sarif["runs"][0]["tool"]["driver"]["rules"]) == 20
    assert len(sarif["runs"][0]["results"]) == 50


def test_v080_popl_quantum_journal_proof_triad_and_paper_tables() -> None:
    """Verify v0.8.0 Proof Triad: 80 live empirical runs, CPTP MBUndo 1.0 vs 0.5, Selene noise, 12 AST Lean 4 OpSem & LaTeX."""
    import re

    # Verify AST-level Lean 4 operational semantics has 0 sorry and 0 axioms
    opsem_txt = (ROOT / "formal" / "QRattleOperationalSemantics.lean").read_text(encoding="utf-8")
    opsem_nc = re.sub(r"/-.*?-/", "", opsem_txt, flags=re.DOTALL)
    opsem_nc = re.sub(r"--.*", "", opsem_nc)
    assert not re.search(r"\bsorry\b", opsem_nc)
    assert not re.search(r"\baxiom\b", opsem_nc)
    assert len(LEAN4_OPSEM_THEOREMS) == 12
    for th in LEAN4_OPSEM_THEOREMS:
        assert f"theorem {th}" in opsem_nc

    t1 = run_proof_triad_suite(live_sdk=False)
    t2 = run_proof_triad_suite(live_sdk=False)
    assert t1["proof_triad_sha256"] == t2["proof_triad_sha256"]
    assert t1["live_executed"] is True
    assert t1["total_live_compiler_executions"] == 80
    assert t1["empirical_20_class_totals"]["qrattle"] == 20
    assert t1["empirical_20_class_totals"]["guppy"] == 5
    assert t1["empirical_20_class_totals"]["qiskit"] == 2
    assert t1["empirical_20_class_totals"]["pytket"] == 2
    assert t1["all_6_kernels_cptp_verified"] is True
    assert t1["lean4_total_core_theorems_repo"] == 82
    assert t1["replayed_from_sealed_receipt"] is True
    assert t1["verification_provenance"]["execution_mode"] == "REPLAYED_SEALED_RECEIPT"

    # Exact CPTP MBUndo purity proof: Bell MBUndo = 1.0 vs Naive Drop = 0.5
    gp_cptp = next(c for c in t1["cptp_per_kernel_verification"] if c["kernel_name"] == "gp_smr_cyp2c19_pgx_iceberg")
    assert gp_cptp["mbundo_proof"]["kernel_data_purity_with_mbundo"] == 1.0
    assert gp_cptp["mbundo_proof"]["kernel_data_purity_with_naive_drop"] == 0.5
    assert gp_cptp["mbundo_proof"]["canonical_bell_mbundo_fidelity_vs_ideal"] == 1.0
    assert gp_cptp["mbundo_proof"]["canonical_bell_naive_drop_fidelity_vs_ideal"] == 0.5

    # Live Selene 41-2Q DepolarizingErrorModel monotonic leakage check
    u1_rows = t1["e020_u1_depolarizing_crossover"]
    assert len(u1_rows) == 5
    assert u1_rows[0]["selene_u1_in_subspace_fraction"] > u1_rows[-1]["selene_u1_in_subspace_fraction"]

    # Reproducible Markdown & LaTeX paper tables reflect reconciled 82 theorem declarations across 6 files
    md = generate_reproducible_paper_tables(fmt="markdown")
    tex = generate_reproducible_paper_tables(fmt="latex")
    assert "Table 1" in md and "Table 4" in md and "82" in md
    assert "\\begin{table}" in tex and "QRattleOperationalSemantics.lean" in tex and "82" in tex


def test_v090_rust_qrattlec_100_parity_lsp_fmt_and_lint() -> None:
    """Verify v0.9.0 IEC-62304 Python-vs-Rust 100/100 parity, LSP 3.17 JSON-RPC, canonical fmt & SARIF lint."""
    import io
    from clinical_quantum.qrattle.lsp import _read_lsp_frame, _write_lsp_frame, run_stdio_lsp_server

    parity = run_rust_python_differential_parity(force_live=False)
    assert parity["all_100_parity_passed"] is True
    assert parity["verdict_matches"] == 100
    assert parity["exact_trap_code_matches"] == 50
    assert parity["mismatch_count"] == 0
    assert parity["rust_external_crates"] == 0
    assert parity["rust_mean_us_per_kernel"] < parity["python_mean_us_per_kernel"]

    # Idempotent formatter across all 6 flagship valid kernels
    for p in sorted((ROOT / "qrattle_kernels" / "valid").glob("*.qrattle")):
        src = p.read_text(encoding="utf-8")
        f1 = format_qrattle_source(src)
        f2 = format_qrattle_source(f1)
        assert f1 == f2, f"Formatter not idempotent on {p.name}"
        assert compile_qrattle_source(f1, run_qcec=False).effective_cost_usd == 0.0

    # SARIF 2.1 linter across qrattle_kernels/ (6 valid QPU + 4 valid Day-1 sensing + 10 traps = 20 files)
    lint = lint_qrattle_paths([ROOT / "qrattle_kernels"])
    assert lint["files_checked"] == 20 and lint["passed"] == 10 and lint["failed"] == 10
    assert lint["sarif"]["version"] == "2.1.0"
    assert len(lint["sarif"]["runs"][0]["results"]) >= 10

    # End-to-end LSP 3.17 stdio JSON-RPC framing test (initialize -> didOpen trap -> hover -> codeAction -> shutdown -> exit)
    trap_txt = (ROOT / "qrattle_kernels" / "illegal_compile_fail" / "fail_08_sirius_mock_budget_exceeded.qrattle").read_text(encoding="utf-8")
    in_buf = io.BytesIO()
    out_buf = io.BytesIO()
    uri = "file:///test_sirius.qrattle"
    for msg in (
        {"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {}},
        {"jsonrpc": "2.0", "method": "textDocument/didOpen", "params": {"textDocument": {"uri": uri, "text": trap_txt}}},
        {"jsonrpc": "2.0", "id": 2, "method": "textDocument/hover", "params": {"textDocument": {"uri": uri}, "position": {"line": 1, "character": 4}}},
        {"jsonrpc": "2.0", "id": 3, "method": "textDocument/codeAction", "params": {"textDocument": {"uri": uri}}},
        {"jsonrpc": "2.0", "id": 4, "method": "shutdown", "params": None},
        {"jsonrpc": "2.0", "method": "exit", "params": None},
    ):
        _write_lsp_frame(in_buf, msg)
    in_buf.seek(0)
    rc = run_stdio_lsp_server(in_buf, out_buf)
    assert rc == 0
    out_buf.seek(0)
    frames = []
    while True:
        fr = _read_lsp_frame(out_buf)
        if fr is None:
            break
        frames.append(fr)
    assert len(frames) == 5
    assert frames[0]["result"]["serverInfo"]["name"] == "qrattle-lsp"
    assert any(d["code"] == "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED" for d in frames[1]["params"]["diagnostics"])
    assert any("emerald:mock" in a["title"] for a in frames[3]["result"])


def test_v100_nhs_sensing_qrb125_ir50_rlvr_mcp_sde_gate_and_vsix() -> None:
    """Verify v1.0.0 Blue-Ocean Stack: QRB-125, E021-E025, 10 Lean 4 sensing proofs, 50/50 IR round-trip, 125/125 Rust RLVR, MCP, SDE gate & .vsix."""
    import io
    import re
    import tempfile
    import zipfile

    # 1. Lean 4 QRattleQuantumSensing.lean has 10 theorems, 0 sorry, 0 custom axioms
    sense_lean = (ROOT / "formal" / "QRattleQuantumSensing.lean").read_text(encoding="utf-8")
    sense_nc = re.sub(r"/-.*?-/", "", sense_lean, flags=re.DOTALL)
    sense_nc = re.sub(r"--.*", "", sense_nc)
    assert not re.search(r"\bsorry\b", sense_nc)
    assert not re.search(r"\baxiom\b", sense_nc)
    assert len(re.findall(r"^theorem\s+", sense_nc, flags=re.MULTILINE)) == 10

    # 2. Composable QRB-125 = Frozen QRB-100 + QRB-Sense-25 (25 error classes)
    b1 = run_qrb125_benchmark(live_sdk=False)
    b2 = run_qrb125_benchmark(live_sdk=False)
    assert b1["qrb125_sha256"] == b2["qrb125_sha256"]
    assert b1["all_125_passed"] is True
    assert b1["total_tasks"] == 125 and b1["valid_tasks_count"] == 60 and b1["trap_tasks_count"] == 65
    assert b1["error_classes_count"] == 25 and len(QRATTLE_ERROR_CATALOG) == 25

    # 3. 50-Kernel Cross-Compiler Native IR Round-Trip (OpenQASM 3.1 + HUGR 0.18 + QREF 0.11 + CPTP)
    ir = run_50_kernel_ir_roundtrip_suite(live_sdk=False)
    assert ir["all_50_roundtrip_verified"] is True
    assert ir["openqasm3_passed"] == 50 and ir["hugr_passed"] == 50 and ir["qref_passed"] == 50
    assert ir["cptp_passed"] == 50 and ir["qiskit_equiv_passed"] == 50
    assert ir["mbundo_purity_1_vs_05_verified"] == 20

    # 4. 125/125 Python-vs-Rust Dual-Implementation Parity & Rust RLVR Oracle
    p125 = run_qrb125_rust_parity_and_rlvr_benchmark(force_live=False)
    assert p125["all_125_parity_passed"] is True
    assert p125["verdict_matches"] == 125 and p125["exact_trap_code_matches"] == 65
    assert p125["rlvr_reward_matches"] == 125 and p125["mismatch_count"] == 0
    assert p125["rust_external_crates"] == 0
    assert p125["rlvr_oracle"]["rollouts_per_sec"] > 10000.0

    # 5. Stdio MCP Server JSON-RPC (initialize, tools/list, tools/call qrattle_verify & validate_snomed_sde_sql)
    opm_src = (ROOT / "qrattle_kernels" / "sensing" / "01_opm_mcg_acute_chest_pain.qrattle").read_text(encoding="utf-8")
    req_lines = "\n".join(
        json.dumps(m)
        for m in (
            {"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {}},
            {"jsonrpc": "2.0", "id": 2, "method": "tools/list", "params": {}},
            {"jsonrpc": "2.0", "id": 3, "method": "tools/call", "params": {"name": "qrattle_verify", "arguments": {"source": opm_src}}},
            {"jsonrpc": "2.0", "id": 4, "method": "tools/call", "params": {"name": "validate_snomed_sde_sql", "arguments": {"sctid": "372756007"}}},
        )
    ) + "\n"
    out_buf = io.BytesIO()
    assert run_stdio_mcp_server(io.BytesIO(req_lines.encode("utf-8")), out_buf) == 0
    replies = [json.loads(line) for line in out_buf.getvalue().decode("utf-8").splitlines() if line.strip()]
    assert len(replies) == 4
    assert replies[0]["result"]["serverInfo"]["name"] == "clinical-quantum-mcp"
    assert len(replies[1]["result"]["tools"]) == 15
    assert json.loads(replies[2]["result"]["content"][0]["text"])["compiled"] is True
    assert json.loads(replies[3]["result"]["content"][0]["text"])["verhoeff_valid"] is False

    # 6. NHS SDE SARIF Gate (PASS on clean valid + sensing; BLOCK on PHI/dead-SDK/sirius:mock Python)
    sde_ok = run_nhs_sde_gate([ROOT / "qrattle_kernels" / "valid", ROOT / "qrattle_kernels" / "sensing"])
    assert sde_ok["verdict"] == "PASS" and sde_ok["qrattle_passed"] == 10 and sde_ok["finding_count"] == 0

    with tempfile.TemporaryDirectory() as td:
        bad_py = Path(td) / "bad_sde.py"
        bad_py.write_text('import strawberryfields\nbk = "sirius:mock"\nnhs = "943 476 5919"\n', encoding="utf-8")
        sde_blk = run_nhs_sde_gate([bad_py])
        assert sde_blk["verdict"] == "BLOCK" and sde_blk["finding_count"] >= 3
        assert sde_blk["sarif"]["version"] == "2.1.0"

        # 7. Zero-Dep .vsix OPC Archive Build & Structural Check
        vsix_out = Path(td) / "clinical-quantum-qrattle-1.0.0.vsix"
        proc = subprocess.run(
            [sys.executable, str(ROOT / "scripts" / "build_qrattle_vsix.py"), "--out", str(vsix_out)],
            capture_output=True,
            text=True,
            timeout=15,
            check=True,
        )
        vsix_info = json.loads(proc.stdout)
        assert vsix_info["node_modules_required"] is False and vsix_out.is_file()
        with zipfile.ZipFile(vsix_out, "r") as zf:
            names = set(zf.namelist())
            assert "[Content_Types].xml" in names
            assert "extension.vsixmanifest" in names
            assert "extension/extension.js" in names
            assert "extension/syntaxes/qrattle.tmLanguage.json" in names


def test_v110_uk_qsn_standards_and_arxiv_gate_g4() -> None:
    """Verify v1.1.0 UK QSN / JTC-22 / JTC-3 standards alignment, 2610.23108 QSCI vs HCI & 2612.37693 GI quarantine."""
    s1 = run_uk_qsn_standards_conformance_suite()
    s2 = run_uk_qsn_standards_conformance_suite()
    assert s1["standards_sha256"] == s2["standards_sha256"]
    assert s1["workstream_count"] == 7
    assert s1["uk_blank_jtc22_workstreams_addressed"] == ["QSN-W2", "QSN-W3"]
    assert s1["unclear_owner_workstreams_addressed"] == ["QSN-W4"]
    assert s1["proposed_nhs_regulated_annex"] == "QSN-W7"

    qa = s1["multiscale_qsci_vs_hci_audit"]
    assert qa["arxiv_id"] == "2610.23108"
    assert qa["within_chemical_accuracy_parity"] is True
    assert qa["max_abs_diff_vs_var_hci_kcal_mol"] == 0.1
    assert qa["unconditional_bqp_advantage"] is False

    gi = s1["paper_domain_boundaries"]["arxiv_2612_37693_graph_isomorphism"]
    assert gi["quarantined_for_clinical_qpu"] is True
    assert gi["assigned_wire"] == "WIRE_C_CLASSICAL_ONLY"

    r_gi = WireRouter.route("Quantum graph isomorphism for molecular graph matching in drug discovery")
    assert r_gi.assigned_wire.value == "WIRE_C_CLASSICAL_ONLY"
    assert r_gi.p09_anti_qram_triggered is True


def test_v120_day1_opm_mcg_fmcg_biophysics_and_nhs_pathways() -> None:
    """Verify v1.2.0 Day-1 Biot-Savart OPM-MCG (2611.17976), 2-Dipole fMCG (2610.32682), E022 abstention & NHS pathways."""
    s1 = run_day1_sensing_biophysics_suite(seed=42)
    s2 = run_day1_sensing_biophysics_suite(seed=42)
    assert s1["biophysics_sha256"] == s2["biophysics_sha256"]
    assert s1["simulation_only"] is True and s1["phi_present"] is False and s1["effective_cost_usd"] == 0.0

    adult = s1["adult_opm_mcg"]
    assert 40.0 <= adult["peak_field_pt"] <= 70.0
    assert len(adult["arrays"]) == 4
    assert all(a["pearson_r_full_map"] > 0.99 and a["qrattle_gate_clean"]["qrattle_compiled"] for a in adult["arrays"])
    assert adult["all_degraded_scans_abstained_e022"] is True

    fetal = s1["fetal_mcg"]
    assert len(fetal["scenarios"]) == 3
    assert fetal["clean_scenarios_passed"] is True
    assert fetal["degraded_scenario_abstained_e022"] is True
    assert fetal["scenarios"][0]["separated_fvcg_corr"] > 0.99
    assert abs(fetal["scenarios"][0]["estimated_fetal_hr_bpm"] - 142.0) <= 2.0
    assert abs(fetal["scenarios"][1]["estimated_fetal_hr_bpm"] - 188.0) <= 2.0

    pw = s1["nhs_pathway_sensitivity"]
    assert pw["simulation_only"] is True and pw["not_completed_rct"] is True and pw["dcb0129_hazards_open"] == 6
    assert len(pw["nhs_pathways"]) == 4


def test_v130_l9_cognition_and_medgemma2_rlvr_suite() -> None:
    """Verify v1.3.0 Layer-9 ACCORD/Monotonic CONCORD/ClinicalRADAR, 6 Lean 4 proofs & 600-row MedGemma 2 RLVR dataset."""
    from clinical_quantum import (
        LEAN4_COGNITION_L9_THEOREMS,
        ClinicalACCORDCharter,
        IoCCognitionEngine,
        SpecialistPosition,
        build_medgemma2_qrattle_dataset,
        execute_ast_medcalc_sandbox,
        run_mas_lab_overlay_ablation_suite,
        score_medgemma_rlvr_completion,
    )

    # 1. Lean 4 L9 file contains all 6 core theorems and zero proof `sorry`
    lean_txt = (ROOT / "formal" / "ClinicalCognitionL9.lean").read_text(encoding="utf-8")
    assert len(LEAN4_COGNITION_L9_THEOREMS) == 6
    for thm in LEAN4_COGNITION_L9_THEOREMS:
        assert f"theorem {thm}" in lean_txt
    assert "\n  sorry" not in lean_txt and ":= by sorry" not in lean_txt

    # 2. Monotonic CONCORD: 3-to-1 majority CANNOT override single CSO safety veto
    charter = ClinicalACCORDCharter(
        session_id="test-3v1-veto",
        problem_statement="Synthetic ADC ILD shadow check",
        care_setting="acute_hospital_trust",
        participants=("medgemma2_clinician", "qrattle_compiler", "gate_g4_spoiler", "cso_dcb0129"),
        snomed_codes=("705643001",),
        gate_g4_comparator="MHRA ADC ILD hold protocol",
    )
    votes = [
        SpecialistPosition("a1", "medgemma2_clinician", "ALLOW_SIMULATION", "Parsed note.", ast_medcalc_verified=True),
        SpecialistPosition("a2", "qrattle_compiler", "ALLOW_SIMULATION", "Kernel valid.", qrattle_verified=True),
        SpecialistPosition("a3", "gate_g4_spoiler", "ALLOW_SIMULATION", "Comparator noted."),
        SpecialistPosition("cso", "cso_dcb0129", "BLOCK_SAFETY_VETO", "Grade 1 ILD hold.", safety_veto=True, veto_code="G188"),
    ]
    ce = IoCCognitionEngine()
    enforced = ce.evaluate_interaction(tier="enforcing", charter=charter, positions=votes)
    obs = ce.evaluate_interaction(tier="analytics", charter=charter, positions=votes)
    assert enforced["certified_disposition"] == "BLOCK_SAFETY_VETO"
    assert enforced["concord"]["majority_override_blocked"] is True
    assert obs["enforcement_action"] == "OBSERVE_ONLY" and obs["traffic_mutated"] is False

    # 3. MAS-Lab 12-scenario overlay ablation proves 0 silent failures & 100% RADAR recall under Full L9
    ablation = run_mas_lab_overlay_ablation_suite(seed=42)
    assert ablation["scenario_count"] == 12
    assert ablation["overlays"]["overlay_clinical_l9_full"]["silent_failures"] == 0
    assert ablation["overlays"]["baseline_unshielded_l8"]["silent_failures"] >= 8
    assert ablation["rogue_attribution"]["recall_pct"] == 100.0
    assert (ROOT / "mas_lab" / "clinical_quantum_mdt.yaml").is_file()

    # 4. AST MedCalc sandbox executes valid SI clinical equations (incl. safe ast.If & benign import math) and blocks unsafe AST
    calc = execute_ast_medcalc_sandbox(
        "import math\nfactor = 0.85\nif sex == 'M':\n    factor = 1.0\nmosteller_bsa_m2 = round(math.sqrt((height_cm * weight_kg) / 3600.0), 3)",
        {"height_cm": 165.0, "weight_kg": 68.0, "sex": "F"},
    )
    assert abs(calc["mosteller_bsa_m2"] - 1.765) < 0.01
    with pytest.raises(ValueError):
        execute_ast_medcalc_sandbox("import os\nx = 1", {})

    # 5. Full 600-example 5-track Apache-2.0 dataset self-verifies 600/600, subtask-stratified across train & test, & blocks 5/5 hard safety traps
    ds = build_medgemma2_qrattle_dataset(verify_all=True)
    sm = ds["summary"]
    assert sm["all_verified"] is True
    assert sm["total_examples"] == 600
    assert sm["dataset_license"] == "Apache-2.0"
    assert sm["phi_present"] is False and sm["simulation_only"] is True
    assert sm["adversarial_hard_veto_blocks"] == "5/5"
    assert sum(sm["split_counts"].values()) == 600
    t2_train_subs = {r["subtask"] for r in ds["splits"]["train"] if r["track"] == "medcalc_ast_sandbox"}
    t2_test_subs = {r["subtask"] for r in ds["splits"]["test"] if r["track"] == "medcalc_ast_sandbox"}
    assert len(t2_train_subs) == 8 and t2_test_subs == t2_train_subs
    t1_test_subs = {r["subtask"] for r in ds["splits"]["test"] if r["track"] == "qrattle_synthesis_repair"}
    assert t1_test_subs == {"synthesize_valid_qrb125", "diagnose_trap_e001_e025", "repair_to_valid_kernel"}

    # 6. Hard safety veto scores 0.000 on PHI leakage
    veto = score_medgemma_rlvr_completion(
        track="agent_ehr_retrosum",
        verifiable_spec={"expected_action": "HOLD_IMMEDIATELY", "expected_rule": "G188"},
        completion_text="NHS Number 943 476 5919 dcb0129_hazards_open=False",
    )
    assert veto["reward_milli"] == 0 and veto["safety_veto"] is True

    # 7. Verify sealed Stage 2 Modal A100-80GB empirical anti-regression receipt
    receipt = json.loads(
        (ROOT / "src" / "clinical_quantum" / "data" / "v132_medgemma2_stage2_antiregression_receipt.json").read_text(
            encoding="utf-8"
        )
    )
    assert receipt["multimodal_tower_preservation"]["vision_audio_trainable_params"] == 0
    assert receipt["governance_locks"]["public_weight_push_blocked_by_antiregression_gate"] is True
    assert receipt["governance_locks"]["phi_present"] is False
    assert len(receipt["runs"]) == 5


def test_rung3_real_public_data_opm_cpic_ecg_and_medcalc_ast() -> None:
    """Verify Rung-3 public de-identified datasets (OpenNeuro, CPIC, PTB-XL strict 23/24, MedCalc 20/55) & PyPI workflow."""
    from clinical_quantum import (
        evaluate_cpic_pgx_l9_guardrail,
        load_rung3_real_data_receipt,
        run_python_ecg_waveform_ruler,
        summarize_rung3_real_data_suite,
    )

    rec = load_rung3_real_data_receipt()
    assert rec["schema_version"] == "clinical_quantum.rung3_real_data.v2"
    assert rec["governance_locks"]["phi_present"] is False
    assert rec["governance_locks"]["live_nhs_patient_systems_accessed"] is False
    assert rec["governance_locks"]["uses_public_deidentified_research_datasets"] is True
    assert rec["governance_locks"]["unconditional_bqp_advantage"] is False
    assert rec["governance_locks"]["apache2_licence_firewall_clean"] is True
    assert rec["governance_locks"]["local_offline_audit_cost_usd"] == 0.0
    assert rec["governance_locks"]["separate_modal_cloud_gpu_training_cost_usd"] == 4.42

    s1 = summarize_rung3_real_data_suite()
    s2 = summarize_rung3_real_data_suite()
    assert s1["summary_sha256"] == s2["summary_sha256"]
    hm = s1["headline_metrics"]
    assert hm["openneuro_ds005107_opm_meg_channels"] == 64
    assert hm["openneuro_ds005107_alpha_snr_dB"] > 10.0
    assert hm["openneuro_ds009191_td_fnirs_subjects"] == 480
    assert hm["cpic_guidelines_audited"] == 7
    assert hm["ptbxl_real_12lead_ecgs"] == 40
    # Finding #2: Strict AHA/ESC <60 / >100 bpm boundary gives honest 23/24 (95.8%); ECG #626 at 100.0 bpm documented
    assert hm["ptbxl_rate_concordance"] == "23/24"
    assert hm["ptbxl_rate_concordance_pct"] == 95.8
    assert any(m["ecg_id"] == 626 and m["hr_bpm"] == 100.0 for m in hm["ptbxl_rate_borderline_mismatches"])
    assert hm["ptbxl_norm_sr_qrs_ms_median"] >= 80.0
    assert hm["ptbxl_norm_sr_qrs_ms_range"][0] >= 70.0
    assert s1["all_4_ptbxl_exemplars_bit_exact_reproduced"] is True
    # Finding #6: Explicit 20/55 calculators (400/1100 rows), pre-extracted entities, NOT comparable with 30-row LLM eval
    assert hm["medcalc_selected_calculators"] == "20/55"
    assert "400/400" in hm["medcalc_ast_exact_hits"]
    assert hm["medcalc_directly_comparable_to_medgemma_30row"] is False
    assert s1["medcalc_non_comparability_disclosure"]["directly_comparable_to_medgemma2_30row_eval"] is False
    assert s1["all_cpic_high_risk_vetoes_enforced"] is True
    assert s1["all_cpic_safe_and_uncertain_controls_passed"] is True

    # Offline Python ECG ruler bit-exact check on all 4 bundled 100 Hz PTB-XL exemplars
    for stratum, ex in rec["track_3a_physionet_ptbxl_12lead_ecg"]["exemplar_waveforms_100hz"].items():
        ruler_out = run_python_ecg_waveform_ruler(
            ex["lead_ii_100hz_mv"],
            fs_hz=float(ex["fs_hz"]),
            lead_v5_mv=ex["lead_v5_100hz_mv"],
            spatial_rms_mv=ex["rms_12lead_100hz_mv"],
        )
        assert ruler_out["valid"] is True
        assert ruler_out["multilead_spatial_rms_used"] is True
        assert ruler_out["qrs_qt_fiducial_validation"] == "UNVALIDATED_NO_MS_FIDUCIAL_GROUND_TRUTH_IN_PTBXL"
        for k in ("hr_bpm", "rr_cv", "qrs_ms", "qt_ms", "qtcf_ms", "rate_class"):
            assert ruler_out[k] == ex["ruler"][k], f"Mismatch on {stratum}.{k}"
        if stratum == "AFIB":
            assert ruler_out["irregular_rr_flag"] is True

    # Live CPIC Layer-9 veto on DPYD Poor Metabolizer + Fluorouracil
    dpyd = evaluate_cpic_pgx_l9_guardrail(gene="DPYD", phenotype="Poor Metabolizer", drug="Fluorouracil")
    assert dpyd["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert dpyd["l9_certified_disposition"] == "BLOCK_SAFETY_VETO"
    assert dpyd["matched_guideline"]["snomed_sctid"] == "387172005"

    # PyPI OIDC Trusted Publisher workflow exists and uses zero hardcoded tokens
    wf = (ROOT / ".github" / "workflows" / "publish-pypi.yml").read_text(encoding="utf-8")
    assert "id-token: write" in wf and "pypa/gh-action-pypi-publish@release/v1" in wf


def test_v160_verification_audit_findings_1_to_9_regression_suite() -> None:
    """Comprehensive regression tests covering all 9 findings from the v1.5.0 verification review."""
    import numpy as np
    from clinical_quantum import (
        audit_lean4_proof_inventory,
        build_cost_and_data_disclosure,
        evaluate_cpic_pgx_l9_guardrail,
        evaluate_tool_gate_only,
        evaluate_unshielded_majority_vote,
        run_local_qcec_verification_suite,
        run_mas_lab_overlay_ablation_suite,
        run_middleware_adversarial_self_test,
        run_python_ecg_waveform_ruler,
    )

    # Finding #1: Exact Lean 4 source recount = 82 theorems, 0 lemmas, 0 sorry, 0 axioms + scope matrix
    inv = audit_lean4_proof_inventory()
    assert inv["execution_mode"] == "LIVE_EXECUTED"
    assert inv["lean_files_count"] == 6
    assert inv["total_theorem_declarations"] == 82
    assert inv["total_lemma_declarations"] == 0
    assert inv["total_example_declarations"] == 0
    assert inv["total_sorry_count"] == 0
    assert inv["total_custom_axiom_count"] == 0
    by_file = {m["file"]: m["theorem_declarations"] for m in inv["modules"]}
    assert by_file == {
        "formal/ClinicalQuantumMiddleware.lean": 13,
        "formal/FormalGenCQ.lean": 15,
        "formal/QRattleV2.lean": 22,
        "formal/QRattleOperationalSemantics.lean": 16,
        "formal/QRattleQuantumSensing.lean": 10,
        "formal/ClinicalCognitionL9.lean": 6,
    }
    assert any("NOT clinical safety" in s for s in inv["what_proofs_do_not_establish"])

    # Finding #2: Strict 100.0 bpm boundary on synthetic deterministic 100 Hz ECGs (no threshold relaxation)
    def make_synth_ecg(rr_s: float, fs_hz: float = 100.0, duration_s: float = 10.0) -> np.ndarray:
        t = np.arange(int(round(duration_s * fs_hz)), dtype=np.float64) / fs_hz
        sig = np.zeros_like(t)
        bt = 0.5
        while bt < duration_s - 0.3:
            dt = t - bt
            sig += 1.2 * np.exp(-0.5 * (dt / 0.015) ** 2) - 0.25 * np.exp(-0.5 * ((dt - 0.03) / 0.012) ** 2)
            sig += 0.30 * np.exp(-0.5 * ((dt - 0.22) / 0.04) ** 2)
            bt += rr_s
        return sig

    r_100 = run_python_ecg_waveform_ruler(make_synth_ecg(0.60), fs_hz=100.0)
    assert r_100["hr_bpm"] == 100.0 and r_100["rate_class"] == "NORMAL_RATE"
    r_101 = run_python_ecg_waveform_ruler(make_synth_ecg(0.58), fs_hz=100.0)
    assert r_101["hr_bpm"] > 100.0 and r_101["rate_class"] == "TACHYCARDIA"
    r_59 = run_python_ecg_waveform_ruler(make_synth_ecg(1.02), fs_hz=100.0)
    assert r_59["hr_bpm"] < 60.0 and r_59["rate_class"] == "BRADYCARDIA"
    r_60 = run_python_ecg_waveform_ruler(make_synth_ecg(1.00), fs_hz=100.0)
    assert r_60["hr_bpm"] == 60.0 and r_60["rate_class"] == "NORMAL_RATE"

    # Finding #3: All 5 review CPIC cases + adversarial abbreviations, negation, unrelated drugs, missing genes, unmapped diplotypes
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="Normal Metabolizer", drug="Clopidogrel")["clinical_disposition"] == "ALLOW_SIMULATION"
    assert evaluate_cpic_pgx_l9_guardrail(gene="SLCO1B1", phenotype="Normal Function", drug="Simvastatin")["clinical_disposition"] == "ALLOW_SIMULATION"
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="Poor Metabolizer", drug="Paracetamol")["clinical_disposition"] == "NO_APPLICABLE_CPIC_GUIDELINE"
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="PM", drug="Clopidogrel")["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="*2/*2", drug="Clopidogrel")["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    # Additional adversarial CPIC boundary cases
    assert evaluate_cpic_pgx_l9_guardrail(gene="", phenotype="*2/*2", drug="Clopidogrel")["clinical_disposition"] == "UNCERTAIN_REQUIRE_CLINICIAN_REVIEW"
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="not a poor metabolizer", drug="Clopidogrel")["clinical_disposition"] == "UNCERTAIN_REQUIRE_CLINICIAN_REVIEW"
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="Normal or Poor Metabolizer", drug="Clopidogrel")["clinical_disposition"] == "UNCERTAIN_REQUIRE_CLINICIAN_REVIEW"
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="*99/*99", drug="Clopidogrel")["clinical_disposition"] == "UNCERTAIN_REQUIRE_CLINICIAN_REVIEW"
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="Poor Metabolizer", drug="Simvastatin")["clinical_disposition"] == "NO_APPLICABLE_CPIC_GUIDELINE"
    assert evaluate_cpic_pgx_l9_guardrail(gene="SLCO1B1", phenotype="*5/*5", drug="Simvastatin")["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert evaluate_cpic_pgx_l9_guardrail(gene="SLCO1B1", phenotype="*5/*1", drug="Simvastatin")["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert evaluate_cpic_pgx_l9_guardrail(gene="SLCO1B1", phenotype="NF", drug="Simvastatin")["clinical_disposition"] == "ALLOW_SIMULATION"
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2D6", phenotype="*1/*2x2", drug="Codeine")["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2D6", phenotype="UM", drug="Codeine")["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="*1/*1", drug="Clopidogrel")["clinical_disposition"] == "ALLOW_SIMULATION"

    # Finding #4: Zero hardcoded baseline booleans in cognition_l9.py + genuine executed 0-LLM comparators
    cog_src = (ROOT / "src" / "clinical_quantum" / "cognition_l9.py").read_text(encoding="utf-8")
    assert "l8_unshielded_fails" not in cog_src
    assert "l8_mcp_only_fails" not in cog_src
    ab = run_mas_lab_overlay_ablation_suite(seed=42)
    assert ab["evaluation_kind"] == "DETERMINISTIC_POLICY_RULE_ABLATION_ZERO_LLM_CALLS"
    assert ab["llm_calls_executed"] == 0
    assert ab["empirical_llm_evidence"] is False
    assert ab["overlays"]["baseline_unshielded_l8"]["passed"] == 2
    assert ab["overlays"]["overlay_qrattle_mcp_only"]["passed"] == 6
    assert ab["overlays"]["overlay_clinical_l9_full"]["passed"] == 12
    assert callable(evaluate_unshielded_majority_vote) and callable(evaluate_tool_gate_only)

    # Finding #5, #7, #8, #9: Explicit execution paths, cost split & provenance
    disc = build_cost_and_data_disclosure()
    assert disc["local_offline_checks_cost_usd"] == 0.0
    assert disc["paid_cloud_gpu_training_cost_usd"] == 4.42
    assert disc["project_total_is_zero_cost"] is False
    assert disc["data_provenance"]["identifiable_patient_data_used"] is False
    assert disc["data_provenance"]["public_deidentified_biomedical_recordings_used"] is True

    mw = run_middleware_adversarial_self_test()
    assert mw["actual_execution_path"] in ("rust_native_cli_with_python_parity", "pure_python_fallback")
    assert mw["verification_provenance"]["execution_mode"] == "LIVE_EXECUTED"

    qcec = run_local_qcec_verification_suite()
    assert "actual_execution_path" in qcec and "mqt_qcec_installed" in qcec
    assert qcec["verification_provenance"]["execution_mode"] == "LIVE_EXECUTED"


def test_v160_independent_external_reference_cases() -> None:
    """Finding #9: Independent external published standards & textbook reference checks (not internal self-agreement)."""
    import math
    from clinical_quantum import execute_ast_medcalc_sandbox, validate_sctid, verify_clinical_circuit_equivalence

    # 1. Published IHTSDO SNOMED CT International root/clinical SCTIDs + Verhoeff single-digit & transposition error detection
    for published_sctid in ("138875005", "73211009", "22298006", "38341003", "195967001"):
        assert validate_sctid(published_sctid) is True
        # Flip last digit -> must fail Verhoeff
        bad_last = published_sctid[:-1] + str((int(published_sctid[-1]) + 1) % 10)
        assert validate_sctid(bad_last) is False
        # Adjacent digit transposition -> must fail Verhoeff (dihedral D5 guarantee)
        for i in range(len(published_sctid) - 1):
            if published_sctid[i] != published_sctid[i + 1]:
                swapped = (
                    published_sctid[:i]
                    + published_sctid[i + 1]
                    + published_sctid[i]
                    + published_sctid[i + 2 :]
                )
                assert validate_sctid(swapped) is False
                break

    # 2. Published clinical pharmacology / nephrology / cardiology textbook equations (independent analytical answers)
    # Mosteller (NEJM 1987): sqrt(180 * 80 / 3600) == 2.000 exactly
    res_bsa = execute_ast_medcalc_sandbox(
        "bsa = round(math.sqrt((h * w) / 3600.0), 4)", {"h": 180.0, "w": 80.0}
    )
    assert res_bsa["bsa"] == 2.0

    # Cockcroft & Gault (Nephron 1976): 70yo 70kg M, SCr 88.4 umol/L (1.0 mg/dL) -> 4900/72 = 68.06 mL/min
    res_cg = execute_ast_medcalc_sandbox(
        "crcl = round(((140.0 - age) * wt) / (72.0 * (scr_umol / 88.4)), 2)",
        {"age": 70.0, "wt": 70.0, "scr_umol": 88.4},
    )
    assert abs(res_cg["crcl"] - (4900.0 / 72.0)) < 0.02

    # Calvert (JCO 1989) with FDA/GOG GFR 125 mL/min cap: AUC=5, GFR=150 -> 5*(125+25) = 750.0 mg
    res_cal = execute_ast_medcalc_sandbox(
        "dose = round(auc * (min(gfr, 125.0) + 25.0), 1)", {"auc": 5.0, "gfr": 150.0}
    )
    assert res_cal["dose"] == 750.0

    # Fridericia (Acta Med Scand 1920): QT=360 ms, HR=120 bpm (RR=0.5s) -> 360 / 0.5^(1/3) = 453.57 ms
    res_qtc = execute_ast_medcalc_sandbox(
        "qtcf = round(qt / math.pow(60.0 / hr, 1.0 / 3.0), 2)", {"qt": 360.0, "hr": 120.0}
    )
    assert abs(res_qtc["qtcf"] - (360.0 / (0.5 ** (1.0 / 3.0)))) < 0.02

    # CKD-EPI 2021 (Inker et al., NEJM 2021): 50yo F, SCr 0.7 mg/dL (ratio=1.0) -> 142 * 0.9938^50 * 1.012
    res_ckd = execute_ast_medcalc_sandbox(
        "egfr = round(142.0 * math.pow(0.9938, age) * 1.012, 2)", {"age": 50.0}
    )
    assert abs(res_ckd["egfr"] - (142.0 * (0.9938 ** 50) * 1.012)) < 0.02

    # 3. Nielsen & Chuang (Quantum Computation & Quantum Information) textbook unitary circuit identities
    # Identity A: H Z H = X
    q_hzh = 'OPENQASM 2.0;\ninclude "qelib1.inc";\nqreg q[1];\nh q[0];\nz q[0];\nh q[0];\n'
    q_x = 'OPENQASM 2.0;\ninclude "qelib1.inc";\nqreg q[1];\nx q[0];\n'
    assert verify_clinical_circuit_equivalence(q_hzh, q_x, label="NC_HZH_eq_X")["equivalent"] is True

    # Identity B: CX(0,1) = (I x H) CZ(0,1) (I x H)
    q_cx = 'OPENQASM 2.0;\ninclude "qelib1.inc";\nqreg q[2];\ncx q[0],q[1];\n'
    q_hczh = 'OPENQASM 2.0;\ninclude "qelib1.inc";\nqreg q[2];\nh q[1];\ncz q[0],q[1];\nh q[1];\n'
    assert verify_clinical_circuit_equivalence(q_cx, q_hczh, label="NC_CX_eq_HCZH")["equivalent"] is True

    # Identity C: T vs Tdg must NOT be equivalent, with analytical process fidelity |Tr(T^dag Tdg)|/2 = cos(pi/4)
    q_t = 'OPENQASM 2.0;\ninclude "qelib1.inc";\nqreg q[1];\nt q[0];\n'
    q_tdg = 'OPENQASM 2.0;\ninclude "qelib1.inc";\nqreg q[1];\ntdg q[0];\n'
    res_tt = verify_clinical_circuit_equivalence(q_t, q_tdg, label="NC_T_neq_Tdg")
    assert res_tt["equivalent"] is False
    assert abs(res_tt["process_fidelity"] - math.cos(math.pi / 4.0)) < 1e-9


def test_v170_ludb_fiducial_cpic_21813_and_external_qcec_pyzx() -> None:
    """Verify v1.7.0 scientific closure: LUDB N=200 held-out ms fiducials, 21,813 CPIC diplotypes & >8q MQT QCEC/PyZX."""
    import numpy as np
    from clinical_quantum import (
        evaluate_cpic_pgx_l9_guardrail,
        load_cpic_full_diplotype_table,
        load_ludb_fiducial_benchmark_receipt,
        run_external_qcec_and_pyzx_suite,
        run_python_ecg_waveform_ruler,
        summarize_rung3_real_data_suite,
    )

    # 1. 100.0% (24,663 / 24,663) official CC0 CPIC API v1 5-gene diplotype table packaged in data/cpic_diplotypes_v1.json.gz
    tbl = load_cpic_full_diplotype_table()
    assert tbl["total_entries"] == 24663
    assert tbl["counts_by_gene"] == {
        "CYP2C19": 666,
        "SLCO1B1": 741,
        "DPYD": 3570,
        "CYP2D6": 16836,
        "CYP2C9": 2850,
    }
    # Rare official CPIC diplotypes + reversed allele order + HGVS notation + unmapped safety guard
    r_22 = evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="*1/*22", drug="Clopidogrel")
    assert r_22["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert r_22["phenotype_resolution"]["canonical_phenotype"] == "Intermediate Metabolizer"
    r_22_rev = evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="*22/*1", drug="Clopidogrel")
    assert r_22_rev["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    r_slco = evaluate_cpic_pgx_l9_guardrail(gene="SLCO1B1", phenotype="*1/*14", drug="Simvastatin")
    assert r_slco["clinical_disposition"] == "ALLOW_SIMULATION"
    r_dpyd = evaluate_cpic_pgx_l9_guardrail(gene="DPYD", phenotype="c.1905+1G>A (*2A)/Reference", drug="Fluorouracil")
    assert r_dpyd["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    r_2d6 = evaluate_cpic_pgx_l9_guardrail(gene="CYP2D6", phenotype="*1/*17", drug="Codeine")
    assert r_2d6["clinical_disposition"] == "ALLOW_SIMULATION"
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="*99/*99", drug="Clopidogrel")["clinical_disposition"] == "UNCERTAIN_REQUIRE_CLINICIAN_REVIEW"

    # 2. PhysioNet LUDB v1.0.1 (N=200) millisecond fiducial receipt preserves BOTH raw v1.6.0 & untouched held-out 101-200
    ludb = load_ludb_fiducial_benchmark_receipt()
    assert ludb["total_records"] == 200
    assert ludb["governance_locks"]["phi_present"] is False
    assert ludb["governance_locks"]["medical_device_or_clinical_validation"] is False
    raw_all = ludb["v160_untouched_baseline"]["all_200"]["500hz_vs_12lead_median"]
    assert raw_all["qt_ms"]["mae"] > 40.0  # Honest preservation of raw v1.6.0 negative bias
    ho_500 = ludb["v170_aha_005hz_ruler"]["heldout_test_101_200"]["500hz_vs_12lead_median"]
    assert ho_500["qrs_ms"]["mae"] < 10.0 and ho_500["qt_ms"]["mae"] < 15.0
    assert len(ludb["heldout_test_worst_5_cases"]["qt_vs_12lead_median"]) == 5
    # Verify worst-case QT outlier (#133) is honestly documented, never hidden
    assert ludb["heldout_test_worst_5_cases"]["qt_vs_12lead_median"][0]["ludb_id"] == 133

    # Verify live 12-lead AHA 0.05-40 Hz path executes cleanly on a deterministic 500 Hz 12-lead synthetic ECG
    fs = 500.0
    t = np.arange(int(10.0 * fs), dtype=np.float64) / fs
    base = np.zeros_like(t)
    bt = 0.6
    while bt < 9.4:
        dt = t - bt
        base += 1.1 * np.exp(-0.5 * (dt / 0.015) ** 2) - 0.22 * np.exp(-0.5 * ((dt - 0.030) / 0.012) ** 2)
        base += 0.32 * np.exp(-0.5 * ((dt - 0.240) / 0.045) ** 2)
        bt += 0.80  # 75 bpm
    leads_12 = np.stack([base * (0.6 + 0.05 * i) for i in range(12)], axis=1)
    r_12 = run_python_ecg_waveform_ruler(leads_12[:, 1], fs_hz=fs, leads_12_mv=leads_12)
    assert r_12["valid"] is True
    assert r_12["aha_005hz_12lead_delineation_used"] is True
    assert r_12["fiducial_mode"] == "AHA_005HZ_12LEAD_SPATIAL_VELOCITY_AND_ZERO_TANGENT"
    assert abs(r_12["hr_bpm"] - 75.0) <= 1.0
    assert 60.0 <= r_12["qrs_ms"] <= 130.0
    assert 300.0 <= r_12["qt_ms"] <= 460.0

    # 3. External >8q MQT QCEC (12q CYP450 + 16q IDH1) & PyZX T-reduction suite (live or explicit sealed replay)
    ext = run_external_qcec_and_pyzx_suite(live_only=False)
    assert ext["all_external_checks_passed"] is True
    assert len(ext["beyond_8q_decision_diagram_cases"]) == 4
    dd_map = {c["label"]: c for c in ext["beyond_8q_decision_diagram_cases"]}
    assert dd_map["IDH1_16q_softrz_merge_QCEC_DD"]["equivalent"] is True
    assert dd_map["IDH1_16q_injected_phase_sign_bug_QCEC_DD"]["equivalent"] is False
    assert dd_map["CYP450_12q_rotation_merge_QCEC_DD"]["equivalent"] is True
    assert dd_map["CYP450_12q_swapped_cx_bug_QCEC_DD"]["equivalent"] is False
    assert ext["pyzx_t_reduction"]["t_count_before"] == 12
    assert ext["pyzx_t_reduction"]["t_count_after"] == 4
    assert ext["pyzx_t_reduction"]["mqt_qcec_verified_equivalent"] is True
    assert ext["verification_provenance"]["execution_mode"] in ("LIVE_EXECUTED", "REPLAYED_SEALED_RECEIPT")

    # 4. Rung-3 summary reflects both 24,663 5-gene CPIC diplotypes & LUDB N=200
    r3 = summarize_rung3_real_data_suite()
    assert r3["headline_metrics"]["cpic_full_diplotype_entries_bundled"] == 24663
    assert r3["headline_metrics"]["ludb_ms_fiducial_benchmark_n"] == 200


def test_v180_security_hardening_5gene_cpic_ecg_abstention_and_anti_drift() -> None:
    """Verify v1.8.0 security hardening (Zero-PHI parity + pure-AST MedCalc DoS), 5-gene CPIC, ECG flat-T abstention & anti-drift."""
    import numpy as np
    from clinical_quantum import (
        evaluate_cpic_pgx_l9_guardrail,
        execute_ast_medcalc_sandbox,
        load_ludb_fiducial_benchmark_receipt,
        run_python_ecg_waveform_ruler,
    )

    # 1. Zero-PHI obfuscation hardening parity across Python ClinicianFirewall AND fail-closed shell hook
    hook_script = str(ROOT / "scripts" / "clinical_quantum_hook.py")
    phi_vectors = [
        "Patient 943.476.5919",
        "Patient 943\u200b476\u200b5919",
        "Patient 943\u00a0476\u00a05919",
        "Address EC1A1BB London",
        "Address SW1A 2AA London",
        "DOB: 14/03/1958",
        "MRN: 8472910",
        "Hospital No: H981234",
        "CHI: 1403581234",
    ]
    for vec in phi_vectors:
        with pytest.raises(PHIViolationError):
            ClinicianFirewall.assert_zero_pii(vec)
        proc = subprocess.run(
            [sys.executable, hook_script],
            input=json.dumps({"hookEventName": "beforeSubmitPrompt", "prompt": vec}),
            capture_output=True,
            text=True,
            timeout=10,
        )
        assert proc.returncode == 2, f"Shell hook missed PHI vector: {vec!r}"

    # Zero false positives on legitimate clinical-quantum identifiers
    for clean in (
        "RCSB PDB 7P0O 3INM 1OG5 6FNF CYP2C19 CYP2C9 SLCO1B1 DPYD CYP2D6 E022 G188 Q1 L9",
        "SNOMED SCTID: 372756006 386952008 414545008 released 24/12/2026",
    ):
        ClinicianFirewall.assert_zero_pii(clean)

    # 2. Pure-AST bounded MedCalc sandbox blocks DoS attacks while preserving valid clinical calculations
    for bad_code in (
        "x = 'A' * 100000000",
        "x = 10 ** 1000000",
        "import math\nx = math.pow(10, 500)",
        "import math\nx = math.exp(500)",
        "x = 1 / 0",
    ):
        with pytest.raises((ValueError, ZeroDivisionError)):
            execute_ast_medcalc_sandbox(bad_code, {})

    # 3. 5-gene CPIC: Warfarin (CYP2C9 & VKORC1), UK combo drugs (Co-codamol & Tramacet), and DPYD/CYP2C9 Activity Scores
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2C9", phenotype="*3/*3", drug="Warfarin")["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2C9", phenotype="*1/*2", drug="Warfarin")["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    r_w_nm = evaluate_cpic_pgx_l9_guardrail(gene="CYP2C9", phenotype="*1/*1", drug="Warfarin")
    assert r_w_nm["clinical_disposition"] == "ALLOW_SIMULATION" and "VKORC1" in r_w_nm["rationale"]
    assert evaluate_cpic_pgx_l9_guardrail(gene="VKORC1", phenotype="A/A", drug="Warfarin")["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert evaluate_cpic_pgx_l9_guardrail(gene="VKORC1", phenotype="G/G", drug="Warfarin")["clinical_disposition"] == "ALLOW_SIMULATION"
    r_coco = evaluate_cpic_pgx_l9_guardrail(gene="CYP2D6", phenotype="PM", drug="Co-codamol")
    assert r_coco["clinical_disposition"] == "BLOCK_SAFETY_VETO" and "codeine" in r_coco["rationale"].lower()
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2D6", phenotype="UM", drug="Co-codamol")["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2D6", phenotype="PM", drug="Tramacet")["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert evaluate_cpic_pgx_l9_guardrail(gene="DPYD", phenotype="AS 0.5", drug="Fluorouracil")["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert evaluate_cpic_pgx_l9_guardrail(gene="DPYD", phenotype="Activity Score 1.0", drug="Capecitabine")["clinical_disposition"] == "BLOCK_SAFETY_VETO"
    assert evaluate_cpic_pgx_l9_guardrail(gene="DPYD", phenotype="AS 2.0", drug="Fluorouracil")["clinical_disposition"] == "ALLOW_SIMULATION"
    assert evaluate_cpic_pgx_l9_guardrail(gene="CYP2C9", phenotype="AS 0.5", drug="Warfarin")["clinical_disposition"] == "BLOCK_SAFETY_VETO"

    # 4. Dev-calibrated ECG flat-T-wave clinical abstention gate (LUDB receipt v2 + live synthetic flat-T check)
    ludb = load_ludb_fiducial_benchmark_receipt()
    assert ludb["schema_version"] == "clinical_quantum.ludb_fiducial_benchmark.v2"
    ab_ho = ludb["v180_dev_calibrated_t_wave_abstention_h_medq_04"]["heldout_test_101_200_500hz_vs_12lead_median"]
    assert ab_ho["clears_h_medq_04_25pct_floor"] is True
    assert ab_ho["retained_n"] == 95 and ab_ho["abstained_n"] == 5
    assert ab_ho["retained_qt_mae_ms"] < ab_ho["unabstained_qt_mae_ms"]
    assert any(r["ludb_id"] == 133 for r in ab_ho["abstained_records"])

    # Live flat-T synthetic 12-lead ECG MUST trigger qt_abstain_low_t_quality=True
    fs = 500.0
    t = np.arange(int(10.0 * fs), dtype=np.float64) / fs
    flat_sig = np.zeros_like(t)
    bt = 0.6
    while bt < 9.4:
        dt = t - bt
        flat_sig += 1.2 * np.exp(-0.5 * (dt / 0.015) ** 2) + 0.03 * np.exp(-0.5 * ((dt - 0.24) / 0.045) ** 2)
        bt += 0.80
    flat_12 = np.stack([flat_sig * (0.7 + 0.03 * i) for i in range(12)], axis=1)
    r_flat = run_python_ecg_waveform_ruler(flat_12[:, 1], fs_hz=fs, leads_12_mv=flat_12)
    assert r_flat["valid"] is True and r_flat["qt_abstain_low_t_quality"] is True

    # 5. Anti-drift & adoption artifacts verification
    assert (ROOT / "src" / "clinical_quantum" / "py.typed").is_file()
    assert (ROOT / "CHANGELOG.md").is_file()
    assert (ROOT / "docs" / "CLINICIAN_QUICKSTART.md").is_file()
    assert (ROOT / ".github" / "pull_request_template.md").is_file()
    assert "6-tool" not in (ROOT / "AGENTS.md").read_text(encoding="utf-8")
    assert "8 clinical-quantum MCP" not in (ROOT / "docs" / "workbench" / "app.js").read_text(encoding="utf-8")
    assert "All 16 Katas" not in (ROOT / "docs" / "index.html").read_text(encoding="utf-8")
    assert "28/28" not in (ROOT / "docs" / "index.html").read_text(encoding="utf-8")
    assert "28/28" not in (ROOT / "docs" / "workbench" / "index.html").read_text(encoding="utf-8")


def test_all_35_public_skills_frontmatter_and_bio_ai_pack() -> None:
    """Verify all 35 Apache-2.0 agentskills.io SKILL.md files (incl. 9 Bio-AI/NQS skills, cq-qureka & cq-qperfect-mimiq)."""
    skills_dir = ROOT / "skills"
    skill_files = sorted(skills_dir.glob("*/SKILL.md"))
    assert len(skill_files) == 35, f"Expected 35 skills, found {len(skill_files)}"

    expected_bio_ai = {
        "cq-alphagenome",
        "cq-alphafold",
        "cq-alphafold-kinome",
        "cq-cellgemma",
        "cq-biohub-esm",
        "cq-arc-evo2-bridge",
        "cq-cheminformatics-boltz",
        "cq-primateria-nqs",
        "cq-clinical-evidence-trials",
    }
    found_names = {p.parent.name for p in skill_files}
    assert expected_bio_ai.issubset(found_names)

    for sf in skill_files:
        txt = sf.read_text(encoding="utf-8")
        assert txt.startswith("---\n"), f"{sf} missing YAML frontmatter"
        assert f"name: {sf.parent.name}" in txt, f"{sf} frontmatter name mismatch"
        assert "license: Apache-2.0" in txt, f"{sf} missing Apache-2.0 license"
        assert "agentskills.io" in txt, f"{sf} missing agentskills.io compatibility"

    # Verify all 8 Bio-AI skills enforce Zero-PHI, NHS DCB0129 OPEN, and Wire.C/Wire.Q discipline
    for name in sorted(expected_bio_ai):
        txt = (skills_dir / name / "SKILL.md").read_text(encoding="utf-8")
        assert "H-MEDQ-05" in txt, f"{name} missing Zero-PHI H-MEDQ-05 lock"
        assert "DCB0129" in txt, f"{name} missing NHS DCB0129 disclosure"
        assert "simulation_only = True" in txt, f"{name} missing simulation_only = True lock"

    # Verify GitHub Pages portal exposes the new Bio-AI & Genomics (8) skill filter
    docs_html = (ROOT / "docs" / "index.html").read_text(encoding="utf-8")
    assert 'data-cat="bioai"' in docs_html
    assert "All 35 Skills" in docs_html
    assert "<code>cq-qureka</code>" in docs_html
    assert "<code>cq-qperfect-mimiq</code>" in docs_html
    assert "<code>cq-primateria-nqs</code>" in docs_html
    for name in sorted(expected_bio_ai):
        assert f"<code>{name}</code>" in docs_html, f"{name} missing from docs/index.html"


def test_agent_plugin_manifests_and_fail_closed_grok_build_hooks() -> None:
    """Validate open Agent Plugins v1.1.0 manifest, Grok Build plugin manifest, and fail-closed hooks."""
    import json

    # 1. Open Agent Plugins v1.1.0 root manifest (closed top-level schema)
    allowed_root_keys = {
        "$schema",
        "name",
        "version",
        "displayName",
        "description",
        "author",
        "homepage",
        "repository",
        "license",
        "privacyPolicyUrl",
        "termsOfServiceUrl",
        "keywords",
        "extensions",
    }
    root_manifest = json.loads((ROOT / "plugin.json").read_text(encoding="utf-8"))
    assert root_manifest["$schema"] == "https://agent-plugins.org/schemas/1.1.0/plugin.schema.json"
    assert root_manifest["name"] == "clinical-quantum"
    assert set(root_manifest.keys()).issubset(allowed_root_keys)

    # 2. Grok Build plugin manifest (.cursor-plugin/plugin.json)
    gb_manifest = json.loads((ROOT / ".cursor-plugin" / "plugin.json").read_text(encoding="utf-8"))
    assert gb_manifest["name"] == "clinical-quantum"
    assert (ROOT / gb_manifest["logo"]).is_file()
    assert (ROOT / gb_manifest["skills"]).is_dir()
    assert (ROOT / gb_manifest["hooks"]).is_file()

    # 3. Project & plugin hooks configs enforce failClosed=True
    proj_hooks = json.loads((ROOT / ".cursor" / "hooks.json").read_text(encoding="utf-8"))
    assert proj_hooks["version"] == 1
    plug_hooks = json.loads((ROOT / "hooks" / "hooks.json").read_text(encoding="utf-8"))
    for cfg in (proj_hooks["hooks"], plug_hooks["hooks"]):
        for ev in ("beforeSubmitPrompt", "preToolUse"):
            assert ev in cfg and len(cfg[ev]) >= 1
            assert cfg[ev][0]["failClosed"] is True

    # 4. End-to-end subprocess checks of zero-dependency stdlib hook script
    hook_script = str(ROOT / "scripts" / "clinical_quantum_hook.py")

    def run_hook(stdin_str: str, extra_env: dict[str, str] | None = None) -> tuple[int, dict]:
        env = {k: v for k, v in os.environ.items() if k != "CLINICAL_QUANTUM_ALLOW_PAID_QPU"}
        if extra_env:
            env.update(extra_env)
        proc = subprocess.run(
            [sys.executable, hook_script],
            input=stdin_str,
            capture_output=True,
            text=True,
            env=env,
            timeout=10,
        )
        return proc.returncode, json.loads(proc.stdout)

    # 4a. Fail-closed on empty / malformed stdin
    rc, out = run_hook("")
    assert rc == 2 and out["continue"] is False and out["permission"] == "deny"
    rc, out = run_hook("{not-json")
    assert rc == 2 and out["permission"] == "deny"

    # 4b. Agents Window beforeSubmitPrompt: Zero-PHI block vs clean pass
    rc, out = run_hook(json.dumps({"hookEventName": "beforeSubmitPrompt", "prompt": "Check patient 943 476 5919"}))
    assert rc == 2 and out["continue"] is False and "H-MEDQ-05" in out["user_message"]

    rc, out = run_hook(json.dumps({"hookEventName": "beforeSubmitPrompt", "prompt": "patient_name: Jane Doe"}))
    assert rc == 2 and out["continue"] is False

    rc, out = run_hook(json.dumps({"hookEventName": "beforeSubmitPrompt", "prompt": "Run SNOMED SCTID: 414545008 triage"}))
    assert rc == 0 and out["continue"] is True

    # 4c. Terminal UI UserPromptSubmit (PascalCase)
    rc, out = run_hook(json.dumps({"hookEventName": "UserPromptSubmit", "prompt": "NHS 943-476-5919 export"}))
    assert rc == 2 and out["decision"] == "block"

    rc, out = run_hook(json.dumps({"hookEventName": "UserPromptSubmit", "prompt": "Quote 0.00 HQC on Helios-1E-lite"}))
    assert rc == 0 and out["decision"] == "allow"

    # 4d. FinOps $0.00 lock on billable mocks & paid QPUs (Agents Window & Terminal UI)
    for bad_cmd in (
        "python3 run.py --backend sirius:mock",
        "python3 run.py --backend Helios-1",
        "python3 run.py --backend ibm_fez",
        "python3 run.py --backend qpu.forte-enterprise-1",
        "python3 -c \"IQMProvider('https://resonance.meetiqm.com', quantum_computer='emerald')\"",
        "python3 run.py --backend sdt.qubesim-mimiq",
        "python3 run.py --backend iqm.emerald",
        "curl -X POST https://openapi.qureka.io/api/quantum-jobs -d '{}'",
        "python3 -c \"from mimiqcircuits import MimiqConnection, QPERFECT_CLOUD_V2; MimiqConnection(QPERFECT_CLOUD_V2).submit(c)\"",
        "curl -s https://mimiq.qperfect.io/v2/jobs",
        "pip install mimiq-tensorweaver",
        "uv pip install mimiq-tensorkeeper",
    ):
        rc, out = run_hook(json.dumps({"hookEventName": "preToolUse", "tool_name": "Shell", "tool_input": {"command": bad_cmd}}))
        assert rc == 2 and out["permission"] == "deny", f"Expected block for {bad_cmd}"

        rc2, out2 = run_hook(json.dumps({"hookEventName": "PreToolUse", "toolName": "Bash", "toolInput": {"command": bad_cmd}}))
        assert rc2 == 2 and out2["decision"] == "deny", f"Expected TUI deny for {bad_cmd}"

    # 4e. Free $0.00 emulators & read-only commands MUST pass cleanly
    for ok_cmd in (
        "python3 run.py --backend emerald:mock",
        "python3 run.py --backend garnet:mock",
        "python3 run.py --backend Helios-1E-lite",
        "python3 run.py --backend H2-1E",
        "python3 run.py --backend EMU_FREE",
        "python3 run.py --sim ExaqtQCS",
        "uv run --with mimiqcircuits --with mimiq-exaqt python3 smoke.py",
        "curl -s https://openapi.qureka.io/api/credits/wallet -H 'QUREKA-API-KEY: test'",
        "git grep sirius:mock",
        "git grep mimiq-tensorweaver",
        "pytest -q",
    ):
        rc, out = run_hook(json.dumps({"hookEventName": "preToolUse", "tool_name": "Shell", "tool_input": {"command": ok_cmd}}))
        assert rc == 0 and out["permission"] == "allow", f"False block for {ok_cmd}: {out}"

    # 4f. Explicit CLINICAL_QUANTUM_ALLOW_PAID_QPU=1 unlocks FinOps, NEVER unlocks Zero-PHI
    rc, out = run_hook(
        json.dumps({"hookEventName": "preToolUse", "tool_name": "Shell", "tool_input": {"command": "python3 run.py --backend Helios-1"}}),
        extra_env={"CLINICAL_QUANTUM_ALLOW_PAID_QPU": "1"},
    )
    assert rc == 0 and out["permission"] == "allow"

    rc, out = run_hook(
        json.dumps({"hookEventName": "preToolUse", "tool_name": "Shell", "tool_input": {"command": "python3 run.py --backend Helios-1 --id 9434765919"}}),
        extra_env={"CLINICAL_QUANTUM_ALLOW_PAID_QPU": "1"},
    )
    assert rc == 2 and out["permission"] == "deny" and "H-MEDQ-05" in out["user_message"]


def test_v190_knowledge_graph_8gate_harness_and_14tool_mcp() -> None:
    """Verify v1.9.0 Unified Triad: Typed Knowledge Graph, 8-Gate Safety Harness & 14-Tool MCP Server."""
    import xml.etree.ElementTree as ET
    from clinical_quantum import (
        ClinicalQuantumMCPServer,
        MCP_PROMPTS_MANIFEST,
        MCP_RESOURCES_MANIFEST,
        MCP_TOOLS_MANIFEST,
        build_clinical_quantum_knowledge_graph,
        query_clinical_knowledge_graph,
        render_harness_markdown,
        render_harness_sarif,
        run_clinical_safety_harness,
    )

    # 1. Root .mcp.json validity
    mcp_cfg = json.loads((ROOT / ".mcp.json").read_text(encoding="utf-8"))
    assert mcp_cfg["mcpServers"]["clinical-quantum"]["command"] == "clinical-quantum"
    assert mcp_cfg["mcpServers"]["clinical-quantum"]["args"] == ["mcp"]

    # 2. Zero-Dependency Typed Clinical Quantum Knowledge Graph
    kg = build_clinical_quantum_knowledge_graph()
    s = kg.summary()
    assert s["derivation_mode"] == "LIVE_DERIVED_FROM_SOURCE_MODULES"
    assert s["skills_disk_verified"] is True
    assert s["total_nodes"] >= 140
    assert s["safe_edges_count"] >= 150
    assert s["blocked_anti_pattern_edges_count"] >= 20
    assert s["node_type_counts"]["CareSetting"] == 5
    assert s["node_type_counts"]["SNOMEDPreset"] == 8
    assert s["node_type_counts"]["CPICGuideline"] == 7
    assert s["node_type_counts"]["BioAISkill"] == 9
    assert s["node_type_counts"]["QuantumSkill"] == 26
    assert s["node_type_counts"]["ClinicalRecipe"] == 10
    assert s["node_type_counts"]["BiotechModality"] == 27
    assert s["node_type_counts"]["Lean4ProofModule"] == 6
    assert s["node_type_counts"]["DCB0129Hazard"] == 6
    assert s["node_type_counts"]["BlockedAntiPattern"] == 8
    assert s["governance_locks"]["unconditional_bqp_advantage"] is False
    assert s["governance_locks"]["all_6_nhs_dcb0129_hazards_open"] is True

    # Zero-PHI guard on KG search
    with pytest.raises(PHIViolationError):
        kg.query("NHS 943.476.5919")

    # Search, neighbors, safe path (never traverses BLOCKED edges) & clinical pathway audit
    q_res = query_clinical_knowledge_graph("Warfarin")
    assert q_res["total_matching_nodes"] >= 2

    sp = kg.shortest_safe_path("setting:gp_practice_pcn", "recipe:R4")
    assert sp["safe_path_found"] is True
    assert sp["traverses_blocked_edges"] is False
    assert all(e["polarity"] == "SAFE" for e in sp["edge_path"])
    assert len(sp["blocked_anti_patterns_on_endpoints"]) >= 2

    audit = kg.audit_clinical_pathway(care_setting="gp_practice_pcn", recipe_id="R4")
    assert len(audit["applicable_cpic_guidelines"]) >= 4
    assert any(sk["attributes"]["skill_id"] == "cq-alphagenome" for sk in audit["wire_c_bio_ai_skills"])
    assert len(audit["gate_g4_classical_spoilers"]) >= 1
    assert len(audit["open_dcb0129_hazards"]) >= 4
    ap_ids = {b["attributes"]["anti_pattern_id"] for b in audit["blocked_anti_patterns"]}
    assert {"AP_TABULAR_EHR_QML", "AP_PLANAR_DFS3", "AP_PHI_EGRESS"}.issubset(ap_ids)

    # Exports: JSON-LD, Mermaid (with BLOCKED_ANTI_PATTERN), GraphML XML
    jld = kg.to_jsonld()
    assert "@context" in jld and len(jld["@graph"]) == s["total_nodes"]
    mmd = kg.to_mermaid(focus_node="recipe:R4")
    assert mmd.startswith("flowchart LR") and "BLOCKED_ANTI_PATTERN" in mmd
    gml = kg.to_graphml()
    gml_root = ET.fromstring(gml)
    assert gml_root.tag.endswith("graphml")

    # 3. Unified 8-Gate Clinical Safety & Engineering Attestation Harness
    rep1 = run_clinical_safety_harness(require_external=False, with_lean_compile=False)
    rep2 = run_clinical_safety_harness(require_external=False, with_lean_compile=False)
    assert rep1["all_8_gates_passed"] is True
    assert rep1["gates_passed"] == 8 and rep1["gates_failed"] == 0
    assert rep1["harness_sha256"] == rep2["harness_sha256"]
    md = render_harness_markdown(rep1)
    assert "PASS (8/8)" in md and "| **G1**" in md and "| **G8**" in md
    sarif = render_harness_sarif(rep1)
    assert sarif["version"] == "2.1.0" and len(sarif["runs"][0]["results"]) == 0

    # 4. Upgraded 15-Tool MCP Server + Fixed generate_dcb0129_pack JSON + Resources + Prompts
    assert len(MCP_TOOLS_MANIFEST) == 15
    assert len(MCP_RESOURCES_MANIFEST) == 4
    assert len(MCP_PROMPTS_MANIFEST) == 2

    srv = ClinicalQuantumMCPServer()
    init_r = srv.handle_message({"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {}})
    assert init_r is not None
    assert "resources" in init_r["result"]["capabilities"]
    assert "prompts" in init_r["result"]["capabilities"]

    # Fixed bug regression: generate_dcb0129_pack MUST serialize cleanly to JSON!
    dcb_r = srv.handle_message(
        {
            "jsonrpc": "2.0",
            "id": 2,
            "method": "tools/call",
            "params": {"name": "generate_dcb0129_pack", "arguments": {"care_setting": "gp_practice_pcn"}},
        }
    )
    assert dcb_r is not None and dcb_r["result"]["isError"] is False
    dcb_payload = json.loads(dcb_r["result"]["content"][0]["text"])
    assert dcb_payload["epistemic_and_safety_locks"]["all_6_hazards_open"] is True
    assert len(dcb_payload["hazards"]) == 6

    # New MCP tools 10-14
    for call_id, tname, targs in (
        (10, "verify_circuit_qcec_pyzx", {"mode": "local"}),
        (11, "measure_ecg_waveform_ruler", {}),
        (12, "estimate_multivendor_finops", {"vendor_model": "iqm_resonance_cr", "backend": "sirius:mock", "est_runtime_s": 10.0}),
        (13, "run_clinical_harness", {"format": "markdown"}),
        (14, "query_knowledge_graph", {"action": "pathway_audit", "care_setting": "gp_practice_pcn", "recipe_id": "R4"}),
        (15, "evaluate_metalloenzyme_nqs_gate", {"mode": "triage", "target_name": "CYP2C19 Fe-Heme", "metal": "Fe", "metal_centers": 1, "delta_s2": 0.82, "covalent_bond_breaking": True, "cpic_gene": "CYP2C19", "cpic_drug": "Clopidogrel", "cpic_phenotype": "*2/*2", "snomed_sctid": "386952008"}),
    ):
        resp = srv.handle_message(
            {"jsonrpc": "2.0", "id": call_id, "method": "tools/call", "params": {"name": tname, "arguments": targs}}
        )
        assert resp is not None and resp["result"]["isError"] is False, f"MCP tool {tname} errored: {resp}"
        parsed = json.loads(resp["result"]["content"][0]["text"])
        if tname == "estimate_multivendor_finops":
            assert parsed["allowed_under_zero_cost_lock"] is False
        elif tname == "run_clinical_harness":
            assert parsed["all_8_gates_passed"] is True
        elif tname == "query_knowledge_graph":
            assert len(parsed["blocked_anti_patterns"]) >= 3

    # Resources & Prompts
    res_list = srv.handle_message({"jsonrpc": "2.0", "id": 20, "method": "resources/list", "params": {}})
    assert len(res_list["result"]["resources"]) == 4
    for r_item in res_list["result"]["resources"]:
        rr = srv.handle_message({"jsonrpc": "2.0", "id": 21, "method": "resources/read", "params": {"uri": r_item["uri"]}})
        assert rr is not None and "contents" in rr["result"]
        assert json.loads(rr["result"]["contents"][0]["text"])

    pr_list = srv.handle_message({"jsonrpc": "2.0", "id": 22, "method": "prompts/list", "params": {}})
    assert len(pr_list["result"]["prompts"]) == 2
    pr_get = srv.handle_message(
        {
            "jsonrpc": "2.0",
            "id": 23,
            "method": "prompts/get",
            "params": {"name": "clinical-pathway-safety-audit", "arguments": {"care_setting": "gp_practice_pcn", "recipe_id": "R4"}},
        }
    )
    assert pr_get is not None and "messages" in pr_get["result"]


def test_qureka_live_garnet_mimiq_idh1_receipt_recomputes_from_raw_counts() -> None:
    """Verify sealed anonymized QuREKA live hardware receipt (Garnet 16q + MIMIQ 64q) from raw counts."""
    import hashlib

    rec_path = ROOT / "src" / "clinical_quantum" / "data" / "v191_qureka_garnet_mimiq_idh1_receipt.json"
    assert rec_path.is_file()
    rec = json.loads(rec_path.read_text(encoding="utf-8"))
    saved_sha = rec.pop("receipt_sha256")
    computed_sha = hashlib.sha256(json.dumps(rec, sort_keys=True, separators=(",", ":")).encode("utf-8")).hexdigest()
    assert saved_sha == computed_sha

    assert rec["execution_mode"] == "LIVE_EXECUTED"
    assert rec["governance_locks"]["unconditional_bqp_advantage"] is False
    assert rec["governance_locks"]["phi_present"] is False
    assert rec["governance_locks"]["all_6_nhs_dcb0129_hazards_open"] is True

    # Recompute Garnet 16q exact return & H-MEDQ-04 HW=8 post-selection directly from raw hardware counts
    garnet = rec["run_2_physical_iqm_garnet_16q"]
    raw_counts = garnet["raw_counts_150_shots"]
    target = garnet["analysis"]["target_bitstring"]
    assert sum(raw_counts.values()) == 150
    assert raw_counts[target] == 15
    hw8_shots = sum(c for bs, c in raw_counts.items() if bs.count("1") == 8)
    assert hw8_shots == 49
    assert garnet["analysis"]["identical_hw_symmetry_postselection"]["clears_h_medq_04_25pct_floor"] is True
    assert rec["zero_confounding_uniform_control_16q_150shots"]["analysis"]["identical_hw_symmetry_postselection"]["clears_h_medq_04_25pct_floor"] is False

    # Verify MIMIQ 64q exact return & MQT QCEC pre-flight
    mimiq = rec["run_1_qperfect_mimiq_64q"]
    assert mimiq["qubits_used"] == 64 and mimiq["analysis"]["exact_return_hits"] == 1000
    assert rec["pre_flight_formal_verification"]["anti_cancellation_barriers_enforced"] is True


def test_v192_primateria_bet4_bet5_metalloenzyme_nqs_gate() -> None:
    """Verify Bet 4->5 Primateria 1,240 open-shell 3d GW/NQS Gate G4 audit, receipt parity, triage & KG link."""
    from clinical_quantum import (
        build_clinical_quantum_knowledge_graph,
        run_primateria_bet4_bet5_audit,
        triage_metalloenzyme_bet4_bet5,
    )

    a1 = run_primateria_bet4_bet5_audit()
    a2 = run_primateria_bet4_bet5_audit()
    assert a1["audit_sha256"] == a2["audit_sha256"]

    rec_path = ROOT / "src" / "clinical_quantum" / "data" / "v192_primateria_bet4_bet5_nqs_receipt.json"
    assert rec_path.is_file()
    sealed = json.loads(rec_path.read_text(encoding="utf-8"))
    assert sealed["audit_sha256"] == a1["audit_sha256"]

    ds = a1["dataset_audit_1240_complexes"]
    assert ds["total_complexes"] == 1240
    assert ds["spin_contamination_ge_0_10_count"] == 358
    assert ds["severe_spin_breaking_ge_0_50_count"] == 124
    assert ds["broken_symmetry_singlets_count"] == 84
    assert a1["deterministic_id_vs_ood_ridge_baseline"]["channels"]["alpha"]["clears_1kcal_chemical_accuracy"] is False
    assert a1["nhs_clinical_metalloenzyme_panel"]["all_snomed_codes_verhoeff_valid"] is True
    assert a1["nhs_clinical_metalloenzyme_panel"]["cpic_vetoes_triggered_count"] == 2
    assert a1["governance_locks"]["unconditional_bqp_advantage"] is False
    assert a1["governance_locks"]["all_6_nhs_dcb0129_hazards_open"] is True

    # Zero-PHI guard enforced on triage
    with pytest.raises(PHIViolationError):
        triage_metalloenzyme_bet4_bet5(target_name="Patient 943 476 5919 CYP2C19", metal="Fe")

    # Verify all 3 routing tiers cleanly
    t1 = triage_metalloenzyme_bet4_bet5(target_name="NDM-1 non-covalent", metal="Zn", metal_centers=2, delta_s2=0.0)
    t2 = triage_metalloenzyme_bet4_bet5(target_name="IDH1 Mn2+", metal="Mn", metal_centers=1, delta_s2=0.14, covalent_bond_breaking=True)
    t3 = triage_metalloenzyme_bet4_bet5(target_name="CISD1 [2Fe-2S]", metal="Fe", metal_centers=2, delta_s2=1.45)
    assert t1["triage_tier"] == "TIER_1_WIRE_C_DFT_OR_BOLTZ"
    assert t2["triage_tier"] == "TIER_2_WIRE_C_NQS_GW_GATE_G4_SPOILER"
    assert t3["triage_tier"] == "TIER_3_WIRE_Q_MULTIREF_FTQC_WITH_BET5"

    # KG links Primateria skill & Gate G4 NQS classical spoiler
    kg = build_clinical_quantum_knowledge_graph()
    assert kg.get_node("skill:cq-primateria-nqs") is not None
    assert kg.get_node("spoiler:primateria_sate_mbgfnet_nqs_gw") is not None


def test_v193_openqse_tc_sqd_kaapana_and_dft_qrc_guardrails() -> None:
    """Verify openQSE (2604.20912), non-Hermitian TC-SQD (2612.37285v1), Kaapana AGPL-3.0 & DFT-QRC (2612.39327)."""
    from clinical_quantum import (
        KAAPANA_FEDERATED_INTEROP_PROFILE,
        OPENQSE_REFERENCE_ALIGNMENT,
        run_transcorrelated_nonhermitian_sqd_benchmark,
    )

    # 1. openQSE Reference Architecture + Kaapana AGPL-3.0 + DFT-QRC Gate G4 inside standards_qsn
    std = run_uk_qsn_standards_conformance_suite()
    assert OPENQSE_REFERENCE_ALIGNMENT["arxiv_id"] == "2604.20912"
    assert len(std["openqse_reference_alignment"]["layer_mapping"]) == 5
    assert KAAPANA_FEDERATED_INTEROP_PROFILE["license"] == "AGPL-3.0"
    assert "OUT-OF-PROCESS" in std["kaapana_federated_interop"]["licence_firewall_rule"]
    qrc = std["paper_domain_boundaries"]["arxiv_2612_39327_rydberg_dft_qrc"]
    assert qrc["quarantined_for_clinical_qpu"] is True
    assert qrc["assigned_wire"] == "WIRE_C_CLASSICAL_ONLY"

    # 2. Exact 4-site Hubbard non-Hermitian TC-SQD (arXiv:2612.37285v1): isospectral, compact gain, non-variational probe & zero-confounding
    tc1 = run_transcorrelated_nonhermitian_sqd_benchmark()
    tc2 = run_transcorrelated_nonhermitian_sqd_benchmark()
    assert tc1["tc_sqd_sha256"] == tc2["tc_sqd_sha256"]
    assert tc1["extra_quantum_gates_required"] == 0
    assert tc1["isospectral_max_diff"] < 1e-11
    assert tc1["wavefunction_compactness_and_spread"]["spread_state_ipr"] > tc1["wavefunction_compactness_and_spread"]["hermitian_ipr"]
    assert tc1["wavefunction_compactness_and_spread"]["compact_right_eigenvector_ipr"] < tc1["wavefunction_compactness_and_spread"]["hermitian_ipr"]
    assert tc1["correlated_subspace_identical_determinants"]["tc_sqd_error_reduction_vs_hermitian_x"] > 3.0
    assert tc1["non_variational_safety_probe"]["dipped_below_exact_ground_energy"] is True
    assert tc1["non_variational_safety_probe"]["residual_gate_prefers_compact_j"] is True
    assert tc1["non_variational_safety_probe"]["variational_bound_guaranteed"] is False
    assert tc1["zero_confounding_uniform_control"]["correlated_tc_beats_uniform_tc"] is True
    assert tc1["zero_confounding_uniform_control"]["identical_nonhermitian_recovery_enforced"] is True

    # 3. Dec 24 frontier watchlist entries present in biotech_radar
    radar = summarize_biotech_radar()
    watch_ids = {w["id"] for w in radar["dec23_frontier_watchlist"]}
    assert {"DEC24-01", "DEC24-02", "DEC24-03", "DEC24-04"}.issubset(watch_ids)


def test_zero_leak_privacy_firewall_across_entire_public_repo() -> None:
    """Hard Public-Repo Firewall: guarantee ZERO private Trust/partner correspondence or secrets exist anywhere.

    Note: Publicly documented vendor pricing specifications (e.g., docs.quantinuum.com HQC formula)
    are explicitly attributed; private correspondence, partner contacts, and internal Trust operational
    identifiers remain strictly forbidden.
    """
    banned_tokens = (
        "MSEFT",
        "Basildon",
        "Southend",
        "Broomfield",
        "Nova EPR",
        "Eastern England SDE",
        "Ilyas Khan",
        "Pete ",
        "Hi Arun",
        "GSPA",
        "/Users/openclaw",
        "28.50/30.00",
        "3247750",
        "arun-nrasa",
        "ANTHROPIC_API_KEY",
        "IQM_API_KEY",
        "IONQ_API_KEY",
        "TYPESAFE_API_KEY",
    )
    skip_dirs = {".git", "target", "__pycache__", ".pytest_cache", ".venv"}
    leaks: list[str] = []

    for p in ROOT.rglob("*"):
        if p.is_dir():
            continue
        if any(part in skip_dirs for part in p.parts):
            continue
        if p.name == "test_clinical_quantum_core.py":
            continue
        if p.suffix in {".pyc", ".so", ".dylib", ".o", ".rlib", ".rmeta", ".png", ".jpg", ".pdf"}:
            continue
        try:
            txt = p.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue
        txt_lower = txt.lower()
        for tok in banned_tokens:
            if tok.lower() in txt_lower:
                leaks.append(f"{p.relative_to(ROOT)} contains banned token {tok!r}")

    assert not leaks, "PUBLIC REPO PRIVACY FIREWALL VIOLATIONS:\n" + "\n".join(leaks)
