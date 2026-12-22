---
name: cq-quantinuum
description: >-
  Vendor-neutral Clinical Quantum adapter skill for Quantinuum trapped-ion QCCD workflows
  (Guppy/HUGR, pytket, Selene local simulation, hosted 0.00 HQC emulators such as Helios-1E-lite
  and H2-1E, and pre-flight HQC quoting from public docs.quantinuum.com) wrapped inside OpenMedQ-MW.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "qpu-adapter"
  hermes:
    tags: [quantum, quantinuum, guppy, hugr, hqc, clinical-quantum]
  openclaw:
    category: "qpu-adapter"
---

# Clinical Quantum Adapter: Quantinuum Trapped-Ion QCCD (`cq-quantinuum`)

## Public Reference
- Official documentation: `https://docs.quantinuum.com/`
- Published HQC billing formula: `HQC = 5 + ((N_1q + 10 * N_2q + 5 * N_m) / 5000) * C` (including conditional blocks).

## Clinical Quantum® Guardrails
1. **0.00 HQC Emulation First:** Default strictly to local `Selene` or hosted `0.00 HQC` emulators (`Helios-1E-lite`, `H2-1E`) before any billable QPU request.
2. **Pre-Flight HQC Quoting:** Always compute exact HQC via `MultiVendorFinOpsEstimator.estimate(vendor_model="quantinuum_hqc", ...)` or `HQCCostEstimator.estimate_from_circuit(...)` before submission.
3. **Topology Fit:** Use all-to-all QCCD connectivity for 0-SWAP non-planar 3D dipolar NMR cross-peaks, multireference active-space verification (e.g., CYP450), and mid-circuit branching / Iceberg QED checks (`Guppy/HUGR`).
4. **Honest Gate G4 & Safety Locks:** Pair every run with `OpenMedQ-MW` Zero-PHI screening, `<S^2>` spin-purity verification, `unconditional_bqp_advantage = False`, and all `6/6` NHS DCB0129 hazards OPEN.
