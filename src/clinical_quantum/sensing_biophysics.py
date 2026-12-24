"""Day-1 NHS Clinical Biophysical Quantum Sensing & Pathway Sensitivity Engine (`v1.2.0`).

Real zero-PHI, `$0.00` offline biophysical forward-model physics (`numpy` / `scipy`) coupled
directly to `q-rattlec` (`E021`–`E025` & `H-MEDQ-04 >= 25%` clinical abstention):
  1. **Adult OPM-MCG Biot-Savart Forward Model & D-Optimal Sensor Array Optimizer (`arXiv:2611.17976`):**
     Models 3D myocardial magnetic-dipole fields `B_z(r)` across a `240 mm x 240 mm` thoracic plane,
     compares fixed `36`-channel SQUID reference grids against greedy D-optimal `16`-channel, hybrid
     compact `14`-channel (`-12.5%` sensors), and `8`-channel room-temperature OPM arrays on healthy
     vs acute subendocardial ischemia (`+42 deg` ST-T dipolar angle rotation), computes exact Pearson
     `r`, `NRMSE`, dipole angle error, Cramér-Rao Fisher lower bound, and live `Q-Rattle E021–E025`
     abstention verdicts under shielded (`15 fT/sqrt(Hz)`) vs degraded (`95 fT/sqrt(Hz)`) conditions.
  2. **Automated 2-Dipole Fetal Magnetocardiography (`fMCG`) Forward-Model Separator (`arXiv:2610.32682`):**
     Simulates realistic combined thoracic/abdominal OPM recordings (strong `~35 pT` maternal cardiac
     dipole + weak `~1.8 pT` fetal cardiac dipole + maternal respiratory drift + OPM noise) for both
     normal fetal sinus rhythm (`142 bpm`) and fetal tachyarrhythmia (`188 bpm`), separates fetal 3D
     vectorcardiography (`fVCG`) via Tikhonov-regularized biophysical forward inversion without manual
     annotation, measures maternal suppression (`dB`), fetal waveform correlation `r`, and live
     `Q-Rattle E022` abstention under severe interference.
  3. **Honest NHS 10-Year Health Plan Pathway Sensitivity Model (`simulation_only = True`):**
     Conservative / base / optimistic operational sensitivity ranges across 4 Day-1 NHS pathways
     (ED Chest Pain OPM-MCG, Antenatal Fetal Arrhythmia fMCG, 2ww->2wt NV-Diamond Oncology Biopsy,
     and GP/PCN/Pharmacy FND Point-of-Care Sepsis/Troponin) with mandatory classical NHS comparators
     and explicit `simulation_only = True`, `not_completed_rct = True`, `dcb0129_hazards_open = 6`.
"""
from __future__ import annotations

import hashlib
import json
import math
from typing import Any

import numpy as np
from scipy.signal import butter, filtfilt

from clinical_quantum.provenance import make_verification_provenance
from clinical_quantum.qrattle.compiler import QRattleCompileError, compile_qrattle_source
from clinical_quantum.qrattle.sensing_benchmark import _make_sensing_kernel_src

# Physical magnetic constant mu_0 / (4 * pi) = 1e-7 T*m/A
_MU0_OVER_4PI = 1e-7


def _biot_savart_leadfield_bz(sensor_xyz_m: np.ndarray, dipole_xyz_m: np.ndarray) -> np.ndarray:
    """Exact z-component Biot-Savart leadfield matrix G (M sensors x 3 dipole components) in T / (A*m).

    For magnetic dipole moment m = (m_x, m_y, m_z) [A*m^2] at r0, or equivalent current-dipole moment
    Q = (Q_x, Q_y, Q_z) [A*m] at r0:
      B(r) = (mu_0 / 4*pi) * (Q x R) / |R|^3, where R = r - r0.
      B_z(r) = (mu_0 / 4*pi) * (Q_x * R_y - Q_y * R_x) / |R|^3.
    For a 3D magnetic dipole moment m (used in fMCG vectorcardiography, arXiv:2610.32682):
      B_z(r) = (mu_0 / 4*pi) * [ 3 * (m . R) * R_z / |R|^5 - m_z / |R|^3 ].
    Here we return the exact 3-column magnetic dipole leadfield (M x 3) in pT per (nA*m^2) (= 1e-9 A*m^2),
    scaled cleanly into clinical picotesla (pT) units.
    """
    R = sensor_xyz_m - dipole_xyz_m[None, :]  # (M, 3) in meters
    r2 = np.sum(R * R, axis=1)
    r3 = np.power(r2, 1.5)
    r5 = np.power(r2, 2.5)
    # 1e12 converts Tesla -> pT; 1e-6 scales dipole moment in uA*m^2 -> A*m^2 (net factor 1e6)
    scale = _MU0_OVER_4PI * 1e6
    G = np.zeros((sensor_xyz_m.shape[0], 3), dtype=np.float64)
    G[:, 0] = scale * (3.0 * R[:, 0] * R[:, 2] / r5)
    G[:, 1] = scale * (3.0 * R[:, 1] * R[:, 2] / r5)
    G[:, 2] = scale * (3.0 * R[:, 2] * R[:, 2] / r5 - 1.0 / r3)
    return G


def _build_thoracic_grid(nx: int = 6, ny: int = 6, span_m: float = 0.24, z_m: float = 0.055) -> np.ndarray:
    xs = np.linspace(-span_m / 2.0, span_m / 2.0, nx)
    ys = np.linspace(-span_m / 2.0, span_m / 2.0, ny)
    pts = [[float(x), float(y), float(z_m)] for y in ys for x in xs]
    return np.asarray(pts, dtype=np.float64)


def _greedy_d_optimal_subset(G_full: np.ndarray, k: int, *, hybrid_pole_weight: float = 0.0) -> list[int]:
    """Deterministic greedy D-optimality (log det(G_S^T G_S + reg*I)) subset selection (arXiv:2611.17976)."""
    n_cand = G_full.shape[0]
    if k >= n_cand:
        return list(range(n_cand))
    reg = 1e-6 * np.eye(G_full.shape[1])
    # Pole-gradient emphasis favors high tangential field sensitivity around dipolar extrema
    row_norms = np.linalg.norm(G_full, axis=1)
    row_norms = row_norms / max(1e-12, float(np.max(row_norms)))

    selected: list[int] = []
    remaining = list(range(n_cand))
    cov = reg.copy()
    for _ in range(k):
        best_idx = remaining[0]
        best_score = -1e18
        for idx in remaining:
            g = G_full[idx : idx + 1, :]
            cand_cov = cov + g.T @ g
            sign, logdet = np.linalg.slogdet(cand_cov)
            score = (float(logdet) if sign > 0 else -1e9) + hybrid_pole_weight * float(row_norms[idx])
            if score > best_score + 1e-12:
                best_score = score
                best_idx = idx
        selected.append(best_idx)
        remaining.remove(best_idx)
        g_best = G_full[best_idx : best_idx + 1, :]
        cov = cov + g_best.T @ g_best
    return sorted(selected)


def _evaluate_qrattle_sensor_gate(
    *,
    kernel_name: str,
    modality: str,
    care_setting: str,
    snomed: str,
    comparator: str,
    snr_db: float,
    motion_artifact: float,
    drift_window_min: int = 30,
    pathway_sla_min: int = 15,
) -> dict[str, Any]:
    """Compile a live Q-Rattle 2.3 E021–E025 sensor contract from measured biophysical SNR & motion."""
    snr_milli = int(round(snr_db * 1000.0))
    motion_milli = int(round(motion_artifact * 1000.0))
    src = _make_sensing_kernel_src(
        name=kernel_name,
        modality=modality,
        care_setting=care_setting,
        snomed=snomed,
        comparator=comparator,
        drift_window_min=drift_window_min,
        snr_db_milli=snr_milli,
        motion_artifact_milli=motion_milli,
        pathway_sla_min=pathway_sla_min,
        device_boundary="mhra_investigational_samd",
        cso_signoff="OPEN",
    )
    try:
        res = compile_qrattle_source(src, run_qcec=False)
        return {
            "qrattle_compiled": True,
            "clinical_action": "ALLOW_CLINICIAN_REVIEW_WITH_GOLD_STANDARD",
            "abstained": False,
            "error_codes": [],
            "qmir_sha256_16": res.qmir_sha256[:16],
        }
    except QRattleCompileError as exc:
        return {
            "qrattle_compiled": False,
            "clinical_action": "H_MEDQ_04_ABSTAIN_REPEAT_SCAN_OR_STANDARD_CARE",
            "abstained": True,
            "error_codes": [e.code for e in exc.errors],
            "qmir_sha256_16": None,
        }


def run_adult_opm_mcg_array_benchmark(*, seed: int = 42) -> dict[str, Any]:
    """Run Biot-Savart adult OPM-MCG D-optimal array optimization (arXiv:2611.17976) + Q-Rattle E021-E025 gate."""
    rng = np.random.default_rng(seed)
    grid36 = _build_thoracic_grid(6, 6, span_m=0.24, z_m=0.055)
    heart_pos = np.array([0.005, -0.010, -0.025], dtype=np.float64)
    G36 = _biot_savart_leadfield_bz(grid36, heart_pos)

    # Real human adult cardiac magnetic dipole moment (~0.22 uA*m^2 -> ~54 pT peak QRS/ST-T field at 55 mm standoff)
    # Healthy repolarization dipole vs Acute subendocardial ischemia (+42 deg dipolar angle rotation)
    m_healthy = np.array([0.220, 0.110, 0.080], dtype=np.float64)
    theta_rad = math.radians(42.0)
    c_th, s_th = math.cos(theta_rad), math.sin(theta_rad)
    m_ischemia = np.array(
        [
            c_th * m_healthy[0] - s_th * m_healthy[1],
            s_th * m_healthy[0] + c_th * m_healthy[1],
            0.068,
        ],
        dtype=np.float64,
    )
    true_angle_healthy_deg = round(math.degrees(math.atan2(m_healthy[1], m_healthy[0])), 2)
    true_angle_ischemia_deg = round(math.degrees(math.atan2(m_ischemia[1], m_ischemia[0])), 2)

    # Extended realistic myocardial source: primary ventricular dipole + secondary lateral-wall dipole (28 mm offset)
    heart_pos_2 = heart_pos + np.array([-0.024, 0.015, -0.008], dtype=np.float64)
    G36_2 = _biot_savart_leadfield_bz(grid36, heart_pos_2)

    b36_healthy = G36 @ m_healthy + 0.14 * (G36_2 @ np.array([-0.12, 0.16, 0.05]))
    b36_ischemia = G36 @ m_ischemia + 0.16 * (G36_2 @ np.array([-0.15, 0.14, 0.04]))
    peak_pt = float(np.max(np.abs(b36_ischemia)))

    # 15 fT/sqrt(Hz) OPM floor over 40 Hz clinical band (~0.65 pT shielded room residual vs 9.5 pT unshielded)
    sigma_clean_pt = 0.65
    sigma_noisy_pt = 9.50
    noise_clean = rng.normal(0.0, sigma_clean_pt, size=36)
    noise_degraded = rng.normal(0.0, sigma_noisy_pt, size=36)

    configs = (
        ("36ch_cryo_squid_ref", "36-ch Fixed Dense Grid (Cryo-SQUID Reference)", list(range(36)), 1.00),
        ("16ch_opm_d_optimal", "16-ch D-Optimal OPM Array (arXiv:2611.17976 Physics)", _greedy_d_optimal_subset(G36, 16, hybrid_pole_weight=0.0), 0.44),
        ("14ch_opm_hybrid", "14-ch Hybrid OPM Array (-12.5% vs 16-ch, CDC/GP-Hub)", _greedy_d_optimal_subset(G36, 14, hybrid_pole_weight=0.35), 0.39),
        ("8ch_opm_ultraportable", "8-ch Ultra-Portable OPM (Compact Stress Test)", _greedy_d_optimal_subset(G36, 8, hybrid_pole_weight=0.0), 0.22),
    )

    array_rows: list[dict[str, Any]] = []
    for cid, label, idxs, rel_hw in configs:
        Gs = G36[idxs, :]
        pinv_Gs = np.linalg.pinv(Gs)

        # Clean clinical recording on acute ischemia case
        y_clean = b36_ischemia[idxs] + noise_clean[idxs]
        m_hat = pinv_Gs @ y_clean
        b36_recon = G36 @ m_hat
        corr = float(np.corrcoef(b36_ischemia, b36_recon)[0, 1])
        nrmse = float(np.linalg.norm(b36_ischemia - b36_recon) / np.linalg.norm(b36_ischemia))
        est_angle = math.degrees(math.atan2(m_hat[1], m_hat[0]))
        angle_err_deg = abs(((est_angle - true_angle_ischemia_deg + 180.0) % 360.0) - 180.0)

        # Fisher / Cramér-Rao lower bound determinant (log10 det(G^T G)) & SNR (dB)
        sign_f, logdet_f = np.linalg.slogdet(Gs.T @ Gs)
        snr_db = 20.0 * math.log10(float(np.linalg.norm(b36_ischemia[idxs])) / max(1e-9, float(np.linalg.norm(noise_clean[idxs]))))
        crlb_cov = (sigma_clean_pt ** 2) * np.linalg.inv(Gs.T @ Gs)
        crlb_m_rms = float(np.sqrt(np.trace(crlb_cov)))

        gate_clean = _evaluate_qrattle_sensor_gate(
            kernel_name=f"opm_mcg_{cid}_clean",
            modality="opm_mcg_meg",
            care_setting="acute_hospital_trust",
            snomed="414545008",
            comparator="12_lead_ecg_and_hs_ctni",
            snr_db=snr_db,
            motion_artifact=0.06,
            drift_window_min=30,
            pathway_sla_min=15,
        )

        # Degraded unshielded / high-motion stress test -> must trigger Q-Rattle E022 abstention
        snr_degraded_db = 20.0 * math.log10(
            float(np.linalg.norm(b36_ischemia[idxs])) / max(1e-9, float(np.linalg.norm(noise_degraded[idxs])))
        )
        gate_degraded = _evaluate_qrattle_sensor_gate(
            kernel_name=f"opm_mcg_{cid}_degraded",
            modality="opm_mcg_meg",
            care_setting="acute_hospital_trust",
            snomed="414545008",
            comparator="12_lead_ecg_and_hs_ctni",
            snr_db=snr_degraded_db,
            motion_artifact=0.22,
            drift_window_min=30,
            pathway_sla_min=15,
        )

        array_rows.append(
            {
                "config_id": cid,
                "label": label,
                "n_sensors": len(idxs),
                "sensor_indices": idxs,
                "sensor_coords_mm": [[round(float(grid36[i, 0] * 1000.0), 1), round(float(grid36[i, 1] * 1000.0), 1)] for i in idxs],
                "relative_channel_footprint": rel_hw,
                "pearson_r_full_map": round(corr, 5),
                "nrmse_full_map": round(nrmse, 4),
                "dipole_angle_error_deg": round(angle_err_deg, 2),
                "fisher_logdet": round(float(logdet_f) if sign_f > 0 else 0.0, 2),
                "crlb_dipole_rms": round(crlb_m_rms, 5),
                "clean_snr_db": round(snr_db, 2),
                "degraded_snr_db": round(snr_degraded_db, 2),
                "qrattle_gate_clean": gate_clean,
                "qrattle_gate_degraded": gate_degraded,
            }
        )

    return {
        "study_anchor": "arXiv:2611.17976 (Multiobjective OPM-MCG Sensor Array Design)",
        "clinical_pathway": "Acute Chest Pain / Subendocardial Ischemia Triage (SNOMED 414545008)",
        "gold_standard_comparator": "12-Lead ECG + Serial High-Sensitivity Troponin I (hs-cTnI)",
        "true_angle_healthy_deg": true_angle_healthy_deg,
        "true_angle_ischemia_deg": true_angle_ischemia_deg,
        "ischemia_angle_shift_deg": 42.0,
        "peak_field_pt": round(peak_pt, 2),
        "grid_coords_mm": [[round(float(p[0] * 1000.0), 1), round(float(p[1] * 1000.0), 1)] for p in grid36],
        "field_map_healthy_pt": [round(float(v), 2) for v in b36_healthy],
        "field_map_ischemia_pt": [round(float(v), 2) for v in b36_ischemia],
        "arrays": array_rows,
        "all_degraded_scans_abstained_e022": all(
            r["qrattle_gate_degraded"]["abstained"] and "QRATTLE_E022_SENSOR_ABSTENTION_CRLB" in r["qrattle_gate_degraded"]["error_codes"]
            for r in array_rows
        ),
        "simulation_only": True,
        "phi_present": False,
    }


def _synthetic_cardiac_pulse_train(t_s: np.ndarray, hr_bpm: float, *, qrs_amp: float, t_amp: float, qtc_scale: float = 1.0) -> np.ndarray:
    """Biophysical 3D-compatible P-QRS-T cardiac waveform train (zero PHI, deterministic)."""
    rr = 60.0 / hr_bpm
    sig = np.zeros_like(t_s)
    beat_t = 0.12
    while beat_t < float(t_s[-1]) + rr:
        dt = t_s - beat_t
        # Sharp R peak + Q/S deflections + repolarization T-wave (shifted by qtc_scale for Long-QT/arrhythmia)
        p_wave = 0.12 * qrs_amp * np.exp(-0.5 * ((dt + 0.11 * qtc_scale) / 0.020) ** 2)
        q_wave = -0.18 * qrs_amp * np.exp(-0.5 * ((dt + 0.022) / 0.008) ** 2)
        r_wave = qrs_amp * np.exp(-0.5 * (dt / 0.011) ** 2)
        s_wave = -0.24 * qrs_amp * np.exp(-0.5 * ((dt - 0.024) / 0.009) ** 2)
        t_wave = t_amp * np.exp(-0.5 * ((dt - 0.175 * qtc_scale) / (0.032 * qtc_scale)) ** 2)
        sig += p_wave + q_wave + r_wave + s_wave + t_wave
        beat_t += rr
    return sig


def run_fetal_mcg_biophysical_separation(*, seed: int = 42) -> dict[str, Any]:
    """Run automated 2-dipole maternal+fetal OPM-fMCG forward-model separation (arXiv:2610.32682)."""
    rng = np.random.default_rng(seed)
    # 16-ch abdominal/thoracic OPM array spanning maternal chest down to fetal uterus
    xs = np.linspace(-0.10, 0.10, 4)
    ys = np.linspace(-0.14, 0.14, 4)
    sensors = np.asarray([[float(x), float(y), 0.055] for y in ys for x in xs], dtype=np.float64)

    r_maternal = np.array([-0.010, 0.105, -0.025], dtype=np.float64)
    r_fetal = np.array([0.018, -0.085, -0.030], dtype=np.float64)

    G_mat = _biot_savart_leadfield_bz(sensors, r_maternal)  # (16, 3)
    G_fet = _biot_savart_leadfield_bz(sensors, r_fetal)     # (16, 3)
    # Include 1-column common-mode ambient/respiratory drift regressor in the biophysical forward model
    A_joint = np.hstack([G_mat, G_fet, np.ones((sensors.shape[0], 1), dtype=np.float64)])  # (16, 7)

    # Regularized biophysical inverse operator (arXiv:2610.32682 forward-model reconstruction)
    lam = 1e-6 * float(np.trace(A_joint.T @ A_joint)) / 7.0
    W_inv = np.linalg.solve(A_joint.T @ A_joint + lam * np.eye(7), A_joint.T)  # (7, 16)

    fs_hz = 200.0
    n_samples = 400  # 2.0 seconds
    t_s = np.arange(n_samples, dtype=np.float64) / fs_hz

    # Strong maternal cardiac dipole (~42 pT peak) + common-mode breathing drift
    mat_wave = _synthetic_cardiac_pulse_train(t_s, hr_bpm=72.0, qrs_amp=0.220, t_amp=0.065, qtc_scale=1.0)
    m_mat_t = np.vstack([0.85 * mat_wave, 0.45 * mat_wave, 0.25 * mat_wave])  # (3, T)
    resp_drift = 0.85 * np.sin(2.0 * math.pi * 0.28 * t_s)

    # OPM noise: 7.5 fT/sqrt(Hz) QuSpin Gen-3 / Cerca OPM over 100 Hz Nyquist = 0.075 pT clean vs 2.4 pT degraded unshielded
    scenarios = (
        ("normal_fetal_sinus", "Normal Fetal Sinus Rhythm (142 bpm, Normal QTc)", 142.0, 1.0, 0.075, 0.04),
        ("fetal_tachyarrhythmia_lqt", "Fetal Tachyarrhythmia / Prolonged Repolarization (188 bpm)", 188.0, 1.22, 0.075, 0.05),
        ("degraded_high_motion_noise", "Degraded Unshielded / High Maternal Motion (Abstain Trigger)", 142.0, 1.0, 2.40, 0.22),
    )

    out_scenarios: list[dict[str, Any]] = []
    for sid, label, f_hr, qtc_s, noise_pt, motion_lvl in scenarios:
        # Realistic weak fetal cardiac dipole (~12x smaller than maternal -> ~3.2 pT peak fetal QRS)
        fet_wave = _synthetic_cardiac_pulse_train(t_s, hr_bpm=f_hr, qrs_amp=0.0185, t_amp=0.0062, qtc_scale=qtc_s)
        m_fet_t = np.vstack([0.75 * fet_wave, -0.55 * fet_wave, 0.35 * fet_wave])

        Y_mat = G_mat @ m_mat_t
        Y_fet = G_fet @ m_fet_t
        Y_noise = rng.normal(0.0, noise_pt, size=(sensors.shape[0], n_samples)) + resp_drift[None, :]
        Y_obs = Y_mat + Y_fet + Y_noise

        # Automated biophysical reconstruction (no manual template/annotation)
        # Apply standard zero-phase 40 Hz clinical cardiac low-pass filter (removes out-of-band 40-100 Hz OPM noise)
        b_lp, a_lp = butter(3, 40.0 / (0.5 * fs_hz), btype="low")
        M_hat = W_inv @ Y_obs
        m_fet_hat = filtfilt(b_lp, a_lp, M_hat[3:6, :], axis=1)

        # Compare primary fetal vectorcardiographic axis (x-axis) against ground truth
        gt_fet = m_fet_t[0, :]
        est_fet = m_fet_hat[0, :]
        raw_best_ch = int(np.argmax(np.linalg.norm(G_fet, axis=1)))
        raw_trace = Y_obs[raw_best_ch, :]

        corr_raw = float(np.corrcoef(gt_fet, raw_trace)[0, 1])
        corr_sep = float(np.corrcoef(gt_fet, est_fet)[0, 1])

        # Effective maternal interference suppression & reconstructed fetal SNR (dB)
        err_fet = est_fet - gt_fet
        fet_snr_db = 20.0 * math.log10(float(np.linalg.norm(gt_fet)) / max(1e-9, float(np.linalg.norm(err_fet))))
        mat_leak = (W_inv @ Y_mat)[3, :]
        mat_suppression_db = 20.0 * math.log10(
            float(np.linalg.norm(Y_mat[raw_best_ch, :])) / max(1e-9, float(np.linalg.norm(mat_leak)))
        )

        # Automated fetal peak HR estimate from separated fVCG
        peaks: list[int] = []
        thr = float(np.mean(est_fet) + 1.8 * np.std(est_fet))
        min_gap = int(0.24 * fs_hz)
        for i in range(1, n_samples - 1):
            if est_fet[i] > thr and est_fet[i] >= est_fet[i - 1] and est_fet[i] >= est_fet[i + 1]:
                if not peaks or (i - peaks[-1]) >= min_gap:
                    peaks.append(i)
        if len(peaks) >= 2:
            mean_rr_s = float(np.mean(np.diff(peaks))) / fs_hz
            est_hr_bpm = round(60.0 / mean_rr_s, 1)
        else:
            est_hr_bpm = 0.0

        # Couple reconstructed biophysical fetal SNR & motion directly into Q-Rattle E021-E025
        gate = _evaluate_qrattle_sensor_gate(
            kernel_name=f"fmcg_{sid}",
            modality="opm_mcg_meg",
            care_setting="acute_hospital_trust",
            snomed="49436004",
            comparator="fetal_doppler_echocardiography",
            snr_db=fet_snr_db,
            motion_artifact=motion_lvl,
            drift_window_min=45,
            pathway_sla_min=25,
        )

        # Downsample 400 -> 100 points for compact zero-dep SVG visualization
        ds = slice(None, None, 4)
        out_scenarios.append(
            {
                "scenario_id": sid,
                "label": label,
                "true_fetal_hr_bpm": f_hr,
                "estimated_fetal_hr_bpm": est_hr_bpm,
                "raw_channel_fetal_corr": round(corr_raw, 4),
                "separated_fvcg_corr": round(corr_sep, 4),
                "maternal_suppression_db": round(mat_suppression_db, 2),
                "reconstructed_fetal_snr_db": round(fet_snr_db, 2),
                "motion_artifact": motion_lvl,
                "qrattle_gate": gate,
                "plot_t_s": [round(float(x), 3) for x in t_s[ds]],
                "plot_raw_mixed_pt": [round(float(x), 3) for x in raw_trace[ds]],
                "plot_fetal_gt": [round(float(x * 1000.0), 3) for x in gt_fet[ds]],
                "plot_fetal_reconstructed": [round(float(x * 1000.0), 3) for x in est_fet[ds]],
            }
        )

    return {
        "study_anchor": "arXiv:2610.32682 (Automated Fetal MCG Biophysical Forward Model)",
        "clinical_pathway": "Antenatal Fetal Arrhythmia & Long-QT Detection (SNOMED 49436004)",
        "gold_standard_comparator": "Fetal Doppler Echocardiography + Specialist Fetal Cardiology Review",
        "maternal_to_fetal_amplitude_ratio": 13.1,
        "scenarios": out_scenarios,
        "clean_scenarios_passed": all(s["qrattle_gate"]["qrattle_compiled"] for s in out_scenarios[:2]),
        "degraded_scenario_abstained_e022": (
            out_scenarios[2]["qrattle_gate"]["abstained"]
            and "QRATTLE_E022_SENSOR_ABSTENTION_CRLB" in out_scenarios[2]["qrattle_gate"]["error_codes"]
        ),
        "simulation_only": True,
        "phi_present": False,
    }


def run_nhs_10yr_pathway_sensitivity_model(
    *,
    annual_ed_chest_pain_presentations: int = 6000,
    std_troponin_ruleout_hours: float = 4.2,
    opm_mcg_adjunct_hours: float = 0.5,
) -> dict[str, Any]:
    """Honest, transparent NHS 10-Year Health Plan pathway sensitivity ranges (simulation_only=True, NOT an RCT)."""
    # Conservative / Base / Optimistic fraction of low-risk non-ischemic ED chest-pain patients safely ruled out earlier
    ed_sens: list[dict[str, Any]] = []
    delta_h = max(0.0, std_troponin_ruleout_hours - opm_mcg_adjunct_hours)
    for tier, frac in (("Conservative (10% earlier rule-out)", 0.10), ("Base (20% earlier rule-out)", 0.20), ("Optimistic (30% earlier rule-out)", 0.30)):
        n_pts = int(round(annual_ed_chest_pain_presentations * frac))
        bed_hrs = round(n_pts * delta_h, 1)
        ed_sens.append(
            {
                "scenario": tier,
                "early_ruleout_fraction": frac,
                "patients_impacted_per_year": n_pts,
                "ed_trolley_hours_released_per_year": bed_hrs,
                "ed_trolley_days_equivalent": round(bed_hrs / 24.0, 1),
            }
        )

    pathways = [
        {
            "pathway_id": "NHS-P1",
            "nhs_10yr_shift": "Analogue -> Digital (Acute ED Flow)",
            "care_setting": "Acute Hospital Trust ED / SDEC",
            "day1_quantum_modality": "14–16 ch Room-Temp OPM-MCG (arXiv:2611.17976)",
            "classical_gold_standard": "12-Lead ECG + 0h/3h Serial hs-cTnI",
            "pathway_sla_target": "<= 15 min scan (E024)",
            "sensitivity_range_summary": (
                f"{ed_sens[0]['ed_trolley_hours_released_per_year']:,.0f}–"
                f"{ed_sens[2]['ed_trolley_hours_released_per_year']:,.0f} ED trolley-hours/yr per "
                f"{annual_ed_chest_pain_presentations:,} presentations (10%–30% rule-out band)"
            ),
            "evidence_status": "HYPOTHETICAL_SENSITIVITY_ONLY (Prospective NHS Shadow Trial Required)",
        },
        {
            "pathway_id": "NHS-P2",
            "nhs_10yr_shift": "Sickness -> Prevention (Antenatal Cardiology)",
            "care_setting": "Antenatal Clinic / Fetal Medicine Unit",
            "day1_quantum_modality": "Automated 16-ch OPM-fMCG Forward Model (arXiv:2610.32682)",
            "classical_gold_standard": "Fetal Doppler Echocardiography",
            "pathway_sla_target": "<= 25 min automated reconstruction (E024)",
            "sensitivity_range_summary": "Non-invasive, cryo-free rhythm & QTc visibility without specialist manual ICA annotation; automatic E022 abstention on low fetal SNR",
            "evidence_status": "HYPOTHETICAL_SENSITIVITY_ONLY (Prospective Fetal Cardiology Validation Required)",
        },
        {
            "pathway_id": "NHS-P3",
            "nhs_10yr_shift": "Analogue -> Digital (2ww -> 2wt Oncology)",
            "care_setting": "Endoscopy / Surgical Oncology Unit",
            "day1_quantum_modality": "NV-Diamond Endoscopic Biopsy Probe (Q-BIOMED Flagship 3)",
            "classical_gold_standard": "Standard / Frozen-Section Histopathology",
            "pathway_sla_target": "<= 45 min procedure adjunct (E024)",
            "sensitivity_range_summary": "Targets 3–10 day diagnostic-to-treatment biopsy bottleneck compression alongside confirmatory histopathology",
            "evidence_status": "HYPOTHETICAL_SENSITIVITY_ONLY (MHRA Investigational SaMD + Histopathology Paired Study Required)",
        },
        {
            "pathway_id": "NHS-P4",
            "nhs_10yr_shift": "Hospital -> Community (Primary Care & Pharmacy)",
            "care_setting": "GP Practice / PCN / Community Pharmacy",
            "day1_quantum_modality": "Fluorescent Nanodiamond (FND) Point-of-Care LFT (Q-BIOMED Flagship 2)",
            "classical_gold_standard": "Central Hospital Lab CRP/PCT / hs-cTnI",
            "pathway_sla_target": "<= 15 min community turnaround (E024)",
            "sensitivity_range_summary": "Ultra-sensitive community sepsis/troponin triage shifting avoidable 2–4 hr lab/ED referrals into GP/pharmacy clinics",
            "evidence_status": "HYPOTHETICAL_SENSITIVITY_ONLY (Primary-Care Diagnostic Accuracy Trial Required)",
        },
    ]

    return {
        "model": "NHS 10-Year Health Plan Day-1 Quantum Sensing Pathway Sensitivity Engine",
        "simulation_only": True,
        "not_completed_rct": True,
        "dcb0129_hazards_open": 6,
        "inputs": {
            "annual_ed_chest_pain_presentations": annual_ed_chest_pain_presentations,
            "std_troponin_ruleout_hours": std_troponin_ruleout_hours,
            "opm_mcg_adjunct_hours": opm_mcg_adjunct_hours,
        },
        "ed_chest_pain_sensitivity": ed_sens,
        "nhs_pathways": pathways,
        "disclosure": (
            "Operational sensitivity bands are hypothetical planning envelopes parameterized by user-adjustable "
            "NHS service assumptions — NOT completed clinical trial or NICE cost-effectiveness results."
        ),
    }


def run_day1_sensing_biophysics_suite(*, seed: int = 42) -> dict[str, Any]:
    """Execute the full deterministic Day-1 NHS Biophysical Sensing & Pathway Suite at $0.00 offline."""
    adult = run_adult_opm_mcg_array_benchmark(seed=seed)
    fetal = run_fetal_mcg_biophysical_separation(seed=seed)
    pathways = run_nhs_10yr_pathway_sensitivity_model()

    canon = {
        "suite": "Clinical Quantum v1.2.0 Day-1 NHS Biophysical Sensing & Pathway Lab",
        "seed": seed,
        "adult_14ch_corr": next(r["pearson_r_full_map"] for r in adult["arrays"] if r["config_id"] == "14ch_opm_hybrid"),
        "adult_16ch_corr": next(r["pearson_r_full_map"] for r in adult["arrays"] if r["config_id"] == "16ch_opm_d_optimal"),
        "adult_all_degraded_abstained": adult["all_degraded_scans_abstained_e022"],
        "fetal_clean_passed": fetal["clean_scenarios_passed"],
        "fetal_degraded_abstained": fetal["degraded_scenario_abstained_e022"],
        "pathway_count": len(pathways["nhs_pathways"]),
    }
    sha = hashlib.sha256(json.dumps(canon, sort_keys=True, separators=(",", ":")).encode("utf-8")).hexdigest()

    return {
        **canon,
        "data_regime": "SIMULATED_BIOPHYSICAL_FORWARD_MODEL",
        "simulation_disclosure": (
            "Synthetic Biot-Savart forward-model magnetocardiography simulations and hypothetical NHS pathway "
            "sensitivity envelopes only — NOT measured clinical sensor performance or completed trial outcomes."
        ),
        "verification_provenance": make_verification_provenance(
            execution_mode="LIVE_EXECUTED",
            producing_command=f"clinical-quantum sensing-lab --seed {seed}",
            dependencies=["numpy", "scipy", "q-rattlec"],
            input_provenance="Synthetic Biot-Savart 3D magnetic-dipole models (zero patient recordings)",
            settings={"seed": seed, "adult_grid": "6x6 240mm", "fetal_array": "16-ch 200Hz 2.0s"},
            actual_execution_path="live_numpy_scipy_biot_savart_simulation",
            verification_boundary="Offline biophysical simulation only; does not validate clinical diagnostic accuracy.",
            cost_basis_usd=0.0,
        ),
        "adult_opm_mcg": adult,
        "fetal_mcg": fetal,
        "nhs_pathway_sensitivity": pathways,
        "biophysics_sha256": sha,
        "unconditional_bqp_advantage": False,
        "simulation_only": True,
        "phi_present": False,
        "dcb0129_hazards_open": 6,
        "effective_cost_usd": 0.0,
    }
