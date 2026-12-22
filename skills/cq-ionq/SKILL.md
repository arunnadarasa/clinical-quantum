---
name: cq-ionq
description: >-
  Clinical Quantum adapter skill for IonQ Cloud all-to-all trapped-ion workflows enforcing $0.00
  calibrated noise-model simulators (aria-1, forte-enterprise-1), native GPI/GPI2/ZZ compilation,
  and OpenQASM 3 no-dynamic-branching checks behind OpenMedQ-MW.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "qpu-adapter"
  hermes:
    tags: [quantum, ionq, trapped-ion, openqasm3, clinical-quantum]
  openclaw:
    category: "qpu-adapter"
---

# Clinical Quantum Adapter: IonQ Cloud (`cq-ionq`)

## Public Reference
- Official documentation: `https://docs.ionq.com/`
- Billing model: Calibrated cloud noise simulators (`ideal`, `aria-1`, `forte-enterprise-1`) run at `$0.00`; paid QPUs bill per task + per shot.

## Clinical Quantum® Guardrails
1. **$0.00 Calibrated Twin First:** Default strictly to `simulator` with calibrated noise models (`forte-enterprise-1`) before authorizing paid QPU shots.
2. **All-to-All Topology Fit:** Leverage 0-SWAP all-to-all connectivity for 3D non-planar molecular spin graphs and `DFS-2`/`DFS-3` encodings where planar chips suffer SWAP cliffs.
3. **OpenQASM 3 Constraint:** Do not submit dynamic mid-circuit `if/else` classical branching circuits to backends that disallow dynamic OpenQASM 3 branching; verify equivalence via `QCEC` prior to dispatch.
4. **Zero-PHI & NHS DCB0129:** Never embed patient identifiers; lock `simulation_only = True` and all `6/6` hazards OPEN.
