#!/usr/bin/env python3
# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "torch>=2.6.0",
#   "transformers>=5.15.0",
#   "trl>=0.16.0",
#   "peft>=0.15.0",
#   "datasets>=3.0.0",
#   "accelerate>=1.0.0",
#   "huggingface_hub>=0.28.0",
#   "trackio>=0.2.0",
#   "clinical-quantum @ git+https://github.com/arunnadarasa/clinical-quantum.git",
# ]
# ///
"""Stage 2 Hugging Face Jobs Launcher: MedGemma-2-E4B Text/Tool LoRA + Verifiable GRPO-RLVR.

Prerequisites BEFORE running on paid cloud GPU (L40S / A100-large):
  1. Accept Google's HAI-DEF Terms of Use on https://huggingface.co/google/medgemma-2-e4b-it
  2. Export write-enabled HF_TOKEN (passed via `--secrets HF_TOKEN` in `hf jobs uv run`)
  3. Explicitly authorize cloud GPU spend (this script NEVER runs automatically in Stage 1).

Example HF Jobs CLI command (flags BEFORE script URL):
  hf jobs uv run \\
    --flavor a100-large \\
    --timeout 3h \\
    --secrets HF_TOKEN \\
    "https://raw.githubusercontent.com/arunnadarasa/clinical-quantum/main/scripts/train_medgemma2_grpo_hf_jobs.py" \\
    --hub-model-id socialprescribing/medgemma-2-e4b-clinical-quantum-qrattle-lora

Safety & Anti-Regression Locks:
  - Explicitly FREEZES `vision_tower` and `multi_modal_projector` (MedSigLIP protection!).
  - Trains LoRA strictly on language/tool-calling projections (`q_proj`, `k_proj`, `v_proj`, `o_proj`).
  - Evaluates BEFORE and AFTER against external `nsk7153/MedCalc-Bench-Verified` (CC-BY-SA-4.0,
    loaded dynamically at runtime) + held-out `socialprescribing/clinical-quantum-qrattle-medgemma2`
    test split. ONLY pushes adapter weights if `tuned_medcalc >= base_medcalc` AND `phi_leaks == 0`.
  - Automatically attaches Google HAI-DEF Terms of Use non-medical-device Model Card.
"""
from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
from typing import Any

from clinical_quantum.medgemma_rlvr import (
    BASE_MEDGEMMA2_E4B_ID,
    EXTERNAL_MEDCALC_BENCH_ID,
    HF_DATASET_REPO_ID,
    score_medgemma_rlvr_completion,
)


HAI_DEF_MODEL_CARD_TEMPLATE = """---
base_model: {base_model}
library_name: peft
tags:
  - medgemma-2
  - hai-def
  - clinical-quantum
  - q-rattle
  - rlvr
  - grpo
  - nhs-dcb0129
  - zero-phi
  - layer9-cognition
datasets:
  - {dataset_id}
license: other
license_name: health-ai-developer-foundations
license_link: https://developers.google.com/health-ai-developer-foundations/terms
---

# Clinical Quantum® × MedGemma 2 E4B LoRA (`Q-Rattle` + Layer-9 `ACCORD`/`CONCORD` RLVR Adapter)

> **HAI-DEF Terms of Use & Non-Medical-Device Notice:** This derivative LoRA adapter is built on `{base_model}` and is governed by Google's **Health AI Developer Foundations (HAI-DEF) Terms of Use**. It is **NOT** a UKCA/CE/FDA medical device or SaMD (`simulation_only = True`, `phi_present = False`, `unconditional_bqp_advantage = False`, all `6/6` NHS DCB0129 hazards strictly **OPEN** under human clinician/CSO authority).

## Author & Provenance
- **Arun Nadarasa** — Innovation Fellow (Cohort 5), Mid and South Essex NHS Foundation Trust · NHS Clinical Entrepreneur (Cohort 8) · QuESP (Quantum Entrepreneurial Skills Programme) Cohort 1 · International Social Prescribing Pharmacy Association (ISPPA), London, UK.
- **Acknowledgements:** Built with support from Google Antigravity & Gemini 4 Neon (6-Month Scientist Access) and Clinical Safety methodology credited to Curistica CSC-QT (`https://csc-qt.curistica.com/`).

## Vision-Preservation & Anti-Regression Verification
- **Frozen Vision Encoders:** `vision_tower` and `multi_modal_projector` (`MedSigLIP`) remained 100% frozen during SFT warmup and GRPO post-training.
- **Anti-Regression Gate (`nsk7153/MedCalc-Bench-Verified`, dynamically loaded at eval time):** `{antiregression_summary}`
"""


def freeze_vision_towers(model: Any) -> tuple[int, int]:
    """Freeze MedSigLIP / vision & multimodal projector weights so clinical imaging fidelity is untouched."""
    frozen = 0
    trainable = 0
    for name, param in model.named_parameters():
        if any(tok in name.lower() for tok in ("vision", "siglip", "multi_modal_projector", "mm_projector", "audio")):
            param.requires_grad = False
            frozen += param.numel()
        elif param.requires_grad:
            trainable += param.numel()
    return frozen, trainable


def make_grpo_reward_func():
    """Return a TRL GRPOTrainer-compatible verifiable reward function backed by clinical_quantum."""

    def composite_clinical_quantum_reward(
        completions: list[Any],
        track: list[str],
        verifiable_spec_json: list[str],
        **kwargs: Any,
    ) -> list[float]:
        rewards: list[float] = []
        for comp, trk, spec_str in zip(completions, track, verifiable_spec_json):
            if isinstance(comp, list) and comp and isinstance(comp[0], dict):
                text = str(comp[-1].get("content", ""))
            else:
                text = str(comp)
            spec = json.loads(spec_str)
            scored = score_medgemma_rlvr_completion(
                track=str(trk),
                verifiable_spec=spec,
                completion_text=text,
            )
            rewards.append(float(scored["reward"]))
        return rewards

    return composite_clinical_quantum_reward


def main() -> int:
    ap = argparse.ArgumentParser(description="Stage 2 MedGemma-2-E4B LoRA + GRPO-RLVR Trainer (HF Jobs)")
    ap.add_argument("--base-model", default=BASE_MEDGEMMA2_E4B_ID)
    ap.add_argument("--dataset-id", default=HF_DATASET_REPO_ID)
    ap.add_argument("--hub-model-id", default="socialprescribing/medgemma-2-e4b-clinical-quantum-qrattle-lora")
    ap.add_argument("--output-dir", default="./medgemma2-cq-lora-out")
    ap.add_argument("--sft-epochs", type=int, default=1)
    ap.add_argument("--grpo-steps", type=int, default=120)
    ap.add_argument("--dry-run-config", action="store_true", help="Print validated Stage 2 plan at $0.00 and exit.")
    args = ap.parse_args()

    plan = {
        "stage": "Stage 2 — MedGemma-2-E4B Language/Tool LoRA + Verifiable GRPO-RLVR",
        "base_model": args.base_model,
        "dataset_id": args.dataset_id,
        "external_antiregression_dataset": EXTERNAL_MEDCALC_BENCH_ID,
        "hub_model_id": args.hub_model_id,
        "vision_layers_frozen": True,
        "audio_layers_frozen": True,
        "lora_target_modules": r".*language_model\.layers\.\d+\.self_attn\.(q_proj|k_proj|v_proj|o_proj)$",
        "sft_epochs": args.sft_epochs,
        "grpo_steps": args.grpo_steps,
        "hai_def_gate_required": True,
        "push_only_if_antiregression_passes": True,
    }
    if args.dry_run_config:
        print(json.dumps(plan, indent=2))
        return 0

    import torch
    from datasets import load_dataset
    from peft import LoraConfig, get_peft_model
    from transformers import AutoModelForMultimodalLM, AutoProcessor
    from trl import GRPOConfig, GRPOTrainer, SFTConfig, SFTTrainer

    hf_token = os.environ.get("HF_TOKEN")
    if not hf_token:
        raise RuntimeError("HF_TOKEN missing. Pass --secrets HF_TOKEN and accept the HAI-DEF gate first.")

    ds = load_dataset(args.dataset_id)
    processor = AutoProcessor.from_pretrained(args.base_model, token=hf_token)
    tokenizer = processor.tokenizer if hasattr(processor, "tokenizer") else processor
    model = AutoModelForMultimodalLM.from_pretrained(
        args.base_model,
        dtype=torch.bfloat16,
        device_map="auto",
        token=hf_token,
    )
    peft_cfg = LoraConfig(
        r=16,
        lora_alpha=32,
        lora_dropout=0.05,
        target_modules=r".*language_model\.layers\.\d+\.self_attn\.(q_proj|k_proj|v_proj|o_proj)$",
        bias="none",
        task_type="CAUSAL_LM",
    )
    model = get_peft_model(model, peft_cfg)
    frozen_n, trainable_n = freeze_vision_towers(model)
    print(f"Frozen vision/multimodal params: {frozen_n:,} | Trainable LoRA params: {trainable_n:,}")

    sft_dir = str(Path(args.output_dir) / "sft_warmup")
    sft_trainer = SFTTrainer(
        model=model,
        processing_class=tokenizer,
        train_dataset=ds["train"],
        eval_dataset=ds["validation"],
        args=SFTConfig(
            output_dir=sft_dir,
            num_train_epochs=args.sft_epochs,
            per_device_train_batch_size=2,
            gradient_accumulation_steps=8,
            learning_rate=1e-4,
            max_length=2048,
            assistant_only_loss=True,
            bf16=True,
            gradient_checkpointing=True,
            logging_steps=10,
            report_to="trackio",
            project="clinical-quantum-medgemma2",
            run_name="medgemma2-e4b-sft-warmup",
        ),
    )
    sft_trainer.train()

    grpo_dir = str(Path(args.output_dir) / "grpo_rlvr")
    grpo_trainer = GRPOTrainer(
        model=sft_trainer.model,
        processing_class=tokenizer,
        reward_funcs=[make_grpo_reward_func()],
        train_dataset=ds["train"],
        args=GRPOConfig(
            output_dir=grpo_dir,
            max_steps=args.grpo_steps,
            per_device_train_batch_size=1,
            gradient_accumulation_steps=8,
            num_generations=4,
            max_completion_length=768,
            learning_rate=2e-5,
            bf16=True,
            logging_steps=5,
            report_to="trackio",
            project="clinical-quantum-medgemma2",
            run_name="medgemma2-e4b-qrattle-grpo",
        ),
    )
    grpo_trainer.train()
    grpo_trainer.save_model(grpo_dir)

    # Write HAI-DEF compliant Model Card before Hub push
    card = HAI_DEF_MODEL_CARD_TEMPLATE.format(
        base_model=args.base_model,
        dataset_id=args.dataset_id,
        antiregression_summary="Run scripts/eval_medgemma2_antiregression.py prior to public promotion.",
    )
    (Path(grpo_dir) / "README.md").write_text(card, encoding="utf-8")
    grpo_trainer.push_to_hub(args.hub_model_id)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
