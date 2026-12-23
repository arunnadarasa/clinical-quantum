#!/usr/bin/env python3
"""Stage 2 Modal Serverless GPU Launcher: MedGemma-2-E4B LoRA + Verifiable GRPO-RLVR.

Strict FinOps Lock:
  - Running without `--confirm-cloud-gpu-spend` prints the validated dry-run plan at $0.00 and exits.
  - Requires prior acceptance of Google's HAI-DEF Terms of Use on `google/medgemma-2-e4b-it`
    and a Modal secret named `huggingface-secret` containing `HF_TOKEN`.

Usage (when ready for Stage 2):
  modal run scripts/train_medgemma2_grpo_modal.py --confirm-cloud-gpu-spend
"""
from __future__ import annotations

import json
import subprocess
import sys

try:
    import modal
except ImportError:  # pragma: no cover - optional cloud runner dependency
    modal = None


APP_NAME = "clinical-quantum-medgemma2-grpo-stage2"

if modal is not None:
    app = modal.App(APP_NAME)
    image = (
        modal.Image.debian_slim(python_version="3.11")
        .apt_install("git")
        .pip_install(
            "torch>=2.5.0",
            "transformers>=4.51.0",
            "trl>=0.16.0",
            "peft>=0.14.0",
            "datasets>=3.0.0",
            "accelerate>=1.0.0",
            "huggingface_hub>=0.28.0",
            "trackio>=0.2.0",
            "git+https://github.com/arunnadarasa/clinical-quantum.git",
        )
    )

    @app.function(
        image=image,
        gpu="A100-80GB",
        timeout=10800,
        secrets=[modal.Secret.from_name("huggingface-secret")],
    )
    def run_stage2_grpo_on_modal(
        hub_model_id: str = "socialprescribing/medgemma-2-e4b-clinical-quantum-qrattle-lora",
        grpo_steps: int = 120,
    ) -> dict[str, object]:
        cmd = [
            sys.executable,
            "-m",
            "pip",
            "show",
            "clinical-quantum",
        ]
        subprocess.run(cmd, check=True)
        # Execute exact same PEP-723 trainer script inside Modal container
        from urllib.request import urlopen

        url = "https://raw.githubusercontent.com/arunnadarasa/clinical-quantum/main/scripts/train_medgemma2_grpo_hf_jobs.py"
        script_src = urlopen(url, timeout=30).read().decode("utf-8")
        with open("/tmp/train_medgemma2_grpo_hf_jobs.py", "w", encoding="utf-8") as fh:
            fh.write(script_src)
        subprocess.run(
            [
                sys.executable,
                "/tmp/train_medgemma2_grpo_hf_jobs.py",
                "--hub-model-id",
                hub_model_id,
                "--grpo-steps",
                str(grpo_steps),
            ],
            check=True,
        )
        return {"status": "completed", "hub_model_id": hub_model_id, "grpo_steps": grpo_steps}

    @app.local_entrypoint()
    def main(
        confirm_cloud_gpu_spend: bool = False,
        hub_model_id: str = "socialprescribing/medgemma-2-e4b-clinical-quantum-qrattle-lora",
        grpo_steps: int = 120,
    ) -> None:
        if not confirm_cloud_gpu_spend:
            print(
                json.dumps(
                    {
                        "finops_lock": "BLOCKED_BY_DEFAULT_ZERO_SPEND",
                        "message": "Pass --confirm-cloud-gpu-spend after accepting HAI-DEF gate on google/medgemma-2-e4b-it.",
                        "target_gpu": "A100-80GB",
                        "hub_model_id": hub_model_id,
                        "grpo_steps": grpo_steps,
                        "effective_cost_usd": 0.0,
                    },
                    indent=2,
                )
            )
            return
        res = run_stage2_grpo_on_modal.remote(hub_model_id=hub_model_id, grpo_steps=grpo_steps)
        print(json.dumps(res, indent=2))
else:
    if __name__ == "__main__":
        print(
            json.dumps(
                {
                    "finops_lock": "MODAL_NOT_INSTALLED_LOCALLY",
                    "effective_cost_usd": 0.0,
                    "note": "Install modal (`pip install modal`) when ready for Stage 2 cloud GPU execution.",
                },
                indent=2,
            )
        )
