"""Standardized Verification Provenance, Execution-Mode & Cost-Basis Metadata (`v1.6.0`).

Separates four distinct classes of verification output so replaying a previously sealed JSON
receipt is NEVER conflated with freshly executing an external experiment:
  1. `LIVE_EXECUTED`: Freshly executed analysis in the current Python/Rust process.
  2. `DETERMINISTIC_EXCERPT_RECHECK`: Deterministic check over bundled excerpts/rules shipped inside the package.
  3. `RECALCULATED_FROM_SAVED_OUTPUTS`: Deterministic recalculation/aggregation over saved metrics.
  4. `REPLAYED_SEALED_RECEIPT`: Display of a previously recorded SHA-256 receipt without re-running the original experiment.
"""
from __future__ import annotations

from typing import Any

VALID_EXECUTION_MODES = frozenset(
    {
        "LIVE_EXECUTED",
        "DETERMINISTIC_EXCERPT_RECHECK",
        "RECALCULATED_FROM_SAVED_OUTPUTS",
        "REPLAYED_SEALED_RECEIPT",
    }
)


def make_verification_provenance(
    *,
    execution_mode: str,
    producing_command: str,
    dependencies: list[str] | tuple[str, ...],
    input_provenance: str,
    settings: dict[str, Any],
    actual_execution_path: str,
    verification_boundary: str,
    cost_basis_usd: float = 0.0,
) -> dict[str, Any]:
    """Build a uniform provenance metadata envelope for any verification command or receipt."""
    if execution_mode not in VALID_EXECUTION_MODES:
        raise ValueError(f"Invalid execution_mode {execution_mode!r}; expected one of {sorted(VALID_EXECUTION_MODES)}")
    return {
        "execution_mode": execution_mode,
        "producing_command": producing_command,
        "dependencies": list(dependencies),
        "input_provenance": input_provenance,
        "settings": dict(settings),
        "actual_execution_path": actual_execution_path,
        "verification_boundary": verification_boundary,
        "cost_basis_usd": round(float(cost_basis_usd), 4),
    }


def build_cost_and_data_disclosure() -> dict[str, Any]:
    """Canonical project-wide cost-basis and data-provenance disclosure (Findings #7 & #8)."""
    return {
        "local_offline_checks_cost_usd": 0.0,
        "local_offline_checks_scope": (
            "All CLI checks, pytest suites, Rust qrattlec/middleware kernels, Lean 4 proofs, "
            "simulator/biophysical forward models, and the browser workbench run locally at $0.00."
        ),
        "paid_cloud_gpu_training_cost_usd": 4.42,
        "paid_cloud_gpu_training_scope": (
            "Five separate Stage 2 MedGemma-2-E4B LoRA/GRPO experiments on Modal A100-80GB "
            "(total ~$4.42 USD, recorded in src/clinical_quantum/data/v132_medgemma2_stage2_antiregression_receipt.json). "
            "0/5 runs passed the external MedCalc-Bench-Verified anti-regression release gate "
            "(23.3% base vs 13.3-16.7% always-on LoRA), so public weight promotion was intentionally blocked."
        ),
        "project_total_is_zero_cost": False,
        "data_provenance": {
            "identifiable_patient_data_used": False,
            "live_nhs_patient_systems_accessed": False,
            "public_deidentified_biomedical_recordings_used": True,
            "public_datasets": [
                "OpenNeuro ds005107 (CC0, public de-identified human OPM-MEG research recording)",
                "OpenNeuro ds009191 (CC0, public de-identified human TD-fNIRS BIDS metadata)",
                "PhysioNet PTB-XL v1.0.3 (CC-BY 4.0, 40 public de-identified 12-lead ECG recordings)",
                "Official CPIC REST API v1 (CC0, pharmacogenomic clinical guidelines & diplotype tables)",
                "nsk7153/MedCalc-Bench-Verified (CC-BY-SA-4.0, dynamic runtime eval only; zero rows bundled)",
            ],
        },
        "epistemic_locks": {
            "quantum_advantage_demonstrated": False,
            "unconditional_bqp_advantage": False,
            "medical_device_or_clinical_validation": False,
            "simulation_only": True,
            "phi_present": False,
            "nhs_dcb0129_hazards_open": 6,
        },
    }
