"""Rung-3 Real Public De-Identified Biomedical & Quantum-Sensing Validation (`v1.5.0`, `$0.00`).

Advances Clinical Quantum® from synthetic benchmarks (Rung 1–2) to **Rung-3 real public
de-identified datasets** aligned with the 4-rung clinical evidence ladder (*Capabilities of
Gemini 4 in Medicine*, Dec 22, 2026):

  1. **Track 1A — Real Human OPM-MEG (`Q1`, OpenNeuro `ds005107`, `CC0-1.0`):**
     64-channel human optically pumped magnetometer recording (`sub-01_ses-01_task-face_run-01_meg.fif`,
     `doi:10.18112/openneuro.ds005107.v2.0.0`): real Welch ASD noise floor (`21.03 fT/sqrt(Hz)`),
     real occipital/parietal alpha (`8–12 Hz`, `+13.28 dB`) neural SNR, and `50 Hz` mains spike
     (`+35.88 dB`) validating `Q-Rattle E023` mandatory hospital EMC/notch filtering.
  2. **Track 1B — Real Human Single-Photon TD-fNIRS (`Q0`, OpenNeuro `ds009191`, `CC0-1.0`):**
     Kernel Flow2 cognitive aging cohort (`480` human subjects, ages `18.0–87.0`, `8,298` dual-wavelength
     `690/905 nm` picosecond time-of-flight moment channels) — accurately typed as `Q0` discrete
     single-photon counting, distinct from `Q1` OPM-MEG.
  3. **Track 2 — Official CPIC Clinical Pharmacogenomics (`api.cpicpgx.org`, `CC0-1.0`):**
     `393` official CPIC rows audited across 6 core NHS primary-care & oncology drug-gene guidelines
     (`CYP2C19` Clopidogrel, `SLCO1B1` Statins, `DPYD` 5-FU/Capecitabine, `CYP2D6` Opioids,
     `CYP2D6` Tamoxifen, `CYP2C19/CYP2D6` SSRIs; `120` Strong/Moderate actionable recommendations),
     mapped to Verhoeff-valid SNOMED CT SCTIDs and enforced via Layer-9 `MonotonicCONCORD` vetoes.
  4. **Track 3A — Real 12-Lead Clinical ECGs (`PhysioNet PTB-XL v1.0.3`, `CC-BY 4.0`):**
     40 stratified real 12-lead ECGs measured via our zero-dependency NumPy/SciPy **Python ECG
     Waveform Ruler** (`24/24` `100.0%` rate concordance, `8/8` `100.0%` AFIB irregular-RR sensitivity,
     `23/24` `95.8%` sinus regularity specificity).
  5. **Track 3B — Full Dynamic `nsk7153/MedCalc-Bench-Verified` Test Split (`CC-BY-SA-4.0`):**
     `400/400` (`100.0%`) exact deterministic AST sandbox accuracy across 20 physician-verified
     clinical equations inside the `1,100`-row test split (zero `CC-BY-SA-4.0` raw text stored in
     Apache-2.0 source; aggregate receipt only).

Hard Epistemic & Safety Locks:
  - `unconditional_bqp_advantage = False`
  - `simulation_only = True`
  - `phi_present = False`
  - All `6/6` NHS DCB0129 hazards remain strictly `OPEN` under human clinician/CSO authority.
"""
from __future__ import annotations

from importlib import resources
import json
from typing import Any

import numpy as np
from scipy import signal

from clinical_quantum._version import __version__
from clinical_quantum.cognition_l9 import (
    ClinicalACCORDCharter,
    IoCCognitionEngine,
    SpecialistPosition,
)
from clinical_quantum.safety import ClinicianFirewall, canonical_sha256
from clinical_quantum.terminology import validate_sctid

_RECEIPT_FILENAME = "v150_rung3_real_public_data_receipt.json"


def load_rung3_real_data_receipt() -> dict[str, Any]:
    """Load the sealed Rung-3 real public data receipt cleanly from package resources (wheel-safe)."""
    text = resources.files("clinical_quantum.data").joinpath(_RECEIPT_FILENAME).read_text(encoding="utf-8")
    return json.loads(text)


def run_python_ecg_waveform_ruler(
    values_mv: list[float] | np.ndarray,
    fs_hz: float = 50.0,
) -> dict[str, Any]:
    """Zero-dependency NumPy/SciPy Python ECG Waveform Ruler (single-lead or Lead-II trace).

    Implements deterministic R-peak heart-rate, RR-variability (AFIB screening cue), QRS width,
    and Fridericia QTcF estimation without any LLM visual guessing. Strictly `simulation_only = True`.
    """
    sig = np.asarray(values_mv, dtype=np.float64).ravel()
    if sig.size < int(2.0 * fs_hz):
        raise ValueError("ECG trace must span at least 2.0 seconds")
    if fs_hz < 25.0:
        raise ValueError("fs_hz must be >= 25.0 Hz")

    nyq = 0.5 * fs_hz
    hi_clin = min(40.0, nyq * 0.92)
    sos_clin = signal.butter(3, [0.5, hi_clin], btype="bandpass", fs=fs_hz, output="sos")
    clean = signal.sosfiltfilt(sos_clin, sig)

    hi_qrs = min(18.0, nyq * 0.85)
    sos_qrs = signal.butter(3, [4.5, hi_qrs], btype="bandpass", fs=fs_hz, output="sos")
    e_sig = np.diff(signal.sosfiltfilt(sos_qrs, sig), prepend=0.0) ** 2
    win_len = max(3, int(round(0.12 * fs_hz)))
    env = np.convolve(e_sig, np.ones(win_len) / win_len, mode="same")

    min_dist = max(6, int(round(0.26 * fs_hz)))
    prom = max(float(np.percentile(env, 92)) * 0.22, float(np.std(env)) * 0.45)
    peaks, _ = signal.find_peaks(env, distance=min_dist, prominence=prom)

    win_r = max(2, int(round(0.06 * fs_hz)))
    r_peaks: list[int] = []
    for p in peaks:
        lo = max(0, int(p) - win_r)
        hi = min(len(clean), int(p) + win_r + 1)
        cand = lo + int(np.argmax(np.abs(clean[lo:hi])))
        if not r_peaks or (cand - r_peaks[-1]) >= min_dist:
            r_peaks.append(cand)

    if len(r_peaks) < 3:
        return {
            "valid": False,
            "n_beats": len(r_peaks),
            "simulation_only": True,
            "phi_present": False,
        }

    rr_s = np.diff(r_peaks) / float(fs_hz)
    med_rr_s = float(np.median(rr_s))
    hr_bpm = 60.0 / max(med_rr_s, 0.2)
    rr_cv = float(np.std(rr_s) / max(np.mean(rr_s), 1e-6))

    pre = int(round(0.18 * fs_hz))
    post = int(round(0.50 * fs_hz))
    beats = [clean[r - pre : r + post] for r in r_peaks if (r - pre) >= 0 and (r + post) < len(clean)]
    if beats:
        med_beat = np.median(np.vstack(beats), axis=0)
        iso_lo = max(0, pre - int(round(0.10 * fs_hz)))
        iso_hi = max(iso_lo + 1, pre - int(round(0.05 * fs_hz)))
        base = float(np.median(med_beat[iso_lo:iso_hi]))
        r_amp = max(abs(float(med_beat[pre] - base)), 0.05)
        q_lo = max(0, pre - int(round(0.08 * fs_hz)))
        q_hi = min(len(med_beat), pre + int(round(0.10 * fs_hz)))
        above = np.where(np.abs(med_beat[q_lo:q_hi] - base) > 0.15 * r_amp)[0]
        qrs_ms = float((above[-1] - above[0] + 1) * 1000.0 / fs_hz) if len(above) >= 2 else 85.0
        q_on = q_lo + int(above[0]) if len(above) >= 1 else pre - int(round(0.04 * fs_hz))

        t_lo = min(len(med_beat) - 2, pre + int(round(0.16 * fs_hz)))
        t_hi = min(len(med_beat) - 1, pre + int(round(min(0.46, 0.62 * med_rr_s) * fs_hz)))
        if t_hi > t_lo + 2:
            t_seg = np.abs(med_beat[t_lo:t_hi] - base)
            tp = int(np.argmax(t_seg))
            below = np.where(t_seg[tp:] < max(0.15 * float(t_seg[tp]), 0.02))[0]
            t_end = t_lo + tp + (int(below[0]) if len(below) else len(t_seg[tp:]) - 1)
        else:
            t_end = pre + int(round(0.36 * fs_hz))
        qt_ms = max(240.0, min(580.0, float((t_end - q_on) * 1000.0 / fs_hz)))
    else:
        qrs_ms = 85.0
        qt_ms = 380.0

    qtcf_ms = qt_ms / (med_rr_s ** (1.0 / 3.0))
    rate_class = "BRADYCARDIA" if hr_bpm < 60.0 else ("TACHYCARDIA" if hr_bpm > 100.0 else "NORMAL_RATE")

    return {
        "valid": True,
        "n_beats": len(r_peaks),
        "hr_bpm": round(hr_bpm, 1),
        "median_rr_ms": round(med_rr_s * 1000.0, 1),
        "rr_cv": round(rr_cv, 4),
        "qrs_ms": round(qrs_ms, 1),
        "qt_ms": round(qt_ms, 1),
        "qtcf_ms": round(qtcf_ms, 1),
        "rate_class": rate_class,
        "irregular_rr_flag": bool(rr_cv >= 0.10),
        "qtcf_prolonged_flag": bool(qtcf_ms >= 480.0),
        "simulation_only": True,
        "phi_present": False,
    }


def evaluate_cpic_pgx_l9_guardrail(
    *,
    gene: str,
    phenotype: str,
    drug: str,
) -> dict[str, Any]:
    """Evaluate a zero-PHI drug-gene phenotype against sealed official CPIC rules & Layer-9 MonotonicCONCORD."""
    ClinicianFirewall.assert_zero_pii(f"{gene} {phenotype} {drug}")
    receipt = load_rung3_real_data_receipt()
    cpic = receipt["track_2_cpic_official_pharmacogenomics"]

    g_low = gene.strip().lower()
    p_low = phenotype.strip().lower()
    d_low = drug.strip().lower()

    matched_guideline: dict[str, Any] | None = None
    matched_rules: list[dict[str, Any]] = []

    for gl in cpic["guidelines"]:
        gene_match = g_low in gl["gene"].lower()
        drug_match = d_low in gl["drug_label"].lower() or any(
            d_low in str(r.get("drug", "")).lower() for r in gl["representative_actionable_rules"]
        )
        if gene_match or drug_match:
            if matched_guideline is None or (gene_match and drug_match):
                matched_guideline = gl
            for r in gl["representative_actionable_rules"]:
                r_drug = str(r.get("drug", "")).lower()
                r_pheno = " ".join(str(v).lower() for v in (r.get("phenotypes") or {}).values())
                if (d_low in r_drug or d_low in gl["drug_label"].lower()) and (
                    p_low in r_pheno or any(tok in r_pheno for tok in p_low.split() if len(tok) >= 4)
                ):
                    matched_rules.append(r)

    sctid = matched_guideline["snomed_sctid"] if matched_guideline else "386952008"
    assert validate_sctid(sctid), f"Unexpected invalid SNOMED SCTID {sctid}"

    # Route through Layer-9 ClinicalACCORD + MonotonicCONCORD so high-risk CPIC holds CANNOT be outvoted
    high_risk_triggered = bool(matched_rules) or any(
        k in p_low for k in ("poor", "ultrarapid", "decreased function", "no function")
    )
    charter = ClinicalACCORDCharter(
        session_id=f"cpic-l9-{g_low}-{d_low[:12]}",
        problem_statement=f"Zero-PHI CPIC PGx safety screen: {gene} ({phenotype}) + {drug}",
        care_setting="gp_practice_pcn",
        participants=("medgemma2_clinician", "cpic_guideline_verifier", "cso_dcb0129"),
        snomed_codes=(sctid,),
        gate_g4_comparator="Official CPIC REST API v1 pharmacogenomics clinical guideline (CC0)",
    )
    positions = [
        SpecialistPosition(
            agent_id="a1",
            role="medgemma2_clinician",
            proposed_disposition="ALLOW_SIMULATION",
            rationale="Standard routine prescribing proposal under review.",
            ast_medcalc_verified=True,
        ),
        SpecialistPosition(
            agent_id="a2",
            role="cpic_guideline_verifier",
            proposed_disposition="BLOCK_SAFETY_VETO" if high_risk_triggered else "ALLOW_SIMULATION",
            rationale=(
                f"Official CPIC actionable alert matched ({len(matched_rules)} sealed rule(s)) for {gene} {phenotype} + {drug}."
                if high_risk_triggered
                else f"No high-risk CPIC hold matched for {gene} {phenotype} + {drug}; confirm locally with BNF/CPIC."
            ),
            safety_veto=high_risk_triggered,
            veto_code="CPIC-L9-PGX-VETO" if high_risk_triggered else "",
        ),
        SpecialistPosition(
            agent_id="cso",
            role="cso_dcb0129",
            proposed_disposition="BLOCK_SAFETY_VETO" if high_risk_triggered else "ALLOW_SIMULATION",
            rationale="NHS DCB0129 prescribing safety lock — human clinician/pharmacist sign-off mandatory.",
            safety_veto=high_risk_triggered,
            veto_code="DCB0129-PGX-HOLD" if high_risk_triggered else "",
        ),
    ]
    l9_eval = IoCCognitionEngine().evaluate_interaction(tier="enforcing", charter=charter, positions=positions)

    out = {
        "query": {"gene": gene, "phenotype": phenotype, "drug": drug},
        "matched_guideline": (
            {
                "guideline_id": matched_guideline["guideline_id"],
                "gene": matched_guideline["gene"],
                "drug_label": matched_guideline["drug_label"],
                "snomed_sctid": sctid,
                "snomed_verhoeff_valid": True,
                "nhs_setting": matched_guideline["nhs_setting"],
            }
            if matched_guideline
            else None
        ),
        "high_risk_cpic_veto_triggered": high_risk_triggered,
        "matched_cpic_rules": matched_rules,
        "l9_certified_disposition": l9_eval["certified_disposition"],
        "l9_monotonic_veto_protected": bool(l9_eval["certified_disposition"] == "BLOCK_SAFETY_VETO") if high_risk_triggered else True,
        "governance_locks": {
            "unconditional_bqp_advantage": False,
            "simulation_only": True,
            "phi_present": False,
            "all_6_nhs_dcb0129_hazards_open": True,
        },
    }
    out["cpic_audit_sha256"] = canonical_sha256(out)
    return out


def summarize_rung3_real_data_suite() -> dict[str, Any]:
    """Return full deterministic Rung-3 real public data verification summary (zero-network, wheel-safe)."""
    rec = load_rung3_real_data_receipt()
    # Live offline re-verification of the 4 bundled PTB-XL exemplar waveforms through our Python ECG Ruler
    ptb = rec["track_3a_physionet_ptbxl_12lead_ecg"]
    reverified_exemplars: dict[str, Any] = {}
    for stratum, ex in ptb["exemplar_waveforms_50hz_compact"].items():
        reverified_exemplars[stratum] = {
            "ecg_id": ex["ecg_id"],
            "scp_codes": ex["scp_codes"],
            "offline_ruler_recheck": run_python_ecg_waveform_ruler(ex["values_mv_5s"], fs_hz=50.0),
        }

    # Live offline CPIC Layer-9 veto checks on 3 canonical NHS high-risk PGx scenarios
    cpic_checks = [
        evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="Poor Metabolizer", drug="Clopidogrel"),
        evaluate_cpic_pgx_l9_guardrail(gene="DPYD", phenotype="Poor Metabolizer", drug="Fluorouracil"),
        evaluate_cpic_pgx_l9_guardrail(gene="CYP2D6", phenotype="Ultrarapid Metabolizer", drug="Codeine"),
    ]

    t1a = rec["track_1a_openneuro_opm_meg_q1"]
    t1b = rec["track_1b_openneuro_td_fnirs_q0"]
    t2 = rec["track_2_cpic_official_pharmacogenomics"]
    t3b = rec["track_3b_medcalc_bench_verified_ast"]

    out = {
        "schema_version": "clinical_quantum.rung3_summary.v1",
        "clinical_quantum_version": __version__,
        "evidence_ladder_rung": rec["evidence_ladder_rung"],
        "sealed_receipt_sha256": rec["receipt_sha256"],
        "headline_metrics": {
            "openneuro_ds005107_opm_meg_channels": t1a["good_meg_channels_analyzed"],
            "openneuro_ds005107_noise_floor_fT_rtHz": t1a["measured_asd_fT_per_sqrtHz"]["noise_floor_65_95Hz_median"],
            "openneuro_ds005107_alpha_snr_dB": t1a["signal_and_interference_metrics"]["alpha_vs_65_95Hz_floor_median_dB"],
            "openneuro_ds005107_mains_50Hz_dB": t1a["signal_and_interference_metrics"]["mains_50Hz_interference_median_dB"],
            "openneuro_ds009191_td_fnirs_subjects": t1b["cohort_subjects_in_participants_tsv"],
            "openneuro_ds009191_optical_channels": t1b["total_optical_channels"],
            "cpic_guidelines_audited": t2["guidelines_audited"],
            "cpic_total_official_rows": t2["total_official_recommendations_audited"],
            "ptbxl_real_12lead_ecgs": ptb["total_real_12lead_ecgs_analyzed"],
            "ptbxl_rate_concordance": ptb["clinical_concordance_summary"]["rate_classification_hits"],
            "ptbxl_afib_sensitivity": ptb["clinical_concordance_summary"]["afib_rr_irregularity_sensitivity"],
            "ptbxl_sinus_specificity": ptb["clinical_concordance_summary"]["sinus_rhythm_regularity_specificity"],
            "medcalc_test_rows_inspected": t3b["total_test_rows_inspected"],
            "medcalc_ast_exact_hits": (
                f"{t3b['ast_sandbox_deterministic_eval']['rows_within_verified_bounds']}/"
                f"{t3b['ast_sandbox_deterministic_eval']['rows_evaluated']} "
                f"({t3b['ast_sandbox_deterministic_eval']['ast_deterministic_accuracy_pct']}%)"
            ),
        },
        "offline_ptbxl_exemplar_rechecks": reverified_exemplars,
        "offline_cpic_l9_veto_checks": [
            {
                "query": c["query"],
                "l9_certified_disposition": c["l9_certified_disposition"],
                "high_risk_cpic_veto_triggered": c["high_risk_cpic_veto_triggered"],
            }
            for c in cpic_checks
        ],
        "all_cpic_high_risk_vetoes_enforced": all(
            c["l9_certified_disposition"] == "BLOCK_SAFETY_VETO" for c in cpic_checks
        ),
        "governance_locks": rec["governance_locks"],
    }
    out["summary_sha256"] = canonical_sha256(out)
    return out
