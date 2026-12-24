<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/clinical-quantum-banner-dark.svg?v=2">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/clinical-quantum-banner-light.svg?v=2">
    <img alt="Clinical Quantum® — Open-Source Middleware, Workbench & Class-41 Academy" src="docs/assets/clinical-quantum-banner-light.svg?v=2" width="100%">
  </picture>
</p>

# Clinical Quantum® — Open-Source Clinical Quantum Middleware, Workbench & Academy

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-005EB8.svg)](LICENSE)
[![UK IPO Trademark](https://img.shields.io/badge/Trademark-UK00004139363_Class_41-0F766E.svg)](TRADEMARK.md)
[![Safety: NHS DCB0129](https://img.shields.io/badge/NHS_DCB0129-All_6_Hazards_OPEN-9F1239.svg)](src/clinical_quantum/dcb0129.py)
[![FinOps Lock](https://img.shields.io/badge/Default_Spend-%240.00_Offline-334155.svg)](src/clinical_quantum/middleware.py)
[![Live Docs & Workbench](https://img.shields.io/badge/Live_Portal-GitHub_Pages-005EB8.svg)](https://arunnadarasa.github.io/clinical-quantum/)

**Clinical Quantum®** (`clinical-quantum`) is an open-source, vendor-neutral Python + Rust + Lean 4 middleware, clinical triage toolkit, and Class-41 educational academy built for **GP practices, Primary Care Networks (PCNs), community pharmacies, acute hospitals, NHS CCIOs, Clinical Safety Officers (CSOs), and quantum scientists** to fork, inspect, and extend.

> **Live Portal, Plain-English Quickstart, Browser Workbench & Interactive Hugging Face Space:**
> - **5-Minute Clinician Quickstart (Zero Quantum Jargon):** [docs/CLINICIAN_QUICKSTART.md](docs/CLINICIAN_QUICKSTART.md) · [CHANGELOG.md](CHANGELOG.md)
> - **Docs & Class-41 Academy:** https://arunnadarasa.github.io/clinical-quantum/
> - **Live Interactive Workbench (100% client-side, zero PHI):** https://arunnadarasa.github.io/clinical-quantum/workbench/
> - **Live Gradio Space (Zero-PHI Python Backend + Live `MQT QCEC >8q` / `PyZX`):** https://huggingface.co/spaces/socialprescribing/clinical-quantum
> - **Hugging Face Dataset (`Apache-2.0`, 600 Verified Rows):** https://huggingface.co/datasets/socialprescribing/clinical-quantum-qrattle-medgemma2

---

## Why Fork This Repository?

Most quantum software stacks are locked to a single hardware vendor, ignore classical baselines (**Gate G4**), omit healthcare data governance (**Zero-PHI / SNOMED CT / NHS DCB0129**), and quietly expose Trusts to hype or cloud billing traps.

**Clinical Quantum®** gives both clinicians and quantum scientists one shared, auditable reference architecture:

| Role | What You Get Out of the Box (`$0.00`, Air-Gapped Ready) | Start Here |
| :--- | :--- | :--- |
| **Clinicians, GPs, Pharmacists, CCIOs & CSOs** | Zero-PHI Firewall (`H-MEDQ-05`), SafeCQ P09 Anti-QRAM pitch triage (catching EMIS/SystmOne & hospital EHR QML), 8 live-verified SNOMED CT ValueSets + Five-Safes SDE SQL (`n < 10 -> NULL`, nearest-5 rounding), care-setting NHS DCB0129 CSV/JSON/LaTeX Safety Packs, and the `arXiv:2612.07508` 27-Biotech Readiness Radar. | [Kata K1](katas/K1_zero_phi_and_pitch_triage.py) · [Kata K2](katas/K2_snomed_verhoeff_and_sde_sql.py) · [Kata K6 (GP & Pharmacy)](katas/K6_gp_primary_care_and_pharmacy.py) · [Live Workbench](https://arunnadarasa.github.io/clinical-quantum/workbench/) |
| **Quantum Scientists & Engineers** | 6-stage `OpenMedQ-MW` middleware (`Python` + zero-dependency `Rust QDMI` + **0-crate native Rust `qrattlec v0.3.0`** [`125/125` internal Python↔Rust dual-implementation consistency across `QRB-125`, **`77,739+` RLVR rollouts/sec**] + **8-Gate Clinical Safety & Verification Attestation Harness (`clinical-quantum harness`, `G1`–`G8` JSON/Markdown/SARIF)** + **Zero-Dep Typed Clinical Quantum Knowledge Graph (`clinical-quantum kg`, explicit `BLOCKED_ANTI_PATTERN` formal veto edges, JSON-LD/Mermaid/GraphML)** + **Layer-9 Clinical Cognition (`ClinicalACCORD`, `MonotonicCONCORD`, `ClinicalRADAR`, 3-tier IoC CE Disposition, 12-scenario deterministic 0-LLM policy-rule ablation)** + **MedGemma 2 × Q-Rattle 600-Row 5-Track `Apache-2.0` HF Dataset (`socialprescribing/clinical-quantum-qrattle-medgemma2`) & Stage 2 Anti-Regression Receipt** + **zero-dep `qrattle-lsp` (LSP 3.17)** + **VS Code / Antigravity `.vsix` (`0` `node_modules`)** + **15-tool stdio MCP server (`clinical-quantum mcp`, 4 resources, 2 prompts & `.mcp.json`)** + **Bet 4→5 Primateria 1,240 Open-Shell 3d Metalloenzyme NQS Gate (`clinical-quantum metalloenzyme-nqs`)** + **NHS SDE GitHub Action SARIF Gate (`action.yml`)** + **Q-Rattle 2.3 `q-rattlec`**: 25-class safety compiler [`E001`–`E025`], 13 open-source language emitters, **50/50 Native IR round-trip verification**, **`82` machine-checked `Lean 4` `theorem` declarations (`0` lemmas, `0 sorry`) across 6 files (abstract formal models only)**, `CITATION.cff` & LaTeX tables), IBM `VEC` (`1/F`), Preskill UQ Single-Shot & BB Dissection QRE, Fast `S_2` probe, `MQT QCEC` (`>8q` DD) / exact-matrix fallback + Dead-SDK Quarantine, Zero-Confounding `SKQD`, Multi-Vendor Public FinOps, and 10 recipes (`R1`–`R10`). | [Kata K3](katas/K3_middleware_qcec_and_dead_sdk.py) · [Kata K4](katas/K4_zero_confounding_skqd_and_gate_g4.py) · [Kata K5](katas/K5_biotech_radar_and_optional_jev.py) · [Kata K7 (FormalGen-CQ)](katas/K7_formalgen_compositional_design.py) · [Kata K8 (VEC/qLDPC/QDMI)](katas/K8_vec_single_shot_qldpc_and_qdmi.py) · [Kata K9 (Q-Rattle 2.3)](katas/K9_qrattle_v2_verified_compiler.py) · [Kata K10 (QRB-100 & Guppy 1.3)](katas/K10_qrb100_guppy13_rosette_benchmark.py) · [Kata K11 (Proof Triad)](katas/K11_proof_triad_cptp_lean4_and_live_sdk_audit.py) · [Kata K12 (Rust qrattlec & LSP)](katas/K12_rust_qrattlec_parity_lsp_and_sarif.py) · [Kata K13 (NHS Sensing, IR, RLVR, MCP & .vsix)](katas/K13_nhs_sensing_ir_roundtrip_mcp_rlvr_vsix.py) · [Kata K14 (UK QSN Standards & Gate G4)](katas/K14_uk_qsn_standards_and_multiscale_gate_g4.py) · [Kata K15 (Day-1 OPM-MCG / fMCG Biophysics & NHS Pathways)](katas/K15_day1_opm_mcg_fmcg_biophysics_and_nhs_pathways.py) · [Kata K16 (L9 ACCORD/CONCORD/RADAR & MedGemma 2 RLVR)](katas/K16_medgemma2_rlvr_and_l9_cognition.py) · [Kata K17 (Rung-3 Public De-Identified Data)](katas/K17_rung3_real_public_data_opm_cpic_ecg.py) · [Kata K18 (Bet 4→5 Primateria NQS Gate)](katas/K18_primateria_bet4_bet5_metalloenzyme_nqs.py) |

---

## 4-Language Architecture (`OpenMedQ-MW`)

```
Zero-PHI Clinical Proposal / Circuit IR
  │
  ├─► 1. Python SDK (`src/clinical_quantum/`)   — Public API, CLI, FormalGen-CQ, Frontier VEC/QRE/S_2, 10 Recipes, SNOMED, DCB0129, QCEC, Opt-in Jev
  ├─► 2. Rust Core (`rust/clinical-quantum-core/`) — Zero-dep std-only Zero-PHI, FinOps, Topology, Batch Splitter, QDMI C-ABI + `qrattlec v0.3.0` (`125/125` parity, `77,739` RLVR rollouts/sec)
  ├─► 3. Q-Rattle 2.3 & QRB-125 (`src/clinical_quantum/qrattle/` + `qrattle_kernels/` + `editors/vscode-qrattle/`) — 25-class (`E001`-`E025`) compiler incl. Day-1 Q-BIOMED/NIHR Sensing, 50/50 live `OpenQASM 3.1`/`HUGR`/`QREF` round-trip, zero-dep LSP/MCP/`.vsix` & NHS SDE GitHub Action (`action.yml`)
  └─► 4. Lean 4 Proofs (`formal/{ClinicalQuantumMiddleware,FormalGenCQ,QRattleV2,QRattleOperationalSemantics,QRattleQuantumSensing,ClinicalCognitionL9}.lean`) — 82 machine-checked `theorem` declarations across 6 files (13+15+22+16+10+6; 0 `lemma`, 0 `sorry`, 0 custom axioms — proves abstract formal model properties only; not clinical safety or Python/Rust extraction)
```

---

## Quick Start (`$0.00`, Python 3.11+)

```bash
# Install from PyPI (or editable from git)
pip install clinical-quantum
# Or clone for katas, Lean 4 proofs & local workbench:
git clone https://github.com/arunnadarasa/clinical-quantum.git
cd clinical-quantum
pip install -e ".[dev]"

# 1. Run the unified 8-Gate Clinical Safety & Engineering Attestation Harness ($0.00)
clinical-quantum harness --format markdown

# 2. Query the Typed Clinical Quantum Knowledge Graph (safe paths & BLOCKED anti-pattern vetoes)
clinical-quantum kg --summary
clinical-quantum kg --pathway-audit --setting gp_practice_pcn --recipe R4
clinical-quantum kg --export mermaid --focus recipe:R4

# 3. Run the 8-case OpenMedQ-MW adversarial safety self-test & triage a zero-PHI pitch
clinical-quantum middleware
clinical-quantum triage \
  --title "Hospital Readmission Quantum AI" \
  --pitch "Variational QML on tabular EHR records using Strawberry Fields" \
  --sctid 363346000

# 4. Validate SNOMED CT codes, emit Five-Safes SDE SQL & check live MQT QCEC / PyZX
clinical-quantum snomed --preset cyp2c9_warfarin_pgx --sql
clinical-quantum sdk-hygiene --external

# 5. Start the 15-tool stdio MCP server (or load root .mcp.json in Antigravity / Claude Code / Grok Build)
clinical-quantum mcp

# 5b. Execute all 10 Recipes, FormalGen-CQ, Frontier VEC/qLDPC, Q-Rattle 2.3, QRB-100, Proof Triad, Bet 4->5 NQS Gate & LaTeX Paper Tables ($0.00)
clinical-quantum run-recipe ALL
clinical-quantum formalgen
clinical-quantum frontier
clinical-quantum compile --check-all
clinical-quantum bench --format jsonl > qrb100.jsonl
clinical-quantum proof-triad
clinical-quantum qrb125 --live-rust
clinical-quantum ir-roundtrip
clinical-quantum sde-gate qrattle_kernels/valid qrattle_kernels/sensing
clinical-quantum standards
clinical-quantum sensing-lab
clinical-quantum cognition-l9
clinical-quantum medgemma-rlvr
clinical-quantum rung3
clinical-quantum metalloenzyme-nqs
clinical-quantum paper-tables --format latex > tables.tex
python3 scripts/build_qrattle_vsix.py  # zero-dep VS Code / Antigravity .vsix

# 6. Launch the offline Docs Portal & Interactive Browser Workbench locally
clinical-quantum serve --port 18780
```

### Optional Extras
- **Formal Circuit Verification:** `pip install -e ".[verify]"` (`mqt.qcec`, `pyzx`, `qiskit`)
- **Opt-In Semantic Veto Advisor (`jev-1.16.0 LTSafe`):** `pip install -e ".[jev]"` (`typesafe_sdk>=0.7.6` — disabled by default; strictly monotonic veto-only behind the local Zero-PHI firewall)

---

## Eighteen Runnable Class-41 Learning Katas (`katas/`)

| Kata | Audience | Focus | Run Command |
| :--- | :--- | :--- | :--- |
| **K1** | Clinicians & CCIOs | Zero-PHI firewall, SafeCQ P09 tabular QML rejection, Dead-SDK quarantine & Day-1 OPM-MCG pass | `python katas/K1_zero_phi_and_pitch_triage.py` |
| **K2** | Clinicians & Data Engineers | SNOMED CT Verhoeff check-digit corruption rejection, Five-Safes SDE SQL & NHS DCB0129 Safety Pack | `python katas/K2_snomed_verhoeff_and_sde_sql.py` |
| **K3** | Quantum Scientists | 6-stage `OpenMedQ-MW`, `HAZ-IQM-BATCH-001` split, Rust kernel parity & QCEC silent phase-bug catch | `python katas/K3_middleware_qcec_and_dead_sdk.py` |
| **K4** | Quantum Scientists | Zero-Confounding Identical-Recovery `SKQD` (localized vs delocalized control) & Gate G4 MILP vs Rydberg | `python katas/K4_zero_confounding_skqd_and_gate_g4.py` |
| **K5** | Joint Clinical + Quantum | `arXiv:2612.07508` 27-Biotech `Q0/Q1/Q2` taxonomy, anti-hype filtering & monotonic veto-only Jev guardrails | `python katas/K5_biotech_radar_and_optional_jev.py` |
| **K6** | GP Practices, PCNs & Pharmacies | EMIS/SystmOne QML block, Primary Care NCSC PQC pass, live-verified `CYP2C19`/`SLCO1B1` GP SMR SNOMED SQL, GP DCB0129 Pack & Multi-Vendor Public FinOps | `python katas/K6_gp_primary_care_and_pharmacy.py` |
| **K7** | Joint Clinical + Quantum | **FormalGen-CQ** (`arXiv:2611.41809v1`): typed categorical Lean 4 proof reuse (`88.33%` naive-KG search reduction, `15.0×` chain growth across 27 mechanisms), missing `MQT QCEC` / planar `DFS-3` catches & Gate G4 mutation audit | `python katas/K7_formalgen_compositional_design.py` |
| **K8** | Frontier QEC, Diagnostics & QDMI | **IBM VEC** (`2610.12400v2`, `1/F`, `0` extra qubits), **Preskill UQ Single-Shot** (`2612.37575`) & **Zero-Aux BB Dissection** (`2612.37397`), **Fast `S_2` Entanglement Spectroscopy** (`2612.36851`), **MQSC `ibm-qdmi-device`**, **Google Raw NMR `Wire.C`** (`2612.28288`), **NIST/NCSC PQC hygiene** & **Apache-2.0 ↔ AGPL-3.0 FDP interop** | `python katas/K8_vec_single_shot_qldpc_and_qdmi.py` |
| **K9** | Safety-Critical Quantum PL | **Q-Rattle 2.3 (`q-rattlec`)**: compile 6 flagship `.qrattle` kernels to OpenQASM 3, Guppy & Lean 4, catch all 10 compile-fail traps (`SecretPHI` taint `2611.14147`, `MBUndo` `2611.02345`, planar `DFS-3`, `sirius:mock`, Verhoeff SNOMED, mixed batch keys), fold resets (`2605.28439`) & migrate Qiskit code (`2610.12187`) | `python katas/K9_qrattle_v2_verified_compiler.py` |
| **K10** | Multi-Language Compiler Benchmark | **`Q-RattleBench-100` (`QRB-100`) & 13-Language Guppy 1.3 Rosette**: execute 50 valid + 50 adversarial traps across `E001`–`E020`, emit all 13 open-source languages, verify live Guppy 1.3/Selene `SoftRZ` elision, upgrade legacy Guppy v0.x → Guppy 1.3 & export `JSONL` + `SARIF 2.1` | `python katas/K10_qrb100_guppy13_rosette_benchmark.py` |
| **K11** | POPL + Quantum-Journal Proof Triad | **Exact CPTP `MBUndo` Purity (`1.00` vs `0.50`), 80-Run Empirical Audit Receipt, `Selene` Noise Sweep & 82 Lean 4 Theorem Declarations (`0` lemmas, `0 sorry`)**: inspect recorded 80-run cross-compiler receipt (`Q-Rattle` 20/20 vs `Guppy 1.3` 5/20, `Qiskit` 2/20, `PyTKET` 2/20), verify `formal/*.lean` & emit LaTeX tables | `python katas/K11_proof_triad_cptp_lean4_and_live_sdk_audit.py` |
| **K12** | Native Rust `qrattlec` & IDE LSP | **100/100 Internal Python↔Rust Consistency, `19 µs` Compiler, LSP 3.17 & SARIF**: verify 0-crate Rust `qrattlec` vs Python across `QRB-100`, test JSON-RPC 2.0 `qrattle-lsp` quick-fixes, run canonical `fmt` & export SARIF 2.1 lint reports | `python katas/K12_rust_qrattlec_parity_lsp_and_sarif.py` |
| **K13** | Day-1 NHS Sensing, IR, MCP & `.vsix` | **`QRB-125` (`E021`–`E025`), 50/50 Native IR Round-Trip, `77k/s` RLVR, 15-Tool MCP & `.vsix`**: compile Day-1 NHS sensing kernels, inspect `OpenQASM 3.1`/`HUGR 0.18`/`QREF 0.11` round-trips, test `clinical-quantum sde-gate` & package the zero-dep IDE extension | `python katas/K13_nhs_sensing_ir_roundtrip_mcp_rlvr_vsix.py` |
| **K14** | UK QSN / CEN-CENELEC Standards | **UK QSN Roadmap Alignment & Multiscale Gate G4**: audit `OpenMedQ-MW` against UK QSN, CEN-CENELEC JTC 22 & IEEE P7130 milestones and verify Gate G4 classical boundaries | `python katas/K14_uk_qsn_standards_and_multiscale_gate_g4.py` |
| **K15** | Day-1 OPM-MCG / fMCG Biophysics (Simulated) | **Simulated Biot-Savart OPM-MCG / 2-Dipole fMCG Forward Models & Hypothetical NHS Pathway Envelopes**: simulate zero-cryogen magnetic-field separation (`simulation_only=True`, not measured clinical trial performance), verify `QRattleQuantumSensing.lean` (`10` theorems) & DCB0129 packs | `python katas/K15_day1_opm_mcg_fmcg_biophysics_and_nhs_pathways.py` |
| **K16** | L9 Cognition & MedGemma 2 RLVR | **Layer-9 `ClinicalACCORD` / `MonotonicCONCORD` / `ClinicalRADAR` & MedGemma 2 × Q-Rattle RLVR**: run 12-scenario **deterministic 0-LLM policy-rule ablation** (`2/12 → 6/12 → 12/12`, illustrative scripted checks—not empirical LLM evidence), verify `600/600` 5-track `Apache-2.0` dataset & AST `MedCalc` sandbox (note: 5 paid Modal `A100-80GB` runs costing `~$4.42` failed the OOD release gate and were intentionally blocked from promotion) | `python katas/K16_medgemma2_rlvr_and_l9_cognition.py` |
| **K17** | Rung-3 Public De-Identified Biomedical Data | **OpenNeuro `ds005107` OPM-MEG (`64` ch, single subject/run) + `ds009191` TD-fNIRS (`480` subj BIDS metadata) + Official CPIC (`393` rows + `100.0%` `24,663`-diplotype 5-gene official tables across `CYP2C19`/`SLCO1B1`/`DPYD`/`CYP2D6`/`CYP2C9` incl. Warfarin, `Co-codamol`/`Tramacet`, `DPYD` Activity Scores `AS 0.0–2.0`, 4-way dispositions) + PhysioNet `PTB-XL` (`N=40`, strict `<60/>100 bpm` `23/24` rate, `8/8` AFIB) + PhysioNet `LUDB v1.0.1` (`N=200` cardiologist-annotated 500 Hz 12-lead ECGs; strict `dev 1–100` / untouched held-out `test 101–200` AHA `0.05–40 Hz` QRS MAE `5.34 ms`, QT MAE `12.95 ms`; dev-calibrated `H-MEDQ-04` flat-T abstention retains `95/100` with `9.61 ms` QT MAE and flags `#133`/`#124`/`#125`) + Live External `MQT QCEC 3.12` (`12q`/`16q` DD) + `PyZX` (`12 → 4` T-gates) + `MedCalc-Bench-Verified` (`400/400` pure-AST on `20/55` calculators / `400/1,100` rows with pre-extracted entities; NOT comparable to 30-row free-text LLM evaluation)** | `python katas/K17_rung3_real_public_data_opm_cpic_ecg.py` |
| **K18** | Bet 4 → Bet 5 Metalloenzyme NQS Gate | **Primateria `1,240` `CC-BY-4.0` Open-Shell 3d `G0W0` Audit + `SATE` (`arXiv:2611.12002`) / `WavefunctionBench` Gate G4 Spoiler + 5-Target NHS Metalloenzyme Triage (`CYP2C19`, `CYP2C9`, `CISD1 [2Fe-2S] 7P0O`, `NDM-1`, `IDH1`)**: offline recompute of spin contamination (`28.9%` ≥`0.10`, `10.0%` ≥`0.50`, `84` broken-symmetry singlets), `2.60 eV` `PBE0→G0W0` MAE, unseen-metal OOD Ridge (`8.16 kcal/mol` vs `1.0 kcal/mol` bar), and Bet 5 `CPIC`/`SNOMED`/`DCB0129` overlay | `python katas/K18_primateria_bet4_bet5_metalloenzyme_nqs.py` |

---

## Open Agent Skills Pack, Agent Plugin, Fail-Closed Hooks & `SOUL.md`

Built on the open [`agentskills.io`](https://agentskills.io/specification) & [`agent-plugins.org`](https://agent-plugins.org/) standards and compatible with **Google Antigravity**, **OpenClaw** ([docs](https://docs.openclaw.ai/)), **Hermes Agent by Nous Research** ([docs](https://hermes-agent.nousresearch.com/)), **OpenCode** ([docs](https://opencode.ai/docs/)), **Claude Code**, **OpenAI Codex**, and **Grok Build** ([Agents Window & Terminal UI docs](https://docs.grok.com/build), *(formerly Cursor)*):
- **1-Step Agent Plugin (`plugin.json` + `.cursor-plugin/plugin.json`):** Open `agent-plugins.org` v1.1.0 root manifest plus Grok Build plugin bundle (`logo`, `skills/`, `hooks/hooks.json`) — load all 35 skills directly via `grok --plugin-dir .` or Grok Build **Customize**.
- **Fail-Closed Zero-PHI & `$0.00` FinOps Hooks (`.cursor/hooks.json` & `scripts/clinical_quantum_hook.py`):** Zero-dependency Python stdlib hook (`"failClosed": true`) enforced across both Grok Build Agents Window and Terminal UI (`beforeSubmitPrompt` / `preToolUse` + PascalCase TUI events). Deterministically blocks valid 10-digit Mod-11 NHS numbers, UK postcodes, personal emails, explicit PHI fields (`H-MEDQ-05`), and billable QPU/mock shell commands (`sirius:mock` 0.67 cr/s, paid IQM/Quantinuum/IBM/IonQ/Pasqal/Superstaq backends unless `CLINICAL_QUANTUM_ALLOW_PAID_QPU=1` is explicitly set).
- **Root Agent Bootstrap Trio:** [`SOUL.md`](SOUL.md) (clinical-scientist ethics & anti-hype identity — auto-loaded by OpenClaw; `cp SOUL.md ~/.hermes/SOUL.md` for Hermes Agent), [`PERSONA.md`](PERSONA.md) (dual-mode GP/Pharmacy/CCIO Safety Partner ↔ Quantum Systems Architect), and [`AGENTS.md`](AGENTS.md) (workspace engineering & verification rules — auto-loaded by Grok Build Agents Window & Terminal UI, OpenCode, OpenClaw, Hermes, Antigravity, Claude Code & Codex).
- **35 Zero-PII `SKILL.md` Skills (`skills/`):** Flagship `clinical-quantum` umbrella skill, **9 Clinician-Innovator Bio-AI, Translational Genomics & Neural-Physics skills** (`AlphaGenome`, `AlphaFold 3 & AlphaFold DB`, `AlphaFold Kinome`, `CellGemma`, `BioHub ESM3/ESMC/ESM Atlas`, `Arc Institute Evo 2 / Bridge RNA / ScreenPro2`, `Boltz-2 / RDKit / ChEMBL`, `Primateria Bet 4→5 Spin-Adapted NQS & 3d GW`, and `PubMed / ClinicalTrials.gov / openFDA / CPIC / PhysioNet`), plus **25 clean, `$0.00` simulator-first clinical cognition, language, verification, serverless cloud, platform, HPC & sensing adapters** (`MedGemma 2 / Layer-9 ACCORD-CONCORD-RADAR & Gemini 4 in Medicine`, `Modal 1.7.1+ Serverless Compute`, `Q-Rattle 2.3`, `FormalGen-CQ`, `MQT QCEC / PyZX`, `Quantinuum`, `IBM Qiskit`, `IQM`, `IonQ`, `Pasqal`, `Infleqtion`, `QuEra Bloqade`, `Google Quantum`, `Rigetti QCS`, `NVIDIA CUDA-Q`, `AWS Braket / Azure Quantum`, `QuREKA / QubeStack`, `QPerfect MIMIQ / Exaqt`, `Xanadu PennyLane`, `PsiQuantum`, `HQS`, `QuTiP / Dynamiqs`, `Haiqu`, `Jij`, and opt-in monotonic `Jev`). See [skills/README.md](skills/README.md) for install instructions (`~/.agents/skills/` is the single shared path read by both Grok Build surfaces alongside `~/.gemini/config/skills/`, `~/.openclaw/skills/`, `~/.hermes/skills/`, `~/.config/opencode/skills/`, and `~/.grok/skills/`).
- **Cloud-Bot Zero-PHI Notice (`H-MEDQ-05`):** Never connect patient-identifiable data or live NHS EPR exports to cloud-hosted autonomous bot workspaces (including [Grok Bot](https://docs.grok.com/grok-bot/overview) cloud computers, Slack, or Microsoft Teams routines). Restrict all cloud agent channels to public structural biology, literature, governance templates, and synthetic datasets.

---

## Hard Clinical Safety, Verification & Cost-Basis Invariants

1. **`unconditional_bqp_advantage = False` (No Quantum Advantage Demonstrated)** — Every algorithm is benchmarked against strong classical baselines (**Gate G4**: `SciPy HiGHS MILP`, `1D MPS/DMRG`, `SHCI`, `non-Markovian TWA`, exact `ED`).
2. **`simulation_only = True` (Not a Medical Device)** — Not a certified UKCA/CE/FDA medical device or SaMD; no NHS endorsement or clinical validation is implied. Simulated biophysical models (`sensing-lab`) are synthetic forward models, not measured clinical trial performance.
3. **`phi_present = False` (Zero Identifiable Patient Data / Zero Live NHS Systems)** — No identifiable patient records or live NHS patient systems are accessed. Track 3 / Rung-3 verification uses **public de-identified research datasets** (`OpenNeuro ds005107/ds009191`, `PhysioNet PTB-XL v1.0.3` & `LUDB v1.0.1`, `CPIC API v1` `24,663` diplotypes across 5 NHS genes, `MedCalc-Bench-Verified`).
4. **All `6/6` NHS DCB0129 Hazards (`H-MEDQ-01`..`H-MEDQ-06`) Remain Strictly `OPEN`** under local GMC/GPhC clinician and NHS Trust Clinical Safety Officer (CSO) sign-off authority.
5. **Explicit Cost Basis (`$0.00` Local Checks vs. `~$4.42` Separate Paid Cloud GPU Training)** — All local CLI checks, `pytest`, Rust builds, Lean 4 proofs, and browser tools run offline at `$0.00` (blocking paid QPUs and `sirius:mock` by default). Separately, **5 Stage 2 `MedGemma-2-E4B` LoRA/GRPO experiments on Modal `A100-80GB`** consumed **`~$4.42` USD**; **`0/5` passed** the external `MedCalc-Bench-Verified` anti-regression release gate (`23.3%` base → `13.3–16.7%` always-on LoRA), so public weight promotion was intentionally blocked (see `src/clinical_quantum/data/v132_medgemma2_stage2_antiregression_receipt.json`).
6. **Explicit Provenance & Verification Boundaries** — Commands distinguish `LIVE_EXECUTED`, `DETERMINISTIC_EXCERPT_RECHECK`, and `REPLAYED_SEALED_RECEIPT` outputs, expose actual execution paths (`rust_native_cli_with_python_parity` vs `pure_python_fallback`; `mqt.qcec` `>8q` decision diagrams + `pyzx` vs `exact_unitary_matrix_fallback`), and run a dedicated GitHub Actions **External Verification + Lean 4 CI Job** executing live `mqt.qcec`, `pyzx`, `guppylang`/`hugr`/`selene-sim`/`qiskit`/`pytket`, and compiling all 6 `formal/*.lean` files (`82` theorem declarations, `0` lemmas, `0 sorry`) on every push.

---

## Acknowledgements

- **Google Antigravity & Gemini 4 Neon (6-Month Scientist Access):** Grateful acknowledgement to **Google Antigravity** and **Gemini 4 Neon** for the 6-month Scientist Access grant that supported the engineering, multi-language formal verification (`Python`, `Rust`, `Lean 4`), mobile-first documentation portal, and open-source release of **Clinical Quantum®** for clinicians and quantum scientists.
- **Curistica — Clinical Safety Case Quality Tool (CSC-QT):** Grateful acknowledgement to **Curistica** for the free, peer-reviewed **Clinical Safety Case Quality Tool ([CSC-QT](https://csc-qt.curistica.com/))**, whose 5-domain / 36-indicator NHS DCB0129 & DCB0160 evaluation framework inspired our clinical safety case structure and self-assessment bridge. *(Clinical Quantum® is an independent open-source project and is not affiliated with or endorsed by Curistica.)*

---

## Author, Licence & Trademark

- **Author:** **Arun Nadarasa** — Innovation Fellow (Cohort 5), Mid and South Essex NHS Foundation Trust · NHS Clinical Entrepreneur (Cohort 8) · QuESP (Quantum Entrepreneurial Skills Programme) Cohort 1 · International Social Prescribing Pharmacy Association (ISPPA), London, UK.
- **Code Licence:** [Apache License 2.0](LICENSE) — freely fork, modify, and redistribute the code.
- **Trademark:** **Clinical Quantum®** is a registered UK trademark (**UK IPO `UK00004139363`**, Class 41 — Education, Health & Medical Training, Academy; registered 21 Mar 2025 – 19 Dec 2034, owner: Arunpirasath Nadarasa). See [TRADEMARK.md](TRADEMARK.md) for clean fork naming guidelines.
