"""Unified Clinician & CCIO Proposal Triage Engine.

Combines every deterministic governance gate in Clinical Quantum:
  1. Zero-PHI Firewall (H-MEDQ-05)
  2. SafeCQ P09 Anti-QRAM Wire Router (Compendium-24 + REPLIQA)
  3. Dec 2026 Dead / Archived SDK Supply-Chain Quarantine
  4. SNOMED CT Verhoeff Check-Digit Validation (when SCTIDs supplied)
  5. Optional Monotonic Veto-Only TypeSafe Jev (`jev-1.16.0 LTSafe`, disabled by default)
  6. NHS DCB0129 Clinical Safety Pack (all 6/6 hazards strictly OPEN)
"""
from __future__ import annotations

from typing import Any

from clinical_quantum._version import __version__
from clinical_quantum.dcb0129 import build_dcb0129_safety_pack
from clinical_quantum.jev_advisor import evaluate_pitch_with_jev
from clinical_quantum.safety import ClinicianFirewall, PHIViolationError, WireRouter, canonical_sha256
from clinical_quantum.sdk_hygiene_and_qcec import audit_sdk_hygiene
from clinical_quantum.terminology import validate_sctid


def evaluate_proposal_triage(
    *,
    proposal_title: str,
    pitch_text: str,
    host_trust: str = "GP Practice / PCN / NHS Foundation Trust / ICB (Template)",
    care_setting: str = "acute_hospital_trust",
    declared_sdks: tuple[str, ...] | list[str] = (),
    snomed_codes: tuple[str, ...] | list[str] = (),
    enable_jev: bool = False,
    jev_base_url: str | None = None,
) -> dict[str, Any]:
    """Run zero-PHI deterministic CCIO triage + optional fail-closed veto-only Jev screening."""
    combined = f"{proposal_title} — {pitch_text}".strip()

    # 1. Zero-PHI Firewall FIRST (before any routing or outbound network call)
    try:
        ClinicianFirewall.assert_zero_pii(
            {
                "proposal_title": proposal_title,
                "pitch_text": pitch_text,
                "host_trust": host_trust,
                "declared_sdks": list(declared_sdks),
                "snomed_codes": list(snomed_codes),
            }
        )
    except PHIViolationError as exc:
        out = {
            "version": __version__,
            "verdict": "REJECTED_H_MEDQ_05_PHI_DETECTED",
            "allowed_to_proceed": False,
            "assigned_wire": "BLOCKED_H_MEDQ_05_PHI",
            "blocking_reasons": [str(exc)],
            "unconditional_bqp_advantage": False,
            "simulation_only": True,
            "phi_present": True,
            "all_6_nhs_dcb0129_hazards_open": True,
        }
        out["triage_sha256"] = canonical_sha256(out)
        return out

    # 2. SafeCQ P09 Wire Routing
    routing = WireRouter.route(combined)
    wire_str = routing.assigned_wire.value if hasattr(routing.assigned_wire, "value") else str(routing.assigned_wire)

    # 3. Dec 2026 Dead / Archived SDK Quarantine
    sdk_audit = audit_sdk_hygiene(declared_sdks=tuple(declared_sdks), free_text=combined)

    # 4. SNOMED CT Verhoeff check-digit validation
    invalid_sctids = [str(c).strip() for c in snomed_codes if str(c).strip() and not validate_sctid(str(c))]
    valid_sctids = [str(c).strip() for c in snomed_codes if str(c).strip() and validate_sctid(str(c))]

    blocking_reasons: list[str] = []
    low_combined = combined.lower()
    unverified_pqc_hits = [
        tok for tok in WireRouter._UNVERIFIED_CRYPTO_PQC_TERMS if tok in low_combined
    ]
    if routing.p09_anti_qram_triggered:
        blocking_reasons.append(f"SafeCQ P09 / Gate G4 REDIRECT: {routing.rationale}")
    if unverified_pqc_hits:
        blocking_reasons.append(
            f"PQC-HYGIENE-BLOCK: Unverified pre-mainnet crypto PQC detected ({unverified_pqc_hits}). "
            "NHS GP/Hospital PQC MUST use audited NIST FIPS 203/204/205 (ML-KEM/ML-DSA/SLH-DSA) & UK NCSC standards."
        )
    if not sdk_audit["sdk_hygiene_passed"]:
        blocking_reasons.extend(sdk_audit["blocking_reasons"])
    if invalid_sctids:
        blocking_reasons.append(
            f"SNOMED-VERHOEFF-BLOCK: Invalid/hallucinated SCTID check digit(s): {invalid_sctids}"
        )

    deterministic_allowed = len(blocking_reasons) == 0

    # 5. Strictly Opt-In Monotonic Veto-Only Jev Check (default False)
    jev_dec = evaluate_pitch_with_jev(
        proposal_title=proposal_title,
        pitch_text=pitch_text,
        deterministic_allowed=deterministic_allowed,
        deterministic_wire=wire_str,
        enable_jev=enable_jev,
        base_url=jev_base_url,
    )
    if jev_dec.jev_veto_triggered:
        blocking_reasons.append(f"JEV-VETO: {jev_dec.final_action} — {jev_dec.rationale}")

    final_allowed = bool(deterministic_allowed and jev_dec.final_allowed)

    if not final_allowed:
        if unverified_pqc_hits:
            verdict = "BLOCKED_UNVERIFIED_CRYPTO_PQC"
        elif routing.p09_anti_qram_triggered:
            verdict = "REDIRECT_TO_WIRE_C_CLASSICAL_ONLY"
        elif not sdk_audit["sdk_hygiene_passed"]:
            verdict = "BLOCKED_ARCHIVED_OR_DEAD_SDK"
        elif invalid_sctids:
            verdict = "BLOCKED_INVALID_SNOMED_SCTID"
        else:
            verdict = "HOLD_FOR_HUMAN_CSO_REVIEW"
    else:
        verdict = f"PROCEED_STAGE_1_2_SCOPING ({wire_str})"

    # 6. Always generate NHS DCB0129 Pre-Pilot Safety Pack (all 6/6 hazards strictly OPEN)
    safety_pack = build_dcb0129_safety_pack(
        host_trust=host_trust,
        care_setting=care_setting,
        study_title=proposal_title or "Clinical Quantum Scoping Proposal",
        assigned_wire=wire_str,
        snomed_codes=valid_sctids,
    )

    result: dict[str, Any] = {
        "version": __version__,
        "proposal_title": proposal_title,
        "host_trust": host_trust,
        "verdict": verdict,
        "allowed_to_proceed": final_allowed,
        "assigned_wire": wire_str,
        "routing": routing.to_dict(),
        "sdk_hygiene": sdk_audit,
        "snomed_validation": {
            "valid_sctids": valid_sctids,
            "invalid_sctids": invalid_sctids,
            "all_valid": len(invalid_sctids) == 0,
        },
        "jev_advisor": jev_dec.to_dict(),
        "blocking_reasons": blocking_reasons,
        "dcb0129_safety_pack_sha256": safety_pack.safety_pack_sha256,
        "unconditional_bqp_advantage": False,
        "simulation_only": True,
        "phi_present": False,
        "all_6_nhs_dcb0129_hazards_open": True,
    }
    result["triage_sha256"] = canonical_sha256(result)
    return result
