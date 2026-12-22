# Security & Clinical Safety Policy (`Zero-PHI` & `NHS DCB0129`)

## Non-Negotiable Clinical Safety Boundary
1. **Not a Medical Device (SaMD):** `clinical-quantum` (`OpenMedQ-MW`) is an open-source research, governance, and educational framework (`simulation_only = True`, `unconditional_bqp_advantage = False`). It must **never** be used for autonomous diagnosis, prescribing, dosing, or direct patient care.
2. **All `6/6` NHS DCB0129 Hazards Remain OPEN:** Any clinical translation requires a formal local NHS `DCB0160` Clinical Safety Case signed off by a named Clinical Safety Officer (CSO), Caldicott Guardian, and GMC/GPhC registered clinical lead.
3. **Zero-PHI Hard Lock (`H-MEDQ-05`):** **Never** paste patient names, NHS numbers, dates of birth, postcodes, or real EHR records into GitHub Issues, PRs, CLI commands, or optional API calls. `ClinicianFirewall.assert_zero_pii(...)` runs locally in Python + Rust before any outbound network byte.

## Reporting a Vulnerability or Safety Defect
Please report security vulnerabilities, Zero-PHI bypasses, FinOps gate regressions, or formal verification bugs privately via GitHub Security Advisories on `arunnadarasa/clinical-quantum` rather than opening a public issue with exploit details.
