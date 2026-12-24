---
name: cq-modal-compute
description: >-
  Zero-PII serverless Modal (SDK 1.7.1+, Image Builder 2026.10) cloud compute adapter for
  NHS clinical quantum workloads: air-gapped eu-west PySCF/DMRG/quimb/NetKet/Selene CPU
  spoilers ($0.00 Starter credits), Gemma 4 / MedGemma 2 E4B A100-80GB Volume-cached LoRA
  with frozen 478M vision+audio towers, thin-client TorchVersion RPC sanitization, and strict
  FinOps timeout/zero-card guardrails.
license: Apache-2.0
version: "1.0.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "qpu-hpc-cloud"
  hermes:
    tags: [clinical-quantum, modal, serverless, eu-west, pyscf, dmrg, quimb, netket, medgemma2, gemma4, finops, zero-phi]
  openclaw:
    category: "qpu-hpc-cloud"
---

# `cq-modal-compute` (`v1.0.0`) — Air-Gapped Modal Serverless Quantum & MedGemma 2 Cloud Adapter

## Purpose

Provides clean, zero-PII serverless Modal (`modal.com`, SDK `1.7.1+`, Image Builder `2026.10`)
offload patterns so NHS researchers and quantum scientists on modest laptops (`8 GB` RAM) can run
heavy Gate G4 classical spoilers (`PySCF`, `pyblock2` `SU(2) DMRG`, `quimb 1.16` `3D Cluster-BP`,
`NetKet 3.23 / JAX float64` NQS, Quantinuum `selene-sim`, `Lean 4`) and optional `MedGemma 2 E4B`
`A100-80GB` LoRA/GRPO experiments with strict FinOps and data-residency guardrails.

## Non-Negotiable Governance, Residency & FinOps Locks

1. **Zero-PHI & Air-Gapped `eu-west` Execution (`H-MEDQ-05`):**
   - Run `ClinicianFirewall.assert_zero_pii(payload)` before sending any input to Modal (`phi_present = False`).
   - Pin `region="eu-west"`, `block_network=True`, and `allow_pickle=False` on offline scientific
     workers; keep synchronous `.remote()` / `.map()` payloads `<= 2 MiB` when using
     `routing_region="eu-west"` (do not pair non-`us-east` `routing_region` with `.spawn()`).
2. **Prevent `hydrate_function` Crash Loops & Silent `app.run()` Hangs:**
   - Keep module top-level imports strictly `stdlib + modal` (move `dotenv`, `requests`, `numpy`,
     `pyscf`, `torch` inside remote functions or `if __name__ == "__main__":`).
   - Use `serialized=True` (`< 45 KiB`, under Modal's `64 KiB` cap) for hybrid scripts and always
     wrap programmatic `app.run()` in `with modal.enable_output():`.
   - Use `.uv_pip_install(...)` (`Python >= 3.11`) and `modal.Volume.from_name(..., version=2)` to
     avoid `Volumes v1`'s `500k`-inode limit.
3. **Gate G4 Scientific Compute Guardrails (`$0.00` CPU Tier):**
   - Keep CPU spoiler apps (`cpu <= 64.0`, `memory <= 344064` MiB) in a separate `modal.App` from
     billable GPU apps so Starter workspaces without a payment card stay strictly `$0.00`.
   - Pass `optimize="greedy"` to `quimb` `compute_local_expectation_cluster`, enable
     `jax.config.update("jax_enable_x64", True)` + `rhs = -0.5j * g` (holomorphic `NetKet 3.23`),
     and store huge QGT condition numbers in `log10` form (`qgt_log10_kappa_t`) so `[1e9, 1e10)`
     floats never collide with 10-digit NHS Number regex checks.
4. **Gemma 4 / `MedGemma 2 E4B` (`A100-80GB`) GPU Patterns & Thin-Client RPC Rules:**
   - **Sanitize Remote Returns:** Wrap GPU return dicts with `json.loads(json.dumps(payload, default=str))`
     so returning `torch.__version__` (`TorchVersion` subclass) never crashes a local thin client
     lacking `torch` (`modal.exception.DeserializationError: No module named 'torch'`).
   - **Install Multimodal Processor Dependencies:** Always install `pillow`, `torchvision`,
     `soundfile`, and `librosa` alongside `transformers>=5.15.0` so `AutoProcessor.from_pretrained`
     succeeds for `Gemma4ForConditionalGeneration` even on text-only workloads.
   - **Freeze All `478,087,456` Vision+Audio Parameters:** Use `AutoModelForMultimodalLM` and
     regex-anchored `target_modules=r".*language_model\.layers\.\d+\.self_attn\.(q_proj|k_proj|v_proj|o_proj)$"`;
     verify `vision_audio_trainable == 0` before step 0, include `<turn|>` in `eos_token_id`,
     pre-stage the `15.99 GB` weights on a `Volumes v2` mount via CPU before spinning up an
     `A100-80GB`, and always set explicit `timeout=` (`<= 1800s`) on every GPU `@app.function(...)`.
   - **Adapter-Routed Anti-Regression Gate:** Block public promotion of always-on LoRA weights if
     OOD `nsk7153/MedCalc-Bench-Verified` accuracy regresses; deploy in **Adapter-Routed mode**
     (`disable_adapter()` vs `enable_adapter()`).

## Reference Scripts (`$0.00` Offline & Opt-In Cloud)

```bash
# Audit Clinical Quantum Modal training script locally ($0.00)
python3 -m py_compile scripts/train_medgemma2_grpo_modal.py

# Review sealed empirical 5-run Modal A100-80GB anti-regression receipt ($0.00)
python3 -c "import json; print(json.load(open('src/clinical_quantum/data/v132_medgemma2_stage2_antiregression_receipt.json'))['executive_verdict'])"
```
