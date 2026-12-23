---
name: cq-qrattle-lang
description: >-
  Clinical Quantum Q-Rattle 2.0 (`q-rattlec`) safety-critical quantum programming language skill.
  Compiles dependently & linearly typed `.qrattle` kernels with 15 compile-time error classes
  (no-cloning, Quantum Info-Flow SecretPHI taint arXiv:2611.14147, Twist purity + MBUndo
  arXiv:2611.02345, FTQC topology/FreezeLock arXiv:2611.13301, graded $0.00 FinOps budgets,
  Verhoeff SNOMED CT, HAZ-IQM-BATCH-001 disjointness arXiv:2611.04274, and dynamic Pauli-frame
  reset folding arXiv:2605.28439) to OpenQASM 3, Guppy, FormalGen-CQ, and Lean 4 VCs at $0.00.
license: Apache-2.0
version: "0.6.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "clinical-governance"
  hermes:
    tags: [quantum, q-rattle, compiler, linear-types, mbundo, taint-analysis, lean4, clinical-quantum]
  openclaw:
    category: "clinical-governance"
---

# Clinical Quantum Safety-Critical Language: Q-Rattle 2.0 (`cq-qrattle-lang`)

## Scientific Foundations
- Quantum Info-Flow Noninterference (`SecretPHI` taint): Zhang, Ying & Xia (Nov 2026), `arXiv:2611.14147`
- Measurement-Based Uncomputation (`MBUndo`) & Twist Purity: Yang & Yuan (Nov 2026), `arXiv:2611.02345`
- Dynamic Circuit Symbolic Simplification (Reset-Free Pauli Frames): Fulginiti, Chen, Mendl & Seidl (May 2026), `arXiv:2605.28439`
- FTQC-Aware Code/Topology Compilation: Miniskar et al. (Nov 2026), `arXiv:2611.13301`
- Shared-Qubit Concurrency & Batch Safety: Mingsheng Ying (Nov 2026), `arXiv:2611.04274`
- Autonomous Qiskit → Q-Rattle Safety Migration: Brown et al. (Oct 2026), `arXiv:2610.12187`
- Lean 4 Soundness Proofs: `formal/QRattleV2.lean` (`8/8` theorems, `0 sorry` — `36/36` total repo Lean 4 proofs)

## Clinical Quantum® Guardrails
1. **Compile-Time Safety Before Any Shot:** Never send raw unverified Qiskit/Cirq scripts directly to cloud hardware. Wrap or migrate clinical quantum kernels into `.qrattle` (`clinical-quantum compile --migrate-qiskit ...`) so all **15 error classes (`QRATTLE_E001`–`QRATTLE_E015`)** fire before runtime.
2. **Zero-PHI Taint Noninterference (`E009`):** Even if `#[zero_phi]` is declared, `q-rattlec` statically rejects any `SecretPHI` variable flowing into quantum rotations, controls, or outputs.
3. **Sound Ancilla Uncomputation (`E010`):** Use `alloc_ancilla::<K>()` paired with `uncompute_mbundo(anc, data)` rather than naive drops; `q-rattlec` lowers `MBUndo` into `H` → `measure` → classical `Z` correction across OpenQASM 3 and Guppy.
4. **Proof-Carrying Multi-Target Lowering (`$0.00`):** Every compiled `.qrattle` kernel passes `MQT QCEC` equivalence verification and emits executable `OpenQASM 3.0`, `Quantinuum Guppy`, `FormalGen-CQ` pipelines, and zero-`sorry` `Lean 4` VCs (`unconditional_bqp_advantage = False`, `simulation_only = True`, `6/6` NHS DCB0129 hazards `OPEN`).

## Standard Offline `$0.00` Commands
```bash
clinical-quantum compile --check-all
clinical-quantum compile qrattle_kernels/valid/01_gp_smr_cyp2c19_pgx_iceberg.qrattle --target openqasm3
clinical-quantum compile qrattle_kernels/valid/01_gp_smr_cyp2c19_pgx_iceberg.qrattle --target guppy
clinical-quantum compile qrattle_kernels/valid/01_gp_smr_cyp2c19_pgx_iceberg.qrattle --target lean4
lean formal/QRattleV2.lean
python katas/K9_qrattle_v2_verified_compiler.py
```
