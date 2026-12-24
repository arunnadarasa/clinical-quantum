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
version: "1.0.0"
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
- **Lean 4 Proofs:** `formal/QRattleV2.lean` (`22` theorem declarations) + `formal/QRattleOperationalSemantics.lean` (`16` AST-level operational semantics & trace `SecretPHI` noninterference theorem declarations) + `formal/QRattleQuantumSensing.lean` (`10` sensor-contract theorem declarations) — part of **`82` total `theorem` declarations (`0` lemmas, `0 sorry`, `0` custom axioms)** across all 6 `formal/*.lean` files (proves abstract formal model properties only; does not establish clinical safety or runtime extraction).
- **Proof Triad (`clinical-quantum proof-triad` & `paper-tables`):** 80 recorded empirical compiler runs (`Q-Rattle` 20/20 vs `Guppy 1.3` 5/20, `Qiskit 2.6` 2/20, `PyTKET 2.18` 2/20; offline mode explicitly replays the sealed receipt), per-kernel exact CPTP `MBUndo` purity (`1.0000` vs `0.5000`), `Selene 0.3.8 DepolarizingErrorModel` `E020` crossover, `CITATION.cff`, and reproducible Markdown/LaTeX paper tables.

- **Native Rust `qrattlec v0.3.0`, Day-1 NHS Sensing (`E021`–`E025`), `50/50` IR Round-Trip, 8-Gate Harness, Typed KG, 14-Tool MCP, SDE Gate & `.vsix`:** Zero-crate Rust `std` compiler (`125/125` internal Python↔Rust dual-implementation consistency across composable `QRB-125 = QRB-100 + QRB-Sense-25`, `77,739+` RLVR rollouts/sec), `50/50` `OpenQASM 3.1` + `Guppy 1.3 -> HUGR 0.18` + `QREF 0.11` round-trips, unified 8-gate safety harness (`clinical-quantum harness`), zero-dep typed Knowledge Graph (`clinical-quantum kg`), zero-dep LSP 3.17 + VS Code/Antigravity `.vsix`, 14-tool stdio MCP server (`clinical-quantum mcp` + `.mcp.json`), and reusable NHS SDE GitHub Action SARIF gate (`action.yml`).

## Standard Offline `$0.00` Commands
```bash
clinical-quantum compile --check-all
clinical-quantum qrb125 --live-rust
clinical-quantum ir-roundtrip
clinical-quantum sde-gate qrattle_kernels/valid qrattle_kernels/sensing
clinical-quantum mcp
clinical-quantum lsp
python3 scripts/build_qrattle_vsix.py
python katas/K13_nhs_sensing_ir_roundtrip_mcp_rlvr_vsix.py
```
