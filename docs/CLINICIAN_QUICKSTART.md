# 5-Minute Plain-English Quickstart for NHS Clinicians, Pharmacists, CCIOs & CSOs

*Zero quantum physics required. Zero patient data required. Runs offline at `$0.00`.*

---

## What Is Clinical Quantum® — And What Is It NOT?

- **What it IS:** A free, open-source, vendor-neutral **clinical safety, governance, and reality-check toolkit** (`Apache-2.0`) designed for GP practices, Primary Care Networks (PCNs), community pharmacies, Community Diagnostic Centres (CDCs), acute hospitals, and ICBs.
- **What it IS NOT:** It is **not a medical device** (`simulation_only = True`), carries **no NHS endorsement or clinical validation**, accesses **zero identifiable patient records or live NHS patient systems** (`phi_present = False`), and demonstrates **no clinical quantum advantage** (`unconditional_bqp_advantage = False`). All **6/6 NHS DCB0129 hazards remain strictly OPEN** under local clinician and Clinical Safety Officer (CSO) authority.

---

## Option A — Zero Install (60 Seconds in Your Browser)

1. **Interactive Python Demo (Hugging Face Space):** https://huggingface.co/spaces/socialprescribing/clinical-quantum
   - **Tab 1 — Pitch Triage:** Paste any zero-PHI "Quantum AI" vendor sales pitch to check whether it belongs on standard NHS analytics (`Wire.C`), Day-1 quantum sensing (`Wire.Q Sensing`), post-quantum cyber (`Wire.PQC`), or multi-year research (`Wire.Q FTQC`).
   - **Tab 4 — Official Pharmacogenomics & Public Benchmarks:** Test official CC0 **CPIC** drug–gene holds across **5 NHS genes (`24,663` official diplotypes)** including **Clopidogrel (`CYP2C19`)**, **Simvastatin/Atorvastatin (`SLCO1B1`)**, **5-FU/Capecitabine (`DPYD`, including Activity Scores `AS 0.5` / `1.0`)**, **Codeine / Co-codamol / Tramadol (`CYP2D6`)**, and **Warfarin (`CYP2C9` / `VKORC1`)**.
   - **Tab 6 — NHS DCB0129 Safety Pack & FinOps Lock:** Generate a care-setting starter hazard log (GP Practice/PCN, Community Pharmacy, CDC, Hospital, or ICB) aligned with [Curistica's peer-reviewed CSC-QT quality tool](https://csc-qt.curistica.com/).
2. **Offline-Ready Static Browser Workbench (GitHub Pages):** https://arunnadarasa.github.io/clinical-quantum/workbench/

---

## Option B — 4 One-Line Commands on Any Laptop (`$0.00`, Air-Gapped)

```bash
pip install clinical-quantum

# 1. Screen a vendor pitch for QML hype, abandoned SDKs, or PHI leaks
clinical-quantum triage \
  --title "GP Readmission Quantum AI" \
  --pitch "Variational QML on EMIS Web GP tabular EHR records using Strawberry Fields" \
  --sctid 386952008

# 2. Check an official CPIC drug-gene pair (try Co-codamol, Warfarin *3/*3, or DPYD AS 0.5)
clinical-quantum rung3 --cpic-gene CYP2D6 --cpic-phenotype PM --cpic-drug Co-codamol
clinical-quantum rung3 --cpic-gene DPYD --cpic-phenotype "AS 0.5" --cpic-drug Fluorouracil
clinical-quantum rung3 --cpic-gene CYP2C9 --cpic-phenotype "*3/*3" --cpic-drug Warfarin

# 3. Validate a SNOMED CT code mathematically (Verhoeff check digit) & emit Five-Safes SDE SQL
clinical-quantum snomed --validate 372756006
clinical-quantum snomed --preset cyp2c9_warfarin_pgx --sql

# 4. Export a starter NHS DCB0129 Clinical Safety Pack (all 6/6 hazards strictly OPEN)
clinical-quantum dcb0129 --setting gp_practice_pcn --format markdown
```

---

## 32 Ready-to-Use AI Agent Skills (`skills/`)

If you use **Google Antigravity**, **Claude Code**, **OpenAI Codex**, **Grok Build**, **OpenClaw**, **Hermes Agent**, or **OpenCode**, copy `skills/` into `~/.agents/skills/` to unlock **32 zero-PHI clinical & translational skills**, including 8 clinician-innovator Bio-AI skills:
- **Genomics & Variant Interpretation:** `cq-alphagenome`, `cq-arc-evo2-bridge`
- **Structural Biology & Kinase Signaling:** `cq-alphafold` (AlphaFold 3 + AFDB), `cq-alphafold-kinome`, `cq-biohub-esm`
- **Single-Cell Perturbation & Drug Discovery:** `cq-cellgemma`, `cq-cheminformatics-boltz` (Boltz-2 MIT + RDKit + ChEMBL)
- **Evidence, Trials & Pharmacogenomics:** `cq-clinical-evidence-trials` (PubMed, ClinicalTrials.gov, openFDA, CPIC, PhysioNet)

---

## Need Help or Spotted a Clinical Safety Edge Case?

Open a zero-PHI issue on GitHub using our **Clinical Safety / Bug** template:
https://github.com/arunnadarasa/clinical-quantum/issues/new/choose
