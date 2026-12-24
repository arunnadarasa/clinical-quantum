---
name: cq-alphagenome
description: >-
  Clinical Quantum clinician-innovator skill for Google DeepMind AlphaGenome DNA regulatory
  variant-effect prediction (up to 1 Mb sequence context across splicing, gene expression,
  chromatin accessibility, and 3D contact maps) with Zero-PHI genomic privacy locks (H-MEDQ-05),
  UKAS/NHS Genomic Laboratory Hub (GLH) wet-lab boundaries, non-commercial API terms, and
  OpenMedQ-MW Wire.C vs Wire.Q routing.
license: Apache-2.0
version: "1.0.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "bio-ai-genomics"
  hermes:
    tags: [clinical-quantum, alphagenome, genomics, splicing, variant-effect, nhs-glh, zero-phi, wire-c]
  openclaw:
    category: "bio-ai-genomics"
---

# Clinical Quantum Bio-AI: Google DeepMind AlphaGenome (`cq-alphagenome`)

## Public Reference
- Official portal & API registration: `https://alphagenome.google`
- Official Python SDK: `https://github.com/google-deepmind/alphagenome`
- Commercial enterprise hosting: Google Cloud Vertex AI / Model Garden (separate commercial terms)

## Why Clinicians Innovating in Genomics Use This
Most clinical sequencing panels identify coding variants easily, while **non-coding, intronic, splice-site, and enhancer variants of uncertain significance (VUS)** remain difficult to interpret. **AlphaGenome** scores reference vs alternate human/mouse DNA sequences up to **1 Mb at single-nucleotide resolution**, predicting multi-modal regulatory tracks (RNA-seq expression, splice junctions/sites, CAGE, DNase/ATAC chromatin accessibility, histone marks, transcription-factor binding, and 3D chromatin contact maps).

## Hard Clinical Safety, Privacy & Licence Guardrails

1. **Zero-PHI Genomic Privacy Lock (`H-MEDQ-05`):**
   - Germline patient VCFs and linked rare-disease genotypes are re-identifiable personal health data. **Never** transmit patient-identifiable VCFs, NHS numbers, pedigree metadata, or private NHS Genomic Laboratory Hub (GLH) records to public cloud APIs.
   - Restrict public AlphaGenome API queries strictly to **de-identified public reference variants** (e.g., ClinVar, gnomAD, COSMIC, or synthetic locus hypotheses) on `GRCh38`/`hg38` coordinates.
2. **Non-Commercial API Terms & No-Distillation Rule:**
   - The public `alphagenome.google` API and AlphaGenome Atlas are **free for non-commercial academic/theoretical research only** and outputs **must not** be used to train competing ML models. Commercial or enterprise NHS production pilots require separate commercial licensing via Google Cloud.
3. **Not a Clinical Diagnostic Tool (`simulation_only = True`, `NHS DCB0129 6/6 OPEN`):**
   - AlphaGenome predictions are **in-silico research hypotheses**, NOT ACMG/AMP standalone clinical classifications and NOT a substitute for UKAS-accredited NHS GLH reporting, RNA-seq functional splicing assays, or clinical genetics MDT review.
4. **Honest `OpenMedQ-MW` `Wire.C` vs `Wire.Q` Boundary:**
   - Regulatory sequence-to-function genomics belongs squarely on **classical GPU AI (`Wire.C`)**. Reject vendor pitches claiming near-term "quantum genomics VUS classifiers" (`SafeCQ P09`).
   - Hand off downstream to `Wire.Q` multi-year research ONLY when a validated coding/pharmacogene variant (e.g., `CYP2C19`, `CYP2D6`, `IDH1`) changes a strongly correlated metalloenzyme active site requiring *ab initio* electronic-structure study.

## Recommended Clinician-Innovator Workflow (`$0.00` Research Prototype)
1. **Normalize Coordinate & Gene Context:** Verify `GRCh38` chromosome/position/ref/alt and transcript isoform against public ClinVar / Ensembl / UniProt before scoring.
2. **Score Multi-Modal Delta Tracks:** Compare reference vs alternate regulatory tracks (`RNA_SEQ`, `SPLICE_SITES`, `SPLICE_JUNCTIONS`, `ATAC`, `DNASE`) strictly in the relevant target tissue/cell ontology (e.g., liver for `CYP450` pharmacogenes, cardiac myocytes for cardiomyopathy loci).
3. **Cross-Check Classical & Clinical Priors:** Triangulate against ClinVar, gnomAD allele frequency, CPIC pharmacogenomics (`clinical-quantum rung3 --cpic-gene ...`), and orthogonal DNA language models (`cq-arc-evo2-bridge`).
4. **Seal Governance Pack:** Before proposing an NHS research study, generate an `OPEN` NHS DCB0129 pack (`clinical-quantum dcb0129 --setting acute_hospital_trust`) and verify all SNOMED CT codes (`clinical-quantum snomed`).
