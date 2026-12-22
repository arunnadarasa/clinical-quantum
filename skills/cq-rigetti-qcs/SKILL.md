---
name: cq-rigetti-qcs
description: >-
  Clinical Quantum adapter skill for modern Rigetti Ankaa superconducting QCS workflows via active
  OpenQASM / pytket compilers while enforcing OpenMedQ-MW's Dec 2026 Dead-SDK Quarantine against
  archived legacy pyQuil / Forest SDK dependencies.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "qpu-adapter"
  hermes:
    tags: [quantum, rigetti, qcs, pytket, dead-sdk-quarantine, clinical-quantum]
  openclaw:
    category: "qpu-adapter"
---

# Clinical Quantum Adapter: Rigetti QCS (`cq-rigetti-qcs`)

## Public Reference
- Official documentation: `https://docs.rigetti.com/qcs`

## Clinical Quantum® Guardrails
1. **Dead-SDK Quarantine (Legacy `pyQuil` / `Forest`):** `OpenMedQ-MW` (`clinical-quantum sdk-hygiene`) flags legacy `pyQuil`/`Forest` packages as archived/high supply-chain risk in regulated clinical pipelines. Target modern Rigetti Ankaa hardware strictly through actively maintained intermediate representations (`OpenQASM 3`, `pytket`, or `PennyLane`) with `MQT QCEC` equivalence verification.
2. **Planar Superconducting Topology Guard:** Enforce `OpenMedQ-MW` planar-lattice guards (blocking high-SWAP `DFS-3` encodings on planar superconducting couplers).
3. **$0.00 Local Simulation First:** Validate circuits locally on noise-modeled statevector/Clifford simulators at `$0.00` before authorizing any paid cloud QCS reservation.
4. **Zero-PHI & NHS DCB0129:** Enforce `phi_present = False`, `simulation_only = True`, `unconditional_bqp_advantage = False`, and all `6/6` NHS DCB0129 hazards OPEN.
