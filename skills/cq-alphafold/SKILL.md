---
name: cq-alphafold
description: >-
  Clinical Quantum structural-biology skill for Google DeepMind AlphaFold 3 (protein, DNA/RNA,
  ion & ligand complex co-folding) and the AlphaFold Protein Structure Database (AFDB pLDDT/PAE
  analysis) — bridging classical 3D structural triage (Wire.C) cleanly into multi-year metalloenzyme
  active-site quantum chemistry (Wire.Q) with explicit non-commercial terms and Boltz-2 MIT options.
license: Apache-2.0
version: "1.0.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "bio-ai-genomics"
  hermes:
    tags: [clinical-quantum, alphafold3, alphafold-db, structural-biology, plddt, pae, wire-c, wire-q, zero-phi]
  openclaw:
    category: "bio-ai-genomics"
---

# Clinical Quantum Bio-AI: AlphaFold 3 & AlphaFold DB (`cq-alphafold`)

## Public References
- AlphaFold Protein Structure Database (free precomputed structures): `https://alphafold.ebi.ac.uk/`
- AlphaFold 3 open weights & terms (non-commercial): `https://github.com/google-deepmind/alphafold3`
- Experimental gold-standard structures: RCSB PDB (`https://www.rcsb.org/`) & UniProt (`https://www.uniprot.org/`)

## Why Clinicians & Translational Teams Use This
Before modeling drug resistance, pharmacogene mutations (`CYP2C9`, `CYP2C19`, `CYP2D6`, `IDH1 R132H`, `NDM-1`), or targetable oncology pockets, teams need accurate 3D atomic coordinates and honest confidence bounds. **AlphaFold DB** delivers instant `$0.00` precomputed monomer coordinates (`mmCIF`, `pLDDT`, `PAE`) by UniProt accession, while **AlphaFold 3** jointly folds multi-chain proteins, nucleic acids, cofactors (heme, `[2Fe-2S]`, `Zn2+`, `Mg2+`), and small-molecule ligands.

## Hard Clinical Safety, Licensing & Scientific Guardrails

1. **Explicit Non-Commercial Licence Gate (AlphaFold 3 Weights vs Boltz-2 MIT):**
   - AlphaFold 3 model parameters (`af3.bin.zst`) and AlphaFold 3 outputs are governed by Google DeepMind's **Non-Commercial Terms of Use** (`WEIGHTS_TERMS_OF_USE.md` / `OUTPUT_TERMS_OF_USE.md`). Always confirm non-commercial research scope before running AlphaFold 3; for commercial or unrestricted Apache/MIT pipelines, route to **Boltz-2 (MIT)** (`cq-cheminformatics-boltz`).
   - Check **RCSB PDB** experimental crystal/cryo-EM structures FIRST whenever high-resolution experimental coordinates already exist (e.g., `PDB: 3INM` for `IDH1 R132H`, `PDB: 7P0O` for `CISD1 [2Fe-2S]`, `PDB: 1OG5` for `CYP2C9`).
2. **Require UniProt Accessions & Report Confidence Honestly (`pLDDT`, `PAE`, `pTM`, `ipTM`):**
   - Never guess structures from ambiguous gene nicknames; resolve canonical UniProt accessions and isoform IDs first.
   - Always inspect per-residue **`pLDDT`** (`< 50` = likely intrinsically disordered, do NOT dock blindly into disordered loops!), inter-domain **`PAE`**, and complex interface **`ipTM`** + steric clash checks.
3. **Explicit Cloud Budget Lock:**
   - Querying **AlphaFold DB** (`alphafold.ebi.ac.uk`) and **RCSB PDB** costs **`$0.00`**.
   - Running custom **AlphaFold 3** MSA search + GPU inference on cloud hardware incurs compute charges — never submit paid cloud Batch/GPU jobs without an explicit user-confirmed USD budget cap.
4. **Clean `Wire.C → Wire.Q` Quantum Chemistry Handoff:**
   - **3D folding itself runs on classical GPUs (`Wire.C`)** — reject any pitch claiming near-term "quantum protein folding advantage" (`SafeCQ P09`, `unconditional_bqp_advantage = False`).
   - Where AlphaFold 3 / PDB coordinates hand off to **multi-year `Wire.Q` research**: extracting rigid active-site metal clusters (e.g., heme-Fe in `CYP450`, di-zinc `NDM-1`, `[2Fe-2S]` `CISD1`) for classical `PySCF` / `DMRG` (`Gate G4`) active-space benchmarks and long-horizon FTQC resource sizing (`QREF 0.11`, `clinical-quantum run-recipe R1`, `R4`).
5. **Zero-PHI & Non-SaMD (`H-MEDQ-05`, `NHS DCB0129 6/6 OPEN`):**
   - Keep all sequence inputs strictly public/de-identified (never embed patient names or identifiers in job names or FASTA headers); structural models are research tools only (`simulation_only = True`).

## Recommended Workflow
1. Check **RCSB PDB** for experimental structures; if absent, fetch precomputed monomer coordinates from **AlphaFold DB** (`$0.00`) by UniProt accession.
2. For multi-chain or protein–ligand–cofactor complexes, prepare validated JSON inputs and run **AlphaFold 3** (non-commercial) or **Boltz-2** (`MIT`, `cq-cheminformatics-boltz`).
3. Audit `pLDDT`, `PAE`, `ipTM`, protonation state at pH 7.4, and steric clashes before downstream docking or classical `PySCF` / `DMRG` active-site extraction.
