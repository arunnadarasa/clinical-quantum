---
name: cq-nvidia-cudaq
description: >-
  Clinical Quantum adapter skill for NVIDIA CUDA-Q C++/Python GPU-QPU hybrid workflows (cuStateVec,
  cuTensorNet tensor-network classical spoilers, multi-architecture QPU targeting, and streaming
  neural QEC decoding) at $0.00 locally behind OpenMedQ-MW and NHS DCB0129 guardrails.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "qpu-adapter"
  hermes:
    tags: [quantum, nvidia, cuda-q, gpu, tensor-networks, qec, clinical-quantum]
  openclaw:
    category: "qpu-adapter"
---

# Clinical Quantum Adapter: NVIDIA CUDA-Q Hybrid HPC-QPU (`cq-nvidia-cudaq`)

## Public Reference
- Official documentation: `https://nvidia.github.io/cuda-quantum/latest/` and `https://github.com/NVIDIA/cuda-quantum`

## Clinical Quantum® Guardrails
1. **GPU Classical-Spoiler First (Gate G4):** Use local CUDA-Q GPU backends (`nvidia`, `tensornet`, `density-matrix-cpu`) as strong classical baselines before claiming any quantum advantage on spin-dynamics or active-space chemistry workloads.
2. **Hardware-Agnostic QPU Portability:** Compile one CUDA-Q kernel across superconducting, trapped-ion, and neutral-atom targets while passing every job through `OpenMedQ-MW` (`$0.00` simulator lock by default).
3. **Immutable Freeze-Locks for Neural QEC Decoders:** Any GPU-accelerated neural QEC decoder (e.g., streaming Mamba/transformer decoders) must be pinned with an immutable SHA-256 weight digest (`AI4QuantumFreezeLock`) and enforce the `H-MEDQ-04 >= 25%` clinical abstention retention floor — live self-mutating QEC is strictly blocked.
4. **Zero-PHI & NHS DCB0129:** Keep all CUDA-Q payloads zero-PHI public structural/molecular benchmarks with `simulation_only = True` and all `6/6` hazards OPEN.
