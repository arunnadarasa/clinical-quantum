---
name: Clinical Safety Edge Case or Bug Report
about: Report a Zero-PHI bypass, CPIC/SNOMED/DCB0129 safety issue, or software bug (ZERO PHI ONLY)
title: "[SAFETY/BUG]: "
labels: bug
---

> **ZERO-PHI MANDATE (`H-MEDQ-05`):** NEVER include real patient data, NHS numbers, postcodes, dates of birth, hospital MRNs, or identifiable clinical cases in GitHub issues. Use synthetic or public de-identified inputs only.

### Summary of Issue
Describe the safety edge case, incorrect clinical disposition, or software bug clearly.

### Exact Reproduction Command / Input (Zero-PHI)
```bash
# Example:
clinical-quantum rung3 --cpic-gene CYP2C19 --cpic-phenotype "*1/*22" --cpic-drug Clopidogrel
```

### Expected vs Actual Behaviour
- **Expected:**
- **Actual:**

### Environment
- `clinical-quantum` version (`clinical-quantum info`):
- Python version & OS:
- Optional extras installed (`[verify]`, `[jev]`, Rust `cargo`, Lean 4):
