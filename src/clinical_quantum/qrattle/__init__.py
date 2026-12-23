"""Q-Rattle 2.0 (`clinical_quantum.qrattle`) — Safety-Critical Clinical Quantum Programming Language.

A Rust-inspired, dependently & linearly typed clinical-quantum DSL (`*.qrattle`) engineered for
NHS primary and secondary care governance (`OpenMedQ-MW`), synthesizing 2025–2026 programming
language verification advances:
  - Linear qubit ownership & no-cloning (`E001`–`E002`)
  - Sure-Box trace preservation & SafeCQ P09 tabular firewall (`E003`–`E004`)
  - Quantum Information-Flow `SecretPHI` taint noninterference (`E009`, arXiv:2611.14147)
  - Twist purity tracking + automatic Measurement-Based Uncomputation `MBUndo` (`E010`, arXiv:2611.02345)
  - First-class FTQC code × topology × `AI4QuantumFreezeLock` types (`E011`, arXiv:2611.13301 / 2612.37575)
  - Compile-time graded FinOps budget effects (`E012`, blocking `sirius:mock` & paid QPUs)
  - Verhoeff check-digit `#[snomed("...")]` clinical terminology validation (`E013`)
  - Shared-qubit concurrency & `HAZ-IQM-BATCH-001` homogeneous key checks (`E014`, arXiv:2611.04274)
  - Intent-level Gate G4 / Google NMR (`2612.28288`) / NIST PQC assertions (`E015`, arXiv:2608.02648)
  - Symbolic dynamic-circuit Pauli-frame simplification (`arXiv:2605.28439`)
  - Proof-carrying 4-target lowering: `OpenQASM 3.0`, `Quantinuum Guppy`, `FormalGen-CQ`, `Lean 4 VC`
    + `MQT QCEC` equivalence verification & Qiskit-to-Q-Rattle safety migration (`arXiv:2610.12187`).
"""
from __future__ import annotations

from clinical_quantum.qrattle.compiler import (
    QRattleCompileError,
    QRattleCompileResult,
    compile_qrattle_corpus,
    compile_qrattle_file,
    compile_qrattle_source,
    emit_lean4_vc_module,
)
from clinical_quantum.qrattle.migrator import migrate_qiskit_to_qrattle
from clinical_quantum.qrattle.parser import ContractClause, QRattleKernelAST, Stmt, parse_qrattle_source
from clinical_quantum.qrattle.typecheck import (
    QRATTLE_ERROR_CATALOG,
    QRattleCheckedKernel,
    QRattleTypeError,
    typecheck_qrattle_kernel,
)

__all__ = [
    "QRATTLE_ERROR_CATALOG",
    "ContractClause",
    "QRattleCheckedKernel",
    "QRattleCompileError",
    "QRattleCompileResult",
    "QRattleKernelAST",
    "QRattleTypeError",
    "Stmt",
    "compile_qrattle_corpus",
    "compile_qrattle_file",
    "compile_qrattle_source",
    "emit_lean4_vc_module",
    "migrate_qiskit_to_qrattle",
    "parse_qrattle_source",
    "typecheck_qrattle_kernel",
]
