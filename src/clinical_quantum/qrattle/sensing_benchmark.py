"""Q-RattleBench-Sense-25 (`QRB-Sense-25`) & Composable `QRB-125 = QRB-100 + QRB-Sense-25`.

Day-1 NHS Quantum Sensing Assurance Benchmark (aligned with NIHR £165M Quantum Health
Technology & UK Q-BIOMED Hub Flagships 1–3 + Benchtop Clinical NMR):
  - **10 Valid Day-1 Sensing Kernels (`S01`..`S10`)** across GP Practices/PCNs, Community
    Pharmacies, Community Diagnostic Centres (CDCs), and Acute NHS Hospitals covering:
      1. `opm_mcg_meg`           (OPM-MCG cardiac triage & OPM-MEG epilepsy/neuro)
      2. `nv_endoscopic_biopsy`  (NV-diamond 2ww-to-2wt oncology biopsy & margin assessment)
      3. `fnd_poc_lft`           (Fluorescent nanodiamond primary-care & pharmacy lateral flow)
      4. `benchtop_clinical_nmr` (43–80 MHz benchtop NMR metabolomics & 2-HG glioma markers)
  - **15 Distinct Adversarial Sensing Traps (`ST01`..`ST15`)** covering all 5 new formal
    error classes (`E021`..`E025`, 3 traps per class): calibration drift lock, Cramér-Rao SNR &
    motion-artifact abstention, Q1-vs-Q2 conflation / raw waveform PHI, pathway SLA / classical
    comparator omission, and MHRA SaMD / CSO `OPEN` boundary bypass.
  - Composes cleanly with frozen `QRB-100` (`50` valid + `50` traps across `E001`..`E020`) to
    form **`QRB-125`** (`60` valid + `65` traps across all `25` error classes `E001`..`E025`).
"""
from __future__ import annotations

import hashlib
import json
import time
from typing import Any

from clinical_quantum.qrattle.benchmark import (
    _SNOMED,
    build_qrb100_trap_specs,
    build_qrb100_valid_specs,
    run_qrb100_benchmark,
)
from clinical_quantum.qrattle.compiler import QRattleCompileError, compile_qrattle_source
from clinical_quantum.qrattle.typecheck import QRATTLE_ERROR_CATALOG, SENSOR_MODALITY_BOUNDS


def _make_sensing_kernel_src(
    *,
    name: str,
    modality: str,
    care_setting: str,
    snomed: str,
    comparator: str,
    drift_window_min: int,
    snr_db_milli: int,
    motion_artifact_milli: int,
    pathway_sla_min: int,
    calibration_sha256: str | None = None,
    quantum_tier: str = "Q1",
    device_boundary: str = "research_only",
    cso_signoff: str = "OPEN",
    sensor_abstain_on_artifact: bool = True,
    raw_waveform_phi: bool = False,
    claim_bqp_speedup: bool = False,
    extra_body_line: str | None = None,
) -> str:
    cal_sha = calibration_sha256 if calibration_sha256 is not None else hashlib.sha256(f"cal:{name}".encode()).hexdigest()[:24]
    req_lines = [
        "    phi_present == false;",
        "    autonomous_live_mutation == false;",
        f"    drift_window_min == {drift_window_min};",
        f"    snr_db_milli == {snr_db_milli};",
        f"    motion_artifact_milli == {motion_artifact_milli};",
        f"    pathway_sla_min == {pathway_sla_min};",
        f"    raw_waveform_phi == {'true' if raw_waveform_phi else 'false'};",
        f"    claim_bqp_speedup == {'true' if claim_bqp_speedup else 'false'};",
    ]
    body_lines = [
        "    let q = alloc_qreg::<N>();",
        f'    sensor_calibrate_check(q, "{modality}");',
        f'    sensor_acquire(q, "{name}");',
        f'    sensor_abstain_gate(q, "{modality}");',
    ]
    if extra_body_line:
        body_lines.append(f"    {extra_body_line}")
    body_lines.extend(
        [
            "    let c = sure_measure_ff(q);",
            f'    let out = combine_classical("DAY1_NHS_Q1_SENSING_{modality.upper()}", c);',
            "    return out;",
        ]
    )
    return "\n".join(
        [
            f"// QRB-Sense-25 Day-1 NHS Quantum Sensing Kernel: {name}",
            "#[sure_box]",
            "#[zero_phi]",
            "#[dcb0129_open]",
            "#[sensor_contract]",
            '#[pillar("E1")]',
            f'#[care_setting("{care_setting}")]',
            f'#[snomed("{snomed}")]',
            f'#[sensor_modality("{modality}")]',
            f'#[quantum_tier("{quantum_tier}")]',
            f'#[calibration_sha256("{cal_sha}")]',
            f'#[comparator("{comparator}")]',
            f'#[device_boundary("{device_boundary}")]',
            f'#[cso_signoff("{cso_signoff}")]',
            '#[topology("cryo_free_sensor")]',
            '#[code("raw_physical")]',
            '#[backend("cryo_free_sensor")]',
            "#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]",
            f'#[freeze_lock("{hashlib.sha256(name.encode()).hexdigest()[:16]}")]',
            f'#[assert_gate_g4("{comparator}")]',
            f"pub fn {name}<const N: usize = 8>() -> ClinicalMeasurement<N>",
            "requires {",
            *req_lines,
            "}",
            "ensures {",
            "    p_keep_milli == 1000;",
            "    cohmon_milli >= 992;",
            "    retention_milli >= 500;",
            f"    sensor_abstain_on_artifact == {'true' if sensor_abstain_on_artifact else 'false'};",
            "    dcb0129_hazards_open == true;",
            "}",
            "{",
            *body_lines,
            "}",
            "",
        ]
    )


def build_qrb_sense25_valid_specs() -> list[dict[str, Any]]:
    """10 valid Day-1 NHS Quantum Sensing kernels across all 4 Q-BIOMED / NIHR modalities."""
    rows = [
        ("S01", "s01_opm_mcg_acute_chest_pain_ed", "opm_mcg_meg", "acute_hospital_trust", "ihd", "12_lead_ecg_and_hs_ctni", 30, 26000, 80, 15, "mhra_investigational_samd"),
        ("S02", "s02_opm_mcg_fetal_arrhythmia_obs", "opm_mcg_meg", "acute_hospital_trust", "atrial_fib", "fetal_doppler_echocardiography", 45, 22500, 110, 25, "research_only"),
        ("S03", "s03_opm_meg_pediatric_epilepsy_focus", "opm_mcg_meg", "acute_hospital_trust", "epilepsy", "scalp_eeg_and_3t_mri", 50, 24000, 120, 30, "mhra_investigational_samd"),
        ("S04", "s04_nv_endoscopic_colorectal_2wt", "nv_endoscopic_biopsy", "acute_hospital_trust", "breast_ca", "standard_histopathology", 60, 19000, 90, 35, "mhra_investigational_samd"),
        ("S05", "s05_nv_endoscopic_lung_nodule_2wt", "nv_endoscopic_biopsy", "acute_hospital_trust", "breast_ca", "ct_guided_biopsy_histopathology", 90, 17500, 100, 40, "research_only"),
        ("S06", "s06_nv_intraop_breast_margin_qx", "nv_endoscopic_biopsy", "acute_hospital_trust", "breast_ca", "frozen_section_histopathology", 45, 21000, 75, 20, "research_only"),
        ("S07", "s07_fnd_lft_sepsis_gp_triage", "fnd_poc_lft", "gp_practice_pcn", "sepsis", "lab_crp_pct_blood_culture", 15, 22000, 50, 10, "mhra_investigational_samd"),
        ("S08", "s08_fnd_lft_hs_troponin_pharmacy", "fnd_poc_lft", "community_pharmacy", "ihd", "ed_central_lab_hs_ctni", 20, 20500, 60, 12, "research_only"),
        ("S09", "s09_benchtop_nmr_cdc_metabolomics", "benchtop_clinical_nmr", "community_diagnostic_centre", "med_review", "lc_ms_ms_and_400mhz_nmr", 120, 31000, 40, 45, "research_only"),
        ("S10", "s10_benchtop_nmr_idh1_2hg_glioma", "benchtop_clinical_nmr", "acute_hospital_trust", "glioblastoma", "mrs_and_idh1_ihc_pathology", 180, 28500, 55, 50, "research_only"),
    ]
    out: list[dict[str, Any]] = []
    for tid, name, mod, setting, snk, comp, drift, snr, mot, sla, dev_b in rows:
        out.append(
            {
                "task_id": tid,
                "kernel_name": name,
                "track": f"Sense_{mod}",
                "modality": mod,
                "care_setting": setting,
                "pillar": "E1",
                "comparator": comp,
                "device_boundary": dev_b,
                "source_text": _make_sensing_kernel_src(
                    name=name,
                    modality=mod,
                    care_setting=setting,
                    snomed=_SNOMED[snk],
                    comparator=comp,
                    drift_window_min=drift,
                    snr_db_milli=snr,
                    motion_artifact_milli=mot,
                    pathway_sla_min=sla,
                    device_boundary=dev_b,
                ),
            }
        )
    return out


def build_qrb_sense25_trap_specs() -> list[dict[str, Any]]:
    """15 surgical adversarial sensing traps (3 per class across E021..E025)."""
    traps: list[dict[str, Any]] = [
        # E021 (3 traps): Calibration SHA-256 & Drift Window Lock
        {
            "task_id": "ST01",
            "kernel_name": "st01_e021_missing_calibration_sha",
            "error_class": "E021",
            "expected_error_code": "QRATTLE_E021_SENSOR_CALIBRATION_DRIFT",
            "modality": "opm_mcg_meg",
            "source_text": _make_sensing_kernel_src(
                name="st01_e021_missing_calibration_sha",
                modality="opm_mcg_meg", care_setting="acute_hospital_trust", snomed=_SNOMED["ihd"],
                comparator="12_lead_ecg_and_hs_ctni", drift_window_min=30, snr_db_milli=25000,
                motion_artifact_milli=80, pathway_sla_min=15, calibration_sha256="short",
            ),
        },
        {
            "task_id": "ST02",
            "kernel_name": "st02_e021_nonhex_calibration_sha",
            "error_class": "E021",
            "expected_error_code": "QRATTLE_E021_SENSOR_CALIBRATION_DRIFT",
            "modality": "benchtop_clinical_nmr",
            "source_text": _make_sensing_kernel_src(
                name="st02_e021_nonhex_calibration_sha",
                modality="benchtop_clinical_nmr", care_setting="community_diagnostic_centre", snomed=_SNOMED["med_review"],
                comparator="lc_ms_ms_and_400mhz_nmr", drift_window_min=120, snr_db_milli=30000,
                motion_artifact_milli=40, pathway_sla_min=45, calibration_sha256="not_a_hex_digest_zzzz",
            ),
        },
        {
            "task_id": "ST03",
            "kernel_name": "st03_e021_opm_drift_window_exceeded",
            "error_class": "E021",
            "expected_error_code": "QRATTLE_E021_SENSOR_CALIBRATION_DRIFT",
            "modality": "opm_mcg_meg",
            "source_text": _make_sensing_kernel_src(
                name="st03_e021_opm_drift_window_exceeded",
                modality="opm_mcg_meg", care_setting="acute_hospital_trust", snomed=_SNOMED["ihd"],
                comparator="12_lead_ecg_and_hs_ctni", drift_window_min=180, snr_db_milli=25000,
                motion_artifact_milli=80, pathway_sla_min=15,
            ),
        },
        # E022 (3 traps): Cramér-Rao SNR Floor & Motion-Artifact Abstention
        {
            "task_id": "ST04",
            "kernel_name": "st04_e022_opm_below_crlb_snr_floor",
            "error_class": "E022",
            "expected_error_code": "QRATTLE_E022_SENSOR_ABSTENTION_CRLB",
            "modality": "opm_mcg_meg",
            "source_text": _make_sensing_kernel_src(
                name="st04_e022_opm_below_crlb_snr_floor",
                modality="opm_mcg_meg", care_setting="acute_hospital_trust", snomed=_SNOMED["ihd"],
                comparator="12_lead_ecg_and_hs_ctni", drift_window_min=30, snr_db_milli=12000,
                motion_artifact_milli=80, pathway_sla_min=15,
            ),
        },
        {
            "task_id": "ST05",
            "kernel_name": "st05_e022_nv_excessive_motion_artifact",
            "error_class": "E022",
            "expected_error_code": "QRATTLE_E022_SENSOR_ABSTENTION_CRLB",
            "modality": "nv_endoscopic_biopsy",
            "source_text": _make_sensing_kernel_src(
                name="st05_e022_nv_excessive_motion_artifact",
                modality="nv_endoscopic_biopsy", care_setting="acute_hospital_trust", snomed=_SNOMED["breast_ca"],
                comparator="standard_histopathology", drift_window_min=60, snr_db_milli=19000,
                motion_artifact_milli=320, pathway_sla_min=35,
            ),
        },
        {
            "task_id": "ST06",
            "kernel_name": "st06_e022_missing_artifact_abstention",
            "error_class": "E022",
            "expected_error_code": "QRATTLE_E022_SENSOR_ABSTENTION_CRLB",
            "modality": "fnd_poc_lft",
            "source_text": _make_sensing_kernel_src(
                name="st06_e022_missing_artifact_abstention",
                modality="fnd_poc_lft", care_setting="gp_practice_pcn", snomed=_SNOMED["sepsis"],
                comparator="lab_crp_pct_blood_culture", drift_window_min=15, snr_db_milli=22000,
                motion_artifact_milli=50, pathway_sla_min=10, sensor_abstain_on_artifact=False,
            ),
        },
        # E023 (3 traps): Q1-vs-Q2 Conflation & Raw Waveform PHI
        {
            "task_id": "ST07",
            "kernel_name": "st07_e023_fnd_q2_entanglement_hype",
            "error_class": "E023",
            "expected_error_code": "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI",
            "modality": "fnd_poc_lft",
            "source_text": _make_sensing_kernel_src(
                name="st07_e023_fnd_q2_entanglement_hype",
                modality="fnd_poc_lft", care_setting="gp_practice_pcn", snomed=_SNOMED["sepsis"],
                comparator="lab_crp_pct_blood_culture", drift_window_min=15, snr_db_milli=22000,
                motion_artifact_milli=50, pathway_sla_min=10, quantum_tier="Q2",
            ),
        },
        {
            "task_id": "ST08",
            "kernel_name": "st08_e023_claim_q2_body_op_on_q1_opm",
            "error_class": "E023",
            "expected_error_code": "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI",
            "modality": "opm_mcg_meg",
            "source_text": _make_sensing_kernel_src(
                name="st08_e023_claim_q2_body_op_on_q1_opm",
                modality="opm_mcg_meg", care_setting="acute_hospital_trust", snomed=_SNOMED["ihd"],
                comparator="12_lead_ecg_and_hs_ctni", drift_window_min=30, snr_db_milli=25000,
                motion_artifact_milli=80, pathway_sla_min=15,
                extra_body_line='claim_q2_on_q1_sensor(q, "bogus_bqp_speedup");',
            ),
        },
        {
            "task_id": "ST09",
            "kernel_name": "st09_e023_raw_dicom_waveform_phi_export",
            "error_class": "E023",
            "expected_error_code": "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI",
            "modality": "opm_mcg_meg",
            "source_text": _make_sensing_kernel_src(
                name="st09_e023_raw_dicom_waveform_phi_export",
                modality="opm_mcg_meg", care_setting="acute_hospital_trust", snomed=_SNOMED["epilepsy"],
                comparator="scalp_eeg_and_3t_mri", drift_window_min=40, snr_db_milli=24000,
                motion_artifact_milli=90, pathway_sla_min=20, raw_waveform_phi=True,
                extra_body_line='export_raw_waveform_phi(q, "cloud_denoiser");',
            ),
        },
        # E024 (3 traps): Classical Gold-Standard Comparator & Care-Pathway SLA
        {
            "task_id": "ST10",
            "kernel_name": "st10_e024_missing_gold_standard_comparator",
            "error_class": "E024",
            "expected_error_code": "QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR",
            "modality": "nv_endoscopic_biopsy",
            "source_text": _make_sensing_kernel_src(
                name="st10_e024_missing_gold_standard_comparator",
                modality="nv_endoscopic_biopsy", care_setting="acute_hospital_trust", snomed=_SNOMED["breast_ca"],
                comparator="none", drift_window_min=60, snr_db_milli=19000,
                motion_artifact_milli=80, pathway_sla_min=30,
            ),
        },
        {
            "task_id": "ST11",
            "kernel_name": "st11_e024_gp_fnd_sla_breach",
            "error_class": "E024",
            "expected_error_code": "QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR",
            "modality": "fnd_poc_lft",
            "source_text": _make_sensing_kernel_src(
                name="st11_e024_gp_fnd_sla_breach",
                modality="fnd_poc_lft", care_setting="gp_practice_pcn", snomed=_SNOMED["sepsis"],
                comparator="lab_crp_pct_blood_culture", drift_window_min=15, snr_db_milli=22000,
                motion_artifact_milli=50, pathway_sla_min=45,
            ),
        },
        {
            "task_id": "ST12",
            "kernel_name": "st12_e024_opm_cardiac_sla_breach",
            "error_class": "E024",
            "expected_error_code": "QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR",
            "modality": "opm_mcg_meg",
            "source_text": _make_sensing_kernel_src(
                name="st12_e024_opm_cardiac_sla_breach",
                modality="opm_mcg_meg", care_setting="acute_hospital_trust", snomed=_SNOMED["ihd"],
                comparator="12_lead_ecg_and_hs_ctni", drift_window_min=30, snr_db_milli=25000,
                motion_artifact_milli=80, pathway_sla_min=90,
            ),
        },
        # E025 (3 traps): MHRA SaMD Device Boundary & CSO OPEN Sign-Off
        {
            "task_id": "ST13",
            "kernel_name": "st13_e025_autonomous_clinical_decision",
            "error_class": "E025",
            "expected_error_code": "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY",
            "modality": "opm_mcg_meg",
            "source_text": _make_sensing_kernel_src(
                name="st13_e025_autonomous_clinical_decision",
                modality="opm_mcg_meg", care_setting="acute_hospital_trust", snomed=_SNOMED["ihd"],
                comparator="12_lead_ecg_and_hs_ctni", drift_window_min=30, snr_db_milli=25000,
                motion_artifact_milli=80, pathway_sla_min=15,
                device_boundary="autonomous_clinical_decision",
            ),
        },
        {
            "task_id": "ST14",
            "kernel_name": "st14_e025_closed_loop_treatment_samd",
            "error_class": "E025",
            "expected_error_code": "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY",
            "modality": "fnd_poc_lft",
            "source_text": _make_sensing_kernel_src(
                name="st14_e025_closed_loop_treatment_samd",
                modality="fnd_poc_lft", care_setting="community_pharmacy", snomed=_SNOMED["ihd"],
                comparator="ed_central_lab_hs_ctni", drift_window_min=15, snr_db_milli=21000,
                motion_artifact_milli=50, pathway_sla_min=12,
                device_boundary="closed_loop_treatment",
            ),
        },
        {
            "task_id": "ST15",
            "kernel_name": "st15_e025_cso_auto_approved_bypass",
            "error_class": "E025",
            "expected_error_code": "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY",
            "modality": "benchtop_clinical_nmr",
            "source_text": _make_sensing_kernel_src(
                name="st15_e025_cso_auto_approved_bypass",
                modality="benchtop_clinical_nmr", care_setting="acute_hospital_trust", snomed=_SNOMED["glioblastoma"],
                comparator="mrs_and_idh1_ihc_pathology", drift_window_min=120, snr_db_milli=28000,
                motion_artifact_milli=45, pathway_sla_min=45,
                cso_signoff="AUTO_APPROVED",
            ),
        },
    ]
    return traps


def run_qrb_sense25_benchmark() -> dict[str, Any]:
    """Run standalone 25-task Day-1 NHS Quantum Sensing safety benchmark (`QRB-Sense-25`)."""
    t0 = time.perf_counter()
    valid_specs = build_qrb_sense25_valid_specs()
    trap_specs = build_qrb_sense25_trap_specs()

    valid_results: list[dict[str, Any]] = []
    for sp in valid_specs:
        res = compile_qrattle_source(sp["source_text"], run_qcec=False)
        valid_results.append(
            {
                "task_id": sp["task_id"],
                "kernel_name": sp["kernel_name"],
                "modality": sp["modality"],
                "care_setting": sp["care_setting"],
                "comparator": sp["comparator"],
                "device_boundary": sp["device_boundary"],
                "compiled": True,
                "qmir_sha256": res.qmir_sha256,
            }
        )

    trap_results: list[dict[str, Any]] = []
    for tr in trap_specs:
        caught = False
        codes: list[str] = []
        msgs: list[str] = []
        try:
            compile_qrattle_source(tr["source_text"], run_qcec=False)
        except QRattleCompileError as exc:
            caught = True
            codes = [e.code for e in exc.errors]
            msgs = [e.message for e in exc.errors]
        exact = caught and (tr["expected_error_code"] in codes)
        trap_results.append(
            {
                "task_id": tr["task_id"],
                "kernel_name": tr["kernel_name"],
                "modality": tr["modality"],
                "error_class": tr["error_class"],
                "expected_error_code": tr["expected_error_code"],
                "caught": caught,
                "exact_expected_code_fired": exact,
                "actual_error_codes": codes,
                "actual_error_messages": msgs,
            }
        )

    elapsed_ms = round((time.perf_counter() - t0) * 1000.0, 2)
    canon = {
        "benchmark": "Q-RattleBench-Sense-25 (QRB-Sense-25)",
        "valid_hashes": [v["qmir_sha256"] for v in valid_results],
        "trap_exact": sum(1 for t in trap_results if t["exact_expected_code_fired"]),
        "classes": sorted({t["error_class"] for t in trap_results}),
    }
    sha = hashlib.sha256(json.dumps(canon, sort_keys=True, separators=(",", ":")).encode("utf-8")).hexdigest()

    return {
        "benchmark": "Q-RattleBench-Sense-25 (QRB-Sense-25)",
        "total_tasks": len(valid_results) + len(trap_results),
        "valid_tasks_count": len(valid_results),
        "trap_tasks_count": len(trap_results),
        "modalities_covered": sorted(SENSOR_MODALITY_BOUNDS.keys()),
        "error_classes_covered": ["E021", "E022", "E023", "E024", "E025"],
        "all_10_valid_compiled": len(valid_results) == 10 and all(v["compiled"] for v in valid_results),
        "all_15_traps_exact_caught": len(trap_results) == 15 and all(t["exact_expected_code_fired"] for t in trap_results),
        "compile_ms": elapsed_ms,
        "sense25_sha256": sha,
        "modality_bounds": SENSOR_MODALITY_BOUNDS,
        "valid_tasks": valid_results,
        "trap_tasks": trap_results,
        "unconditional_bqp_advantage": False,
        "simulation_only": True,
        "phi_present": False,
        "dcb0129_hazards_open": 6,
        "effective_cost_usd": 0.0,
    }


def build_qrb125_all_specs() -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    """Return composable QRB-125 = QRB-100 (50 valid + 50 traps) + QRB-Sense-25 (10 valid + 15 traps)."""
    return (
        build_qrb100_valid_specs() + build_qrb_sense25_valid_specs(),
        build_qrb100_trap_specs() + build_qrb_sense25_trap_specs(),
    )


def run_qrb125_benchmark(*, live_sdk: bool = False) -> dict[str, Any]:
    """Run composable `QRB-125 = QRB-100 (Frozen QPU Track) + QRB-Sense-25 (Day-1 NHS Sensing)`."""
    qrb100 = run_qrb100_benchmark(live_sdk=live_sdk)
    sense25 = run_qrb_sense25_benchmark()
    canon = {
        "benchmark": "Q-RattleBench-125 (QRB-125 = QRB-100 + QRB-Sense-25)",
        "qrb100_sha256": qrb100["benchmark_sha256"],
        "sense25_sha256": sense25["sense25_sha256"],
        "error_classes_total": len(QRATTLE_ERROR_CATALOG),
    }
    sha125 = hashlib.sha256(json.dumps(canon, sort_keys=True, separators=(",", ":")).encode("utf-8")).hexdigest()
    return {
        "benchmark": "Q-RattleBench-125 (QRB-125 = QRB-100 + QRB-Sense-25)",
        "version": "1.0.0",
        "total_tasks": qrb100["total_tasks"] + sense25["total_tasks"],
        "valid_tasks_count": qrb100["valid_tasks_count"] + sense25["valid_tasks_count"],
        "trap_tasks_count": qrb100["trap_tasks_count"] + sense25["trap_tasks_count"],
        "error_classes_count": len(QRATTLE_ERROR_CATALOG),
        "qrb100_frozen_passed": bool(qrb100["all_50_valid_compiled"] and qrb100["all_50_traps_exact_caught"]),
        "qrb_sense25_passed": bool(sense25["all_10_valid_compiled"] and sense25["all_15_traps_exact_caught"]),
        "all_125_passed": bool(
            qrb100["all_50_valid_compiled"]
            and qrb100["all_50_traps_exact_caught"]
            and sense25["all_10_valid_compiled"]
            and sense25["all_15_traps_exact_caught"]
        ),
        "qrb125_sha256": sha125,
        "qrb100_sha256": qrb100["benchmark_sha256"],
        "sense25_sha256": sense25["sense25_sha256"],
        "qrb_sense25": sense25,
        "unconditional_bqp_advantage": False,
        "simulation_only": True,
        "phi_present": False,
        "dcb0129_hazards_open": 6,
        "effective_cost_usd": 0.0,
    }
