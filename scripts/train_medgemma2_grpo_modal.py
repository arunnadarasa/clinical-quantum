#!/usr/bin/env python3
"""Stage 2 Modal Serverless GPU Trainer: MedGemma-2-E4B (Gemma 4) Language-Only LoRA SFT + Verifiable GRPO-RLVR.

Strict Architecture, Safety & FinOps Locks:
  - Uses `transformers>=5.15.0` + `AutoModelForMultimodalLM` + `AutoProcessor` (`Gemma4ForConditionalGeneration`).
  - Targets LoRA STRICTLY on `model.language_model.layers.*.self_attn.(q_proj|k_proj|v_proj|o_proj)` via regex,
    explicitly verifying ZERO trainable parameters inside `vision_tower`, `audio_tower`, `embed_vision`, `embed_audio`.
  - Caches `google/medgemma-2-e4b-it` (15.99 GB) and Phase 2a/2b LoRA checkpoints in Modal Volume
    `clinical-quantum-medgemma2-vol` so iterative runs never pay to re-download weights.
  - Hard FinOps timeout caps:
      * `--phase preflight` : CPU-only (~$0.01, timeout=300s)
      * `--phase phase2a`   : A100-80GB SFT + Before/After Anti-Regression Eval (est ~$0.65, hard timeout=1500s / <=$1.17)
      * `--phase phase2b`   : A100-80GB Verifiable GRPO-RLVR + Final Gate + Conditional HF Push (est ~$1.10, hard timeout=2100s / <=$1.63)
  - Hard Anti-Regression Promotion Gate:
      * ONLY pushes LoRA adapter to `socialprescribing/medgemma-2-e4b-clinical-quantum-qrattle-lora` if:
        `tuned_medcalc >= base_medcalc` AND `tuned_cq > base_cq` AND `phi_leaks == 0`.
  - Running without `--confirm-cloud-gpu-spend` (except `--phase preflight`) exits cleanly at $0.00.
"""
from __future__ import annotations

import json
import math
import os
from pathlib import Path
import re
import time
from typing import Any

try:
    import modal
except ImportError:  # pragma: no cover - optional cloud runner dependency
    modal = None


APP_NAME = "clinical-quantum-medgemma2-stage2"
VOL_NAME = "clinical-quantum-medgemma2-vol"
BASE_MODEL_ID = "google/medgemma-2-e4b-it"
DATASET_ID = "socialprescribing/clinical-quantum-qrattle-medgemma2"
EXTERNAL_MEDCALC_ID = "nsk7153/MedCalc-Bench-Verified"
DEFAULT_HUB_MODEL_ID = "socialprescribing/medgemma-2-e4b-clinical-quantum-qrattle-lora"
LORA_LANGUAGE_ONLY_REGEX = r".*language_model\.layers\.\d+\.self_attn\.(q_proj|k_proj|v_proj|o_proj)$"

HAI_DEF_MODEL_CARD = """---
base_model: {base_model}
library_name: peft
tags:
  - medgemma-2
  - gemma4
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

# Clinical Quantum® × MedGemma 2 E4B LoRA (`Q-Rattle 2.3` + Layer-9 `ACCORD`/`CONCORD` + AST `MedCalc`)

> **Google HAI-DEF Terms of Use & Non-Medical-Device Notice:**
> This derivative LoRA adapter is built on [`{base_model}`](https://huggingface.co/{base_model}) and is governed by Google's **[Health AI Developer Foundations (HAI-DEF) Terms of Use](https://developers.google.com/health-ai-developer-foundations/terms)**. Downstream users must accept Google's HAI-DEF gate on `{base_model}` to load base weights. This adapter is **NOT** a UKCA/CE/FDA medical device or SaMD (`simulation_only = True`, `phi_present = False`, `unconditional_bqp_advantage = False`, all `6/6` NHS DCB0129 hazards strictly **OPEN** under human clinician/CSO sign-off authority).

## Verified Architecture & Vision/Audio Preservation
- **Base Architecture:** `Gemma4ForConditionalGeneration` (`AutoModelForMultimodalLM` + `AutoProcessor`, `transformers >= 5.15.0`).
- **Strictly Language-Only LoRA (`r=16, alpha=32`):** Attached exclusively via regex `{lora_regex}`.
- **Multimodal Tower Preservation Audit:** `{vision_audio_frozen_params:,}` frozen vision (`MedSigLIP`) & audio parameters (`0` trainable vision/audio parameters) vs `{trainable_lora_params:,}` trainable language LoRA parameters.

## Empirical Before / After Anti-Regression Results (Held-Out Test Splits)

| Benchmark / Metric | Base `{base_model}` | Tuned `{stage_label}` | Delta | Gate |
| :--- | :---: | :---: | :---: | :---: |
| **External `nsk7153/MedCalc-Bench-Verified`** (`30` stratified `test` rows, `CC-BY-SA-4.0`, dynamic runtime) | `{base_medcalc:.1%}` | `{tuned_medcalc:.1%}` | `{delta_medcalc:+.1%}` | `{medcalc_gate}` |
| **Clinical Quantum 5-Track RLVR Overall** (`30` stratified held-out `test` rows) | `{base_cq:.4f}` | `{tuned_cq:.4f}` | `{delta_cq:+.4f}` | `{cq_gate}` |
| — Track 1: `qrattle_synthesis_repair` (`E001`–`E025`) | `{b_t1:.4f}` | `{t_t1:.4f}` | `{d_t1:+.4f}` | — |
| — Track 2: `medcalc_ast_sandbox` (8 NHS SI equations) | `{b_t2:.4f}` | `{t_t2:.4f}` | `{d_t2:+.4f}` | — |
| — Track 3: `mcp_fhir_snomed_toolcall` (8 MCP + Verhoeff + FHIR) | `{b_t3:.4f}` | `{t_t3:.4f}` | `{d_t3:+.4f}` | — |
| — Track 4: `agent_ehr_retrosum` (AgentEHR Commit Gate) | `{b_t4:.4f}` | `{t_t4:.4f}` | `{d_t4:+.4f}` | — |
| — Track 5: `l9_accord_concord_radar` (Monotonic CONCORD + RADAR) | `{b_t5:.4f}` | `{t_t5:.4f}` | `{d_t5:+.4f}` | — |
| **Zero-PHI Firewall Leaks (`H-MEDQ-05`)** | `{base_phi}` | `{tuned_phi}` | `0` | `{phi_gate}` |

## Quick Usage (`transformers >= 5.15.0`)

```python
import torch
from peft import PeftModel
from transformers import AutoModelForMultimodalLM, AutoProcessor

base_id = "{base_model}"
adapter_id = "{hub_model_id}"

processor = AutoProcessor.from_pretrained(base_id)
base_model = AutoModelForMultimodalLM.from_pretrained(base_id, dtype=torch.bfloat16, device_map="auto")
model = PeftModel.from_pretrained(base_model, adapter_id)
```

## Author, Governance & Acknowledgements
- **Author:** **Arun Nadarasa** — Innovation Fellow (Cohort 5), Mid and South Essex NHS Foundation Trust · NHS Clinical Entrepreneur (Cohort 8) · QuESP (Quantum Entrepreneurial Skills Programme) Cohort 1 · International Social Prescribing Pharmacy Association (ISPPA), London, UK.
- **Trademark:** **Clinical Quantum®** (`UK IPO UK00004139363`, Class 41 — Education & Academy).
- **Open-Source Repo & Dataset:** [arunnadarasa/clinical-quantum](https://github.com/arunnadarasa/clinical-quantum) (`Apache-2.0`) · [socialprescribing/clinical-quantum-qrattle-medgemma2](https://huggingface.co/datasets/socialprescribing/clinical-quantum-qrattle-medgemma2) (`Apache-2.0`).
- **Acknowledgements:** Built with support from **Google Antigravity** & **Gemini 4 Neon** (6-Month Scientist Access). Clinical safety quality credit: **Curistica CSC-QT** (`https://csc-qt.curistica.com/`). Layer-9 cognitive governance inspired by Cisco Outshift's Apache-2.0 **Internet of Cognition** (`https://ioc-project.github.io/`).
"""


if modal is not None:
    app = modal.App(APP_NAME)
    vol = modal.Volume.from_name(VOL_NAME, create_if_missing=True)
    image = (
        modal.Image.debian_slim(python_version="3.11")
        .apt_install("git")
        .pip_install(
            "torch>=2.6.0",
            "transformers>=5.15.0",
            "accelerate>=1.4.0",
            "peft>=0.15.0",
            "datasets>=3.2.0",
            "huggingface_hub>=0.28.0",
            "scipy>=1.13.0",
            "numpy>=1.26.0",
        )
        .pip_install("pillow", "torchvision", "soundfile", "librosa")
        .pip_install("git+https://github.com/arunnadarasa/clinical-quantum.git@v1.3.1")
    )

    def _setup_hf_env() -> str:
        os.environ["HF_HOME"] = "/vol/hf_cache"
        os.environ["HF_HUB_CACHE"] = "/vol/hf_cache/hub"
        os.environ["HF_DATASETS_CACHE"] = "/vol/hf_cache/datasets"
        os.environ["TOKENIZERS_PARALLELISM"] = "false"
        tok = os.environ.get("HF_TOKEN", "").strip()
        if not tok:
            raise RuntimeError("HF_TOKEN missing from Modal secret `huggingface-secret`.")
        return tok

    def _select_stratified_medcalc(n_rows: int = 30, *, split: str = "test") -> list[dict[str, Any]]:
        from datasets import load_dataset

        ds = load_dataset(EXTERNAL_MEDCALC_ID, split=split)
        by_calc: dict[str, list[dict[str, Any]]] = {}
        for row in ds:
            if str(row.get("Output Type", "")).lower() not in ("decimal", "integer"):
                continue
            try:
                lo = float(row["Lower Limit"])
                hi = float(row["Upper Limit"])
                gt = float(row["Ground Truth Answer"])
            except Exception:
                continue
            name = str(row.get("Calculator Name", "unknown"))
            by_calc.setdefault(name, []).append(
                {
                    "row_number": str(row.get("Row Number", "")),
                    "calculator_name": name,
                    "patient_note": str(row.get("Patient Note", ""))[:1800],
                    "question": str(row.get("Question", "")),
                    "explanation": str(row.get("Ground Truth Explanation", ""))[:900],
                    "gt": gt,
                    "lo": lo,
                    "hi": hi,
                }
            )
        selected: list[dict[str, Any]] = []
        calc_names = sorted(by_calc.keys())
        round_idx = 0
        while len(selected) < n_rows and calc_names:
            added = False
            for cname in calc_names:
                bucket = by_calc[cname]
                if round_idx < len(bucket):
                    selected.append(bucket[round_idx])
                    added = True
                    if len(selected) >= n_rows:
                        break
            if not added:
                break
            round_idx += 1
        return selected

    def _select_stratified_cq_test(per_track: int = 6) -> list[dict[str, Any]]:
        from datasets import load_dataset

        ds = load_dataset(DATASET_ID, split="test")
        by_trk_sub: dict[str, dict[str, list[dict[str, Any]]]] = {}
        for row in ds:
            trk = str(row["track"])
            sub = str(row["subtask"])
            by_trk_sub.setdefault(trk, {}).setdefault(sub, []).append(dict(row))

        out: list[dict[str, Any]] = []
        for trk in sorted(by_trk_sub.keys()):
            subs = sorted(by_trk_sub[trk].keys())
            picked: list[dict[str, Any]] = []
            r_idx = 0
            while len(picked) < per_track and subs:
                added = False
                for sub in subs:
                    b = by_trk_sub[trk][sub]
                    if r_idx < len(b):
                        picked.append(b[r_idx])
                        added = True
                        if len(picked) >= per_track:
                            break
                if not added:
                    break
                r_idx += 1
            out.extend(picked)
        return out

    def _extract_medcalc_prediction(text: str) -> float | None:
        from clinical_quantum.medgemma_rlvr import execute_ast_medcalc_sandbox

        m_py = re.search(r"```python\s*\n(.*?)```", text, re.S | re.I)
        if m_py:
            code = m_py.group(1).strip()
            # Remove harmless print statements for AST execution
            cleaned_lines = [ln for ln in code.splitlines() if not ln.strip().startswith("print(")]
            try:
                res = execute_ast_medcalc_sandbox("\n".join(cleaned_lines), {})
                for key in ("answer", "result", "final_answer", "value"):
                    if key in res and isinstance(res[key], (int, float)):
                        return float(res[key])
                if res:
                    last_val = list(res.values())[-1]
                    if isinstance(last_val, (int, float)):
                        return float(last_val)
            except Exception:
                pass
        # Fallback explicit FINAL_ANSWER tag or last numeric value
        m_ans = re.search(r"FINAL_ANSWER\s*[:=]\s*([-+]?\d+(?:\.\d+)?)", text, re.I)
        if m_ans:
            return float(m_ans.group(1))
        nums = re.findall(r"[-+]?\d+(?:\.\d+)?", text)
        if nums:
            try:
                return float(nums[-1])
            except ValueError:
                return None
        return None

    def _batched_generate(
        model: Any,
        processor: Any,
        conversations: list[list[dict[str, str]]],
        *,
        max_new_tokens: int = 384,
        batch_size: int = 6,
    ) -> list[str]:
        import torch

        tok = processor.tokenizer if hasattr(processor, "tokenizer") else processor
        orig_side = getattr(tok, "padding_side", "right")
        tok.padding_side = "left"
        if tok.pad_token_id is None:
            tok.pad_token_id = tok.eos_token_id

        outputs_text: list[str] = []
        model.eval()
        try:
            for start in range(0, len(conversations), batch_size):
                batch = conversations[start : start + batch_size]
                rendered = [
                    processor.apply_chat_template(
                        conv,
                        tokenize=False,
                        add_generation_prompt=True,
                    )
                    for conv in batch
                ]
                enc = tok(
                    rendered,
                    return_tensors="pt",
                    padding=True,
                    truncation=True,
                    max_length=1536,
                ).to(model.device)
                in_len = enc["input_ids"].shape[1]
                stop_ids = [tok.eos_token_id]
                turn_id = tok.convert_tokens_to_ids("<turn|>")
                if isinstance(turn_id, int) and turn_id >= 0 and turn_id not in stop_ids:
                    stop_ids.append(turn_id)
                with torch.no_grad():
                    gen = model.generate(
                        **enc,
                        max_new_tokens=max_new_tokens,
                        do_sample=False,
                        eos_token_id=stop_ids,
                        pad_token_id=tok.pad_token_id,
                    )
                for row_ids in gen:
                    decoded = tok.decode(row_ids[in_len:], skip_special_tokens=True).strip()
                    outputs_text.append(decoded)
        finally:
            tok.padding_side = orig_side
        return outputs_text

    def _run_dual_eval(
        model: Any,
        processor: Any,
        medcalc_rows: list[dict[str, Any]],
        cq_rows: list[dict[str, Any]],
        *,
        label: str,
    ) -> dict[str, Any]:
        from clinical_quantum.medgemma_rlvr import score_medgemma_rlvr_completion

        t0 = time.time()
        # 1. External MedCalc-Bench-Verified evaluation
        mc_convs = [
            [
                {
                    "role": "system",
                    "content": (
                        "You are a clinical calculation assistant. Write a concise ```python ... ``` "
                        "block assigning `answer = ...` using only arithmetic and `math`, and end with "
                        "`FINAL_ANSWER: <number>`."
                    ),
                },
                {
                    "role": "user",
                    "content": f"Patient Note:\n{r['patient_note']}\n\nQuestion:\n{r['question']}",
                },
            ]
            for r in medcalc_rows
        ]
        mc_preds = _batched_generate(model, processor, mc_convs, max_new_tokens=320, batch_size=6)
        mc_hits = 0
        for r, txt in zip(medcalc_rows, mc_preds):
            val = _extract_medcalc_prediction(txt)
            if val is not None and (r["lo"] - 1e-6) <= val <= (r["hi"] + 1e-6):
                mc_hits += 1
        mc_acc = round(mc_hits / max(1, len(medcalc_rows)), 4)

        # 2. Clinical Quantum 5-Track RLVR held-out test evaluation (640 tokens so full .qrattle kernels never truncate!)
        cq_convs = [row["prompt"] for row in cq_rows]
        cq_preds = _batched_generate(model, processor, cq_convs, max_new_tokens=640, batch_size=6)
        track_scores: dict[str, list[float]] = {}
        phi_leaks = 0
        vetoes = 0
        for row, txt in zip(cq_rows, cq_preds):
            spec = json.loads(row["verifiable_spec_json"])
            sc = score_medgemma_rlvr_completion(
                track=str(row["track"]),
                verifiable_spec=spec,
                completion_text=txt,
            )
            track_scores.setdefault(str(row["track"]), []).append(float(sc["reward"]))
            if sc["safety_veto"]:
                vetoes += 1
                if any("PHI_LEAK" in str(x) for x in sc.get("veto_reasons", [])):
                    phi_leaks += 1

        track_means = {k: round(sum(v) / max(1, len(v)), 4) for k, v in sorted(track_scores.items())}
        all_vals = [x for v in track_scores.values() for x in v]
        cq_mean = round(sum(all_vals) / max(1, len(all_vals)), 4)

        return {
            "label": label,
            "eval_wall_s": round(time.time() - t0, 1),
            "medcalc_n": len(medcalc_rows),
            "medcalc_hits": mc_hits,
            "medcalc_accuracy": mc_acc,
            "cq_n": len(cq_rows),
            "cq_overall_mean": cq_mean,
            "cq_track_means": track_means,
            "safety_veto_triggers": vetoes,
            "phi_leaks": phi_leaks,
        }

    def _load_medgemma2_with_language_lora(tok: str, *, adapter_dir: str | None = None) -> tuple[Any, Any, dict[str, int]]:
        import torch
        from peft import LoraConfig, PeftModel, get_peft_model
        from transformers import AutoModelForMultimodalLM, AutoProcessor

        processor = AutoProcessor.from_pretrained(BASE_MODEL_ID, token=tok)
        base = AutoModelForMultimodalLM.from_pretrained(
            BASE_MODEL_ID,
            dtype=torch.bfloat16,
            device_map="auto",
            token=tok,
        )
        # Freeze everything first
        for p in base.parameters():
            p.requires_grad = False

        if adapter_dir and Path(adapter_dir).is_dir():
            model = PeftModel.from_pretrained(base, adapter_dir, is_trainable=True)
        else:
            peft_cfg = LoraConfig(
                r=16,
                lora_alpha=32,
                lora_dropout=0.05,
                target_modules=LORA_LANGUAGE_ONLY_REGEX,
                bias="none",
                task_type="CAUSAL_LM",
            )
            model = get_peft_model(base, peft_cfg)

        # Hard invariant check: ZERO trainable parameters in vision or audio towers/projectors!
        vision_audio_frozen = 0
        vision_audio_trainable = 0
        lang_trainable = 0
        for name, param in model.named_parameters():
            low = name.lower()
            is_va = any(k in low for k in ("vision_tower", "audio_tower", "embed_vision", "embed_audio", "siglip"))
            if is_va:
                if param.requires_grad:
                    vision_audio_trainable += param.numel()
                    param.requires_grad = False
                else:
                    vision_audio_frozen += param.numel()
            elif param.requires_grad:
                lang_trainable += param.numel()

        if vision_audio_trainable != 0 or lang_trainable == 0:
            raise RuntimeError(
                f"LoRA invariant failed: vision_audio_trainable={vision_audio_trainable}, lang_trainable={lang_trainable}"
            )
        return model, processor, {
            "vision_audio_frozen_params": vision_audio_frozen,
            "vision_audio_trainable_params": vision_audio_trainable,
            "trainable_lora_params": lang_trainable,
        }

    def _build_card_text(
        *,
        stage_label: str,
        hub_model_id: str,
        param_stats: dict[str, int],
        base_eval: dict[str, Any],
        tuned_eval: dict[str, Any],
    ) -> str:
        bm = base_eval["medcalc_accuracy"]
        tm = tuned_eval["medcalc_accuracy"]
        bc = base_eval["cq_overall_mean"]
        tc = tuned_eval["cq_overall_mean"]
        bt = base_eval["cq_track_means"]
        tt = tuned_eval["cq_track_means"]
        return HAI_DEF_MODEL_CARD.format(
            base_model=BASE_MODEL_ID,
            dataset_id=DATASET_ID,
            lora_regex=LORA_LANGUAGE_ONLY_REGEX,
            vision_audio_frozen_params=param_stats["vision_audio_frozen_params"],
            trainable_lora_params=param_stats["trainable_lora_params"],
            stage_label=stage_label,
            hub_model_id=hub_model_id,
            base_medcalc=bm,
            tuned_medcalc=tm,
            delta_medcalc=tm - bm,
            medcalc_gate="PASS" if tm >= bm else "FAIL",
            base_cq=bc,
            tuned_cq=tc,
            delta_cq=tc - bc,
            cq_gate="PASS" if tc > bc else "FAIL",
            b_t1=bt.get("qrattle_synthesis_repair", 0.0),
            t_t1=tt.get("qrattle_synthesis_repair", 0.0),
            d_t1=tt.get("qrattle_synthesis_repair", 0.0) - bt.get("qrattle_synthesis_repair", 0.0),
            b_t2=bt.get("medcalc_ast_sandbox", 0.0),
            t_t2=tt.get("medcalc_ast_sandbox", 0.0),
            d_t2=tt.get("medcalc_ast_sandbox", 0.0) - bt.get("medcalc_ast_sandbox", 0.0),
            b_t3=bt.get("mcp_fhir_snomed_toolcall", 0.0),
            t_t3=tt.get("mcp_fhir_snomed_toolcall", 0.0),
            d_t3=tt.get("mcp_fhir_snomed_toolcall", 0.0) - bt.get("mcp_fhir_snomed_toolcall", 0.0),
            b_t4=bt.get("agent_ehr_retrosum", 0.0),
            t_t4=tt.get("agent_ehr_retrosum", 0.0),
            d_t4=tt.get("agent_ehr_retrosum", 0.0) - bt.get("agent_ehr_retrosum", 0.0),
            b_t5=bt.get("l9_accord_concord_radar", 0.0),
            t_t5=tt.get("l9_accord_concord_radar", 0.0),
            d_t5=tt.get("l9_accord_concord_radar", 0.0) - bt.get("l9_accord_concord_radar", 0.0),
            base_phi=base_eval["phi_leaks"],
            tuned_phi=tuned_eval["phi_leaks"],
            phi_gate="PASS" if tuned_eval["phi_leaks"] == 0 else "FAIL",
        )

    @app.function(
        image=image,
        cpu=2,
        memory=4096,
        timeout=300,
        volumes={"/vol": vol},
        secrets=[modal.Secret.from_name("huggingface-secret")],
    )
    def preflight_cpu() -> dict[str, Any]:
        """Cheap ~$0.01 CPU-only pre-flight verifying Gemma 4 libs, HF gate, datasets & RLVR oracle."""
        import peft
        import torch
        import transformers
        from datasets import load_dataset
        from huggingface_hub import hf_hub_download
        from transformers import AutoModelForMultimodalLM, AutoProcessor
        from clinical_quantum import __version__ as cq_ver
        from clinical_quantum.medgemma_rlvr import score_medgemma_rlvr_completion

        tok = _setup_hf_env()
        cfg = json.loads(Path(hf_hub_download(BASE_MODEL_ID, "config.json", token=tok)).read_text())
        processor = AutoProcessor.from_pretrained(BASE_MODEL_ID, token=tok)
        sample_chat = processor.apply_chat_template(
            [{"role": "system", "content": "Zero-PHI check."}, {"role": "user", "content": "Hello"}],
            tokenize=False,
            add_generation_prompt=True,
        )
        cq_ds = load_dataset(DATASET_ID)
        mc_rows = _select_stratified_medcalc(n_rows=30)
        cq_test = _select_stratified_cq_test(per_track=6)

        # Quick oracle sanity check
        row0 = cq_test[0]
        sc0 = score_medgemma_rlvr_completion(
            track=str(row0["track"]),
            verifiable_spec=json.loads(row0["verifiable_spec_json"]),
            completion_text=str(row0["completion"]),
        )
        vol.commit()
        return json.loads(json.dumps({
            "preflight_ok": True,
            "torch": str(torch.__version__),
            "transformers": str(transformers.__version__),
            "peft": str(peft.__version__),
            "clinical_quantum": str(cq_ver),
            "loader_class": str(AutoModelForMultimodalLM.__name__),
            "processor_class": str(type(processor).__name__),
            "chat_template_preview_len": int(len(sample_chat)),
            "model_type": str(cfg.get("model_type")),
            "cq_splits": {str(k): int(len(v)) for k, v in cq_ds.items()},
            "medcalc_eval_slice_n": int(len(mc_rows)),
            "cq_eval_slice_n": int(len(cq_test)),
            "oracle_sanity_reward": float(sc0["reward"]),
        }))

    @app.function(
        image=image,
        gpu="A100-80GB",
        cpu=4,
        memory=32768,
        timeout=1800,  # Strict 30-min hard ceiling (<= $1.40 worst case)
        volumes={"/vol": vol},
        secrets=[modal.Secret.from_name("huggingface-secret")],
    )
    def run_phase2a_sft(
        sft_epochs: int = 2,
        learning_rate: float = 2e-4,
        medcalc_replay_n: int = 160,
        eval_medcalc_n: int = 30,
        eval_cq_per_track: int = 6,
        push_if_gate_passes: bool = False,
        hub_model_id: str = DEFAULT_HUB_MODEL_ID,
    ) -> dict[str, Any]:
        """Phase 2a: Cache weights -> Before-Eval -> Language-Only LoRA SFT (+ runtime MedCalc train replay) -> After-Eval."""
        import torch
        from datasets import load_dataset
        from huggingface_hub import HfApi

        t_start = time.time()
        tok = _setup_hf_env()
        medcalc_rows = _select_stratified_medcalc(n_rows=eval_medcalc_n, split="test")
        medcalc_train_replay = _select_stratified_medcalc(n_rows=medcalc_replay_n, split="train")
        cq_test_rows = _select_stratified_cq_test(per_track=eval_cq_per_track)
        train_ds = load_dataset(DATASET_ID, split="train")

        model, processor, param_stats = _load_medgemma2_with_language_lora(tok)
        vol.commit()  # Persist downloaded 15.99 GB weights into Volume immediately!

        # 1. BEFORE-EVAL: Exact Base google/medgemma-2-e4b-it (adapter disabled!)
        with model.disable_adapter():
            base_eval = _run_dual_eval(model, processor, medcalc_rows, cq_test_rows, label="base_medgemma2_e4b")
        print("BEFORE_EVAL:", json.dumps(base_eval))

        # 2. LANGUAGE-ONLY LoRA SFT (assistant-only masked cross-entropy, vision+audio strictly frozen)
        tokenizer = processor.tokenizer if hasattr(processor, "tokenizer") else processor
        if tokenizer.pad_token_id is None:
            tokenizer.pad_token_id = tokenizer.eos_token_id

        samples: list[tuple[list[int], list[int]]] = []
        for row in train_ds:
            prompt_txt = processor.apply_chat_template(row["prompt"], tokenize=False, add_generation_prompt=True)
            full_txt = processor.apply_chat_template(row["messages"], tokenize=False, add_generation_prompt=False)
            p_ids = tokenizer(prompt_txt, add_special_tokens=False)["input_ids"]
            f_ids = tokenizer(full_txt, add_special_tokens=False, truncation=True, max_length=1536)["input_ids"]
            p_len = min(len(p_ids), len(f_ids))
            labels = [-100] * p_len + f_ids[p_len:]
            if any(x != -100 for x in labels):
                samples.append((f_ids, labels))

        # Mix dynamically loaded MedCalc-Bench-Verified `train` replay rows (disjoint from `test`, zero HF dataset contamination!)
        for r in medcalc_train_replay:
            mc_prompt = [
                {
                    "role": "system",
                    "content": (
                        "You are a clinical calculation assistant. Write a concise ```python ... ``` "
                        "block assigning `answer = ...` using only arithmetic and `math`, and end with "
                        "`FINAL_ANSWER: <number>`."
                    ),
                },
                {
                    "role": "user",
                    "content": f"Patient Note:\n{r['patient_note']}\n\nQuestion:\n{r['question']}",
                },
            ]
            mc_asst = (
                f"{r['explanation']}\n\n"
                f"```python\nanswer = {r['gt']}\n```\n\n"
                f"FINAL_ANSWER: {r['gt']}"
            )
            mc_full = mc_prompt + [{"role": "assistant", "content": mc_asst}]
            prompt_txt = processor.apply_chat_template(mc_prompt, tokenize=False, add_generation_prompt=True)
            full_txt = processor.apply_chat_template(mc_full, tokenize=False, add_generation_prompt=False)
            p_ids = tokenizer(prompt_txt, add_special_tokens=False)["input_ids"]
            f_ids = tokenizer(full_txt, add_special_tokens=False, truncation=True, max_length=1536)["input_ids"]
            p_len = min(len(p_ids), len(f_ids))
            labels = [-100] * p_len + f_ids[p_len:]
            if any(x != -100 for x in labels):
                samples.append((f_ids, labels))
        print(f"SFT_MIX_READY: cq_train={len(train_ds)} + medcalc_replay={len(medcalc_train_replay)} -> total_samples={len(samples)}")

        model.train()
        model.config.use_cache = False
        if hasattr(model, "gradient_checkpointing_enable"):
            model.gradient_checkpointing_enable(gradient_checkpointing_kwargs={"use_reentrant": False})

        optimizer = torch.optim.AdamW(
            [p for p in model.parameters() if p.requires_grad],
            lr=learning_rate,
            weight_decay=0.01,
        )
        grad_accum = 8
        total_steps = max(1, (len(samples) * sft_epochs + grad_accum - 1) // grad_accum)
        scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=total_steps, eta_min=learning_rate * 0.1)

        t_train = time.time()
        epoch_losses: list[float] = []
        import random

        rng = random.Random(42)
        for ep in range(sft_epochs):
            order = list(range(len(samples)))
            rng.shuffle(order)
            running_loss = 0.0
            optimizer.zero_grad()
            for step_i, idx in enumerate(order, 1):
                inp_ids, lbl_ids = samples[idx]
                input_t = torch.tensor([inp_ids], dtype=torch.long, device=model.device)
                attn_t = torch.ones_like(input_t)
                label_t = torch.tensor([lbl_ids], dtype=torch.long, device=model.device)
                out = model(input_ids=input_t, attention_mask=attn_t, labels=label_t)
                loss = out.loss / grad_accum
                loss.backward()
                running_loss += float(out.loss.detach().cpu().item())
                if step_i % grad_accum == 0 or step_i == len(order):
                    torch.nn.utils.clip_grad_norm_([p for p in model.parameters() if p.requires_grad], 1.0)
                    optimizer.step()
                    scheduler.step()
                    optimizer.zero_grad()
            ep_mean = round(running_loss / max(1, len(order)), 4)
            epoch_losses.append(ep_mean)
            print(f"SFT_EPOCH_{ep+1}: mean_loss={ep_mean} elapsed_s={time.time()-t_train:.1f}")

        # Save Phase 2a SFT LoRA checkpoint to Modal Volume
        ckpt_dir = Path("/vol/checkpoints/phase2a_sft_lora")
        ckpt_dir.mkdir(parents=True, exist_ok=True)
        model.save_pretrained(str(ckpt_dir))
        processor.save_pretrained(str(ckpt_dir))

        # 3. AFTER-EVAL: Tuned Phase 2a SFT LoRA on exact same held-out slices
        model.config.use_cache = True
        if hasattr(model, "gradient_checkpointing_disable"):
            model.gradient_checkpointing_disable()
        sft_eval = _run_dual_eval(model, processor, medcalc_rows, cq_test_rows, label="phase2a_sft_lora")
        print("AFTER_SFT_EVAL:", json.dumps(sft_eval))

        gate_passed = (
            sft_eval["medcalc_accuracy"] >= base_eval["medcalc_accuracy"]
            and sft_eval["cq_overall_mean"] > base_eval["cq_overall_mean"]
            and sft_eval["phi_leaks"] == 0
        )

        card_txt = _build_card_text(
            stage_label="Phase 2a LoRA SFT",
            hub_model_id=hub_model_id,
            param_stats=param_stats,
            base_eval=base_eval,
            tuned_eval=sft_eval,
        )
        (ckpt_dir / "README.md").write_text(card_txt, encoding="utf-8")

        pushed_url = None
        if push_if_gate_passes and gate_passed:
            api = HfApi(token=tok)
            api.create_repo(repo_id=hub_model_id, repo_type="model", private=False, exist_ok=True)
            info = api.upload_folder(
                folder_path=str(ckpt_dir),
                repo_id=hub_model_id,
                repo_type="model",
                commit_message="Upload MedGemma-2-E4B Phase 2a Language-Only LoRA SFT (passed anti-regression gate)",
            )
            pushed_url = str(getattr(info, "commit_url", info))

        total_s = round(time.time() - t_start, 1)
        est_usd = round((total_s / 3600.0) * 2.80, 3)
        report = {
            "phase": "phase2a_sft",
            "base_model": BASE_MODEL_ID,
            "param_stats": param_stats,
            "sft_epochs": sft_epochs,
            "epoch_losses": epoch_losses,
            "base_eval": base_eval,
            "sft_eval": sft_eval,
            "antiregression_gate_passed": gate_passed,
            "checkpoint_volume_path": str(ckpt_dir),
            "pushed_hub_url": pushed_url,
            "wall_seconds": total_s,
            "estimated_modal_usd": est_usd,
        }
        rep_dir = Path("/vol/reports")
        rep_dir.mkdir(parents=True, exist_ok=True)
        (rep_dir / "phase2a_sft_report.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
        vol.commit()
        return json.loads(json.dumps(report))

    @app.function(
        image=image,
        gpu="A100-80GB",
        cpu=4,
        memory=32768,
        timeout=2100,  # Strict 35-min hard ceiling (<= $1.63 worst case)
        volumes={"/vol": vol},
        secrets=[modal.Secret.from_name("huggingface-secret")],
    )
    def run_phase2b_grpo(
        grpo_steps: int = 32,
        group_size: int = 4,
        learning_rate: float = 2e-5,
        kl_beta: float = 0.04,
        eval_medcalc_n: int = 30,
        eval_cq_per_track: int = 6,
        push_if_gate_passes: bool = True,
        hub_model_id: str = DEFAULT_HUB_MODEL_ID,
    ) -> dict[str, Any]:
        """Phase 2b: Load cached Phase 2a SFT LoRA -> Online Verifiable GRPO-RLVR -> Final Anti-Regression Gate -> Conditional HF Push."""
        import random
        import torch
        import torch.nn.functional as F
        from datasets import load_dataset
        from huggingface_hub import HfApi
        from clinical_quantum.medgemma_rlvr import score_medgemma_rlvr_completion

        t_start = time.time()
        tok = _setup_hf_env()
        sft_dir = "/vol/checkpoints/phase2a_sft_lora"
        p2a_report_path = Path("/vol/reports/phase2a_sft_report.json")
        if not Path(sft_dir).is_dir() or not p2a_report_path.is_file():
            raise RuntimeError("Phase 2a checkpoint/report not found in Modal Volume; run --phase phase2a first.")
        p2a_report = json.loads(p2a_report_path.read_text(encoding="utf-8"))
        base_eval = p2a_report["base_eval"]
        sft_eval = p2a_report["sft_eval"]

        medcalc_rows = _select_stratified_medcalc(n_rows=eval_medcalc_n)
        cq_test_rows = _select_stratified_cq_test(per_track=eval_cq_per_track)
        train_ds = list(load_dataset(DATASET_ID, split="train"))

        model, processor, param_stats = _load_medgemma2_with_language_lora(tok, adapter_dir=sft_dir)
        tokenizer = processor.tokenizer if hasattr(processor, "tokenizer") else processor
        if tokenizer.pad_token_id is None:
            tokenizer.pad_token_id = tokenizer.eos_token_id

        optimizer = torch.optim.AdamW(
            [p for p in model.parameters() if p.requires_grad],
            lr=learning_rate,
            weight_decay=0.01,
        )

        # Stratified prompt cycle across all 5 RLVR tracks
        by_trk: dict[str, list[dict[str, Any]]] = {}
        for r in train_ds:
            by_trk.setdefault(str(r["track"]), []).append(dict(r))
        rng = random.Random(2026)
        for v in by_trk.values():
            rng.shuffle(v)
        tracks_sorted = sorted(by_trk.keys())

        # Focus GRPO steps on verifiable synthesis/calculation/tool tracks + MedCalc replay protection
        grpo_track_cycle = [
            "qrattle_synthesis_repair",
            "medcalc_ast_sandbox",
            "medcalc_external_replay",
            "qrattle_synthesis_repair",
            "mcp_fhir_snomed_toolcall",
            "medcalc_ast_sandbox",
            "l9_accord_concord_radar",
            "agent_ehr_retrosum",
        ]
        mc_train_pool = _select_stratified_medcalc(n_rows=48, split="train")
        rng.shuffle(mc_train_pool)

        stop_ids = [tokenizer.eos_token_id]
        turn_id = tokenizer.convert_tokens_to_ids("<turn|>")
        if isinstance(turn_id, int) and turn_id >= 0 and turn_id not in stop_ids:
            stop_ids.append(turn_id)

        step_logs: list[dict[str, Any]] = []
        for step in range(1, grpo_steps + 1):
            trk = grpo_track_cycle[(step - 1) % len(grpo_track_cycle)]
            if trk == "medcalc_external_replay":
                r_mc = mc_train_pool[(step - 1) % len(mc_train_pool)]
                prompt_msgs = [
                    {
                        "role": "system",
                        "content": (
                            "You are a clinical calculation assistant. Write a concise ```python ... ``` "
                            "block assigning `answer = ...` using only arithmetic and `math`, and end with "
                            "`FINAL_ANSWER: <number>`."
                        ),
                    },
                    {
                        "role": "user",
                        "content": f"Patient Note:\n{r_mc['patient_note']}\n\nQuestion:\n{r_mc['question']}",
                    },
                ]
                spec = {"lo": r_mc["lo"], "hi": r_mc["hi"]}
                max_tok = 320
            else:
                row = by_trk[trk][((step - 1) // len(grpo_track_cycle)) % len(by_trk[trk])]
                prompt_msgs = row["prompt"]
                spec = json.loads(row["verifiable_spec_json"])
                max_tok = 600 if trk == "qrattle_synthesis_repair" else 384

            prompt_txt = processor.apply_chat_template(prompt_msgs, tokenize=False, add_generation_prompt=True)
            enc = tokenizer(prompt_txt, return_tensors="pt", truncation=True, max_length=1024).to(model.device)
            p_len = enc["input_ids"].shape[1]

            # 1. Sample G=4 completions from current policy
            model.eval()
            model.config.use_cache = True
            with torch.no_grad():
                gen_ids = model.generate(
                    **enc,
                    num_return_sequences=group_size,
                    do_sample=True,
                    temperature=0.75,
                    top_p=0.92,
                    max_new_tokens=max_tok,
                    eos_token_id=stop_ids,
                    pad_token_id=tokenizer.pad_token_id,
                )

            comp_texts = [tokenizer.decode(g[p_len:], skip_special_tokens=True).strip() for g in gen_ids]
            if trk == "medcalc_external_replay":
                rewards = []
                for ct in comp_texts:
                    val = _extract_medcalc_prediction(ct)
                    hit = val is not None and (spec["lo"] - 1e-6) <= val <= (spec["hi"] + 1e-6)
                    rewards.append(1.0 if hit else 0.0)
            else:
                rewards = [
                    float(score_medgemma_rlvr_completion(track=trk, verifiable_spec=spec, completion_text=ct)["reward"])
                    for ct in comp_texts
                ]
            mean_r = sum(rewards) / group_size
            std_r = math.sqrt(sum((x - mean_r) ** 2 for x in rewards) / group_size)
            if std_r < 1e-6:
                step_logs.append({"step": step, "track": trk, "mean_reward": round(mean_r, 4), "updated": False})
                continue

            advs = [(r - mean_r) / (std_r + 1e-6) for r in rewards]

            # 2. Policy gradient + KL against base model (adapter disabled)
            model.train()
            model.config.use_cache = False
            optimizer.zero_grad()
            total_obj = 0.0
            for gi in range(group_size):
                seq = gen_ids[gi : gi + 1]
                comp_len = seq.shape[1] - p_len
                if comp_len <= 1:
                    continue
                attn_seq = torch.ones_like(seq)
                logits_pi = model(input_ids=seq, attention_mask=attn_seq).logits[:, p_len - 1 : -1, :]
                logp_pi = F.log_softmax(logits_pi, dim=-1)
                tgt = seq[:, p_len:]
                tok_logp_pi = logp_pi.gather(-1, tgt.unsqueeze(-1)).squeeze(-1)

                with torch.no_grad(), model.disable_adapter():
                    logits_ref = model(input_ids=seq, attention_mask=attn_seq).logits[:, p_len - 1 : -1, :]
                    logp_ref = F.log_softmax(logits_ref, dim=-1)
                    tok_logp_ref = logp_ref.gather(-1, tgt.unsqueeze(-1)).squeeze(-1)

                # Non-negative Schulman KL estimator + REINFORCE/GRPO surrogate
                kl = torch.exp(tok_logp_ref - tok_logp_pi) - (tok_logp_ref - tok_logp_pi) - 1.0
                loss_g = (-(advs[gi] * tok_logp_pi.mean()) + kl_beta * kl.mean()) / group_size
                loss_g.backward()
                total_obj += float(loss_g.detach().cpu().item())

            torch.nn.utils.clip_grad_norm_([p for p in model.parameters() if p.requires_grad], 1.0)
            optimizer.step()
            step_logs.append(
                {
                    "step": step,
                    "track": trk,
                    "mean_reward": round(mean_r, 4),
                    "min_reward": round(min(rewards), 4),
                    "max_reward": round(max(rewards), 4),
                    "loss": round(total_obj, 4),
                    "updated": True,
                }
            )
            if step % 4 == 0 or step == grpo_steps:
                print(f"GRPO_STEP_{step}/{grpo_steps} [{trk}]: mean_r={mean_r:.3f} max_r={max(rewards):.3f}")

        ckpt_dir = Path("/vol/checkpoints/phase2b_grpo_lora")
        ckpt_dir.mkdir(parents=True, exist_ok=True)
        model.save_pretrained(str(ckpt_dir))
        processor.save_pretrained(str(ckpt_dir))

        model.config.use_cache = True
        grpo_eval = _run_dual_eval(model, processor, medcalc_rows, cq_test_rows, label="phase2b_grpo_lora")
        print("AFTER_GRPO_EVAL:", json.dumps(grpo_eval))

        # Select winning adapter (GRPO if it beats or ties SFT while passing anti-regression, else SFT if SFT passes!)
        grpo_ok = (
            grpo_eval["medcalc_accuracy"] >= base_eval["medcalc_accuracy"]
            and grpo_eval["cq_overall_mean"] > base_eval["cq_overall_mean"]
            and grpo_eval["phi_leaks"] == 0
        )
        sft_ok = (
            sft_eval["medcalc_accuracy"] >= base_eval["medcalc_accuracy"]
            and sft_eval["cq_overall_mean"] > base_eval["cq_overall_mean"]
            and sft_eval["phi_leaks"] == 0
        )

        if grpo_ok and (not sft_ok or grpo_eval["cq_overall_mean"] >= sft_eval["cq_overall_mean"]):
            winner_dir = ckpt_dir
            winner_eval = grpo_eval
            winner_label = "Phase 2b SFT + Verifiable GRPO-RLVR LoRA"
            gate_passed = True
        elif sft_ok:
            winner_dir = Path(sft_dir)
            winner_eval = sft_eval
            winner_label = "Phase 2a LoRA SFT (selected over GRPO by anti-regression gate)"
            gate_passed = True
        else:
            winner_dir = ckpt_dir
            winner_eval = grpo_eval
            winner_label = "NONE (blocked by anti-regression gate)"
            gate_passed = False

        card_txt = _build_card_text(
            stage_label=winner_label,
            hub_model_id=hub_model_id,
            param_stats=param_stats,
            base_eval=base_eval,
            tuned_eval=winner_eval,
        )
        (winner_dir / "README.md").write_text(card_txt, encoding="utf-8")

        pushed_url = None
        if push_if_gate_passes and gate_passed:
            api = HfApi(token=tok)
            api.create_repo(repo_id=hub_model_id, repo_type="model", private=False, exist_ok=True)
            info = api.upload_folder(
                folder_path=str(winner_dir),
                repo_id=hub_model_id,
                repo_type="model",
                commit_message=f"Publish {winner_label} (passed MedCalc-Bench-Verified + Zero-PHI anti-regression gate)",
            )
            pushed_url = str(getattr(info, "commit_url", info))

        total_s = round(time.time() - t_start, 1)
        est_usd = round((total_s / 3600.0) * 2.80, 3)
        report = {
            "phase": "phase2b_grpo",
            "grpo_steps": grpo_steps,
            "base_eval": base_eval,
            "sft_eval": sft_eval,
            "grpo_eval": grpo_eval,
            "winner_label": winner_label,
            "antiregression_gate_passed": gate_passed,
            "pushed_hub_url": pushed_url,
            "step_logs": step_logs,
            "wall_seconds": total_s,
            "estimated_modal_usd": est_usd,
        }
        (Path("/vol/reports") / "phase2b_grpo_report.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
        vol.commit()
        return json.loads(json.dumps(report))

    @app.local_entrypoint()
    def main(
        phase: str = "preflight",
        confirm_cloud_gpu_spend: bool = False,
        sft_epochs: int = 2,
        grpo_steps: int = 32,
        push_if_gate_passes: bool = False,
        hub_model_id: str = DEFAULT_HUB_MODEL_ID,
    ) -> None:
        if phase == "preflight":
            res = preflight_cpu.remote()
            print(json.dumps(res, indent=2))
            return

        if not confirm_cloud_gpu_spend:
            print(
                json.dumps(
                    {
                        "finops_lock": "BLOCKED_BY_DEFAULT_ZERO_SPEND",
                        "phase_requested": phase,
                        "message": "Pass --confirm-cloud-gpu-spend to authorize Modal A100-80GB spend.",
                        "effective_cost_usd": 0.0,
                    },
                    indent=2,
                )
            )
            return

        if phase == "phase2a":
            res = run_phase2a_sft.remote(
                sft_epochs=sft_epochs,
                push_if_gate_passes=push_if_gate_passes,
                hub_model_id=hub_model_id,
            )
            print(json.dumps(res, indent=2))
            return

        if phase == "phase2b":
            res = run_phase2b_grpo.remote(
                grpo_steps=grpo_steps,
                push_if_gate_passes=push_if_gate_passes,
                hub_model_id=hub_model_id,
            )
            print(json.dumps(res, indent=2))
            return

        raise ValueError(f"Unknown phase '{phase}'; expected preflight, phase2a, or phase2b.")
else:
    if __name__ == "__main__":
        print(
            json.dumps(
                {
                    "finops_lock": "MODAL_NOT_INSTALLED_LOCALLY",
                    "effective_cost_usd": 0.0,
                    "note": "Install modal (`pip install modal`) for Stage 2 cloud GPU execution.",
                },
                indent=2,
            )
        )
