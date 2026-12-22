---
name: cq-google-quantum
description: >-
  Clinical Quantum adapter skill for Google Quantum AI open-source tools (Cirq, Quantum Virtual
  Machine, qsimcirq, Stim + PyMatching surface-code thresholds, Qualtran FTQC sizing, and Lean 4
  formal verification) at $0.00 locally with SafeCQ P09 TFQ guardrails.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "qpu-adapter"
  hermes:
    tags: [quantum, cirq, stim, qualtran, lean4, clinical-quantum]
  openclaw:
    category: "qpu-adapter"
---

# Clinical Quantum Adapter: Google Quantum AI Open Stack (`cq-google-quantum`)

## Public Reference
- Official documentation: `https://quantumai.google/cirq` and `https://github.com/quantumlib`

## Clinical Quantum® Guardrails
1. **$0.00 Local Verification Stack:** Use `Cirq` + `qsimcirq` (fast C++ statevector classical spoiler up to ~25 qubits), `Stim` + `PyMatching` (surface-code QEC thresholds), and `Qualtran` (FTQC active-space resource estimation) locally at `$0.00`.
2. **Lean 4 Formal Safety Proofs:** Anchor middleware safety invariants to machine-checked Lean 4 theorems (`formal/ClinicalQuantumMiddleware.lean`, `13/13` theorems, `0 sorry`).
3. **SafeCQ P09 TFQ Quarantine:** Do not apply TensorFlow Quantum (`TFQ`) or variational QML circuits to tabular GP/hospital EHR datasets or medical imaging; route those strictly to classical `Wire.C`.
4. **Clinical Abstention Floor:** In Stim/PyMatching surface-code evaluations, enforce the `H-MEDQ-04 >= 25%` clinical retention floor under `OpenMedQ-MW`.
