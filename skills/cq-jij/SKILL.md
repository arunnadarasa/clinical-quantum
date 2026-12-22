---
name: cq-jij
description: >-
  Clinical Quantum adapter skill for Jij (JijModeling, OpenJij) Ising/QUBO combinatorial optimization
  strictly paired with SafeCQ P09 scheduling quarantines and mandatory SciPy HiGHS MILP Gate G4
  classical-spoiler kill-switches at $0.00 locally.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "qubo-optimization"
  hermes:
    tags: [quantum, jij, openjij, milp, gate-g4, clinical-quantum]
  openclaw:
    category: "qubo-optimization"
---

# Clinical Quantum Adapter: Jij Modeling & OpenJij (`cq-jij`)

## Public Reference
- Official documentation: `https://jij-inc.github.io/JijModeling/` and `https://github.com/Jij-Inc/OpenJij`

## Clinical Quantum® Guardrails
1. **SafeCQ P09 Scheduling Firewall:** Block GP appointment scheduling, hospital bed allocation, ambulance routing, and nurse rostering pitches from claiming near-term quantum speedup — route operational NHS scheduling strictly to classical `Wire.C` MILP/CP-SAT solvers.
2. **Mandatory Gate G4 Classical MILP Spoiler:** For every QUBO/Ising benchmark formulated in `JijModeling` or sampled via `OpenJij`, benchmark directly against `scipy.optimize.milp` (HiGHS) or simulated annealing and report exact wall-clock and objective gaps honestly (see Recipe `R7` & Kata `K4`).
3. **Zero-PHI Formulation Rule:** Keep all constraint matrices synthetic or structural (e.g., 3D steric pharmacophore graphs); never encode patient lists or Trust schedules with PHI.
4. **$0.00 Local Default & NHS DCB0129:** Default to local open-source solvers at `$0.00` with all `6/6` NHS DCB0129 hazards OPEN.
