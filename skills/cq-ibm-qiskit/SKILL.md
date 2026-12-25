---
name: cq-ibm-qiskit
description: >-
  Clinical Quantum adapter skill for IBM Quantum & Qiskit 2.x superconducting heavy-hex workflows
  (SamplerV2/EstimatorV2, local Aer/FakeBackend 0.00 RU simulation, Zero-Confounding Identical-Recovery
  SKQD, and OpenMedQ-MW heavy-hex DFS-3 topology protection).
license: Apache-2.0
version: "0.5.0"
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
- Official documentation: `https://quantum.cloud.ibm.com/`, `https://quantum.cloud.ibm.com/docs`, MQSC `ibm-qdmi-device` (`https://mq.sc/news/2026-12-23_qdmi-connection-to-ibm-quantum-platform/`), and Virtual Error Cancellation (`arXiv:2610.12400v2`).
- Billing metric: Runtime Units (`RU = QPU_execution_seconds`; local Aer / `FakeBackend` = `0.00 RU`).

## Clinical Quantum® Guardrails
1. **0.00 RU Local First & Open QDMI C-ABI:** Develop and test on `qiskit-aer` or noisy `FakeBackend` twins before touching Open-Plan or paid Runtime Units; prefer MQSC's vendor-neutral `ibm-qdmi-device` C-ABI (`M25_MQSC_IBM_QDMI_BRIDGE`) behind OpenMedQ-MW's Rust QDMI safety gate.
2. **Heavy-Hex Topology & VEC Syndrome Post-Processing:** `OpenMedQ-MW` blocks `DFS-3` and 4-cycle `DFS-2` encodings on planar heavy-hex lattices. For early-FTQC logical circuits, apply classical **Virtual Error Cancellation (`VEC`, `arXiv:2610.12400v2`, `1/F` scaling, `0` extra qubits)** without mutating live QEC decoders (`AI4QuantumFreezeLock` safe).
3. **Zero-Confounding Identical-Recovery & Non-Hermitian TC-SQD Audit:** For `SQD`/`SKQD`, Transcorrelated `TC-SQD` (`arXiv:2612.37285v1`, dual-Jastrow `+J`/`-J` with zero extra gates), and `QeMCMC` MIS (`PRR 10.1103/th44-jfjh`) workflows, pass QPU bitstrings and classical uniform/Parallel-Tempering controls through the exact same recovery routine (`clinical_quantum.skqd`). Because `-J` `TC-SQD` is **non-Hermitian and non-variational** (eigenvalues can dip below exact $E_0$), ALWAYS audit the full-space right-eigenvector residual `||(H_TC - E) psi_R||_2` rather than selecting `J` by lowest raw energy.
4. **Formal Verification:** Verify transpiled Qiskit circuits with `MQT QCEC` (`clinical-quantum sdk-hygiene`) and avoid legacy Qiskit V1 primitives or archived `Qiskit Metal`.
