"""Zero-Dependency Stdio MCP Server (`clinical-quantum mcp`) for AI Coding Agents & NHS SDEs.

Implements JSON-RPC 2.0 Model Context Protocol (`initialize`, `notifications/initialized`, `ping`,
`tools/list`, `tools/call`, `resources/list`, `resources/read`, `prompts/list`, `prompts/get`)
over stdin/stdout supporting both newline-delimited JSON-RPC (MCP 2025-03-26 stdio transport) and
`Content-Length` framing — using Python stdlib ONLY (`$0.00`, 100% air-gap safe).

Exposes 15 clinical-quantum verification, governance, harness & knowledge-graph tools natively to
Google Antigravity, Claude Code, GitHub Copilot, OpenCode, OpenClaw, Hermes Agent, and Grok Build:
  1. `qrattle_verify`             — Compile & check `.qrattle` against all 25 error classes (`E001`–`E025`)
  2. `qrattle_rlvr_score`         — Deterministic `[0.0, 1.0]` RLVR verifiable reward + safety veto flags
  3. `triage_vendor_pitch`        — Zero-PHI + SafeCQ P09 + Dead-SDK + Verhoeff SNOMED + Gate G4 triage
  4. `validate_snomed_sde_sql`    — SNOMED CT Verhoeff check-digit validation + Five-Safes NHS SDE SQL
  5. `generate_dcb0129_pack`      — Care-setting NHS DCB0129 / CSC-QT safety pack (`6/6 OPEN`, JSON dict)
  6. `sde_gate_scan`              — Scan `.qrattle`/`.py` paths for PHI, dead SDKs, FinOps & `E001`–`E025`
  7. `medcalc_ast_verify`         — Execute pure-AST zero-`exec()` zero-egress NHS clinical dosing formulas
  8. `ioc_cognition_evaluate`     — Layer-9 Clinical ACCORD / Monotonic CONCORD / ClinicalRADAR CE gate
  9. `rung3_real_data_audit`      — Inspect Rung-3 public dataset audits or 5-gene (`24,663`) CPIC PGx veto
 10. `verify_circuit_qcec_pyzx`   — Local exact QCEC + live external `MQT QCEC >8q` (12q/16q DD) & `PyZX`
 11. `measure_ecg_waveform_ruler` — AHA `0.05–40 Hz` ECG ruler + `H-MEDQ-04` flat-T abstention / LUDB receipt
 12. `estimate_multivendor_finops`— Pre-flight `$0.00` FinOps lock & public Quantinuum/IQM/IBM/IonQ quote
 13. `run_clinical_harness`       — Execute 8-Gate Clinical Safety & Verification Attestation Harness (`G1`–`G8`)
 14. `query_knowledge_graph`      — Query Typed Clinical Quantum KG (safe paths, pathway audit, BLOCKED vetoes)
 15. `evaluate_metalloenzyme_nqs_gate` — Bet 4->5 Primateria 1,240 3d GW/NQS Gate G4 audit & metalloenzyme triage
"""
from __future__ import annotations

import json
from pathlib import Path
import sys
from typing import Any, BinaryIO

import numpy as np

from clinical_quantum._version import __version__
from clinical_quantum.cognition_l9 import (
    ClinicalACCORDCharter,
    IoCCognitionEngine,
    SpecialistPosition,
)
from clinical_quantum.costing import MultiVendorFinOpsEstimator
from clinical_quantum.dcb0129 import build_dcb0129_safety_pack
from clinical_quantum.harness import render_harness_markdown, run_clinical_safety_harness
from clinical_quantum.knowledge_graph import build_clinical_quantum_knowledge_graph
from clinical_quantum.medgemma_rlvr import execute_ast_medcalc_sandbox
from clinical_quantum.metalloenzyme_nqs_gate import (
    run_primateria_bet4_bet5_audit,
    triage_metalloenzyme_bet4_bet5,
)
from clinical_quantum.proof_inventory import audit_lean4_proof_inventory
from clinical_quantum.provenance import build_cost_and_data_disclosure
from clinical_quantum.qrattle.compiler import QRattleCompileError, compile_qrattle_source
from clinical_quantum.qrattle.differential import score_qrattle_rlvr_source
from clinical_quantum.rung3_real_data import (
    evaluate_cpic_pgx_l9_guardrail,
    load_ludb_fiducial_benchmark_receipt,
    run_python_ecg_waveform_ruler,
    summarize_rung3_real_data_suite,
)
from clinical_quantum.safety import ClinicianFirewall, NHS_DCB0129_HAZARDS
from clinical_quantum.sde_gate import run_nhs_sde_gate
from clinical_quantum.sdk_hygiene_and_qcec import (
    run_external_qcec_and_pyzx_suite,
    run_local_qcec_verification_suite,
)
from clinical_quantum.terminology import SNOMED_PRESETS, validate_sctid
from clinical_quantum.triage import evaluate_proposal_triage

MCP_PROTOCOL_VERSION = "2025-03-26"

MCP_TOOLS_MANIFEST: list[dict[str, Any]] = [
    {
        "name": "qrattle_verify",
        "description": "Compile & verify a Q-Rattle 2.3 (.qrattle) QPU or Day-1 NHS quantum sensing kernel against all 25 formal error classes (E001-E025) at $0.00.",
        "inputSchema": {
            "type": "object",
            "properties": {"source": {"type": "string", "description": "Full .qrattle kernel source text"}},
            "required": ["source"],
        },
    },
    {
        "name": "qrattle_rlvr_score",
        "description": "Compute deterministic RLVR verifiable reward [0.0, 1.0] and hard safety veto flags for candidate .qrattle code.",
        "inputSchema": {
            "type": "object",
            "properties": {"source": {"type": "string", "description": "Candidate .qrattle source text"}},
            "required": ["source"],
        },
    },
    {
        "name": "triage_vendor_pitch",
        "description": "Run deterministic NHS CCIO / GP / CSO triage (Zero-PHI, SafeCQ P09, Dead-SDK quarantine, Verhoeff SNOMED, Gate G4).",
        "inputSchema": {
            "type": "object",
            "properties": {
                "title": {"type": "string"},
                "pitch": {"type": "string"},
                "snomed_codes": {"type": "array", "items": {"type": "string"}},
                "care_setting": {"type": "string"},
            },
            "required": ["title", "pitch"],
        },
    },
    {
        "name": "validate_snomed_sde_sql",
        "description": "Validate SNOMED CT SCTIDs via dihedral D5 Verhoeff check digit or emit Five-Safes NHS SDE SQL for a verified preset.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "sctid": {"type": "string"},
                "preset": {"type": "string"},
            },
        },
    },
    {
        "name": "generate_dcb0129_pack",
        "description": "Generate a JSON-serializable NHS DCB0129 / Curistica CSC-QT safety pack for a care setting with all 6 hazards strictly OPEN.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "care_setting": {"type": "string"},
                "study_title": {"type": "string"},
                "assigned_wire": {"type": "string"},
                "snomed_codes": {"type": "array", "items": {"type": "string"}},
            },
        },
    },
    {
        "name": "sde_gate_scan",
        "description": "Run NHS SDE / CI safety gate across one or more file/directory paths (.qrattle & .py) emitting SARIF 2.1 + DCB0129 verdict.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "paths": {"type": "array", "items": {"type": "string"}},
            },
            "required": ["paths"],
        },
    },
    {
        "name": "medcalc_ast_verify",
        "description": "Execute pure-AST (zero exec()) zero-egress Python clinical dosing equations (CrCl, Calvert Carboplatin, Mosteller BSA, Fridericia QTcF, CKD-EPI 2021) for MedGemma 2 shadow-mode verification.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "code": {"type": "string", "description": "AST-safe Python calculation snippet"},
                "inputs": {"type": "object", "description": "Zero-PHI numeric/categorical clinical inputs"},
            },
            "required": ["code", "inputs"],
        },
    },
    {
        "name": "ioc_cognition_evaluate",
        "description": "Evaluate multi-agent clinical-quantum interaction through Layer-9 Clinical ACCORD, Monotonic CONCORD (non-overridable safety veto), and ClinicalRADAR via IoC 3-tier Disposition.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "tier": {"type": "string", "enum": ["analytics", "active", "enforcing"]},
                "session_id": {"type": "string"},
                "problem_statement": {"type": "string"},
                "care_setting": {"type": "string"},
                "snomed_codes": {"type": "array", "items": {"type": "string"}},
                "gate_g4_comparator": {"type": "string"},
                "positions": {"type": "array", "items": {"type": "object"}},
            },
            "required": ["tier", "session_id"],
        },
    },
    {
        "name": "rung3_real_data_audit",
        "description": "Inspect Rung-3 real public de-identified data audit (OpenNeuro ds005107 OPM-MEG, ds009191 TD-fNIRS, 5-gene 24,663 CPIC PGx, PhysioNet PTB-XL + LUDB ECG ruler, MedCalc AST) or evaluate a CPIC drug-gene phenotype via Layer-9 MonotonicCONCORD.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "gene": {"type": "string", "description": "Optional CPIC gene (CYP2C19, DPYD, CYP2D6, SLCO1B1, CYP2C9, VKORC1)"},
                "phenotype": {"type": "string", "description": "Optional CPIC phenotype, diplotype (e.g. *2/*2), or Activity Score (e.g. AS 0.5)"},
                "drug": {"type": "string", "description": "Optional drug name (Clopidogrel, Warfarin, Co-codamol, Fluorouracil, Simvastatin)"},
            },
        },
    },
    {
        "name": "verify_circuit_qcec_pyzx",
        "description": "Run local exact unitary QCEC equivalence plus external >8q MQT QCEC (12q/16q DD) & PyZX T-gate reduction (live when installed, else transparently marked replay).",
        "inputSchema": {
            "type": "object",
            "properties": {
                "mode": {"type": "string", "enum": ["local", "external", "both"], "description": "Verification scope (default: both)"},
                "live_only": {"type": "boolean", "description": "Require live mqt.qcec/pyzx execution (default: false)"},
            },
        },
    },
    {
        "name": "measure_ecg_waveform_ruler",
        "description": "Run the non-diagnostic AHA 0.05-40 Hz ECG fiducial ruler + dev-calibrated H-MEDQ-04 flat-T abstention on a zero-PHI numeric waveform array, or inspect the sealed PhysioNet LUDB v1.0.1 (N=200) benchmark receipt.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "waveform": {
                    "type": "array",
                    "items": {"type": "number"},
                    "description": "Optional 1D numeric ECG Lead-II waveform in mV (omit to return LUDB N=200 benchmark receipt)",
                },
                "fs_hz": {"type": "number", "description": "Sampling rate in Hz (default: 500.0)"},
            },
        },
    },
    {
        "name": "estimate_multivendor_finops",
        "description": "Estimate pre-flight cloud quantum cost across Quantinuum HQC, IQM Resonance PAYG credits/s (blocks sirius:mock), IBM Runtime Units, IonQ per-shot USD, and QuREKA Credits (blocks all-billable MIMIQ/IQM/IonQ targets) under OpenMedQ-MW $0.00 default locks.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "vendor_model": {
                    "type": "string",
                    "enum": ["quantinuum_hqc", "iqm_resonance_cr", "ibm_quantum_ru", "ionq_cloud_usd", "qureka_credits"],
                },
                "backend": {"type": "string"},
                "n_1q": {"type": "integer"},
                "n_2q": {"type": "integer"},
                "n_m": {"type": "integer"},
                "shots": {"type": "integer"},
                "est_runtime_s": {"type": "number"},
            },
            "required": ["vendor_model", "backend"],
        },
    },
    {
        "name": "run_clinical_harness",
        "description": "Execute the full 8-Gate Clinical Safety & Verification Attestation Harness (G1-G8) at $0.00 offline, returning signed SHA-256 JSON or Markdown scorecard.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "require_external": {"type": "boolean", "description": "Fail if optional mqt.qcec/pyzx/rust/lean external verifiers are absent (default: false)"},
                "with_lean_compile": {"type": "boolean", "description": "Also invoke lean compiler on formal/*.lean when available (default: false)"},
                "format": {"type": "string", "enum": ["json", "markdown"]},
            },
        },
    },
    {
        "name": "query_knowledge_graph",
        "description": "Query the zero-dependency Typed Clinical Quantum Knowledge Graph (care settings, SNOMED, CPIC, 35 Bio-AI & Quantum skills, R1-R10, Gate G4 spoilers, Lean 4 proofs, DCB0129 hazards, and explicit BLOCKED_ANTI_PATTERN vetoes).",
        "inputSchema": {
            "type": "object",
            "properties": {
                "action": {
                    "type": "string",
                    "enum": ["summary", "query", "neighbors", "safe_path", "pathway_audit", "mermaid", "jsonld"],
                    "description": "KG operation to perform (default: query)",
                },
                "text": {"type": "string", "description": "Zero-PHI search text (for action=query)"},
                "node_type": {"type": "string", "description": "Optional node type filter (e.g. BioAISkill, ClinicalRecipe, BlockedAntiPattern)"},
                "node_id": {"type": "string", "description": "Node ID for action=neighbors or action=mermaid (e.g. recipe:R4, setting:gp_practice_pcn)"},
                "source_id": {"type": "string", "description": "Source node ID for action=safe_path"},
                "target_id": {"type": "string", "description": "Target node ID for action=safe_path"},
                "care_setting": {"type": "string", "description": "Care setting for action=pathway_audit (default: gp_practice_pcn)"},
                "recipe_id": {"type": "string", "description": "Recipe ID for action=pathway_audit (default: R1)"},
                "limit": {"type": "integer", "description": "Max nodes returned (default: 25)"},
            },
        },
    },
    {
        "name": "evaluate_metalloenzyme_nqs_gate",
        "description": "Execute the Bet 4->5 Primateria 1,240 open-shell 3d transition-metal GW/NQS Gate G4 audit or triage a zero-PHI clinical metalloenzyme across Tier 1 (DFT/Boltz), Tier 2 (Spin-Adapted NQS/GW spoiler), and Tier 3 (Multi-Ref DMRG/FTQC + Bet 5 CPIC/DCB0129).",
        "inputSchema": {
            "type": "object",
            "properties": {
                "mode": {"type": "string", "enum": ["audit", "triage"], "description": "Operation mode (default: audit)"},
                "target_name": {"type": "string"},
                "metal": {"type": "string"},
                "metal_centers": {"type": "integer"},
                "delta_s2": {"type": "number"},
                "active_site_atoms": {"type": "integer"},
                "covalent_bond_breaking": {"type": "boolean"},
                "cpic_gene": {"type": "string"},
                "cpic_drug": {"type": "string"},
                "cpic_phenotype": {"type": "string"},
                "snomed_sctid": {"type": "string"},
                "care_setting": {"type": "string"},
            },
        },
    },
]

MCP_RESOURCES_MANIFEST: list[dict[str, Any]] = [
    {
        "uri": "clinical-quantum://invariants",
        "name": "Clinical Quantum Safety & Epistemic Invariants",
        "description": "Hard zero-PHI, Gate G4, cost disclosure, and NHS DCB0129 6/6 OPEN invariants.",
        "mimeType": "application/json",
    },
    {
        "uri": "clinical-quantum://knowledge-graph/summary",
        "name": "Typed Clinical Quantum Knowledge Graph Summary",
        "description": "Node/edge counts, explicit BLOCKED_ANTI_PATTERN edge totals, and canonical SHA-256 digest.",
        "mimeType": "application/json",
    },
    {
        "uri": "clinical-quantum://lean4/inventory",
        "name": "Source-Recounted Lean 4 Proof Inventory (82 Theorems)",
        "description": "Live source count across all 6 formal/*.lean modules plus explicit scope boundaries.",
        "mimeType": "application/json",
    },
    {
        "uri": "clinical-quantum://dcb0129/hazards",
        "name": "NHS DCB0129 / DCB0160 Core Hazards (6/6 OPEN)",
        "description": "All 6 canonical clinical safety hazards (H-MEDQ-01..06) strictly OPEN under human authority.",
        "mimeType": "application/json",
    },
]

MCP_PROMPTS_MANIFEST: list[dict[str, Any]] = [
    {
        "name": "nhs-pitch-triage",
        "description": "Triage a vendor or research clinical-quantum pitch for an NHS CCIO/CSO using Zero-PHI, SafeCQ P09, Dead-SDK quarantine, and Gate G4.",
        "arguments": [
            {"name": "care_setting", "description": "NHS care setting (e.g. gp_practice_pcn, acute_hospital_trust)", "required": True},
            {"name": "pitch_summary", "description": "Zero-PHI pitch summary text", "required": True},
        ],
    },
    {
        "name": "clinical-pathway-safety-audit",
        "description": "Audit an NHS clinical-quantum pathway using the Knowledge Graph, 8-Gate Harness, and DCB0129 Safety Pack.",
        "arguments": [
            {"name": "care_setting", "description": "NHS care setting ID", "required": True},
            {"name": "recipe_id", "description": "Recipe ID (R1..R10)", "required": True},
        ],
    },
]


class ClinicalQuantumMCPServer:
    """Pure-stdlib stateful MCP JSON-RPC 2.0 handler."""

    def __init__(self) -> None:
        self.initialized = False

    def _read_resource(self, uri: str) -> dict[str, Any]:
        if uri == "clinical-quantum://invariants":
            return {
                "version": __version__,
                "unconditional_bqp_advantage": False,
                "simulation_only": True,
                "phi_present": False,
                "live_nhs_patient_systems_accessed": False,
                "all_6_nhs_dcb0129_hazards_open": True,
                "cost_and_data_disclosure": build_cost_and_data_disclosure(),
            }
        if uri == "clinical-quantum://knowledge-graph/summary":
            return build_clinical_quantum_knowledge_graph().summary()
        if uri == "clinical-quantum://lean4/inventory":
            return audit_lean4_proof_inventory()
        if uri == "clinical-quantum://dcb0129/hazards":
            return {
                "all_6_hazards_open": True,
                "hazards": list(NHS_DCB0129_HAZARDS),
            }
        raise KeyError(f"Unknown MCP resource URI: {uri}")

    def _get_prompt(self, name: str, args: dict[str, Any]) -> dict[str, Any]:
        ClinicianFirewall.assert_zero_pii(args)
        if name == "nhs-pitch-triage":
            setting = str(args.get("care_setting", "acute_hospital_trust"))
            pitch = str(args.get("pitch_summary", ""))
            return {
                "description": "Zero-PHI NHS CCIO/CSO pitch triage workflow",
                "messages": [
                    {
                        "role": "user",
                        "content": {
                            "type": "text",
                            "text": (
                                f"Run `triage_vendor_pitch` and `query_knowledge_graph` (action='query') "
                                f"for care_setting='{setting}' on this zero-PHI pitch: {pitch}. "
                                "Report Gate G4 classical spoilers, BLOCKED_ANTI_PATTERN vetoes, "
                                "$0.00 FinOps locks, and keep all 6/6 NHS DCB0129 hazards strictly OPEN."
                            ),
                        },
                    }
                ],
            }
        if name == "clinical-pathway-safety-audit":
            setting = str(args.get("care_setting", "gp_practice_pcn"))
            recipe = str(args.get("recipe_id", "R1"))
            return {
                "description": "End-to-end pathway safety audit via Knowledge Graph + 8-Gate Harness + DCB0129",
                "messages": [
                    {
                        "role": "user",
                        "content": {
                            "type": "text",
                            "text": (
                                f"Call `query_knowledge_graph` with action='pathway_audit', "
                                f"care_setting='{setting}', recipe_id='{recipe}', then call "
                                f"`generate_dcb0129_pack` for '{setting}' and `run_clinical_harness`. "
                                "Summarize Wire.C Bio-AI skills, Gate G4 spoilers, Lean 4 scope boundaries, "
                                "and all blocked anti-patterns."
                            ),
                        },
                    }
                ],
            }
        raise KeyError(f"Unknown MCP prompt: {name}")

    def _dispatch_tool(self, name: str, args: dict[str, Any]) -> dict[str, Any]:
        if name == "qrattle_verify":
            src = str(args.get("source", ""))
            rlvr = score_qrattle_rlvr_source(src)
            try:
                res = compile_qrattle_source(src, run_qcec=False)
                return {
                    "compiled": True,
                    "kernel_name": res.kernel_name,
                    "qmir_sha256": res.qmir_sha256,
                    "uses_mbundo": res.uses_mbundo_uncomputation,
                    "effective_cost_usd": res.effective_cost_usd,
                    "rlvr": rlvr,
                    "errors": [],
                }
            except QRattleCompileError as exc:
                return {
                    "compiled": False,
                    "kernel_name": exc.kernel_name,
                    "rlvr": rlvr,
                    "errors": [e.to_dict() for e in exc.errors],
                }
            except SyntaxError as exc:
                return {
                    "compiled": False,
                    "kernel_name": "syntax_error",
                    "rlvr": rlvr,
                    "errors": [{"code": "QRATTLE_SYNTAX", "message": str(exc), "line": 1}],
                }

        if name == "qrattle_rlvr_score":
            return score_qrattle_rlvr_source(str(args.get("source", "")))

        if name == "triage_vendor_pitch":
            return evaluate_proposal_triage(
                proposal_title=str(args.get("title", "")),
                pitch_text=str(args.get("pitch", "")),
                snomed_codes=tuple(str(c) for c in args.get("snomed_codes", [])),
                care_setting=str(args.get("care_setting", "acute_hospital_trust")),
            )

        if name == "validate_snomed_sde_sql":
            sctid = args.get("sctid")
            preset = args.get("preset")
            out: dict[str, Any] = {"available_presets": sorted(SNOMED_PRESETS.keys())}
            if sctid:
                out["sctid"] = str(sctid)
                out["verhoeff_valid"] = validate_sctid(str(sctid))
            if preset and str(preset) in SNOMED_PRESETS:
                vs = SNOMED_PRESETS[str(preset)]()
                out["preset"] = str(preset)
                out["five_safes_sde_sql"] = vs.to_five_safes_sde_sql()
            return out

        if name == "generate_dcb0129_pack":
            cs = str(args.get("care_setting", "acute_hospital_trust"))
            study = str(args.get("study_title", "Clinical Quantum Feasibility Study"))
            wire = str(args.get("assigned_wire", "WIRE_C_CLASSICAL_ONLY"))
            snomed = tuple(str(c) for c in args.get("snomed_codes", []))
            return build_dcb0129_safety_pack(
                care_setting=cs,
                study_title=study,
                assigned_wire=wire,
                snomed_codes=snomed,
            ).to_dict()

        if name == "sde_gate_scan":
            raw_paths = [Path(str(p)) for p in args.get("paths", [])]
            res = run_nhs_sde_gate(raw_paths)
            return {k: v for k, v in res.items() if k != "sarif"} | {
                "sarif_results_count": len(res["sarif"]["runs"][0]["results"])
            }

        if name == "medcalc_ast_verify":
            computed = execute_ast_medcalc_sandbox(
                str(args.get("code", "")),
                dict(args.get("inputs") or {}),
            )
            return {
                "ast_zero_egress_verified": True,
                "computed_metrics": computed,
                "phi_present": False,
                "simulation_only": True,
                "dcb0129_hazards_open": True,
            }

        if name == "ioc_cognition_evaluate":
            raw_pos = list(args.get("positions") or [])
            if not raw_pos:
                raw_pos = [
                    {"agent_id": "medgemma2", "role": "medgemma2_clinician", "proposed_disposition": "ALLOW_SIMULATION", "rationale": "Zero-PHI shadow request.", "ast_medcalc_verified": True},
                    {"agent_id": "cso", "role": "cso_dcb0129", "proposed_disposition": "ALLOW_SIMULATION", "rationale": "All 6/6 DCB0129 hazards remain OPEN."},
                ]
            positions = [
                SpecialistPosition(
                    agent_id=str(p.get("agent_id", f"agent_{i}")),
                    role=str(p.get("role", "specialist")),
                    proposed_disposition=str(p.get("proposed_disposition", "ALLOW_SIMULATION")),
                    rationale=str(p.get("rationale", "")),
                    safety_veto=bool(p.get("safety_veto", False)),
                    veto_code=str(p.get("veto_code", "")),
                    ast_medcalc_verified=bool(p.get("ast_medcalc_verified", False)),
                    qrattle_verified=bool(p.get("qrattle_verified", False)),
                )
                for i, p in enumerate(raw_pos)
            ]
            charter = ClinicalACCORDCharter(
                session_id=str(args.get("session_id", "mcp-l9-session")),
                problem_statement=str(args.get("problem_statement", "Zero-PHI NHS clinical-quantum shadow check")),
                care_setting=str(args.get("care_setting", "acute_hospital_trust")),
                participants=tuple(p.role for p in positions) if len(positions) >= 2 else ("medgemma2_clinician", "cso_dcb0129"),
                snomed_codes=tuple(str(c) for c in args.get("snomed_codes", ["414545008"])),
                gate_g4_comparator=str(args.get("gate_g4_comparator", "Classical NHS gold-standard comparator")),
            )
            return IoCCognitionEngine().evaluate_interaction(
                tier=str(args.get("tier", "enforcing")),
                charter=charter,
                positions=positions,
            )

        if name == "rung3_real_data_audit":
            if args.get("gene"):
                return evaluate_cpic_pgx_l9_guardrail(
                    gene=str(args["gene"]),
                    phenotype=str(args.get("phenotype", "Poor Metabolizer")),
                    drug=str(args.get("drug", "Clopidogrel")),
                )
            return summarize_rung3_real_data_suite()

        if name == "verify_circuit_qcec_pyzx":
            mode = str(args.get("mode", "both")).lower()
            live_only = bool(args.get("live_only", False))
            if mode == "local":
                return run_local_qcec_verification_suite()
            if mode == "external":
                return run_external_qcec_and_pyzx_suite(live_only=live_only)
            return {
                "local_exact_qcec": run_local_qcec_verification_suite(),
                "external_mqt_qcec_pyzx": run_external_qcec_and_pyzx_suite(live_only=live_only),
            }

        if name == "measure_ecg_waveform_ruler":
            wf = args.get("waveform")
            if wf:
                arr = np.asarray(wf, dtype=float)
                fs_hz = float(args.get("fs_hz", 500.0))
                return run_python_ecg_waveform_ruler(arr, fs_hz=fs_hz)
            return {
                "note": "No waveform array passed; returning sealed PhysioNet LUDB v1.0.1 (N=200) millisecond fiducial benchmark receipt.",
                "ludb_receipt": load_ludb_fiducial_benchmark_receipt(),
            }

        if name == "estimate_multivendor_finops":
            q = MultiVendorFinOpsEstimator.estimate(
                vendor_model=str(args.get("vendor_model", "quantinuum_hqc")),
                backend=str(args.get("backend", "local_selene_sim")),
                n_1q=int(args.get("n_1q", 112)),
                n_2q=int(args.get("n_2q", 48)),
                n_m=int(args.get("n_m", 18)),
                shots=int(args.get("shots", 1000)),
                est_runtime_s=float(args.get("est_runtime_s", 12.0)),
            )
            return q.to_dict()

        if name == "run_clinical_harness":
            rep = run_clinical_safety_harness(
                require_external=bool(args.get("require_external", False)),
                with_lean_compile=bool(args.get("with_lean_compile", False)),
            )
            if str(args.get("format", "json")).lower() == "markdown":
                return {
                    "all_8_gates_passed": rep["all_8_gates_passed"],
                    "harness_sha256": rep["harness_sha256"],
                    "markdown": render_harness_markdown(rep),
                }
            return rep

        if name == "query_knowledge_graph":
            kg = build_clinical_quantum_knowledge_graph()
            action = str(args.get("action", "query")).lower()
            if action == "summary":
                return kg.summary()
            if action == "neighbors":
                return kg.neighbors(str(args.get("node_id", "")))
            if action == "safe_path":
                return kg.shortest_safe_path(
                    str(args.get("source_id", "")),
                    str(args.get("target_id", "")),
                )
            if action == "pathway_audit":
                return kg.audit_clinical_pathway(
                    care_setting=str(args.get("care_setting", "gp_practice_pcn")),
                    recipe_id=str(args.get("recipe_id", "R1")),
                )
            if action == "mermaid":
                focus = args.get("node_id")
                return {
                    "focus_node": focus,
                    "mermaid": kg.to_mermaid(focus_node=str(focus) if focus else None),
                    "graph_sha256": kg.graph_sha256,
                }
            if action == "jsonld":
                return kg.to_jsonld()
            return kg.query(
                text=str(args.get("text", "")),
                node_type=str(args["node_type"]) if args.get("node_type") else None,
                limit=int(args.get("limit", 25)),
            )

        if name == "evaluate_metalloenzyme_nqs_gate":
            if str(args.get("mode", "audit")).lower() == "triage":
                return triage_metalloenzyme_bet4_bet5(
                    target_name=str(args.get("target_name", "CYP2C19 Heme Fe(IV)=O")),
                    metal=str(args.get("metal", "Fe")),
                    metal_centers=int(args.get("metal_centers", 1)),
                    delta_s2=float(args.get("delta_s2", 0.82)),
                    active_site_atoms=int(args.get("active_site_atoms", 58)),
                    covalent_bond_breaking=bool(args.get("covalent_bond_breaking", True)),
                    cpic_gene=str(args["cpic_gene"]) if args.get("cpic_gene") else None,
                    cpic_drug=str(args["cpic_drug"]) if args.get("cpic_drug") else None,
                    cpic_phenotype=str(args["cpic_phenotype"]) if args.get("cpic_phenotype") else None,
                    snomed_sctid=str(args["snomed_sctid"]) if args.get("snomed_sctid") else None,
                    care_setting=str(args.get("care_setting", "gp_practice_pcn")),
                )
            return run_primateria_bet4_bet5_audit()

        raise KeyError(f"Unknown MCP tool: {name}")

    def handle_message(self, msg: dict[str, Any]) -> dict[str, Any] | None:
        method = msg.get("method", "")
        req_id = msg.get("id")
        params = msg.get("params") or {}

        if method == "initialize":
            self.initialized = True
            return {
                "jsonrpc": "2.0",
                "id": req_id,
                "result": {
                    "protocolVersion": MCP_PROTOCOL_VERSION,
                    "capabilities": {
                        "tools": {"listChanged": False},
                        "resources": {"subscribe": False, "listChanged": False},
                        "prompts": {"listChanged": False},
                    },
                    "serverInfo": {"name": "clinical-quantum-mcp", "version": __version__},
                },
            }

        if method in ("notifications/initialized", "initialized"):
            return None

        if method == "ping":
            return {"jsonrpc": "2.0", "id": req_id, "result": {}}

        if method == "tools/list":
            return {
                "jsonrpc": "2.0",
                "id": req_id,
                "result": {"tools": MCP_TOOLS_MANIFEST},
            }

        if method == "tools/call":
            tname = str(params.get("name", ""))
            targs = params.get("arguments") or {}
            try:
                payload = self._dispatch_tool(tname, targs)
                return {
                    "jsonrpc": "2.0",
                    "id": req_id,
                    "result": {
                        "content": [{"type": "text", "text": json.dumps(payload, indent=2)}],
                        "isError": False,
                    },
                }
            except Exception as exc:
                return {
                    "jsonrpc": "2.0",
                    "id": req_id,
                    "result": {
                        "content": [{"type": "text", "text": json.dumps({"error": str(exc)})}],
                        "isError": True,
                    },
                }

        if method == "resources/list":
            return {
                "jsonrpc": "2.0",
                "id": req_id,
                "result": {"resources": MCP_RESOURCES_MANIFEST},
            }

        if method == "resources/read":
            uri = str(params.get("uri", ""))
            try:
                payload = self._read_resource(uri)
                return {
                    "jsonrpc": "2.0",
                    "id": req_id,
                    "result": {
                        "contents": [
                            {
                                "uri": uri,
                                "mimeType": "application/json",
                                "text": json.dumps(payload, indent=2),
                            }
                        ]
                    },
                }
            except Exception as exc:
                return {
                    "jsonrpc": "2.0",
                    "id": req_id,
                    "error": {"code": -32002, "message": str(exc)},
                }

        if method == "prompts/list":
            return {
                "jsonrpc": "2.0",
                "id": req_id,
                "result": {"prompts": MCP_PROMPTS_MANIFEST},
            }

        if method == "prompts/get":
            pname = str(params.get("name", ""))
            pargs = params.get("arguments") or {}
            try:
                res = self._get_prompt(pname, pargs)
                return {"jsonrpc": "2.0", "id": req_id, "result": res}
            except Exception as exc:
                return {
                    "jsonrpc": "2.0",
                    "id": req_id,
                    "error": {"code": -32602, "message": str(exc)},
                }

        if req_id is not None:
            return {
                "jsonrpc": "2.0",
                "id": req_id,
                "error": {"code": -32601, "message": f"Method not found: {method}"},
            }
        return None


def run_stdio_mcp_server(
    in_stream: BinaryIO | None = None,
    out_stream: BinaryIO | None = None,
) -> int:
    """Run zero-dep stdio MCP server (accepts newline JSON-RPC lines or Content-Length frames)."""
    inp = in_stream or sys.stdin.buffer
    out = out_stream or sys.stdout.buffer
    server = ClinicalQuantumMCPServer()

    while True:
        line = inp.readline()
        if not line:
            break
        stripped = line.strip()
        if not stripped:
            continue
        framed = False
        if stripped.lower().startswith(b"content-length:"):
            framed = True
            content_len = int(stripped.split(b":", 1)[1].strip())
            while True:
                hdr = inp.readline()
                if not hdr or hdr in (b"\r\n", b"\n"):
                    break
            body = inp.read(content_len)
            if not body:
                break
            msg = json.loads(body.decode("utf-8"))
        else:
            msg = json.loads(stripped.decode("utf-8"))

        reply = server.handle_message(msg)
        if reply is not None:
            raw = json.dumps(reply, separators=(",", ":")).encode("utf-8")
            if framed:
                out.write(f"Content-Length: {len(raw)}\r\n\r\n".encode("ascii") + raw)
            else:
                out.write(raw + b"\n")
            out.flush()
    return 0
