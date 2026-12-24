## Summary
Briefly describe what this PR changes and which clinical, safety, or verification requirement it addresses.

## Mandatory Pre-Merge Safety & Verification Checklist
- [ ] **Zero-PHI Firewall (`H-MEDQ-05`):** Zero patient-identifiable data, NHS numbers, postcodes, emails, private Trust identifiers, or API keys anywhere in this diff.
- [ ] **Epistemic & Clinical Safety Locks Preserved:** `unconditional_bqp_advantage = False`, `simulation_only = True`, `phi_present = False`, and all `6/6` NHS DCB0129 hazards remain strictly `OPEN`.
- [ ] **Dual-Seed Tests & Lint Pass:** Ran `PYTHONHASHSEED=1 pytest -q`, `PYTHONHASHSEED=42 pytest -q`, `python3 scripts/check_internal_links.py`, and `ruff check --select E9,F63,F7,F82,F401 src/ tests/ katas/ scripts/clinical_quantum_hook.py`.
- [ ] **Rust & Lean 4 Integrity (if touched):** Ran `cargo test` in `rust/clinical-quantum-core/` and verified `clinical-quantum proofs` (`0 sorry`, `0` custom axioms).
- [ ] **Workbench Sync (if SDK data changed):** Rebuilt `docs/workbench/app_data.js` via `python3 scripts/build_docs_data.py` with zero `node_modules`.
