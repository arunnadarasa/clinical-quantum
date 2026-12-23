"""Zero-Dependency Stdio MCP Server (`clinical-quantum mcp`) for AI Coding Agents & NHS SDEs.

Implements JSON-RPC 2.0 Model Context Protocol (`initialize`, `notifications/initialized`, `ping`,
`tools/list`, `tools/call`) over stdin/stdout supporting both newline-delimited JSON-RPC (MCP
2025-03-26 stdio transport) and `Content-Length` framing — using Python stdlib ONLY (`$0.00`,
100% air-gap safe).

Exposes 6 clinical-quantum verification & governance tools natively to Google Antigravity,
Claude Code, GitHub Copilot, OpenCode, OpenClaw, Hermes Agent, and Grok Build:
  1. `qrattle_verify`           — Compile & check `.qrattle` against all 25 error classes (`E001`–`E025`)
  2. `qrattle_rlvr_score`       — Deterministic `[0.0, 1.0]` RLVR verifiable reward + safety veto flags
  3. `triage_vendor_pitch`      — Zero-PHI + SafeCQ P09 + Dead-SDK + Verhoeff SNOMED + Gate G4 triage
  4. `validate_snomed_sde_sql`  — SNOMED CT Verhoeff check-digit validation + Five-Safes NHS SDE SQL
  5. `generate_dcb0129_pack`    — Care-setting NHS DCB0129 / CSC-QT safety pack (`6/6 OPEN`)
  6. `sde_gate_scan`            — Scan `.qrattle`/`.py` paths for PHI, dead SDKs, FinOps & `E001`–`E025`
"""
from __future__ import annotations

import json
from pathlib import Path
import sys
from typing import Any, BinaryIO

from clinical_quantum._version import __version__
from clinical_quantum.dcb0129 import build_dcb0129_safety_pack
from clinical_quantum.qrattle.compiler import QRattleCompileError, compile_qrattle_source
from clinical_quantum.qrattle.differential import score_qrattle_rlvr_source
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
