---
name: cq-qperfect-mimiq
description: >-
  Clinical Quantum® adapter skill for QPerfect MIMIQ (mimiqcircuits Apache-2.0, free local
  Rust SIMD statevector mimiq-exaqt ExaqtQCS, mimiq-qiskit Apache-2.0, MIMIQ Cloud V2
  QPERFECT_CLOUD_V2, and QuREKA sdt.qubesim-mimiq 100q MPS). Enforces $0.00 local Exaqt-first
  FinOps locks, warns against unlicensed PyPI mock packages (mimiq-tensorweaver and
  mimiq-tensorkeeper), enforces Apache-2.0 vs AGPL-3.0 boundaries (MimiqArtifacts), guards
  BitString.to01() / register overwrites / qubit loss resolution / Choi equivalence, Zero-PHI
  (H-MEDQ-05), Gate G4 classical spoilers, and NHS DCB0129 safety invariants.
license: Apache-2.0
compatibility: "Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, OpenAI Codex, Grok Build (agentskills.io)"
metadata:
  clinical_quantum:
    category: qpu-cloud-adapter
    default_cost_usd: "0.00"
    zero_phi: "true"
---

# QPerfect MIMIQ Clinical Quantum Adapter (`cq-qperfect-mimiq`)

Clean, zero-PII, Apache-2.0 adapter skill for **QPerfect MIMIQ** grounded in `https://docs.qperfect.io/mimiqcircuits-python/` and verified locally at `$0.00` on **`mimiqcircuits` + `mimiq-exaqt` (Rust SIMD statevector)**.

## Non-Negotiable Safety, FinOps & Licensing Guardrails

1. **Strict `$0.00` Local `ExaqtQCS` First (Block Paid Cloud V2 by Default):**
   - Develop and test locally at **`$0.00`** with `ExaqtQCS(seed=42)` (`mimiq-exaqt==0.6.0` ships free prebuilt Rust SIMD wheels for macOS `arm64`, Linux `x86_64`, and Windows `x86_64`, currently pinning `mimiqcircuits==0.32.0`).
   - Block paid remote submission (`MimiqConnection(QPERFECT_CLOUD_V2).submit(...)`, `mimiq.qperfect.io`) and billable QuREKA MPS (`sdt.qubesim-mimiq`, `20.63 Credits/min`) unless explicitly authorized (`CLINICAL_QUANTUM_ALLOW_PAID_QPU=1`).
   - Never hardcode plaintext MIMIQ Cloud credentials in source files; refresh tokens expire after **1 day**.
2. **Critical PyPI Mock & Licence Traps:**
   - **Unlicensed PyPI Mock Packages:** `mimiq-tensorweaver` (`0.24.0`) and `mimiq-tensorkeeper` (`0.2.0`) on PyPI are **unlicensed stubs with NO local MPS/CAMPS simulator**. Do NOT install them expecting local execution; real `100q+` MPS/CAMPS runs on MIMIQ Cloud V2 or QuREKA `sdt.qubesim-mimiq`.
   - **`AGPL-3.0` Boundary (`FormalGenCQ.agpl_copyleft_blocked_from_apache_inprocess`):** Python `mimiqcircuits`, `mimiq-qiskit`, `mimiqlink`, and `ProtoBufSchemas` are **`Apache-2.0`**, whereas Julia `MimiqArtifacts` is **`AGPL-3.0`** — keep Julia `MimiqArtifacts` strictly out-of-process from Apache-2.0 NHS middleware.
3. **Verified API & Cloud V2 Gotchas:**
   - **Never call `str(bs)` on `BitString`** (returns a multi-line human summary) — always use **`bs.to01()`** or `bs[i]`.
   - **Silent `c`/`z` Register Overwrites:** Classical (`c`) and statistical (`z`) register indices silently overwrite when reused; track target indices monotonically (`push(op, q_targets..., c_targets..., z_targets...)`).
   - **Quantum Trajectories & In-Place Noise:** `circuit.add_noise(...)` mutates `circuit` in-place; Kraus noise uses Monte Carlo quantum trajectories (budget adequate `nsamples` for error bars).
   - **Explicit Qubit Loss Resolution:** Circuits with `Loss`, `Reload`, `Check`, or `MeasureCheck` MUST call **`circuit.resolve_losses()`** before `execute()`.
   - **Choi-State Equivalence (`EquivalenceExperiment`):** Use **`exp.build_circuit()`** and **`exp.interpret_results(res)`** (requires `2n` qubits — keep local `ExaqtQCS` checks to `n <= 12` and use `MQT QCEC` decision diagrams for `> 12q`).
   - **OpenQASM 2.0 / Protobuf I/O:** `mimiqcircuits.qasm.loads(qasm_str)` returns a runnable `Circuit` directly; export is **Protobuf `.pb` only** (no OpenQASM/Stim export).
   - **Cloud V2 Caps:** `submit()` replaces deprecated `execute()`; `nsamples <= 65,536`; reordering `"grasp"`/`"hybrid"`/`"memetic"` is capped at `<= 50q` remotely (use `"sa_warm_start"` / `"greedy"` / `"spectral"` / `"rcm"` for `> 50q`); never combine `passes=` with pipeline flags (`fuse`, `remove_swaps`, `canonicaldecompose`, `reorderqubits`).
4. **Zero-PHI (`H-MEDQ-05`), Gate G4 & NHS DCB0129 Locks:**
   - Never include NHS numbers, UK postcodes, names, DOBs, MRNs, or raw EHR text in `label=`, `.pb` filenames, or circuits (`phi_present = False`).
   - Use MPS `VonNeumannEntropy` / `BondDim` honestly as a **Gate G4 classicality diagnostic**: if entanglement stays bounded, classical MPS solves the clinical Hamiltonian without a QPU (`unconditional_bqp_advantage = False`, `simulation_only = True`, all `6/6` NHS DCB0129 hazards strictly **OPEN**).

## Quick Local `$0.00` Verification Snippet

```python
from exaqt import ExaqtQCS
from mimiqcircuits import Amplitude, BitString, Circuit, ExpectationValue, GateCZ, GateX, Measure, PauliString

sim = ExaqtQCS(seed=42)
c = Circuit()
c.push(GateX(), 1)
c.push(GateCZ(), 0, 1)
c.push(GateCZ(), 0, 1)
c.push(Amplitude(BitString("01")), 0)
c.push(ExpectationValue(PauliString("Z")), 1, 1)
c.push(Measure(), range(2), range(2))
res = sim.execute(c, nsamples=1000, seed=42)
counts = {bs.to01(): cnt for bs, cnt in res.histogram().items()}
```
