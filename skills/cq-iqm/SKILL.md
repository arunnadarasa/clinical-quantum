---
name: cq-iqm
description: >-
  Clinical Quantum adapter skill for IQM Resonance superconducting square-grid (Emerald/Garnet)
  and star-resonator (Sirius) workflows enforcing 0.00 cr default locks (free emerald:mock / garnet:mock;
  hard block on billable 0.67 cr/s sirius:mock), HAZ-IQM-BATCH-001 homogeneous splitting, and non-physical :mock guards.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "qpu-adapter"
  hermes:
    tags: [quantum, iqm, emerald, finops, clinical-quantum]
  openclaw:
    category: "qpu-adapter"
---

# Clinical Quantum Adapter: IQM Resonance (`cq-iqm`)

## Public Reference
- Official documentation: `https://docs.iqm.tech/`
- Billing metric: Pay-As-You-Go `Credits = payg_rate_cr_per_s * runtime_s`.

## Clinical Quantum® Guardrails
1. **0.00-Credit FinOps Lock (`sirius:mock` Trap):** Allow free `emerald:mock` and `garnet:mock` (`0.00 cr/s`) for dry-run API testing; **hard-block `sirius:mock` (`0.67 cr/s`)** and paid QPUs unless explicitly authorized (`MultiVendorFinOpsEstimator`).
2. **Non-Physical `:mock` Bitstring Guard:** Never interpret `:mock` bitstrings as physical physics or QEC performance; use `:mock` strictly for API/schema validation.
3. **HAZ-IQM-BATCH-001 Homogeneous Batch Splitting:** Always partition heterogeneous measurement-key circuits into homogeneous batches via `split_homogeneous_batches(...)` in `OpenMedQ-MW`.
4. **Reset-Free Pauli-Frame & Topology Fit:** Match native 2D square grids to planar 2D spin models (`0 SWAPs`) and `DFS-2` (`2x3`), while blocking `DFS-3` on planar grids.
