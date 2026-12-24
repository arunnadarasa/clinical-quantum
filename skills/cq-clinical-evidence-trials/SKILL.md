---
name: cq-clinical-evidence-trials
description: >-
  Clinical Quantum translational-evidence & prescribing-safety skill unifying zero-PHI PubMed,
  Europe PMC, OpenAlex literature verification, ClinicalTrials.gov APIv2 trial matching, openFDA
  adverse-event/recall/label safety checks, official 24,663-diplotype 5-gene CPIC pharmacogenomics,
  and PhysioNet public de-identified dataset hygiene (PTB-XL, LUDB) under NHS DCB0129.
license: Apache-2.0
version: "1.0.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "bio-ai-genomics"
  hermes:
    tags: [clinical-quantum, pubmed, clinicaltrials, openfda, cpic, pharmacogenomics, physionet, evidence, zero-phi]
  openclaw:
    category: "bio-ai-genomics"
---

# Clinical Quantum Bio-AI: Clinical Evidence, Trials, Regulatory Safety & CPIC PGx (`cq-clinical-evidence-trials`)

## Public References (All Free Public APIs / Open Licences, `$0.00`)
- **PubMed / NCBI E-utilities** (`Public Domain`): `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/`
- **Europe PMC** (`Open Access` full-text XML): `https://www.ebi.ac.uk/europepmc/webservices/rest/`
- **OpenAlex** (`CC0` scholarly graph): `https://api.openalex.org/`
- **ClinicalTrials.gov APIv2** (`Public Domain`): `https://clinicaltrials.gov/api/v2/studies`
- **openFDA API** (`CC0` FAERS adverse events, recalls, drug labels, 510(k)): `https://api.fda.gov/`
- **Official CPIC Pharmacogenomics (`CC0`, bundled `100.0%` `24,663`-diplotype 5-gene table):** `clinical-quantum rung3 --cpic-gene ...`
- **PhysioNet Public De-Identified Benchmarks (`CC-BY 4.0`):** `PTB-XL v1.0.3` & `LUDB v1.0.1` (`clinical-quantum rung3 --ludb`)

## Why Clinicians Innovating in AI & Quantum Medicine Use This
Every bio-AI or quantum hypothesis (from **AlphaGenome**, **AlphaFold**, **Kinome**, **CellGemma**, **ESM3**, **Evo 2**, or **Boltz-2**) fails in clinical translation unless grounded in **real published evidence, active trial eligibility, regulatory pharmacovigilance, and deterministic pharmacogenomics**. This skill prevents citation hallucinations, surfaces FDA/MHRA boxed warnings & recalls early, checks official CPIC drug–gene holds deterministically, and enforces honest provenance on public biomedical datasets.

## Hard Epistemic, Clinical Safety & Privacy Guardrails

1. **Zero Hallucinated Citations & Live API Verification:**
   - Never fabricate PMIDs, DOIs, NCT numbers, or FDA label warnings from memory. Verify every study via live **PubMed / Europe PMC / OpenAlex / ClinicalTrials.gov / openFDA** API queries and record exact accession IDs and retrieval dates.
2. **FAERS Disproportionality Caveat (`openFDA`):**
   - Spontaneous adverse-event reports (`openFDA` FAERS) prove **reporting signals**, NOT causal incidence rates or comparative drug safety. Always pair FAERS counts with official FDA/BNF/MHRA SmPC prescribing labels and RCT evidence.
3. **Deterministic Official CPIC Drug–Gene Verification (`24,663` Official 5-Gene Diplotypes):**
   - Never use loose substring heuristics for pharmacogenomics. Route `CYP2C19`, `SLCO1B1`, `DPYD`, `CYP2D6`, and `CYP2C9` queries through `clinical-quantum rung3 --cpic-gene ... --cpic-phenotype ... --cpic-drug ...`, enforcing 4-way clinical dispositions (`BLOCK_SAFETY_VETO`, `ALLOW_SIMULATION`, `UNCERTAIN_REQUIRE_CLINICIAN_REVIEW`, `NO_APPLICABLE_CPIC_GUIDELINE`) backed by 100.0% (`24,663 / 24,663`) official CC0 CPIC API v1 diplotypes (including HGVS alleles like `c.1905+1G>A (*2A)/Reference`, Warfarin `CYP2C9`/`VKORC1`, `Co-codamol`, and `DPYD`/`CYP2C9` Activity Scores) and Verhoeff-validated SNOMED CT codes.
4. **Honest Public De-Identified Dataset Provenance (Not "No Patient Data"):**
   - Clearly distinguish **public de-identified research datasets** (`PhysioNet PTB-XL` / `LUDB`, `OpenNeuro ds005107` / `ds009191`) from identifiable NHS clinical records — state explicitly that **zero identifiable patient data (`phi_present = False`) and zero live NHS patient systems** are accessed, and never enter identifiable patient data into ClinicalTrials.gov or PubMed queries (`H-MEDQ-05`).
5. **NHS DCB0129 `6/6 OPEN` & UK BNF / NICE Authority:**
   - `openFDA` reflects US FDA regulatory status; UK NHS clinical practice MUST verify against **MHRA SmPC**, **BNF**, **NICE** guidance, and local Trust formularies under GMC/GPhC clinician authority (`simulation_only = True`).

## CLI Quickstart (`$0.00` Offline)

```bash
# Check any official CPIC drug-gene pair (full phenotype, abbreviation, Activity Score, or 24,663 star/HGVS diplotypes)
clinical-quantum rung3 --cpic-gene CYP2C19 --cpic-phenotype "*1/*22" --cpic-drug Clopidogrel
clinical-quantum rung3 --cpic-gene DPYD --cpic-phenotype "c.1905+1G>A (*2A)/Reference" --cpic-drug Fluorouracil

# Inspect PhysioNet LUDB v1.0.1 (N=200) held-out millisecond ECG fiducial benchmark & worst-case errors
clinical-quantum rung3 --ludb

# Validate SNOMED CT codes & generate Five-Safes NHS SDE cohort SQL
clinical-quantum snomed --preset cyp2c9_warfarin_pgx --sql
```
