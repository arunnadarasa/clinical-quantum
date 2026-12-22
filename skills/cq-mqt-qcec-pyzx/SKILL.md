---
name: cq-mqt-qcec-pyzx
description: >-
  Clinical Quantum formal-verification skill for Munich Quantum Toolkit MQT QCEC circuit equivalence
  checking, PyZX ZX-calculus T-count reduction, and QDMI vendor-neutral C-ABI device interfaces —
  catching silent compiler phase/sign bugs before any clinical quantum dispatch at $0.00 locally.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "clinical-governance"
  hermes:
    tags: [quantum, mqt-qcec, pyzx, qdmi, formal-verification, compiler-safety, clinical-quantum]
  openclaw:
    category: "clinical-governance"
---

# Clinical Quantum Formal Verification: MQT QCEC, PyZX & QDMI (`cq-mqt-qcec-pyzx`)

## Public Reference
- Official documentation: `https://mqt.readthedocs.io/projects/qcec/`, `https://pyzx.readthedocs.io/`, and `https://github.com/Munich-Quantum-Software-Stack/QDMI`

## Clinical Quantum® Guardrails
1. **Never Trust Unverified Compilation (Lean 4 Theorem 12):** Verify every transpiled, compressed, or ZX-optimized clinical circuit against its reference unitary via `verify_clinical_circuit_equivalence` (`MQT QCEC` with exact NumPy unitary fallback) so silent phase/sign bugs (e.g. `F = 0.9759`) block dispatch pre-flight.
2. **PyZX `T`-Count Reduction With Equivalence Proof:** When applying `pyzx.full_reduce` to cut non-Clifford `T`-counts for FTQC resource sizing, immediately cross-verify equivalence with `MQT QCEC` (`clinical-quantum sdk-hygiene`, Kata `K3`).
3. **QDMI Vendor-Neutral C-ABI Parity:** Mirror pre-flight safety gates in the zero-dependency Rust `clinical-quantum-core` `extern "C"` QDMI kernel (`rust/clinical-quantum-core/src/lib.rs`) with 100% pure-Python fallback.
4. **Zero-PHI & `$0.00` Local Execution:** Runs 100% air-gapped locally at `$0.00` behind GP, pharmacy, or NHS Trust firewalls.
