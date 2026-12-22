#!/usr/bin/env python3
"""Class-41 Learning Kata K1 (Clinicians & CCIOs): Zero-PHI Firewall, SafeCQ P09 & Dead-SDK Triage.

Run offline at $0.00:
    python katas/K1_zero_phi_and_pitch_triage.py
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from clinical_quantum.triage import evaluate_proposal_triage


def main() -> int:
    print("=== Clinical Quantum® Class-41 Kata K1: Zero-PHI, SafeCQ P09 & Dead-SDK Triage ===")

    # 1. Catch patient-identifiable data (NHS Number) BEFORE any processing
    r_phi = evaluate_proposal_triage(
        proposal_title="Patient Oncology Cohort",
        pitch_text="Run quantum classifier for patient NHS number 943 476 5919 with breast cancer.",
    )
    assert r_phi["verdict"] == "REJECTED_H_MEDQ_05_PHI_DETECTED", r_phi
    assert not r_phi["allowed_to_proceed"]
    print(f"[PASS 1/4] Zero-PHI Firewall caught NHS number -> {r_phi['verdict']}")

    # 2. Catch tabular EHR / hospital scheduling QML hype (SafeCQ P09 -> Wire.C)
    r_qml = evaluate_proposal_triage(
        proposal_title="Hospital Readmission QML",
        pitch_text="Use variational quantum machine learning with QRAM on tabular EHR records and bed scheduling.",
    )
    assert r_qml["assigned_wire"] == "WIRE_C_CLASSICAL_ONLY", r_qml
    assert not r_qml["allowed_to_proceed"]
    print(f"[PASS 2/4] SafeCQ P09 quarantined tabular EHR QML -> {r_qml['verdict']}")

    # 3. Catch archived / abandoned Quantum SDK supply-chain risk (Strawberry Fields)
    r_sdk = evaluate_proposal_triage(
        proposal_title="Photodynamic Therapy Excited States",
        pitch_text="Simulate 310 K vibronic bath in Strawberry Fields for near-IR photosensitizers.",
        declared_sdks=("strawberryfields",),
    )
    assert r_sdk["verdict"] == "BLOCKED_ARCHIVED_OR_DEAD_SDK", r_sdk
    assert not r_sdk["allowed_to_proceed"]
    print(f"[PASS 3/4] Dead-SDK Quarantine blocked Strawberry Fields -> {r_sdk['verdict']}")

    # 4. Pass clean, zero-PHI Day-1 physical quantum sensing proposal (0 QPU)
    r_clean = evaluate_proposal_triage(
        proposal_title="Cryo-Free OPM-MCG Cardiac Ischemia Shadow Study",
        pitch_text=(
            "Evaluate wearable cryo-free optically pumped magnetometer (OPM-MCG) cardiac sensing "
            "benchmarked against 12-lead ECG and high-sensitivity troponin with zero PHI."
        ),
        snomed_codes=("414545008", "705643001"),
    )
    assert r_clean["allowed_to_proceed"], r_clean
    assert r_clean["assigned_wire"] == "WIRE_Q_SENSING_TARGET", r_clean
    assert r_clean["all_6_nhs_dcb0129_hazards_open"] is True
    print(f"[PASS 4/4] Clean Day-1 OPM-MCG proposal approved for Stage 1-2 -> {r_clean['verdict']}")
    print(f"           DCB0129 Safety Pack SHA-256: {r_clean['dcb0129_safety_pack_sha256'][:16]} (6/6 hazards OPEN)")
    print("KATA_K1_PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
