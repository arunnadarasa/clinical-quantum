---
name: cq-hqs
description: >-
  Clinical Quantum adapter skill for HQS Quantum Simulations open tools (HQStage, struqture-py,
  qoqo, and HQS Spectrum Tools) for benchtop low-field and high-field clinical NMR spin dynamics
  at $0.00 locally, paired with Gate G4 non-Markovian TWA and MPS classical baselines.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "clinical-nmr"
  hermes:
    tags: [quantum, hqs, nmr, struqture, qoqo, clinical-quantum]
  openclaw:
    category: "clinical-nmr"
---

# Clinical Quantum Adapter: HQS Quantum Simulations (`cq-hqs`)

## Public Reference
- Official documentation: `https://docs.cloud.quantumsimulations.de/`

## Clinical Quantum® Guardrails
1. **Physics-First Clinical NMR Scope:** Use `struqture-py` and `qoqo` for open-system dipolar spin Hamiltonians, hyperpolarized SABRE/d-DNP metabolomics, and 2D-NOESY cross-peak benchmarks (Recipe `R2`).
2. **Mandatory Gate G4 Classical Spoilers:** Always compare against exact statevector (`N <= 25`), 1D MPS/Cluster-BP, and non-Markovian colored-bath Truncated Wigner Approximation (`TWA`). Disclose honestly where classical methods already clear coarse 5% FID bars.
3. **Polarization & Open-System Honesty:** Disclose room-temperature thermal NMR polarization limits (`p ~ 10^-6`) vs hyperpolarized/NV-diamond regimes and open-system `T1`/`T2` decoherence.
4. **Zero-PHI & NHS DCB0129:** Use only public molecular/RCSB PDB reference structures; never ingest raw patient MRS/NMR spectra with identifiable DICOM/EHR metadata.
