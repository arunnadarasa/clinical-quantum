---
name: cq-qureka
description: >-
  Clinical Quantum® adapter skill for QuREKA / QubeStack (docs.qureka.io v1.6.0) across
  qubestack-qiskit, qubestack-pennylane, qubestack-cudaq (Linux x86_64/WSL2 only), and
  the OpenQASM 2.0 REST OpenAPI (IonQ Forte-1/Forte Enterprise-1 36q, IQM Emerald 54q,
  IQM Garnet 20q, QPerfect MIMIQ 100q emulator, SDT Kreo-SC20 20q). Enforces strict $0.00
  local-first FinOps locks (every QuREKA cloud device including MIMIQ deducts credits),
  Zero-PHI (H-MEDQ-05), Gate G4 classical baselines, and NHS DCB0129 safety invariants.
license: Apache-2.0
compatibility: "Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, OpenAI Codex, Grok Build (agentskills.io)"
metadata:
  clinical_quantum:
    category: qpu-cloud-adapter
    default_cost_usd: "0.00"
    zero_phi: "true"
---

# QuREKA / QubeStack Clinical Quantum Adapter (`cq-qureka`)

Clean, zero-PII, Apache-2.0 adapter skill for **QuREKA (`1.6.0`)** / **QubeStack** grounded in `https://docs.qureka.io/en/` and `https://openapi.qureka.io`.

## Non-Negotiable Safety & FinOps Guardrails

1. **Strict `$0.00` Local-First Gate (ALL QuREKA Cloud Devices Bill Credits!):**
   - Unlike platforms with free cloud mocks, **even QuREKA's `QPerfect MIMIQ` emulator (`sdt.qubesim-mimiq`, `100q`) bills `20.63 Credits/min`** (1 min min, 180 min max, post-run).
   - `iqm.garnet` (`20q`, `1–20,000` shots): **`45.05 Cr/job + 0.22 Cr/shot`** upfront.
   - `iqm.emerald` (`54q`, `1–50,000` shots): **`45.05 Cr/job + 0.25 Cr/shot`** upfront.
   - `ionq.forte-1` & `ionq.forte-enterprise-1` (`36q`, `1–1,000,000` shots): **`VENDOR_DYNAMIC`** gate×shot billing (`3+`-qubit gate = `6×(N−2)` 2q gates; **Debiasing auto-enables at `shots >= 500`** with a higher minimum charge and ignores API `debiasingOn`).
   - `sdt.kreo-sc20` (`20q`): `FIXED` (`SHOT`; inspect live `creditPolicy` via read-only `GET /api/devices`).
   - **Zero Refund on `FAILED` or `CANCELLED` + No OpenAPI Cancel Endpoint (`404`):** Always debug locally on `$0.00` Qiskit Aer / PennyLane `default.qubit` / local CUDA-Q and quote via `clinical-quantum hqc --vendor-model qureka_credits` before authorizing any paid run (`CLINICAL_QUANTUM_ALLOW_PAID_QPU=1`).
   - **Beware Iterative Multipliers:** `BackendEstimatorV2`, `qml.transforms.split_non_commuting`, `diff_method="parameter-shift"`, and `qml.execute([...])` spawn **one billable job per circuit/shift/basis**.
   - **Stop Quantum Servers When Idle:** JupyterLab Quantum Servers deduct credits per interval (auto-stop only after 1 hr browser inactivity).
2. **Hard SDK & OpenQASM 2.0 Boundaries (`QuREKA 1.6.0`):**
   - `qubestack-cudaq==1.6.0` (`CUDA-Q 0.14.0`, Py `3.12`): **Linux `x86_64` & WSL2 ONLY** (no macOS / ARM64). Call `cudaq.draw()` *before* `cudaq.set_target("qureka", ...)`.
   - `qubestack-qiskit==1.6.0` (`Qiskit 1.x`/`2.6.0`, Py `3.10–3.13`): single circuit per `backend.run()`, no `retrieve_job`, no `cancel()`, no `get_statevector`/`get_unitary`, no `for_loop`/`while_loop`/`switch`; register `if_test` works on MIMIQ only (not IonQ).
   - `qubestack-pennylane==1.6.0` (`PennyLane 0.44–0.45`, Py `3.12`): sample-based only (rejects `shots=None`, shot vectors, `qml.measure`, `qml.cond`, `BasisState`, `StatePrep`, `adjoint`, `backprop`, noise channels).
   - REST OpenAPI (`QUREKA-API-KEY` header): read-only `GET /api/workspace`, `GET /api/devices`, `GET /api/credits/wallet` cost `0.00` credits; `POST /api/quantum-jobs` requires strictly **`OPENQASM 2.0`**.
3. **Zero-PHI & NHS DCB0129 Locks:**
   - Never pass NHS numbers, UK postcodes, patient identifiers, or raw EHR data (`H-MEDQ-05`, `phi_present=False`).
   - Benchmark **Gate G4** classical baselines first (`unconditional_bqp_advantage=False`, `simulation_only=True`, all `6/6` NHS DCB0129 hazards strictly **OPEN**).

## Quick CLI Commands (`$0.00` Offline)

```bash
# Quote exact QuREKA public credits & verify OpenMedQ-MW $0.00 default lock
clinical-quantum hqc --vendor-model qureka_credits --backend iqm.emerald --shots 1000
clinical-quantum hqc --vendor-model qureka_credits --backend sdt.qubesim-mimiq --runtime-s 90
clinical-quantum hqc --vendor-model qureka_credits --backend ionq.forte-enterprise-1 --shots 500
```
