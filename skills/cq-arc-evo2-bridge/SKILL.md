---
name: cq-arc-evo2-bridge
description: >-
  Clinical Quantum functional-genomics skill for Arc Institute open-source programmable biology:
  Evo 2 (7B/20B/40B StripedHyena 2 DNA foundation model up to 1 Mb context for variant effect
  scoring), Bridge RNA / IS110 programmable recombinase design (scarless rearrangement without
  DSBs), and ScreenPro2 CRISPR screen analysis — under Zero-PHI, biosecurity & NHS DCB0129 locks.
license: Apache-2.0
version: "1.0.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "bio-ai-genomics"
  hermes:
    tags: [clinical-quantum, arc-institute, evo2, bridge-rna, crispr, screenpro2, functional-genomics, zero-phi]
  openclaw:
    category: "bio-ai-genomics"
---

# Clinical Quantum Bio-AI: Arc Institute Evo 2, Bridge RNA & ScreenPro2 (`cq-arc-evo2-bridge`)

## Public References
- Arc Institute: `https://arcinstitute.org`
- **Evo 2** DNA foundation model (*Nature*, 2026; `pip install evo2`): `https://github.com/ArcInstitute/evo2`
- **Bridge RNA Designer** (IS110 recombinases; *Nature* 2024 / *Science* 2025): `https://github.com/ArcInstitute/bridge-rna-designer`
- **ScreenPro2** modular CRISPR screen analysis: `https://github.com/ArcInstitute/ScreenPro2`

## Why Clinicians Innovating in Functional Genomics & Gene Therapy Use This
1. **Evo 2 (`7B` / `20B` / `40B` StripedHyena 2, `1 Mb` context):** Trained on `8.8T` DNA tokens across all domains of life (OpenGenome2) — provides **open-weights** zero-shot single-nucleotide variant effect scoring (e.g., `BRCA1`/oncology/rare-disease coding & non-coding variants) as an independent cross-check alongside **AlphaGenome** (`cq-alphagenome`).
2. **Bridge RNA / IS110 Programmable Recombinases:** Performs scarless DNA **insertions, inversions, and excisions** without creating double-strand breaks (DSBs) or requiring HDR donor templates — an active research frontier for somatic driver excision and epigenetic promoter rescue.
3. **ScreenPro2:** Reproducible Python statistics for pooled CRISPRi/CRISPRa/knockout drug-sensitivity and synthetic-lethality screens (`phenotypes`, hit-calling, volcano plots) that pair cleanly with **CellGemma** (`cq-cellgemma`) perturbation predictions.

## Hard Clinical Safety, Biosecurity & Privacy Guardrails

1. **Zero-PHI Genomic Firewall (`H-MEDQ-05`):**
   - Never pass identifiable patient VCFs, BAMs, or NHS Genomic Laboratory Hub (GLH) sample metadata into external hosted `Evo 2` endpoints or public web tools. Use strictly public reference genomes (`GRCh38`), ClinVar/COSMIC benchmarks, or air-gapped NHS SDE compute.
2. **Strict Biosecurity & Off-Target Safety Discipline:**
   - `Evo 2` excludes human-infecting viral pathogens from training by design; never attempt to circumvent biological safety filters or design pathogen/toxin sequences.
   - All **Bridge RNA** designs are **pre-clinical wet-lab research hypotheses only** — mandatory genome-wide off-target profiling, structural rearrangement sequencing, and MHRA/ATMP regulatory toxicology apply long before any human clinical translation.
3. **Open-Weights Hardware & FinOps Transparency:**
   - **ScreenPro2** statistical analysis runs locally on CPU at **`$0.00`**.
   - **Evo 2** `7B` requires modern FP8/BF16 GPU memory (`H100`/`A100` or hosted inference API); never launch paid cloud GPUs without an explicit user-confirmed USD budget cap.
4. **Classical `Wire.C` Grounding & Non-SaMD (`NHS DCB0129 6/6 OPEN`):**
   - Genome foundation models and CRISPR screen analytics belong on **classical CPU/GPU (`Wire.C`)** (`unconditional_bqp_advantage = False`, `simulation_only = True`).

## Recommended Clinician-Innovator Workflow
1. For VUS triage, pair **Evo 2** zero-shot log-likelihood delta scores with **AlphaGenome** (`cq-alphagenome`) tissue-specific regulatory tracks and **ClinVar / gnomAD** clinical evidence.
2. For functional target validation, analyze pooled CRISPR drug-resistance screens with **ScreenPro2** (`$0.00` local) and cross-check single-cell perturbation residuals with **CellGemma** (`cq-cellgemma`).
3. Keep all `6/6` NHS DCB0129 hazards strictly `OPEN` and document pre-clinical validation plans before approaching an NIHR Biomedical Research Centre (BRC) or clinical trial sponsor.
