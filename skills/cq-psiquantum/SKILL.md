---
name: cq-psiquantum
description: >-
  Clinical Quantum adapter skill for PsiQuantum Construct / PsiQDK photonic Fusion-Based Quantum
  Computing (FBQC) Active-Volume resource estimation and Bartiq QREF 0.11 symbolic compilation at
  $0.00 locally with strict simulator-only and NHS DCB0129 guardrails.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "ftqc-qre"
  hermes:
    tags: [quantum, psiquantum, fbqc, qref, bartiq, clinical-quantum]
  openclaw:
    category: "ftqc-qre"
---

# Clinical Quantum Adapter: PsiQuantum Construct & QREF (`cq-psiquantum`)

## Public Reference
- Official documentation: `https://docs.construct.psiquantum.com/`

## Clinical Quantum® Guardrails
1. **100% Simulator & QRE Scope:** No live utility-scale photonic clinical QPU exists today; frame all Active-Volume FBQC outputs strictly as 2030+ fault-tolerant resource estimates (`simulation_only = True`, `unconditional_bqp_advantage = False`).
2. **Canonical `QREF 0.11` Portability:** Emit portable symbolic `QREF` / `Bartiq` resource graphs so NHS/biopharma co-design avoids single-vendor lock-in and cross-checks against `Qualtran` and `PennyLane`.
3. **Code-Distance Safety Check:** Verify required QEC distance (`d_req >= 21–29` for 1,000+ logical qubits) rather than assuming naive low-distance (`d=11`) logical error rates (see Recipe `R8`).
4. **Zero-PHI & FinOps:** Run 100% offline locally at `$0.00` on public active-space chemistry benchmarks only.
