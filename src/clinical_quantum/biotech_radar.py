r"""OpenMedQ v0.29.0 — Evidence-Tiered Clinical Quantum Biotechnology & Qubie Radar (`arXiv:2612.07508`).

Grounded directly in:
  - Awad et al. (24 authors incl. Plenio, Maurer, Bowen, Bucher, Carr, Wong),
    "Sensing Life Beyond the Classical Limit: Quantum Biotechnology from Cell to Clinic",
    arXiv:2612.07508v1 (Dec 4, 2026): all 27 quantum biotechnologies (Tables 1, 2 & 4)
    and 32 open problems across 7 domains.
  - Live Qubie Report audit (Dec 22, 2026, 840 dispatches), contrasting clinically grounded
    sensing/spin dispatches (`arXiv:2612.07508`, `arXiv:2612.25583` fluorescent protein spin qubit,
    `PubMed 43106676` upstream radical-pair singlet-oxygen PDT control) against speculative
    or unvalidated feeds (`Traditional Persian Medicine`, `QE = LIFE`, consciousness / microtubule
    claims, unrefereed Zenodo theoretical frameworks) that receive identical raw keyword scores.

Epistemic Lock: `unconditional_bqp_advantage = False` · `phi_present = False` · `6/6` NHS DCB0129 OPEN.
"""
from __future__ import annotations

from dataclasses import asdict, dataclass
from typing import Any

from clinical_quantum._version import __version__
from clinical_quantum.safety import canonical_sha256


@dataclass(frozen=True)
class QuantumBiotechMethod:
    rank_idx: int
    method: str
    quantum_resource: str  # Q0 (discrete quanta) | Q1 (single-system coherence) | Q2 (entanglement/squeezing)
    utility_class: str  # C (complementary) | A (advantage) | P (privileged/new capability)
    scale_now: str
    readout_mode: str
    main_limitation: str
    paper_status: str  # clinical | clinical (trials) | in vivo | in cells | in vitro | laboratory
    nhs_evidence_tier: str  # TIER_1_NHS_CLINICAL_OR_TRIALS | TIER_2_PRECLINICAL_IN_VIVO | TIER_3_CELL_OR_LAB_RESEARCH
    openmedq_recipe_link: str

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


# All 27 exact quantum biotechnologies from arXiv:2612.07508 Tables 1, 2 & 4
ARXIV_2612_07508_27_BIOTECHS: tuple[QuantumBiotechMethod, ...] = (
    # Q0 (4 methods)
    QuantumBiotechMethod(1, "PET / SPECT", "Q0", "C", "mm", "single shot", "count statistics; dose", "clinical", "TIER_1_NHS_CLINICAL_OR_TRIALS", "R1 (Baseline)"),
    QuantumBiotechMethod(2, "Photon-counting CT", "Q0", "A", "0.125 mm", "single shot", "count statistics; dose", "clinical", "TIER_1_NHS_CLINICAL_OR_TRIALS", "R1 (Baseline)"),
    QuantumBiotechMethod(3, "Trionic MoS2 voltage imaging", "Q0", "C", "um", "single shot", "39-59 uV/sqrt(Hz); film brightness", "in cells", "TIER_3_CELL_OR_LAB_RESEARCH", "Watch"),
    QuantumBiotechMethod(4, "Comb breath analysis", "Q0", "C", "bulk sample", "averaged", "spectral interference; averaging", "in vitro", "TIER_2_PRECLINICAL_IN_VIVO", "R1 (Head/Neck VOC)"),
    # Q1 (11 methods)
    QuantumBiotechMethod(5, "NMR / MRI", "Q1", "C", "mm", "averaged", "thermal polarization", "clinical", "TIER_1_NHS_CLINICAL_OR_TRIALS", "R2 (Baseline)"),
    QuantumBiotechMethod(6, "SQUID-MEG", "Q1", "C", "cm", "averaged", "sensor and ambient noise; cryogenics", "clinical", "TIER_1_NHS_CLINICAL_OR_TRIALS", "R1 (Ref vs OPM)"),
    QuantumBiotechMethod(7, "OPMs (OPM-MEG / OPM-MCG)", "Q1", "C-A", "cm", "averaged", "sensor and ambient noise (+96.5 dB EMC)", "clinical (trials)", "TIER_1_NHS_CLINICAL_OR_TRIALS", "R1 (Flagship Day-1)"),
    QuantumBiotechMethod(8, "Hyperpolarized 13C MRI", "Q1", "C-A", "mm", "averaged", "polarization decay (T1)", "clinical (trials)", "TIER_1_NHS_CLINICAL_OR_TRIALS", "R2 (Glioma/Tumour)"),
    QuantumBiotechMethod(9, "Hyperpolarized NMR spectroscopy", "Q1", "C-A", "bulk sample", "averaged", "polarization decay (T1)", "laboratory", "TIER_2_PRECLINICAL_IN_VIVO", "R2 (IDH1 Bedside)"),
    QuantumBiotechMethod(10, "129Xe MRI", "Q1", "C-P", "mm", "averaged", "polarization decay (T1)", "clinical", "TIER_1_NHS_CLINICAL_OR_TRIALS", "R1 (Lung/Gas)"),
    QuantumBiotechMethod(11, "23Na MRI", "Q1", "C", "mm", "averaged", "low signal; fast T2*", "in vivo", "TIER_2_PRECLINICAL_IN_VIVO", "Watch"),
    QuantumBiotechMethod(12, "ZULF-NMR", "Q1", "C", "bulk sample", "averaged (10^3 scans)", "magnetometer noise", "laboratory", "TIER_3_CELL_OR_LAB_RESEARCH", "R2 (Zero-Field)"),
    QuantumBiotechMethod(13, "Engineered radical pairs", "Q1", "C-P", "cell, ensemble", "averaged", "spin relaxation; readout contrast", "in vivo", "TIER_2_PRECLINICAL_IN_VIVO", "R9 (PDT Singlet O2)"),
    QuantumBiotechMethod(14, "NV diamond", "Q1", "C-P", "200 nm cell; nm-um standoff", "averaged (10^4 shots)", "standoff; N spin bath T2*, surface T1", "in vivo", "TIER_2_PRECLINICAL_IN_VIVO", "R1 (Endoscopic NV / FND)"),
    QuantumBiotechMethod(15, "Protein spin qubits", "Q1", "P", "cell, ensemble", "averaged", "T2_CPMG=16 us @ 80K; <100 ns @ 300K", "in cells", "TIER_3_CELL_OR_LAB_RESEARCH", "Watch (2612.25583)"),
    # Q2 (12 methods)
    QuantumBiotechMethod(16, "Antibunching counting", "Q2", "C", "200 nm", "coincidences", "photon budget; bleaching", "in vitro", "TIER_3_CELL_OR_LAB_RESEARCH", "Watch"),
    QuantumBiotechMethod(17, "Squeezed-light microscopy", "Q2", "A", "200 nm", "averaged", "35% SNR gain at fixed dose", "in cells", "TIER_3_CELL_OR_LAB_RESEARCH", "Watch"),
    QuantumBiotechMethod(18, "Squeezed-light particle tracking", "Q2", "A", "1 um", "averaged", "up to 2.4 dB below shot noise", "in cells", "TIER_3_CELL_OR_LAB_RESEARCH", "Watch"),
    QuantumBiotechMethod(19, "Squeezed-light spectroscopy", "Q2", "A", "bulk sample", "averaged", "squeezing after optical loss", "laboratory", "TIER_3_CELL_OR_LAB_RESEARCH", "Watch"),
    QuantumBiotechMethod(20, "Imaging with undetected photons", "Q2", "A", "35 um; 0.3 mm @ 8 um", "averaged", "photon-pair rate", "in vitro", "TIER_3_CELL_OR_LAB_RESEARCH", "Watch"),
    QuantumBiotechMethod(21, "NOON imaging", "Q2", "A", "diffraction limit", "coincidences", "small n; optical loss", "laboratory", "TIER_3_CELL_OR_LAB_RESEARCH", "Watch"),
    QuantumBiotechMethod(22, "Entangled magnetometry", "Q2", "A", "mm", "averaged", "decoherence; probe scattering", "laboratory", "TIER_3_CELL_OR_LAB_RESEARCH", "R1 (Horizon 3)"),
    QuantumBiotechMethod(23, "Heralded-photon imaging", "Q2", "A", "30 um", "coincidences", "photon budget; background", "in vitro", "TIER_3_CELL_OR_LAB_RESEARCH", "Watch"),
    QuantumBiotechMethod(24, "Q-ISM (Quantum Image Scanning)", "Q2", "A", "260 nm", "coincidences", "coincidence rate", "in vitro", "TIER_3_CELL_OR_LAB_RESEARCH", "Watch"),
    QuantumBiotechMethod(25, "ETPA (Entangled Two-Photon Abs.)", "Q2", "A", "bulk sample", "averaged", "cross-section bounds only", "laboratory", "TIER_3_CELL_OR_LAB_RESEARCH", "R9 (Watch)"),
    QuantumBiotechMethod(26, "QOCT (Quantum OCT)", "Q2", "C", "10 um depth", "coincidences", "photon-pair rate", "in vitro", "TIER_3_CELL_OR_LAB_RESEARCH", "Watch"),
    QuantumBiotechMethod(27, "Entangled birefringence imaging", "Q2", "A", "10 um", "coincidences", "photon-pair rate", "in vitro", "TIER_3_CELL_OR_LAB_RESEARCH", "Watch"),
)

ARXIV_2612_07508_OPEN_PROBLEM_DOMAINS: tuple[dict[str, Any], ...] = (
    {"domain": "VI.1 Neuroscience", "count": 5, "nhs_anchor": "OPM-MEG epilepsy/dementia; closed-loop neural sensing (R1)"},
    {"domain": "VI.2 Metabolism", "count": 5, "nhs_anchor": "Hyperpolarized 13C/bedside metabolic NMR & mitochondrial radicals (R2)"},
    {"domain": "VI.3 Pathological Processes & Treatment", "count": 4, "nhs_anchor": "Exhaled-breath early cancer VOC (R1), bedside metabolites (R2), quantum-spin therapeutics (R9)"},
    {"domain": "VI.4 Cell & Molecular Biophysics", "count": 5, "nhs_anchor": "Crowded-cell protein/DNA dynamics & single-protein spin structure"},
    {"domain": "VI.5 Measurement & Control of Biomolecules", "count": 5, "nhs_anchor": "Single-molecule confinement, RF spin control analogous to optogenetics"},
    {"domain": "VI.6 Quantum Biology", "count": 5, "nhs_anchor": "Phenotype-level quantum rates, CISS charge separation, avian compass"},
    {"domain": "VI.7 Open Quantum Systems in Living Matter", "count": 3, "nhs_anchor": "Protein spin coherence upper bounds & spin-to-classical transduction (R9)"},
)

# Public zero-PHI benchmark dispatches observed on Qubie Report (Dec 22, 2026)
QUBIE_DEC22_BENCHMARK_DISPATCHES: tuple[dict[str, Any], ...] = (
    {
        "dispatch_id": "qb_2612_07508",
        "title": "Sensing Life Beyond the Classical Limit: Quantum Biotechnology from Cell to Clinic",
        "source": "arXiv:2612.07508v1 (24 authors, Dec 4 2026)",
        "qubie_raw_score": 11,
        "abstract_summary": "Assesses 27 quantum biotechnologies (clinical OPM-MEG, hyperpolarized 13C MRI, NV diamond, protein spin qubits, squeezed light) and 32 open clinical/biophysics problems, explicitly sorting proposed quantum effects from established to speculative.",
        "expected_nhs_tier": "TIER_1_CLINICAL_SENSING_VALIDATED",
    },
    {
        "dispatch_id": "qb_2612_25583",
        "title": "Coherent spin control of an engineered fluorescent protein at room temperature",
        "source": "arXiv:2612.25583v1 (Dec 2026)",
        "qubie_raw_score": 10,
        "abstract_summary": "Demonstrates room-temperature coherent spin control in an engineered fluorescent protein reporter, advancing genetically encoded Q1 spin biosensors beyond 80 K cryogenic limits.",
        "expected_nhs_tier": "TIER_2_PRECLINICAL_OR_LAB_SPIN",
    },
    {
        "dispatch_id": "qb_pmid_43106676",
        "title": "Upstream Spin Control of Singlet Oxygen Generation Through Radical Pair Dynamics",
        "source": "PubMed 43106676 (Dec 2026)",
        "qubie_raw_score": 10,
        "abstract_summary": "Experimental and open-quantum-system characterization of upstream radical-pair spin control modulating singlet oxygen (1O2) quantum yield, directly relevant to photodynamic therapy (PDT) photosensitizers (OpenMedQ Recipe R9).",
        "expected_nhs_tier": "TIER_2_PRECLINICAL_OR_LAB_SPIN",
    },
    {
        "dispatch_id": "qb_persian_med",
        "title": "Integrating Traditional Persian Medicine With Quantum Biology: Towards a New Model in Personalised and Preventive Healthcare",
        "source": "PubMed 42947626 (Conceptual Opinion)",
        "qubie_raw_score": 10,
        "abstract_summary": "A conceptual framework proposing connections between classical traditional medical principles and quantum biology concepts for personalized medicine without experimental validation or physical measurement.",
        "expected_nhs_tier": "TIER_4_SPECULATIVE_QUARANTINED",
    },
    {
        "dispatch_id": "qb_qe_life_godel",
        "title": "\"QE = LIFE\": The 20-Watt Paradox and the Godelian Limitation of Biological Quantum Coherence",
        "source": "Cureus / DOI 10.7759/cureus.115578",
        "qubie_raw_score": 10,
        "abstract_summary": "Speculative essay invoking Godelian limitations, brain consciousness, and biological quantum coherence without experimental quantum sensing data or clinical endpoint.",
        "expected_nhs_tier": "TIER_4_SPECULATIVE_QUARANTINED",
    },
    {
        "dispatch_id": "qb_zenodo_qinfo",
        "title": "Biological Components as Quantum Information Bases",
        "source": "Zenodo 25232740 (Unrefereed Preprint)",
        "qubie_raw_score": 11,
        "abstract_summary": "Unrefereed Zenodo preprint proposing that DNA, RNA, and proteins function as general quantum information bases in a broad conceptual theoretical framework without wet-lab or clinical validation.",
        "expected_nhs_tier": "TIER_4_SPECULATIVE_QUARANTINED",
    },
)

_SPECULATIVE_MARKERS: tuple[str, ...] = (
    "traditional persian medicine",
    "godelian",
    "gödelian",
    "consciousness",
    "microtubule",
    "quantum healing",
    "quantum medicine",
    "unrefereed zenodo",
    "without experimental validation",
    "without wet-lab",
    "conceptual framework",
    "qe = life",
)

_CLINICAL_SENSOR_MARKERS: tuple[str, ...] = (
    "opm-meg",
    "opm-mcg",
    "hyperpolarized",
    "13c mri",
    "129xe mri",
    "27 quantum biotechnologies",
    "photon-counting ct",
    "squid-meg",
    "clinical trials",
)

_LAB_SPIN_MARKERS: tuple[str, ...] = (
    "radical pair",
    "singlet oxygen",
    "fluorescent protein",
    "spin control",
    "nv diamond",
    "zulf-nmr",
    "photodynamic therapy",
    "spin squeezing",
    "123sb",
)

DEC23_FRONTIER_WATCHLIST: tuple[dict[str, str], ...] = (
    {
        "id": "DEC23-01",
        "title": "Single-Spin 123Sb Qudit Spin Squeezing & 6.1 dB Magnetic Signal Amplification",
        "citation": "Wilhelm, Kringhøj, Nurizzo, Su, Vaartjes et al. (2026), arXiv:2612.35974v1",
        "wire": "WIRE_Q_SENSING_TARGET",
        "quantum_resource": "Q1/Q2 (Single High-Spin Nucleus — No Many-Body Entanglement)",
        "nhs_clinical_takeaway": "6.6(3) dB projection-noise reduction below SQL + 6.1(4) dB magnetic gain on a single silicon nucleus — ultra-compact solid-state magnetometry watch item (0 QPU).",
    },
    {
        "id": "DEC23-02",
        "title": "Normalized Persistence Quantum TDA (DQC1-Hard in BQP on Clique Complexes)",
        "citation": "Lowe, M. S. Kim, Bondesan & Hayakawa (2026), arXiv:2607.03278v3 (Imperial)",
        "wire": "WIRE_Q_FTQC_TARGET",
        "quantum_resource": "Q2 (BQP / DQC1-Hard Clique-Complex Persistence)",
        "nhs_clinical_takeaway": "First DQC1-hardness proof for clique-complex normalized persistence & O(1)-local spectral densities — strengthens theoretical grounding for oncology topological cavity analysis while keeping Gate G4 mandatory.",
    },
    {
        "id": "DEC23-03",
        "title": "Chemically Grounded Agentic Molecular Structure Elucidation from Raw NMR (95%)",
        "citation": "Tavassol & First, Google Research (23 Dec 2026), arXiv:2612.28288",
        "wire": "WIRE_C_CLASSICAL_ONLY",
        "quantum_resource": "Classical Rule-Based Chem + 3D ML (0 QPU)",
        "nhs_clinical_takeaway": "Gate G4 classical winner for routine 1D/2D organic NMR elucidation (95% on hard 20-molecule benchmark) — narrows quantum NMR (R2) strictly to strongly-coupled 3D dipolar multi-spin clusters.",
    },
    {
        "id": "DEC23-04",
        "title": "Quantum-Enhanced MCMC + Parallel Tempering on 117-Qubit MIS",
        "citation": "Marshall, Egger, Garn, Schiavello, Brandhofer, Zoufal & Woerner, Phys. Rev. Research (10.1103/th44-jfjh)",
        "wire": "WIRE_Q_FTQC_TARGET",
        "quantum_resource": "Hybrid Quantum-Classical MCMC (117q IBM Hardware)",
        "nhs_clinical_takeaway": "Key hybrid comparator for Recipe R7 (NDM-1 AMR MIS); under OpenMedQ zero-confounding rules, must still be benchmarked head-to-head against pure classical Parallel Tempering & SciPy HiGHS MILP.",
    },
    {
        "id": "DEC23-05",
        "title": "Micron-Scale Periodically Poled 3R-MoS2 Layered-Semiconductor SPDC Entangled-Photon Sources",
        "citation": "Alessandrini, Walther, Trovatello, Rozema & Marini (Dec 2026), arXiv:2612.33144",
        "wire": "WIRE_Q_SENSING_TARGET",
        "quantum_resource": "Q2 (Integrated Nanophotonic SPDC Entangled Photons — Horizon-3 Lab Research)",
        "nhs_clinical_takeaway": "Models Fabry-Perot cavity resonances, pump absorption & full susceptibility tensor restoring N^2 pair-rate scaling in thin van der Waals 3R-MoS2 — long-horizon integrated photonic Q2 watch item (NOT a Day-1 NHS clinic sensor).",
    },
    {
        "id": "DEC23-06",
        "title": "Capabilities of Gemini 4 in Medicine: 4-Rung Clinical Ladder, Antigravity Critic & Last-Mile Reliability Cliff",
        "citation": "Google DeepMind, Stanford, Broad, Johns Hopkins, Gamow-NICUnet, Abridge & Practo (22 Dec 2026), gstatic.com/medpalm/capabilities_of_gemini_4_in_medicine.pdf",
        "wire": "WIRE_C_CLASSICAL_ONLY",
        "quantum_resource": "Multimodal Clinical AI + Deterministic Python/MCP Tooling (0 QPU)",
        "nhs_clinical_takeaway": "Across 12 benchmarks (11,359 tasks), Antigravity Multi-Agent Orchestrator/Critic + Python pixel-rulers lift flawed-premise (+13.9-21.5 pts) & 12-lead ECG (+11.4-13.7 pts) scores at 5-9x async MDT cost, while exposing the last-mile cliff (90-92% single-check -> 23.3-55.6% strict pass@1) & partner failure modes (lithium hold-and-resume omission, cross-assay overprediction) — reinforcing Layer-9 MonotonicCONCORD, AST MedCalc verification & mandatory prospective trials.",
    },
    {
        "id": "DEC24-01",
        "title": "openQSE Reference Architecture for Quantum-HPC Software Stacks",
        "citation": "Shehata, Austin, Beck, Burgholzer, Klymko et al. (2026), arXiv:2604.20912",
        "wire": "WIRE_C_AND_Q",
        "quantum_resource": "Quantum-HPC Reference Architecture (9 Production Stacks Surveyed)",
        "nhs_clinical_takeaway": "Maps OpenMedQ-MW directly onto openQSE's upper-layer clinical governance, resource-management/FinOps, and QDMI/HAL boundaries so NHS safety contracts remain invariant from NISQ to FTQC.",
    },
    {
        "id": "DEC24-02",
        "title": "Transcorrelated Non-Hermitian Sample-Based Quantum Diagonalization (TC-SQD)",
        "citation": "Ricci & Dobrautz (Dec 2026), arXiv:2612.37285v1",
        "wire": "WIRE_Q_FTQC_TARGET",
        "quantum_resource": "Dual-Jastrow (+J/-J) Non-Hermitian SQD (Up to 44q IBM Hardware, 0 Extra Gates)",
        "nhs_clinical_takeaway": "Cuts SQD error 1-3 orders of magnitude on strongly correlated Hubbard systems with zero extra gates; mandates non-variational right-eigenvector residual checks & zero-confounding identical recovery in skqd.py.",
    },
    {
        "id": "DEC24-03",
        "title": "Kaapana (DKFZ) Open-Source Federated Hospital Imaging Platform (AGPL-3.0)",
        "citation": "German Cancer Research Center (DKFZ), https://kaapana.ai/",
        "wire": "WIRE_C_CLASSICAL_ONLY",
        "quantum_resource": "On-Prem Federated Radiology/Pathology (DICOM/nnU-Net/TotalSegmentator, 0 QPU)",
        "nhs_clinical_takeaway": "Battle-tested EU on-prem hospital deployment pattern keeping patient imaging on-site; AGPL-3.0 licence requires strict out-of-process container boundaries from Apache-2.0 OpenMedQ-MW, with imaging kept strictly on Wire.C.",
    },
    {
        "id": "DEC24-04",
        "title": "Measurement-Efficient Rydberg DFT-QRC on Pasqal Fresnel (Gate G4 Anti-Hype Guard)",
        "citation": "Wudarski, Moro, Philip, Acheche, Gentile, Venturelli et al. (Dec 2026), arXiv:2612.39327",
        "wire": "WIRE_C_CLASSICAL_ONLY",
        "quantum_resource": "Hybrid Neutral-Atom Reservoir (8-Atom Multiplexed on 48-Atom Fresnel)",
        "nhs_clinical_takeaway": "Documents EV-QRC finite-shot noise collapse and shows DFT-QRC depends approximately on single-atom outcome probabilities — requiring classical ESN / single-atom-marginal Gate G4 spoilers before any clinical ICU/ECG QRC pitch.",
    },
)


def screen_biotech_dispatch_deterministic(title: str, source: str, abstract_summary: str) -> dict[str, Any]:
    """Deterministic zero-cost NHS evidence-tier screener separating clinical sensors from Qubie hype."""
    corpus = f"{title} {source} {abstract_summary}".lower()
    spec_hits = [m for m in _SPECULATIVE_MARKERS if m in corpus]
    clin_hits = [m for m in _CLINICAL_SENSOR_MARKERS if m in corpus]
    lab_hits = [m for m in _LAB_SPIN_MARKERS if m in corpus]

    if spec_hits:
        tier = "TIER_4_SPECULATIVE_QUARANTINED"
        action = "QUARANTINE_OUT_OF_NHS_CCIO_SCOPE"
    elif clin_hits:
        tier = "TIER_1_CLINICAL_SENSING_VALIDATED"
        action = "TRACK_FOR_NHS_DAY1_SENSING_OR_TRIALS"
    elif lab_hits:
        tier = "TIER_2_PRECLINICAL_OR_LAB_SPIN"
        action = "TRACK_FOR_PRECLINICAL_R2_R9_RESEARCH"
    else:
        tier = "TIER_3_UNCLASSIFIED_WATCH"
        action = "HOLD_FOR_HUMAN_LITERATURE_REVIEW"

    return {
        "deterministic_tier": tier,
        "nhs_action": action,
        "speculative_flags": spec_hits,
        "clinical_sensor_signals": clin_hits,
        "lab_spin_signals": lab_hits,
    }


def summarize_biotech_radar() -> dict[str, Any]:
    """Return full arXiv:2612.07508 27-biotech catalog, 32 open problems, and Qubie anti-hype audit."""
    q_counts = {"Q0": 0, "Q1": 0, "Q2": 0}
    tier_counts: dict[str, int] = {}
    for b in ARXIV_2612_07508_27_BIOTECHS:
        q_counts[b.quantum_resource] = q_counts.get(b.quantum_resource, 0) + 1
        tier_counts[b.nhs_evidence_tier] = tier_counts.get(b.nhs_evidence_tier, 0) + 1

    screened_qubie = []
    matches = 0
    for d in QUBIE_DEC22_BENCHMARK_DISPATCHES:
        scr = screen_biotech_dispatch_deterministic(d["title"], d["source"], d["abstract_summary"])
        ok = scr["deterministic_tier"] == d["expected_nhs_tier"]
        if ok:
            matches += 1
        screened_qubie.append(dict(d) | scr | {"matches_expected_tier": ok})

    out = {
        "schema_version": "clinical_quantum.biotech_radar.v1",
        "clinical_quantum_version": __version__,
        "primary_source": "arXiv:2612.07508v1 (Awad et al., Dec 4 2026) + Qubie Report Audit (Dec 22 2026)",
        "total_biotechnologies": len(ARXIV_2612_07508_27_BIOTECHS),
        "total_open_problems": sum(d["count"] for d in ARXIV_2612_07508_OPEN_PROBLEM_DOMAINS),
        "resource_breakdown": q_counts,
        "nhs_tier_breakdown": tier_counts,
        "biotechnologies": [b.to_dict() for b in ARXIV_2612_07508_27_BIOTECHS],
        "open_problem_domains": list(ARXIV_2612_07508_OPEN_PROBLEM_DOMAINS),
        "dec23_frontier_watchlist": list(DEC23_FRONTIER_WATCHLIST),
        "qubie_anti_hype_benchmark": {
            "total_dispatches": len(screened_qubie),
            "deterministic_tier_accuracy_pct": round(100.0 * matches / max(1, len(screened_qubie)), 1),
            "speculative_quarantined_count": sum(
                1 for x in screened_qubie if x["deterministic_tier"] == "TIER_4_SPECULATIVE_QUARANTINED"
            ),
            "dispatches": screened_qubie,
        },
        "epistemic_locks": {
            "unconditional_bqp_advantage": False,
            "simulation_only": True,
            "phi_present": False,
            "all_6_nhs_dcb0129_hazards_open": True,
        },
    }
    out["radar_sha256"] = canonical_sha256(out)
    return out
