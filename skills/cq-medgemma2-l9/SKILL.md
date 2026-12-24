---
name: cq-medgemma2-l9
description: >-
  Zero-code Layer-9 Clinical Cognition Governance (Clinical ACCORD, Monotonic CONCORD,
  ClinicalRADAR, 3-Tier IoC Disposition), Google HAI-DEF MedGemma 2 + Q-Rattle Dual-Verifier
  RLVR, Capabilities of Gemini 4 in Medicine (Dec 2026) 4-rung evidence ladder & Independent
  Critic auditing, and Adapter-Routed Gemma 4 deployment for NHS primary/secondary care MDT
  and quantum-scientist multi-agent loops.
license: Apache-2.0
version: "2.0.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "clinical-governance"
  hermes:
    tags: [clinical-quantum, medgemma2, gemma4, q-rattle, accord, concord, radar, ioc, rlvr, grpo, nhs-dcb0129, zero-phi]
  openclaw:
    category: "clinical-governance"
---

# `cq-medgemma2-l9` (`v2.0.0`) — Layer-9 Clinical Cognition, MedGemma 2 × Q-Rattle & Gemini 4 in Medicine Guardrails

## Purpose

Prevents **silent multi-agent cognitive failures** across NHS clinicians (`MedGemma 2`), quantum
scientists (`Q-Rattle 2.3` / `Gate G4`), and Clinical Safety Officers (`NHS DCB0129`) using
zero-dependency Layer-9 protocols inspired by Cisco Outshift's Apache-2.0 Internet of Cognition
(`ioc-project`), machine-checked Lean 4 monotonic safety proofs (`formal/ClinicalCognitionL9.lean`),
and empirical lessons from *Capabilities of Gemini 4 in Medicine* (Dec 22, 2026) plus live
`google/medgemma-2-e4b-it` Modal `A100-80GB` anti-regression experiments.

## Non-Negotiable Clinical Safety, Evidence-Ladder & HAI-DEF Locks

1. **4-Rung Clinical Evidence Ladder & Last-Mile Reliability Cliff (*Capabilities of Gemini 4 in Medicine*, Dec 2026):**
   - Distinguish **Rung 1** (controlled benchmarks), **Rung 2** (multi-agent Orchestrator + Independent Critic + deterministic Python/MCP tools: `+6.6–9.3` pts overall, `+13.9–21.5` pts on flawed premises, `+11.4–13.7` pts on rendered 12-lead ECGs via Python pixel-ruler measurement at `5–9×` token cost suited to asynchronous MDTs/tumor boards, not synchronous bedside triage), **Rung 3** (real-world partner evaluations catching hold-and-resume omissions such as lithium restart steps, cross-assay drug-screen overprediction, and GWAS/MR underflow/allele-swap defects), and **Rung 4** (prospective clinician-in-the-loop trials — still mandatory before live clinical deployment).
   - Account for the **last-mile reliability cliff**: `90–92%` individual-criterion accuracy compounds down to `23.3%–55.6%` strict `pass@1` across multi-step clinical workflows — hence mandatory deterministic verification (`medcalc_ast_verify`, `q-rattlec`, `MonotonicCONCORD`) over prose-only LLM checks.
2. **Pre-Execution `ClinicalACCORD` Charter:** Before starting any multi-agent NHS clinical-quantum
   loop, lock participants (`>= 2`), Verhoeff-valid `SNOMED CT` terms, `zero_phi_locked = True`,
   `dcb0129_hazards_open = True`, `max_cost_usd = 0.0`, declared `Gate G4` classical comparator,
   and bounded rounds (`1 <= max_rounds <= 4`).
3. **Strictly Monotonic `MonotonicCONCORD` Reconciliation:** Even a 3-to-1 majority vote can
   **NEVER** override a single CSO `DCB0129`, `Zero-PHI`, `Q-Rattle E001–E025`, `MedCalc` safety,
   or `ClinicalRADAR` veto (`BLOCK_SAFETY_VETO`).
4. **`ClinicalRADAR` Rogue Detection (`RADAR-01`..`RADAR-05`):** Automatically blocks silent PHI
   leakage, unilateral DCB0129 closure, unconditional BQP hype / Gate G4 suppression, unverified
   prose drug-dose guessing (bypassing `medcalc_ast_verify`), and sycophantic veto-override attempts.
5. **MedGemma 2 (`Gemma4ForConditionalGeneration`) & Adapter-Routed Deployment Rule:**
   - Execute all drug dosing equations (`CrCl`, `Calvert Carboplatin`, `Mosteller BSA`, `QTcF`,
     `CKD-EPI 2021`, `Corrected Calcium`, `IBW`, `CHA2DS2-VASc`) strictly via `medcalc_ast_verify`
     (supporting safe `ast.If`/`ast.AugAssign` and benign `import math` while blocking `os`/`sys`/I/O).
   - Load `google/medgemma-2-e4b-it` (`15.99 GB` `bf16`) via `AutoModelForMultimodalLM` + `AutoProcessor`
     (`pillow`, `torchvision`, `soundfile`, `librosa` required even for text-only tasks), enforce
     explicit `<turn|>` EOS stop tokens, and anchor LoRA strictly to
     `r".*language_model\.layers\.\d+\.self_attn\.(q_proj|k_proj|v_proj|o_proj)$"` so all
     **`478,087,456` `MedSigLIP` vision + audio parameters remain 100% frozen (`0` trainable)**.
   - Enforce `tuned_medcalc >= base_medcalc` on OOD `nsk7153/MedCalc-Bench-Verified`: per sealed
     `v132_medgemma2_stage2_antiregression_receipt.json`, always-on fine-tuning achieved a **`29.6×`
     Clinical Quantum lift** (`0.0283 → 0.8370`) yet lost `-2` to `-3` OOD MedCalc items, so default
     to **Adapter-Routed deployment** (`model.disable_adapter()` for general clinical calculators vs
     `model.enable_adapter()` for Q-Rattle/L9 tasks).
   - Derivative MedGemma 2 weights inherit Google's **HAI-DEF Terms of Use** (`simulation_only = True`).

## CLI & MCP Quickstart (`$0.00` Offline)

```bash
# Run 12-scenario MAS-Lab L9 overlay ablation (ACCORD + Monotonic CONCORD + ClinicalRADAR)
clinical-quantum cognition-l9

# Verify 600-example 5-track Apache-2.0 MedGemma 2 + Q-Rattle RLVR dataset
clinical-quantum medgemma-rlvr

# Start 8-tool zero-dep stdio MCP server (includes medcalc_ast_verify & ioc_cognition_evaluate)
clinical-quantum mcp
```
