---
name: cq-mqt-qcec-pyzx
description: >-
  Clinical Quantum formal-verification skill for Munich Quantum Toolkit MQT QCEC circuit equivalence
  checking, PyZX ZX-calculus T-count reduction, and QDMI vendor-neutral C-ABI device interfaces —
  catching silent compiler phase/sign bugs before any clinical quantum dispatch at $0.00 locally.
license: Apache-2.0
version: "0.5.0"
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
- Official documentation: `https://mqt.readthedocs.io/projects/qcec/`, `https://pyzx.readthedocs.io/`, `https://github.com/Munich-Quantum-Software-Stack/QDMI`, and MQSC's open-source IBM QDMI connector `https://mq.sc/news/2026-12-23_qdmi-connection-to-ibm-quantum-platform/` (`github.com/munich-quantum-software/ibm-qdmi-device`).

## Clinical Quantum® Guardrails
1. **Never Trust Unverified Compilation (Lean 4 Theorem 12):** Verify every transpiled, compressed, or ZX-optimized clinical circuit against its reference unitary via `verify_clinical_circuit_equivalence` (`MQT QCEC` decision diagrams for any width including `>8q` `12q` CYP450 / `16q` IDH1 circuits, with exact NumPy unitary fallback `<=8q`) so silent phase/sign bugs block dispatch pre-flight.
2. **Opt-In `[verify]` Extra & Live `PyZX` `T`-Count Reduction:** Keep core `pip install clinical-quantum` lean (`numpy` + `scipy`) for clinicians and air-gapped NHS SDEs; install `pip install "clinical-quantum[verify]"` (`mqt.qcec>=3.12.0`, `pyzx>=0.10.9`) and run `clinical-quantum sdk-hygiene --external --live-only` to verify `pyzx.full_reduce` T-count cuts (`12 → 4`) and `12q`/`16q` `MQT QCEC` equivalence live (runs automatically on every push in GitHub Actions CI and live on the Hugging Face Space).
3. **QDMI Vendor-Neutral C-ABI Parity (`ibm-qdmi-device`, Dec 23 2026):** Mirror pre-flight safety gates in the zero-dependency Rust `clinical-quantum-core` `extern "C"` QDMI kernel (`rust/clinical-quantum-core/src/lib.rs`) aligned with MQSC's `ibm-qdmi-device` C-ABI unifying Qiskit, PennyLane, and CUDA-Q (`M25_MQSC_IBM_QDMI_BRIDGE`, Kata `K8`).
4. **Zero-PHI & `$0.00` Local Execution:** Runs 100% air-gapped locally at `$0.00` behind GP, pharmacy, or NHS Trust firewalls.
