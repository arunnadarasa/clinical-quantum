# AGENTS.md — Clinical Quantum® Repository Operating Rules

*Auto-loaded workspace instructions for coding agents (**Google Antigravity**, **OpenClaw**, **Hermes Agent**, **OpenCode**, **Claude Code**, **OpenAI Codex**, and **Grok Build**). Read alongside [`SOUL.md`](SOUL.md) and [`PERSONA.md`](PERSONA.md).*

---

## 1. Repository Architecture (4-Language Zero-Dependency Stack)

| Layer | Path | Purpose |
| :--- | :--- | :--- |
| **Python SDK & CLI** | `src/clinical_quantum/` | Public API, CLI (`clinical-quantum`), 8-Stage Lifecycle tools, SNOMED CT Verhoeff, DCB0129 + CSC-QT, Multi-Vendor FinOps, QCEC, SKQD, 10 Recipes, opt-in monotonic Jev |
| **Rust Safety & `qrattlec` Core** | `rust/clinical-quantum-core/` | Zero-dep `std`-only Zero-PHI Mod-11 scanner, FinOps lock, topology guard, `HAZ-IQM-BATCH-001` splitter, `extern "C"` QDMI gate, AND full 20-class (`E001`–`E020`) native `qrattlec` binary (`19 µs/kernel`, `100/100` parity vs Python) |
| **Q-Rattle 2.2, `QRB-100`, LSP & Proof Triad** | `src/clinical_quantum/qrattle/` + `qrattle_kernels/` | 20-class (`E001`–`E020`) compiler (`q-rattlec`), 13 gate-faithful emitters, exact CPTP `MBUndo` verifier (`semantics.py`), 80-run empirical audit, zero-dep LSP 3.17 (`lsp.py`), `fmt`/`lint`, `QRB-100` `JSONL`/`SARIF 2.1` & LaTeX tables |
| **Lean 4 Proofs** | `formal/{ClinicalQuantumMiddleware,FormalGenCQ,QRattleV2,QRattleOperationalSemantics}.lean` | 56 machine-checked core theorems including AST-level operational semantics & trace `SecretPHI` noninterference (`0 sorry`, zero custom axioms) |
| **Class-41 Katas** | `katas/K1..K12_*.py` | 12 runnable `$0.00` educational katas across GP, pharmacy, hospital, FormalGen-CQ, VEC/qLDPC, `QRB-100`, Proof Triad & Rust `qrattlec`/LSP tracks |
| **Agent Skills Pack** | `skills/*/SKILL.md` | 22 `agentskills.io`-compliant zero-PII skills (6 governance/language/verification · 11 QPU/HPC/cloud · 5 chemistry/sensing/QUBO) |
| **Agent Plugin & Fail-Closed Hooks** | `plugin.json`, `.cursor-plugin/plugin.json`, `.cursor/hooks.json`, `hooks/hooks.json`, `scripts/clinical_quantum_hook.py` | Open `agent-plugins.org` v1.1.0 + Grok Build plugin manifests and zero-dependency stdlib fail-closed Zero-PHI (`H-MEDQ-05`) & `$0.00` FinOps hooks |
| **GitHub Pages Portal & Workbench** | `docs/` | Zero-dependency vanilla HTML/CSS/JS Docs Portal (`docs/index.html`) + Client-Side Workbench (`docs/workbench/`, deterministic `app_data.js` built by `scripts/build_docs_data.py`) |

---

## 2. Mandatory Verification Commands Before Any Commit or PR

```bash
# 1. Regenerate deterministic Workbench data snapshot whenever SDK data changes
python3 scripts/build_docs_data.py

# 2. Verify Python 3.11+ compatibility (avoid backslashes inside f-string expressions)
python3 -m py_compile src/clinical_quantum/*.py katas/K*.py scripts/build_docs_data.py tests/test_clinical_quantum_core.py

# 3. Verify Rust core & qrattlec (14/14 tests + 100/100 parity) & Lean 4 formal proofs (56/56 core theorems, 0 sorry)
(cd rust/clinical-quantum-core && cargo test && cargo build --release --bin qrattlec)
clinical-quantum rust-parity --live
lean formal/ClinicalQuantumMiddleware.lean && lean formal/FormalGenCQ.lean && lean formal/QRattleV2.lean && lean formal/QRattleOperationalSemantics.lean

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
