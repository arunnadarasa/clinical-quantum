---
name: cq-cheminformatics-boltz
description: >-
  Clinical Quantum drug-discovery & medicinal-chemistry skill combining open-source MIT Boltz-2
  protein-ligand co-folding, RDKit physicochemical/ADMET/PAINS/CNS-MPO curation, ChEMBL & PubChem
  bioactivity filtering, and PySCF active-site handoff into OpenMedQ-MW Gate G4 classical spoilers
  (DMRG/SHCI/MILP) and multi-year Wire.Q quantum chemistry.
license: Apache-2.0
version: "1.0.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "bio-ai-genomics"
  hermes:
    tags: [clinical-quantum, boltz2, rdkit, chembl, pubchem, pyscf, drug-discovery, gate-g4, wire-q, zero-phi]
  openclaw:
    category: "bio-ai-genomics"
---

# Clinical Quantum Bio-AI: Boltz-2, RDKit, ChEMBL & Quantum Chemistry Handoff (`cq-cheminformatics-boltz`)

## Public References
- **Boltz-2** open-weights co-folding (`MIT License`, commercial-safe): `https://github.com/jwohlwend/boltz`
- **RDKit** open-source cheminformatics (`BSD-3-Clause`): `https://www.rdkit.org/`
- **ChEMBL** (`CC BY-SA 3.0` / REST API): `https://www.ebi.ac.uk/chembl/`
- **PubChem** (`Public Domain` / PUG-REST): `https://pubchem.ncbi.nlm.nih.gov/`
- **PySCF** (`Apache-2.0` *ab initio* quantum chemistry): `https://pyscf.org/`

## Why Clinicians & Translational Medicinal Chemists Use This
Translating a validated disease target (from **AlphaGenome**, **AlphaFold Kinome**, or **CellGemma**) into a realistic drug-repurposing or lead-optimization hypothesis requires filtering out toxic pan-assay interference compounds (**PAINS**), checking real experimental `IC50`/`Ki` potency in **ChEMBL**, verifying CNS/oral drug-likeness (**Lipinski**, **TPSA**, **CNS MPO**, pH 7.4 ionization), and predicting 3D bound ligand poses with **Boltz-2** (`MIT` licence, unrestricted compared to non-commercial AlphaFold 3 weights).

## Hard Scientific, Assay-Hygiene & Gate G4 Guardrails

1. **Strict ChEMBL Assay Curation (No Garbage-In QSAR):**
   - Filter ChEMBL bioactivities strictly by `standard_relation == "="`, `standard_units == "nM"`, `assay_type == "B"` (binding) or verified `"F"` (functional), single-protein target (`SINGLE PROTEIN`), and zero `data_validity_comment` flags before computing `pIC50`/`pKi` or training any QSAR model.
   - Never mix incompatible assay readouts (`IC50`, `Ki`, `EC50`, `% inhibition`) into one regression target without explicit stratification.
2. **Mandatory Classical Baselines & PAINS / ADMET Filtering (`$0.00` Local):**
   - Run **RDKit** sanitization, canonical SMILES deduplication, **PAINS/Brenk** structural-alert screening, pH 7.4 ionization, and **scaffold/temporal splitting** locally at **`$0.00`** before trusting any AI or quantum scoring claim.
   - Always check for **activity cliffs** (Matched Molecular Pair Analysis) and report out-of-scaffold generalization honestly.
3. **Transparent `Boltz-2` (MIT) vs `AlphaFold 3` (Non-Commercial) Selection:**
   - Default to **Boltz-2 (`MIT`)** whenever commercial freedom or open-source redistribution matters; never silently substitute Boltz-2 when AlphaFold 3 was explicitly requested (or vice versa) without stating licence and accuracy trade-offs.
4. **Honest `Wire.C → Wire.Q` Quantum Chemistry Gate (`Gate G4`):**
   - Standard organic small-molecule QSAR, docking, and Boltz-2 co-folding belong on **classical CPU/GPU (`Wire.C`)**. Reject vendor pitches claiming quantum speedup on routine organic docking (`SafeCQ P09`, `unconditional_bqp_advantage = False`).
   - Escalate to **multi-year `Wire.Q` research** ONLY for genuinely strongly correlated metalloenzyme active sites (e.g., `CYP450` Fe-heme Compound I, `CISD1 [2Fe-2S]` ferroptosis clusters, `NDM-1` di-zinc beta-lactamase), where active-space `FCIDUMP` integrals from **PySCF** are benchmarked head-to-head against **`1D MPS/DMRG`**, **`SHCI`**, and **Zero-Confounding `SKQD`** (`clinical-quantum skqd`, `clinical-quantum run-recipe R1`, `R4`, `R7`).
5. **Zero-PHI & Non-SaMD (`H-MEDQ-05`, `NHS DCB0129 6/6 OPEN`):**
   - Molecule structures and public ChEMBL/PubChem identifiers contain zero patient data (`phi_present = False`); computational predictions are research aids only (`simulation_only = True`) and never constitute clinical prescribing advice.

## Recommended Workflow
1. Curate known ligands & experimental potency from **ChEMBL** / **PubChem** (`$0.00`) and run **RDKit** ADMET/PAINS/CNS MPO triage.
2. Co-fold protein–ligand complexes using **Boltz-2** (`MIT`) or **AlphaFold 3** (non-commercial) and verify 3D contacts & pH 7.4 protonation.
3. For metalloenzyme active sites only, extract active-space integrals via **PySCF** and evaluate classical **Gate G4** (`DMRG`/`SHCI`/`HiGHS MILP`) before any `OpenMedQ-MW` quantum emulator run.
