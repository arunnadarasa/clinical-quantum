---
name: cq-formalgen-composer
description: >-
  Clinical Quantum FormalGen-CQ compositional design & Lean 4 categorical verification skill
  (inspired by arXiv:2611.41809v1, Marom & Buehler, 2026). Models clinical-quantum mechanisms
  as typed morphisms (X, D_X) -> (Y, D_Y), proves end-to-end safety via g o f proof reuse in
  Lean 4 (formal/FormalGenCQ.lean, 15/15 theorems, 0 sorry), screens out naive-KG hype wiring,
  and pairs compositional mutations with mandatory Gate G4 classical-spoiler benchmarking at $0.00.
license: Apache-2.0
version: "0.5.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "clinical-governance"
  hermes:
    tags: [quantum, formalgen, lean4, category-theory, compositional-design, clinical-quantum, gate-g4]
  openclaw:
    category: "clinical-governance"
---

# Clinical Quantum FormalGen-CQ: Compositional Pipeline Verification (`cq-formalgen-composer`)

## Public Reference
- Scientific foundation: Marom, L. & Buehler, M. J. (2026), *FormalGen: Agentic formalization and verification of physical mechanisms for compositional design*, `https://arxiv.org/abs/2611.41809v1` (`https://github.com/lamm-mit/FormalGen`).
- Lean 4 formal proofs: `formal/FormalGenCQ.lean` (`15/15` machine-checked theorems, `0 sorry`, pure Lean 4 core — `28/28` total across the repo).

## Clinical Quantum® Compositional Guardrails
1. **Typed Interfaces Beat Naive Knowledge Graphs:** Never wire clinical workflows to quantum hardware by matching loose string labels (e.g. `"clinical_data"` -> `"quantum_circuit"`). Enforce strict interface typing (`modality`, `mathematical_form`, `units_or_ir`) plus **joint domain realizability** (`joint_topology_encoding_valid`, Zero-PHI, `6/6` DCB0129 OPEN, `$0.00` FinOps, `retention >= 25%`, and mandatory `MQT QCEC` verification).
2. **Categorical Proof Reuse (`ClinicalMorphism.comp`):** When `f : (X, D_X) -> (Y, D_Y)` and `g : (Y, D_Y) -> (Z, D_Z)` each preserve `ClinicalSafeDomain`, `g ∘ f` automatically certifies `(g ∘ f)(D_X) ⊆ D_Z` across multi-platform clinical chains (scaling `3.38×` proved mechanisms `8 → 27` into `15.0×` certified multi-hop chains, including MQSC `ibm-qdmi-device`, Google Raw NMR `Wire.C`, and IBM `VEC` post-processing).
3. **Detect Missing Couplings, Licence Boundaries & Impossible Joint States Pre-Simulation:**
   - Unverified circuits cannot feed QPU/emulators without an explicit `MQT QCEC` coupling morphism (`FormalGenCQ.unverified_circuit_blocked_without_qcec`).
   - Planar `square_grid` + `dfs3` and `heavy_hex` + `dfs3` fail joint realizability (`FormalGenCQ.no_joint_state_square_grid_dfs3`, `no_joint_state_heavy_hex_dfs3`).
   - Tabular GP EMIS / Hospital EHR feeds and routine 1D/2D organic NMR elucidation (`arXiv:2612.28288`) have **no valid direct morphism** into QPU circuits (`FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu`, `routine_organic_nmr_distinct_from_qpu_hamiltonian`) and route strictly to classical `Wire.C`.
   - AGPL-3.0 external NHS FDP platforms (`agpl_copyleft_blocked_from_apache_inprocess`) interoperate strictly across external Five-Safes JSON/SQL contracts (zero AGPL code copied into Apache-2.0).
4. **Formal Proof ≠ Physical or Clinical Advantage:** Per both `FormalGen` (where a Lean-valid design still failed finite-element simulation) and OpenMedQ **Gate G4**, every formally valid mutated pipeline MUST still face empirical classical spoilers (`SciPy HiGHS MILP`, `1D MPS/DMRG`, `SHCI`, `non-Markovian TWA`) with `unconditional_bqp_advantage = False`, `simulation_only = True`, `phi_present = False`, and all `6/6` NHS DCB0129 hazards `OPEN`.

## Standard Offline `$0.00` Commands
```bash
lean formal/FormalGenCQ.lean
clinical-quantum formalgen
clinical-quantum formalgen --compose M01_SNOMED_VERHOEFF_GP M02_PDB_PYSCF_ACTIVE_SITE M05_QUANTINUUM_GUPPY_ICEBERG M12_MQT_QCEC_GUPPY_VERIFY M15_QUANTINUUM_HELIOS_1E_LITE M21_GATE_G4_SPOILER_AUDIT
python katas/K7_formalgen_compositional_design.py
```
