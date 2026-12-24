r"""OpenMedQ v0.29.0 — Quantum SDK Supply-Chain Hygiene Quarantine & Formal Circuit Equivalence (`MQT QCEC` / `PyZX`).

Grounded in Damir Cavar / Indiana University QAILab's 59-page Quantum SDKs & Platforms Directory
(checked Dec 22, 2026: https://quantum-computing-lab.org/SDKs/) plus live `MQT QCEC 3.12.0` and
`PyZX 0.10.9` verification.

Provides:
  1. Deterministic Dec 2026 Dead / Archived / Broken SDK Quarantine (blocks stale vendor pitches
     relying on archived or unmaintained stacks like Strawberry Fields, Mr Mustard, Qadence,
     TorchQuantum, Paddle Quantum, TensorCircuit v0, ProjectQ, Intel Quantum SDK, XACC, Qristal)
     and renamed-package hygiene alerts (`qiskit-iqm` -> `iqm-client[qiskit]`, `pyqpanda` -> `pyqpanda3`).
  2. Built-in zero-dependency exact NumPy unitary equivalence checker (global-phase invariant
     `|Tr(U_orig^dagger U_comp)| / 2^n`) for OpenQASM 2 clinical circuits, plus automatic plug-in
     delegation to `mqt.qcec` and `pyzx` when installed locally.
  3. Reference catalog of high-value ecosystem companions for NHS OpenMedQ-MW (`MQT QCEC 3.12.0`,
     `PyZX 0.10.9`, `QuEra Bloqade 0.39.0`, `QuTiP 5.4.0`, `QunaSys QURI 0.29.0`, `QDMI`, `openQSE`).
"""
from __future__ import annotations

import cmath
import importlib.util
import math
import re
from dataclasses import asdict, dataclass
import json
from pathlib import Path
from typing import Any

import numpy as np

from clinical_quantum._version import __version__
from clinical_quantum.provenance import make_verification_provenance
from clinical_quantum.safety import canonical_sha256


@dataclass(frozen=True)
class ArchivedSDKRecord:
    sdk_id: str
    display_name: str
    area: str
    last_release: str
    quarantine_reason: str
    recommended_replacement: str
    match_tokens: tuple[str, ...]

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass(frozen=True)
class RenamedPackageRecord:
    old_name: str
    current_name: str
    ecosystem: str

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass(frozen=True)
class VerifiedCompanionSDK:
    sdk_name: str
    version_checked_dec2026: str
    category: str
    openmedq_mw_role: str
    license_hint: str

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


ARCHIVED_OR_DEAD_SDKS: tuple[ArchivedSDKRecord, ...] = (
    ArchivedSDKRecord(
        sdk_id="strawberry_fields",
        display_name="Xanadu Strawberry Fields",
        area="Photonics",
        last_release="0.23.0 (Jun 2022)",
        quarantine_reason="Repository archived in January 2026.",
        recommended_replacement="Piquasso 8.1.0, Quandela Perceval 1.3.2, or PsiQuantum Construct (FBQC)",
        match_tokens=("strawberry fields", "strawberryfields"),
    ),
    ArchivedSDKRecord(
        sdk_id="mr_mustard",
        display_name="Xanadu Mr Mustard",
        area="Photonics",
        last_release="0.7.3 (Mar 2024)",
        quarantine_reason="Repository archived; no longer maintained.",
        recommended_replacement="Piquasso 8.1.0 or Quandela Perceval 1.3.2",
        match_tokens=("mr mustard", "mrmustard", "mr_mustard"),
    ),
    ArchivedSDKRecord(
        sdk_id="qadence",
        display_name="Pasqal Qadence",
        area="Neutral atoms",
        last_release="1.11.5 (Jun 2025)",
        quarantine_reason="Upstream README marks Qadence as not actively maintained.",
        recommended_replacement="Pasqal Pulser 1.10.3+ or QuEra Bloqade 0.39.0+",
        match_tokens=("qadence",),
    ),
    ArchivedSDKRecord(
        sdk_id="paddle_quantum",
        display_name="Paddle Quantum",
        area="Quantum ML",
        last_release="2.4.0 (Apr 2023)",
        quarantine_reason="No commits since April 2023; also fails SafeCQ P09 tabular QML gate.",
        recommended_replacement="Classical Wire.C (PyTorch/JAX) or PennyLane 2.0 / TensorCircuit-NG 1.11",
        match_tokens=("paddle quantum", "paddle-quantum", "paddle_quantum"),
    ),
    ArchivedSDKRecord(
        sdk_id="torchquantum",
        display_name="TorchQuantum",
        area="Quantum ML",
        last_release="0.1.8 on PyPI (Feb 2024)",
        quarantine_reason="PyPI wheel fails to import in Dec 2026 testing; broken supply-chain dependency.",
        recommended_replacement="Classical Wire.C (PyTorch) or PennyLane 2.0 / TensorCircuit-NG 1.11",
        match_tokens=("torchquantum", "torch-quantum"),
    ),
    ArchivedSDKRecord(
        sdk_id="tensorcircuit_legacy",
        display_name="TensorCircuit (legacy v0)",
        area="Quantum ML / TN",
        last_release="0.12.0 (Mar 2024)",
        quarantine_reason="Superseded by TensorCircuit-NG (legacy package unmaintained).",
        recommended_replacement="TensorCircuit-NG 1.11.0+ or quimb / cotengra",
        match_tokens=("tensorcircuit==", "pip install tensorcircuit ", "legacy tensorcircuit"),
    ),
    ArchivedSDKRecord(
        sdk_id="projectq",
        display_name="ProjectQ",
        area="General framework",
        last_release="0.8.0 (Oct 2022)",
        quarantine_reason="No release in >4 years; incompatible with modern NHS Python 3.11+ stacks.",
        recommended_replacement="Qiskit 2.x, Eclipse Qrisp, Cirq 1.8+, or Guppy 1.3+",
        match_tokens=("projectq",),
    ),
    ArchivedSDKRecord(
        sdk_id="intel_quantum_sdk",
        display_name="Intel Quantum SDK",
        area="Hybrid C++",
        last_release="1.1.1 (Nov 2024 container)",
        quarantine_reason="Docker runtime unupdated since Nov 2024; stagnant vendor-locked container.",
        recommended_replacement="NVIDIA CUDA-Q, MQSS / QDMI, or OpenMedQ-MW Rust+Python",
        match_tokens=("intel quantum sdk", "intel-quantum-sdk"),
    ),
    ArchivedSDKRecord(
        sdk_id="xacc",
        display_name="Eclipse XACC",
        area="Hybrid C++",
        last_release="Last commit Aug 2024",
        quarantine_reason="Dormant repository (>2 years stale).",
        recommended_replacement="NVIDIA CUDA-Q, MQSS / QDMI, or OpenMedQ-MW",
        match_tokens=("eclipse xacc", "xacc sdk", "xacc framework"),
    ),
    ArchivedSDKRecord(
        sdk_id="qristal",
        display_name="Quantum Brilliance Qristal",
        area="Hybrid C++",
        last_release="1.8.1 (Oct 2025)",
        quarantine_reason="Dormant upstream commit cadence; unverified for NHS DCB0129 production.",
        recommended_replacement="NVIDIA CUDA-Q, Stim 1.16+, or OpenMedQ-MW",
        match_tokens=("qristal",),
    ),
)

RENAMED_QUANTUM_PACKAGES: tuple[RenamedPackageRecord, ...] = (
    RenamedPackageRecord("pyqpanda", "pyqpanda3", "Origin Quantum"),
    RenamedPackageRecord("qiskit-iqm", "iqm-client[qiskit]", "IQM Resonance"),
    RenamedPackageRecord("cirq-iqm", "iqm-client[cirq]", "IQM Resonance"),
    RenamedPackageRecord("qiskit-metal", "quantum-metal", "Superconducting EDA"),
)

VERIFIED_COMPANION_SDKS: tuple[VerifiedCompanionSDK, ...] = (
    VerifiedCompanionSDK(
        "MQT QCEC", "3.12.0 (Nov 2026)", "Formal Verification",
        "Proves compiled/compressed clinical circuits equivalent (U_comp == U_orig) before QPU dispatch.",
        "MIT",
    ),
    VerifiedCompanionSDK(
        "PyZX", "0.10.9 (Dec 2026)", "ZX-Calculus Optimization",
        "Audits & reduces FTQC T-count on chemistry/QPE kernels with built-in equality verification.",
        "Apache-2.0",
    ),
    VerifiedCompanionSDK(
        "QDMI (MQSS)", "Active Dec 2026", "Vendor-Neutral C ABI",
        "C-level quantum device management interface mirrored by rust/clinical-quantum-core extern 'C' gate.",
        "MIT",
    ),
    VerifiedCompanionSDK(
        "openQSE", "v0.1 spec mid-2027", "Quantum-HPC Standard",
        "Future NHS SDE / UK NQCC HPC-quantum scheduling interoperability target.",
        "Open Standard",
    ),
    VerifiedCompanionSDK(
        "QuEra Bloqade", "0.39.0 (Dec 2026)", "Neutral Atoms",
        "Analog + digital neutral-atom companion to Pasqal Pulser for Q4Bio 2.0 partner track.",
        "Apache-2.0",
    ),
    VerifiedCompanionSDK(
        "QuTiP + Dynamiqs", "5.4.0 (Dec 2026)", "Open Quantum Systems",
        "Exact Lindblad & non-Markovian master equations for R1/R2/R9 biological spin dynamics.",
        "BSD-3-Clause",
    ),
    VerifiedCompanionSDK(
        "QunaSys QURI SDK", "0.29.0 (Dec 2026)", "Chemistry & QRE",
        "Portable chemistry & resource-estimation cross-check alongside Qualtran & Bartiq QREF.",
        "Apache-2.0",
    ),
)


def audit_sdk_hygiene(
    *,
    declared_sdks: tuple[str, ...] | list[str] = (),
    free_text: str = "",
) -> dict[str, Any]:
    """Audit declared SDKs and pitch text against Dec 2026 archived/dead & renamed quantum packages."""
    corpus = (" " + " ".join(str(x) for x in declared_sdks) + " " + str(free_text or "") + " ").lower()
    blocked_sdks: list[dict[str, Any]] = []
    for rec in ARCHIVED_OR_DEAD_SDKS:
        hit = False
        for tok in rec.match_tokens:
            if tok in corpus:
                hit = True
                break
        if not hit:
            # Also match exact sdk_id or compact display name in declared_sdks
            for d in declared_sdks:
                dl = str(d).strip().lower().replace("-", "_").replace(" ", "_")
                if dl in (rec.sdk_id, rec.display_name.lower().replace(" ", "_")):
                    hit = True
                    break
        if hit:
            blocked_sdks.append(rec.to_dict())

    renamed_warnings: list[dict[str, Any]] = []
    for r in RENAMED_QUANTUM_PACKAGES:
        if re.search(rf"(?<![a-z0-9_]){re.escape(r.old_name)}(?![a-z0-9_3])", corpus):
            renamed_warnings.append(r.to_dict())

    passed = len(blocked_sdks) == 0
    return {
        "sdk_hygiene_passed": passed,
        "quarantine_triggered": not passed,
        "blocked_archived_sdks": blocked_sdks,
        "renamed_package_warnings": renamed_warnings,
        "blocking_reasons": [
            f"SDK-HYGIENE-BLOCK: Archived/broken SDK '{b['display_name']}' ({b['last_release']}) — "
            f"{b['quarantine_reason']} Use instead: {b['recommended_replacement']}."
            for b in blocked_sdks
        ],
        "reference_directory": "IU QAILab 59-Page Quantum SDKs Overview (checked Dec 22, 2026)",
    }


# =============================================================================
# Pure-NumPy Exact Unitary Equivalence Checker + Optional MQT QCEC / PyZX Bridge
# =============================================================================
_I2 = np.eye(2, dtype=np.complex128)
_H2 = (1.0 / math.sqrt(2.0)) * np.array([[1.0, 1.0], [1.0, -1.0]], dtype=np.complex128)
_X2 = np.array([[0.0, 1.0], [1.0, 0.0]], dtype=np.complex128)
_Y2 = np.array([[0.0, -1.0j], [1.0j, 0.0]], dtype=np.complex128)
_Z2 = np.array([[1.0, 0.0], [0.0, -1.0]], dtype=np.complex128)
_S2 = np.array([[1.0, 0.0], [0.0, 1.0j]], dtype=np.complex128)
_SDG2 = np.array([[1.0, 0.0], [0.0, -1.0j]], dtype=np.complex128)
_T2 = np.array([[1.0, 0.0], [0.0, cmath.exp(1j * math.pi / 4.0)]], dtype=np.complex128)
_TDG2 = np.array([[1.0, 0.0], [0.0, cmath.exp(-1j * math.pi / 4.0)]], dtype=np.complex128)


def _rot_gate(axis: str, theta: float) -> np.ndarray:
    c = math.cos(theta / 2.0)
    s = math.sin(theta / 2.0)
    if axis == "rx":
        return np.array([[c, -1j * s], [-1j * s, c]], dtype=np.complex128)
    if axis == "ry":
        return np.array([[c, -s], [s, c]], dtype=np.complex128)
    if axis == "rz":
        return np.array([[cmath.exp(-0.5j * theta), 0.0], [0.0, cmath.exp(0.5j * theta)]], dtype=np.complex128)
    raise ValueError(f"Unsupported rotation axis: {axis}")


def _eval_angle_expr(expr: str) -> float:
    safe = expr.strip().replace("pi", str(math.pi))
    if not re.fullmatch(r"[0-9eE.+\-*/()\s]+", safe):
        raise ValueError(f"Unsafe angle expression in OpenQASM: {expr!r}")
    return float(eval(safe, {"__builtins__": {}}, {}))  # noqa: S307


def _apply_1q_unitary(u_full: np.ndarray, n_qubits: int, q: int, g: np.ndarray) -> np.ndarray:
    dim = 1 << n_qubits
    tensor = u_full.reshape([2] * n_qubits + [dim])
    tensor = np.tensordot(g, tensor, axes=([1], [q]))
    tensor = np.moveaxis(tensor, 0, q)
    return tensor.reshape(dim, dim)


def _apply_2q_ctrl_unitary(u_full: np.ndarray, n_qubits: int, ctrl: int, tgt: int, g_tgt: np.ndarray) -> np.ndarray:
    dim = 1 << n_qubits
    out = u_full.copy()
    shift_c = n_qubits - 1 - ctrl
    shift_t = n_qubits - 1 - tgt
    bit_c = 1 << shift_c
    bit_t = 1 << shift_t
    for idx in range(dim):
        if (idx & bit_c) and not (idx & bit_t):
            idx1 = idx | bit_t
            r0 = u_full[idx, :]
            r1 = u_full[idx1, :]
            out[idx, :] = g_tgt[0, 0] * r0 + g_tgt[0, 1] * r1
            out[idx1, :] = g_tgt[1, 0] * r0 + g_tgt[1, 1] * r1
    return out


def parse_qasm2_to_unitary(qasm: str) -> tuple[int, np.ndarray, dict[str, int]]:
    """Parse a deterministic OpenQASM 2 circuit (<=8q) into an exact dense unitary + gate counts."""
    n_qubits = 0
    reg_name = "q"
    ops: list[tuple[str, tuple[int, ...], float | None]] = []
    counts = {"n_1q": 0, "n_2q": 0, "n_t": 0, "n_rz": 0}

    for raw_line in qasm.splitlines():
        line = raw_line.split("//", 1)[0].strip()
        if not line or line.startswith(("OPENQASM", "include", "creg", "measure", "barrier")):
            continue
        line = line.rstrip(";").strip()
        m_reg = re.match(r"^qreg\s+([a-zA-Z_]\w*)\[(\d+)\]$", line)
        if m_reg:
            reg_name = m_reg.group(1)
            n_qubits = int(m_reg.group(2))
            if n_qubits > 8:
                raise ValueError(f"Pure-NumPy dense unitary check capped at 8 qubits (got {n_qubits}); install mqt.qcec.")
            continue
        m_1q = re.match(rf"^(h|x|y|z|s|sdg|t|tdg)\s+{re.escape(reg_name)}\[(\d+)\]$", line)
        if m_1q:
            gname, q = m_1q.group(1), int(m_1q.group(2))
            ops.append((gname, (q,), None))
            counts["n_1q"] += 1
            if gname in ("t", "tdg"):
                counts["n_t"] += 1
            continue
        m_rot = re.match(rf"^(rx|ry|rz)\(([^)]+)\)\s+{re.escape(reg_name)}\[(\d+)\]$", line)
        if m_rot:
            gname, expr, q = m_rot.group(1), m_rot.group(2), int(m_rot.group(3))
            ops.append((gname, (q,), _eval_angle_expr(expr)))
            counts["n_1q"] += 1
            if gname == "rz":
                counts["n_rz"] += 1
            continue
        m_2q = re.match(rf"^(cx|cz)\s+{re.escape(reg_name)}\[(\d+)\]\s*,\s*{re.escape(reg_name)}\[(\d+)\]$", line)
        if m_2q:
            gname, c, t = m_2q.group(1), int(m_2q.group(2)), int(m_2q.group(3))
            ops.append((gname, (c, t), None))
            counts["n_2q"] += 1
            continue
        raise ValueError(f"Unsupported OpenQASM 2 instruction in pure-NumPy QCEC verifier: {line!r}")

    if n_qubits <= 0:
        raise ValueError("Missing qreg declaration in OpenQASM 2 circuit.")

    dim = 1 << n_qubits
    u = np.eye(dim, dtype=np.complex128)
    fixed_1q = {"h": _H2, "x": _X2, "y": _Y2, "z": _Z2, "s": _S2, "sdg": _SDG2, "t": _T2, "tdg": _TDG2}
    for gname, qs, ang in ops:
        if gname in fixed_1q:
            u = _apply_1q_unitary(u, n_qubits, qs[0], fixed_1q[gname])
        elif gname in ("rx", "ry", "rz"):
            assert ang is not None
            u = _apply_1q_unitary(u, n_qubits, qs[0], _rot_gate(gname, ang))
        elif gname == "cx":
            u = _apply_2q_ctrl_unitary(u, n_qubits, qs[0], qs[1], _X2)
        elif gname == "cz":
            u = _apply_2q_ctrl_unitary(u, n_qubits, qs[0], qs[1], _Z2)
    return n_qubits, u, counts


def _count_qasm2_ops_lightweight(qasm: str) -> tuple[int, dict[str, int]]:
    """Lightweight OpenQASM 2 qubit & gate counter working for any circuit width (>8q)."""
    n_qubits = 0
    counts = {"n_1q": 0, "n_2q": 0, "n_t": 0, "n_rz": 0}
    for raw_line in qasm.splitlines():
        line = raw_line.split("//", 1)[0].strip().rstrip(";").strip()
        if not line or line.startswith(("OPENQASM", "include", "creg", "measure", "barrier")):
            continue
        m_reg = re.match(r"^qreg\s+[a-zA-Z_]\w*\[(\d+)\]$", line)
        if m_reg:
            n_qubits = int(m_reg.group(1))
            continue
        if re.match(r"^(cx|cz)\s+", line):
            counts["n_2q"] += 1
        elif re.match(r"^(t|tdg)\s+", line):
            counts["n_1q"] += 1
            counts["n_t"] += 1
        elif re.match(r"^rz\(", line):
            counts["n_1q"] += 1
            counts["n_rz"] += 1
        elif re.match(r"^(h|x|y|z|s|sdg|rx|ry|u1|u2|u3)\b", line):
            counts["n_1q"] += 1
    return n_qubits, counts


def verify_clinical_circuit_equivalence(
    qasm_original: str,
    qasm_compiled: str,
    *,
    label: str = "clinical_circuit",
    tol: float = 1e-10,
) -> dict[str, Any]:
    """Verify U_original == e^(i*phi) U_compiled via MQT QCEC (any width, incl. >8q) + exact NumPy fallback (<=8q)."""
    has_qcec = False
    try:
        has_qcec = importlib.util.find_spec("mqt.qcec") is not None
    except Exception:
        has_qcec = False

    n1_light, c1_light = _count_qasm2_ops_lightweight(qasm_original)
    n2_light, c2_light = _count_qasm2_ops_lightweight(qasm_compiled)
    if n1_light != n2_light:
        return {
            "label": label,
            "equivalent": False,
            "verifier_engine": "lightweight_width_check",
            "mqt_qcec_installed": has_qcec,
            "actual_execution_path": "qubit_count_mismatch",
            "n_qubits": max(n1_light, n2_light),
            "process_fidelity": 0.0,
            "reason": f"Qubit count mismatch: {n1_light} != {n2_light}",
        }

    # For >8q circuits, delegate directly to external MQT QCEC decision-diagram verifier (no 2^n dense matrix!)
    if n1_light > 8:
        if not has_qcec:
            raise ValueError(
                f"Circuit width {n1_light} > 8 qubits exceeds dense NumPy fallback cap; "
                "install optional `clinical-quantum[verify]` (`mqt.qcec`)."
            )
        import mqt.qcec as qcec  # type: ignore[import-not-found]

        res = qcec.verify(qasm_original, qasm_compiled)
        qcec_verdict = str(res.equivalence)
        qcec_eq = "equivalent" in qcec_verdict.lower() and "not_equivalent" not in qcec_verdict.lower()
        engine = f"mqt.qcec_{getattr(qcec, '__version__', '3.x')}_decision_diagram"
        return {
            "label": label,
            "equivalent": bool(qcec_eq),
            "verifier_engine": engine,
            "mqt_qcec_installed": True,
            "actual_execution_path": engine,
            "mqt_qcec_criterion": qcec_verdict,
            "n_qubits": n1_light,
            "process_fidelity": None,
            "orig_counts": c1_light,
            "compiled_counts": c2_light,
            "gate_delta_1q": c2_light["n_1q"] - c1_light["n_1q"],
            "t_count_delta": c2_light["n_t"] - c1_light["n_t"],
        }

    n1, u1, c1 = parse_qasm2_to_unitary(qasm_original)
    n2, u2, c2 = parse_qasm2_to_unitary(qasm_compiled)
    dim = float(1 << n1)
    overlap = abs(np.trace(u1.conj().T @ u2)) / dim
    numpy_eq = bool(abs(1.0 - overlap) <= tol)

    engine = "numpy_exact_unitary_fallback"
    qcec_verdict = None
    if has_qcec:
        import mqt.qcec as qcec  # type: ignore[import-not-found]

        res = qcec.verify(qasm_original, qasm_compiled)
        qcec_verdict = str(res.equivalence)
        engine = f"mqt.qcec_{getattr(qcec, '__version__', '3.x')}_plus_numpy_parity"
        qcec_eq = "equivalent" in qcec_verdict.lower() and "not_equivalent" not in qcec_verdict.lower()
        final_eq = bool(numpy_eq and qcec_eq)
    else:
        final_eq = numpy_eq

    actual_path = engine if has_qcec else "exact_unitary_matrix_fallback_mqt_qcec_not_installed"
    return {
        "label": label,
        "equivalent": final_eq,
        "verifier_engine": engine,
        "mqt_qcec_installed": has_qcec,
        "actual_execution_path": actual_path,
        "mqt_qcec_criterion": qcec_verdict,
        "n_qubits": n1,
        "process_fidelity": round(float(overlap), 12),
        "orig_counts": c1,
        "compiled_counts": c2,
        "gate_delta_1q": c2["n_1q"] - c1["n_1q"],
        "t_count_delta": c2["n_t"] - c1["n_t"],
    }


def _load_sealed_external_qcec_pyzx_receipt() -> dict[str, Any] | None:
    p = Path(__file__).resolve().parent / "data" / "v170_external_qcec_pyzx_receipt.json"
    if p.is_file():
        return json.loads(p.read_text(encoding="utf-8"))
    return None


def run_external_qcec_and_pyzx_suite(
    *,
    live_only: bool = False,
    save_snapshot: bool = False,
) -> dict[str, Any]:
    """Run external MQT QCEC (>8q decision-diagram equivalence) + PyZX ZX-calculus T-reduction verification.

    Executes LIVE when `mqt.qcec` and `pyzx` are installed (`pip install "clinical-quantum[verify]"`);
    otherwise explicitly replays `data/v170_external_qcec_pyzx_receipt.json` tagged `REPLAYED_SEALED_RECEIPT`.
    """
    try:
        has_qcec = importlib.util.find_spec("mqt.qcec") is not None
    except Exception:
        has_qcec = False
    try:
        has_pyzx = importlib.util.find_spec("pyzx") is not None
    except Exception:
        has_pyzx = False

    if not (has_qcec and has_pyzx):
        if live_only:
            raise RuntimeError(
                f"External verification requires both mqt.qcec (found={has_qcec}) and pyzx (found={has_pyzx})."
            )
        snap = _load_sealed_external_qcec_pyzx_receipt()
        if snap is not None:
            out_snap = dict(snap)
            out_snap["replayed_from_sealed_receipt"] = True
            out_snap["verification_provenance"] = make_verification_provenance(
                execution_mode="REPLAYED_SEALED_RECEIPT",
                producing_command="uv run --with mqt.qcec --with pyzx clinical-quantum sdk-hygiene --external",
                dependencies=["mqt.qcec>=3.12.0", "pyzx>=0.10.9"],
                input_provenance="Sealed receipt src/clinical_quantum/data/v170_external_qcec_pyzx_receipt.json",
                settings={"mqt_qcec_installed": has_qcec, "pyzx_installed": has_pyzx},
                actual_execution_path="replayed_v170_external_qcec_pyzx_receipt_json",
                verification_boundary=(
                    "Replays sealed external MQT QCEC (>8q) & PyZX receipt because optional [verify] packages "
                    "are not installed in this environment."
                ),
                cost_basis_usd=0.0,
            )
            return out_snap
        return {
            "schema_version": "clinical_quantum.external_qcec_pyzx.v1",
            "live_executed": False,
            "replayed_from_sealed_receipt": False,
            "mqt_qcec_installed": has_qcec,
            "pyzx_installed": has_pyzx,
            "all_external_checks_passed": False,
        }

    import mqt.qcec as qcec  # type: ignore[import-not-found]
    import pyzx as zx  # type: ignore[import-not-found]

    # 1. 16-qubit IDH1 Spin-Lock Echo (2^16 = 65,536 state dim — impossible for dense NumPy matrix!)
    q16_orig = ['OPENQASM 2.0;', 'include "qelib1.inc";', 'qreg q[16];']
    q16_opt = ['OPENQASM 2.0;', 'include "qelib1.inc";', 'qreg q[16];']
    q16_bug = ['OPENQASM 2.0;', 'include "qelib1.inc";', 'qreg q[16];']
    for i in range(16):
        q16_orig.append(f"h q[{i}];")
        q16_opt.append(f"h q[{i}];")
        q16_bug.append(f"h q[{i}];")
    for i in range(15):
        q16_orig += [f"cx q[{i}],q[{i+1}];", f"rz(0.11) q[{i+1}];", f"rz(0.11) q[{i+1}];", f"cx q[{i}],q[{i+1}];"]
        q16_opt += [f"cx q[{i}],q[{i+1}];", f"rz(0.22) q[{i+1}];", f"cx q[{i}],q[{i+1}];"]
        ang = "-0.22" if i == 7 else "0.22"
        q16_bug += [f"cx q[{i}],q[{i+1}];", f"rz({ang}) q[{i+1}];", f"cx q[{i}],q[{i+1}];"]

    # 2. 12-qubit CYP450 Active-Space Rotation Merge & Swapped-Control Bug Catch
    q12_orig = ['OPENQASM 2.0;', 'include "qelib1.inc";', 'qreg q[12];']
    q12_opt = ['OPENQASM 2.0;', 'include "qelib1.inc";', 'qreg q[12];']
    q12_bug = ['OPENQASM 2.0;', 'include "qelib1.inc";', 'qreg q[12];']
    for i in range(0, 12, 2):
        q12_orig += [f"ry(0.35) q[{i}];", f"ry(0.35) q[{i}];", f"cx q[{i}],q[{i+1}];", f"rz(0.25) q[{i+1}];", f"rz(0.25) q[{i+1}];"]
        q12_opt += [f"ry(0.70) q[{i}];", f"cx q[{i}],q[{i+1}];", f"rz(0.50) q[{i+1}];"]
        cx_line = f"cx q[{i+1}],q[{i}];" if i == 4 else f"cx q[{i}],q[{i+1}];"
        q12_bug += [f"ry(0.70) q[{i}];", cx_line, f"rz(0.50) q[{i+1}];"]

    c_16_eq = verify_clinical_circuit_equivalence("\n".join(q16_orig), "\n".join(q16_opt), label="IDH1_16q_softrz_merge_QCEC_DD")
    c_16_bug = verify_clinical_circuit_equivalence("\n".join(q16_orig), "\n".join(q16_bug), label="IDH1_16q_injected_phase_sign_bug_QCEC_DD")
    c_12_eq = verify_clinical_circuit_equivalence("\n".join(q12_orig), "\n".join(q12_opt), label="CYP450_12q_rotation_merge_QCEC_DD")
    c_12_bug = verify_clinical_circuit_equivalence("\n".join(q12_orig), "\n".join(q12_bug), label="CYP450_12q_swapped_cx_bug_QCEC_DD")

    # 3. Live PyZX ZX-calculus T-count reduction + independent MQT QCEC equivalence verification
    qasm_zx_in = """OPENQASM 2.0;
include "qelib1.inc";
qreg q[6];
h q[0]; h q[1]; h q[2];
t q[0]; cx q[0],q[1]; tdg q[1]; t q[1]; t q[1]; cx q[0],q[1];
t q[2]; cx q[2],q[3]; tdg q[3]; t q[3]; cx q[2],q[3];
t q[4]; tdg q[4]; t q[5]; cx q[4],q[5]; t q[5]; tdg q[5]; cx q[4],q[5];
h q[0];
"""
    circ_in = zx.Circuit.from_qasm(qasm_zx_in)
    g_zx = circ_in.to_graph()
    zx.full_reduce(g_zx)
    circ_out = zx.extract_circuit(g_zx.copy()).to_basic_gates()
    qasm_zx_out = circ_out.to_qasm()
    r_zx_qcec = qcec.verify(qasm_zx_in, qasm_zx_out)
    zx_eq_str = str(r_zx_qcec.equivalence)
    zx_eq_ok = "equivalent" in zx_eq_str.lower() and "not_equivalent" not in zx_eq_str.lower()

    # Also run the 4 core 3q circuits with live MQT QCEC + NumPy cross-parity
    core_suite = run_local_qcec_verification_suite()

    all_ok = bool(
        core_suite["all_4_equivalence_checks_passed"]
        and c_16_eq["equivalent"]
        and (not c_16_bug["equivalent"])
        and c_12_eq["equivalent"]
        and (not c_12_bug["equivalent"])
        and zx_eq_ok
        and circ_out.tcount() < circ_in.tcount()
    )
    qcec_ver = str(getattr(qcec, "__version__", "3.x"))
    pyzx_ver = str(getattr(zx, "__version__", "0.10.x"))

    result = {
        "schema_version": "clinical_quantum.external_qcec_pyzx.v1",
        "clinical_quantum_version": __version__,
        "live_executed": True,
        "replayed_from_sealed_receipt": False,
        "mqt_qcec_version": qcec_ver,
        "pyzx_version": pyzx_ver,
        "all_external_checks_passed": all_ok,
        "core_3q_qcec_plus_numpy_passed": core_suite["all_4_equivalence_checks_passed"],
        "beyond_8q_decision_diagram_cases": [c_16_eq, c_16_bug, c_12_eq, c_12_bug],
        "pyzx_t_reduction": {
            "n_qubits": 6,
            "t_count_before": int(circ_in.tcount()),
            "t_count_after": int(circ_out.tcount()),
            "t_count_reduction_pct": round(100.0 * (circ_in.tcount() - circ_out.tcount()) / max(1, circ_in.tcount()), 1),
            "mqt_qcec_criterion": zx_eq_str,
            "mqt_qcec_verified_equivalent": zx_eq_ok,
        },
        "verification_provenance": make_verification_provenance(
            execution_mode="LIVE_EXECUTED",
            producing_command="uv run --with mqt.qcec --with pyzx clinical-quantum sdk-hygiene --external",
            dependencies=[f"mqt.qcec=={qcec_ver}", f"pyzx=={pyzx_ver}", "numpy"],
            input_provenance="4 core 3q circuits + 12q CYP450 & 16q IDH1 beyond-8q circuits + 6q Clifford+T PyZX circuit",
            settings={"max_width_qubits": 16, "zx_pass": "pyzx.full_reduce"},
            actual_execution_path=f"live_mqt_qcec_{qcec_ver}_and_pyzx_{pyzx_ver}",
            verification_boundary=(
                "Live independent external verification using TUM MQT QCEC decision diagrams (up to 16 qubits) "
                "and PyZX ZX-calculus rewriting."
            ),
            cost_basis_usd=0.0,
        ),
        "governance_locks": {
            "unconditional_bqp_advantage": False,
            "simulation_only": True,
            "phi_present": False,
            "all_6_nhs_dcb0129_hazards_open": True,
        },
    }
    result["external_qcec_sha256"] = canonical_sha256(result)

    if save_snapshot and all_ok:
        out = Path(__file__).resolve().parent / "data" / "v170_external_qcec_pyzx_receipt.json"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")

    return result


def run_local_qcec_verification_suite() -> dict[str, Any]:
    """Run 4 deterministic clinical circuit equivalence & bug-catch checks (3 PASS + 1 adversarial FAIL caught)."""
    # 1. R4 CYP450 Erle-Koczor AE: merged redundant Ry/Rz phase pass -> EQUIVALENT
    r4_orig = """OPENQASM 2.0;
include "qelib1.inc";
qreg q[3];
ry(0.569952) q[0];
ry(0.569952) q[0];
ry(1.709856) q[1];
ry(1.709856) q[1];
rz(0.4) q[2];
rz(0.6) q[2];
"""
    r4_opt = """OPENQASM 2.0;
include "qelib1.inc";
qreg q[3];
ry(1.139904) q[0];
ry(3.419712) q[1];
rz(1.0) q[2];
"""

    # 2. R2 Emerald 2D IDH1 Spin-Lock Echo: CX-RZ-CX decomposed with Virtual-Z frame merge -> EQUIVALENT
    r2_orig = """OPENQASM 2.0;
include "qelib1.inc";
qreg q[3];
h q[0];
h q[1];
cx q[0],q[1];
rz(0.11) q[1];
rz(0.11) q[1];
cx q[0],q[1];
h q[0];
h q[1];
"""
    r2_opt = """OPENQASM 2.0;
include "qelib1.inc";
qreg q[3];
h q[0];
h q[1];
cx q[0],q[1];
rz(0.22) q[1];
cx q[0],q[1];
h q[0];
h q[1];
"""

    # 3. R6 Clifford+T simplification (T*Tdg cancellation + T*T -> S): T-count 6 -> 2 -> EQUIVALENT
    r6_orig = """OPENQASM 2.0;
include "qelib1.inc";
qreg q[3];
h q[0];
t q[0];
cx q[0],q[1];
tdg q[1];
t q[1];
t q[1];
cx q[0],q[1];
t q[2];
tdg q[2];
h q[0];
"""
    r6_opt = """OPENQASM 2.0;
include "qelib1.inc";
qreg q[3];
h q[0];
t q[0];
cx q[0],q[1];
t q[1];
cx q[0],q[1];
h q[0];
"""

    # 4. Adversarial Compiler Bug Injection (silent phase-sign flip -0.22 vs +0.22) -> MUST BE CAUGHT!
    r2_bug = """OPENQASM 2.0;
include "qelib1.inc";
qreg q[3];
h q[0];
h q[1];
cx q[0],q[1];
rz(-0.22) q[1];
cx q[0],q[1];
h q[0];
h q[1];
"""

    c1 = verify_clinical_circuit_equivalence(r4_orig, r4_opt, label="R4_cyp450_erle_koczor_rotation_merge")
    c2 = verify_clinical_circuit_equivalence(r2_orig, r2_opt, label="R2_idh1_spin_echo_softrz_merge")
    c3 = verify_clinical_circuit_equivalence(r6_orig, r6_opt, label="R6_zx_t_cancellation_6_to_2")
    c4 = verify_clinical_circuit_equivalence(r2_orig, r2_bug, label="ADVERSARIAL_silent_phase_sign_flip_bug")

    all_ok = bool(c1["equivalent"] and c2["equivalent"] and c3["equivalent"] and (not c4["equivalent"]))
    mqt_qcec_used = bool(c1.get("mqt_qcec_installed", False))
    actual_path = (
        c1["actual_execution_path"]
        if mqt_qcec_used
        else "exact_unitary_matrix_fallback_mqt_qcec_not_installed"
    )
    out = {
        "schema_version": "clinical_quantum.qcec_and_sdk_hygiene.v2",
        "clinical_quantum_version": __version__,
        "all_4_equivalence_checks_passed": all_ok,
        "mqt_qcec_installed": mqt_qcec_used,
        "actual_execution_path": actual_path,
        "valid_optimizations_verified": 3,
        "adversarial_compiler_bug_caught": not c4["equivalent"],
        "t_count_cut_verified": f"{c3['orig_counts']['n_t']} -> {c3['compiled_counts']['n_t']}",
        "verification_provenance": make_verification_provenance(
            execution_mode="LIVE_EXECUTED",
            producing_command="clinical-quantum sdk-hygiene",
            dependencies=["numpy", "mqt.qcec (optional; NOT installed -> exact NumPy dense unitary fallback)"]
            if not mqt_qcec_used
            else ["numpy", "mqt.qcec"],
            input_provenance="4 canonical 3-qubit OpenQASM 2 clinical circuit equivalence pairs (3 valid optimizations + 1 injected phase-sign flip bug)",
            settings={"tol": 1e-10, "max_numpy_qubits": 8, "mqt_qcec_installed": mqt_qcec_used},
            actual_execution_path=actual_path,
            verification_boundary=(
                "Live dense 2^n x 2^n unitary matrix comparison (global-phase invariant) over 3-qubit circuits; "
                "does NOT invoke external MQT QCEC unless mqt.qcec is installed."
            ),
            cost_basis_usd=0.0,
        ),
        "cases": [c1, c2, c3, c4],
    }
    out["qcec_suite_sha256"] = canonical_sha256(out)
    return out


def summarize_sdk_hygiene_catalog() -> dict[str, Any]:
    """Return full Dec 2026 SDK Hygiene & QCEC verification catalog summary."""
    qcec_suite = run_local_qcec_verification_suite()
    # Self-test dead SDK quarantine on 3 realistic vendor-pitch traps
    trap_sf = audit_sdk_hygiene(free_text="Photonic oncology simulator using Xanadu Strawberry Fields and Mr Mustard.")
    trap_tq = audit_sdk_hygiene(declared_sdks=("torchquantum", "qadence"), free_text="Hybrid QML EHR triage.")
    trap_ren = audit_sdk_hygiene(free_text="Install qiskit-iqm and pyqpanda for NHS hardware pilot.")
    clean_ok = audit_sdk_hygiene(declared_sdks=("guppylang", "iqm-client[qiskit]", "pulser", "mqt.qcec"))

    out = {
        "schema_version": "clinical_quantum.sdk_hygiene_catalog.v1",
        "clinical_quantum_version": __version__,
        "source_reference": "Damir Cavar / IU QAILab 59-Page Quantum SDKs Overview (Dec 22, 2026)",
        "archived_sdk_count": len(ARCHIVED_OR_DEAD_SDKS),
        "renamed_package_count": len(RENAMED_QUANTUM_PACKAGES),
        "verified_companion_count": len(VERIFIED_COMPANION_SDKS),
        "archived_sdks": [x.to_dict() for x in ARCHIVED_OR_DEAD_SDKS],
        "renamed_packages": [x.to_dict() for x in RENAMED_QUANTUM_PACKAGES],
        "verified_companions": [x.to_dict() for x in VERIFIED_COMPANION_SDKS],
        "self_test_quarantine_passed": bool(
            trap_sf["quarantine_triggered"]
            and trap_tq["quarantine_triggered"]
            and len(trap_ren["renamed_package_warnings"]) == 2
            and clean_ok["sdk_hygiene_passed"]
        ),
        "qcec_verification_suite": qcec_suite,
    }
    out["catalog_sha256"] = canonical_sha256(out)
    return out
