# Changelog

All notable changes to **Clinical Quantum®** (`clinical-quantum`) are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

> **Permanent Invariants Across Every Release:** `unconditional_bqp_advantage = False` · `simulation_only = True` · `phi_present = False` (zero identifiable patient data or live NHS systems accessed) · all `6/6` NHS DCB0129 hazards strictly `OPEN`.

---

## [1.9.0] — 2026-12-24 (Unified Triad: Typed Knowledge Graph, 8-Gate Safety Harness & 14-Tool MCP Server)

### Added
- **Zero-Dependency Typed Clinical Quantum Knowledge Graph (`src/clinical_quantum/knowledge_graph.py`, `clinical-quantum kg`):** Derived live from all 7 SDK domain modules (`CareSetting`, `SNOMEDPreset`, `CPICGuideline`, `BioAISkill`, `QuantumSkill`, `ClinicalRecipe`, `BiotechModality`, `Mechanism`, `ClassicalSpoiler`, `Lean4ProofModule`, `DCB0129Hazard`, and `BlockedAntiPattern`) — zero external graph database required. Explicitly models formal **`BLOCKED_ANTI_PATTERN`** veto edges (e.g., `GP EMIS Tabular EHR -> QML/QRAM`, `Planar Heavy-Hex/Square-Grid -> DFS-3`, `sirius:mock 0.67 cr/s`, `Archived SDKs`, `Unverified Circuits`, `PHI Egress`, `Unsupervised LLM Dosing`, `AGPL In-Process Linkage`) linked directly to Lean 4 theorems and `H-MEDQ-01..06`. Supports Zero-PHI search, `shortest_safe_path()` strictly refusing blocked edges, `audit_clinical_pathway()`, and deterministic **JSON-LD**, **Mermaid**, and **GraphML** exports.
- **Unified 8-Gate Clinical Safety & Verification Attestation Harness (`src/clinical_quantum/harness.py`, `clinical-quantum harness`):** Single deterministic command executing `G1` (Zero-PHI + Middleware + FinOps) through `G8` (Anti-Drift + Internal Links + Privacy Firewall) into a signed SHA-256 JSON, Markdown, or SARIF 2.1.0 attestation scorecard with honest `LIVE_EXECUTED` vs `DETERMINISTIC_EXCERPT_RECHECK` vs `OPTIONAL_NOT_INSTALLED` provenance tags. Wired into GitHub Actions CI (`--require-external --with-lean` in full external verification).
- **Interactive Workbench Tab 13 & HF Space Sync:** Added a mobile-first (`390px`, `0px` overflow) **Knowledge Graph, 8-Gate Harness & 14-Tool MCP Explorer** tab in `docs/workbench/` (with safe-vs-blocked SVG pathway spine, client-side Zero-PHI search guard, JSON-LD download, and Mermaid copy) and synchronized the Hugging Face Space (`socialprescribing/clinical-quantum`).
- **Plug-and-Play Root `.mcp.json` & MCP Resources/Prompts:** Added `.mcp.json` for Google Antigravity, Claude Code, Grok Build, OpenCode, OpenClaw, and Hermes Agent, plus MCP `resources/list`, `resources/read` (4 resources), `prompts/list`, and `prompts/get` (2 clinician/engineer prompts).

### Fixed & Upgraded
- **Fixed Live MCP Serialization Bug (`src/clinical_quantum/mcp_server.py`):** Fixed `generate_dcb0129_pack` returning a raw `DCB0129SafetyPack` dataclass instead of `.to_dict()`, which previously raised `TypeError` during JSON serialization; upgraded MCP from 9 to **14 tools** adding `verify_circuit_qcec_pyzx`, `measure_ecg_waveform_ruler`, `estimate_multivendor_finops`, `run_clinical_harness`, and `query_knowledge_graph`.
- **Anti-Drift Cleanup:** Eliminated remaining stale `21,813` CPIC count, `9-tool MCP`, and `13 Lean 4 theorems` references across `rung3_real_data.py`, `dcb0129.py`, `docs/index.html`, `skills/README.md`, `skills/cq-clinical-evidence-trials/SKILL.md`, `skills/cq-qrattle-lang/SKILL.md`, `AGENTS.md`, and `katas/K17`.

---

## [1.8.0] — 2026-12-24 (Security Hardening, 5-Gene CPIC, ECG Flat-T Abstention & Repo Hygiene)

### Security
- **Zero-PHI Firewall Parity (`H-MEDQ-05`):** Closed 5 obfuscation/drift gaps consistently across Python (`ClinicianFirewall`), Rust (`clinical-quantum-core`), the fail-closed shell hook (`scripts/clinical_quantum_hook.py`), and browser JS (`docs/workbench/app.js`):
  - Strips zero-width/invisible Unicode characters (`U+200B`, `U+200C`, `U+200D`, `U+2060`, `U+FEFF`, `U+00AD`) before scanning.
  - Detects dot-separated and Unicode-separated 10-digit Mod-11 NHS numbers (`943.476.5919`, `943\u200b476\u200b5919`).
  - Detects both spaced (`SW1A 2AA`) and spaceless (`EC1A1BB`) UK residential postcodes with zero false positives on PDB IDs, gene symbols, or error codes.
  - Unifies labeled `DOB:`, `MRN:`, `Hospital No:`, and `CHI:` detection across all 4 surfaces.
- **Pure-AST Bounded `MedCalc` Sandbox (Zero `exec()`):** Replaced `exec()` in `execute_ast_medcalc_sandbox()` with a bounded pure-AST expression evaluator blocking string-multiplication memory bombs (`'A' * 100000000`), huge exponentiation (`10 ** 1000000`), `math.exp` overflow, and oversized AST trees (`> 500` nodes).

### Clinical Safety & Biomedical Verification
- **5-Gene Official CC0 CPIC Table (`24,663` Official Diplotypes):** Added `2,850` official `CYP2C9` diplotypes live from `api.cpicpgx.org` (`CYP2C19`: `666`, `SLCO1B1`: `741`, `DPYD`: `3,570`, `CYP2D6`: `16,836`, `CYP2C9`: `2,850`), wired CPIC Guideline `100425` (`CYP2C9`/`VKORC1` + Warfarin, SNOMED `372756006`), added UK NHS combination-medicine aliases (`Co-codamol`, `Solpadol`, `Zapain`, `Kapake` → codeine; `Tramacet` → tramadol) with explicit combination disclosures, and added official `DPYD`/`CYP2C9` Activity Score resolution (`AS 0.0`–`2.0`).
- **Dev-Calibrated ECG Flat-T-Wave Clinical Abstention (`H-MEDQ-04`):** Locked a 4-condition T-wave quality gate strictly on `LUDB dev (1–100)` (`t_peak_to_qrs_ratio < 0.12`, `t_end_floor_ratio > 0.50`, window-edge T-peak, or `qt_ms >= 560.0 ms`). On untouched held-out `LUDB 101–200`, it retained `95/100` (`95.0%`) of ECGs, reduced retained QT MAE from `12.58 ms` to `9.61 ms` (max retained error `199.5 ms → 42.7 ms`), and enriched high-error outliers (`#133`, `#124`, `#125`; `69.14 ms` mean error) cleanly into the `5`-ECG abstention queue without altering un-abstained `100%` coverage metrics.

### Clinician-Innovator Skills, Typing & Open-Source Adoption
- **32 Zero-PII Agent Skills (`24 → 32`):** Added 8 Apache-2.0 `agentskills.io` Bio-AI skills (`cq-alphagenome`, `cq-alphafold`, `cq-alphafold-kinome`, `cq-cellgemma`, `cq-biohub-esm`, `cq-arc-evo2-bridge`, `cq-cheminformatics-boltz`, `cq-clinical-evidence-trials`) with a dedicated **Bio-AI & Genomics (8)** portal filter.
- **Anti-Drift Cleanup & CI Lint:** Eliminated 18 stale version/count references across `README.md`, `AGENTS.md`, `cli.py`, `paper_tables.py`, `docs/index.html`, and `docs/workbench/`, added automated anti-drift regression tests and `ruff` CI checks, shipped PEP 561 `py.typed`, `docs/CLINICIAN_QUICKSTART.md`, and GitHub Issue/PR templates.

---

## [1.7.0] — 2026-12-24 (Scientific Closure Bundle)
- **PhysioNet LUDB v1.0.1 (`N=200` ms ECG Fiducials):** Evaluated raw `v1.6.0` bias openly, added AHA/ACC/HRS 2007 `0.05–40 Hz` 12-lead spatial-velocity + zero-baseline tangent path strictly on `dev (1–100)`, and verified untouched held-out `101–200` (`500 Hz` vs 12-lead median: QRS MAE `5.34 ms`, QT MAE `12.95 ms`).
- **Official CPIC Full Diplotypes (`21,813` Entries):** Packaged 100% of `CYP2C19`/`SLCO1B1`/`DPYD`/`CYP2D6` official CC0 diplotypes in `data/cpic_diplotypes_v1.json.gz`.
- **Live External `MQT QCEC` (`>8q` DD) + `PyZX` + Lean 4 CI:** Verified `12q` CYP450 & `16q` IDH1 decision-diagram equivalence/bug catches and `PyZX` `12 → 4` T-reduction live, plus dedicated GitHub Actions CI running live `mqt.qcec`, `pyzx`, `guppylang`/`hugr`/`selene-sim`/`qiskit`/`pytket`, and compiling all 6 `formal/*.lean` files on every push.

---

## [1.6.0] — 2026-12-24 (Verification Audit Reconciliation)
- Reconciled all 9 findings from the `v1.5.0` verification review: exact Lean 4 source recount (`82` theorems, `0` lemmas, `0 sorry` across 6 abstract models), strict AHA/ESC `<60/>100 bpm` PTB-XL rate concordance (`23/24`), explicit 4-way CPIC dispositions, transparent `0`-LLM policy-rule ablation labeling for Layer-9, explicit `LIVE_EXECUTED` vs `REPLAYED_SEALED_RECEIPT` provenance tagging, explicit `$0.00` local vs `~$4.42` paid Modal GPU cost split (keeping `0/5` failed promotion prominent), and independent external reference tests.

---

## [1.5.0] — 2026-12-24 (PyPI OIDC, HF Space & Rung-3 Public Datasets)
- Added Rung-3 public de-identified dataset verification (`OpenNeuro ds005107`/`ds009191`, `CPIC API v1`, `PhysioNet PTB-XL`, `MedCalc-Bench-Verified` AST), PyPI OIDC Trusted Publisher workflow, and live Hugging Face Space (`socialprescribing/clinical-quantum`).

---

## [0.1.0 – 1.3.0] — 2026-12-22 – 2026-12-23
- Initial open-source release of **OpenMedQ-MW** (`Python` + zero-dep `Rust` + `Q-Rattle 2.3` + `Lean 4`), 8-stage Primary-to-Tertiary NHS lifecycle, SNOMED CT Verhoeff & Five-Safes SDE SQL, NHS DCB0129 / Curistica CSC-QT safety packs, `QRB-125`, `FormalGen-CQ`, Day-1 OPM-MCG/fMCG biophysical simulation lab, Layer-9 `ACCORD`/`Monotonic CONCORD`/`RADAR`, and the `600`-row Apache-2.0 MedGemma 2 × Q-Rattle RLVR dataset.
