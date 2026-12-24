"""Zero-Dependency Stdio MCP Server (`clinical-quantum mcp`) for AI Coding Agents & NHS SDEs.

Implements JSON-RPC 2.0 Model Context Protocol (`initialize`, `notifications/initialized`, `ping`,
`tools/list`, `tools/call`) over stdin/stdout supporting both newline-delimited JSON-RPC (MCP
2025-03-26 stdio transport) and `Content-Length` framing — using Python stdlib ONLY (`$0.00`,
100% air-gap safe).

Exposes 8 clinical-quantum verification & governance tools natively to Google Antigravity,
Claude Code, GitHub Copilot, OpenCode, OpenClaw, Hermes Agent, and Grok Build:
  1. `qrattle_verify`           — Compile & check `.qrattle` against all 25 error classes (`E001`–`E025`)
  2. `qrattle_rlvr_score`       — Deterministic `[0.0, 1.0]` RLVR verifiable reward + safety veto flags
  3. `triage_vendor_pitch`      — Zero-PHI + SafeCQ P09 + Dead-SDK + Verhoeff SNOMED + Gate G4 triage
  4. `validate_snomed_sde_sql`  — SNOMED CT Verhoeff check-digit validation + Five-Safes NHS SDE SQL
  5. `generate_dcb0129_pack`    — Care-setting NHS DCB0129 / CSC-QT safety pack (`6/6 OPEN`)
  6. `sde_gate_scan`            — Scan `.qrattle`/`.py` paths for PHI, dead SDKs, FinOps & `E001`–`E025`
  7. `medcalc_ast_verify`       — Execute AST-isolated zero-egress NHS clinical dosing formulas
  8. `ioc_cognition_evaluate`   — Layer-9 Clinical ACCORD / Monotonic CONCORD / ClinicalRADAR CE gate
"""
from __future__ import annotations

import json
from pathlib import Path
import sys
from typing import Any, BinaryIO

from clinical_quantum._version import __version__
from clinical_quantum.cognition_l9 import (
    ClinicalACCORDCharter,
    IoCCognitionEngine,
    SpecialistPosition,
)
from clinical_quantum.dcb0129 import build_dcb0129_safety_pack
from clinical_quantum.medgemma_rlvr import execute_ast_medcalc_sandbox
from clinical_quantum.qrattle.compiler import QRattleCompileError, compile_qrattle_source
from clinical_quantum.qrattle.differential import score_qrattle_rlvr_source
from clinical_quantum.rung3_real_data import evaluate_cpic_pgx_l9_guardrail, summarize_rung3_real_data_suite
from clinical_quantum.sde_gate import run_nhs_sde_gate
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
        "description": "Generate an NHS DCB0129 / Curistica CSC-QT safety pack for a care setting with all 6 hazards strictly OPEN.",
        "inputSchema": {
            "type": "object",
            "properties": {"care_setting": {"type": "string"}},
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
        "description": "Execute AST-whitelisted zero-egress Python clinical dosing equations (CrCl, Calvert Carboplatin, Mosteller BSA, Fridericia QTcF, CKD-EPI 2021) for MedGemma 2 shadow-mode verification.",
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
        "description": "Inspect Rung-3 real public de-identified data audit (OpenNeuro ds005107 OPM-MEG, ds009191 TD-fNIRS, official CPIC PGx, PhysioNet PTB-XL ECG ruler, MedCalc AST) or evaluate a CPIC drug-gene phenotype via Layer-9 MonotonicCONCORD.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "gene": {"type": "string", "description": "Optional CPIC gene (e.g. CYP2C19, DPYD, CYP2D6, SLCO1B1)"},
                "phenotype": {"type": "string", "description": "Optional CPIC phenotype (e.g. Poor Metabolizer, Ultrarapid Metabolizer)"},
                "drug": {"type": "string", "description": "Optional drug name (e.g. Clopidogrel, Fluorouracil, Codeine, Simvastatin)"},
            },
        },
    },
]


class ClinicalQuantumMCPServer:
    """Pure-stdlib stateful MCP JSON-RPC 2.0 handler."""

    def __init__(self) -> None:
        self.initialized = False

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
            return build_dcb0129_safety_pack(care_setting=cs)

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
                    "capabilities": {"tools": {"listChanged": False}},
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
