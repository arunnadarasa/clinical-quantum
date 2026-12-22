#!/usr/bin/env python3
"""Class-41 Learning Kata K5 (Joint Track): arXiv:2612.07508 27-Biotech Radar & Optional Veto-Only Jev.

Run offline at $0.00 (no API keys required):
    python katas/K5_biotech_radar_and_optional_jev.py
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from clinical_quantum.biotech_radar import summarize_biotech_radar, screen_biotech_dispatch_deterministic
from clinical_quantum.jev_advisor import PINNED_JEV_MODEL, apply_monotonic_jev_veto, evaluate_pitch_with_jev


def main() -> int:
    print("=== Clinical Quantum® Class-41 Kata K5: 27-Biotech Radar & Monotonic Veto-Only Jev ===")

    # 1. Inspect arXiv:2612.07508 27 Quantum Biotechnologies & 32 Open Problems
    radar = summarize_biotech_radar()
    assert radar["total_biotechnologies"] == 27
    assert radar["total_open_problems"] == 32
    print(
        f"[PASS 1/3] arXiv:2612.07508 Radar loaded: {radar['total_biotechnologies']} technologies "
        f"(Q0={radar['resource_breakdown']['Q0']}, Q1={radar['resource_breakdown']['Q1']}, "
        f"Q2={radar['resource_breakdown']['Q2']}) & {radar['total_open_problems']} open problems."
    )

    # 2. Separate real clinical quantum sensing from speculative hype dispatches
    good = screen_biotech_dispatch_deterministic(
        "Clinical OPM-MEG assessment for early epilepsy localization",
        "Peer-reviewed clinical study",
        "Wearable optically pumped magnetometer MEG tested against SQUID-MEG in patients.",
    )
    bad = screen_biotech_dispatch_deterministic(
        "Godelian Quantum Consciousness Healing Framework",
        "Preprint conceptual essay",
        "Speculative consciousness essay merging traditional medicine and quantum teleportation without lab data.",
    )
    assert good["deterministic_tier"] == "TIER_1_CLINICAL_SENSING_VALIDATED"
    assert bad["deterministic_tier"] == "TIER_4_SPECULATIVE_QUARANTINED"
    print(
        f"[PASS 2/3] Anti-Hype Radar: OPM-MEG -> {good['deterministic_tier']} | "
        f"Speculative essay -> {bad['deterministic_tier']}"
    )

    # 3. Prove Lean 4 Theorem 13 (Monotonic Veto-Only Jev: NEVER relaxes a deterministic block!)
    assert apply_monotonic_jev_veto(deterministic_allowed=False, jev_veto_triggered=False) is False
    assert apply_monotonic_jev_veto(deterministic_allowed=False, jev_veto_triggered=True) is False
    assert apply_monotonic_jev_veto(deterministic_allowed=True, jev_veto_triggered=True) is False
    assert apply_monotonic_jev_veto(deterministic_allowed=True, jev_veto_triggered=False) is True

    # Offline default mode (enable_jev=False) works 100% air-gapped with zero network calls
    dec = evaluate_pitch_with_jev(
        proposal_title="CYP450 Compound I Multi-Year Co-Design",
        pitch_text="Benchmark active-space chemistry against DMRG on public RCSB PDB structures.",
        deterministic_allowed=True,
        deterministic_wire="WIRE_Q_FTQC_TARGET",
        enable_jev=False,
    )
    assert dec.mode == "disabled_deterministic_only"
    assert dec.pinned_model == PINNED_JEV_MODEL == "jev-1.16.0"
    assert dec.final_allowed is True
    print(
        f"[PASS 3/3] Monotonic Veto-Only Jev verified (pinned={dec.pinned_model}, "
        f"default air-gapped mode={dec.mode})."
    )
    print("KATA_K5_PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
