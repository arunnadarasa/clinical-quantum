"""NHS DCB0129 Clinical Safety Governance, Zero-PHI Firewall & P09 Anti-QRAM Wire Router.

Implements zero-hype epistemic locks (`unconditional_bqp_advantage = False`,
`simulation_only = True`, `phi_present = False`), deterministic 24-problem
Compendium (`arXiv:2610.32595`) + 7-project Google REPLIQA clinical triage,
and the 6 OPEN NHS DCB0129 safety hazards under mandatory human clinician authority.
"""
from __future__ import annotations

import hashlib
import json
import re
from dataclasses import asdict, dataclass, field
from enum import Enum
from typing import Any


def canonical_sha256(payload: Any) -> str:
    """Compute a deterministic canonical JSON SHA-256 hex digest."""
    raw = json.dumps(payload, sort_keys=True, separators=(",", ":")).encode("utf-8")
    return hashlib.sha256(raw).hexdigest()


class WireType(str, Enum):
    """Typed computational wire separating classical clinical IT from legitimate quantum physics."""

    WIRE_Q_FTQC = "WIRE_Q_FTQC_TARGET"
    WIRE_Q_SENSING = "WIRE_Q_SENSING_TARGET"
    WIRE_C_CLASSICAL = "WIRE_C_CLASSICAL_ONLY"
    WIRE_PQC_CYBER = "WIRE_PQC_CYBER_MIGRATION"
    WIRE_WATCH_EXPLORATORY = "WIRE_WATCH_EXPLORATORY"


NHS_DCB0129_HAZARDS: tuple[dict[str, str], ...] = (
    {
        "id": "H-MEDQ-01",
        "title": "Epistemic overclaim of unconditional quantum advantage without classical baselines",
        "status": "OPEN",
        "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)",
    },
    {
        "id": "H-MEDQ-02",
        "title": "Simulation-only biophysical output misinterpreted as validated patient care advice",
        "status": "OPEN",
        "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)",
    },
    {
        "id": "H-MEDQ-03",
        "title": "Classical-to-quantum routing error (P09 QRAM/EHR hype or Gate G4 bypass)",
        "status": "OPEN",
        "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)",
    },
    {
        "id": "H-MEDQ-04",
        "title": "Hardware noise, shot-variance blow-up, or Maybe-Box post-selection collapse",
        "status": "OPEN",
        "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)",
    },
    {
        "id": "H-MEDQ-05",
        "title": "Protected Health Information (PHI) or patient-identifiable data leakage",
        "status": "OPEN",
        "authority": "NHS Trust Caldicott Guardian & CCIO",
    },
    {
        "id": "H-MEDQ-06",
        "title": "Unsupervised automated prescribing or diagnostic action without clinician sign-off",
        "status": "OPEN",
        "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)",
    },
)


class PHIViolationError(ValueError):
    """Raised when the ClinicianFirewall detects potential patient-identifiable data."""


class ClinicianFirewall:
    """Zero-PHI deterministic firewall preventing patient-identifiable data from entering pipelines."""

    _ZERO_WIDTH_RE: re.Pattern[str] = re.compile(r"[\u200b\u200c\u200d\u2060\ufeff\u00ad]")
    _NHS_CANDIDATE_RE: re.Pattern[str] = re.compile(
        r"(?<!\d)(\d{3}[-\s.\u00a0]?\d{3}[-\s.\u00a0]?\d{4})(?!\d)"
    )
    _NON_NHS_PREFIX_RE: re.Pattern[str] = re.compile(
        r"(?i)(?:sctid|snomed|uk0000|sha256|commit|port)\s*[:=#-]?\s*$"
    )
    _PATTERNS: tuple[tuple[str, re.Pattern[str]], ...] = (
        ("nhs_number_formatted", re.compile(r"\b\d{3}[-\s.\u00a0]\d{3}[-\s.\u00a0]\d{4}\b")),
        (
            "uk_postcode",
            re.compile(r"\b(?:GIR\s*0AA|[A-PR-UWYZ][A-HK-Y]?\d[A-Z\d]?\s?\d[ABD-HJLNP-UW-Z]{2})\b"),
        ),
        ("email_address", re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")),
        (
            "explicit_patient_id",
            re.compile(
                r"\b(?:patient_name|nhs_number|date_of_birth|mrn_id)\b"
                r"|(?:^|[\s{\[,\"'])(?:nhs\s+number|dob|mrn|hospital[\s_]+(?:no|number)|chi[\s_]*(?:no|number)?)\s*[:=]\s*['\"]?[A-Za-z0-9]",
                re.IGNORECASE,
            ),
        ),
    )

    @staticmethod
    def is_valid_nhs_number_mod11(digits: str) -> bool:
        """Official NHS 10-digit Modulus-11 check-digit verification."""
        if len(digits) != 10 or not digits.isdigit():
            return False
        total = sum(int(digits[i]) * (10 - i) for i in range(9))
        rem = total % 11
        check = 11 - rem
        if check == 11:
            check = 0
        elif check == 10:
            return False
        return check == int(digits[9])

    @classmethod
    def _normalize_text(cls, text: str) -> str:
        cleaned = cls._ZERO_WIDTH_RE.sub("", text)
        return cleaned.replace("\u00a0", " ")

    @classmethod
    def scan(cls, payload: Any) -> list[str]:
        """Return list of matched PHI pattern names (empty list means clean)."""
        raw_text = payload if isinstance(payload, str) else json.dumps(payload, sort_keys=True, default=str)
        text = cls._normalize_text(raw_text)
        hits: list[str] = []
        for match in cls._NHS_CANDIDATE_RE.finditer(text):
            prefix = text[max(0, match.start() - 16) : match.start()]
            if cls._NON_NHS_PREFIX_RE.search(prefix):
                continue
            digits = re.sub(r"[-\s.\u00a0]", "", match.group(1))
            if cls.is_valid_nhs_number_mod11(digits):
                hits.append("nhs_number_mod11")
                break
        for name, rx in cls._PATTERNS:
            if rx.search(text):
                hits.append(name)
        return hits

    @classmethod
    def assert_zero_pii(cls, payload: Any) -> None:
        """Raise PHIViolationError if any PHI signature is detected."""
        hits = cls.scan(payload)
        if hits:
            raise PHIViolationError(f"NHS DCB0129 H-MEDQ-05 PHI firewall triggered: {hits}")


COMPENDIUM_24_SUMMARY: tuple[dict[str, str], ...] = (
    {"id": "2.1", "stage": "Stage II", "family": "Hidden Subgroup", "name": "Factoring", "wire": WireType.WIRE_PQC_CYBER.value},
    {"id": "2.2", "stage": "Stage II", "family": "Hidden Subgroup", "name": "Discrete Logarithm", "wire": WireType.WIRE_PQC_CYBER.value},
    {"id": "2.3", "stage": "Stage II", "family": "Hidden Subgroup", "name": "Pell's Equation", "wire": WireType.WIRE_C_CLASSICAL.value},
    {"id": "2.4", "stage": "Stage II", "family": "Hidden Subgroup", "name": "Counting Points on Curves", "wire": WireType.WIRE_C_CLASSICAL.value},
    {"id": "2.5", "stage": "Stage II", "family": "Hidden Subgroup", "name": "Exponential Congruences", "wire": WireType.WIRE_C_CLASSICAL.value},
    {"id": "2.6", "stage": "Stage II", "family": "Hidden Subgroup", "name": "Gauss Sums", "wire": WireType.WIRE_C_CLASSICAL.value},
    {"id": "2.7", "stage": "Stage II", "family": "Hidden Subgroup", "name": "Elliptic Curve Isogeny", "wire": WireType.WIRE_PQC_CYBER.value},
    {"id": "3.1", "stage": "Stage II", "family": "Optimization", "name": "Optimal Polynomial Intersection (DQI)", "wire": WireType.WIRE_C_CLASSICAL.value},
    {"id": "3.2", "stage": "Stage II", "family": "Optimization", "name": "k-SAT", "wire": WireType.WIRE_C_CLASSICAL.value},
    {"id": "4.1", "stage": "Stage II", "family": "Planted Inference", "name": "Tensor PCA", "wire": WireType.WIRE_C_CLASSICAL.value},
    {"id": "4.2", "stage": "Stage II", "family": "Planted Inference", "name": "Planted Noisy k-XOR / Sparse LPN", "wire": WireType.WIRE_PQC_CYBER.value},
    {"id": "4.3", "stage": "Stage II", "family": "Planted Inference", "name": "Higher-Order Hypergraph SBMs", "wire": WireType.WIRE_C_CLASSICAL.value},
    {"id": "5.1", "stage": "Stage II", "family": "Quantum Simulation", "name": "Out-of-Time-Order Correlators (OTOC / NMR Echoes)", "wire": WireType.WIRE_Q_FTQC.value},
    {"id": "6.1", "stage": "Stage I", "family": "Quantum Simulation", "name": "Ground-State Energy (Metalloenzymes)", "wire": WireType.WIRE_Q_FTQC.value},
    {"id": "6.2", "stage": "Stage I", "family": "Quantum Simulation", "name": "Density of States & Spectral Density", "wire": WireType.WIRE_Q_FTQC.value},
    {"id": "6.3", "stage": "Stage I", "family": "Quantum Simulation", "name": "Equilibrium Expectation Values", "wire": WireType.WIRE_Q_FTQC.value},
    {"id": "6.4", "stage": "Stage I", "family": "Quantum Simulation", "name": "Dynamical Observables & 2D-NOESY Response", "wire": WireType.WIRE_Q_FTQC.value},
    {"id": "6.5", "stage": "Stage I", "family": "Quantum Simulation", "name": "Shadow Hamiltonian Simulation", "wire": WireType.WIRE_Q_FTQC.value},
    {"id": "7.1", "stage": "Stage I", "family": "Linear Algebra", "name": "Linear Systems (HHL/QLSA)", "wire": WireType.WIRE_C_CLASSICAL.value},
    {"id": "7.2", "stage": "Stage I", "family": "Linear Algebra", "name": "Linear Differential Equations", "wire": WireType.WIRE_C_CLASSICAL.value},
    {"id": "7.3", "stage": "Stage I", "family": "Linear Algebra", "name": "Classical Oscillators & Wave Equation", "wire": WireType.WIRE_C_CLASSICAL.value},
    {"id": "8.1", "stage": "Stage I", "family": "Optimization", "name": "Structured Exact Optimization", "wire": WireType.WIRE_C_CLASSICAL.value},
    {"id": "9.1", "stage": "Stage I", "family": "Topological Properties", "name": "Jones Polynomial", "wire": WireType.WIRE_WATCH_EXPLORATORY.value},
    {"id": "9.2", "stage": "Stage I", "family": "Topological Properties", "name": "Topological Data Analysis (High-Order Betti)", "wire": WireType.WIRE_C_CLASSICAL.value},
)

REPLIQA_7_SUMMARY: tuple[dict[str, str], ...] = (
    {"id": "REPLIQA-01", "track": "Quantum Computing Enhanced Biological Imaging & Sensing", "wire": WireType.WIRE_Q_SENSING.value},
    {"id": "REPLIQA-02", "track": "Nanoscale NMR Imaging for Biological Phenomena", "wire": WireType.WIRE_Q_FTQC.value},
    {"id": "REPLIQA-03", "track": "Quantum Simulation of Metalloenzyme Mechanisms (AMR)", "wire": WireType.WIRE_Q_FTQC.value},
    {"id": "REPLIQA-04", "track": "Quantum Effects in Cellular Migration & Tissue Regeneration", "wire": WireType.WIRE_WATCH_EXPLORATORY.value},
    {"id": "REPLIQA-05", "track": "Quantum Brain Observatory (Next-Gen MEG)", "wire": WireType.WIRE_Q_SENSING.value},
    {"id": "REPLIQA-06", "track": "Quantum Effects in Brain Organoids (Xenon Isotopes)", "wire": WireType.WIRE_WATCH_EXPLORATORY.value},
    {"id": "REPLIQA-07", "track": "Adaptive Information Processing from Molecules to Living Systems", "wire": WireType.WIRE_WATCH_EXPLORATORY.value},
)


@dataclass(frozen=True)
class WireRoutingDecision:
    """Deterministic SafeCQ P09 & Compendium-24 wire assignment."""

    problem_summary: str
    assigned_wire: WireType
    compendium_anchor: str
    repliqa_anchor: str
    p09_anti_qram_triggered: bool
    gate_g4_classical_benchmark_required: bool
    rationale: str

    def to_dict(self) -> dict[str, Any]:
        d = asdict(self)
        d["assigned_wire"] = self.assigned_wire.value
        return d


class WireRouter:
    """Routes clinical problems between classical IT (`Wire.C`) and legitimate quantum physics (`Wire.Q`)."""

    _CLASSICAL_QML_TERMS = (
        "ehr", "fhir", "tabular", "sdoh", "social prescribing", "rostering",
        "waiting list", "bed allocation", "qram", "scrna", "single-cell",
        "cellgemma", "singlet.bio", "pbpk", "ode", "regression", "classification",
        "patient record", "readmission", "triage score", "biomarker qml",
        "omics qml", "ct scan", "pet scan", "pathology image", "offload",
        "qllm", "iqp kernel", "iqp quantum kernel",
        "emis", "systmone", "gp appointment", "gp triage", "primary care ehr", "qof",
    )
    _ROUTINE_1D2D_NMR_TERMS = (
        "1d nmr", "1h nmr", "13c nmr", "small-molecule nmr elucidation",
        "routine organic nmr", "raw nmr structure elucidation", "organic structure elucidation",
    )
    _GRAPH_ISOMORPHISM_TERMS = (
        "graph isomorphism", "subgraph isomorphism", "quantum graph matching",
        "molecular graph matching", "knowledge graph isomorphism",
    )
    _OTOC_NMR_TERMS = ("otoc", "nmr", "noesy", "dipolar", "spin echo", "idh1", "vorasidenib", "2-hg", "rdc")
    _UNVERIFIED_CRYPTO_PQC_TERMS = ("dytallix", "pre-mainnet l1 pqc", "crypto l1 pqc", "unverified blockchain pqc")
    _CHEM_METALLO_TERMS = (
        "metalloenzyme", "cyp3a4", "cyp2d6", "cyp2c19", "dpyd", "ndm-1", "oxa-48", "cisd1",
        "fe-s", "heme", "compound i", "active space", "fcidump", "veloxchem",
        "pyscf", "catalytic", "antimicrobial resistance", "amr",
        "surface code", "color code", "qec", "qldpc", "vibronic", "photodynamic",
    )
    _SENSING_TERMS = (
        "biosensing", "nv-diamond", "nanodiamond", "fnd", "lft", "lateral flow",
        "endomag", "q-bic", "q-biomed", "qmem", "2-copy", "opm-meg", "opm-mcg",
        "meg", "magnetometry", "voc", "volatile organic", "rydberg", "breath sensing",
    )
    _PQC_TERMS = ("rsa", "ecc", "pqc", "post-quantum", "cryptography", "shor", "tls", "encryption")

    @staticmethod
    def _has_term(low: str, terms: tuple[str, ...]) -> bool:
        for tok in terms:
            if len(tok) <= 3 and tok.isalpha():
                if re.search(rf"\b{re.escape(tok)}\b", low):
                    return True
            elif tok in low:
                return True
        return False

    @classmethod
    def route(cls, problem_description: str) -> WireRoutingDecision:
        """Deterministically classify a clinical problem under SafeCQ P09 & arXiv:2610.32595."""
        ClinicianFirewall.assert_zero_pii(problem_description)
        low = problem_description.lower()

        if cls._has_term(low, cls._CLASSICAL_QML_TERMS):
            return WireRoutingDecision(
                problem_summary=problem_description,
                assigned_wire=WireType.WIRE_C_CLASSICAL,
                compendium_anchor="NONE (0/24 tabular EHR/SDoH QML problems in arXiv:2610.32595)",
                repliqa_anchor="NONE (classical clinical informatics / C-wire)",
                p09_anti_qram_triggered=True,
                gate_g4_classical_benchmark_required=True,
                rationale=(
                    "SafeCQ P09 Anti-QRAM firewall quarantines tabular GP/hospital EHR, EMIS/SystmOne, FHIR, "
                    "SDoH, scRNA-seq, and clinic/bed scheduling strictly to classical Wire.C infrastructure."
                ),
            )

        if cls._has_term(low, cls._GRAPH_ISOMORPHISM_TERMS):
            return WireRoutingDecision(
                problem_summary=problem_description,
                assigned_wire=WireType.WIRE_C_CLASSICAL,
                compendium_anchor="Gate G4 Classical Equivalence: arXiv:2612.37693 concurrent classical poly(n, d^{log d}) & RDKit/nauty",
                repliqa_anchor="NONE (bounded-degree d<=4 chemical/KG matching runs in microseconds on Wire.C)",
                p09_anti_qram_triggered=True,
                gate_g4_classical_benchmark_required=True,
                rationale=(
                    "Gate G4 anti-hype quarantine (arXiv:2612.37693): parameterized quantum graph isomorphism "
                    "is matched asymptotically by concurrent classical work in poly(n, d^{log d}) time, and "
                    "bounded-degree molecular graphs (d <= 4) solve in microseconds via RDKit / nauty on Wire.C."
                ),
            )

        if any(tok in low for tok in cls._PQC_TERMS):
            return WireRoutingDecision(
                problem_summary=problem_description,
                assigned_wire=WireType.WIRE_PQC_CYBER,
                compendium_anchor="Section 2.1/2.2 Stage II (Factoring / Discrete Log)",
                repliqa_anchor="NONE (NHS cybersecurity & NCSC PQC migration)",
                p09_anti_qram_triggered=False,
                gate_g4_classical_benchmark_required=False,
                rationale="Actionable NHS primary & secondary care defensive posture: migrate long-lived GP and hospital records to NIST FIPS 203/204/205 & UK NCSC PQC (rejecting unverified pre-mainnet crypto L1 PQC).",
            )

        if any(tok in low for tok in cls._ROUTINE_1D2D_NMR_TERMS) and not any(
            q_tok in low for q_tok in ("dipolar", "3d", "otoc", "idh1", "solid-state", "rdc")
        ):
            return WireRoutingDecision(
                problem_summary=problem_description,
                assigned_wire=WireType.WIRE_C_CLASSICAL,
                compendium_anchor="Gate G4 Classical Winner: Google Research Agentic NMR (arXiv:2612.28288, 95% accuracy)",
                repliqa_anchor="NONE (classical rule-based chemistry + 3D ML NMR elucidation / Wire.C)",
                p09_anti_qram_triggered=True,
                gate_g4_classical_benchmark_required=True,
                rationale=(
                    "Gate G4 boundary (arXiv:2612.28288): classical rule-based chemistry + 3D ML agentic NMR "
                    "elucidation solves 95% of routine 1D/2D organic structures on Wire.C. Reserve quantum "
                    "spin-dynamics strictly for strongly coupled 3D dipolar multi-spin pockets."
                ),
            )

        if any(tok in low for tok in cls._OTOC_NMR_TERMS):
            return WireRoutingDecision(
                problem_summary=problem_description,
                assigned_wire=WireType.WIRE_Q_FTQC,
                compendium_anchor="Section 5.1 Stage II (OTOC / NMR Many-Body Echoes) & Section 6.4 Stage I (2D-NOESY)",
                repliqa_anchor="REPLIQA-02 (Nanoscale NMR Imaging for Biological Phenomena)",
                p09_anti_qram_triggered=False,
                gate_g4_classical_benchmark_required=True,
                rationale=(
                    "Legitimate zero-QRAM 3D dipolar spin-dynamics target; mandatory Gate G4 classical "
                    "benchmarking against Heisenberg Pauli-DAOE, Real SO(16) 1D Pauli-MPDO, and Solomon."
                ),
            )

        if any(tok in low for tok in cls._CHEM_METALLO_TERMS):
            return WireRoutingDecision(
                problem_summary=problem_description,
                assigned_wire=WireType.WIRE_Q_FTQC,
                compendium_anchor="Section 6.1 Stage I (Ground-State Energy — Strongly Correlated Active Spaces)",
                repliqa_anchor="REPLIQA-03 (Quantum Simulation of Metalloenzyme Mechanisms / AMR)",
                p09_anti_qram_triggered=False,
                gate_g4_classical_benchmark_required=True,
                rationale=(
                    "Legitimate strongly-correlated active-space target (VeloxChem PE-QM/MM + PySCF FCIDUMP); "
                    "mandatory Gate G4 benchmarking against DFT/MP2/CCSD(T)/DMRG before FTQC resource sizing."
                ),
            )

        if any(tok in low for tok in cls._SENSING_TERMS):
            return WireRoutingDecision(
                problem_summary=problem_description,
                assigned_wire=WireType.WIRE_Q_SENSING,
                compendium_anchor="Quantum Sensing / Coherent Multi-Copy Quantum Memory",
                repliqa_anchor="REPLIQA-01 (Biological Sensing) / REPLIQA-05 (Quantum Brain Observatory MEG)",
                p09_anti_qram_triggered=False,
                gate_g4_classical_benchmark_required=True,
                rationale=(
                    "Legitimate physical quantum-sensor target; mandatory Gate G4 classical benchmark against "
                    "continuous dual-tube GRAPE, 12-lead ECG/GC-MS, and thermal-polarization limits."
                ),
            )

        return WireRoutingDecision(
            problem_summary=problem_description,
            assigned_wire=WireType.WIRE_WATCH_EXPLORATORY,
            compendium_anchor="UNMAPPED (outside verified Stage I/II clinical physics anchors)",
            repliqa_anchor="REPLIQA-04/06/07 Exploratory Watchlist (quarantined from near-term NHS ROI)",
            p09_anti_qram_triggered=False,
            gate_g4_classical_benchmark_required=True,
            rationale="Quarantined to exploratory research watch pending Stage 1 clinical scope & Gate G4 hardness audit.",
        )


@dataclass
class CommitGateInput:
    """Inputs audited by the deterministic NHS DCB0129 ClinicalCommitGate."""

    phi_present: bool = False
    unconditional_bqp_claimed: bool = False
    assigned_wire: WireType = WireType.WIRE_Q_FTQC
    route_to_quantum: bool = True
    classical_clears_clinical_bar: bool = False
    otoc_4t_visibility: float = 0.25
    lkw_l1_norm: float = 1.889
    uses_postselection: bool = False
    p_keep_survival: float = 1.0
    hqc_budget_authorized: bool = True


@dataclass(frozen=True)
class CommitGateVerdict:
    """Deterministic NHS DCB0129 Commit-Gate output."""

    decision: str
    vetoes: list[str] = field(default_factory=list)
    all_6_nhs_hazards_open: bool = True
    human_clinician_authority_required: bool = True
    simulation_only: bool = True
    unconditional_bqp_advantage: bool = False

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


class ClinicalCommitGate:
    """Deterministic NHS DCB0129 safety gate enforcing zero-PHI, Gate G4, LKW variance, Maybe-Box & HQC locks."""

    @staticmethod
    def evaluate(cfg: CommitGateInput) -> CommitGateVerdict:
        vetoes: list[str] = []
        if cfg.phi_present:
            vetoes.append("VETO_H_MEDQ_05_PHI_DETECTED")
        if cfg.unconditional_bqp_claimed:
            vetoes.append("VETO_H_MEDQ_01_UNCONDITIONAL_BQP_HYPE")
        if cfg.route_to_quantum and cfg.assigned_wire not in (WireType.WIRE_Q_FTQC, WireType.WIRE_Q_SENSING):
            vetoes.append("VETO_H_MEDQ_03_P09_NON_QUANTUM_WIRE_DEMOTE_TO_WIRE_C")
        if cfg.route_to_quantum and cfg.classical_clears_clinical_bar:
            vetoes.append("VETO_GATE_G4_CLASSICAL_CLEARS_CLINICAL_BAR_USE_WIRE_C")
        if cfg.route_to_quantum and cfg.otoc_4t_visibility < 0.05:
            vetoes.append("VETO_HAZ_OTOC_001_4T_OPEN_T2_VISIBILITY_BELOW_005")
        if cfg.route_to_quantum and cfg.lkw_l1_norm > 2.0 + 1e-9:
            vetoes.append("VETO_HAZ_OTOC_002_LKW_VARIANCE_EXCEEDS_4X")
        if cfg.uses_postselection and cfg.p_keep_survival < 0.25:
            vetoes.append("VETO_H_MEDQ_04_MAYBE_BOX_PKEEP_BELOW_025")
        if not cfg.hqc_budget_authorized:
            vetoes.append("VETO_FINOPS_HQC_BUDGET_UNAUTHORIZED")

        return CommitGateVerdict(
            decision="VETO" if vetoes else "APPROVED_SIMULATION_ONLY_CLINICIAN_REVIEW",
            vetoes=vetoes,
            all_6_nhs_hazards_open=True,
            human_clinician_authority_required=True,
            simulation_only=True,
            unconditional_bqp_advantage=False,
        )
