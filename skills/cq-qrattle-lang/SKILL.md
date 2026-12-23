---
name: cq-qrattle-lang
description: >-
  Clinical Quantum Q-Rattle 2.1 (`q-rattlec`) & Q-RattleBench-100 (`QRB-100`) verified compiler
  and 13-language open-source rosette skill. Compiles dependently & linearly typed `.qrattle`
  kernels with 20 compile-time error classes (`E001`-`E020`, including SecretPHI taint
  arXiv:2611.14147, Twist + MBUndo arXiv:2611.02345, FTQC topology/FreezeLock arXiv:2611.13301,
  $0.00 FinOps, Verhoeff SNOMED CT, legacy Guppy v0.x result(), qnexus 0.52 silent config traps,
  10 sunset pytket extensions, dagger purity, and bounded RUS/U(1) guards) into 13 open-source
  languages (live Guppy 1.3/HUGR/Selene SoftRZ, OpenQASM 3.1, Qiskit 2.6, PyTKET 2.18, Qrisp,
  Q#/QIR, Silq, Catalyst, Qualtran, CUDA-Q, Pulser/Bloqade, QREF 0.11) + Lean 4 VCs at $0.00.
license: Apache-2.0
version: "0.9.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "clinical-governance"
  hermes:
    tags: [quantum, q-rattle, qrb-100, guppy, hugr, selene, benchmark, compiler, linear-types, lean4, clinical-quantum]
  openclaw:
    category: "clinical-governance"
---

# Clinical Quantum Q-Rattle 2.1 & `Q-RattleBench-100` (`cq-qrattle-lang`)

## Scientific & Multi-Language Benchmark Foundations
- **20 Compile-Time Error Classes (`E001`–`E020`):** Linear no-cloning, qubit leaks, Sure-Box, SafeCQ P09, Zero-PHI, `SecretPHI` quantum info-flow noninterference (`arXiv:2611.14147`), Twist purity + `MBUndo` (`arXiv:2611.02345`), FTQC topology/FreezeLock (`arXiv:2611.13301`), graded `$0.00` FinOps, Verhoeff SNOMED CT, `HAZ-IQM-BATCH-001` (`arXiv:2611.04274`), Gate G4 / PQC hygiene, plus **5 real-world SDK/Guppy guards**: `E016` legacy Guppy v0.x `result()`, `E017` `qnexus 0.52` silent `max_cost`/`n_qubits` config traps, `E018` 10 sunset `pytket-*` extensions & archived SDKs, `E019` non-unitary ops in `dagger`/`control`, and `E020` unbounded RUS / high-noise U(1) post-selection (`p_2q >= 1e-3`).
- **13-Language Open-Source Rosette:** Lowers one `.qrattle` kernel deterministically to `Q-Rattle`, live `Guppy 1.3` (`output(tag, measure(q).read())`, `angle(half_turns)`, `main.compile()` → `HUGR 0.18` → `Selene 0.3.8` `SoftRZRuntime`), `OpenQASM 3.1`, `Qiskit 2.6`, `PyTKET 2.18`, `Qrisp`, `Q#/QIR`, `Silq`, `Catalyst/PennyLane 2.0`, `Cirq+Qualtran`, `CUDA-Q`, `Pulser/Bloqade`, and `QREF 0.11` + `Lean 4` VCs.
- **Canonical `QRB-100` Suite:** `50` valid NHS primary-to-tertiary/FTQC/sensing/PQC kernels + `50` surgical compile-fail traps with `JSONL` (Hugging Face / Open-Bench) and `SARIF 2.1` (GitHub Code Scanning) export.
- **Lean 4 Proofs:** `formal/QRattleV2.lean` (`16` core) + `formal/QRattleOperationalSemantics.lean` (`12` AST-level operational semantics & trace `SecretPHI` noninterference theorems, `0 sorry` — **`56/56` total repo Lean 4 proofs**).
- **Proof Triad (`clinical-quantum proof-triad` & `paper-tables`):** 80 live empirical compiler runs (`Q-Rattle` 20/20 vs `Guppy 1.3` 5/20, `Qiskit 2.6` 2/20, `PyTKET 2.18` 2/20), per-kernel exact CPTP `MBUndo` purity (`1.0000` vs `0.5000`), live `Selene 0.3.8 DepolarizingErrorModel` `E020` crossover, `CITATION.cff`, and reproducible Markdown/LaTeX paper tables.

- **Native Rust `qrattlec` & IDE LSP (`v0.9.0`):** Zero-crate Rust `std` compiler (`rust/clinical-quantum-core/src/qrattle.rs`, `~19 µs/kernel`, `10.8×` vs Python, **100/100 IEC-62304 dual-implementation parity** across `QRB-100`), zero-dep LSP 3.17 JSON-RPC server (`clinical-quantum lsp`), canonical `fmt`, and `lint --sarif`.

## Standard Offline `$0.00` Commands
```bash
clinical-quantum compile --check-all
clinical-quantum rust-parity --live
clinical-quantum fmt qrattle_kernels/valid/01_gp_smr_cyp2c19_pgx_iceberg.qrattle
clinical-quantum lint qrattle_kernels/ --sarif
clinical-quantum lsp
clinical-quantum bench --format jsonl > qrb100.jsonl
clinical-quantum proof-triad
clinical-quantum paper-tables --format latex > tables.tex
python katas/K12_rust_qrattlec_parity_lsp_and_sarif.py
```
