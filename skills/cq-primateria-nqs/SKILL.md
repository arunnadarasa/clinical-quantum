---
name: cq-primateria-nqs
description: >-
  Clinical Quantum® Wire.C Bet 4 -> Bet 5 adapter skill for Primateria first-principles neural
  quantum chemistry (P2, SATE arXiv:2611.12002 spin-adapted neural wavefunctions with ECPs,
  WavefunctionBench Orbformer, and CC-BY-4.0 MBGF-Net 3d open-shell G0W0 transition-metal
  datasets). Enforces Gate G4 classical-first triage across NHS metalloenzymes (CYP2C19,
  CYP2C9, CISD1 [2Fe-2S] 7P0O, NDM-1 di-Zn, IDH1 Mn2+), chemical-accuracy honesty (<1.594 mHa),
  Zero-PHI (H-MEDQ-05), official CPIC PGx vetoes, and NHS DCB0129 6/6 OPEN invariants.
license: Apache-2.0
compatibility: "Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, OpenAI Codex, Grok Build (agentskills.io)"
metadata:
  clinical_quantum:
    category: bio-ai-neural-physics
    default_cost_usd: "0.00"
    zero_phi: "true"
---

# Primateria Bet 4 → Bet 5 Neural Quantum Chemistry Adapter (`cq-primateria-nqs`)

Clean, zero-PII, Apache-2.0 adapter skill grounding **first-principles GPU neural physics ("Bet 4": Primateria `P2`, `SATE` `arXiv:2611.12002`, `WavefunctionBench`, and `CC-BY-4.0` `primateria/mbgfnet-open-shell-3d-gw-dataset`)** inside **Gate G4 classical-spoiler triage** and **"Bet 5: Clinical-Safety-Verified Physics"** for NHS metalloenzyme translation.

## Non-Negotiable Safety, Gate G4 & Epistemic Guardrails

1. **Empirical `1,240`-Complex Baseline (`CC-BY-4.0`, `$0.00` Offline Recompute):**
   - Across all `1,240` converged open-shell 3d complexes (`Mn, Co, V, Fe, Cr, Ni, Ti, Cu, Zn`), **`358/1,240 (28.87%)`** show spin contamination $|\Delta\langle S^2\rangle| \ge 0.10$, **`124/1,240 (10.00%)`** exhibit severe spin-symmetry breaking ($|\Delta\langle S^2\rangle| \ge 0.50$), and **`84` broken-symmetry singlets (`mult=1`)** show median $|\Delta\langle S^2\rangle| = 0.567$.
   - Single-reference `UKS-PBE0` misses `G0W0` gaps by **`2.60 eV` (`60.0 kcal/mol`)** $\alpha$ / **`2.64 eV` (`61.0 kcal/mol`)** $\beta$ (`306.0` GW wall hours total). A deterministic zero-leakage Ridge baseline reaches `0.269 eV` (`6.20 kcal/mol`) ID and `0.354 eV` (`8.16 kcal/mol`) unseen-metal OOD (`Co, Ni`) — still **`8.1×–8.2×` above** the `1.0 kcal/mol` (`1.594 mHa`) chemical-accuracy bar.
2. **3-Tier Clinical Metalloenzyme Triage (`Gate G4` Classical-First):**
   - **Tier 1 (`WIRE_C_CLASSICAL_ONLY`):** Closed-shell / `d10` non-covalent pockets (e.g., `NDM-1` non-covalent `Zn²⁺`, $|\Delta\langle S^2\rangle| < 0.05$) stay on classical DFT / Boltz-2 (`MIT`) / SciPy MILP.
   - **Tier 2 (`WIRE_C_CLASSICAL_ONLY` — Bet 4 NQS/GW Gate G4 Spoiler):** Mononuclear open-shell 3d or reactive sites (`centers == 1`, $|\Delta\langle S^2\rangle| < 0.50$, e.g., `IDH1 R132H Mn²⁺`) MUST benchmark classical GPU spin-adapted NQS (`SATE`/`P2`) & `MBGF-Net G0W0` before any QPU spend.
   - **Tier 3 (`WIRE_Q_FTQC_TARGET` + Bet 5 Clinical Safety):** Polynuclear open-shell clusters (`CISD1 [2Fe-2S] 7P0O`) or severe spin-symmetry breaking ($|\Delta\langle S^2\rangle| \ge 0.50$, e.g., `CYP2C19`/`CYP2C9` Fe(IV)=O Compound I) require classical `DMRG`/`SHCI` + NQS baselines first and wrap every candidate in Bet 5 **official 5-gene CPIC PGx**, **Verhoeff SNOMED CT**, **pure-AST MedCalc**, and **`6/6` OPEN NHS DCB0129** governance.
3. **Honest Benchmark Boundaries & Provenance Separation:**
   - Never conflate local bundled recomputations (`DETERMINISTIC_EXCERPT_RECHECK`) with published paper benchmarks (`PUBLISHED_LITERATURE_BENCHMARK`: `SATE` `~3–5.6 kcal/mol` RMSE on `CrH`/`CuH`/`CrF`; `WavefunctionBench` `3/9` passed, `0/6` harder transition metals).
   - Hard locks: `unconditional_bqp_advantage = False`, `simulation_only = True`, `phi_present = False` (`H-MEDQ-05`), and all `6/6` NHS DCB0129 hazards strictly **OPEN** under GMC/GPhC clinician and CSO sign-off authority.

## Quick CLI Commands (`$0.00` Offline)

```bash
# Audit all 1,240 CC-BY-4.0 open-shell 3d complexes + 5 NHS metalloenzymes
clinical-quantum metalloenzyme-nqs

# Triage a single zero-PHI clinical metalloenzyme target
clinical-quantum metalloenzyme-nqs --triage \
  --target "CYP2C19 Heme Fe(IV)=O" --metal Fe --centers 1 --delta-s2 0.82 --covalent \
  --cpic-gene CYP2C19 --cpic-drug Clopidogrel --cpic-phenotype "*2/*2" --sctid 386952008
```
