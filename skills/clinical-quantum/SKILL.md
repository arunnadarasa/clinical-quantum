---
name: clinical-quantum
description: >-
  Umbrella skill for Clinical Quantum® (clinical-quantum): vendor-neutral 8-Stage Primary-to-Tertiary
  Care Translation Lifecycle across GP practices, PCNs, community pharmacies, CDCs, hospitals, and ICBs.
  Enforces Zero-PHI (H-MEDQ-05), SafeCQ P09 Anti-QRAM routing, SNOMED CT Verhoeff + Five-Safes SDE SQL,
  OpenMedQ-MW (Python + Rust + Lean 4), MQT QCEC / Dead-SDK quarantine, Multi-Vendor Public FinOps, and
  NHS DCB0129/DCB0160 Safety Packs aligned with Curistica CSC-QT (csc-qt.curistica.com).
license: Apache-2.0
version: "0.5.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "clinical-governance"
  hermes:
    tags: [clinical-quantum, nhs, dcb0129, gp, snomed-ct, openmedq-mw]
  openclaw:
    category: "clinical-governance"
---

# Clinical Quantum® — Umbrella Clinical & Scientific Agent Skill

## When to Use
Use this skill whenever designing, reviewing, or triaging quantum sensing, quantum chemistry, quantum optimization, or post-quantum cybersecurity workflows for **GP practices, Primary Care Networks (PCNs), community pharmacies, CDCs, acute hospitals, or ICBs**.

## Hard Non-Negotiable Safety & Epistemic Locks
1. **Zero-PHI First (`H-MEDQ-05`):** Always run `ClinicianFirewall.assert_zero_pii(...)` locally before any routing, compilation, or external API call.
2. **SafeCQ P09 Anti-QRAM Firewall:** Automatically quarantine tabular GP (`EMIS`/`SystmOne`), hospital EHR, FHIR, CT/PET QML, and appointment/bed scheduling workloads to classical `Wire.C`.
3. **Gate G4 Classical-First Kill-Switch:** Never claim unconditional quantum speedup (`unconditional_bqp_advantage = False`). Always benchmark strong classical spoilers (`SciPy HiGHS MILP`, `1D MPS/DMRG`, `SHCI`, non-Markovian `TWA`, Google Research `95%` agentic 1D/2D NMR `arXiv:2612.28288`, and Fast `S_2` Entanglement Spectroscopy `arXiv:2612.36851`) first.
4. **NHS DCB0129 / DCB0160, Curistica CSC-QT & Licence/PQC Hygiene:** Keep all `6/6` hazards (`H-MEDQ-01..06`) strictly **OPEN** under GMC/GPhC clinician and Clinical Safety Officer (CSO) sign-off, direct CSOs to **CSC-QT** (`https://csc-qt.curistica.com/`), enforce **NIST FIPS 203/204/205 & UK NCSC** on `Wire.PQC` (blocking unverified pre-mainnet crypto L1 PQC), and preserve strict Apache-2.0 ↔ AGPL-3.0 external JSON/SQL data-contract isolation for sovereign NHS FDP platforms.
5. **Default `$0.00` FinOps Lock:** All local CLI, katas, and emulators run at `$0.00`. Require explicit budget authorization before paid QPUs.

## Quick Verification Commands
```bash
clinical-quantum middleware
clinical-quantum frontier
clinical-quantum formalgen
clinical-quantum triage --title "GP EMIS QML" --pitch "Variational QML on EMIS Web records"
clinical-quantum snomed --preset gp_smr_pgx --sql
clinical-quantum dcb0129 --setting gp_practice_pcn --format markdown
clinical-quantum sdk-hygiene
clinical-quantum run-recipe ALL
```
