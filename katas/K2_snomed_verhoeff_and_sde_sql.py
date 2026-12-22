#!/usr/bin/env python3
"""Class-41 Learning Kata K2 (Clinicians & Data Engineers): SNOMED CT Verhoeff, Five-Safes SDE SQL & NHS DCB0129.

Run offline at $0.00:
    python katas/K2_snomed_verhoeff_and_sde_sql.py
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from clinical_quantum.dcb0129 import build_dcb0129_safety_pack
from clinical_quantum.terminology import (
    SNOMEDConcept,
    snomed_cyp2c9_warfarin_pgx,
    snomed_glioma_external_ref,
    validate_sctid,
)


def main() -> int:
    print("=== Clinical Quantum® Class-41 Kata K2: SNOMED Verhoeff, Five-Safes SDE SQL & DCB0129 ===")

    # 1. Verify authentic SNOMED CT SCTID passes Verhoeff check digit & mutated digit is rejected
    assert validate_sctid("372756006") is True  # Warfarin (substance)
    assert validate_sctid("372756007") is False  # Single-digit hallucination / typo!
    try:
        SNOMEDConcept("372756007", "Corrupted Warfarin Code", "substance")
        raise AssertionError("Corrupted SCTID should have raised ValueError")
    except ValueError:
        pass
    print("[PASS 1/4] Verhoeff check-digit algorithm accepted 372756006 (Warfarin) and rejected 372756007")

    # 2. Emit Five-Safes NHS SDE SQL enforcing n < 10 suppression and nearest-5 rounding
    vs = snomed_cyp2c9_warfarin_pgx()
    sql = vs.to_five_safes_sde_sql()
    assert "WHEN raw_n < 10 THEN NULL" in sql
    assert "ROUND(raw_n / 5.0) * 5" in sql
    assert "SELECT *" not in sql
    fhir_vs = vs.to_uk_core_fhir_valueset()
    assert fhir_vs["resourceType"] == "ValueSet"
    print(f"[PASS 2/4] Generated Five-Safes SDE SQL & UK Core FHIR R4 ValueSet (sha256={fhir_vs['id_sha256']})")

    # 3. Demonstrate Trust Service Scope Gate (excluding non-commissioned neurosurgery at a DGH)
    ext = snomed_glioma_external_ref()
    scope = ext.evaluate_trust_service_scope()
    assert scope.local_trust_service_active is False
    assert scope.verdict == "EXCLUDED_NOT_DELIVERED_AT_HOST_TRUST"
    print(f"[PASS 3/4] Trust Service Scope Gate flagged external neurosurgery -> {scope.verdict}")

    # 4. Generate deterministic SHA-256 sealed NHS DCB0129 Clinical Safety Pack (CSV + JSON + MD)
    pack = build_dcb0129_safety_pack(
        host_trust="Example NHS Foundation Trust",
        study_title="CYP2C9 Warfarin Pharmacogenomics Feasibility Scoping",
        assigned_wire="WIRE_Q_FTQC_TARGET",
        snomed_codes=[c.code for c in vs.concepts],
    )
    assert pack.all_6_hazards_open is True
    assert pack.unconditional_bqp_advantage is False
    assert len(pack.to_csv().splitlines()) == 7  # 1 header + 6 OPEN hazards
    print(f"[PASS 4/4] Sealed NHS DCB0129 Hazard Log (6/6 OPEN, sha256={pack.safety_pack_sha256[:16]})")
    print("KATA_K2_PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
