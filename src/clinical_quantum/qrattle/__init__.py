"""Q-Rattle 2.1 & `Q-RattleBench-100` (`clinical_quantum.qrattle`) — Safety-Critical Clinical Quantum Compiler & 13-Language Rosette.

Enforces 20 surgical compile-time error classes (`E001`–`E020`), lowers verified kernels into
13 open-source quantum languages/IRs (`Q-Rattle`, `Guppy 1.3 / HUGR`, `OpenQASM 3.1`, `Qiskit 2.6`,
`PyTKET 2.18`, `Qrisp`, `Q# / QIR`, `Silq`, `Catalyst / PennyLane 2.0`, `Cirq + Qualtran`, `CUDA-Q`,
`Pulser / Bloqade`, `QREF 0.11`) plus `Lean 4` VCs, and executes the canonical `QRB-100`
(`50` valid + `50` adversarial trap) benchmark with optional live `$0.00` `Guppy 1.3` / `Selene` /
`guppyft` / `Qiskit` / `PyTKET` telemetry and `JSONL` / `SARIF 2.1` export.
"""
from __future__ import annotations

from clinical_quantum.qrattle.benchmark import (
    build_qrb100_trap_specs,
    build_qrb100_valid_specs,
    export_qrb100_jsonl,
    export_qrb100_sarif,
    run_live_sdk_execution_benchmarks,
    run_qrb100_benchmark,
)
from clinical_quantum.qrattle.compiler import (
    QRattleCompileError,
    QRattleCompileResult,
    compile_qrattle_corpus,
    compile_qrattle_file,
    compile_qrattle_source,
    emit_lean4_vc_module,
)
from clinical_quantum.qrattle.differential import (
    run_qrb125_rust_parity_and_rlvr_benchmark,
    run_rust_python_differential_parity,
    score_qrattle_rlvr_source,
)
from clinical_quantum.qrattle.empirical_audit import LEAN4_OPSEM_THEOREMS, run_proof_triad_suite
from clinical_quantum.qrattle.ir_roundtrip import run_50_kernel_ir_roundtrip_suite
from clinical_quantum.qrattle.lsp import QRattleLanguageServer, run_stdio_lsp_server
from clinical_quantum.qrattle.migrator import migrate_legacy_guppy_v0_to_qrattle, migrate_qiskit_to_qrattle
from clinical_quantum.qrattle.paper_tables import generate_reproducible_paper_tables
from clinical_quantum.qrattle.parser import ContractClause, QRattleKernelAST, Stmt, parse_qrattle_source
from clinical_quantum.qrattle.rosette import (
    ROSETTE_LANGUAGE_SPECS,
    ROSETTE_TARGET_IDS,
    compute_cq_radar_10d,
    emit_all_rosette_targets,
    emit_guppy_13,
)
from clinical_quantum.qrattle.semantics import (
    analytical_u1_depolarizing_crossover_curve,
    verify_kernel_cptp_semantics,
)
from clinical_quantum.qrattle.sensing_benchmark import (
    build_qrb125_all_specs,
    build_qrb_sense25_trap_specs,
    build_qrb_sense25_valid_specs,
    run_qrb125_benchmark,
    run_qrb_sense25_benchmark,
)
from clinical_quantum.qrattle.tooling import format_qrattle_source, lint_qrattle_paths
from clinical_quantum.qrattle.typecheck import (
    QRATTLE_ERROR_CATALOG,
    SENSOR_MODALITY_BOUNDS,
    QRattleCheckedKernel,
    QRattleTypeError,
    typecheck_qrattle_kernel,
)

__all__ = [
    "LEAN4_OPSEM_THEOREMS",
    "QRATTLE_ERROR_CATALOG",
    "ROSETTE_LANGUAGE_SPECS",
    "ROSETTE_TARGET_IDS",
    "SENSOR_MODALITY_BOUNDS",
    "ContractClause",
    "QRattleCheckedKernel",
    "QRattleCompileError",
    "QRattleCompileResult",
    "QRattleKernelAST",
    "QRattleLanguageServer",
    "QRattleTypeError",
    "Stmt",
    "analytical_u1_depolarizing_crossover_curve",
    "build_qrb100_trap_specs",
    "build_qrb100_valid_specs",
    "build_qrb125_all_specs",
    "build_qrb_sense25_trap_specs",
    "build_qrb_sense25_valid_specs",
    "compile_qrattle_corpus",
    "compile_qrattle_file",
    "compile_qrattle_source",
    "compute_cq_radar_10d",
    "emit_all_rosette_targets",
    "emit_guppy_13",
    "emit_lean4_vc_module",
    "export_qrb100_jsonl",
    "export_qrb100_sarif",
    "format_qrattle_source",
    "generate_reproducible_paper_tables",
    "lint_qrattle_paths",
    "migrate_legacy_guppy_v0_to_qrattle",
    "migrate_qiskit_to_qrattle",
    "parse_qrattle_source",
    "run_50_kernel_ir_roundtrip_suite",
    "run_live_sdk_execution_benchmarks",
    "run_proof_triad_suite",
    "run_qrb100_benchmark",
    "run_qrb125_benchmark",
    "run_qrb125_rust_parity_and_rlvr_benchmark",
    "run_qrb_sense25_benchmark",
    "run_rust_python_differential_parity",
    "run_stdio_lsp_server",
    "score_qrattle_rlvr_source",
    "typecheck_qrattle_kernel",
    "verify_kernel_cptp_semantics",
]
