---
name: cq-pasqal
description: >-
  Clinical Quantum adapter skill for Pasqal analog neutral-atom Rydberg workflows (Pulser, local
  emu-sv/emu-mps and free cloud EMU_FREE at $0.00) with mandatory SciPy HiGHS MILP Gate G4
  classical-spoiler benchmarking and NHS DCB0129 safety locks.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "qpu-adapter"
  hermes:
    tags: [quantum, pasqal, pulser, rydberg, milp, clinical-quantum]
  openclaw:
    category: "qpu-adapter"
---

# Clinical Quantum Adapter: Pasqal Neutral-Atom Rydberg (`cq-pasqal`)

## Public Reference
- Official documentation: `https://docs.pasqal.com/`

## Clinical Quantum® Guardrails
1. **$0.00 Emulation Ladder:** Run locally on `Pulser` (`emu-sv`, `emu-mps`) and free cloud `EMU_FREE` (`$0.00`); block paid `EMU_MPS`, `EMU_SV`, and `FRESNEL` QPU jobs by default.
2. **Mandatory Gate G4 MILP Kill-Switch:** Always benchmark every Maximum Weight Independent Set (MWIS) / steric binding-pocket graph against exact `scipy.optimize.milp` (HiGHS) first — see Recipe `R7` and Kata `K4` (`N=10` solves classically in ~1–2 ms).
3. **Block Hospital/GP Scheduling & Rydberg QRC Time-Series Hype:** Quarantine clinic appointment rostering and bed allocation MIS pitches to classical `Wire.C` (`SafeCQ P09`). For hybrid Rydberg reservoir computing (`arXiv:2612.39327`, `DFT-QRC` on Fresnel), note that `EV-QRC` collapses under finite-shot sampling noise while `DFT-QRC` depends approximately on single-atom outcome probabilities — always run a **classical Echo State Network (ESN) / single-atom-marginal Gate G4 spoiler** before pitching clinical ECG/EEG/ICU forecasting.
4. **SPAM & Zero-PHI Hygiene:** Account for readout SPAM asymmetry on neutral-atom hardware and keep all inputs strictly zero-PHI RCSB PDB / synthetic structures.
