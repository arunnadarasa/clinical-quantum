---
name: cq-ibm-qiskit
description: >-
  Clinical Quantum adapter skill for IBM Quantum & Qiskit 2.x superconducting heavy-hex workflows
  (SamplerV2/EstimatorV2, local Aer/FakeBackend 0.00 RU simulation, Zero-Confounding Identical-Recovery
  SKQD, and OpenMedQ-MW heavy-hex DFS-3 topology protection).
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "qpu-adapter"
  hermes:
    tags: [quantum, ibm, qiskit, skqd, clinical-quantum]
  openclaw:
    category: "qpu-adapter"
---

# Clinical Quantum Adapter: IBM Quantum & Qiskit 2.x (`cq-ibm-qiskit`)

## Public Reference
- Official documentation: `https://quantum.cloud.ibm.com/` and `https://quantum.cloud.ibm.com/docs`
- Billing metric: Runtime Units (`RU = QPU_execution_seconds`; local Aer / `FakeBackend` = `0.00 RU`).

## Clinical Quantum® Guardrails
1. **0.00 RU Local First:** Develop and test on `qiskit-aer` or noisy `FakeBackend` twins before touching Open-Plan or paid Runtime Units.
2. **Heavy-Hex Topology Guard:** `OpenMedQ-MW` blocks `DFS-3` and 4-cycle `DFS-2` encodings on planar heavy-hex lattices to prevent severe SWAP cliffs.
3. **Zero-Confounding Identical-Recovery Invariant:** For `SQD`/`SKQD` chemistry workflows, pass QPU bitstrings and classical uniform/Boltzmann control bitstrings through the exact same recovery routine (`clinical_quantum.skqd`).
4. **Formal Verification:** Verify transpiled Qiskit circuits with `MQT QCEC` (`clinical-quantum sdk-hygiene`) and avoid legacy Qiskit V1 primitives or archived `Qiskit Metal`.
