#!/usr/bin/env python3
"""Class-41 Kata K14: UK QSN Standards Roadmap Alignment (CEN/CENELEC JTC 22, ISO/IEC JTC 3),
Multiscale QM/MM-QSCI vs Classical HCI Gate G4 Audit (arXiv:2610.23108) & Graph-Isomorphism Quarantine (2612.37693).

Run offline ($0.00):
    PYTHONPATH=src python3 katas/K14_uk_qsn_standards_and_multiscale_gate_g4.py
"""
from __future__ import annotations

import json

from clinical_quantum.safety import WireRouter
from clinical_quantum.standards_qsn import run_uk_qsn_standards_conformance_suite


def main() -> int:
    report = run_uk_qsn_standards_conformance_suite()
    assert report["workstream_count"] == 7
    assert report["uk_blank_jtc22_workstreams_addressed"] == ["QSN-W2", "QSN-W3"]
    assert report["multiscale_qsci_vs_hci_audit"]["within_chemical_accuracy_parity"] is True
    assert report["multiscale_qsci_vs_hci_audit"]["unconditional_bqp_advantage"] is False
    assert report["paper_domain_boundaries"]["arxiv_2612_37693_graph_isomorphism"]["quarantined_for_clinical_qpu"] is True

    # Verify WireRouter intercepts quantum graph isomorphism drug/KG matching pitches to Wire.C
    gi_route = WireRouter.route(
        "Quantum graph isomorphism algorithm for molecular subgraph matching and NHS knowledge graph alignment"
    )
    assert gi_route.assigned_wire.value == "WIRE_C_CLASSICAL_ONLY"
    assert gi_route.p09_anti_qram_triggered is True

    print(
        json.dumps(
            {
                "kata": "K14_uk_qsn_standards_and_multiscale_gate_g4",
                "workstream_count": report["workstream_count"],
                "jtc22_uk_gaps_filled": report["uk_blank_jtc22_workstreams_addressed"],
                "qsci_vs_var_hci_max_diff_kcal_mol": report["multiscale_qsci_vs_hci_audit"]["max_abs_diff_vs_var_hci_kcal_mol"],
                "gi_pitch_routed_to": gi_route.assigned_wire.value,
                "standards_sha256": report["standards_sha256"][:16],
                "effective_cost_usd": 0.0,
            },
            indent=2,
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
