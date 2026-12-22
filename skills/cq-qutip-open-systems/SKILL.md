---
name: cq-qutip-open-systems
description: >-
  Clinical Quantum physics skill for QuTiP and Dynamiqs open quantum system Lindblad dynamics
  (T1/T2 decoherence, OPM-MEG/MCG magnetometry, NV-diamond biosensors, hyperpolarized NMR/MRI,
  and 310 K PDT vibronic baths) at $0.00 locally with mandatory classical-baseline honesty.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "clinical-nmr"
  hermes:
    tags: [quantum, qutip, dynamiqs, open-quantum-systems, quantum-sensing, nmr, clinical-quantum]
  openclaw:
    category: "clinical-nmr"
---

# Clinical Quantum Open Systems & Sensing: QuTiP + Dynamiqs (`cq-qutip-open-systems`)

## Public Reference
- Official documentation: `https://qutip.org/docs/latest/` and `https://www.dynamiqs.org/`

## Clinical Quantum® Guardrails
1. **Day-1 Quantum Sensing Priority (`0 QPU`):** Use `QuTiP` / `Dynamiqs` to model realistic physical quantum sensors deployable in GP practices, CDCs, and hospitals — OPM-MEG/MCG (with unshielded `+96.5 dB` clinical EMC noise!), NV-diamond micro-biopsy sensors, hyperpolarized `13C`/`129Xe` MRI, and spin-enhanced nanodiamond FND LFTs (Recipe `R1`).
2. **Open-System Realism (`T1`/`T2` & Polarization):** Always include realistic `T1`/`T2` dephasing and thermal vs hyperpolarized polarization (`p ~ 10^-6` vs SABRE/d-DNP) so simulation studies never overstate room-temperature NMR sensitivity.
3. **Gate G4 Clinical Baselines:** Benchmark every simulated sensor gain honestly against standard NHS clinical pathways (`12-lead ECG + hs-Troponin`, benchtop `GC-MS`, standard lateral-flow IVDs, or continuous dual-tube `GRAPE`).
4. **Zero-PHI & NHS DCB0129:** Use synthetic or de-identified phantom parameters only (`phi_present = False`, `simulation_only = True`, all `6/6` hazards strictly OPEN).
