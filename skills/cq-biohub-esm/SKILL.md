---
name: cq-biohub-esm
description: >-
  Clinical Quantum protein-language-model skill for Chan Zuckerberg BioHub (biohub.ai) — ESM3
  multimodal protein generation, ESMC (Cambrian) embeddings & 16,384 interpretable Sparse
  Autoencoder (SAE) mechanistic features, ESMFold2 rapid folding, and the read-only ESM Atlas
  (1B+ structures, zero-API-key MCP server) under Zero-PHI and NHS DCB0129 research guardrails.
license: Apache-2.0
version: "1.0.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "bio-ai-genomics"
  hermes:
    tags: [clinical-quantum, biohub, esm3, esmc, esmfold2, sae, protein-lm, structural-biology, zero-phi]
  openclaw:
    category: "bio-ai-genomics"
---

# Clinical Quantum Bio-AI: BioHub ESM3, ESMC & ESM Atlas (`cq-biohub-esm`)

## Public References
- BioHub platform & developer console: `https://biohub.ai`
- Read-only ESM Atlas MCP server (no API key required): `https://biohub.ai/mcp`
- Python SDK: `pip install esm` (`https://github.com/evolutionaryscale/esm`)

## Why Clinicians & Bio-Innovators Use This
Whereas AlphaFold 3 excels at high-accuracy multi-molecule complex folding, **BioHub's ESM family** gives clinician-scientists rapid **protein language embeddings, mechanistic interpretability, and fast screening**:
- **ESM Atlas (`$0.00`, no key needed via MCP):** Search `1B+` metagenomic and UniProt structures annotated with **16,384 interpretable Sparse Autoencoder (SAE) features** learned from ESMC — revealing active-site motifs, binding pockets, and distant structural homologs directly in human-readable feature space.
- **ESMC (`300M` / `600M` / `6B`):** Modern drop-in replacement for ESM2 for zero-shot missense variant fitness scoring and sequence embeddings.
- **ESMFold2:** Rapid single-sequence folding (`esmfold2-fast-2026-05`) and all-atom complex folding (`/api/v1/fold_all_atom`) for fast triage before heavier MSA-based runs.
- **ESM3 (`1.4B` / `7B` / `98B`):** Multimodal sequence + structure + function conditioning for biologics, enzyme, and binder engineering.

## Hard Clinical Safety, Biosecurity & FinOps Guardrails

1. **Zero-PHI & Public Sequence Discipline (`H-MEDQ-05`):**
   - Never include patient identifiers, clinical dates, or identifiable private patient somatic/germline headers in BioHub API payloads. Use public UniProt IDs (`P04637`, `O75874`) or anonymized synthetic research constructs only.
2. **Dual-Use & Biosecurity Screening:**
   - Never use generative protein design (`ESM3` inverse folding / sequence generation) for regulated pathogens, toxins, or virulence enhancement. Restrict clinical workflows strictly to benign therapeutic biologics, diagnostic biosensors, enzyme stability, and human target interpretation.
3. **API Hygiene & `$0.00` Tier-First Escalation:**
   - Start with the **free read-only ESM Atlas REST/MCP endpoints** (`https://biohub.ai/mcp`) and UniProt/PDB lookups at **`$0.00`** before consuming paid or quota-limited `ESM3` / batch inference calls (`BIOHUB_API_KEY` must stay in local `.env`, never committed to git).
4. **Classical `Wire.C` vs `Wire.Q` & Non-SaMD Boundary (`NHS DCB0129 6/6 OPEN`):**
   - Protein language models and SAE interpretability run on **classical GPUs (`Wire.C`)** (`unconditional_bqp_advantage = False`, `simulation_only = True`).
   - Verify any zero-shot missense pathogenicity scores against **ClinVar**, **AlphaGenome** (`cq-alphagenome`), **AlphaFold** (`cq-alphafold`), and UKAS-accredited NHS clinical genetics standards before clinical interpretation.

## Recommended Workflow
1. Resolve target protein via **UniProtKB** and inspect existing **ESM Atlas** structural clusters & **16,384 ESMC SAE features** (`$0.00`).
2. Use **ESMC** log-likelihood ratios for rapid zero-shot missense screening or **ESMFold2** for fast structural triage.
3. Escalate top complexes to **AlphaFold 3** (`cq-alphafold`) or **Boltz-2** (`cq-cheminformatics-boltz`) and cross-check drugability in **ChEMBL**.
