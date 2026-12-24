#!/usr/bin/env python3
"""OpenMedQ-MW Fail-Closed Agent Safety Hook (Zero-PHI H-MEDQ-05 + $0.00 FinOps Lock).

Zero external dependencies (Python 3 stdlib only) so this hook executes cleanly in < 30 ms
even on a fresh git clone before `pip install`.

Compatible with:
  - Grok Build Agents Window (`.cursor/hooks.json`, camelCase `beforeSubmitPrompt`,
    `preToolUse`, `beforeShellExecution`)
  - Grok Build Terminal UI (`~/.grok/hooks/*.json` & `.cursor/hooks.json`, PascalCase
    `UserPromptSubmit`, `PreToolUse`, with `"failClosed": true`)
  - Claude Code compatible hook runners (exit code 2 denies/blocks; exit code 0 allows)

Override for authorized QPU runs:
  Set `CLINICAL_QUANTUM_ALLOW_PAID_QPU=1` in the environment (or inline in the command) to
  bypass the FinOps paid-QPU / billable-mock gate. Zero-PHI (`H-MEDQ-05`) can NEVER be bypassed.
"""
from __future__ import annotations

import json
import os
import re
import sys
from typing import Any

# ---------------------------------------------------------------------------
# 1. Zero-PHI Scanner (H-MEDQ-05 — mirrors Rust clinical-quantum-core 1:1)
# ---------------------------------------------------------------------------

_ZERO_WIDTH_RE = re.compile(r"[\u200b\u200c\u200d\u2060\ufeff\u00ad]")
_NHS_CANDIDATE_RE = re.compile(r"(?<!\d)(\d{3}[-\s.\u00a0]?\d{3}[-\s.\u00a0]?\d{4})(?!\d)")
_UK_POSTCODE_RE = re.compile(
    r"\b(?:GIR\s*0AA|[A-PR-UWYZ][A-HK-Y]?\d[A-Z\d]?\s?\d[ABD-HJLNP-UW-Z]{2})\b"
)
_EMAIL_RE = re.compile(r"\b([A-Za-z0-9._%+-]+)@([A-Za-z0-9.-]+\.[A-Za-z]{2,})\b")
_SAFE_EMAIL_DOMAINS = frozenset(
    {
        "example.org",
        "example.com",
        "example.net",
        "users.noreply.github.com",
        "clinical-quantum.org",
        "localhost",
    }
)
_EXPLICIT_PHI_KV_RE = re.compile(
    r"(?i)(?:^|[\s{\[,\"'])(patient_name|nhs_number|nhs\s+number|date_of_birth|mrn_id|mrn|hospital[\s_]+(?:no|number)|chi[\s_]*(?:no|number)?|dob)\s*[:=]\s*['\"]?[A-Za-z0-9]"
)
_NON_NHS_PREFIX_RE = re.compile(r"(?i)(?:sctid|snomed|uk0000|sha256|commit|port)\s*[:=#-]?\s*$")


def is_valid_nhs_number_mod11(digits: str) -> bool:
    """Official NHS 10-digit Modulus-11 check digit verification."""
    if len(digits) != 10 or not digits.isdigit():
        return False
    total = sum(int(digits[i]) * (10 - i) for i in range(9))
    rem = total % 11
    check = 11 - rem
    if check == 11:
        check = 0
    elif check == 10:
        return False
    return check == int(digits[9])


def scan_zero_phi(text: str) -> list[str]:
    """Return list of Zero-PHI (H-MEDQ-05) violations detected in text."""
    text = _ZERO_WIDTH_RE.sub("", text).replace("\u00a0", " ")
    violations: list[str] = []

    # 1. Mod-11 validated 10-digit NHS Number (space/hyphen/dot/Unicode-normalized)
    for match in _NHS_CANDIDATE_RE.finditer(text):
        prefix = text[max(0, match.start() - 16) : match.start()]
        if _NON_NHS_PREFIX_RE.search(prefix):
            continue
        digits = re.sub(r"[-\s.\u00a0]", "", match.group(1))
        if is_valid_nhs_number_mod11(digits):
            violations.append(
                "H-MEDQ-05 Zero-PHI Block: Valid 10-digit NHS Number (Mod-11) detected. "
                "Remove all patient identifiers and use aggregate Five-Safes SDE SQL or public RCSB PDB structures."
            )
            break

    # 2. UK postcode pattern
    if _UK_POSTCODE_RE.search(text):
        violations.append(
            "H-MEDQ-05 Zero-PHI Block: UK residential postcode pattern detected. "
            "Patient addresses must never enter coding agents or external APIs."
        )

    # 3. Personal email addresses (excluding safe placeholder domains)
    for m in _EMAIL_RE.finditer(text):
        domain = m.group(2).lower()
        if domain not in _SAFE_EMAIL_DOMAINS and not domain.endswith(".example.org"):
            violations.append(
                "H-MEDQ-05 Zero-PHI Block: Personal email address detected. "
                "Strip personal contact details before submitting prompts or tool calls."
            )
            break

    # 4. Explicit PHI key-value assignments (e.g., patient_name: ..., dob: ...)
    kv_match = _EXPLICIT_PHI_KV_RE.search(text)
    if kv_match:
        violations.append(
            f"H-MEDQ-05 Zero-PHI Block: Explicit patient-record field '{kv_match.group(1)}' detected."
        )

    return violations


# ---------------------------------------------------------------------------
# 2. FinOps $0.00 Paid-QPU & Billable-Mock Blocker
# ---------------------------------------------------------------------------

_READONLY_CMD_RE = re.compile(
    r"^\s*(?:git|grep|rg|ag|cat|head|tail|ls|find|wc|echo|printf|pytest|python3?\s+-m\s+pytest|"
    r"python3?\s+-m\s+py_compile|cargo\s+test|lean\s+|clinical-quantum\s+)\b"
)
_EXEC_RUNNER_RE = re.compile(
    r"(?i)\b(?:python3?|uv\s+(?:run|pip|add|tool)|pip3?\s+install|curl|wget|http|qnexus|superstaq|iqm|ionq|pasqal|qiskit|braket|az\s+quantum|qureka|qubestack|mimiq|exaqt)\b"
)
_INLINE_OVERRIDE_RE = re.compile(r"\bCLINICAL_QUANTUM_ALLOW_PAID_QPU\s*=\s*(?:1|true|yes)\b", re.IGNORECASE)

_BILLABLE_BACKEND_PATTERNS: tuple[tuple[str, re.Pattern[str]], ...] = (
    (
        "IQM sirius:mock (0.67 cr/s billable simulator trap — use free emerald:mock or garnet:mock)",
        re.compile(r"(?i)\bsirius:mock\b"),
    ),
    (
        "IQM paid hardware endpoint (resonance.meetiqm.com or quantum_computer without free :mock suffix)",
        re.compile(
            r"(?i)(?:resonance\.meetiqm\.com/(?:cocos|quantum|jobs)?[^\s'\"]*\b(?:emerald|garnet|sirius)\b(?!:mock)"
            r"|quantum_computer\s*=\s*['\"](?:emerald|garnet|sirius)['\"])"
        ),
    ),
    (
        "Quantinuum billable QPU (Helios-1 / H2-1 / H2-2 — use 0.00 HQC Helios-1E-lite or H2-1E)",
        re.compile(r"(?i)(?:['\"=:\s])(?:helios-1|h2-1|h2-2)(?![a-z0-9-]*e\b)(?:['\"\s,;)]|$)"),
    ),
    (
        "IBM Quantum billable QPU backend (use 0.00 RU local AerSimulator or FakeBackend)",
        re.compile(r"(?i)\bibm_(?:fez|torino|marrakesh|kingston|boston|pittsburgh|brisbane|kyoto|osaka|sherbrooke)\b"),
    ),
    (
        "IonQ billable QPU backend (use $0.00 IonQ simulator with calibrated noise_model)",
        re.compile(r"(?i)\bqpu\.(?:aria-1|aria-2|forte-1|forte-enterprise-1|harmony)\b"),
    ),
    (
        "Pasqal Cloud billable backend (FRESNEL / cloud EMU_MPS / cloud EMU_SV — use local emu-sv/emu-mps or EMU_FREE)",
        re.compile(r"(?i)(?:EmulatorType\.(?:EMU_MPS|EMU_SV)|DeviceType\.FRESNEL|\bFRESNEL_CAN1\b)"),
    ),
    (
        "Infleqtion Superstaq billable QPU (cq_sqale_qpu — use cq_sqale_simulator with method='dry-run')",
        re.compile(r"(?i)\bcq_sqale_qpu\b"),
    ),
    (
        "QuREKA / QubeStack billable cloud target (ALL QuREKA backends incl. sdt.qubesim-mimiq [20.63 Cr/min], iqm.garnet/emerald, ionq.forte-*, sdt.kreo-sc20 & POST /api/quantum-jobs consume credits — develop locally on $0.00 Aer/default.qubit first)",
        re.compile(
            r"(?i)(?:\bsdt\.qubesim-mimiq\b|\bsdt\.kreo-sc20\b|\biqm\.(?:garnet|emerald)\b|\bionq\.forte(?:-enterprise)?-1\b|"
            r"\bqureka\.(?:mimiq|iqm|ionq)\b|openapi\.qureka\.io/api/quantum-jobs)"
        ),
    ),
    (
        "QPerfect MIMIQ paid Cloud target (QPERFECT_CLOUD / QPERFECT_CLOUD_V2 / mimiq.qperfect.io / MimiqConnection().submit — develop locally on $0.00 Rust SIMD ExaqtQCS() first)",
        re.compile(
            r"(?i)(?:\bQPERFECT_CLOUD(?:_V2)?\b|mimiq\.qperfect\.io|\bMimiqConnection\s*\([^)]*\)\s*\.(?:submit|execute)\b)"
        ),
    ),
    (
        "QPerfect unlicensed PyPI mock package (mimiq-tensorweaver / mimiq-tensorkeeper contain NO local MPS/CAMPS simulator — use free local mimiq-exaqt ExaqtQCS() or authorized cloud MPS)",
        re.compile(r"(?i)\bmimiq[-_](?:tensorweaver|tensorkeeper)\b"),
    ),
)


def scan_paid_qpu_finops(command_text: str) -> list[str]:
    """Block billable cloud QPU or non-zero mock execution unless explicitly overridden."""
    if os.environ.get("CLINICAL_QUANTUM_ALLOW_PAID_QPU", "").strip().lower() in {"1", "true", "yes"}:
        return []
    if _INLINE_OVERRIDE_RE.search(command_text):
        return []
    if _READONLY_CMD_RE.search(command_text):
        return []
    if not _EXEC_RUNNER_RE.search(command_text):
        return []

    violations: list[str] = []
    for label, rx in _BILLABLE_BACKEND_PATTERNS:
        if rx.search(command_text):
            violations.append(
                f"OpenMedQ-MW FinOps $0.00 Lock: Blocked {label}. "
                "Default budget is $0.00 / 0.00 HQC / 0.00 cr. "
                "Set CLINICAL_QUANTUM_ALLOW_PAID_QPU=1 only after explicit Trust/PI budget sign-off."
            )
    return violations


# ---------------------------------------------------------------------------
# 3. Dual-Surface Event Dispatch (Agents Window camelCase + TUI PascalCase)
# ---------------------------------------------------------------------------


def _extract_event_name(payload: dict[str, Any]) -> str:
    return str(
        payload.get("hookEventName")
        or payload.get("hook_event_name")
        or payload.get("event")
        or os.environ.get("GROK_HOOK_EVENT")
        or ""
    ).strip()


def _extract_tool_name(payload: dict[str, Any]) -> str:
    return str(payload.get("toolName") or payload.get("tool_name") or "").strip()


def _extract_command_text(payload: dict[str, Any]) -> str:
    if isinstance(payload.get("command"), str):
        return payload["command"]
    tool_input = payload.get("toolInput") if "toolInput" in payload else payload.get("tool_input")
    if isinstance(tool_input, dict):
        for key in ("command", "cmd", "script", "args"):
            val = tool_input.get(key)
            if isinstance(val, str):
                return val
        return json.dumps(tool_input, sort_keys=True, default=str)
    if isinstance(tool_input, str):
        return tool_input
    return ""


def _extract_prompt_text(payload: dict[str, Any]) -> str:
    for key in ("prompt", "userPrompt", "user_prompt", "message", "text"):
        val = payload.get(key)
        if isinstance(val, str):
            return val
    return ""


def evaluate_hook_payload(payload: dict[str, Any]) -> tuple[int, dict[str, Any]]:
    """Evaluate a Grok Build (Agents Window or Terminal UI) hook JSON payload.

    Returns `(exit_code, response_json)` where `exit_code == 2` blocks/denies and `0` allows.
    """
    event = _extract_event_name(payload)
    prompt_text = _extract_prompt_text(payload)
    tool_name = _extract_tool_name(payload)
    command_text = _extract_command_text(payload)

    is_prompt_event = event in {"beforeSubmitPrompt", "UserPromptSubmit"} or (
        not event and bool(prompt_text) and not tool_name and not command_text
    )
    is_pascal_tui = event in {"UserPromptSubmit", "PreToolUse", "PostToolUse"}

    violations: list[str] = []

    if is_prompt_event:
        violations.extend(scan_zero_phi(prompt_text))
    else:
        # Tool / Shell / MCP execution event
        tool_lower = tool_name.lower()
        is_readonly_file_tool = tool_lower in {"read", "read_file", "grep", "glob", "search", "list_dir"}
        if not is_readonly_file_tool:
            # Skip synthetic PHI scan strictly when running local unit test commands without inline PHI
            if command_text:
                violations.extend(scan_zero_phi(command_text))
                violations.extend(scan_paid_qpu_finops(command_text))

    if violations:
        reason = " | ".join(violations)
        if is_prompt_event:
            if is_pascal_tui:
                return 2, {"decision": "block", "reason": reason}
            return 2, {"continue": False, "user_message": reason}
        if is_pascal_tui:
            return 2, {"decision": "deny", "reason": reason}
        return 2, {
            "permission": "deny",
            "user_message": reason,
            "agent_message": reason,
        }

    # Allowed
    if is_prompt_event:
        if is_pascal_tui:
            return 0, {"decision": "allow"}
        return 0, {"continue": True}
    if is_pascal_tui:
        return 0, {"decision": "allow"}
    return 0, {"permission": "allow"}


def main() -> int:
    raw = sys.stdin.read()
    if not raw.strip():
        # Fail closed on empty/corrupted hook input
        msg = "OpenMedQ-MW fail-closed hook: empty stdin payload."
        sys.stdout.write(json.dumps({"permission": "deny", "continue": False, "decision": "deny", "reason": msg, "user_message": msg}) + "\n")
        return 2
    try:
        payload = json.loads(raw)
        if not isinstance(payload, dict):
            raise ValueError("Hook payload must be a JSON object")
    except Exception as exc:
        msg = f"OpenMedQ-MW fail-closed hook: malformed JSON payload ({exc})."
        sys.stdout.write(json.dumps({"permission": "deny", "continue": False, "decision": "deny", "reason": msg, "user_message": msg}) + "\n")
        return 2

    code, response = evaluate_hook_payload(payload)
    sys.stdout.write(json.dumps(response, sort_keys=True) + "\n")
    return code


if __name__ == "__main__":
    raise SystemExit(main())
