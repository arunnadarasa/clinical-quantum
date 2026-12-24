# AGENTS.md — Clinical Quantum® Repository Operating Rules

*Auto-loaded workspace instructions for coding agents (**Google Antigravity**, **OpenClaw**, **Hermes Agent**, **OpenCode**, **Claude Code**, **OpenAI Codex**, and **Grok Build**). Read alongside [`SOUL.md`](SOUL.md) and [`PERSONA.md`](PERSONA.md).*

---

## 1. Repository Architecture (4-Language Zero-Dependency Stack)

| Layer | Path | Purpose |
| :--- | :--- | :--- |
| **Python SDK & CLI** | `src/clinical_quantum/` | Public API, CLI (`clinical-quantum`), 8-Stage Lifecycle tools, SNOMED CT Verhoeff, DCB0129 + CSC-QT, Multi-Vendor FinOps, QCEC, SKQD, 10 Recipes, opt-in monotonic Jev |
| **Rust Safety & `qrattlec` Core** | `rust/clinical-quantum-core/` | Zero-dep `std`-only Zero-PHI Mod-11 scanner, FinOps lock, topology guard, `HAZ-IQM-BATCH-001` splitter, `extern "C"` QDMI gate, AND full 25-class (`E001`–`E025`) native `qrattlec v0.3.0` (`125/125` parity vs Python, `77,739` RLVR rollouts/sec) |
| **Q-Rattle 2.3, `QRB-125`, IR-50, Harness, KG, MCP, SDE Gate & `.vsix`** | `src/clinical_quantum/qrattle/` + `harness.py` + `knowledge_graph.py` + `mcp_server.py` + `sde_gate.py` + `action.yml` + `editors/vscode-qrattle/` | 25-class (`E001`–`E025`) compiler incl. Day-1 NHS Sensing, 50/50 live `OpenQASM 3.1`/`HUGR 0.18`/`QREF 0.11` round-trip, 8-gate safety harness (`G1`–`G8`), zero-dep typed Knowledge Graph (`BLOCKED_ANTI_PATTERN` vetoes), 14-tool stdio MCP (`.mcp.json`), zero-dep LSP 3.17 + `.vsix` extension (`0` `node_modules`), NHS SDE SARIF gate & `QRB-125` |
| **Lean 4 Proofs** | `formal/{ClinicalQuantumMiddleware,FormalGenCQ,QRattleV2,QRattleOperationalSemantics,QRattleQuantumSensing,ClinicalCognitionL9}.lean` | 82 machine-checked `theorem` declarations across 6 files (13+15+22+16+10+6; 0 `lemma`, 0 `sorry`, 0 custom axioms — abstract formal models only; not clinical safety or verified Python/Rust extraction) |
| **Class-41 Katas** | `katas/K1..K17_*.py` | 17 runnable `$0.00` local educational katas across GP, pharmacy, hospital, FormalGen-CQ, VEC/qLDPC, `QRB-100`, Proof Triad, Rust `qrattlec`/LSP, NHS Sensing/IR/RLVR/MCP/`.vsix`, UK QSN Standards, Simulated OPM-MCG/fMCG Biophysics, L9 Cognition/MedGemma 2 RLVR & Rung-3 Public De-Identified Data |
| **Agent Skills Pack** | `skills/*/SKILL.md` | 32 `agentskills.io`-compliant zero-PII skills (8 bio-AI & translational genomics · 7 governance/language/verification · 12 QPU/HPC/cloud · 5 chemistry/sensing/QUBO) |
| **Agent Plugin & Fail-Closed Hooks** | `plugin.json`, `.cursor-plugin/plugin.json`, `.cursor/hooks.json`, `hooks/hooks.json`, `scripts/clinical_quantum_hook.py` | Open `agent-plugins.org` v1.1.0 + Grok Build plugin manifests and zero-dependency stdlib fail-closed Zero-PHI (`H-MEDQ-05`) & `$0.00` FinOps hooks |
| **GitHub Pages Portal & Workbench** | `docs/` | Zero-dependency vanilla HTML/CSS/JS Docs Portal (`docs/index.html`) + Client-Side Workbench (`docs/workbench/`, deterministic `app_data.js` built by `scripts/build_docs_data.py`) |

---

## 2. Mandatory Verification Commands Before Any Commit or PR

```bash
# 1. Regenerate deterministic Workbench data snapshot whenever SDK data changes
python3 scripts/build_docs_data.py

# 2. Verify Python 3.11+ compatibility (avoid backslashes inside f-string expressions)
python3 -m py_compile src/clinical_quantum/*.py katas/K*.py scripts/build_docs_data.py tests/test_clinical_quantum_core.py

# 3. Verify Rust core & qrattlec (15/15 tests + 125/125 internal parity + RLVR) & Lean 4 formal proofs (82 theorem declarations across 6 files, 0 sorry)
(cd rust/clinical-quantum-core && cargo test && cargo build --release --bin qrattlec)
clinical-quantum qrb125 --live-rust
clinical-quantum proofs
lean formal/ClinicalQuantumMiddleware.lean && lean formal/FormalGenCQ.lean && lean formal/QRattleV2.lean && lean formal/QRattleOperationalSemantics.lean && lean formal/QRattleQuantumSensing.lean && lean formal/ClinicalCognitionL9.lean

# 4. Run full dual-seed deterministic pytest suite + Zero-Leak Privacy Firewall
PYTHONHASHSEED=1 python3 -m pytest -q
PYTHONHASHSEED=42 python3 -m pytest -q
```

---

## 3. Hard Guardrails for Agents Editing This Repository

1. **Zero-Leak Public Privacy Firewall:** Never commit PHI, API keys, `.env` files, personal machine paths, private partner correspondence, or build artifacts (`rust/.../target/`, `__pycache__/`). `test_zero_leak_privacy_firewall_across_entire_public_repo` must always pass.
2. **Zero Node / Zero `node_modules`:** Keep `docs/` and `docs/workbench/` 100% zero-dependency vanilla HTML/CSS/JS so GP practices, pharmacies, and NHS Trusts can host them offline behind air-gapped firewalls.
3. **Mobile-First UX (`390×844` & `1280×850`):** Maintain `0 px` horizontal overflow (`minmax(0, 1fr)` grids + `.table-wrap`), single-row sticky headers (`<= 60 px`), `>= 44×44 px` tap targets, and `>= 16 px` mobile input font sizes.
4. **Epistemic & Clinical Safety Invariants:** Never flip `unconditional_bqp_advantage = False`, `simulation_only = True`, `phi_present = False`, or close any of the `6/6` `OPEN` NHS DCB0129 hazards in automated code.
5. **Trademark & Attribution Hygiene:** Respect `TRADEMARK.md` (**Clinical Quantum®**, UK IPO `UK00004139363`, Class 41), attribute public vendor docs explicitly, and preserve the independence disclaimer when referencing **Curistica CSC-QT** (`https://csc-qt.curistica.com/`).
6. **SNOMED CT Verification Rule:** Never invent or guess a SNOMED CT SCTID; every added code must pass `validate_sctid(...)` (Verhoeff checksum) and live FHIR R4 `$lookup` verification against `tx.fhir.org/r4` or `ontology.nhs.uk`.
