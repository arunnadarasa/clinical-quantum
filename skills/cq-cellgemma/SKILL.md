---
name: cq-cellgemma
description: >-
  Clinical Quantum single-cell & immunotherapy skill for Google DeepMind CellGemma
  (google/cellgemma-e4b, Apache-2.0) — residual single-cell perturbation prediction (CRISPRi,
  small-molecule drugs, cytokines), assay-matched ExpressionDecoder safetensors (tahoe/k562/parse/tisch),
  Sinkhorn OT pairing, surface-antigen priming discovery, and NHS DCB0129 washout & surfaceome guardrails.
license: Apache-2.0
version: "1.0.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "bio-ai-genomics"
  hermes:
    tags: [clinical-quantum, cellgemma, single-cell, perturbation, immunotherapy, adc, car-t, nhs-dcb0129, zero-phi]
  openclaw:
    category: "bio-ai-genomics"
---

# Clinical Quantum Bio-AI: Google DeepMind CellGemma (`cq-cellgemma`)

## Public References
- Open-weights model (Apache-2.0): `https://huggingface.co/google/cellgemma-e4b`
- Pretraining & architecture: Gemma-4 `E4B` backbone trained on `>120M` single-cell profiles across `19,881` HGNC protein-coding genes with assay-calibrated `ExpressionDecoder` heads (`tahoe`, `k562`, `parse`, `tisch`), Sinkhorn Optimal Transport pairing, and asymmetric overprediction penalty (`alpha = 50`).

## Why Clinicians Innovating in Oncology & Immunology Use This
Choosing drug combinations, repurposing candidates, or **antigen-priming sensitizers for CAR-T / Antibody-Drug Conjugates (ADCs)** traditionally requires expensive wet-lab screens across cell lines and primary patient biopsies. **CellGemma** predicts **gene-level transcriptional residuals** (`delta_g = x_pert,g - x_ctrl,g`) from rank-ordered `2,048`-gene HGNC baseline cell sentences — separating true perturbation response from baseline cell-type identity while penalizing false-positive surface-antigen overprediction (`alpha = 50`).

## Hard Clinical Safety, Assay Calibration & Zero-PHI Guardrails

1. **Assay-Matched `ExpressionDecoder` Lock:**
   - Always match the downstream `ExpressionDecoder` head to the biological assay:
     - `tahoe`: immortalized cancer cell-line small-molecule drug perturbations (Tahoe-100M)
     - `k562`: genome-wide `CRISPRi` genetic perturbations
     - `parse`: primary human PBMC cytokine perturbations
     - `tisch`: primary patient tumour scRNA-seq atlas
   - **Never** decode primary human immune (`parse`) or tumour biopsy (`tisch`) perturbations using an uncalibrated cell-line head (`tahoe`) without cross-assay calibration disclosure.
2. **Mandatory Pharmacokinetic Washout Check Before Cell-Therapy / CAR-T Combination Hypotheses:**
   - Small-molecule kinase sensitizers (e.g., EPHA2/Src/LCK cross-inhibitors such as `NVP-BHG712` or dasatinib-class drugs) can transiently suppress T-cell `CD28`/`LCK` immunological synapse signaling. Any translational hypothesis pairing a kinase sensitizer with CAR-T MUST model a **`24–48 h` pharmacokinetic washout window** so T-cell effector function recovers while tumour target antigen density remains elevated.
3. **Healthy-Organ Surfaceome & Ectodomain Shedding Safety Screen:**
   - Before nominating any upregulated surface antigen (e.g., `GPNMB`, `HER2`, `TROP2`, `CEACAM5`) for ADC or CAR-T priming, screen healthy vital-organ single-cell atlases (lung, heart, liver, kidney, CNS) and check proteolytic ectodomain shedding (e.g., `ADAM10`/`ADAM17`) to flag on-target/off-tumour toxicity and soluble decoy sinks early.
4. **Zero-PHI Single-Cell Privacy Lock (`H-MEDQ-05`):**
   - Raw human single-cell FASTQ/BAM files and identifiable patient tumour biopsies are sensitive genomic data. Never upload patient-identifiable scRNA-seq matrices to public hosted APIs; run exclusively on public de-identified atlases (e.g., TISCH, Parse 10M, Tahoe-100M, CELLxGENE) or inside an approved air-gapped NHS SDE.
5. **Classical `Wire.C` Dominance & Non-SaMD Disclosure (`NHS DCB0129 6/6 OPEN`):**
   - Single-cell perturbation foundation models execute on **classical GPUs (`Wire.C`)** (`unconditional_bqp_advantage = False`, `simulation_only = True`). Never claim quantum speedup for scRNA-seq matrix factorization; hand off to `Wire.Q` only for narrow drug-target active-site chemistry (`cq-alphafold`, `cq-cheminformatics-boltz`). All hypotheses require wet-lab flow cytometry / cytotoxicity validation before clinical trial design.

## Recommended Clinician-Innovator Workflow
1. Format baseline control expression strictly using official **HGNC protein-coding gene symbols** (`log1p(CP10K)` rank-ordered).
2. Run **CellGemma (`google/cellgemma-e4b`)** with matched assay decoder (`tahoe` / `k562` / `parse` / `tisch`) and report continuous residual magnitudes alongside the asymmetric overprediction safety check.
3. Screen top nominated targets against **AlphaFold** (`cq-alphafold`), **ChEMBL / RDKit** (`cq-cheminformatics-boltz`), and **openFDA / ClinicalTrials.gov** (`cq-clinical-evidence-trials`) before drafting any pre-clinical NHS research proposal.
