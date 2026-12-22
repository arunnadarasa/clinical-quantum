---
name: cq-haiqu
description: >-
  Clinical Quantum adapter skill for optional third-party Haiqu circuit compression and Operator
  Backpropagation (OBP) passes strictly gated BEHIND OpenMedQ-MW's local Zero-PHI firewall,
  MQT QCEC unitary equivalence check, and $0.00 FinOps lock.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "middleware-plugin"
  hermes:
    tags: [quantum, haiqu, qcec, openmedq-mw, clinical-quantum]
  openclaw:
    category: "middleware-plugin"
---

# Clinical Quantum Adapter: Optional Haiqu Pass Behind OpenMedQ-MW (`cq-haiqu`)

## Public Reference
- Official documentation: `https://docs.haiqu.ai/`

## Clinical Quantum® Guardrails
1. **Strictly Opt-In Behind `OpenMedQ-MW`:** Keep `optional_compression_plugin_enabled = False` by default so GP practices, pharmacies, and NHS Trusts never depend on closed-source third-party clouds.
2. **Zero-PHI Before Any External Pass:** Run local `ClinicianFirewall.assert_zero_pii(...)` and Rust/Python `OpenMedQ-MW` pre-flight BEFORE invoking any remote compression/OBP pass.
3. **Mandatory Post-Compression `MQT QCEC` Check:** Never trust compressed or re-synthesized circuits blindly — verify formal unitary equivalence (`verify_clinical_circuit_equivalence`) so silent phase/sign bugs are caught before execution (Kata `K3`).
4. **Gate G4 & Clinical Safety Locks:** Enforce identical-recovery controls, `unconditional_bqp_advantage = False`, `simulation_only = True`, and all `6/6` NHS DCB0129 hazards OPEN.
