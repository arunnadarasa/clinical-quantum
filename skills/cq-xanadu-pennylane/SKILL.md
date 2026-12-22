---
name: cq-xanadu-pennylane
description: >-
  Clinical Quantum adapter skill for Xanadu PennyLane (Lightning C++ simulators, Catalyst MLIR,
  TrotterCDF / SelectTHC FTQC resource estimation, and QMProt datasets) at $0.00 locally while
  enforcing SafeCQ P09 QML quarantines and blocking archived Strawberry Fields.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "chemistry-compiler"
  hermes:
    tags: [quantum, pennylane, xanadu, catalyst, clinical-quantum]
  openclaw:
    category: "chemistry-compiler"
---

# Clinical Quantum Adapter: Xanadu PennyLane (`cq-xanadu-pennylane`)

## Public Reference
- Official documentation: `https://docs.pennylane.ai/`

## Clinical Quantum® Guardrails
1. **Dead-SDK Quarantine (`Strawberry Fields`):** Legacy `Strawberry Fields` is archived and blocked by `OpenMedQ-MW` (`clinical-quantum sdk-hygiene`). Use active **PennyLane + Lightning + Catalyst** instead.
2. **SafeCQ P09 QML Firewall:** Never use PennyLane quantum kernels or variational QML classifiers on tabular GP/hospital EHR datasets, patient cohorts, or medical images — route those strictly to classical `Wire.C`.
3. **Legitimate Clinical Physics Scope:** Focus on `$0.00` hardware-agnostic compilation, `SelectTHC`/`TrotterCDF` metalloenzyme FTQC sizing, 310 K vibronic spectra (`R9`), and cross-checking resource estimates against `Qualtran` and `Bartiq`.
4. **Zero-PHI & NHS DCB0129:** Keep all inputs public molecular/PDB structures with `simulation_only = True` and `6/6` hazards OPEN.
