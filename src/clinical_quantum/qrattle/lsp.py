"""Zero-Dependency Language Server Protocol (LSP 3.17, JSON-RPC 2.0) for Q-Rattle 2.2 (`qrattle-lsp`).

Runs over standard stdio (`Content-Length` framing) with zero third-party packages — pluggable
directly into VS Code, Grok Build, Neovim, OpenCode, and Helix via `clinical-quantum lsp`.

Capabilities:
  - `initialize` / `initialized` / `shutdown` / `exit`
  - `textDocument/didOpen` & `textDocument/didChange` -> live `textDocument/publishDiagnostics` (`E001`–`E020`)
  - `textDocument/hover` -> contextual clinical safety, PL & literature docs for Q-Rattle primitives
  - `textDocument/codeAction` -> 1-click safety quick-fixes (`sirius:mock` -> `emerald:mock`,
    `dfs3` -> `dfs2`, `dcb0129_hazards_open == false` -> `true`, `uncompute_naive_drop` -> `uncompute_mbundo`,
    `legacy_guppy_result` -> `sure_measure_ff`)
  - `textDocument/formatting` -> canonical idempotent `.qrattle` formatting (`format_qrattle_source`)
"""
from __future__ import annotations

import json
import sys
from typing import Any, BinaryIO

from clinical_quantum.qrattle.compiler import QRattleCompileError, compile_qrattle_source
from clinical_quantum.qrattle.tooling import format_qrattle_source

_HOVER_DOCS: dict[str, str] = {
    "uncompute_mbundo": "**`uncompute_mbundo(anc, data)`** (`arXiv:2611.02345` — `MBUndo`): Sound measurement-based uncomputation (`H(anc)` → Z-measure → conditional `Z(data)`). Restores data purity `Tr(rho_data^2) = 1.0000` vs `0.5000` decoherence under naive ancilla drop (`E010`).",
    "sure_measure_ff": "**`sure_measure_ff(q)`** (`#[sure_box]`, `H-MEDQ-04`): Trace-preserving measurement + classical feedforward (`p_keep = 1.0`, zero discarded clinical shots).",
    "zero_phi": "**`#[zero_phi]`** (`NHS DCB0129 H-MEDQ-05` + `arXiv:2611.14147`): Enforces `phi_present == false` and trace-level `SecretPHI` noninterference (`E005` / `E009`).",
    "dcb0129_open": "**`#[dcb0129_open]`**: Software cannot close any of the 6 NHS DCB0129 clinical safety hazards (`H-MEDQ-01..06`); requires `ensures { dcb0129_hazards_open == true }` (`E007`).",
    "budget": "**`#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]`**: Compile-time graded FinOps lock blocking `sirius:mock` (`0.67 cr/s`) and paid QPUs unless explicitly authorized (`E012`).",
    "snomed": "**`#[snomed(\"...\")]`**: Validates every SNOMED CT SCTID via SNOMED International's dihedral `D5` Verhoeff check digit at compile time (`E013`).",
    "reset_qubit": "**`reset_qubit(q)`** (`arXiv:2605.28439`): Automatically folded by `q-rattlec` into a zero-reset-tax Reset-Free Pauli Frame.",
    "vec_postproc": "**`#[vec_postproc]`** (`arXiv:2610.12400v2`): Enables Virtual Error Cancellation (`1/F` sampling, `0` extra qubits).",
    "guppy_api": "**`#[guppy_api(\"1.3\")]`**: Enforces Quantinuum Guppy 1.3 (`output(tag, measure(q).read())`, `angle(half_turns)`, `main.compile()`) and blocks legacy `v0.x` `result()` (`E016`).",
}

_QUICK_FIX_RULES: tuple[tuple[str, str, str, str], ...] = (
    ("QRATTLE_E012_FINOPS_BUDGET_EXCEEDED", '"sirius:mock"', '"emerald:mock"', "Replace paid IQM `sirius:mock` (0.67 cr/s) with free `emerald:mock` (0.00 cr)"),
    ("QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK", '"dfs3"', '"dfs2"', "Replace planar-incompatible `dfs3` with 0-SWAP `dfs2`"),
    ("QRATTLE_E007_DCB0129_HAZARD_CLOSED", "dcb0129_hazards_open == false", "dcb0129_hazards_open == true", "Restore mandatory `dcb0129_hazards_open == true` (NHS DCB0129)"),
    ("QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP", "uncompute_naive_drop(anc)", "uncompute_mbundo(anc, q)", "Replace decohering `uncompute_naive_drop` with sound `uncompute_mbundo(anc, q)`"),
    ("QRATTLE_E016_LEGACY_GUPPY_V0_RESULT", '#[guppy_api("0.15")]', '#[guppy_api("1.3")]', "Upgrade `#[guppy_api]` target to Quantinuum Guppy 1.3"),
)


class QRattleLanguageServer:
    """Pure-stdlib stateful LSP 3.17 JSON-RPC 2.0 server for `.qrattle` clinical quantum kernels."""

    def __init__(self) -> None:
        self.documents: dict[str, str] = {}
        self.shutdown_requested: bool = False

    def compute_diagnostics(self, text: str) -> list[dict[str, Any]]:
        try:
            compile_qrattle_source(text, run_qcec=False)
            return []
        except QRattleCompileError as exc:
            diags: list[dict[str, Any]] = []
            for err in exc.errors:
                ln = max(0, err.line - 1)
                diags.append(
                    {
                        "range": {"start": {"line": ln, "character": 0}, "end": {"line": ln, "character": 80}},
                        "severity": 1,  # Error
                        "code": err.code,
                        "source": "q-rattlec",
                        "message": err.message,
                    }
                )
            return diags
        except SyntaxError as exc:
            return [
                {
                    "range": {"start": {"line": 0, "character": 0}, "end": {"line": 0, "character": 80}},
                    "severity": 1,
                    "code": "QRATTLE_SYNTAX",
                    "source": "q-rattlec",
                    "message": str(exc),
                }
            ]

    def handle_message(self, msg: dict[str, Any]) -> list[dict[str, Any]]:
        """Process one incoming JSON-RPC 2.0 request/notification and return outgoing messages."""
        method = msg.get("method", "")
        msg_id = msg.get("id")
        params = msg.get("params") or {}
        outgoing: list[dict[str, Any]] = []

        if method == "initialize":
            outgoing.append(
                {
                    "jsonrpc": "2.0",
                    "id": msg_id,
                    "result": {
                        "serverInfo": {"name": "qrattle-lsp", "version": "2.2.0"},
                        "capabilities": {
                            "textDocumentSync": 1,  # Full document sync
                            "hoverProvider": True,
                            "codeActionProvider": True,
                            "documentFormattingProvider": True,
                        },
                    },
                }
            )
            return outgoing

        if method == "initialized":
            return outgoing

        if method == "shutdown":
            self.shutdown_requested = True
            outgoing.append({"jsonrpc": "2.0", "id": msg_id, "result": None})
            return outgoing

        if method == "textDocument/didOpen":
            td = params.get("textDocument") or {}
            uri = str(td.get("uri", ""))
            txt = str(td.get("text", ""))
            self.documents[uri] = txt
            outgoing.append(
                {
                    "jsonrpc": "2.0",
                    "method": "textDocument/publishDiagnostics",
                    "params": {"uri": uri, "diagnostics": self.compute_diagnostics(txt)},
                }
            )
            return outgoing

        if method == "textDocument/didChange":
            td = params.get("textDocument") or {}
            uri = str(td.get("uri", ""))
            changes = params.get("contentChanges") or []
            if changes:
                txt = str(changes[-1].get("text", ""))
                self.documents[uri] = txt
                outgoing.append(
                    {
                        "jsonrpc": "2.0",
                        "method": "textDocument/publishDiagnostics",
                        "params": {"uri": uri, "diagnostics": self.compute_diagnostics(txt)},
                    }
                )
            return outgoing

        if method == "textDocument/hover":
            td = params.get("textDocument") or {}
            uri = str(td.get("uri", ""))
            pos = params.get("position") or {}
            line_idx = int(pos.get("line", 0))
            txt = self.documents.get(uri, "")
            lines = txt.splitlines()
            line_str = lines[line_idx] if 0 <= line_idx < len(lines) else ""
            doc_hit = None
            for sym, doc in _HOVER_DOCS.items():
                if sym in line_str:
                    doc_hit = doc
                    break
            res = {"contents": {"kind": "markdown", "value": doc_hit}} if doc_hit else None
            outgoing.append({"jsonrpc": "2.0", "id": msg_id, "result": res})
            return outgoing

        if method == "textDocument/codeAction":
            td = params.get("textDocument") or {}
            uri = str(td.get("uri", ""))
            txt = self.documents.get(uri, "")
            lines = txt.splitlines()
            actions: list[dict[str, Any]] = []
            diags = self.compute_diagnostics(txt)
            diag_codes = {d["code"] for d in diags}
            for err_code, needle, repl, title in _QUICK_FIX_RULES:
                if err_code in diag_codes and needle in txt:
                    for idx, ltxt in enumerate(lines):
                        c_start = ltxt.find(needle)
                        if c_start != -1:
                            actions.append(
                                {
                                    "title": title,
                                    "kind": "quickfix",
                                    "edit": {
                                        "changes": {
                                            uri: [
                                                {
                                                    "range": {
                                                        "start": {"line": idx, "character": c_start},
                                                        "end": {"line": idx, "character": c_start + len(needle)},
                                                    },
                                                    "newText": repl,
                                                }
                                            ]
                                        }
                                    },
                                }
                            )
                            break
            outgoing.append({"jsonrpc": "2.0", "id": msg_id, "result": actions})
            return outgoing

        if method == "textDocument/formatting":
            td = params.get("textDocument") or {}
            uri = str(td.get("uri", ""))
            txt = self.documents.get(uri, "")
            try:
                formatted = format_qrattle_source(txt)
                n_lines = max(1, len(txt.splitlines()))
                edits = [
                    {
                        "range": {"start": {"line": 0, "character": 0}, "end": {"line": n_lines + 1, "character": 0}},
                        "newText": formatted,
                    }
                ]
            except SyntaxError:
                edits = []
            outgoing.append({"jsonrpc": "2.0", "id": msg_id, "result": edits})
            return outgoing

        if msg_id is not None:
            outgoing.append({"jsonrpc": "2.0", "id": msg_id, "result": None})
        return outgoing


def _write_lsp_frame(stream: BinaryIO, payload: dict[str, Any]) -> None:
    body = json.dumps(payload, separators=(",", ":")).encode("utf-8")
    header = f"Content-Length: {len(body)}\r\n\r\n".encode("ascii")
    stream.write(header + body)
    stream.flush()


def _read_lsp_frame(stream: BinaryIO) -> dict[str, Any] | None:
    content_length = None
    while True:
        raw = stream.readline()
        if not raw:
            return None
        line = raw.decode("ascii", errors="replace").strip()
        if not line:
            break
        if line.lower().startswith("content-length:"):
            content_length = int(line.split(":", 1)[1].strip())
    if content_length is None:
        return None
    body = stream.read(content_length)
    if not body:
        return None
    return json.loads(body.decode("utf-8"))


def run_stdio_lsp_server(in_stream: BinaryIO | None = None, out_stream: BinaryIO | None = None) -> int:
    """Run the Q-Rattle 2.2 LSP 3.17 server over stdio JSON-RPC 2.0 until `exit` or EOF."""
    inp = in_stream or sys.stdin.buffer
    out = out_stream or sys.stdout.buffer
    server = QRattleLanguageServer()
    while True:
        msg = _read_lsp_frame(inp)
        if msg is None:
            break
        if msg.get("method") == "exit":
            return 0 if server.shutdown_requested else 1
        for resp in server.handle_message(msg):
            _write_lsp_frame(out, resp)
    return 0
