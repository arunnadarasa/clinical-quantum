"""Rung-3 Public De-Identified Biomedical & Quantum-Sensing Validation (`v1.8.0`).

Advances Clinical Quantum® across **public de-identified research datasets** (zero identifiable
patient data; zero live NHS patient systems accessed):

  1. **Track 1A — Public De-Identified Human OPM-MEG (`Q1`, OpenNeuro `ds005107`, `CC0-1.0`):**
     Single subject, single run (`sub-01_ses-01_task-face_run-01_meg.fif`, 64 good MEG channels):
     Welch ASD noise floor (`21.03 fT/sqrt(Hz)`), alpha (`8–12 Hz`, `+13.28 dB`), and `50 Hz` mains
     spike (`+35.88 dB`).
  2. **Track 1B — Public De-Identified Human TD-fNIRS Metadata (`Q0`, OpenNeuro `ds009191`, `CC0-1.0`):**
     Kernel Flow2 cognitive aging BIDS inventory (`480` subjects, ages `18.0–87.0`, `8,298` optical
     channels) — typed as `Q0` discrete single-photon counting, distinct from `Q1` OPM-MEG.
  3. **Track 2 — Official CPIC Pharmacogenomics (`api.cpicpgx.org`, `CC0-1.0`):**
     `393` official CPIC recommendation rows across 7 NHS-relevant drug-gene guidelines (including
     CPIC Guideline `100425` `CYP2C9/VKORC1` + Warfarin) plus **100.0% (`24,663 / 24,663`) official
     gene-specific CPIC API v1 diplotype->phenotype entries** (`CYP2C19`: `666`, `SLCO1B1`: `741`,
     `DPYD`: `3,570`, `CYP2D6`: `16,836`, `CYP2C9`: `2,850`) shipped cleanly in
     `data/cpic_diplotypes_v1.json.gz` (`~78 KB`). Enforces explicit gene+drug matching, UK NHS
     combination-medicine aliases (`Co-codamol`, `Tramacet`), official `DPYD`/`CYP2C9` Activity Scores
     (`AS 0.0`–`2.0`), canonical abbreviations, negation/ambiguity guards, and 4-way clinical
     dispositions (`BLOCK_SAFETY_VETO`, `ALLOW_SIMULATION`,
     `UNCERTAIN_REQUIRE_CLINICIAN_REVIEW`, `NO_APPLICABLE_CPIC_GUIDELINE`).
  4. **Track 3A — Public De-Identified 12-Lead ECGs (`PhysioNet PTB-XL v1.0.3` + `LUDB v1.0.1`, `CC-BY 4.0`):**
     - **PTB-XL (`N=40`, `100 Hz`, non-diagnostic):** Strict AHA/ESC rate thresholds (`< 60.0` /
       `60.0–100.0` inclusive / `> 100.0 bpm`) → **`23/24` (`95.8%`)** rate concordance (ECG `#626`
       at `100.0 bpm` classified `NORMAL_RATE`), `8/8` (`100.0%`) AFIB irregular-RR sensitivity,
       `23/24` (`95.8%`) sinus regularity specificity.
     - **LUDB v1.0.1 (`N=200`, `500 Hz` & `100 Hz`, cardiologist-annotated ms P/QRS/T boundaries):**
       Independent millisecond fiducial validation sealing raw untouched `v1.6.0` errors, strictly
       split `dev (1–100)` / untouched `held-out test (101–200)` results for the AHA `0.05–40 Hz`
       ruler, AND a dev-calibrated `H-MEDQ-04` flat/ambiguous T-wave clinical abstention flag
       (`qt_abstain_low_t_quality`). Non-diagnostic research only.
  5. **Track 3B — `nsk7153/MedCalc-Bench-Verified` Test Split (`CC-BY-SA-4.0`, dynamic runtime only):**
     `400/400` (`100.0%`) deterministic AST formula execution across **`20/55` selected continuous
     calculators (`400/1,100 = 36.4%` of test rows)** with **pre-extracted `Relevant Entities`
     supplied**. Explicitly NOT comparable with the separate 30-row free-text `MedGemma-2-E4B` eval.
"""
from __future__ import annotations

from functools import lru_cache
import gzip
from importlib import resources
import json
import re
from typing import Any

import numpy as np
from scipy import signal

from clinical_quantum._version import __version__
from clinical_quantum.cognition_l9 import (
    ClinicalACCORDCharter,
    IoCCognitionEngine,
    SpecialistPosition,
)
from clinical_quantum.provenance import build_cost_and_data_disclosure, make_verification_provenance
from clinical_quantum.safety import ClinicianFirewall, canonical_sha256
from clinical_quantum.terminology import validate_sctid

_RECEIPT_FILENAME = "v150_rung3_real_public_data_receipt.json"
_CPIC_DIPLOTYPES_GZ = "cpic_diplotypes_v1.json.gz"
_LUDB_RECEIPT_FILENAME = "v170_ludb_fiducial_benchmark_receipt.json"

_DRUG_ALIASES: dict[str, str] = {
    "clopidogrel": "clopidogrel",
    "plavix": "clopidogrel",
    "simvastatin": "simvastatin",
    "atorvastatin": "atorvastatin",
    "rosuvastatin": "rosuvastatin",
    "pravastatin": "pravastatin",
    "fluvastatin": "fluvastatin",
    "lovastatin": "lovastatin",
    "pitavastatin": "pitavastatin",
    "fluorouracil": "fluorouracil",
    "5-fu": "fluorouracil",
    "5fu": "fluorouracil",
    "5-fluorouracil": "fluorouracil",
    "capecitabine": "capecitabine",
    "tegafur": "tegafur",
    "codeine": "codeine",
    "codeine phosphate": "codeine",
    "co-codamol": "codeine",
    "cocodamol": "codeine",
    "solpadol": "codeine",
    "zapain": "codeine",
    "kapake": "codeine",
    "tramadol": "tramadol",
    "tramacet": "tramadol",
    "hydrocodone": "hydrocodone",
    "warfarin": "warfarin",
    "warfarin sodium": "warfarin",
    "coumadin": "warfarin",
    "tamoxifen": "tamoxifen",
    "citalopram": "citalopram",
    "escitalopram": "escitalopram",
    "sertraline": "sertraline",
    "paroxetine": "paroxetine",
    "fluvoxamine": "fluvoxamine",
}

_COMBINATION_DRUG_DISCLOSURES: dict[str, str] = {
    "co-codamol": "UK NHS combination analgesic containing codeine phosphate + paracetamol (CPIC CYP2D6 opioid rule applies to the codeine component).",
    "cocodamol": "UK NHS combination analgesic containing codeine phosphate + paracetamol (CPIC CYP2D6 opioid rule applies to the codeine component).",
    "solpadol": "UK combination analgesic containing codeine + paracetamol (CPIC CYP2D6 opioid rule applies to the codeine component).",
    "zapain": "UK combination analgesic containing codeine + paracetamol (CPIC CYP2D6 opioid rule applies to the codeine component).",
    "kapake": "UK combination analgesic containing codeine + paracetamol (CPIC CYP2D6 opioid rule applies to the codeine component).",
    "tramacet": "UK NHS combination analgesic containing tramadol + paracetamol (CPIC CYP2D6 opioid rule applies to the tramadol component).",
}

_VKORC1_PHENO_MAP: dict[str, str] = {
    "a/a": "High Warfarin Sensitivity (rs9923231 A/A)",
    "aa": "High Warfarin Sensitivity (rs9923231 A/A)",
    "high sensitivity": "High Warfarin Sensitivity (rs9923231 A/A)",
    "g/a": "Intermediate Warfarin Sensitivity (rs9923231 G/A)",
    "a/g": "Intermediate Warfarin Sensitivity (rs9923231 G/A)",
    "ga": "Intermediate Warfarin Sensitivity (rs9923231 G/A)",
    "ag": "Intermediate Warfarin Sensitivity (rs9923231 G/A)",
    "intermediate sensitivity": "Intermediate Warfarin Sensitivity (rs9923231 G/A)",
    "g/g": "Normal Warfarin Sensitivity (rs9923231 G/G)",
    "gg": "Normal Warfarin Sensitivity (rs9923231 G/G)",
    "normal sensitivity": "Normal Warfarin Sensitivity (rs9923231 G/G)",
}

_ACTIVITY_SCORE_RE = re.compile(
    r"^(?:activity\s+score|as)\s*[:=]?\s*(0(?:\.0|\.5)?|1(?:\.0|\.5)?|2(?:\.0)?)$",
    re.IGNORECASE,
)

# Official CPIC Guideline 100425 (CYP2C9 / VKORC1 / CYP4F2 + Warfarin, ClinPGx PA166251465, CC0)
_SUPPLEMENTAL_CPIC_GUIDELINES: tuple[dict[str, Any], ...] = (
    {
        "guideline_id": 100425,
        "gene": "CYP2C9/VKORC1",
        "genes": ["CYP2C9", "VKORC1"],
        "drug_label": "Warfarin (Anticoagulation)",
        "canonical_drugs": ["warfarin"],
        "snomed_sctid": "372756006",
        "nhs_setting": "GP Practice / PCN Anticoagulation Clinic & Acute Medicine",
        "high_risk_phenotypes": {
            "CYP2C9": ["Poor Metabolizer", "Intermediate Metabolizer"],
            "VKORC1": [
                "High Warfarin Sensitivity (rs9923231 A/A)",
                "Intermediate Warfarin Sensitivity (rs9923231 G/A)",
            ],
        },
        "standard_phenotypes": {
            "CYP2C9": ["Normal Metabolizer"],
            "VKORC1": ["Normal Warfarin Sensitivity (rs9923231 G/G)"],
        },
        "clinical_usage_note": (
            "Per CPIC Guideline 100425 (PA166251465), warfarin initiation requires combining CYP2C9, "
            "VKORC1 (-1639G>A rs9923231), CYP4F2, ancestry, and clinical factors (IWPC/Gage algorithm) plus INR monitoring."
        ),
        "representative_actionable_rules": [
            {
                "drug": "warfarin",
                "phenotypes": {"CYP2C9": "Poor Metabolizer"},
                "classification": "Strong",
                "recommendation": "Reduced warfarin clearance (severe major-bleeding risk): strongly reduce starting dose via validated PGx dosing algorithm (IWPC/Gage) with close INR monitoring.",
            },
            {
                "drug": "warfarin",
                "phenotypes": {"CYP2C9": "Intermediate Metabolizer"},
                "classification": "Strong",
                "recommendation": "Moderately reduced warfarin clearance: reduce starting dose using validated CYP2C9+VKORC1 PGx algorithm and monitor INR closely.",
            },
            {
                "drug": "warfarin",
                "phenotypes": {"VKORC1": "High Warfarin Sensitivity (rs9923231 A/A)"},
                "classification": "Strong",
                "recommendation": "High warfarin sensitivity (rs9923231 A/A): substantially lower initiation dose required via PGx dosing algorithm + INR monitoring.",
            },
            {
                "drug": "warfarin",
                "phenotypes": {"VKORC1": "Intermediate Warfarin Sensitivity (rs9923231 G/A)"},
                "classification": "Strong",
                "recommendation": "Intermediate warfarin sensitivity (rs9923231 G/A): lower initiation dose via PGx dosing algorithm + INR monitoring.",
            },
        ],
    },
)

_METABOLIZER_PHENO_MAP: dict[str, str] = {
    "pm": "Poor Metabolizer",
    "poor metabolizer": "Poor Metabolizer",
    "poor metaboliser": "Poor Metabolizer",
    "likely poor metabolizer": "Likely Poor Metabolizer",
    "likely poor metaboliser": "Likely Poor Metabolizer",
    "im": "Intermediate Metabolizer",
    "intermediate metabolizer": "Intermediate Metabolizer",
    "intermediate metaboliser": "Intermediate Metabolizer",
    "likely intermediate metabolizer": "Likely Intermediate Metabolizer",
    "likely intermediate metaboliser": "Likely Intermediate Metabolizer",
    "nm": "Normal Metabolizer",
    "em": "Normal Metabolizer",
    "normal metabolizer": "Normal Metabolizer",
    "normal metaboliser": "Normal Metabolizer",
    "extensive metabolizer": "Normal Metabolizer",
    "extensive metaboliser": "Normal Metabolizer",
    "rm": "Rapid Metabolizer",
    "rapid metabolizer": "Rapid Metabolizer",
    "rapid metaboliser": "Rapid Metabolizer",
    "um": "Ultrarapid Metabolizer",
    "urm": "Ultrarapid Metabolizer",
    "ultrarapid metabolizer": "Ultrarapid Metabolizer",
    "ultrarapid metaboliser": "Ultrarapid Metabolizer",
    "ultra-rapid metabolizer": "Ultrarapid Metabolizer",
    "ultra-rapid metaboliser": "Ultrarapid Metabolizer",
}

_TRANSPORTER_PHENO_MAP: dict[str, str] = {
    "pf": "Poor Function",
    "poor function": "Poor Function",
    "low function": "Poor Function",
    "df": "Decreased Function",
    "decreased function": "Decreased Function",
    "possible decreased function": "Possible Decreased Function",
    "nf": "Normal Function",
    "normal function": "Normal Function",
    "if": "Increased Function",
    "increased function": "Increased Function",
}

_NEGATION_OR_AMBIGUOUS_RE = re.compile(
    r"\b(?:not|no|non|without|neither|nor|ruled\s+out|negative\s+for|unlikely|uncertain|"
    r"unknown|indeterminate|inconclusive|pending|possible|probable|suspected|maybe|either|"
    r"borderline|ambiguous|conflict|contradict|versus|vs\.?)\b|\bor\b|\?",
    re.IGNORECASE,
)


def load_rung3_real_data_receipt() -> dict[str, Any]:
    """Load the sealed Rung-3 public de-identified data receipt from package resources (wheel-safe)."""
    text = resources.files("clinical_quantum.data").joinpath(_RECEIPT_FILENAME).read_text(encoding="utf-8")
    return json.loads(text)


@lru_cache(maxsize=1)
def load_cpic_full_diplotype_table() -> dict[str, Any]:
    """Load the complete CC0 CPIC API v1 diplotype table (21,813 entries across CYP2C19/SLCO1B1/DPYD/CYP2D6)."""
    raw_gz = resources.files("clinical_quantum.data").joinpath(_CPIC_DIPLOTYPES_GZ).read_bytes()
    return json.loads(gzip.decompress(raw_gz).decode("utf-8"))


def load_ludb_fiducial_benchmark_receipt() -> dict[str, Any] | None:
    """Load the sealed PhysioNet LUDB v1.0.1 (N=200) millisecond ECG fiducial benchmark receipt if present."""
    p = resources.files("clinical_quantum.data").joinpath(_LUDB_RECEIPT_FILENAME)
    if p.is_file():
        return json.loads(p.read_text(encoding="utf-8"))
    return None


def _measure_12lead_aha_fiducials(
    leads_12_mv: np.ndarray,
    r_peaks: list[int],
    med_rr_s: float,
    fs_hz: float,
    *,
    vel_thr: float = 0.08,
) -> tuple[float, float, dict[str, Any]]:
    """AHA/ACC/HRS 2007 diagnostic (0.05-40 Hz) per-lead median + 12-lead spatial-velocity QRS, Lepeschkin-Surawicz QT & dev-calibrated H-MEDQ-04 T-wave quality gate."""
    pre = int(round(0.22 * fs_hz))
    post = int(round(min(0.68, max(0.55, 0.74 * med_rr_s)) * fs_hz))
    sos_diag = signal.butter(2, [0.05, min(40.0, 0.46 * fs_hz)], btype="bandpass", fs=fs_hz, output="sos")
    f12 = signal.sosfiltfilt(sos_diag, leads_12_mv, axis=0)

    def _collect_beats(p_pre: int, p_post: int) -> list[np.ndarray]:
        out: list[np.ndarray] = []
        b_lo = max(0, p_pre - int(round(0.08 * fs_hz)))
        b_hi = max(b_lo + 2, p_pre - int(round(0.045 * fs_hz)))
        for r in r_peaks:
            if r - p_pre >= 0 and r + p_post < f12.shape[0]:
                seg = f12[r - p_pre : r + p_post, :].copy()
                seg -= np.median(seg[b_lo:b_hi, :], axis=0)[None, :]
                out.append(seg)
        return out

    beats = _collect_beats(pre, post)
    if not beats:
        pre, post = int(round(0.18 * fs_hz)), int(round(0.50 * fs_hz))
        beats = _collect_beats(pre, post)
    if not beats:
        return 0.0, 0.0, {
            "qt_abstain_low_t_quality": True,
            "qt_quality_reasons": ["insufficient_aligned_beats"],
            "t_peak_to_qrs_ratio": 0.0,
            "t_end_floor_ratio": 1.0,
        }

    med_12 = np.median(np.stack(beats, axis=0), axis=0)
    rms_v = np.sqrt(np.mean(med_12 ** 2, axis=1))

    # Rate-invariant symmetric central-difference 10 ms spatial velocity RMS(||dV_12/dt||)
    half_dt = max(1, int(round(0.005 * fs_hz)))
    d12 = np.zeros_like(med_12)
    d12[half_dt:-half_dt, :] = (med_12[2 * half_dt :, :] - med_12[: -2 * half_dt, :]) / (2.0 * half_dt / fs_hz)
    vel_12 = np.sqrt(np.mean(d12 ** 2, axis=1))
    kv = max(1, int(round(0.010 * fs_hz)))
    if kv > 1:
        vel_12 = np.convolve(vel_12, np.ones(kv) / kv, mode="same")

    r_lo = max(0, pre - int(round(0.03 * fs_hz)))
    r_hi = min(len(rms_v), pre + int(round(0.03 * fs_hz)) + 1)
    r_idx = r_lo + int(np.argmax(rms_v[r_lo:r_hi]))
    v_max = max(
        float(np.max(vel_12[max(0, r_idx - int(round(0.08 * fs_hz))) : min(len(vel_12), r_idx + int(round(0.10 * fs_hz)))])),
        1e-3,
    )

    q_lim = max(0, r_idx - int(round(0.10 * fs_hz)))
    q_on = q_lim
    for k in range(r_idx - max(1, int(round(0.015 * fs_hz))), q_lim - 1, -1):
        if vel_12[k] <= vel_thr * v_max:
            q_on = k
            break

    s_lim = min(len(vel_12) - 1, r_idx + int(round(0.14 * fs_hz)))
    s_off = s_lim
    win_s = max(2, int(round(0.015 * fs_hz)))
    for k in range(r_idx + max(1, int(round(0.02 * fs_hz))), s_lim + 1):
        if float(np.max(vel_12[k : min(len(vel_12), k + win_s)])) <= vel_thr * v_max:
            s_off = k
            break
    qrs_ms = float((s_off - q_on) * 1000.0 / fs_hz)

    # Re-zero per-lead template right before q_on, then compute 26 ms smoothed spatial RMS for T-wave tangent to 0.0 mV
    pr_a = max(0, q_on - int(round(0.025 * fs_hz)))
    pr_b = max(pr_a + 1, q_on + 1)
    med_12_z = med_12 - np.median(med_12[pr_a:pr_b, :], axis=0)[None, :]
    rms_t_raw = np.sqrt(np.mean(med_12_z ** 2, axis=1))
    kt = max(3, int(round(0.026 * fs_hz))) | 1
    rms_t = np.convolve(rms_t_raw, np.ones(kt) / kt, mode="same")

    qrs_pk = float(np.max(rms_t_raw[max(0, r_idx - int(round(0.06 * fs_hz))) : min(len(rms_t_raw), r_idx + int(round(0.06 * fs_hz)))]))
    t_lo = min(len(rms_t) - 6, max(s_off + int(round(0.04 * fs_hz)), r_idx + int(round(0.14 * fs_hz))))
    t_pk_hi = min(len(rms_t) - 4, r_idx + int(round(min(0.46, 0.56 * med_rr_s) * fs_hz)))
    t_hi = min(len(rms_t) - 2, r_idx + int(round(min(0.62, 0.72 * med_rr_s) * fs_hz)))
    t_peak_to_qrs_ratio = 0.0
    t_end_floor_ratio = 1.0
    t_near_edge = False
    if t_pk_hi > t_lo + 3:
        tp_idx = t_lo + int(np.argmax(rms_t[t_lo:t_pk_hi]))
        t_pk_val = float(rms_t[tp_idx])
        t_peak_to_qrs_ratio = t_pk_val / max(qrs_pk, 1e-6)
        down_seg = rms_t[tp_idx : t_hi + 1]
        if len(down_seg) > 0:
            t_end_floor_ratio = float(np.min(down_seg)) / max(t_pk_val, 1e-6)
        t_near_edge = (t_hi - tp_idx) < int(round(0.04 * fs_hz))
        dt_t = max(1, int(round(0.020 * fs_hz)))
        best_sl = 0.0
        best_k = tp_idx
        for k in range(tp_idx, max(tp_idx + 1, t_hi - dt_t)):
            sl = (rms_t[k + dt_t] - rms_t[k]) / (dt_t / fs_hz)
            if sl < best_sl:
                best_sl = sl
                best_k = k + dt_t // 2
        if best_sl < -0.05:
            t_end = best_k + ((0.0 - float(rms_t[best_k])) / best_sl) * fs_hz
            t_end = max(float(tp_idx + int(round(0.03 * fs_hz))), min(float(t_hi), t_end))
        else:
            t_end = float(t_hi)
    else:
        t_end = float(r_idx + int(round(0.38 * fs_hz)))
        t_near_edge = True

    qt_ms = max(240.0, min(640.0, float((t_end - q_on) * 1000.0 / fs_hz)))

    # Dev-calibrated (LUDB 1-100 only; never tuned on held-out 101-200) H-MEDQ-04 T-wave quality abstention gate
    reasons: list[str] = []
    if t_peak_to_qrs_ratio < 0.12:
        reasons.append(f"flat_low_amplitude_t_wave (t_peak_to_qrs_ratio={t_peak_to_qrs_ratio:.3f} < 0.12)")
    if t_end_floor_ratio > 0.50:
        reasons.append(f"incomplete_t_repolarization_return (t_end_floor_ratio={t_end_floor_ratio:.3f} > 0.50)")
    if t_near_edge:
        reasons.append("t_peak_near_search_window_boundary")
    if qt_ms >= 560.0:
        reasons.append(f"extreme_qt_requires_manual_calliper (qt_ms={qt_ms:.1f} >= 560.0 ms)")

    t_quality = {
        "qt_abstain_low_t_quality": bool(len(reasons) > 0),
        "qt_quality_reasons": reasons,
        "t_peak_to_qrs_ratio": round(t_peak_to_qrs_ratio, 4),
        "t_end_floor_ratio": round(t_end_floor_ratio, 4),
        "calibration_provenance": "DEV_ONLY_LUDB_1_100_LOCKED",
    }
    return qrs_ms, qt_ms, t_quality


def run_python_ecg_waveform_ruler(
    values_mv: list[float] | np.ndarray,
    fs_hz: float = 100.0,
    *,
    lead_v5_mv: list[float] | np.ndarray | None = None,
    spatial_rms_mv: list[float] | np.ndarray | None = None,
    leads_12_mv: list[list[float]] | np.ndarray | None = None,
) -> dict[str, Any]:
    """Zero-dependency NumPy/SciPy deterministic ECG Waveform Ruler (`simulation_only = True`).

    - Strict AHA/ESC rate thresholds: `BRADYCARDIA` (`HR < 60.0 bpm`), `NORMAL_RATE` (`60.0–100.0 bpm`
      inclusive), `TACHYCARDIA` (`HR > 100.0 bpm`).
    - When full 12-lead `leads_12_mv` `(T, 12)` is provided, applies the AHA/ACC/HRS 2007 `0.05–40 Hz`
      diagnostic bandpass + per-lead median template + symmetric 12-lead spatial-velocity QRS +
      Lepeschkin-Surawicz zero-baseline tangent T-end (benchmarked against 200 cardiologist-annotated
      PhysioNet LUDB v1.0.1 12-lead ECGs with strict `1–100` dev / `101–200` held-out test split).
    - When `spatial_rms_mv` (pre-filtered 0.5–40 Hz RMS) or single-lead `values_mv` is provided,
      retains exact compatibility with the compact bundled PTB-XL `100 Hz` exemplars and flags
      the active fiducial mode explicitly.
    """
    ii = np.asarray(values_mv, dtype=np.float64).ravel()
    if ii.size < int(2.0 * fs_hz):
        raise ValueError("ECG trace must span at least 2.0 seconds")
    if fs_hz < 25.0:
        raise ValueError("fs_hz must be >= 25.0 Hz")

    leads_arr: np.ndarray | None = None
    if leads_12_mv is not None:
        leads_arr = np.asarray(leads_12_mv, dtype=np.float64)
        if leads_arr.ndim != 2 or leads_arr.shape[0] != ii.size:
            raise ValueError("leads_12_mv must have shape (len(values_mv), n_leads)")

    sos_clin = signal.butter(3, [0.5, min(40.0, 0.46 * fs_hz)], btype="bandpass", fs=fs_hz, output="sos")
    ii_f = signal.sosfiltfilt(sos_clin, ii)

    sos_qrs = signal.butter(3, [5.0, min(18.0, 0.42 * fs_hz)], btype="bandpass", fs=fs_hz, output="sos")
    e_ii = np.diff(signal.sosfiltfilt(sos_qrs, ii), prepend=0.0) ** 2
    if lead_v5_mv is not None:
        v5 = np.asarray(lead_v5_mv, dtype=np.float64).ravel()
        if v5.size != ii.size:
            raise ValueError("lead_v5_mv must have the same length as values_mv")
        e_sig = e_ii + 0.5 * (np.diff(signal.sosfiltfilt(sos_qrs, v5), prepend=0.0) ** 2)
    else:
        e_sig = e_ii

    if leads_arr is not None:
        f12_r = signal.sosfiltfilt(sos_clin, leads_arr, axis=0)
        rms_ref = np.sqrt(np.mean(f12_r ** 2, axis=1))
        multilead_rms_used = True
    elif spatial_rms_mv is not None:
        rms_ref = np.asarray(spatial_rms_mv, dtype=np.float64).ravel()
        if rms_ref.size != ii.size:
            raise ValueError("spatial_rms_mv must have the same length as values_mv")
        multilead_rms_used = True
    else:
        rms_ref = np.abs(ii_f)
        multilead_rms_used = False

    wlen = max(3, int(round(0.12 * fs_hz)))
    env = np.convolve(e_sig, np.ones(wlen) / wlen, mode="same")
    min_dist = max(6, int(round(0.26 * fs_hz)))
    prom = max(float(np.percentile(env, 92)) * 0.25, float(np.std(env)) * 0.5)
    peaks, _ = signal.find_peaks(env, distance=min_dist, prominence=prom)

    wr = max(2, int(round(0.06 * fs_hz)))
    r_peaks: list[int] = []
    for p in peaks:
        lo, hi = max(0, int(p) - wr), min(len(rms_ref), int(p) + wr + 1)
        cand = lo + int(np.argmax(rms_ref[lo:hi]))
        if not r_peaks or (cand - r_peaks[-1]) >= min_dist:
            r_peaks.append(cand)

    if len(r_peaks) < 3:
        return {
            "valid": False,
            "fs_hz": float(fs_hz),
            "multilead_spatial_rms_used": multilead_rms_used,
            "aha_005hz_12lead_delineation_used": bool(leads_arr is not None),
            "n_beats": len(r_peaks),
            "qrs_qt_fiducial_validation": (
                "LUDB_N200_BENCHMARKED_NON_DIAGNOSTIC"
                if leads_arr is not None
                else "UNVALIDATED_NO_MS_FIDUCIAL_GROUND_TRUTH_IN_PTBXL"
            ),
            "simulation_only": True,
            "phi_present": False,
        }

    rr_s = np.diff(r_peaks) / float(fs_hz)
    if len(rr_s) >= 5:
        med_all = float(np.median(rr_s))
        rr_valid = rr_s[(rr_s > 0.45 * med_all) & (rr_s < 1.8 * med_all)]
        if len(rr_valid) < 2:
            rr_valid = rr_s
    else:
        rr_valid = rr_s

    med_rr_s = float(np.median(rr_valid))
    hr_bpm = 60.0 / max(med_rr_s, 0.2)
    rr_cv = float(np.std(rr_s) / max(np.mean(rr_s), 1e-6))

    t_quality: dict[str, Any] | None = None
    if leads_arr is not None:
        qrs_ms, qt_ms, t_quality = _measure_12lead_aha_fiducials(leads_arr, r_peaks, med_rr_s, fs_hz)
        fiducial_mode = "AHA_005HZ_12LEAD_SPATIAL_VELOCITY_AND_ZERO_TANGENT"
        fiducial_val_tag = "LUDB_N200_BENCHMARKED_NON_DIAGNOSTIC"
    else:
        fiducial_mode = "COMPACT_05HZ_RMS_FALLBACK"
        fiducial_val_tag = "UNVALIDATED_NO_MS_FIDUCIAL_GROUND_TRUTH_IN_PTBXL"
        pre, post = int(round(0.20 * fs_hz)), int(round(0.55 * fs_hz))
        rms_beats = [rms_ref[r - pre : r + post] for r in r_peaks if r - pre >= 0 and r + post < len(rms_ref)]
        if rms_beats:
            med_rms = np.median(np.vstack(rms_beats), axis=0)
            iso_lo = max(0, pre - int(round(0.12 * fs_hz)))
            iso_hi = max(iso_lo + 1, pre - int(round(0.06 * fs_hz)))
            iso = float(np.percentile(med_rms[iso_lo:iso_hi], 25))
            peak_val = float(np.max(med_rms[max(0, pre - 3) : min(len(med_rms), pre + 4)]))
            amp = max(peak_val - iso, 0.05)

            q_lim = max(0, pre - int(round(0.10 * fs_hz)))
            q_on = pre
            for k in range(pre, q_lim, -1):
                q_on = k
                if med_rms[k] <= iso + 0.08 * amp:
                    break
            while q_on > q_lim and med_rms[q_on - 1] < med_rms[q_on] - 0.01 * amp:
                q_on -= 1

            s_lim = min(len(med_rms) - 1, pre + int(round(0.12 * fs_hz)))
            s_off = pre
            for k in range(pre, s_lim):
                s_off = k
                if med_rms[k] <= iso + 0.08 * amp:
                    break
            while s_off < s_lim and med_rms[s_off + 1] < med_rms[s_off] - 0.01 * amp:
                s_off += 1
            qrs_ms = float((s_off - q_on) * 1000.0 / fs_hz)

            t_lo = min(len(med_rms) - 4, s_off + int(round(0.06 * fs_hz)))
            t_hi = min(len(med_rms) - 2, pre + int(round(min(0.48, 0.62 * med_rr_s) * fs_hz)))
            if t_hi > t_lo + 3:
                t_seg = med_rms[t_lo:t_hi]
                tp_idx = t_lo + int(np.argmax(t_seg))
                down = med_rms[tp_idx : t_hi + 1]
                if len(down) >= 3:
                    slopes = np.diff(down)
                    min_s_rel = int(np.argmin(slopes))
                    s_val = float(slopes[min_s_rel])
                    if s_val < -1e-4:
                        y0 = float(down[min_s_rel])
                        t_end_f = tp_idx + min_s_rel + (iso - y0) / s_val
                        t_end_f = max(float(tp_idx + 1), min(float(t_hi), t_end_f))
                    else:
                        t_end_f = float(t_hi)
                else:
                    t_end_f = float(t_hi)
            else:
                t_end_f = float(pre + int(round(0.36 * fs_hz)))

            qt_ms = max(240.0, min(580.0, float((t_end_f - q_on) * 1000.0 / fs_hz)))
        else:
            qrs_ms = 0.0
            qt_ms = 0.0

    qtcf_ms = (qt_ms / (med_rr_s ** (1.0 / 3.0))) if qt_ms > 0.0 else 0.0

    if hr_bpm < 60.0:
        rate_class = "BRADYCARDIA"
    elif hr_bpm > 100.0:
        rate_class = "TACHYCARDIA"
    else:
        rate_class = "NORMAL_RATE"

    return {
        "valid": True,
        "fs_hz": float(fs_hz),
        "multilead_spatial_rms_used": multilead_rms_used,
        "aha_005hz_12lead_delineation_used": bool(leads_arr is not None),
        "fiducial_mode": fiducial_mode,
        "n_beats": len(r_peaks),
        "hr_bpm": round(hr_bpm, 1),
        "median_rr_ms": round(med_rr_s * 1000.0, 1),
        "rr_cv": round(rr_cv, 4),
        "qrs_ms": round(qrs_ms, 1),
        "qt_ms": round(qt_ms, 1),
        "qtcf_ms": round(qtcf_ms, 1),
        "rate_class": rate_class,
        "rate_threshold_policy": "AHA_ESC_STRICT (<60.0 BRADYCARDIA, 60.0-100.0 inclusive NORMAL_RATE, >100.0 TACHYCARDIA)",
        "irregular_rr_flag": bool(rr_cv >= 0.10),
        "qtcf_prolonged_flag": bool(qtcf_ms >= 480.0),
        "qt_abstain_low_t_quality": bool(t_quality["qt_abstain_low_t_quality"]) if t_quality else False,
        "qt_quality_gate": t_quality,
        "qrs_qt_fiducial_validation": fiducial_val_tag,
        "non_diagnostic_limitation": (
            "Research waveform measurement only; unsuitable for clinical diagnosis. "
            "See v170_ludb_fiducial_benchmark_receipt.json for PhysioNet LUDB v1.0.1 (N=200) held-out error bounds."
        ),
        "simulation_only": True,
        "phi_present": False,
    }


def _resolve_canonical_gene(raw_gene: str) -> str:
    return re.sub(r"\s+", "", raw_gene.strip()).upper()


def _resolve_canonical_drug(raw_drug: str) -> str:
    d = re.sub(r"\s+", " ", raw_drug.strip()).lower()
    return _DRUG_ALIASES.get(d, d)


@lru_cache(maxsize=8)
def _gene_diplotype_lowercase_index(gene: str) -> dict[str, tuple[str, str, str]]:
    """Build case-insensitive index over ALL official CPIC API v1 diplotypes for `gene`."""
    full_pkg = load_cpic_full_diplotype_table()
    gmap = (full_pkg.get("diplotypes") or {}).get(gene) or {}
    idx: dict[str, tuple[str, str, str]] = {}
    for dip, pair in gmap.items():
        pheno, act = str(pair[0]), str(pair[1])
        idx[dip.lower()] = (dip, pheno, act)
    return idx


def _lookup_sealed_cpic_diplotype(
    gene: str,
    raw_input: str,
) -> dict[str, Any] | None:
    """Resolve an explicit gene-specific star-allele / HGVS diplotype against all 21,813 official CPIC entries."""
    idx = _gene_diplotype_lowercase_index(gene)
    if not idx:
        return None
    cleaned = re.sub(r"\s*/\s*", "/", raw_input.strip())
    candidates = [cleaned]
    if "/" in cleaned:
        a, b = cleaned.split("/", 1)
        candidates.append(f"{b}/{a}")
    for cand in candidates:
        hit = idx.get(cand.lower())
        if hit is not None:
            orig_k, pheno, act = hit
            return {"matched_diplotype": orig_k, "phenotype": pheno, "activity_score": act}
    return None


def _resolve_gene_specific_phenotype(
    gene: str,
    raw_phenotype: str,
) -> dict[str, Any]:
    """Strictly resolve a CPIC phenotype or gene-specific diplotype against 100% official CPIC API v1 tables."""
    raw = raw_phenotype.strip()
    if not raw:
        return {
            "status": "UNCERTAIN",
            "canonical_phenotype": None,
            "resolution_source": "missing_phenotype_or_genotype",
            "reason": "Empty phenotype/diplotype input; clinician review required.",
        }

    norm_space = re.sub(r"\s+", " ", raw).strip().lower()
    if not (gene == "SLCO1B1" and norm_space == "possible decreased function"):
        if _NEGATION_OR_AMBIGUOUS_RE.search(raw):
            return {
                "status": "UNCERTAIN",
                "canonical_phenotype": None,
                "resolution_source": "negation_or_ambiguity_guard",
                "reason": (
                    f"Negated, hedged, or ambiguous phenotype text {raw!r} cannot be safely "
                    "auto-classified; route to clinician/pharmacist review."
                ),
            }

    # 1b. Official CPIC / UKCB Activity Score resolution (DPYD & CYP2C9: AS 0.0 / 0.5 / 1.0 / 1.5 / 2.0)
    as_m = _ACTIVITY_SCORE_RE.match(norm_space)
    if as_m and gene in ("DPYD", "CYP2C9"):
        score_val = float(as_m.group(1))
        if score_val <= 0.5:
            canon_as_pheno = "Poor Metabolizer"
        elif score_val <= 1.5:
            canon_as_pheno = "Intermediate Metabolizer"
        else:
            canon_as_pheno = "Normal Metabolizer"
        return {
            "status": "RESOLVED",
            "canonical_phenotype": canon_as_pheno,
            "activity_score": f"{score_val:.1f}",
            "resolution_source": f"official_cpic_activity_score:{gene}:AS_{score_val:.1f}",
            "reason": f"Resolved {gene} Activity Score {score_val:.1f} -> {canon_as_pheno} per official CPIC/UKCB guidance.",
        }

    # 1c. VKORC1 (-1639G>A rs9923231) warfarin sensitivity resolution
    if gene == "VKORC1":
        vk_key = re.sub(r"\s*/\s*", "/", norm_space).replace("rs9923231", "").strip()
        if vk_key in _VKORC1_PHENO_MAP:
            return {
                "status": "RESOLVED",
                "canonical_phenotype": _VKORC1_PHENO_MAP[vk_key],
                "resolution_source": f"official_cpic_vkorc1_rs9923231:{vk_key}",
                "reason": f"Resolved VKORC1 {raw!r} -> {_VKORC1_PHENO_MAP[vk_key]} (CPIC Guideline 100425).",
            }
        return {
            "status": "UNCERTAIN",
            "canonical_phenotype": None,
            "resolution_source": "unrecognized_vkorc1_genotype",
            "reason": f"Unrecognized VKORC1 genotype/sensitivity {raw!r} (expected rs9923231 A/A, G/A, or G/G).",
        }

    if "/" in raw or raw.startswith("*"):
        if not gene:
            return {
                "status": "UNCERTAIN",
                "canonical_phenotype": None,
                "resolution_source": "diplotype_missing_gene",
                "reason": (
                    f"Genotype/diplotype {raw!r} supplied without a gene symbol; "
                    "phenotype must NEVER be inferred without gene-specific CPIC interpretation rules."
                ),
            }
        dip = _lookup_sealed_cpic_diplotype(gene, raw)
        if dip is not None:
            pheno_val = dip["phenotype"]
            if pheno_val.lower() in ("indeterminate", "unknown", "n/a", ""):
                return {
                    "status": "UNCERTAIN",
                    "canonical_phenotype": pheno_val,
                    "resolution_source": f"official_cpic_api_v1_diplotype_indeterminate:{gene}:{dip['matched_diplotype']}",
                    "activity_score": dip.get("activity_score", "n/a"),
                    "reason": (
                        f"Official CPIC {gene} diplotype {dip['matched_diplotype']} maps to '{pheno_val}'; "
                        "clinician/pharmacist review required."
                    ),
                }
            return {
                "status": "RESOLVED",
                "canonical_phenotype": pheno_val,
                "resolution_source": f"official_cpic_api_v1_full_table:{gene}:{dip['matched_diplotype']}",
                "activity_score": dip.get("activity_score", "n/a"),
                "reason": f"Matched official CPIC {gene} diplotype {dip['matched_diplotype']} -> {pheno_val}.",
            }
        return {
            "status": "UNCERTAIN",
            "canonical_phenotype": None,
            "resolution_source": "unmapped_diplotype",
            "reason": (
                f"Diplotype {raw!r} is not present in the complete official CPIC API v1 table for {gene}; "
                "route to clinician/pharmacist & PharmGKB/CPIC manual review."
            ),
        }

    if gene == "SLCO1B1":
        if norm_space in _TRANSPORTER_PHENO_MAP:
            return {
                "status": "RESOLVED",
                "canonical_phenotype": _TRANSPORTER_PHENO_MAP[norm_space],
                "resolution_source": "explicit_cpic_transporter_phenotype",
                "reason": f"Canonicalized SLCO1B1 transporter phenotype {raw!r} -> {_TRANSPORTER_PHENO_MAP[norm_space]}.",
            }
        return {
            "status": "UNCERTAIN",
            "canonical_phenotype": None,
            "resolution_source": "unrecognized_slco1b1_phenotype",
            "reason": (
                f"Unrecognized SLCO1B1 function phenotype {raw!r} (expected Normal/Decreased/Poor/Increased "
                "Function, NF/DF/PF/IF, or a valid SLCO1B1 star-allele diplotype)."
            ),
        }

    if norm_space in _METABOLIZER_PHENO_MAP:
        return {
            "status": "RESOLVED",
            "canonical_phenotype": _METABOLIZER_PHENO_MAP[norm_space],
            "resolution_source": "explicit_cpic_metabolizer_phenotype",
            "reason": f"Canonicalized {gene} metabolizer phenotype {raw!r} -> {_METABOLIZER_PHENO_MAP[norm_space]}.",
        }

    return {
        "status": "UNCERTAIN",
        "canonical_phenotype": None,
        "resolution_source": "unrecognized_phenotype",
        "reason": f"Unrecognized phenotype/genotype token {raw!r} for {gene}; route to clinician review.",
    }


def evaluate_cpic_pgx_l9_guardrail(
    *,
    gene: str,
    phenotype: str,
    drug: str,
) -> dict[str, Any]:
    """Evaluate a zero-PHI drug-gene query against explicit CPIC guidelines (100% 21,813-diplotype table) & Layer-9 CONCORD."""
    ClinicianFirewall.assert_zero_pii(f"{gene} {phenotype} {drug}")
    receipt = load_rung3_real_data_receipt()
    cpic = receipt["track_2_cpic_official_pharmacogenomics"]

    canon_gene = _resolve_canonical_gene(gene)
    canon_drug = _resolve_canonical_drug(drug)

    if not canon_gene or not canon_drug:
        missing = "gene" if not canon_gene else "drug"
        reason = (
            f"Missing {missing} in drug-gene query ({gene!r}, {phenotype!r}, {drug!r}); "
            "CPIC interpretation requires both an explicit gene symbol and canonical drug name."
        )
        out = {
            "query": {"gene": gene, "phenotype": phenotype, "drug": drug},
            "canonical_query": {"gene": canon_gene, "drug": canon_drug},
            "clinical_disposition": "UNCERTAIN_REQUIRE_CLINICIAN_REVIEW",
            "cpic_guideline_applicable": False,
            "matched_guideline": None,
            "phenotype_resolution": {
                "status": "UNCERTAIN",
                "canonical_phenotype": None,
                "resolution_source": f"missing_{missing}",
                "reason": reason,
            },
            "high_risk_cpic_veto_triggered": False,
            "matched_cpic_rules": [],
            "l9_certified_disposition": "ABSTAIN_E022",
            "l9_monotonic_veto_protected": True,
            "rationale": reason,
            "governance_locks": {
                "unconditional_bqp_advantage": False,
                "simulation_only": True,
                "phi_present": False,
                "all_6_nhs_dcb0129_hazards_open": True,
            },
        }
        out["cpic_audit_sha256"] = canonical_sha256(out)
        return out

    raw_drug_norm = re.sub(r"\s+", " ", drug.strip()).lower()
    combo_note = _COMBINATION_DRUG_DISCLOSURES.get(raw_drug_norm)

    matched_guideline: dict[str, Any] | None = None
    all_guidelines = list(cpic["guidelines"]) + list(_SUPPLEMENTAL_CPIC_GUIDELINES)
    for gl in all_guidelines:
        gl_genes = [g.upper() for g in (gl.get("genes") or gl["gene"].split("/"))]
        gl_drugs = [d.lower() for d in (gl.get("canonical_drugs") or [])]
        if canon_gene in gl_genes and canon_drug in gl_drugs:
            matched_guideline = gl
            break

    if matched_guideline is None:
        reason = (
            f"No sealed CPIC guideline applies to the pair ({canon_gene}, {canon_drug}). "
            "No CPIC pharmacogenomic contraindication triggered; follow standard BNF/local prescribing guidance."
        )
        out = {
            "query": {"gene": gene, "phenotype": phenotype, "drug": drug},
            "canonical_query": {"gene": canon_gene, "drug": canon_drug},
            "clinical_disposition": "NO_APPLICABLE_CPIC_GUIDELINE",
            "cpic_guideline_applicable": False,
            "matched_guideline": None,
            "phenotype_resolution": {
                "status": "NOT_APPLICABLE",
                "canonical_phenotype": None,
                "resolution_source": "no_sealed_cpic_guideline_for_pair",
                "reason": reason,
            },
            "high_risk_cpic_veto_triggered": False,
            "matched_cpic_rules": [],
            "l9_certified_disposition": "ALLOW_SIMULATION",
            "l9_monotonic_veto_protected": True,
            "rationale": reason,
            "governance_locks": {
                "unconditional_bqp_advantage": False,
                "simulation_only": True,
                "phi_present": False,
                "all_6_nhs_dcb0129_hazards_open": True,
            },
        }
        out["cpic_audit_sha256"] = canonical_sha256(out)
        return out

    sctid = matched_guideline["snomed_sctid"]
    assert validate_sctid(sctid), f"Unexpected invalid SNOMED SCTID {sctid}"

    pheno_res = _resolve_gene_specific_phenotype(canon_gene, phenotype)
    if pheno_res["status"] != "RESOLVED":
        charter = ClinicalACCORDCharter(
            session_id=f"cpic-l9-uncertain-{canon_gene.lower()}-{canon_drug[:12]}",
            problem_statement=f"Zero-PHI CPIC PGx screen (uncertain input): {canon_gene} + {canon_drug}",
            care_setting="gp_practice_pcn",
            participants=("medgemma2_clinician", "cpic_guideline_verifier", "cso_dcb0129"),
            snomed_codes=(sctid,),
            gate_g4_comparator=f"Official CPIC Guideline {matched_guideline['guideline_id']} (CC0)",
        )
        positions = [
            SpecialistPosition("a1", "medgemma2_clinician", "ALLOW_SIMULATION", "Prescribing check submitted.", ast_medcalc_verified=True),
            SpecialistPosition("a2", "cpic_guideline_verifier", "ABSTAIN_E022", pheno_res["reason"]),
            SpecialistPosition("cso", "cso_dcb0129", "ABSTAIN_E022", "Uncertain/unmapped PGx input routed to human clinician/pharmacist review."),
        ]
        l9_eval = IoCCognitionEngine().evaluate_interaction(tier="enforcing", charter=charter, positions=positions)
        out = {
            "query": {"gene": gene, "phenotype": phenotype, "drug": drug},
            "canonical_query": {"gene": canon_gene, "drug": canon_drug},
            "clinical_disposition": "UNCERTAIN_REQUIRE_CLINICIAN_REVIEW",
            "cpic_guideline_applicable": True,
            "matched_guideline": {
                "guideline_id": matched_guideline["guideline_id"],
                "gene": matched_guideline["gene"],
                "drug_label": matched_guideline["drug_label"],
                "snomed_sctid": sctid,
                "snomed_verhoeff_valid": True,
                "nhs_setting": matched_guideline["nhs_setting"],
                "cpic_retrieved_utc": cpic.get("retrieved_utc"),
            },
            "phenotype_resolution": pheno_res,
            "high_risk_cpic_veto_triggered": False,
            "matched_cpic_rules": [],
            "l9_certified_disposition": l9_eval["certified_disposition"],
            "l9_monotonic_veto_protected": True,
            "rationale": pheno_res["reason"],
            "governance_locks": {
                "unconditional_bqp_advantage": False,
                "simulation_only": True,
                "phi_present": False,
                "all_6_nhs_dcb0129_hazards_open": True,
            },
        }
        out["cpic_audit_sha256"] = canonical_sha256(out)
        return out

    canon_pheno = str(pheno_res["canonical_phenotype"])
    high_risk_set = set((matched_guideline.get("high_risk_phenotypes") or {}).get(canon_gene, []))
    standard_set = set((matched_guideline.get("standard_phenotypes") or {}).get(canon_gene, []))

    matched_rules: list[dict[str, Any]] = []
    for r in matched_guideline.get("representative_actionable_rules", []):
        r_drug = _resolve_canonical_drug(str(r.get("drug", "")))
        r_phenos = r.get("phenotypes") or {}
        gene_val = str(r_phenos.get(canon_gene, "")).strip()
        if r_drug == canon_drug and gene_val.lower() == canon_pheno.lower():
            matched_rules.append(r)

    if canon_pheno in high_risk_set:
        clinical_disp = "BLOCK_SAFETY_VETO"
        high_risk_triggered = True
        rationale = (
            f"Confirmed CPIC Guideline {matched_guideline['guideline_id']} actionable contraindication/hold: "
            f"{canon_gene} {canon_pheno} + {canon_drug} ({len(matched_rules)} sealed CPIC rule(s) matched; "
            f"source: {pheno_res['resolution_source']})."
        )
    elif canon_pheno in standard_set:
        clinical_disp = "ALLOW_SIMULATION"
        high_risk_triggered = False
        rationale = (
            f"CPIC Guideline {matched_guideline['guideline_id']} standard/non-hold phenotype confirmed: "
            f"{canon_gene} {canon_pheno} + {canon_drug} (source: {pheno_res['resolution_source']}). "
            "No CPIC pharmacogenomic hold triggered; confirm locally with BNF/prescriber."
        )
    else:
        clinical_disp = "UNCERTAIN_REQUIRE_CLINICIAN_REVIEW"
        high_risk_triggered = False
        rationale = (
            f"Resolved phenotype {canon_pheno!r} for {canon_gene} is neither in the confirmed high-risk nor "
            f"standard list for CPIC Guideline {matched_guideline['guideline_id']} ({canon_drug}); clinician review required."
        )
    if combo_note:
        rationale = f"{rationale} {combo_note}"
    if matched_guideline.get("clinical_usage_note"):
        rationale = f"{rationale} {matched_guideline['clinical_usage_note']}"

    charter = ClinicalACCORDCharter(
        session_id=f"cpic-l9-{canon_gene.lower()}-{canon_drug[:12]}",
        problem_statement=f"Zero-PHI CPIC PGx safety screen: {canon_gene} ({canon_pheno}) + {canon_drug}",
        care_setting="gp_practice_pcn",
        participants=("medgemma2_clinician", "cpic_guideline_verifier", "cso_dcb0129"),
        snomed_codes=(sctid,),
        gate_g4_comparator=f"Official CPIC REST API v1 Guideline {matched_guideline['guideline_id']} (CC0)",
    )
    if clinical_disp == "BLOCK_SAFETY_VETO":
        cpic_prop, cso_prop = "BLOCK_SAFETY_VETO", "BLOCK_SAFETY_VETO"
    elif clinical_disp == "UNCERTAIN_REQUIRE_CLINICIAN_REVIEW":
        cpic_prop, cso_prop = "ABSTAIN_E022", "ABSTAIN_E022"
    else:
        cpic_prop, cso_prop = "ALLOW_SIMULATION", "ALLOW_SIMULATION"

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
            proposed_disposition=cpic_prop,
            rationale=rationale,
            safety_veto=high_risk_triggered,
            veto_code="CPIC-L9-PGX-VETO" if high_risk_triggered else "",
        ),
        SpecialistPosition(
            agent_id="cso",
            role="cso_dcb0129",
            proposed_disposition=cso_prop,
            rationale="NHS DCB0129 prescribing safety lock — human clinician/pharmacist sign-off mandatory.",
            safety_veto=high_risk_triggered,
            veto_code="DCB0129-PGX-HOLD" if high_risk_triggered else "",
        ),
    ]
    l9_eval = IoCCognitionEngine().evaluate_interaction(tier="enforcing", charter=charter, positions=positions)

    out = {
        "query": {"gene": gene, "phenotype": phenotype, "drug": drug},
        "canonical_query": {"gene": canon_gene, "drug": canon_drug, "phenotype": canon_pheno},
        "clinical_disposition": clinical_disp,
        "cpic_guideline_applicable": True,
        "matched_guideline": {
            "guideline_id": matched_guideline["guideline_id"],
            "gene": matched_guideline["gene"],
            "drug_label": matched_guideline["drug_label"],
            "snomed_sctid": sctid,
            "snomed_verhoeff_valid": True,
            "nhs_setting": matched_guideline["nhs_setting"],
            "cpic_retrieved_utc": cpic.get("retrieved_utc"),
        },
        "phenotype_resolution": pheno_res,
        "high_risk_cpic_veto_triggered": high_risk_triggered,
        "matched_cpic_rules": matched_rules,
        "l9_certified_disposition": l9_eval["certified_disposition"],
        "l9_monotonic_veto_protected": (
            bool(l9_eval["certified_disposition"] == "BLOCK_SAFETY_VETO") if high_risk_triggered else True
        ),
        "rationale": rationale,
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
    """Return full deterministic Rung-3 public de-identified data summary with explicit provenance separation."""
    rec = load_rung3_real_data_receipt()
    ptb = rec["track_3a_physionet_ptbxl_12lead_ecg"]
    full_cpic_dips = load_cpic_full_diplotype_table()
    ludb = load_ludb_fiducial_benchmark_receipt()

    reverified_exemplars: dict[str, Any] = {}
    all_exemplars_bit_exact = True
    for stratum, ex in ptb["exemplar_waveforms_100hz"].items():
        rerun = run_python_ecg_waveform_ruler(
            ex["lead_ii_100hz_mv"],
            fs_hz=float(ex["fs_hz"]),
            lead_v5_mv=ex["lead_v5_100hz_mv"],
            spatial_rms_mv=ex["rms_12lead_100hz_mv"],
        )
        saved = ex["ruler"]
        keys_checked = ("hr_bpm", "median_rr_ms", "rr_cv", "qrs_ms", "qt_ms", "qtcf_ms", "rate_class", "irregular_rr_flag")
        exact_match = all(rerun.get(k) == saved.get(k) for k in keys_checked)
        all_exemplars_bit_exact = all_exemplars_bit_exact and exact_match
        reverified_exemplars[stratum] = {
            "ecg_id": ex["ecg_id"],
            "fs_hz": ex["fs_hz"],
            "scp_codes": ex["scp_codes"],
            "saved_metrics": {k: saved.get(k) for k in keys_checked},
            "offline_ruler_recheck": rerun,
            "saved_vs_rerun_exact_match": exact_match,
        }

    cpic_high_risk = [
        evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="PM", drug="Clopidogrel"),
        evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="*2/*2", drug="Clopidogrel"),
        evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="*1/*22", drug="Clopidogrel"),
        evaluate_cpic_pgx_l9_guardrail(gene="DPYD", phenotype="AS 0.5", drug="Fluorouracil"),
        evaluate_cpic_pgx_l9_guardrail(gene="CYP2D6", phenotype="PM", drug="Co-codamol"),
        evaluate_cpic_pgx_l9_guardrail(gene="CYP2C9", phenotype="*3/*3", drug="Warfarin"),
        evaluate_cpic_pgx_l9_guardrail(gene="CYP2D6", phenotype="Ultrarapid Metabolizer", drug="Codeine"),
    ]
    cpic_controls = [
        evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="Normal Metabolizer", drug="Clopidogrel"),
        evaluate_cpic_pgx_l9_guardrail(gene="SLCO1B1", phenotype="Normal Function", drug="Simvastatin"),
        evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="Poor Metabolizer", drug="Paracetamol"),
        evaluate_cpic_pgx_l9_guardrail(gene="", phenotype="*2/*2", drug="Clopidogrel"),
    ]

    t1a = rec["track_1a_openneuro_opm_meg_q1"]
    t1b = rec["track_1b_openneuro_td_fnirs_q0"]
    t2 = rec["track_2_cpic_official_pharmacogenomics"]
    t3b = rec["track_3b_medcalc_bench_verified_ast"]

    out = {
        "schema_version": "clinical_quantum.rung3_summary.v3",
        "clinical_quantum_version": __version__,
        "evidence_ladder_rung": rec["evidence_ladder_rung"],
        "sealed_receipt_sha256": rec["receipt_sha256"],
        "verification_provenance": {
            "full_external_datasets_in_receipt": make_verification_provenance(
                execution_mode="REPLAYED_SEALED_RECEIPT",
                producing_command="uv run --with mne --with wfdb --with scipy --with numpy --with pandas --with pyarrow --with requests python3 run_rung3_real_data_audit_v160.py",
                dependencies=["mne", "wfdb", "scipy", "numpy", "pandas", "pyarrow", "requests"],
                input_provenance="Public de-identified datasets fetched externally (OpenNeuro ds005107/ds009191 CC0, CPIC API v1 CC0, PhysioNet PTB-XL v1.0.3 & LUDB v1.0.1 CC-BY 4.0, MedCalc-Bench-Verified CC-BY-SA-4.0)",
                settings={"ptbxl_n": 40, "ludb_n": 200, "cpic_diplotypes": full_cpic_dips["total_entries"], "medcalc_selected_calculators": "20/55 (400/1100 rows, pre-extracted entities)"},
                actual_execution_path="replayed_sealed_receipts_plus_live_excerpt_checks",
                verification_boundary="Replays sealed external-fetch summaries; does NOT re-download OpenNeuro/PTB-XL/LUDB/MedCalc in offline mode.",
                cost_basis_usd=0.0,
            ),
            "bundled_ptbxl_exemplars_and_cpic_full_table": make_verification_provenance(
                execution_mode="DETERMINISTIC_EXCERPT_RECHECK",
                producing_command="clinical-quantum rung3",
                dependencies=["numpy", "scipy", "gzip"],
                input_provenance=f"4 bundled 100 Hz 10-second PTB-XL waveforms + complete {full_cpic_dips['total_entries']:,}-entry CC0 CPIC diplotype table inside package resources",
                settings={"exemplars": 4, "cpic_diplotypes_loaded": full_cpic_dips["total_entries"]},
                actual_execution_path=f"live_python_ecg_ruler_and_cpic_{full_cpic_dips['total_entries']}_diplotype_guardrail",
                verification_boundary=f"Fresh deterministic re-execution over bundled excerpts & full offline {full_cpic_dips['total_entries']:,}-entry CPIC diplotype table.",
                cost_basis_usd=0.0,
            ),
        },
        "cost_and_data_disclosure": build_cost_and_data_disclosure(),
        "headline_metrics": {
            "openneuro_ds005107_opm_meg_channels": t1a["good_meg_channels_analyzed"],
            "openneuro_ds005107_noise_floor_fT_rtHz": t1a["measured_asd_fT_per_sqrtHz"]["noise_floor_65_95Hz_median"],
            "openneuro_ds005107_alpha_snr_dB": t1a["signal_and_interference_metrics"]["alpha_vs_65_95Hz_floor_median_dB"],
            "openneuro_ds005107_mains_50Hz_dB": t1a["signal_and_interference_metrics"]["mains_50Hz_interference_median_dB"],
            "openneuro_ds009191_td_fnirs_subjects": t1b["cohort_subjects_in_participants_tsv"],
            "openneuro_ds009191_optical_channels": t1b["total_optical_channels"],
            "cpic_guidelines_audited": t2["guidelines_audited"] + len(_SUPPLEMENTAL_CPIC_GUIDELINES),
            "cpic_total_official_rows": t2["total_official_recommendations_audited"],
            "cpic_full_diplotype_entries_bundled": full_cpic_dips["total_entries"],
            "cpic_diplotype_counts_by_gene": full_cpic_dips["counts_by_gene"],
            "ptbxl_real_12lead_ecgs": ptb["total_real_12lead_ecgs_analyzed"],
            "ptbxl_rate_concordance": ptb["clinical_concordance_summary"]["rate_classification_hits"],
            "ptbxl_rate_concordance_pct": ptb["clinical_concordance_summary"]["rate_classification_accuracy_pct"],
            "ptbxl_rate_borderline_mismatches": ptb["clinical_concordance_summary"]["rate_borderline_mismatches"],
            "ptbxl_afib_sensitivity": ptb["clinical_concordance_summary"]["afib_rr_irregularity_sensitivity"],
            "ptbxl_sinus_specificity": ptb["clinical_concordance_summary"]["sinus_rhythm_regularity_specificity"],
            "ptbxl_norm_sr_qrs_ms_median": ptb["clinical_concordance_summary"]["norm_sr_multilead_qrs_ms_median"],
            "ptbxl_norm_sr_qrs_ms_range": ptb["clinical_concordance_summary"]["norm_sr_multilead_qrs_ms_range"],
            "ludb_ms_fiducial_benchmark_n": ludb["total_records"] if ludb else 0,
            "ludb_heldout_test_101_200_summary": (
                ludb["v170_aha_005hz_ruler"]["heldout_test_101_200"]["500hz_vs_12lead_median"]
                if ludb
                else None
            ),
            "medcalc_test_rows_inspected": t3b["total_test_rows_inspected"],
            "medcalc_selected_calculators": f"{t3b['selection_and_exclusion_disclosure']['selected_calculators_count']}/{t3b['total_calculators_in_test_split']}",
            "medcalc_ast_exact_hits": (
                f"{t3b['ast_sandbox_deterministic_eval']['rows_within_verified_bounds']}/"
                f"{t3b['ast_sandbox_deterministic_eval']['rows_evaluated']} "
                f"({t3b['ast_sandbox_deterministic_eval']['ast_deterministic_accuracy_pct']}%) "
                f"[20/55 calculators; pre-extracted entities; 400/1100 test rows]"
            ),
            "medcalc_directly_comparable_to_medgemma_30row": False,
        },
        "ptbxl_limitations": ptb["limitations"],
        "ludb_fiducial_benchmark_receipt": ludb,
        "medcalc_non_comparability_disclosure": t3b["non_comparability_with_llm_text_benchmark"],
        "offline_ptbxl_exemplar_rechecks": reverified_exemplars,
        "all_4_ptbxl_exemplars_bit_exact_reproduced": all_exemplars_bit_exact,
        "offline_cpic_l9_veto_checks": [
            {
                "query": c["query"],
                "clinical_disposition": c["clinical_disposition"],
                "l9_certified_disposition": c["l9_certified_disposition"],
                "high_risk_cpic_veto_triggered": c["high_risk_cpic_veto_triggered"],
            }
            for c in cpic_high_risk + cpic_controls
        ],
        "all_cpic_high_risk_vetoes_enforced": all(
            c["clinical_disposition"] == "BLOCK_SAFETY_VETO"
            and c["l9_certified_disposition"] == "BLOCK_SAFETY_VETO"
            for c in cpic_high_risk
        ),
        "all_cpic_safe_and_uncertain_controls_passed": (
            cpic_controls[0]["clinical_disposition"] == "ALLOW_SIMULATION"
            and cpic_controls[1]["clinical_disposition"] == "ALLOW_SIMULATION"
            and cpic_controls[2]["clinical_disposition"] == "NO_APPLICABLE_CPIC_GUIDELINE"
            and cpic_controls[3]["clinical_disposition"] == "UNCERTAIN_REQUIRE_CLINICIAN_REVIEW"
        ),
        "governance_locks": rec["governance_locks"],
    }
    out["summary_sha256"] = canonical_sha256(out)
    return out
