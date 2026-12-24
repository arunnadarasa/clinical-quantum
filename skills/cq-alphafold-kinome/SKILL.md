---
name: cq-alphafold-kinome
description: >-
  Clinical Quantum translational-oncology skill for Google DeepMind AlphaFold Kinome (AFK)
  Ser/Thr kinase-substrate phosphorylation profiling (pSer/pThr across human and 5 model organisms)
  using 3D kinase-substrate-Mg2+-ADP structural complementarity, with strict pTyr/mutant abstention,
  CC BY-NC 4.0 terms disclosure, and NHS DCB0129 non-SaMD boundaries.
license: Apache-2.0
version: "1.0.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "bio-ai-genomics"
  hermes:
    tags: [clinical-quantum, alphafold-kinome, kinome, phosphorylation, oncology, signaling, zero-phi, wire-c]
  openclaw:
    category: "bio-ai-genomics"
---

# Clinical Quantum Bio-AI: AlphaFold Kinome (`cq-alphafold-kinome`)

## Public References
- AlphaFold Database / Kinome REST API & Terms (`CC BY-NC 4.0`): `https://alphafold.ebi.ac.uk/terms`
- UniProtKB canonical isoforms & residue numbering: `https://www.uniprot.org/`
- Eukaryotic Phosphorylation Site Database (EPSD): `https://epsd.biocuckoo.cn/`

## Why Clinicians Innovating in Oncology & Targeted Therapy Use This
Dysregulated kinase signaling drives cancer progression, targeted-therapy bypass resistance, and neurodegeneration. **AlphaFold Kinome (AFK)** jointly models the active Ser/Thr kinase, full-length phosphorylated substrate, `Mg2+`, and `ADP` in 3D — capturing distal docking motifs and structural complementarity missed by sequence-only consensus motifs across human, mouse, fruit fly, worm, budding yeast, and fission yeast proteomes.

## Hard Scientific, Licensing & Clinical Safety Guardrails

1. **Strict Scope Boundary — Serine/Threonine (`pSer`/`pThr`) Only:**
   - Built-in AFK panels cover **active Ser/Thr kinases on `pSer`/`pThr` sites ONLY**.
   - **MUST ABSTAIN** on **Tyrosine (`pTyr` / `Y`) phosphorylation** (e.g., EGFR, ALK, BCR-ABL, SRC, EPHA2 tyrosine sites) and on **de novo or uncatalogued mutant sequences** — never extrapolate AFK probabilities to `pTyr` targets!
2. **Canonical 1-Indexed UniProt Isoform Verification:**
   - Always resolve the exact UniProt accession and isoform (e.g., `P10636` vs `P10636-8`) and verify initiator-Met cleavage or literature numbering offsets before reporting a phosphosite position.
   - Positions are **1-indexed**; check adjacent sites (`pos +/- 1`) when S/T clusters occur.
3. **Calibrated Reporting Without Invented Cutoffs:**
   - Always pair **`ETD@10`** (expected true discoveries in top 10) and official **`confidence_tier`** alongside continuous **`P(k, s)`** probability and rank separation. Never invent ad-hoc clinical probability thresholds.
   - When checking a specific candidate kinase (e.g., `AKT1`, `MTOR`, `CDK4`, `MAPK1`), query that named kinase directly rather than assuming it must appear inside `top-10` on crowded `very high` phosphosites.
4. **Non-Commercial Research Licence (`CC BY-NC 4.0`):**
   - AlphaFold Kinome precomputed predictions are distributed under **CC BY-NC 4.0** (`https://alphafold.ebi.ac.uk/terms`). Explicitly disclose non-commercial research scope before building downstream workflows.
5. **Zero-PHI (`H-MEDQ-05`), Classical `Wire.C` Framing & Mandatory Wet-Lab Validation (`NHS DCB0129 6/6 OPEN`):**
   - AFK lookup runs at **`$0.00`** on public protein identifiers (`phi_present = False`, `simulation_only = True`, `Wire.C`).
   - Predicted kinase–substrate links require biochemical validation (in-vitro kinase assay, phosphoproteomics / LC-MS, or selective inhibitor perturbation) and **must never** directly alter oncology kinase-inhibitor prescribing outside approved NICE/MHRA pathways and MDT review.

## Recommended Clinician-Innovator Workflow
1. Resolve target protein or kinase to canonical **UniProtKB** accession & verify residue is `Ser` or `Thr` (`1`-indexed).
2. Query **AlphaFold Kinome** (`human` default) by phosphosite, full protein profile, or named kinase; record `etd10`, `confidence_tier`, and rank separation.
3. Cross-reference downstream perturbation effects with **CellGemma** (`cq-cellgemma`), pathway context, and inhibitor selectivity/bioactivity in **ChEMBL** (`cq-cheminformatics-boltz`) and **openFDA / ClinicalTrials.gov** (`cq-clinical-evidence-trials`).
