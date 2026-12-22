"""Clinical Quantum® — Open-Source Clinical Quantum Middleware, Workbench & Academy.

Apache-2.0 licensed reference SDK for clinicians, NHS Chief Clinical Information Officers
(CCIOs), Clinical Safety Officers (CSOs), and quantum scientists.

Trademark Notice: ``Clinical Quantum®`` is a registered UK trademark (UK IPO UK00004139363,
Class 41 — Education & Academy). See ``TRADEMARK.md`` for fork attribution guidelines.
"""
from __future__ import annotations

from clinical_quantum._version import __version__
from clinical_quantum.biotech_radar import (
    ARXIV_2612_07508_27_BIOTECHS,
    ARXIV_2612_07508_OPEN_PROBLEM_DOMAINS,
    QUBIE_DEC22_BENCHMARK_DISPATCHES,
    QuantumBiotechMethod,
    screen_biotech_dispatch_deterministic,
    summarize_biotech_radar,
)
from clinical_quantum.costing import (
    CircuitOperationCounts,
    HQCCostEstimate,
    HQCCostEstimator,
    MultiVendorFinOpsEstimator,
    MultiVendorFinOpsQuote,
    TrustBudgetPolicy,
)
from clinical_quantum.dcb0129 import (
    CANONICAL_AUTHOR_MD,
    CARE_SETTING_PROFILES,
    CSC_QT_CREDIT_NOTICE,
    CSC_QT_FIVE_DOMAINS,
    CSC_QT_URL,
    DCB0129HazardRecord,
    DCB0129SafetyPack,
    build_dcb0129_safety_pack,
)
from clinical_quantum.jev_advisor import (
    PINNED_JEV_MODEL,
    JevVetoDecision,
    apply_monotonic_jev_veto,
    evaluate_biotech_dispatch_with_jev,
    evaluate_pitch_with_jev,
    verify_claim_against_receipt_with_jev,
)
from clinical_quantum.middleware import (
    LEAN4_MIDDLEWARE_THEOREMS,
    AI4QuantumFreezeLock,
    ClinicalQuantumMiddleware,
    MiddlewareCircuitSpec,
    MiddlewareJobRequest,
    QRattleClinicalContract,
    run_middleware_adversarial_self_test,
    split_homogeneous_batches,
)
from clinical_quantum.recipes import (
    TOP_10_CLINICAL_QUANTUM_RECIPES,
    VALID_RECIPE_IDS,
    ClinicalQuantumRecipe,
    run_all_recipes_via_middleware,
    run_recipe_via_middleware,
)
from clinical_quantum.safety import (
    COMPENDIUM_24_SUMMARY,
    NHS_DCB0129_HAZARDS,
    REPLIQA_7_SUMMARY,
    ClinicianFirewall,
    ClinicalCommitGate,
    PHIViolationError,
    WireRouter,
    WireType,
    canonical_sha256,
)
from clinical_quantum.sdk_hygiene_and_qcec import (
    ARCHIVED_OR_DEAD_SDKS,
    RENAMED_QUANTUM_PACKAGES,
    VERIFIED_COMPANION_SDKS,
    audit_sdk_hygiene,
    run_local_qcec_verification_suite,
    summarize_sdk_hygiene_catalog,
    verify_clinical_circuit_equivalence,
)
from clinical_quantum.skqd import run_skqd_dual_regime_suite
from clinical_quantum.terminology import (
    SNOMED_PRESETS,
    FHIRTerminologyClient,
    SNOMEDConcept,
    SNOMEDValueSetSpec,
    snomed_gp_smr_pgx,
    snomed_gp_urgent_triage_amr_memory,
    validate_sctid,
)
from clinical_quantum.triage import evaluate_proposal_triage

__all__ = [
    "__version__",
    "ARCHIVED_OR_DEAD_SDKS",
    "ARXIV_2612_07508_27_BIOTECHS",
    "ARXIV_2612_07508_OPEN_PROBLEM_DOMAINS",
    "CANONICAL_AUTHOR_MD",
    "CARE_SETTING_PROFILES",
    "COMPENDIUM_24_SUMMARY",
    "CSC_QT_CREDIT_NOTICE",
    "CSC_QT_FIVE_DOMAINS",
    "CSC_QT_URL",
    "LEAN4_MIDDLEWARE_THEOREMS",
    "NHS_DCB0129_HAZARDS",
    "PINNED_JEV_MODEL",
    "QUBIE_DEC22_BENCHMARK_DISPATCHES",
    "RENAMED_QUANTUM_PACKAGES",
    "REPLIQA_7_SUMMARY",
    "SNOMED_PRESETS",
    "TOP_10_CLINICAL_QUANTUM_RECIPES",
    "VALID_RECIPE_IDS",
    "VERIFIED_COMPANION_SDKS",
    "AI4QuantumFreezeLock",
    "CircuitOperationCounts",
    "ClinicalCommitGate",
    "ClinicalQuantumMiddleware",
    "ClinicalQuantumRecipe",
    "ClinicianFirewall",
    "DCB0129HazardRecord",
    "DCB0129SafetyPack",
    "FHIRTerminologyClient",
    "HQCCostEstimate",
    "HQCCostEstimator",
    "MultiVendorFinOpsEstimator",
    "MultiVendorFinOpsQuote",
    "JevVetoDecision",
    "MiddlewareCircuitSpec",
    "MiddlewareJobRequest",
    "PHIViolationError",
    "QRattleClinicalContract",
    "QuantumBiotechMethod",
    "SNOMEDConcept",
    "SNOMEDValueSetSpec",
    "TrustBudgetPolicy",
    "WireRouter",
    "WireType",
    "apply_monotonic_jev_veto",
    "audit_sdk_hygiene",
    "build_dcb0129_safety_pack",
    "canonical_sha256",
    "evaluate_biotech_dispatch_with_jev",
    "evaluate_pitch_with_jev",
    "evaluate_proposal_triage",
    "run_all_recipes_via_middleware",
    "run_local_qcec_verification_suite",
    "run_middleware_adversarial_self_test",
    "run_recipe_via_middleware",
    "run_skqd_dual_regime_suite",
    "screen_biotech_dispatch_deterministic",
    "snomed_gp_smr_pgx",
    "snomed_gp_urgent_triage_amr_memory",
    "split_homogeneous_batches",
    "summarize_biotech_radar",
    "summarize_sdk_hygiene_catalog",
    "validate_sctid",
    "verify_claim_against_receipt_with_jev",
    "verify_clinical_circuit_equivalence",
]
