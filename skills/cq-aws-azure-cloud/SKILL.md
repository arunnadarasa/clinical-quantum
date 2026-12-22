---
name: cq-aws-azure-cloud
description: >-
  Clinical Quantum multi-cloud broker adapter for Amazon Braket (SV1/DM1/TN1 simulators, per-task
  and per-shot FinOps caps) and Microsoft Azure Quantum (free $0.00 Q# FTQC Resource Estimator)
  enforcing OpenMedQ-MW $0.00 default locks, Zero-PHI firewalls, and NHS DCB0129 compliance.
license: Apache-2.0
version: "0.3.0"
compatibility: "agentskills.io (Google Antigravity, OpenClaw, Hermes Agent, OpenCode, Claude Code, Codex, Grok Build)"
metadata:
  category: "qpu-adapter"
  hermes:
    tags: [quantum, aws-braket, azure-quantum, qsharp, finops, resource-estimation, clinical-quantum]
  openclaw:
    category: "qpu-adapter"
---

# Clinical Quantum Multi-Cloud Brokers: Amazon Braket & Azure Quantum (`cq-aws-azure-cloud`)

## Public References
- Amazon Braket docs: `https://docs.aws.amazon.com/braket/`
- Microsoft Azure Quantum & Q# Resource Estimator docs: `https://learn.microsoft.com/en-us/azure/quantum/`

## Clinical Quantum® Guardrails
1. **Free Local Simulation & `$0.00` Q# Resource Estimation First:** Use local `LocalSimulator` (Braket SDK) and Microsoft's free local **Azure Quantum Resource Estimator (`qsharp`)** at `$0.00` before authorizing any cloud simulator (`SV1`/`DM1`/`TN1` per-minute fees!) or cloud QPU per-task/per-shot billing.
2. **Pre-Flight Multi-Vendor FinOps Gate:** Always calculate upfront task + per-shot cost via `MultiVendorFinOpsEstimator` before touching AWS Braket or Azure Quantum workspaces (`allow_paid_qpu = False` default).
3. **NHS Data Sovereignty & Zero-PHI (`H-MEDQ-05`):** Never upload patient records, NHS numbers, or EPR tables into AWS S3 Braket buckets or Azure Quantum storage — run `ClinicianFirewall.assert_zero_pii(...)` locally before any SDK call.
4. **Cross-Check FTQC Sizing:** Compare Azure Q# Resource Estimator physical-qubit counts against `Qualtran`, `PennyLane`, and `Bartiq` (`QREF 0.11`) for vendor-neutral NHS procurement dossiers.
