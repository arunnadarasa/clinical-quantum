"""Q-Rattle 2.0 Linear, Purity, Taint, FTQC, FinOps & Clinical-Contract Type-Checker.

Enforces 15 machine-checked compile-time error classes BEFORE any IR, OpenQASM 3, Guppy, or Lean 4
code can be emitted:
  - `QRATTLE_E001_LINEAR_NO_CLONING`: Cloning, aliasing, or use-after-move of a linear register.
  - `QRATTLE_E002_QUBIT_LEAK`: Exiting a kernel with an unconsumed quantum data or ancilla register.
  - `QRATTLE_E003_MAYBE_BOX_POSTSELECTION`: Using `maybe_postselect` or `p_keep_milli < 1000` in `#[sure_box]`.
  - `QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH`: Loading EHR tables or `treewidth <= 4` in `#[exp_only]`.
  - `QRATTLE_E005_PHI_LEAK`: Missing `phi_present == false` in `#[zero_phi]`.
  - `QRATTLE_E006_COHMON_VETO`: `cohmon_milli < 985` or clinical retention `< 250` milli (`H-MEDQ-04`).
  - `QRATTLE_E007_DCB0129_HAZARD_CLOSED`: Closing NHS DCB0129 hazards (`dcb0129_hazards_open == false`).
  - `QRATTLE_E008_LOW_CLIQUE_K_LT_3`: Sparse `clique_k < 3` in Pillar E4 dense Hodge kernels.
  - `QRATTLE_E009_PHI_TAINT_NONINTERFERENCE`: Quantum information-flow violation (arXiv:2611.14147) —
    `SecretPHI` tainted value flowing into a quantum rotation, control, or measurement output.
  - `QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP`: Twist purity / MBUndo violation (arXiv:2611.02345) —
    dropping or naively measuring an entangled ancilla without sound `uncompute_mbundo(anc, data)`.
  - `QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK`: Incompatible topology × encoding (e.g., `DFS-3` on
    `square_grid`/`heavy_hex`, arXiv:2611.13301) or missing/mutating `AI4QuantumFreezeLock`.
  - `QRATTLE_E012_FINOPS_BUDGET_EXCEEDED`: Compile-time graded FinOps budget violation (e.g.,
    `sirius:mock` 0.67 cr/s or paid QPU exceeding `#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]`).
  - `QRATTLE_E013_INVALID_SNOMED_VERHOEFF`: Hallucinated/corrupted `#[snomed("...")]` Verhoeff check digit.
  - `QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT`: Shared-qubit concurrency (arXiv:2611.04274) or
    mixed measurement-key batch schema (`HAZ-IQM-BATCH-001`).
  - `QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION`: Unverified crypto PQC (e.g. Dytallix `NO GO`),
    routine 1D organic NMR routed to QPU (Google Research arXiv:2612.28288), or invalid FormalGen `|>` chain.
"""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any

from clinical_quantum.costing import HOSTED_ZERO_HQC_BACKENDS
from clinical_quantum.formalgen import compose_and_verify_pipeline, joint_topology_encoding_valid
from clinical_quantum.qrattle.parser import ContractClause, QRattleKernelAST
from clinical_quantum.terminology import validate_sctid

QRATTLE_ERROR_CATALOG: dict[str, str] = {
    "QRATTLE_E001_LINEAR_NO_CLONING": "Quantum No-Cloning / linear ownership violation (clone, alias, or use-after-move).",
    "QRATTLE_E002_QUBIT_LEAK": "Unconsumed linear data or ancilla quantum register at kernel exit.",
    "QRATTLE_E003_MAYBE_BOX_POSTSELECTION": "Post-selection (`maybe_postselect` or `p_keep < 1.0`) forbidden in `#[sure_box]`.",
    "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH": "SafeCQ P09 block: classical EHR/EMIS table or low-treewidth (`<= 4`) graph in `#[exp_only]`.",
    "QRATTLE_E005_PHI_LEAK": "Missing `requires { phi_present == false }` under `#[zero_phi]` (`H-MEDQ-05`).",
    "QRATTLE_E006_COHMON_VETO": "Biomarker coherence (`cohmon_milli < 985`) or retention floor (`< 25%`, `H-MEDQ-04`) violated.",
    "QRATTLE_E007_DCB0129_HAZARD_CLOSED": "NHS DCB0129 hazards cannot be closed by software (`ensures { dcb0129_hazards_open == true }`).",
    "QRATTLE_E008_LOW_CLIQUE_K_LT_3": "Pillar E4 dense Hodge requires `clique_k >= 3`.",
    "QRATTLE_E009_PHI_TAINT_NONINTERFERENCE": "Quantum Information-Flow noninterference violation (arXiv:2611.14147): `SecretPHI` leaked into quantum op.",
    "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP": "Twist purity / MBUndo violation (arXiv:2611.02345): entangled ancilla dropped without `uncompute_mbundo`.",
    "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK": "FTQC topology x code conflict (e.g. planar `dfs3`, arXiv:2611.13301) or live QEC mutation.",
    "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED": "Compile-time FinOps budget exceeded (`sirius:mock` 0.67 cr/s or billable QPU under `$0.00` lock).",
    "QRATTLE_E013_INVALID_SNOMED_VERHOEFF": "Hallucinated or corrupted `#[snomed(...)]` SCTID failed dihedral D5 Verhoeff check digit.",
    "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT": "Shared-qubit conflict (arXiv:2611.04274) or mixed `HAZ-IQM-BATCH-001` measurement keys.",
    "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION": "Gate G4 / PQC hygiene block (unverified crypto PQC, routine 1D NMR on QPU, or broken `|>` pipeline).",
    "QRATTLE_E016_LEGACY_GUPPY_V0_RESULT": "Legacy Guppy v0.x `result(...)` / `guppy.compile(...)` syntax rejected; require Guppy 1.3 `output(..., measure(q).read())` & `main.compile()`.",
    "QRATTLE_E017_QNEXUS_SILENT_COST_PLACEMENT": "Quantinuum `qnexus 0.52` silent FinOps trap: `max_cost=` on BackendConfig or `n_qubits=` on SeleneConfig is silently ignored; pass on `qnx.execute(...)`.",
    "QRATTLE_E018_SUNSET_PYTKET_OR_ARCHIVED_SDK": "Sunset `pytket` extension (10 removed packages) or archived 2026 quantum SDK (`strawberryfields`, `torchquantum`, `qadence`, `projectq`) quarantined.",
    "QRATTLE_E019_NON_UNITARY_IN_DAGGER_CONTROL": "Reversible functor error: measurement, reset, or dynamic loop forbidden inside `dagger` / `control` (Guppy / Q# / Silq `qfree`).",
    "QRATTLE_E020_UNBOUNDED_RUS_OR_HIGH_NOISE_U1": "Unbounded repeat-until-success loop without `#[rus_max_iter]` cap, or zero-ancilla U(1) post-selection enabled at high noise `p_2q >= 1e-3`.",
    "QRATTLE_E021_SENSOR_CALIBRATION_DRIFT": "Day-1 quantum sensor missing pinned >=16-hex `#[calibration_sha256]` or `drift_window_min` exceeds modality calibration lock window.",
    "QRATTLE_E022_SENSOR_ABSTENTION_CRLB": "Quantum sensor below Cramér-Rao SNR floor, excessive motion-artifact ceiling, or missing `ensures { sensor_abstain_on_artifact == true }` gate.",
    "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI": "Conflating Q1 semiclassical quantum sensors with Q2/BQP entanglement speedup claims, or exporting unstripped clinical waveform/DICOM PHI.",
    "QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR": "Day-1 NHS sensing kernel missing classical clinical gold-standard `#[comparator]` or exceeding care-pathway turnaround SLA (`pathway_sla_min`).",
    "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY": "Unsealed MHRA SaMD/UKCA `#[device_boundary]` (only `research_only` or `mhra_investigational_samd` allowed) or `#[cso_signoff(\"OPEN\")]` bypassed.",
}

SENSOR_MODALITY_BOUNDS: dict[str, dict[str, int]] = {
    "opm_mcg_meg": {"max_drift_min": 60, "min_snr_milli": 20000, "max_motion_milli": 150, "max_sla_min": 30},
    "nv_endoscopic_biopsy": {"max_drift_min": 120, "min_snr_milli": 15000, "max_motion_milli": 120, "max_sla_min": 45},
    "fnd_poc_lft": {"max_drift_min": 30, "min_snr_milli": 18000, "max_motion_milli": 100, "max_sla_min": 15},
    "benchtop_clinical_nmr": {"max_drift_min": 240, "min_snr_milli": 25000, "max_motion_milli": 80, "max_sla_min": 60},
}

_SUNSET_OR_ARCHIVED_SDKS: frozenset[str] = frozenset(
    {
        "pytket-cirq", "pytket-pennylane", "pytket-pyzx", "pytket-stim",
        "pytket-qujax", "pytket-azure", "pytket-projectq", "pytket-dqc",
        "pytket-pyquil", "pytket-pysimplex", "strawberryfields", "strawberry fields",
        "mrmustard", "qadence", "torchquantum", "projectq", "paddle-quantum", "xacc",
    }
)

_FREE_BACKENDS_LOWER: frozenset[str] = frozenset(
    {b.lower() for b in HOSTED_ZERO_HQC_BACKENDS}
    | {
        "emerald:mock",
        "garnet:mock",
        "aer_simulator",
        "emu_free",
        "emu-sv",
        "emu-mps",
        "forte-enterprise-1:sim",
        "cryo_free_sensor",
        "classical_cpu",
        "local_sim",
    }
)


@dataclass(frozen=True)
class QRattleTypeError:
    code: str
    message: str
    line: int

    def to_dict(self) -> dict[str, Any]:
        return {"code": self.code, "message": self.message, "line": self.line}


@dataclass(frozen=True)
class QRattleCheckedKernel:
    ast: QRattleKernelAST
    contract_env: dict[str, Any]
    qmir_ops: tuple[dict[str, Any], ...]
    allocated_qregs: tuple[str, ...]
    allocated_ancillas: tuple[str, ...]
    consumed_qregs: tuple[str, ...]
    uses_sure_feedforward: bool
    uses_mbundo: bool
    uses_vec_postproc: bool
    non_clifford_count: int
    estimated_n1q: int
    estimated_n2q: int
    estimated_nm: int
    estimated_hqc_if_billable: float
    effective_cost_usd: float
    measurement_keys: tuple[str, ...]
    formalgen_chain_verified: bool | None


def _extract_contract_env(clauses: tuple[ContractClause, ...]) -> dict[str, Any]:
    env: dict[str, Any] = {}
    for c in clauses:
        if c.op in ("==", ">=", ">"):
            env[c.lhs] = c.rhs
        elif c.op in ("<=", "<"):
            env.setdefault(c.lhs, c.rhs)
    return env


def typecheck_qrattle_kernel(
    ast: QRattleKernelAST,
) -> tuple[QRattleCheckedKernel | None, tuple[QRattleTypeError, ...]]:
    """Run all 15 Q-Rattle 2.0 compile-time type, taint, purity, FTQC, FinOps & clinical checks."""
    errors: list[QRattleTypeError] = []
    req_env = _extract_contract_env(ast.requires)
    ens_env = _extract_contract_env(ast.ensures)
    env: dict[str, Any] = {**req_env, **ens_env}
    attrs = ast.attributes

    pillar = str(attrs.get("pillar", "E1"))
    topology = str(attrs.get("topology", "all_to_all_qccd")).lower()
    code = str(attrs.get("code", "raw_physical")).lower()
    backend = str(attrs.get("backend", "local_selene_sim"))
    backend_low = backend.lower()
    gate_g4 = str(attrs.get("assert_gate_g4", ""))

    # ------------------------------------------------------------------
    # 1. Core Dependent Clinical, Safety, SNOMED, FTQC & FinOps Contracts
    # ------------------------------------------------------------------
    if "zero_phi" in attrs and req_env.get("phi_present", True) is not False:
        errors.append(
            QRattleTypeError(
                "QRATTLE_E005_PHI_LEAK",
                "#[zero_phi] requires explicit `phi_present == false` in `requires` block (H-MEDQ-05).",
                1,
            )
        )

    if "dcb0129_open" in attrs and ens_env.get("dcb0129_hazards_open", False) is not True:
        errors.append(
            QRattleTypeError(
                "QRATTLE_E007_DCB0129_HAZARD_CLOSED",
                "#[dcb0129_open] forbids closing NHS DCB0129 hazards; `ensures { dcb0129_hazards_open == true }` is mandatory.",
                1,
            )
        )

    if "sure_box" in attrs:
        p_keep = ens_env.get("p_keep_milli", 0)
        if not isinstance(p_keep, int) or p_keep != 1000:
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E003_MAYBE_BOX_POSTSELECTION",
                    "#[sure_box] requires `ensures { p_keep_milli == 1000 }` (100% trace preservation).",
                    1,
                )
            )

    if "exp_only" in attrs:
        if req_env.get("is_classical_table", True) is not False:
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH",
                    "#[exp_only] hard-blocks classical GP EMIS/SystmOne & hospital EHR tables (`is_classical_table == false` violated).",
                    1,
                )
            )
        tw = req_env.get("treewidth_bound", 0)
        if not isinstance(tw, int) or tw <= 4:
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH",
                    f"#[exp_only] rejects low-treewidth sparse graphs (treewidth_bound={tw} <= 4); route to Wire.C.",
                    1,
                )
            )
        if pillar == "E4":
            ck = req_env.get("clique_k", 0)
            if not isinstance(ck, int) or ck < 3:
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E008_LOW_CLIQUE_K_LT_3",
                        f"Pillar E4 dense Hodge requires `clique_k >= 3`, got {ck}.",
                        1,
                    )
                )

    cm = ens_env.get("cohmon_milli", req_env.get("cohmon_milli", 995))
    ret_milli = ens_env.get("retention_milli", req_env.get("retention_milli", 500))
    if not isinstance(cm, int) or cm < 985:
        errors.append(
            QRattleTypeError(
                "QRATTLE_E006_COHMON_VETO",
                f"Biomarker preservation requires `cohmon_milli >= 985`, got {cm}.",
                1,
            )
        )
    if not isinstance(ret_milli, int) or ret_milli < 250:
        errors.append(
            QRattleTypeError(
                "QRATTLE_E006_COHMON_VETO",
                f"H-MEDQ-04 clinical retention floor requires `retention_milli >= 250` (>=25.0%), got {ret_milli}.",
                1,
            )
        )

    # E011: FTQC Topology x Code Joint Feasibility & Freeze-Lock (arXiv:2611.13301 / 2612.37575)
    if not joint_topology_encoding_valid(topology, code):
        errors.append(
            QRattleTypeError(
                "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK",
                f"FTQC compile error (Lean 4 Thm 6/7): encoding `{code}` is mathematically incompatible with topology `{topology}`.",
                1,
            )
        )
    if req_env.get("autonomous_live_mutation", False) is True:
        errors.append(
            QRattleTypeError(
                "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK",
                "AI4QuantumFreezeLock violation: autonomous live QEC/decoder mutation is strictly prohibited.",
                1,
            )
        )
    if "freeze_lock" in attrs:
        fl = str(attrs["freeze_lock"]).strip()
        if len(fl) < 16:
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK",
                    f"#[freeze_lock] requires pinned >=16-char SHA-256 digest, got `{fl}`.",
                    1,
                )
            )

    # E012: Compile-Time Graded FinOps Budget Check
    max_hqc = int(ast.budget.get("max_hqc", 0))
    max_iqm_cr = int(ast.budget.get("max_iqm_cr", 0))
    max_usd = int(ast.budget.get("max_usd", 0))
    if backend_low == "sirius:mock" and max_iqm_cr <= 0:
        errors.append(
            QRattleTypeError(
                "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED",
                "Compile-time FinOps block: IQM `sirius:mock` bills 0.67 cr/s (NOT free) under `max_iqm_cr=0`. Use `emerald:mock` or `garnet:mock`.",
                1,
            )
        )
    elif backend_low not in _FREE_BACKENDS_LOWER and max_hqc <= 0 and max_iqm_cr <= 0 and max_usd <= 0:
        errors.append(
            QRattleTypeError(
                "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED",
                f"Compile-time FinOps block: billable backend `{backend}` rejected under `#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]`.",
                1,
            )
        )

    # E013: Verhoeff Check-Digit Validation for #[snomed("...")]
    for sctid in ast.snomed_codes:
        if not validate_sctid(sctid):
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E013_INVALID_SNOMED_VERHOEFF",
                    f"Corrupted or hallucinated SNOMED CT SCTID `{sctid}` failed dihedral D5 Verhoeff check digit at compile time.",
                    1,
                )
            )

    # E015: Intent-Level Gate G4, Google Raw NMR Boundary & PQC Hygiene
    low_src = ast.source_text.lower()
    if any(tok in low_src for tok in ("dytallix", "pre_mainnet_l1_pqc", "crypto_l1_pqc")):
        errors.append(
            QRattleTypeError(
                "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION",
                "PQC hygiene block: unverified pre-mainnet crypto L1 PQC (e.g., Dytallix) forbidden. Use NIST FIPS 203/204/205 & UK NCSC.",
                1,
            )
        )
    if req_env.get("routine_organic_nmr_1d2d", False) is True and topology not in {"classical_cpu", "cryo_free_sensor"}:
        errors.append(
            QRattleTypeError(
                "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION",
                "Gate G4 boundary (Google Research arXiv:2612.28288, 95%): routine 1D/2D organic NMR routes to Wire.C, not QPU.",
                1,
            )
        )

    # E016: Legacy Guppy v0.x syntax check (`result(...)` / `guppy.compile(...)` instead of Guppy 1.3 `output(..., .read())`)
    if str(attrs.get("guppy_api", "1.3")).startswith("0.") or req_env.get("legacy_guppy_v0_result", False) is True:
        errors.append(
            QRattleTypeError(
                "QRATTLE_E016_LEGACY_GUPPY_V0_RESULT",
                "Guppy 1.3 API violation: legacy v0.x `result(...)` / `guppy.compile(main)` rejected; use `output(tag, measure(q).read())` and `main.compile()`.",
                1,
            )
        )

    # E017: Quantinuum `qnexus 0.52` silent `max_cost` / `n_qubits` config placement trap
    qnexus_cfg = str(attrs.get("qnexus_cfg", "")).lower()
    if (
        "max_cost_on_config" in qnexus_cfg
        or "n_qubits_on_selene_config" in qnexus_cfg
        or req_env.get("qnexus_misplaced_max_cost", False) is True
        or req_env.get("qnexus_misplaced_n_qubits", False) is True
    ):
        errors.append(
            QRattleTypeError(
                "QRATTLE_E017_QNEXUS_SILENT_COST_PLACEMENT",
                "Quantinuum `qnexus 0.52` silent FinOps trap: passing `max_cost=` on BackendConfig or `n_qubits=` on SeleneConfig is silently ignored; move to `qnx.execute(...)`.",
                1,
            )
        )

    # E018: Sunset PyTKET extensions & archived 2026 SDK quarantine
    sdk_imp = str(attrs.get("sdk_import", "")).lower()
    if sdk_imp:
        for bad_sdk in sorted(_SUNSET_OR_ARCHIVED_SDKS):
            if bad_sdk in sdk_imp:
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E018_SUNSET_PYTKET_OR_ARCHIVED_SDK",
                        f"SDK quarantine block: `{bad_sdk}` is sunset/archived in 2026; use active Guppy 1.3 / HUGR / PyTKET 2.18 / Qiskit 2.6.",
                        1,
                    )
                )
                break

    # E020: Unbounded RUS loop or high-noise U(1) post-selection (`p_2q >= 1e-3` -> 1000 ppm)
    noise_ppm = int(attrs.get("noise_p2q_ppm", req_env.get("noise_p2q_ppm", 300)))
    if req_env.get("use_u1_symmetry_postselect", False) is True and noise_ppm >= 1000:
        errors.append(
            QRattleTypeError(
                "QRATTLE_E020_UNBOUNDED_RUS_OR_HIGH_NOISE_U1",
                f"Zero-ancilla U(1) post-selection reverses differential SNR at p_2q={noise_ppm} ppm (>= 1e-3); use Steane/Iceberg QED/QEC instead.",
                1,
            )
        )

    # E021–E025: Day-1 NHS Quantum Sensing Assurance (Q-BIOMED + NIHR £165M Quartet)
    if "sensor_contract" in attrs or "sensor_modality" in attrs:
        mod = str(attrs.get("sensor_modality", "")).strip().lower()
        bounds = SENSOR_MODALITY_BOUNDS.get(mod)
        if bounds is None:
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI",
                    f"Unknown or missing #[sensor_modality] `{mod}`; expected one of {sorted(SENSOR_MODALITY_BOUNDS)}.",
                    1,
                )
            )
        else:
            # E021: Pinned Calibration SHA-256 & Physical Drift Lock
            cal_sha = str(attrs.get("calibration_sha256", "")).strip()
            cal_hex_ok = len(cal_sha) >= 16 and all(ch in "0123456789abcdefABCDEF" for ch in cal_sha)
            drift_min = req_env.get("drift_window_min", 0)
            if not cal_hex_ok:
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E021_SENSOR_CALIBRATION_DRIFT",
                        f"Sensor `{mod}` requires pinned >=16-hex #[calibration_sha256], got `{cal_sha}`.",
                        1,
                    )
                )
            if not isinstance(drift_min, int) or drift_min < 1 or drift_min > bounds["max_drift_min"]:
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E021_SENSOR_CALIBRATION_DRIFT",
                        f"Sensor `{mod}` drift_window_min={drift_min} violates calibration window 1..={bounds['max_drift_min']} min.",
                        1,
                    )
                )

            # E022: Cramér-Rao SNR Floor & Motion-Artifact Abstention Gate
            snr_milli = req_env.get("snr_db_milli", 0)
            motion_milli = req_env.get("motion_artifact_milli", 9999)
            abstain_ok = ens_env.get("sensor_abstain_on_artifact", False) is True
            if not isinstance(snr_milli, int) or snr_milli < bounds["min_snr_milli"]:
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E022_SENSOR_ABSTENTION_CRLB",
                        f"Sensor `{mod}` snr_db_milli={snr_milli} below Cramér-Rao sensitivity floor {bounds['min_snr_milli']}.",
                        1,
                    )
                )
            if not isinstance(motion_milli, int) or motion_milli < 0 or motion_milli > bounds["max_motion_milli"]:
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E022_SENSOR_ABSTENTION_CRLB",
                        f"Sensor `{mod}` motion_artifact_milli={motion_milli} exceeds ceiling 0..={bounds['max_motion_milli']}.",
                        1,
                    )
                )
            if not abstain_ok:
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E022_SENSOR_ABSTENTION_CRLB",
                        f"Sensor `{mod}` requires `ensures {{ sensor_abstain_on_artifact == true }}` (H-MEDQ-04 abstention lock).",
                        1,
                    )
                )

            # E023: Q1-vs-Q2 Modality Non-Conflation & Waveform Zero-PHI Firewall
            q_tier = str(attrs.get("quantum_tier", "Q1")).strip().upper()
            if (
                q_tier != "Q1"
                or req_env.get("claim_bqp_speedup", False) is True
                or ens_env.get("claim_bqp_speedup", False) is True
            ):
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI",
                        f"Modality conflation block: Day-1 sensor `{mod}` is semiclassical Q1 (not Q2/BQP entanglement speedup).",
                        1,
                    )
                )
            if req_env.get("raw_waveform_phi", False) is True:
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI",
                        "Waveform Zero-PHI violation: `raw_waveform_phi == true` forbidden; strip DICOM/waveform identifiers locally.",
                        1,
                    )
                )

            # E024: Classical Gold-Standard Comparator & Care-Pathway SLA
            comp = str(attrs.get("comparator", "")).strip().lower()
            sla_min = req_env.get("pathway_sla_min", 0)
            if comp in {"", "none", "self", "null", "tbd"} or len(comp) < 4:
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR",
                        f"Sensor `{mod}` requires a named NHS classical clinical gold-standard #[comparator], got `{comp}`.",
                        1,
                    )
                )
            if not isinstance(sla_min, int) or sla_min < 1 or sla_min > bounds["max_sla_min"]:
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR",
                        f"Sensor `{mod}` pathway_sla_min={sla_min} exceeds care-pathway SLA 1..={bounds['max_sla_min']} min.",
                        1,
                    )
                )

            # E025: MHRA SaMD / UKCA Device Boundary & CSO OPEN Sign-Off
            dev_b = str(attrs.get("device_boundary", "")).strip().lower()
            cso_s = str(attrs.get("cso_signoff", "")).strip().upper()
            if dev_b not in {"research_only", "mhra_investigational_samd"}:
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY",
                        f"MHRA SaMD boundary block: #[device_boundary(\"{dev_b}\")] rejected; require `research_only` or `mhra_investigational_samd`.",
                        1,
                    )
                )
            if cso_s != "OPEN":
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY",
                        f"NHS CSO authority block: #[cso_signoff(\"{cso_s}\")] rejected; must remain `OPEN` under human CSO governance.",
                        1,
                    )
                )
    formalgen_verified: bool | None = None
    if ast.pipeline_chain:
        if len(ast.pipeline_chain) < 2:
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION",
                    "FormalGen-CQ `pipeline { ... }` block requires at least 2 composed mechanisms.",
                    1,
                )
            )
        else:
            try:
                fg = compose_and_verify_pipeline(ast.pipeline_chain)
                formalgen_verified = bool(fg["certified_formal_composition"])
                if not formalgen_verified:
                    errors.append(
                        QRattleTypeError(
                            "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION",
                            "FormalGen-CQ `|>` composition failed: " + "; ".join(fg["blocking_reasons"]),
                            1,
                        )
                    )
            except KeyError as exc:
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION",
                        f"Unknown FormalGen-CQ mechanism in `pipeline` block: {exc}",
                        1,
                    )
                )

    # ------------------------------------------------------------------
    # 2. Linear Qubit Ownership, Twist Purity (MBUndo), Ying PHI Taint &
    #    Shared-Qubit / Homogeneous Measurement-Key Checking
    # ------------------------------------------------------------------
    qreg_state: dict[str, str] = {}            # var -> "LIVE" | "CONSUMED"
    qreg_kind: dict[str, str] = {}             # var -> "DATA" | "ANCILLA"
    ancilla_purity: dict[str, str] = {}        # anc_var -> "PURE" | "ENTANGLED"
    ancilla_partner: dict[str, str] = {}       # anc_var -> data_var
    taint_level: dict[str, str] = {}           # var -> "PUBLIC" | "SECRET_PHI"
    measurement_keys: list[str] = []
    allocated_qregs: list[str] = []
    allocated_ancillas: list[str] = []
    consumed: list[str] = []
    qmir_ops: list[dict[str, Any]] = []

    uses_sure_ff = False
    uses_mbundo = False
    non_clif = 0
    n1q = 0
    n2q = 0
    nm = 0
    has_return = False

    BORROW_1Q_OPS = {
        "h", "x_echo", "rz", "swap_mirror", "oracle_u", "dyn_step",
        "exchange_xy", "parity_bus", "cliq_proj", "tunnel_hop",
        "reset_qubit", "pauli_frame_update", "opm_acquire", "pqc_attest",
        "sensor_acquire", "sensor_calibrate_check", "sensor_abstain_gate",
    }
    BORROW_2Q_OPS = {"cx", "cp_dyadic"}

    def _require_live(qvar: str, line: int) -> bool:
        if qvar not in qreg_state:
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E001_LINEAR_NO_CLONING",
                    f"Use of undeclared linear quantum register `{qvar}` at body line {line}.",
                    line,
                )
            )
            return False
        if qreg_state[qvar] != "LIVE":
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E001_LINEAR_NO_CLONING",
                    f"Linear ownership violation: quantum register `{qvar}` was already consumed before body line {line}.",
                    line,
                )
            )
            return False
        return True

    def _check_taint_in_args(args: tuple[Any, ...], op_name: str, line: int) -> None:
        for a in args:
            if isinstance(a, str) and taint_level.get(a) == "SECRET_PHI":
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E009_PHI_TAINT_NONINTERFERENCE",
                        f"Quantum information-flow violation (arXiv:2611.14147): SecretPHI variable `{a}` flows into `{op_name}` at body line {line}.",
                        line,
                    )
                )

    for st in ast.statements:
        if st.kind == "legacy_guppy_result":
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E016_LEGACY_GUPPY_V0_RESULT",
                    f"Legacy Guppy v0.x `result(...)` forbidden at body line {st.line}; emit Guppy 1.3 `output(tag, measure(q).read())`.",
                    st.line,
                )
            )
            continue

        if st.kind == "qnexus_misplaced_max_cost":
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E017_QNEXUS_SILENT_COST_PLACEMENT",
                    f"`qnexus 0.52` silent FinOps trap at body line {st.line}: move `max_cost=` / `n_qubits=` onto `qnx.execute(...)`.",
                    st.line,
                )
            )
            continue

        if st.kind == "import_sunset_pytket":
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E018_SUNSET_PYTKET_OR_ARCHIVED_SDK",
                    f"Sunset/archived SDK import `{st.args}` quarantined at body line {st.line}.",
                    st.line,
                )
            )
            continue

        if st.kind == "dagger_measure_illegal":
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E019_NON_UNITARY_IN_DAGGER_CONTROL",
                    f"Non-unitary measurement/reset forbidden inside `dagger`/`control` reversible block at body line {st.line}.",
                    st.line,
                )
            )
            continue

        if st.kind == "unbounded_rus_loop":
            if "rus_max_iter" not in attrs:
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E020_UNBOUNDED_RUS_OR_HIGH_NOISE_U1",
                        f"Unbounded repeat-until-success loop at body line {st.line} requires finite `#[rus_max_iter(\"<=16\")]` shot cap.",
                        st.line,
                    )
                )
            continue

        if st.kind == "u1_postselect_high_noise":
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E020_UNBOUNDED_RUS_OR_HIGH_NOISE_U1",
                    f"Zero-ancilla U(1) post-selection unsafe at p_2q >= 1e-3 (body line {st.line}); require Iceberg/Steane QEC.",
                    st.line,
                )
            )
            continue

        if st.kind == "claim_q2_on_q1_sensor":
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI",
                    f"Modality conflation block at body line {st.line}: Q1 semiclassical sensor cannot claim Q2/BQP speedup.",
                    st.line,
                )
            )
            continue

        if st.kind == "export_raw_waveform_phi":
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI",
                    f"Waveform Zero-PHI block at body line {st.line}: cannot export unstripped clinical DICOM/waveform PHI.",
                    st.line,
                )
            )
            continue

        if st.kind == "load_secret_phi":
            if st.target:
                taint_level[st.target] = "SECRET_PHI"
            qmir_ops.append({"op": "TAINT_SOURCE_SECRET_PHI", "dst": st.target or "_"})
            continue

        if st.kind == "clone_qubit":
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E001_LINEAR_NO_CLONING",
                    f"Quantum No-Cloning Theorem violation: `clone_qubit` is forbidden (body line {st.line}).",
                    st.line,
                )
            )
            continue

        if st.kind == "load_classical_ehr_table":
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH",
                    f"SafeCQ P09 block: `load_classical_ehr_table({st.args})` forbidden inside quantum kernel (body line {st.line}).",
                    st.line,
                )
            )
            continue

        if st.kind == "maybe_postselect":
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E003_MAYBE_BOX_POSTSELECTION",
                    f"Sure-Box violation (H-MEDQ-04): `maybe_postselect` discards shots (body line {st.line}).",
                    st.line,
                )
            )
            if st.args and isinstance(st.args[0], str) and st.args[0] in qreg_state:
                qreg_state[st.args[0]] = "CONSUMED"
                consumed.append(st.args[0])
            continue

        if st.kind == "alloc_qreg":
            if not st.target:
                errors.append(QRattleTypeError("QRATTLE_E002_QUBIT_LEAK", "alloc_qreg must bind a linear variable", st.line))
                continue
            qreg_state[st.target] = "LIVE"
            qreg_kind[st.target] = "DATA"
            taint_level[st.target] = "PUBLIC"
            allocated_qregs.append(st.target)
            qmir_ops.append({"op": "ALLOC_QREG", "dst": st.target, "width": st.args[0] if st.args else ast.const_n})
            continue

        if st.kind == "alloc_ancilla":
            if not st.target:
                errors.append(QRattleTypeError("QRATTLE_E002_QUBIT_LEAK", "alloc_ancilla must bind a linear variable", st.line))
                continue
            qreg_state[st.target] = "LIVE"
            qreg_kind[st.target] = "ANCILLA"
            ancilla_purity[st.target] = "PURE"
            taint_level[st.target] = "PUBLIC"
            allocated_ancillas.append(st.target)
            qmir_ops.append({"op": "ALLOC_ANCILLA", "dst": st.target, "width": st.args[0] if st.args else 1})
            continue

        if st.kind == "entangle_ancilla":
            _check_taint_in_args(st.args, st.kind, st.line)
            if len(st.args) < 2 or not isinstance(st.args[0], str) or not isinstance(st.args[1], str):
                errors.append(QRattleTypeError("QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP", "entangle_ancilla(data, anc) requires two live registers", st.line))
                continue
            data_v, anc_v = st.args[0], st.args[1]
            if data_v == anc_v:
                errors.append(QRattleTypeError("QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT", f"Shared-qubit aliasing in entangle_ancilla({data_v}, {anc_v})", st.line))
                continue
            if _require_live(data_v, st.line) and _require_live(anc_v, st.line):
                ancilla_purity[anc_v] = "ENTANGLED"
                ancilla_partner[anc_v] = data_v
                n2q += 2
                qmir_ops.append({"op": "ENTANGLE_ANCILLA", "data": data_v, "anc": anc_v})
            continue

        if st.kind == "uncompute_mbundo":
            _check_taint_in_args(st.args, st.kind, st.line)
            if len(st.args) < 2 or not isinstance(st.args[0], str) or not isinstance(st.args[1], str):
                errors.append(QRattleTypeError("QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP", "uncompute_mbundo(anc, data) requires ancilla and partner data register", st.line))
                continue
            anc_v, data_v = st.args[0], st.args[1]
            if _require_live(anc_v, st.line) and _require_live(data_v, st.line):
                if qreg_kind.get(anc_v) != "ANCILLA":
                    errors.append(QRattleTypeError("QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP", f"`{anc_v}` is not an ancilla register", st.line))
                    continue
                qreg_state[anc_v] = "CONSUMED"
                ancilla_purity[anc_v] = "PURE"
                consumed.append(anc_v)
                uses_mbundo = True
                n1q += 2
                nm += 1
                qmir_ops.append({"op": "UNCOMPUTE_MBUNDO", "anc": anc_v, "data": data_v})
            continue

        if st.kind == "uncompute_naive_drop":
            anc_v = st.args[0] if st.args and isinstance(st.args[0], str) else ""
            if anc_v and _require_live(anc_v, st.line):
                if ancilla_purity.get(anc_v) == "ENTANGLED":
                    errors.append(
                        QRattleTypeError(
                            "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP",
                            f"Twist purity error (arXiv:2611.02345): cannot drop entangled ancilla `{anc_v}` (entangled with `{ancilla_partner.get(anc_v, '?')}`); use `uncompute_mbundo({anc_v}, {ancilla_partner.get(anc_v, 'q')})`.",
                            st.line,
                        )
                    )
                qreg_state[anc_v] = "CONSUMED"
                consumed.append(anc_v)
            continue

        if st.kind in BORROW_1Q_OPS:
            _check_taint_in_args(st.args, st.kind, st.line)
            if not st.args or not isinstance(st.args[0], str):
                errors.append(QRattleTypeError("QRATTLE_E001_LINEAR_NO_CLONING", f"{st.kind} requires a live linear register", st.line))
                continue
            qv = st.args[0]
            if _require_live(qv, st.line):
                if st.kind in ("rz", "dyn_step", "exchange_xy", "cliq_proj", "tunnel_hop"):
                    non_clif += 1
                    n1q += 2
                elif st.kind == "reset_qubit":
                    nm += 1
                else:
                    n1q += 1
                if st.kind in ("dyn_step", "exchange_xy", "cliq_proj", "tunnel_hop"):
                    n2q += 2
                qmir_ops.append({"op": st.kind.upper(), "reg": qv, "params": list(st.args[1:])})
            continue

        if st.kind in BORROW_2Q_OPS:
            _check_taint_in_args(st.args, st.kind, st.line)
            if len(st.args) < 2 or not isinstance(st.args[0], str) or not isinstance(st.args[1], str):
                errors.append(QRattleTypeError("QRATTLE_E001_LINEAR_NO_CLONING", f"{st.kind} requires two distinct live registers", st.line))
                continue
            q1, q2 = st.args[0], st.args[1]
            if q1 == q2:
                errors.append(
                    QRattleTypeError(
                        "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT",
                        f"Shared-qubit aliasing violation (arXiv:2611.04274): `{st.kind}({q1}, {q2})` aliases the same register twice (body line {st.line}).",
                        st.line,
                    )
                )
                continue
            if _require_live(q1, st.line) and _require_live(q2, st.line):
                if qreg_kind.get(q2) == "ANCILLA":
                    ancilla_purity[q2] = "ENTANGLED"
                    ancilla_partner[q2] = q1
                if qreg_kind.get(q1) == "ANCILLA":
                    ancilla_purity[q1] = "ENTANGLED"
                    ancilla_partner[q1] = q2
                if st.kind == "cp_dyadic":
                    non_clif += 1
                n2q += 2
                qmir_ops.append({"op": st.kind.upper(), "ctrl": q1, "targ": q2, "params": list(st.args[2:])})
            continue

        if st.kind in ("sure_measure_ff", "measure_consume", "measure_key"):
            _check_taint_in_args(st.args, st.kind, st.line)
            if not st.args or not isinstance(st.args[0], str):
                errors.append(QRattleTypeError("QRATTLE_E002_QUBIT_LEAK", f"{st.kind} requires a live register", st.line))
                continue
            qv = st.args[0]
            if _require_live(qv, st.line):
                if qreg_kind.get(qv) == "ANCILLA" and ancilla_purity.get(qv) == "ENTANGLED":
                    errors.append(
                        QRattleTypeError(
                            "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP",
                            f"Twist purity error: measuring entangled ancilla `{qv}` directly corrupts data; use `uncompute_mbundo`.",
                            st.line,
                        )
                    )
                qreg_state[qv] = "CONSUMED"
                consumed.append(qv)
                if st.kind == "sure_measure_ff":
                    uses_sure_ff = True
                mkey = str(st.args[1]) if st.kind == "measure_key" and len(st.args) >= 2 else "c_main"
                measurement_keys.append(mkey)
                nm += max(2, min(4, ast.const_n))
                if st.target:
                    taint_level[st.target] = "PUBLIC"
                qmir_ops.append({"op": st.kind.upper(), "reg": qv, "key": mkey, "out": st.target or "_"})
            continue

        if st.kind == "combine_classical":
            _check_taint_in_args(st.args, st.kind, st.line)
            if st.target:
                taint_level[st.target] = "PUBLIC"
            qmir_ops.append({"op": "COMBINE_CLASSICAL", "out": st.target or "_", "args": list(st.args)})
            continue

        if st.kind == "return":
            _check_taint_in_args(st.args, st.kind, st.line)
            has_return = True
            qmir_ops.append({"op": "RETURN", "val": st.args[0] if st.args else "_"})
            continue

        errors.append(
            QRattleTypeError(
                "QRATTLE_E001_LINEAR_NO_CLONING",
                f"Unknown Q-Rattle 2.0 operation `{st.kind}` at body line {st.line}.",
                st.line,
            )
        )

    # E014: Homogeneous measurement-key batch discipline (HAZ-IQM-BATCH-001) on planar/IQM topologies
    unique_mkeys = tuple(dict.fromkeys(measurement_keys))
    if len(unique_mkeys) > 1 and (topology == "square_grid" or "iqm" in backend_low or "emerald" in backend_low):
        errors.append(
            QRattleTypeError(
                "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT",
                f"HAZ-IQM-BATCH-001 compile-time block: mixed measurement keys {unique_mkeys} within one square-grid/IQM batch corrupts readout registers; split into homogeneous kernels.",
                len(ast.statements),
            )
        )

    # E002: Zero Qubit Leakage
    for q, st_v in qreg_state.items():
        if st_v == "LIVE":
            errors.append(
                QRattleTypeError(
                    "QRATTLE_E002_QUBIT_LEAK",
                    f"Linear qubit leak: register `{q}` ({qreg_kind.get(q, 'QREG')}) was allocated but never consumed/uncomputed.",
                    len(ast.statements) + 1,
                )
            )

    if "sure_box" in attrs and not uses_sure_ff and not any(e.code == "QRATTLE_E003_MAYBE_BOX_POSTSELECTION" for e in errors):
        errors.append(
            QRattleTypeError(
                "QRATTLE_E003_MAYBE_BOX_POSTSELECTION",
                "#[sure_box] kernel must invoke deterministic `sure_measure_ff`.",
                len(ast.statements) + 1,
            )
        )

    if not has_return:
        errors.append(
            QRattleTypeError(
                "QRATTLE_E002_QUBIT_LEAK",
                "Q-Rattle kernel must explicitly return a `ClinicalMeasurement<N>`.",
                len(ast.statements) + 1,
            )
        )

    if errors:
        return (None, tuple(errors))

    # Reference Quantinuum HQC quote at 1,000 shots (0.00 effective on free emulators)
    est_hqc_ref = round(5.0 + ((n1q + 10 * n2q + 5 * nm) / 5000.0) * 1000.0, 2)
    eff_usd = 0.0 if backend_low in _FREE_BACKENDS_LOWER else round(est_hqc_ref * 10.0, 2)

    return (
        QRattleCheckedKernel(
            ast=ast,
            contract_env=env,
            qmir_ops=tuple(qmir_ops),
            allocated_qregs=tuple(allocated_qregs),
            allocated_ancillas=tuple(allocated_ancillas),
            consumed_qregs=tuple(consumed),
            uses_sure_feedforward=uses_sure_ff,
            uses_mbundo=uses_mbundo,
            uses_vec_postproc=("vec_postproc" in attrs),
            non_clifford_count=non_clif,
            estimated_n1q=n1q,
            estimated_n2q=n2q,
            estimated_nm=nm,
            estimated_hqc_if_billable=est_hqc_ref,
            effective_cost_usd=eff_usd,
            measurement_keys=unique_mkeys,
            formalgen_chain_verified=formalgen_verified,
        ),
        (),
    )
