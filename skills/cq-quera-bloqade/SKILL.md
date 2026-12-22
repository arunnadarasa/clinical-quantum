---
name: cq-quera-bloqade
description: >-
  Clinical Quantum adapter skill for QuEra Bloqade reconfigurable neutral-atom shuttling and
  analog/digital FTQC workflows (local $0.00 Bloqade Python/Julia emulation, transversal QEC
  validation, and mandatory SciPy HiGHS MILP Gate G4 classical spoilers) inside OpenMedQ-MW.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "qpu-adapter"
  hermes:
    tags: [quantum, quera, bloqade, neutral-atom, qec, milp, clinical-quantum]
  openclaw:
    category: "qpu-adapter"
---

# Clinical Quantum Adapter: QuEra Bloqade Neutral Atoms (`cq-quera-bloqade`)

## Public Reference
- Official documentation: `https://bloqade.quera.com/` and `https://github.com/QuEraComputing/bloqade-python`

## Clinical Quantum® Guardrails
1. **$0.00 Local Emulation First:** Build and validate neutral-atom Rydberg geometries and transversal logical-gate circuits on local Bloqade CPU/GPU simulators at `$0.00` before requesting cloud QPU access (e.g., via Amazon Braket).
2. **Mandatory Gate G4 MILP Spoiler:** Benchmark every analog neutral-atom Maximum Independent Set (MIS/MWIS) binding-pocket graph against exact `scipy.optimize.milp` (HiGHS) first — see Recipe `R7` and Kata `K4`.
3. **Quarantine Operational Scheduling Hype (`SafeCQ P09`):** Redirect GP appointment rostering and hospital bed-allocation MIS pitches strictly to classical `Wire.C`.
4. **Zero-PHI & NHS DCB0129:** Enforce `phi_present = False`, `simulation_only = True`, `unconditional_bqp_advantage = False`, and all `6/6` NHS DCB0129 hazards OPEN.
