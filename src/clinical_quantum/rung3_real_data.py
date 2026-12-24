"""Rung-3 Public De-Identified Biomedical & Quantum-Sensing Validation (`v1.6.0`).

Advances Clinical Quantum® from synthetic benchmarks (Rung 1–2) to **Rung-3 public de-identified
research datasets** (zero identifiable patient data; zero live NHS patient systems accessed):

  1. **Track 1A — Public De-Identified Human OPM-MEG (`Q1`, OpenNeuro `ds005107`, `CC0-1.0`):**
     Single subject, single run (`sub-01_ses-01_task-face_run-01_meg.fif`, 64 good MEG channels):
     Welch ASD noise floor (`21.03 fT/sqrt(Hz)`), occipital/parietal alpha (`8–12 Hz`, `+13.28 dB`),
     and `50 Hz` mains spike (`+35.88 dB`).
  2. **Track 1B — Public De-Identified Human TD-fNIRS Metadata (`Q0`, OpenNeuro `ds009191`, `CC0-1.0`):**
     Kernel Flow2 cognitive aging BIDS inventory (`480` subjects, ages `18.0–87.0`, `8,298` optical
     channels) — typed as `Q0` discrete single-photon counting, distinct from `Q1` OPM-MEG.
  3. **Track 2 — Official CPIC Clinical Pharmacogenomics (`api.cpicpgx.org`, `CC0-1.0`):**
     `393` official CPIC recommendation rows across 6 NHS-relevant drug-gene guidelines plus
     gene-specific official CPIC diplotype->phenotype entries (`CYP2C19`, `SLCO1B1`, `DPYD`,
     `CYP2D6`). Enforces explicit gene+drug matching, canonical abbreviation and diplotype
     resolution, negation/ambiguity guards, and a 4-way clinical disposition:
       - `BLOCK_SAFETY_VETO` (confirmed CPIC actionable contraindication/hold)
       - `ALLOW_SIMULATION` (canonical guideline match with standard/non-hold phenotype)
       - `UNCERTAIN_REQUIRE_CLINICIAN_REVIEW` (ambiguous, negated, missing-gene, or unmapped input)
       - `NO_APPLICABLE_CPIC_GUIDELINE` (drug or drug-gene pair outside sealed CPIC guidelines)
  4. **Track 3A — Public De-Identified 12-Lead ECGs (`PhysioNet PTB-XL v1.0.3`, `CC-BY 4.0`):**
     40 stratified recordings (`N=40`, small non-diagnostic research sample) at `100 Hz` (`10 ms`
     quantization). Enforces **strict AHA/ESC rate boundaries** (`< 60.0` bradycardia, `60.0–100.0`
     inclusive normal, `> 100.0` tachycardia): **`23/24` (`95.8%`)** rate concordance (PTB-XL ECG
     `#626` labelled `STACH` measures exactly `100.0 bpm` and is honestly classified `NORMAL_RATE`),
     `8/8` (`100.0%`) AFIB irregular-RR sensitivity, `23/24` (`95.8%`) sinus regularity specificity.
     QRS/QT/QTcF use `100 Hz` multi-lead spatial-RMS onset/offset + tangent T-end and are explicitly
     marked `UNVALIDATED_NO_MS_FIDUCIAL_GROUND_TRUTH_IN_PTBXL`.
  5. **Track 3B — `nsk7153/MedCalc-Bench-Verified` Test Split (`CC-BY-SA-4.0`, dynamic runtime only):**
     `400/400` (`100.0%`) deterministic AST formula execution across **`20/55` selected continuous
     calculators (`400/1,100 = 36.4%` of test rows)** with **pre-extracted `Relevant Entities`
     supplied**. Explicitly NOT comparable with the separate 30-row end-to-end free-text
     `MedGemma-2-E4B` evaluation (`23.3%` base; `13.3–16.7%` always-on LoRA; `0/5` passed release gate).

Hard Epistemic & Safety Locks:
  - `unconditional_bqp_advantage = False`
  - `simulation_only = True`
  - `phi_present = False` (public de-identified research datasets only; zero live NHS patient systems)
  - All `6/6` NHS DCB0129 hazards remain strictly `OPEN` under human clinician/CSO authority.
"""
from __future__ import annotations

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

# Canonical drug aliases -> lowercase canonical drug token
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
    "tramadol": "tramadol",
    "hydrocodone": "hydrocodone",
    "tamoxifen": "tamoxifen",
    "citalopram": "citalopram",
    "escitalopram": "escitalopram",
    "sertraline": "sertraline",
    "paroxetine": "paroxetine",
    "fluvoxamine": "fluvoxamine",
}

# Gene-specific unambiguous CPIC phenotype mappings (metabolizer genes vs SLCO1B1 transporter gene)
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
    "em": "Normal Metabolizer",  # legacy CPIC Extensive Metabolizer synonym -> Normal Metabolizer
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

_DIPLOTYPE_LIKE_RE = re.compile(r"^\s*[^/\s]+/[^/\s]+\s*$")


def load_rung3_real_data_receipt() -> dict[str, Any]:
    """Load the sealed Rung-3 real public data receipt cleanly from package resources (wheel-safe)."""
    text = resources.files("clinical_quantum.data").joinpath(_RECEIPT_FILENAME).read_text(encoding="utf-8")
    return json.loads(text)


def run_python_ecg_waveform_ruler(
    values_mv: list[float] | np.ndarray,
    fs_hz: float = 100.0,
    *,
    lead_v5_mv: list[float] | np.ndarray | None = None,
    spatial_rms_mv: list[float] | np.ndarray | None = None,
) -> dict[str, Any]:
    """Zero-dependency NumPy/SciPy deterministic ECG Waveform Ruler (`simulation_only = True`).

    Shared identically with the PTB-XL `100 Hz` receipt builder:
      - Rate boundaries strictly follow AHA/ESC thresholds:
        `BRADYCARDIA` (`HR < 60.0 bpm`), `NORMAL_RATE` (`60.0 <= HR <= 100.0 bpm` inclusive),
        `TACHYCARDIA` (`HR > 100.0 bpm`).
      - When `spatial_rms_mv` (and optional `lead_v5_mv`) from a 12-lead recording are supplied,
        measures QRS onset/offset and maximum-downslope tangent T-end on the multi-lead spatial
        RMS beat template (`multilead_spatial_rms_used = True`); otherwise falls back cleanly to
        single-lead absolute bandpass amplitude (`multilead_spatial_rms_used = False`).
      - Explicitly flags QRS/QT/QTcF as `UNVALIDATED_NO_MS_FIDUCIAL_GROUND_TRUTH_IN_PTBXL`.
    """
    ii = np.asarray(values_mv, dtype=np.float64).ravel()
    if ii.size < int(2.0 * fs_hz):
        raise ValueError("ECG trace must span at least 2.0 seconds")
    if fs_hz < 25.0:
        raise ValueError("fs_hz must be >= 25.0 Hz")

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

    if spatial_rms_mv is not None:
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
            "n_beats": len(r_peaks),
            "qrs_qt_fiducial_validation": "UNVALIDATED_NO_MS_FIDUCIAL_GROUND_TRUTH_IN_PTBXL",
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
        "qrs_qt_fiducial_validation": "UNVALIDATED_NO_MS_FIDUCIAL_GROUND_TRUTH_IN_PTBXL",
        "non_diagnostic_limitation": (
            "Heuristic non-diagnostic waveform measurement only; PTB-XL contains cardiologist scp_codes "
            "labels without millisecond fiducial ground truth."
        ),
        "simulation_only": True,
        "phi_present": False,
    }


def _resolve_canonical_gene(raw_gene: str) -> str:
    g = re.sub(r"\s+", "", raw_gene.strip()).upper()
    return g


def _resolve_canonical_drug(raw_drug: str) -> str:
    d = re.sub(r"\s+", " ", raw_drug.strip()).lower()
    return _DRUG_ALIASES.get(d, d)


def _lookup_sealed_cpic_diplotype(
    gene: str,
    raw_input: str,
    diplotype_tables: dict[str, dict[str, dict[str, Any]]],
) -> dict[str, Any] | None:
    """Resolve an explicit gene-specific star-allele / HGVS diplotype against sealed official CPIC tables."""
    table = diplotype_tables.get(gene)
    if not table:
        return None
    cleaned = re.sub(r"\s*/\s*", "/", raw_input.strip())
    # Exact or case-insensitive direct match, plus allele-order-normalized A/B <-> B/A
    candidates = [cleaned]
    if "/" in cleaned:
        a, b = cleaned.split("/", 1)
        candidates.append(f"{b}/{a}")
    low_map = {k.lower(): (k, v) for k, v in table.items()}
    for cand in candidates:
        if cand in table:
            return {"matched_diplotype": cand, **table[cand]}
        if cand.lower() in low_map:
            orig_k, val = low_map[cand.lower()]
            return {"matched_diplotype": orig_k, **val}
    return None


def _resolve_gene_specific_phenotype(
    gene: str,
    raw_phenotype: str,
    diplotype_tables: dict[str, dict[str, dict[str, Any]]],
) -> dict[str, Any]:
    """Strictly resolve a CPIC phenotype or gene-specific diplotype with zero heuristic guessing."""
    raw = raw_phenotype.strip()
    if not raw:
        return {
            "status": "UNCERTAIN",
            "canonical_phenotype": None,
            "resolution_source": "missing_phenotype_or_genotype",
            "reason": "Empty phenotype/diplotype input; clinician review required.",
        }

    # Guard negations & contradictory/ambiguous phrasing BEFORE any lookup
    # (allow 'Possible Decreased Function' ONLY as an exact official SLCO1B1 CPIC term)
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

    # Explicit diplotype syntax (contains '/') MUST be matched strictly against the gene's CPIC table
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
        dip = _lookup_sealed_cpic_diplotype(gene, raw, diplotype_tables)
        if dip is not None:
            return {
                "status": "RESOLVED",
                "canonical_phenotype": dip["phenotype"],
                "resolution_source": f"official_cpic_api_v1_diplotype:{gene}:{dip['matched_diplotype']}",
                "activity_score": dip.get("activity_score", "n/a"),
                "reason": f"Matched official CPIC {gene} diplotype {dip['matched_diplotype']} -> {dip['phenotype']}.",
            }
        return {
            "status": "UNCERTAIN",
            "canonical_phenotype": None,
            "resolution_source": "unmapped_diplotype",
            "reason": (
                f"Diplotype {raw!r} is not present in the sealed official CPIC table for {gene}; "
                "route to clinician/pharmacist & full CPIC/PharmGKB table lookup."
            ),
        }

    # Explicit gene-specific canonical phenotype & abbreviation lookup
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
    """Evaluate a zero-PHI drug-gene query against explicit sealed CPIC guidelines & Layer-9 MonotonicCONCORD.

    Eliminates broad substring/fallback heuristics:
      - Requires BOTH canonical `gene` AND canonical `drug` to match a sealed CPIC guideline.
      - Never infers phenotype from a star-allele diplotype when `gene` is missing.
      - Resolves explicit CPIC abbreviations (`PM/IM/NM/EM/RM/UM`, `PF/DF/NF/IF`) and official
        gene-specific CPIC API diplotypes (`CYP2C19 *2/*2`, `SLCO1B1 *5/*5`, `CYP2D6 *1/*2x2`, etc.).
      - Distinguishes four explicit clinical dispositions:
          * `BLOCK_SAFETY_VETO` — confirmed CPIC high-risk contraindication / actionable hold
          * `ALLOW_SIMULATION` — canonical CPIC match with standard/non-hold phenotype
          * `UNCERTAIN_REQUIRE_CLINICIAN_REVIEW` — missing gene/drug, negation, ambiguity, or unmapped input
          * `NO_APPLICABLE_CPIC_GUIDELINE` — unrelated drug or drug-gene pair outside sealed CPIC guidelines
    """
    ClinicianFirewall.assert_zero_pii(f"{gene} {phenotype} {drug}")
    receipt = load_rung3_real_data_receipt()
    cpic = receipt["track_2_cpic_official_pharmacogenomics"]
    diplotype_tables = cpic.get("sealed_gene_specific_diplotypes") or {}

    canon_gene = _resolve_canonical_gene(gene)
    canon_drug = _resolve_canonical_drug(drug)

    # 1. Missing required gene or drug -> UNCERTAIN (never guess or infer phenotype without gene!)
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

    # 2. Match canonical (gene, drug) STRICTLY requiring BOTH gene AND drug in the guideline
    matched_guideline: dict[str, Any] | None = None
    for gl in cpic["guidelines"]:
        gl_genes = [g.upper() for g in (gl.get("genes") or gl["gene"].split("/"))]
        gl_drugs = [d.lower() for d in (gl.get("canonical_drugs") or [])]
        if canon_gene in gl_genes and canon_drug in gl_drugs:
            matched_guideline = gl
            break

    # 3. Unrelated drug (e.g. Paracetamol) or non-paired (gene, drug) -> NO_APPLICABLE_CPIC_GUIDELINE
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

    # 4. Resolve phenotype / diplotype strictly for this canonical gene
    pheno_res = _resolve_gene_specific_phenotype(canon_gene, phenotype, diplotype_tables)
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

    # Match exact sealed CPIC actionable recommendation rows for (canon_drug, canon_gene, canon_pheno)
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

    charter = ClinicalACCORDCharter(
        session_id=f"cpic-l9-{canon_gene.lower()}-{canon_drug[:12]}",
        problem_statement=f"Zero-PHI CPIC PGx safety screen: {canon_gene} ({canon_pheno}) + {canon_drug}",
        care_setting="gp_practice_pcn",
        participants=("medgemma2_clinician", "cpic_guideline_verifier", "cso_dcb0129"),
        snomed_codes=(sctid,),
        gate_g4_comparator=f"Official CPIC REST API v1 Guideline {matched_guideline['guideline_id']} (CC0)",
    )
    if clinical_disp == "BLOCK_SAFETY_VETO":
        cpic_prop = "BLOCK_SAFETY_VETO"
        cso_prop = "BLOCK_SAFETY_VETO"
    elif clinical_disp == "UNCERTAIN_REQUIRE_CLINICIAN_REVIEW":
        cpic_prop = "ABSTAIN_E022"
        cso_prop = "ABSTAIN_E022"
    else:
        cpic_prop = "ALLOW_SIMULATION"
        cso_prop = "ALLOW_SIMULATION"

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

    # Deterministic re-check of all 4 bundled 100 Hz 10-second PTB-XL exemplars (Lead II + V5 + 12-lead spatial RMS)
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

    # Deterministic offline CPIC checks (confirmed holds + safe normal + unrelated drug + missing gene)
    cpic_high_risk = [
        evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="PM", drug="Clopidogrel"),
        evaluate_cpic_pgx_l9_guardrail(gene="CYP2C19", phenotype="*2/*2", drug="Clopidogrel"),
        evaluate_cpic_pgx_l9_guardrail(gene="DPYD", phenotype="Poor Metabolizer", drug="Fluorouracil"),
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
        "schema_version": "clinical_quantum.rung3_summary.v2",
        "clinical_quantum_version": __version__,
        "evidence_ladder_rung": rec["evidence_ladder_rung"],
        "sealed_receipt_sha256": rec["receipt_sha256"],
        "verification_provenance": {
            "full_external_datasets_in_receipt": make_verification_provenance(
                execution_mode="REPLAYED_SEALED_RECEIPT",
                producing_command="uv run --with mne --with scipy --with numpy --with pandas --with pyarrow --with requests python3 run_rung3_real_data_audit_v160.py",
                dependencies=["mne", "scipy", "numpy", "pandas", "pyarrow", "requests"],
                input_provenance="Public de-identified datasets fetched externally (OpenNeuro ds005107/ds009191 CC0, CPIC API v1 CC0, PhysioNet PTB-XL v1.0.3 CC-BY 4.0, MedCalc-Bench-Verified CC-BY-SA-4.0)",
                settings={"ptbxl_n": 40, "ptbxl_fs_hz": 100.0, "ptbxl_rate_thresholds_bpm": "<60.0 / >100.0 strict", "medcalc_selected_calculators": "20/55 (400/1100 rows, pre-extracted entities)"},
                actual_execution_path="replayed_v150_rung3_real_public_data_receipt_json",
                verification_boundary="Replays sealed external-fetch summary; does NOT re-download OpenNeuro/CPIC/PTB-XL/MedCalc in offline mode.",
                cost_basis_usd=0.0,
            ),
            "bundled_ptbxl_exemplars_and_cpic_rules": make_verification_provenance(
                execution_mode="DETERMINISTIC_EXCERPT_RECHECK",
                producing_command="clinical-quantum rung3",
                dependencies=["numpy", "scipy"],
                input_provenance="4 bundled 100 Hz 10-second PTB-XL waveforms + sealed CPIC rules & diplotype tables inside package resources",
                settings={"exemplars": 4, "cpic_probe_cases": 8},
                actual_execution_path="live_python_ecg_ruler_and_cpic_l9_guardrail",
                verification_boundary="Fresh deterministic re-execution over bundled excerpts only (not full 40-ECG or full CPIC API re-ingestion).",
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
            "cpic_guidelines_audited": t2["guidelines_audited"],
            "cpic_total_official_rows": t2["total_official_recommendations_audited"],
            "cpic_sealed_diplotypes_by_gene": {k: len(v) for k, v in t2.get("sealed_gene_specific_diplotypes", {}).items()},
            "ptbxl_real_12lead_ecgs": ptb["total_real_12lead_ecgs_analyzed"],
            "ptbxl_rate_concordance": ptb["clinical_concordance_summary"]["rate_classification_hits"],
            "ptbxl_rate_concordance_pct": ptb["clinical_concordance_summary"]["rate_classification_accuracy_pct"],
            "ptbxl_rate_borderline_mismatches": ptb["clinical_concordance_summary"]["rate_borderline_mismatches"],
            "ptbxl_afib_sensitivity": ptb["clinical_concordance_summary"]["afib_rr_irregularity_sensitivity"],
            "ptbxl_sinus_specificity": ptb["clinical_concordance_summary"]["sinus_rhythm_regularity_specificity"],
            "ptbxl_norm_sr_qrs_ms_median": ptb["clinical_concordance_summary"]["norm_sr_multilead_qrs_ms_median"],
            "ptbxl_norm_sr_qrs_ms_range": ptb["clinical_concordance_summary"]["norm_sr_multilead_qrs_ms_range"],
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
