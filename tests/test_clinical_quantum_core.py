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
    LEAN4_MIDDLEWARE_THEOREMS,
    PINNED_JEV_MODEL,
    SNOMED_PRESETS,
    TOP_10_CLINICAL_QUANTUM_RECIPES,
    __version__,
    apply_monotonic_jev_veto,
    audit_sdk_hygiene,
    build_dcb0129_safety_pack,
    evaluate_biotech_dispatch_with_jev,
    evaluate_pitch_with_jev,
    evaluate_proposal_triage,
    run_all_recipes_via_middleware,
    run_local_qcec_verification_suite,
    run_middleware_adversarial_self_test,
    run_skqd_dual_regime_suite,
    summarize_biotech_radar,
    summarize_sdk_hygiene_catalog,
    validate_sctid,
    verify_claim_against_receipt_with_jev,
)
from clinical_quantum.costing import CircuitOperationCounts, HQCCostEstimator, MultiVendorFinOpsEstimator
from clinical_quantum.middleware import ClinicalQuantumMiddleware, MiddlewareJobRequest
from clinical_quantum.safety import ClinicianFirewall, PHIViolationError, WireRouter


def test_version_and_trademark_files_present() -> None:
    import xml.etree.ElementTree as ET

    assert __version__ == "0.3.0"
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


def test_all_6_class41_katas_20_skills_and_docs_portal_exist() -> None:
    katas = sorted((ROOT / "katas").glob("K*.py"))
    assert len(katas) == 6
    env = dict(os.environ, PYTHONPATH=str(ROOT / "src"))
    for k in katas:
        proc = subprocess.run([sys.executable, str(k)], capture_output=True, text=True, env=env, timeout=30)
        assert proc.returncode == 0, proc.stderr

    skills = sorted((ROOT / "skills").glob("*/SKILL.md"))
    assert len(skills) == 20, f"Expected 20 SKILL.md files, found {len(skills)}"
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
        "skills/README.md",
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
    ):
        assert (ROOT / rel).is_file(), f"Missing {rel}"
    assert not (ROOT / "node_modules").exists()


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
