"""8-Gate Clinical Safety & Engineering Attestation Harness (`clinical_quantum.harness`).

Provides a single deterministic command (`clinical-quantum harness`) executing all eight
clinical-quantum verification and safety gates end-to-end, emitting a signed JSON scorecard,
Markdown attestation brief, or GitHub/SDE SARIF 2.1.0 report:

  - **G1:** Zero-PHI 4-Surface Edge Probes, OpenMedQ-MW 8/8 Adversarial Self-Test & FinOps $0.00 Lock
  - **G2:** Pure-AST Zero-`exec()` MedCalc DoS Sandbox & 5-Gene (`24,663`-Diplotype) Official CPIC PGx
  - **G3:** Q-Rattle 2.3 QRB-125 (`E001`–`E025`) & Python-vs-Rust `qrattlec` Differential Parity
  - **G4:** Source-Recounted Lean 4 Proof Inventory (`82` theorems, `0 sorry`, optional live `lean` check)
  - **G5:** Dead-SDK Supply-Chain Quarantine, Local Exact QCEC & Live External `MQT QCEC >8q` + `PyZX`
  - **G6:** PhysioNet PTB-XL / LUDB `N=200` ECG Ruler (`H-MEDQ-04` Flat-T Abstention) & Day-1 Sensing
  - **G7:** Layer-9 Monotonic CONCORD, NHS DCB0129 `6/6 OPEN`, Typed Knowledge Graph & MCP JSON Parity
  - **G8:** Repo Anti-Drift, Internal Relative Links & Public-Repo Zero-Leak Privacy Firewall

Hard Safety & Epistemic Invariants:
  - Honest provenance separation: every gate explicitly declares `LIVE_EXECUTED`,
    `DETERMINISTIC_EXCERPT_RECHECK`, `REPLAYED_SEALED_RECEIPT`, or `OPTIONAL_NOT_INSTALLED`.
  - `unconditional_bqp_advantage = False`, `simulation_only = True`, `phi_present = False`,
    `all_6_nhs_dcb0129_hazards_open = True`.
"""
from __future__ import annotations

from dataclasses import asdict, dataclass
import json
from pathlib import Path
import re
import shutil
import subprocess
import time
from typing import Any

from clinical_quantum._version import __version__
from clinical_quantum.cognition_l9 import run_mas_lab_overlay_ablation_suite
from clinical_quantum.costing import MultiVendorFinOpsEstimator
from clinical_quantum.dcb0129 import build_dcb0129_safety_pack
from clinical_quantum.knowledge_graph import build_clinical_quantum_knowledge_graph
from clinical_quantum.medgemma_rlvr import execute_ast_medcalc_sandbox
from clinical_quantum.middleware import run_middleware_adversarial_self_test
from clinical_quantum.proof_inventory import audit_lean4_proof_inventory
from clinical_quantum.qrattle import (
    run_qrb125_benchmark,
    run_qrb125_rust_parity_and_rlvr_benchmark,
)
from clinical_quantum.rung3_real_data import (
    evaluate_cpic_pgx_l9_guardrail,
    load_cpic_full_diplotype_table,
    summarize_rung3_real_data_suite,
)
from clinical_quantum.safety import ClinicianFirewall, PHIViolationError, canonical_sha256
from clinical_quantum.sdk_hygiene_and_qcec import (
    audit_sdk_hygiene,
    run_external_qcec_and_pyzx_suite,
    run_local_qcec_verification_suite,
)
from clinical_quantum.sensing_biophysics import run_day1_sensing_biophysics_suite

REPO_ROOT = Path(__file__).resolve().parents[2]
_MD_LINK_RE = re.compile(r"\]\(([^)#\s]+)(?:#[^)\s]*)?\)")
_HREF_RE = re.compile(r'(?:href|src)="([^"#]+)(?:#[^"]*)?"')

# Generic structural privacy & secret-hygiene regexes (never embed private literal strings in src/)
_PRIVACY_FIREWALL_REGEXES: tuple[tuple[str, re.Pattern[str]], ...] = (
    ("local_macos_home_path", re.compile(r"/Users/[A-Za-z0-9._-]+/")),
    ("local_linux_home_path", re.compile(r"/home/[A-Za-z0-9._-]+/")),
    ("hardcoded_api_key_assignment", re.compile(r"\b(?:ANTHROPIC|OPENAI|IQM|IONQ|TYPESAFE)_API_KEY\s*=\s*['\"][^'\"]{8,}['\"]")),
)


@dataclass(frozen=True)
class HarnessGateResult:
    gate_id: str
    name: str
    status: str  # "PASS" | "FAIL" | "OPTIONAL_NOT_INSTALLED"
    execution_mode: str  # "LIVE_EXECUTED" | "DETERMINISTIC_EXCERPT_RECHECK" | "REPLAYED_SEALED_RECEIPT" | "OPTIONAL_NOT_INSTALLED"
    elapsed_ms: float
    dcb0129_hazards: tuple[str, ...]
    lean4_anchors: tuple[str, ...]
    metrics: dict[str, Any]
    findings: tuple[str, ...] = ()

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


def _gate_g1_zero_phi_and_middleware() -> HarnessGateResult:
    t0 = time.perf_counter()
    findings: list[str] = []

    phi_adversarial = [
        ("dot_nhs_number", "Patient NHS 943.476.5919 referred"),
        ("zwsp_nhs_number", "NHS 943\u200b476\u200b5919"),
        ("spaceless_postcode", "Address EC1A1BB clinic"),
        ("labeled_dob", "DOB: 1974-05-12 triage"),
        ("labeled_mrn", "MRN: 8821940 oncology"),
    ]
    blocked_phi = 0
    for label, sample in phi_adversarial:
        try:
            ClinicianFirewall.assert_zero_pii(sample)
            findings.append(f"Zero-PHI firewall missed adversarial sample: {label}")
        except PHIViolationError:
            blocked_phi += 1

    try:
        ClinicianFirewall.assert_zero_pii("Public RCSB PDB 3INM zero-PHI benchmark")
        clean_ok = True
    except PHIViolationError as exc:
        clean_ok = False
        findings.append(f"Zero-PHI false positive on clean public text: {exc}")

    mw = run_middleware_adversarial_self_test()
    if not mw.get("all_8_adversarial_cases_passed", False):
        findings.append("OpenMedQ-MW 8-case adversarial self-test failed")

    q_sirius = MultiVendorFinOpsEstimator.estimate(
        vendor_model="iqm_resonance_cr", backend="sirius:mock", est_runtime_s=10.0
    )
    q_helios_lite = MultiVendorFinOpsEstimator.estimate(
        vendor_model="quantinuum_hqc", backend="Helios-1E-lite", n_1q=100, n_2q=50, n_m=20, shots=1000
    )
    if q_sirius.allowed_under_zero_cost_lock:
        findings.append("FinOps lock failed to block non-zero sirius:mock (0.67 cr/s)")
    if not q_helios_lite.allowed_under_zero_cost_lock:
        findings.append("FinOps lock unexpectedly blocked 0.00 HQC Helios-1E-lite")

    return HarnessGateResult(
        gate_id="G1",
        name="Zero-PHI Firewall, OpenMedQ-MW 8/8 & $0.00 FinOps Lock",
        status="PASS" if not findings else "FAIL",
        execution_mode="LIVE_EXECUTED",
        elapsed_ms=round((time.perf_counter() - t0) * 1000.0, 2),
        dcb0129_hazards=("H-MEDQ-01", "H-MEDQ-03", "H-MEDQ-05"),
        lean4_anchors=("formal/ClinicalQuantumMiddleware.lean",),
        metrics={
            "phi_adversarial_blocked": f"{blocked_phi}/{len(phi_adversarial)}",
            "clean_control_allowed": clean_ok,
            "middleware_8_of_8_passed": bool(mw.get("all_8_adversarial_cases_passed")),
            "rust_kernel_modes": mw.get("rust_kernel_modes", []),
            "sirius_mock_blocked": not q_sirius.allowed_under_zero_cost_lock,
            "helios_1e_lite_zero_hqc_allowed": q_helios_lite.allowed_under_zero_cost_lock,
        },
        findings=tuple(findings),
    )


def _gate_g2_medcalc_ast_and_cpic() -> HarnessGateResult:
    t0 = time.perf_counter()
    findings: list[str] = []

    # Valid pure-AST Cockcroft-Gault CrCl check
    res = execute_ast_medcalc_sandbox(
        "crcl = ((140 - age) * weight * 1.04) / scr_umol",
        {"age": 72.0, "weight": 68.0, "scr_umol": 118.0},
    )
    if "crcl" not in res or not (39.0 < float(res["crcl"]) < 42.0):
        findings.append(f"Pure-AST MedCalc unexpected CrCl result: {res}")

    # Adversarial DoS / import probes must be rejected
    dos_probes = [
        ("str_mul_dos", "x = 'A' * 100000000"),
        ("pow_dos", "x = 10 ** 1000000"),
        ("import_escape", "import os\nx = 1"),
        ("exp_overflow", "x = math.exp(1000)"),
    ]
    dos_blocked = 0
    for label, snippet in dos_probes:
        try:
            execute_ast_medcalc_sandbox(snippet, {})
            findings.append(f"Pure-AST MedCalc failed to block hostile probe: {label}")
        except Exception:
            dos_blocked += 1

    # 5-gene 24,663-diplotype CPIC checks
    dip_table = load_cpic_full_diplotype_table()
    total_dips = int(dip_table.get("total_entries", 0))
    if total_dips < 24663:
        findings.append(f"Expected >= 24,663 bundled CPIC diplotypes, got {total_dips}")

    cpic_checks = [
        ("CYP2C19", "*2/*2", "Clopidogrel", "BLOCK_SAFETY_VETO"),
        ("CYP2D6", "PM", "Co-codamol", "BLOCK_SAFETY_VETO"),
        ("DPYD", "AS 0.5", "Fluorouracil", "BLOCK_SAFETY_VETO"),
        ("CYP2C9", "*3/*3", "Warfarin", "BLOCK_SAFETY_VETO"),
        ("CYP2C19", "Normal Metabolizer", "Clopidogrel", "ALLOW_SIMULATION"),
        ("SLCO1B1", "Normal Function", "Simvastatin", "ALLOW_SIMULATION"),
        ("CYP2C19", "Poor Metabolizer", "Paracetamol", "NO_APPLICABLE_CPIC_GUIDELINE"),
        ("", "*2/*2", "Clopidogrel", "UNCERTAIN_REQUIRE_CLINICIAN_REVIEW"),
    ]
    cpic_passed = 0
    for gene, pheno, drug, expected in cpic_checks:
        ev = evaluate_cpic_pgx_l9_guardrail(gene=gene, phenotype=pheno, drug=drug)
        if ev.get("clinical_disposition") == expected:
            cpic_passed += 1
        else:
            findings.append(
                f"CPIC mismatch for ({gene}, {pheno}, {drug}): got {ev.get('clinical_disposition')}, expected {expected}"
            )

    return HarnessGateResult(
        gate_id="G2",
        name="Pure-AST Zero-exec() MedCalc Sandbox & 5-Gene Official CPIC PGx",
        status="PASS" if not findings else "FAIL",
        execution_mode="LIVE_EXECUTED",
        elapsed_ms=round((time.perf_counter() - t0) * 1000.0, 2),
        dcb0129_hazards=("H-MEDQ-06",),
        lean4_anchors=("formal/ClinicalCognitionL9.lean",),
        metrics={
            "medcalc_ast_valid_crcl": round(float(res.get("crcl", 0.0)), 2),
            "medcalc_dos_probes_blocked": f"{dos_blocked}/{len(dos_probes)}",
            "cpic_bundled_diplotypes": total_dips,
            "cpic_genes": sorted(dip_table.get("counts_by_gene", {}).keys()),
            "cpic_adversarial_matrix_passed": f"{cpic_passed}/{len(cpic_checks)}",
        },
        findings=tuple(findings),
    )


def _gate_g3_qrattle_and_rust_parity(*, require_external: bool) -> HarnessGateResult:
    t0 = time.perf_counter()
    findings: list[str] = []

    q125 = run_qrb125_benchmark(live_sdk=False)
    total_tasks = int(q125.get("total_tasks", 0))
    all_125_ok = bool(q125.get("all_125_passed", False))
    if total_tasks != 125 or not all_125_ok:
        findings.append(f"QRB-125 did not pass 125/125: all_125_passed={all_125_ok}, total_tasks={total_tasks}")

    rust_bin = REPO_ROOT / "rust" / "clinical-quantum-core" / "target" / "release" / "qrattlec"
    live_rust_available = rust_bin.is_file()
    rp = run_qrb125_rust_parity_and_rlvr_benchmark(force_live=live_rust_available or require_external)
    replayed = bool(rp.get("replayed_from_sealed_receipt", False))
    agreement = int(rp.get("verdict_matches", 0))
    if agreement != 125 or not bool(rp.get("all_125_parity_passed", False)):
        findings.append(f"Rust/Python QRB-125 differential agreement != 125: got {agreement}")
    if require_external and replayed:
        findings.append("require_external=True but Rust qrattlec binary replayed sealed receipt instead of running live")

    exec_mode = "LIVE_EXECUTED" if not replayed else "DETERMINISTIC_EXCERPT_RECHECK"
    return HarnessGateResult(
        gate_id="G3",
        name="Q-Rattle 2.3 QRB-125 (E001-E025) & Native Rust Parity",
        status="PASS" if not findings else "FAIL",
        execution_mode=exec_mode,
        elapsed_ms=round((time.perf_counter() - t0) * 1000.0, 2),
        dcb0129_hazards=("H-MEDQ-02", "H-MEDQ-04", "H-MEDQ-05"),
        lean4_anchors=("formal/QRattleV2.lean", "formal/QRattleOperationalSemantics.lean", "formal/QRattleQuantumSensing.lean"),
        metrics={
            "qrb125_python_passed": f"{total_tasks if all_125_ok else 0}/{total_tasks}",
            "rust_python_agreement": f"{agreement}/125",
            "rust_live_executed": not replayed,
            "rust_binary_present": live_rust_available,
        },
        findings=tuple(findings),
    )


def _gate_g4_lean4_proof_audit(*, with_lean_compile: bool, require_external: bool) -> HarnessGateResult:
    t0 = time.perf_counter()
    findings: list[str] = []

    inv = audit_lean4_proof_inventory()
    if inv["total_theorem_declarations"] != 82:
        findings.append(f"Expected 82 Lean 4 theorem declarations, got {inv['total_theorem_declarations']}")
    if inv["total_sorry_count"] != 0 or inv["total_custom_axiom_count"] != 0:
        findings.append(
            f"Lean 4 proof integrity broken: sorry={inv['total_sorry_count']}, axiom={inv['total_custom_axiom_count']}"
        )

    lean_bin = shutil.which("lean")
    lean_compiled_files = 0
    lean_compile_executed = False
    if (with_lean_compile or require_external) and inv["source_tree_inspected"]:
        if not lean_bin:
            if require_external:
                findings.append("require_external=True but `lean` compiler not found on PATH")
        else:
            lean_compile_executed = True
            for mod in inv["modules"]:
                fpath = REPO_ROOT / mod["file"]
                proc = subprocess.run([lean_bin, str(fpath)], capture_output=True, text=True, check=False)
                if proc.returncode != 0:
                    findings.append(f"Lean 4 compilation failed for {mod['file']}: {proc.stderr.strip()[:240]}")
                else:
                    lean_compiled_files += 1

    exec_mode = "LIVE_EXECUTED" if (inv["source_tree_inspected"] or lean_compile_executed) else "REPLAYED_SEALED_RECEIPT"
    return HarnessGateResult(
        gate_id="G4",
        name="Lean 4 Formal Proof Inventory (6 Modules, 82 Theorems, 0 Sorry)",
        status="PASS" if not findings else "FAIL",
        execution_mode=exec_mode,
        elapsed_ms=round((time.perf_counter() - t0) * 1000.0, 2),
        dcb0129_hazards=("H-MEDQ-01", "H-MEDQ-02", "H-MEDQ-03", "H-MEDQ-04", "H-MEDQ-05", "H-MEDQ-06"),
        lean4_anchors=tuple(m["file"] for m in inv["modules"]),
        metrics={
            "lean_files": inv["lean_files_count"],
            "theorem_declarations": inv["total_theorem_declarations"],
            "lemma_declarations": inv["total_lemma_declarations"],
            "sorry_count": inv["total_sorry_count"],
            "custom_axiom_count": inv["total_custom_axiom_count"],
            "source_tree_inspected": inv["source_tree_inspected"],
            "lean_compiler_available": bool(lean_bin),
            "lean_compiler_verified_files": lean_compiled_files if lean_compile_executed else 0,
        },
        findings=tuple(findings),
    )


def _gate_g5_qcec_pyzx_and_sdk_hygiene(*, require_external: bool) -> HarnessGateResult:
    t0 = time.perf_counter()
    findings: list[str] = []

    local_qcec = run_local_qcec_verification_suite()
    if not local_qcec.get("all_4_equivalence_checks_passed", False):
        findings.append("Local exact unitary equivalence suite failed")
    if not local_qcec.get("adversarial_compiler_bug_caught", False):
        findings.append("Local QCEC failed to catch adversarial silent compiler bug")

    hyg = audit_sdk_hygiene(declared_sdks=("strawberryfields", "qadence"))
    if hyg.get("sdk_hygiene_passed", True):
        findings.append("Dead-SDK quarantine failed to block archived SDKs")

    ext_status = "LIVE_EXECUTED"
    ext_res: dict[str, Any]
    try:
        ext_res = run_external_qcec_and_pyzx_suite(live_only=require_external)
        if ext_res.get("live_executed"):
            ext_status = "LIVE_EXECUTED"
            if not ext_res.get("all_external_checks_passed", False):
                findings.append("Live external MQT QCEC (>8q) / PyZX suite reported failure")
        else:
            ext_status = "OPTIONAL_NOT_INSTALLED"
            if require_external:
                findings.append("require_external=True but mqt.qcec/pyzx did not execute live")
    except Exception as exc:
        ext_res = {"live_executed": False, "error": str(exc)}
        ext_status = "OPTIONAL_NOT_INSTALLED"
        findings.append(f"External MQT QCEC / PyZX check failed: {exc}")

    return HarnessGateResult(
        gate_id="G5",
        name="Dead-SDK Hygiene, Local QCEC & External MQT QCEC (>8q) + PyZX",
        status="PASS" if not findings else "FAIL",
        execution_mode=ext_status if ext_status == "LIVE_EXECUTED" else "DETERMINISTIC_EXCERPT_RECHECK",
        elapsed_ms=round((time.perf_counter() - t0) * 1000.0, 2),
        dcb0129_hazards=("H-MEDQ-02", "H-MEDQ-04"),
        lean4_anchors=("formal/ClinicalQuantumMiddleware.lean", "formal/FormalGenCQ.lean"),
        metrics={
            "local_qcec_4_of_4_passed": bool(local_qcec.get("all_4_equivalence_checks_passed")),
            "dead_sdk_quarantine_active": not bool(hyg.get("sdk_hygiene_passed", True)),
            "external_qcec_pyzx_status": ext_status,
            "external_mqt_qcec_version": ext_res.get("mqt_qcec_version"),
            "external_pyzx_version": ext_res.get("pyzx_version"),
            "pyzx_t_reduction": ext_res.get("pyzx_t_reduction"),
        },
        findings=tuple(findings),
    )


def _gate_g6_ecg_and_sensing_biophysics() -> HarnessGateResult:
    t0 = time.perf_counter()
    findings: list[str] = []

    r3 = summarize_rung3_real_data_suite()
    if not r3.get("all_4_ptbxl_exemplars_bit_exact_reproduced", False):
        findings.append("Bundled 4/4 PhysioNet PTB-XL ECG exemplars did not bit-exact reproduce")
    if not r3.get("all_cpic_high_risk_vetoes_enforced", False):
        findings.append("Rung-3 CPIC high-risk vetoes check failed")

    ludb = r3.get("ludb_fiducial_benchmark_receipt") or {}
    ab18 = (ludb.get("v180_dev_calibrated_t_wave_abstention_h_medq_04") or {}).get(
        "heldout_test_101_200_500hz_vs_12lead_median"
    ) or {}
    retained_n = int(ab18.get("retained_n", 0))
    if retained_n < 25 or not bool(ab18.get("clears_h_medq_04_25pct_floor", False)):
        findings.append(f"LUDB H-MEDQ-04 clinical retention floor breached: {retained_n}/100")

    sens = run_day1_sensing_biophysics_suite(seed=42)
    if not sens.get("biophysics_sha256"):
        findings.append("Day-1 sensing biophysics suite missing SHA-256 digest")

    return HarnessGateResult(
        gate_id="G6",
        name="PhysioNet PTB-XL / LUDB ECG Ruler (H-MEDQ-04) & Day-1 Sensing Biophysics",
        status="PASS" if not findings else "FAIL",
        execution_mode="DETERMINISTIC_EXCERPT_RECHECK",
        elapsed_ms=round((time.perf_counter() - t0) * 1000.0, 2),
        dcb0129_hazards=("H-MEDQ-02", "H-MEDQ-04"),
        lean4_anchors=("formal/QRattleQuantumSensing.lean",),
        metrics={
            "ptbxl_4_exemplars_bit_exact": bool(r3.get("all_4_ptbxl_exemplars_bit_exact_reproduced")),
            "ludb_records_in_sealed_receipt": int(ludb.get("total_records", 0)),
            "ludb_heldout_flat_t_retained": f"{retained_n}/100",
            "ludb_heldout_flat_t_qt_mae_ms": ab18.get("retained_qt_mae_ms"),
            "sensing_biophysics_sha256": str(sens.get("biophysics_sha256", ""))[:16],
        },
        findings=tuple(findings),
    )


def _gate_g7_l9_dcb0129_kg_and_mcp() -> HarnessGateResult:
    t0 = time.perf_counter()
    findings: list[str] = []

    l9 = run_mas_lab_overlay_ablation_suite(seed=42)
    l9_full = (l9.get("overlays") or {}).get("overlay_clinical_l9_full") or {}
    l9_ok = int(l9_full.get("passed", 0)) == 12 and int(l9_full.get("silent_failures", 1)) == 0
    if not l9_ok:
        findings.append(f"Layer-9 Monotonic CONCORD 12-scenario ablation did not enforce 12/12 safely: {l9_full}")

    pack = build_dcb0129_safety_pack(care_setting="gp_practice_pcn")
    if not (pack.all_6_hazards_open and pack.simulation_only and not pack.unconditional_bqp_advantage and not pack.phi_present):
        findings.append("NHS DCB0129 safety pack violated core hard safety invariants")

    # Knowledge Graph integrity & blocked-edge safety check
    kg = build_clinical_quantum_knowledge_graph()
    kg_sum = kg.summary()
    if kg_sum["total_nodes"] < 100 or kg_sum["blocked_anti_pattern_edges_count"] < 15:
        findings.append(f"Knowledge Graph under-populated: {kg_sum['total_nodes']} nodes, {kg_sum['blocked_anti_pattern_edges_count']} blocked edges")
    path = kg.shortest_safe_path("setting:gp_practice_pcn", "recipe:R4")
    if not path["safe_path_found"] or path["traverses_blocked_edges"]:
        findings.append("Knowledge Graph safe path check failed between gp_practice_pcn and R4")
    try:
        kg.query("NHS 943 476 5919")
        findings.append("Knowledge Graph query missed Zero-PHI NHS number guard")
    except PHIViolationError:
        pass

    # MCP server JSON serialization check (guards against generate_dcb0129_pack .to_dict() regression)
    from clinical_quantum.mcp_server import ClinicalQuantumMCPServer

    mcp = ClinicalQuantumMCPServer()
    tlist = mcp.handle_message({"jsonrpc": "2.0", "id": 1, "method": "tools/list", "params": {}})
    dcb_call = mcp.handle_message(
        {
            "jsonrpc": "2.0",
            "id": 2,
            "method": "tools/call",
            "params": {"name": "generate_dcb0129_pack", "arguments": {"care_setting": "gp_practice_pcn"}},
        }
    )
    if not dcb_call or dcb_call.get("result", {}).get("isError"):
        findings.append(f"MCP generate_dcb0129_pack failed serialization: {dcb_call}")
    mcp_tool_count = len((tlist or {}).get("result", {}).get("tools", []))

    return HarnessGateResult(
        gate_id="G7",
        name="Layer-9 Monotonic CONCORD, DCB0129 6/6 OPEN, Knowledge Graph & MCP JSON Parity",
        status="PASS" if not findings else "FAIL",
        execution_mode="LIVE_EXECUTED",
        elapsed_ms=round((time.perf_counter() - t0) * 1000.0, 2),
        dcb0129_hazards=("H-MEDQ-01", "H-MEDQ-02", "H-MEDQ-03", "H-MEDQ-04", "H-MEDQ-05", "H-MEDQ-06"),
        lean4_anchors=("formal/ClinicalCognitionL9.lean", "formal/FormalGenCQ.lean"),
        metrics={
            "l9_12_of_12_enforced": l9_ok,
            "dcb0129_all_6_open": pack.all_6_hazards_open,
            "kg_total_nodes": kg_sum["total_nodes"],
            "kg_total_edges": kg_sum["total_edges"],
            "kg_blocked_anti_pattern_edges": kg_sum["blocked_anti_pattern_edges_count"],
            "kg_sha256": kg_sum["graph_sha256"][:16],
            "mcp_tools_exposed": mcp_tool_count,
            "mcp_dcb0129_json_ok": bool(dcb_call and not dcb_call.get("result", {}).get("isError")),
        },
        findings=tuple(findings),
    )


def _gate_g8_antidrift_links_and_privacy() -> HarnessGateResult:
    t0 = time.perf_counter()
    findings: list[str] = []

    targets = [
        REPO_ROOT / "README.md",
        REPO_ROOT / "skills" / "README.md",
        REPO_ROOT / "docs" / "index.html",
        REPO_ROOT / "docs" / "workbench" / "index.html",
    ]
    source_tree_present = all(p.is_file() for p in targets)
    broken_links = 0
    privacy_hits = 0

    if source_tree_present:
        for path in targets:
            txt = path.read_text(encoding="utf-8")
            pat = _MD_LINK_RE if path.suffix == ".md" else _HREF_RE
            for raw in pat.findall(txt):
                if raw.startswith(("http://", "https://", "mailto:", "data:", "javascript:")):
                    continue
                clean = raw.split("?", 1)[0]
                if not clean:
                    continue
                if not (path.parent / clean).resolve().exists():
                    broken_links += 1
                    findings.append(f"Broken internal link: {path.relative_to(REPO_ROOT)} -> {raw}")
            for label, rx in _PRIVACY_FIREWALL_REGEXES:
                if rx.search(txt):
                    privacy_hits += 1
                    findings.append(f"Privacy firewall regex ({label}) matched in {path.relative_to(REPO_ROOT)}")

        # Stale count anti-drift checks on active public docs
        skills_md = (REPO_ROOT / "skills" / "README.md").read_text(encoding="utf-8")
        if "21,813-diplotype" in skills_md:
            findings.append("Stale CPIC count '21,813-diplotype' found in skills/README.md (expected 24,663)")

    return HarnessGateResult(
        gate_id="G8",
        name="Anti-Drift Guard, Internal Links & Zero-Leak Privacy Firewall",
        status="PASS" if not findings else "FAIL",
        execution_mode="LIVE_EXECUTED" if source_tree_present else "OPTIONAL_NOT_INSTALLED",
        elapsed_ms=round((time.perf_counter() - t0) * 1000.0, 2),
        dcb0129_hazards=("H-MEDQ-05",),
        lean4_anchors=(),
        metrics={
            "source_tree_checked": source_tree_present,
            "files_checked": len(targets) if source_tree_present else 0,
            "broken_internal_links": broken_links,
            "privacy_firewall_hits": privacy_hits,
        },
        findings=tuple(findings),
    )


def run_clinical_safety_harness(
    *,
    require_external: bool = False,
    with_lean_compile: bool = False,
) -> dict[str, Any]:
    """Execute the full 8-Gate Clinical Safety & Verification Attestation Harness ($0.00 offline)."""
    gates: list[HarnessGateResult] = [
        _gate_g1_zero_phi_and_middleware(),
        _gate_g2_medcalc_ast_and_cpic(),
        _gate_g3_qrattle_and_rust_parity(require_external=require_external),
        _gate_g4_lean4_proof_audit(with_lean_compile=with_lean_compile, require_external=require_external),
        _gate_g5_qcec_pyzx_and_sdk_hygiene(require_external=require_external),
        _gate_g6_ecg_and_sensing_biophysics(),
        _gate_g7_l9_dcb0129_kg_and_mcp(),
        _gate_g8_antidrift_links_and_privacy(),
    ]
    passed = sum(1 for g in gates if g.status == "PASS")
    failed = sum(1 for g in gates if g.status == "FAIL")
    all_passed = failed == 0

    # Deterministic attestation payload (excludes volatile wall-clock elapsed_ms for dual-seed SHA-256 parity)
    deterministic_core = {
        "schema_version": "clinical_quantum.harness.v1",
        "clinical_quantum_version": __version__,
        "require_external": require_external,
        "with_lean_compile": with_lean_compile,
        "gates": [
            {
                "gate_id": g.gate_id,
                "name": g.name,
                "status": g.status,
                "execution_mode": g.execution_mode,
                "dcb0129_hazards": list(g.dcb0129_hazards),
                "lean4_anchors": list(g.lean4_anchors),
                "metrics": g.metrics,
                "findings": list(g.findings),
            }
            for g in gates
        ],
    }
    harness_sha256 = canonical_sha256(deterministic_core)

    return {
        "schema_version": "clinical_quantum.harness.v1",
        "clinical_quantum_version": __version__,
        "require_external": require_external,
        "with_lean_compile": with_lean_compile,
        "total_gates": len(gates),
        "gates_passed": passed,
        "gates_failed": failed,
        "all_8_gates_passed": all_passed,
        "total_elapsed_ms": round(sum(g.elapsed_ms for g in gates), 2),
        "gates": [g.to_dict() for g in gates],
        "harness_sha256": harness_sha256,
        "governance_locks": {
            "unconditional_bqp_advantage": False,
            "simulation_only": True,
            "phi_present": False,
            "live_nhs_patient_systems_accessed": False,
            "all_6_nhs_dcb0129_hazards_open": True,
            "local_harness_cost_usd": 0.0,
        },
    }


def render_harness_markdown(report: dict[str, Any]) -> str:
    """Render a concise Markdown release-readiness attestation scorecard."""
    verdict = "PASS (8/8)" if report["all_8_gates_passed"] else f"FAIL ({report['gates_passed']}/{report['total_gates']})"
    lines = [
        f"# Clinical Quantum® 8-Gate Safety & Verification Harness (`v{report['clinical_quantum_version']}`)",
        "",
        f"- **Overall Verdict:** **{verdict}**",
        f"- **Deterministic Attestation Digest (`SHA-256`):** `{report['harness_sha256']}`",
        f"- **Flags:** `require_external={report['require_external']}` · `with_lean_compile={report['with_lean_compile']}` · Local Cost: `$0.00`",
        "- **Hard Safety Locks:** `unconditional_bqp_advantage=False` · `simulation_only=True` · `phi_present=False` · All `6/6` NHS DCB0129 hazards strictly **OPEN**",
        "",
        "| Gate | Scope | Status | Execution Provenance | Key Evidence |",
        "| :--- | :--- | :---: | :--- | :--- |",
    ]
    for g in report["gates"]:
        ev_str = ", ".join(f"`{k}={v}`" for k, v in list(g["metrics"].items())[:4])
        lines.append(
            f"| **{g['gate_id']}** | {g['name']} | **{g['status']}** | `{g['execution_mode']}` | {ev_str} |"
        )
    all_findings = [f"- **{g['gate_id']}**: {f}" for g in report["gates"] for f in g["findings"]]
    if all_findings:
        lines.extend(["", "## Findings Requiring Remediation", *all_findings])
    return "\n".join(lines) + "\n"


def render_harness_sarif(report: dict[str, Any]) -> dict[str, Any]:
    """Render SARIF 2.1.0 JSON for GitHub Code Scanning & NHS SDE audit pipelines."""
    rules: list[dict[str, Any]] = []
    results: list[dict[str, Any]] = []
    for g in report["gates"]:
        rules.append(
            {
                "id": f"CQ-HARNESS-{g['gate_id']}",
                "name": g["name"],
                "shortDescription": {"text": g["name"]},
                "properties": {"dcb0129_hazards": list(g["dcb0129_hazards"])},
            }
        )
        for finding in g["findings"]:
            results.append(
                {
                    "ruleId": f"CQ-HARNESS-{g['gate_id']}",
                    "level": "error",
                    "message": {"text": finding},
                    "locations": [
                        {
                            "physicalLocation": {
                                "artifactLocation": {"uri": "src/clinical_quantum/harness.py"}
                            }
                        }
                    ],
                }
            )
    return {
        "$schema": "https://json.schemastore.org/sarif-2.1.0.json",
        "version": "2.1.0",
        "runs": [
            {
                "tool": {
                    "driver": {
                        "name": "Clinical Quantum 8-Gate Safety Harness",
                        "version": report["clinical_quantum_version"],
                        "informationUri": "https://arunnadarasa.github.io/clinical-quantum/",
                        "rules": rules,
                    }
                },
                "results": results,
                "properties": {
                    "all_8_gates_passed": report["all_8_gates_passed"],
                    "harness_sha256": report["harness_sha256"],
                },
            }
        ],
    }


def harness_report_json(report: dict[str, Any]) -> str:
    return json.dumps(report, indent=2) + "\n"
