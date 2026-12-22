# Contributing to Clinical Quantum (`arunnadarasa/clinical-quantum`)

Welcome, **clinicians, NHS CCIOs, Clinical Safety Officers, and quantum scientists**! We love high-rigor, zero-hype contributions that raise both scientific honesty and clinical safety.

## Five Golden Contribution Rules
1. **Zero-PHI Always:** Never commit real patient data, private Trust documents, or API keys. Use only synthetic zero-PHI scenarios or public structural/literature identifiers (e.g., RCSB PDB IDs, SNOMED CT concepts, arXiv/PubMed IDs).
2. **Gate G4 Classical Baselines First:** Every new quantum recipe or algorithm PR must include an honest classical baseline (`HiGHS MILP`, exact diagonalization, `DMRG`/`MPS`, `SHCI`, `Cluster-BP`, or `non-Markovian TWA`) on the identical problem instance.
3. **Zero-Confounding Identical Recovery:** If a quantum method uses classical configuration recovery or local repair, pass both the quantum samples and classical controls (Uniform / Boltzmann) through the **exact same** zero-oracle recovery function.
4. **Dual-Seed Determinism:** Every PR must pass `pytest` under both `PYTHONHASHSEED=1` and `PYTHONHASHSEED=42` (`0` flaky tests, deterministic sorted graph/circuit indexing).
5. **Respect `TRADEMARK.md` & `Apache-2.0`:** All code contributions are licensed under Apache-2.0.

## Local Quickstart (`$0.00`)
```bash
git clone https://github.com/arunnadarasa/clinical-quantum.git
cd clinical-quantum
pip install -e ".[dev]"
PYTHONHASHSEED=1 pytest -q
PYTHONHASHSEED=42 pytest -q

# Optional: verify compiled Rust kernel & Lean 4 theorems
(cd rust/clinical-quantum-core && cargo test)
lean formal/ClinicalQuantumMiddleware.lean
```
