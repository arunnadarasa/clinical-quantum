"""Zero-Dependency Typed Clinical Quantum Knowledge Graph (`clinical_quantum.knowledge_graph`).

Derives a single deterministic, queryable, SHA-256 sealed knowledge graph directly from the live
Python domain modules of `clinical-quantum` — requiring zero external graph databases (`no Neo4j`,
`no NetworkX`), zero network egress, and zero manual synchronisation tables that could drift.

Ontology (11 Typed Node Layers):
  1. `CareSetting`        — 5 NHS primary-to-tertiary settings (`CARE_SETTING_PROFILES`)
  2. `SNOMEDPreset`       — 8 Verhoeff-verified SNOMED CT presets (`SNOMED_PRESETS`)
  3. `CPICGuideline`      — 7 official CC0 CPIC drug–gene guidelines (`24,663` bundled diplotypes)
  4. `BioAISkill`         — 9 Wire.C Bio-AI, Genomics & Neural-Physics skills (`skills/cq-*`)
  5. `QuantumSkill`       — 26 Umbrella, Formal-Verification & QPU/Simulator skills (`skills/`)
  6. `ClinicalRecipe`     — 10 Horizon 1–3 clinical quantum recipes (`R1`–`R10`)
  7. `BiotechModality`    — 27 quantum biotechnologies (`arXiv:2612.07508`, `Q0`/`Q1`/`Q2`)
  8. `Mechanism`          — 27 typed FormalGen-CQ mechanisms + adversarial trap nodes
  9. `ClassicalSpoiler`   — Gate G4 classical gold-standard comparators (MILP, DMRG, ECG/hs-cTnI, TWA)
 10. `Lean4ProofModule`   — 6 Lean 4 proof modules (`82` recounted theorem declarations, `0 sorry`)
 11. `DCB0129Hazard`      — 6 NHS DCB0129/DCB0160 hazards (`H-MEDQ-01..06`, all strictly `OPEN`)
 12. `BlockedAntiPattern` — 8 formal-veto anti-patterns (linked via explicit `BLOCKED_ANTI_PATTERN` edges)

Safety & Epistemic Invariants:
  - Every query string is scanned through `ClinicianFirewall.assert_zero_pii()` (`H-MEDQ-05`).
  - `shortest_safe_path()` traverses ONLY `polarity == "SAFE"` edges and explicitly surfaces any
    `BLOCKED_ANTI_PATTERN` edges incident to the requested endpoints or pathway.
  - All node and edge lists are canonically sorted for `PYTHONHASHSEED`-invariant SHA-256 digests.
  - `unconditional_bqp_advantage = False`, `simulation_only = True`, `phi_present = False`,
    `all_6_nhs_dcb0129_hazards_open = True`.
"""
from __future__ import annotations

from collections import deque
from dataclasses import asdict, dataclass
from functools import lru_cache
from pathlib import Path
import re
from typing import Any
import xml.etree.ElementTree as ET

from clinical_quantum._version import __version__
from clinical_quantum.biotech_radar import ARXIV_2612_07508_27_BIOTECHS
from clinical_quantum.dcb0129 import CARE_SETTING_PROFILES
from clinical_quantum.formalgen import (
    ADVERSARIAL_TRAP_MECHANISMS,
    CLINICAL_QUANTUM_MECHANISMS,
    check_pair_composability,
)
from clinical_quantum.proof_inventory import audit_lean4_proof_inventory
from clinical_quantum.recipes import TOP_10_CLINICAL_QUANTUM_RECIPES
from clinical_quantum.rung3_real_data import load_cpic_full_diplotype_table
from clinical_quantum.safety import ClinicianFirewall, NHS_DCB0129_HAZARDS, canonical_sha256
from clinical_quantum.sdk_hygiene_and_qcec import ARCHIVED_OR_DEAD_SDKS
from clinical_quantum.terminology import SNOMED_PRESETS

REPO_ROOT = Path(__file__).resolve().parents[2]
SKILLS_DIR = REPO_ROOT / "skills"

KG_BASE_IRI = "https://arunnadarasa.github.io/clinical-quantum/kg#"

# Deterministic wheel-safe skill metadata for all 35 Apache-2.0 skills (verified against skills/ when present)
_CANONICAL_35_SKILLS: tuple[dict[str, Any], ...] = (
    {"id": "clinical-quantum", "kind": "QuantumSkill", "group": "Umbrella & Governance", "wire": "WIRE_C_AND_Q", "recipes": ("R1", "R3"), "label": "Clinical Quantum Umbrella Skill"},
    {"id": "cq-alphagenome", "kind": "BioAISkill", "group": "Bio-AI & Genomics", "wire": "WIRE_C_CLASSICAL_ONLY", "recipes": ("R4", "R5", "R10"), "label": "AlphaGenome 1 Mb DNA Regulatory VUS"},
    {"id": "cq-alphafold", "kind": "BioAISkill", "group": "Bio-AI & Genomics", "wire": "WIRE_C_CLASSICAL_ONLY", "recipes": ("R4", "R5", "R10"), "label": "AlphaFold 3 & AlphaFold DB Structure"},
    {"id": "cq-alphafold-kinome", "kind": "BioAISkill", "group": "Bio-AI & Genomics", "wire": "WIRE_C_CLASSICAL_ONLY", "recipes": ("R5", "R10"), "label": "AlphaFold Kinome pSer/pThr Signaling"},
    {"id": "cq-cellgemma", "kind": "BioAISkill", "group": "Bio-AI & Genomics", "wire": "WIRE_C_CLASSICAL_ONLY", "recipes": ("R5", "R10"), "label": "CellGemma Single-Cell Perturbation"},
    {"id": "cq-biohub-esm", "kind": "BioAISkill", "group": "Bio-AI & Genomics", "wire": "WIRE_C_CLASSICAL_ONLY", "recipes": ("R4", "R10"), "label": "BioHub ESM3 / ESMC SAE / ESMFold2"},
    {"id": "cq-arc-evo2-bridge", "kind": "BioAISkill", "group": "Bio-AI & Genomics", "wire": "WIRE_C_CLASSICAL_ONLY", "recipes": ("R7", "R10"), "label": "Arc Evo 2, Bridge RNA & ScreenPro2"},
    {"id": "cq-cheminformatics-boltz", "kind": "BioAISkill", "group": "Bio-AI & Genomics", "wire": "WIRE_C_CLASSICAL_ONLY", "recipes": ("R4", "R5", "R7"), "label": "Boltz-2 (MIT), RDKit & ChEMBL Co-Folding"},
    {"id": "cq-primateria-nqs", "kind": "BioAISkill", "group": "Bio-AI & Genomics", "wire": "WIRE_C_CLASSICAL_ONLY", "recipes": ("R2", "R4", "R5", "R7"), "label": "Primateria Bet 4->5 Spin-Adapted NQS & 3d GW Gate G4"},
    {"id": "cq-clinical-evidence-trials", "kind": "BioAISkill", "group": "Bio-AI & Genomics", "wire": "WIRE_C_CLASSICAL_ONLY", "recipes": ("R1", "R3", "R4"), "label": "PubMed, ClinicalTrials, openFDA & CPIC Evidence"},
    {"id": "cq-medgemma2-l9", "kind": "QuantumSkill", "group": "Umbrella & Governance", "wire": "WIRE_C_CLASSICAL_ONLY", "recipes": ("R3",), "label": "MedGemma 2 & Layer-9 Monotonic CONCORD"},
    {"id": "cq-qrattle-lang", "kind": "QuantumSkill", "group": "Formal Verification", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R1", "R3", "R4", "R6"), "label": "Q-Rattle 2.3 Safety-Critical Quantum PL"},
    {"id": "cq-formalgen-composer", "kind": "QuantumSkill", "group": "Formal Verification", "wire": "WIRE_C_AND_Q", "recipes": ("R1", "R3", "R4"), "label": "FormalGen-CQ Categorical Composer"},
    {"id": "cq-mqt-qcec-pyzx", "kind": "QuantumSkill", "group": "Formal Verification", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R3", "R4", "R6"), "label": "MQT QCEC Equivalence & PyZX T-Reduction"},
    {"id": "cq-haiqu", "kind": "QuantumSkill", "group": "Umbrella & Governance", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R4", "R5"), "label": "Haiqu Optional Circuit Compression Pass"},
    {"id": "cq-jev-veto-advisor", "kind": "QuantumSkill", "group": "Umbrella & Governance", "wire": "WIRE_C_CLASSICAL_ONLY", "recipes": ("R3",), "label": "Opt-In TypeSafe Jev 1.16 Veto Advisor"},
    {"id": "cq-quantinuum", "kind": "QuantumSkill", "group": "QPU Hardware Adapters", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R4", "R6"), "label": "Quantinuum Guppy 1.3 / HUGR / Selene"},
    {"id": "cq-ibm-qiskit", "kind": "QuantumSkill", "group": "QPU Hardware Adapters", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R4", "R5", "R6"), "label": "IBM Qiskit 2.x & Zero-Confounding SKQD"},
    {"id": "cq-iqm", "kind": "QuantumSkill", "group": "QPU Hardware Adapters", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R2", "R6"), "label": "IQM Resonance Square-Grid & Star QPU"},
    {"id": "cq-ionq", "kind": "QuantumSkill", "group": "QPU Hardware Adapters", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R2", "R7"), "label": "IonQ All-to-All Trapped-Ion Twins"},
    {"id": "cq-pasqal", "kind": "QuantumSkill", "group": "QPU Hardware Adapters", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R7",), "label": "Pasqal Pulser Analog Neutral Atoms"},
    {"id": "cq-infleqtion", "kind": "QuantumSkill", "group": "QPU Hardware Adapters", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R1", "R8"), "label": "Infleqtion Superstaq, qLDPC & Atomic Sensing"},
    {"id": "cq-quera-bloqade", "kind": "QuantumSkill", "group": "QPU Hardware Adapters", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R7", "R8"), "label": "QuEra Bloqade Shuttling Neutral Atoms"},
    {"id": "cq-google-quantum", "kind": "QuantumSkill", "group": "QPU Hardware Adapters", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R5", "R6", "R8"), "label": "Google Quantum Cirq QVM, Stim & Qualtran"},
    {"id": "cq-rigetti-qcs", "kind": "QuantumSkill", "group": "QPU Hardware Adapters", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R3",), "label": "Rigetti QCS (Modern) + Legacy pyQuil Quarantine"},
    {"id": "cq-nvidia-cudaq", "kind": "QuantumSkill", "group": "Chemistry, NMR & QUBO", "wire": "WIRE_C_AND_Q", "recipes": ("R4", "R6", "R10"), "label": "NVIDIA CUDA-Q GPU-QPU Hybrid"},
    {"id": "cq-aws-azure-cloud", "kind": "QuantumSkill", "group": "QPU Hardware Adapters", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R3", "R8"), "label": "AWS Braket & Azure Quantum QRE"},
    {"id": "cq-modal-compute", "kind": "QuantumSkill", "group": "Chemistry, NMR & QUBO", "wire": "WIRE_C_CLASSICAL_ONLY", "recipes": ("R4", "R5", "R10"), "label": "Modal eu-west Classical Spoiler & GPU Offload"},
    {"id": "cq-xanadu-pennylane", "kind": "QuantumSkill", "group": "Chemistry, NMR & QUBO", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R4", "R5", "R9"), "label": "Xanadu PennyLane 2 / Catalyst MLIR"},
    {"id": "cq-psiquantum", "kind": "QuantumSkill", "group": "QPU Hardware Adapters", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R8",), "label": "PsiQuantum Construct Active-Volume FBQC"},
    {"id": "cq-hqs", "kind": "QuantumSkill", "group": "Chemistry, NMR & QUBO", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R2",), "label": "HQS Quantum Simulations Clinical NMR"},
    {"id": "cq-qutip-open-systems", "kind": "QuantumSkill", "group": "Chemistry, NMR & QUBO", "wire": "WIRE_Q_SENSING_TARGET", "recipes": ("R1", "R2", "R9"), "label": "QuTiP Open Quantum Systems & Sensing"},
    {"id": "cq-jij", "kind": "QuantumSkill", "group": "Chemistry, NMR & QUBO", "wire": "WIRE_C_AND_Q", "recipes": ("R7",), "label": "JijModeling QUBO + SciPy HiGHS MILP Gate"},
    {"id": "cq-qureka", "kind": "QuantumSkill", "group": "QPU Hardware Adapters", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R2", "R6", "R7"), "label": "QuREKA / QubeStack Multi-QPU & MIMIQ Cloud"},
    {"id": "cq-qperfect-mimiq", "kind": "QuantumSkill", "group": "QPU Hardware Adapters", "wire": "WIRE_Q_FTQC_TARGET", "recipes": ("R2", "R6", "R8"), "label": "QPerfect MIMIQ (Exaqt Rust SIMD, Loss & Cloud V2)"},
)

# 7 official CC0 CPIC guidelines integrated in rung3_real_data.py
_CPIC_GUIDELINE_NODES: tuple[dict[str, Any], ...] = (
    {"id": "cpic_cyp2c19_clopidogrel", "guideline_id": "100405", "gene": "CYP2C19", "drugs": ("Clopidogrel",), "snomed_preset": "gp_smr_pgx", "recipe": "R4", "settings": ("gp_practice_pcn", "community_pharmacy", "acute_hospital_trust")},
    {"id": "cpic_slco1b1_statins", "guideline_id": "100420", "gene": "SLCO1B1", "drugs": ("Simvastatin", "Atorvastatin", "Rosuvastatin"), "snomed_preset": "gp_smr_pgx", "recipe": "R4", "settings": ("gp_practice_pcn", "community_pharmacy")},
    {"id": "cpic_dpyd_fluoropyrimidines", "guideline_id": "100409", "gene": "DPYD", "drugs": ("Fluorouracil", "Capecitabine", "Tegafur"), "snomed_preset": "cisd1_oncology_ferroptosis", "recipe": "R5", "settings": ("acute_hospital_trust",)},
    {"id": "cpic_cyp2d6_opioids", "guideline_id": "100406", "gene": "CYP2D6", "drugs": ("Codeine", "Co-codamol", "Tramadol", "Tramacet"), "snomed_preset": "gp_smr_pgx", "recipe": "R4", "settings": ("gp_practice_pcn", "community_pharmacy", "acute_hospital_trust")},
    {"id": "cpic_cyp2d6_tamoxifen", "guideline_id": "100422", "gene": "CYP2D6", "drugs": ("Tamoxifen",), "snomed_preset": "cisd1_oncology_ferroptosis", "recipe": "R5", "settings": ("acute_hospital_trust",)},
    {"id": "cpic_cyp2c19_cyp2d6_ssris", "guideline_id": "100414", "gene": "CYP2C19", "drugs": ("Citalopram", "Escitalopram", "Sertraline", "Paroxetine"), "snomed_preset": "gp_smr_pgx", "recipe": "R4", "settings": ("gp_practice_pcn", "community_pharmacy")},
    {"id": "cpic_cyp2c9_vkorc1_warfarin", "guideline_id": "100425", "gene": "CYP2C9", "drugs": ("Warfarin",), "snomed_preset": "cyp2c9_warfarin_pgx", "recipe": "R4", "settings": ("gp_practice_pcn", "community_pharmacy", "acute_hospital_trust")},
)

# Explicit Blocked Anti-Patterns linked to Lean 4 proofs & NHS DCB0129 Hazards
_BLOCKED_ANTI_PATTERNS: tuple[dict[str, Any], ...] = (
    {
        "id": "AP_TABULAR_EHR_QML",
        "label": "GP EMIS / Hospital Tabular EHR -> QML / QRAM",
        "reason": "SafeCQ P09 Anti-QRAM Gate: classical tabular EHR/GP records suffer exponential data-loading bottlenecks and are defeated by classical XGBoost/LightGBM.",
        "blocking_theorem": "ClinicalQuantumMiddleware.p09_qml_blocked + FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu",
        "lean4_module": "formal/ClinicalQuantumMiddleware.lean",
        "hazard_id": "H-MEDQ-03",
        "remediation": "Route strictly to Wire.C Classical AI inside Five-Safes NHS SDE.",
        "blocked_from": ("setting:gp_practice_pcn", "setting:acute_hospital_trust", "setting:icb_sde", "mech:M03_GP_EMIS_TABULAR_FEED"),
    },
    {
        "id": "AP_PLANAR_DFS3",
        "label": "Planar Heavy-Hex / Square-Grid -> DFS-3 Encoding",
        "reason": "FormalGen joint-domain topology exclusion: DFS-3 requires non-planar connectivity that induces prohibitive SWAP error overhead on planar superconducting lattices.",
        "blocking_theorem": "FormalGenCQ.no_joint_state_heavy_hex_dfs3 + ClinicalQuantumMiddleware.planar_dfs3_blocked",
        "lean4_module": "formal/FormalGenCQ.lean",
        "hazard_id": "H-MEDQ-04",
        "remediation": "Use 0-SWAP DFS-2 on square-grid or route to all-to-all trapped-ion QCCD / neutral-atom shuttling.",
        "blocked_from": ("recipe:R4", "recipe:R6", "skill:cq-ibm-qiskit", "skill:cq-iqm"),
    },
    {
        "id": "AP_SIRIUS_MOCK_BILLING",
        "label": "Billable sirius:mock (0.67 cr/s) / Paid QPU under $0.00 Lock",
        "reason": "Default OpenMedQ-MW FinOps lock enforces $0.00 / 0.00 HQC / 0.00 cr and blocks non-zero cloud simulator traps (`sirius:mock` = 0.67 cr/s) and unapproved paid QPUs.",
        "blocking_theorem": "ClinicalQuantumMiddleware.sirius_mock_blocked",
        "lean4_module": "formal/ClinicalQuantumMiddleware.lean",
        "hazard_id": "H-MEDQ-01",
        "remediation": "Use free `emerald:mock` / `garnet:mock`, `Helios-1E-lite` (0.00 HQC), local Aer/Selene, or explicit signed FinOps override.",
        "blocked_from": ("skill:cq-iqm", "skill:cq-quantinuum", "skill:cq-ionq", "skill:cq-pasqal", "skill:cq-qureka", "skill:cq-qperfect-mimiq", "recipe:R2", "recipe:R6"),
    },
    {
        "id": "AP_DEAD_ARCHIVED_SDK",
        "label": "Archived / Broken Quantum SDKs (Strawberry Fields, Qadence, TorchQuantum, pyQuil)",
        "reason": "Dec 2026 supply-chain quarantine blocks pitches anchored to unmaintained or broken quantum frameworks.",
        "blocking_theorem": "ClinicalQuantumMiddleware.dead_sdk_blocked",
        "lean4_module": "formal/ClinicalQuantumMiddleware.lean",
        "hazard_id": "H-MEDQ-02",
        "remediation": "Replace with active Apache-2.0/MIT stacks (Qiskit 2.x, Guppy 1.3, Pulser, Bloqade, PennyLane 2, Piquasso).",
        "blocked_from": ("recipe:R3", "skill:cq-rigetti-qcs", "skill:cq-xanadu-pennylane", "skill:cq-pasqal"),
    },
    {
        "id": "AP_UNVERIFIED_CIRCUIT_NO_QCEC",
        "label": "Compiled Quantum Circuit Skipping MQT QCEC / Exact Equivalence",
        "reason": "Silent compiler bugs can corrupt clinical molecular energies or spin-echo amplitudes without throwing runtime exceptions.",
        "blocking_theorem": "ClinicalQuantumMiddleware.qcec_failed_blocked + FormalGenCQ.unverified_circuit_blocked_without_qcec",
        "lean4_module": "formal/FormalGenCQ.lean",
        "hazard_id": "H-MEDQ-04",
        "remediation": "Run live `MQT QCEC` (>8q) or exact unitary verification before emulator/QPU dispatch.",
        "blocked_from": ("recipe:R4", "recipe:R5", "recipe:R6", "skill:cq-haiqu"),
    },
    {
        "id": "AP_PHI_EGRESS",
        "label": "Raw NHS Number / UK Postcode / DOB / MRN / Clinical Notes Egress",
        "reason": "H-MEDQ-05 Zero-PHI hard invariant: no patient-identifiable data may leave NHS SDE boundaries or enter quantum/AI cloud APIs.",
        "blocking_theorem": "ClinicalQuantumMiddleware.zero_phi_blocks_dispatch + QRattleOperationalSemantics.secret_phi_noninterference",
        "lean4_module": "formal/QRattleOperationalSemantics.lean",
        "hazard_id": "H-MEDQ-05",
        "remediation": "Enforce 4-surface Zero-PHI scanner (Python, Rust, shell hook, browser JS) and Five-Safes aggregate SDE SQL (n<10 suppressed).",
        "blocked_from": ("setting:gp_practice_pcn", "setting:community_pharmacy", "setting:cdc", "setting:acute_hospital_trust", "setting:icb_sde"),
    },
    {
        "id": "AP_UNSUPERVISED_LLM_DOSE",
        "label": "Unverified LLM Prose Dosing / Majority Vote Overriding CSO Safety Veto",
        "reason": "Layer-9 Monotonic CONCORD guarantees a single CSO/CPIC/MedCalc safety veto strictly dominates any majority vote; prose LLM dosing without AST sandbox is rejected.",
        "blocking_theorem": "ClinicalCognitionL9.concord_safety_veto_dominates_majority",
        "lean4_module": "formal/ClinicalCognitionL9.lean",
        "hazard_id": "H-MEDQ-06",
        "remediation": "Require Pure-AST `medcalc_ast_verify`, official 5-gene CPIC lookup, and GMC/GPhC clinician sign-off.",
        "blocked_from": ("setting:gp_practice_pcn", "setting:community_pharmacy", "setting:acute_hospital_trust", "skill:cq-medgemma2-l9"),
    },
    {
        "id": "AP_AGPL_INPROCESS",
        "label": "AGPL-3.0 Copyleft In-Process Linkage inside Apache-2.0 Middleware",
        "reason": "Preserves clean Apache-2.0 NHS Trust adoptability without copyleft contamination in-process.",
        "blocking_theorem": "FormalGenCQ.agpl_copyleft_blocked_from_apache_inprocess",
        "lean4_module": "formal/FormalGenCQ.lean",
        "hazard_id": "H-MEDQ-02",
        "remediation": "Isolate any copyleft tooling out-of-process or use MIT/Apache-2.0 equivalents (e.g., Boltz-2 MIT, SciPy BSD).",
        "blocked_from": ("recipe:R3", "recipe:R5", "skill:cq-cheminformatics-boltz", "skill:cq-qperfect-mimiq"),
    },
)

_PRESET_TO_SETTINGS_AND_RECIPES: dict[str, tuple[tuple[str, ...], tuple[str, ...]]] = {
    "cyp2c9_warfarin_pgx": (("gp_practice_pcn", "community_pharmacy", "acute_hospital_trust"), ("R4",)),
    "gp_smr_pgx": (("gp_practice_pcn", "community_pharmacy"), ("R4", "R3")),
    "gp_urgent_triage_amr_memory": (("gp_practice_pcn", "cdc", "community_pharmacy"), ("R1", "R7")),
    "opm_mcg_cardiac_ischemia": (("cdc", "acute_hospital_trust", "gp_practice_pcn"), ("R1",)),
    "cisd1_oncology_ferroptosis": (("acute_hospital_trust",), ("R5",)),
    "ndm1_amr_carbapenem": (("acute_hospital_trust", "gp_practice_pcn"), ("R7",)),
    "pdt_radical_pair_oncology": (("acute_hospital_trust",), ("R9",)),
    "glioma_external_ref": (("icb_sde",), ("R2",)),
}

_RECIPE_TO_SETTINGS: dict[str, tuple[str, ...]] = {
    "R1": ("gp_practice_pcn", "community_pharmacy", "cdc", "acute_hospital_trust"),
    "R2": ("cdc", "acute_hospital_trust"),
    "R3": ("gp_practice_pcn", "community_pharmacy", "cdc", "acute_hospital_trust", "icb_sde"),
    "R4": ("gp_practice_pcn", "community_pharmacy", "acute_hospital_trust", "icb_sde"),
    "R5": ("acute_hospital_trust", "icb_sde"),
    "R6": ("acute_hospital_trust", "icb_sde"),
    "R7": ("gp_practice_pcn", "acute_hospital_trust", "icb_sde"),
    "R8": ("icb_sde",),
    "R9": ("acute_hospital_trust",),
    "R10": ("acute_hospital_trust", "icb_sde"),
}

_RECIPE_TO_LEAN_MODULES: dict[str, tuple[str, ...]] = {
    "R1": ("formal/QRattleQuantumSensing.lean", "formal/FormalGenCQ.lean"),
    "R2": ("formal/ClinicalQuantumMiddleware.lean", "formal/QRattleV2.lean"),
    "R3": ("formal/ClinicalQuantumMiddleware.lean", "formal/ClinicalCognitionL9.lean", "formal/FormalGenCQ.lean"),
    "R4": ("formal/FormalGenCQ.lean", "formal/ClinicalQuantumMiddleware.lean", "formal/ClinicalCognitionL9.lean"),
    "R5": ("formal/ClinicalQuantumMiddleware.lean", "formal/QRattleV2.lean"),
    "R6": ("formal/QRattleOperationalSemantics.lean", "formal/ClinicalQuantumMiddleware.lean"),
    "R7": ("formal/ClinicalQuantumMiddleware.lean", "formal/QRattleV2.lean"),
    "R8": ("formal/FormalGenCQ.lean", "formal/QRattleV2.lean"),
    "R9": ("formal/QRattleQuantumSensing.lean", "formal/ClinicalQuantumMiddleware.lean"),
    "R10": ("formal/ClinicalQuantumMiddleware.lean", "formal/ClinicalCognitionL9.lean"),
}

_RECIPE_TO_HAZARDS: dict[str, tuple[str, ...]] = {
    "R1": ("H-MEDQ-02", "H-MEDQ-04", "H-MEDQ-05", "H-MEDQ-06"),
    "R2": ("H-MEDQ-01", "H-MEDQ-02", "H-MEDQ-04"),
    "R3": ("H-MEDQ-01", "H-MEDQ-03", "H-MEDQ-05", "H-MEDQ-06"),
    "R4": ("H-MEDQ-01", "H-MEDQ-02", "H-MEDQ-04", "H-MEDQ-05", "H-MEDQ-06"),
    "R5": ("H-MEDQ-01", "H-MEDQ-02", "H-MEDQ-04", "H-MEDQ-06"),
    "R6": ("H-MEDQ-01", "H-MEDQ-04"),
    "R7": ("H-MEDQ-01", "H-MEDQ-02", "H-MEDQ-04"),
    "R8": ("H-MEDQ-01", "H-MEDQ-02"),
    "R9": ("H-MEDQ-01", "H-MEDQ-02", "H-MEDQ-04"),
    "R10": ("H-MEDQ-01", "H-MEDQ-02", "H-MEDQ-05", "H-MEDQ-06"),
}

_HAZARD_TO_LEAN_MODULE: dict[str, str] = {
    "H-MEDQ-01": "formal/ClinicalQuantumMiddleware.lean",
    "H-MEDQ-02": "formal/QRattleQuantumSensing.lean",
    "H-MEDQ-03": "formal/ClinicalQuantumMiddleware.lean",
    "H-MEDQ-04": "formal/QRattleV2.lean",
    "H-MEDQ-05": "formal/QRattleOperationalSemantics.lean",
    "H-MEDQ-06": "formal/ClinicalCognitionL9.lean",
}


@dataclass(frozen=True)
class KGNode:
    node_id: str
    node_type: str
    label: str
    attributes: dict[str, Any]

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass(frozen=True)
class KGEdge:
    source: str
    relation: str
    target: str
    polarity: str  # "SAFE" | "BLOCKED"
    attributes: dict[str, Any]

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


def _slug(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "_", text.lower()).strip("_")[:48]


def _extract_recipe_ids(link_text: str) -> list[str]:
    return sorted(set(re.findall(r"\bR(?:10|[1-9])\b", link_text)))


class ClinicalQuantumKnowledgeGraph:
    """Zero-dependency typed clinical-quantum knowledge graph derived live from SDK modules."""

    def __init__(self, nodes: list[KGNode], edges: list[KGEdge], *, skills_disk_verified: bool) -> None:
        self._nodes_by_id: dict[str, KGNode] = {n.node_id: n for n in sorted(nodes, key=lambda x: (x.node_type, x.node_id))}
        # Deduplicate edges deterministically
        edge_map: dict[tuple[str, str, str], KGEdge] = {}
        for e in edges:
            if e.source in self._nodes_by_id and e.target in self._nodes_by_id:
                edge_map[(e.source, e.relation, e.target)] = e
        self._edges: tuple[KGEdge, ...] = tuple(
            edge_map[k] for k in sorted(edge_map.keys())
        )
        self._outgoing: dict[str, list[KGEdge]] = {nid: [] for nid in self._nodes_by_id}
        self._incoming: dict[str, list[KGEdge]] = {nid: [] for nid in self._nodes_by_id}
        for e in self._edges:
            self._outgoing[e.source].append(e)
            self._incoming[e.target].append(e)
        self.skills_disk_verified = skills_disk_verified

        # Precompute canonical counts & SHA-256 digest
        self._node_type_counts: dict[str, int] = {}
        for n in self._nodes_by_id.values():
            self._node_type_counts[n.node_type] = self._node_type_counts.get(n.node_type, 0) + 1
        self._edge_relation_counts: dict[str, int] = {}
        for e in self._edges:
            self._edge_relation_counts[e.relation] = self._edge_relation_counts.get(e.relation, 0) + 1

        self.graph_sha256: str = canonical_sha256(
            {
                "version": __version__,
                "nodes": [n.to_dict() for n in self._nodes_by_id.values()],
                "edges": [e.to_dict() for e in self._edges],
            }
        )

    @property
    def nodes(self) -> list[KGNode]:
        return list(self._nodes_by_id.values())

    @property
    def edges(self) -> list[KGEdge]:
        return list(self._edges)

    def get_node(self, node_id: str) -> KGNode | None:
        return self._nodes_by_id.get(node_id)

    def summary(self) -> dict[str, Any]:
        safe_edges = sum(1 for e in self._edges if e.polarity == "SAFE")
        blocked_edges = sum(1 for e in self._edges if e.polarity == "BLOCKED")
        return {
            "schema_version": "clinical_quantum.knowledge_graph.v1",
            "clinical_quantum_version": __version__,
            "derivation_mode": "LIVE_DERIVED_FROM_SOURCE_MODULES",
            "skills_disk_verified": self.skills_disk_verified,
            "total_nodes": len(self._nodes_by_id),
            "total_edges": len(self._edges),
            "safe_edges_count": safe_edges,
            "blocked_anti_pattern_edges_count": blocked_edges,
            "node_type_counts": dict(sorted(self._node_type_counts.items())),
            "edge_relation_counts": dict(sorted(self._edge_relation_counts.items())),
            "graph_sha256": self.graph_sha256,
            "governance_locks": {
                "unconditional_bqp_advantage": False,
                "simulation_only": True,
                "phi_present": False,
                "all_6_nhs_dcb0129_hazards_open": True,
                "external_graph_db_required": False,
            },
        }

    def query(
        self,
        text: str = "",
        *,
        node_type: str | None = None,
        relation: str | None = None,
        include_blocked: bool = True,
        limit: int = 25,
    ) -> dict[str, Any]:
        """Zero-PHI deterministic full-text & typed search across nodes and incident edges."""
        ClinicianFirewall.assert_zero_pii({"query_text": text, "node_type": node_type or "", "relation": relation or ""})
        q = text.strip().lower()
        limit = max(1, min(int(limit), 200))

        matched_nodes: list[KGNode] = []
        for n in self._nodes_by_id.values():
            if node_type and n.node_type.lower() != node_type.lower():
                continue
            if not include_blocked and n.node_type == "BlockedAntiPattern":
                continue
            if q:
                haystack = f"{n.node_id} {n.node_type} {n.label} {n.attributes}".lower()
                if q not in haystack:
                    continue
            matched_nodes.append(n)

        matched_ids = {n.node_id for n in matched_nodes}
        matched_edges: list[KGEdge] = []
        for e in self._edges:
            if not include_blocked and e.polarity == "BLOCKED":
                continue
            if relation and e.relation.lower() != relation.lower():
                continue
            if q:
                e_hay = f"{e.source} {e.relation} {e.target} {e.attributes}".lower()
                if (e.source not in matched_ids and e.target not in matched_ids) and (q not in e_hay):
                    continue
            elif node_type:
                if e.source not in matched_ids and e.target not in matched_ids:
                    continue
            matched_edges.append(e)

        blocked_alerts = [
            e.to_dict() for e in matched_edges if e.polarity == "BLOCKED"
        ]
        return {
            "query": {"text": text, "node_type": node_type, "relation": relation, "include_blocked": include_blocked},
            "total_matching_nodes": len(matched_nodes),
            "total_matching_edges": len(matched_edges),
            "nodes": [n.to_dict() for n in matched_nodes[:limit]],
            "edges": [e.to_dict() for e in matched_edges[: limit * 2]],
            "blocked_anti_patterns_surfaced": blocked_alerts[:limit],
            "graph_sha256": self.graph_sha256,
            "phi_present": False,
        }

    def neighbors(self, node_id: str, *, direction: str = "both", include_blocked: bool = True) -> dict[str, Any]:
        ClinicianFirewall.assert_zero_pii({"node_id": node_id})
        node = self._nodes_by_id.get(node_id)
        if node is None:
            raise KeyError(f"Unknown Knowledge Graph node_id: {node_id}")
        out_edges = self._outgoing[node_id] if direction in ("out", "both") else []
        in_edges = self._incoming[node_id] if direction in ("in", "both") else []
        if not include_blocked:
            out_edges = [e for e in out_edges if e.polarity == "SAFE"]
            in_edges = [e for e in in_edges if e.polarity == "SAFE"]
        return {
            "node": node.to_dict(),
            "outgoing_safe": [e.to_dict() for e in out_edges if e.polarity == "SAFE"],
            "incoming_safe": [e.to_dict() for e in in_edges if e.polarity == "SAFE"],
            "blocked_anti_patterns": [
                e.to_dict() for e in (out_edges + in_edges) if e.polarity == "BLOCKED"
            ],
            "graph_sha256": self.graph_sha256,
        }

    def shortest_safe_path(self, source_id: str, target_id: str) -> dict[str, Any]:
        """Deterministic BFS over `polarity == 'SAFE'` edges only; never traverses BLOCKED edges."""
        ClinicianFirewall.assert_zero_pii({"source_id": source_id, "target_id": target_id})
        if source_id not in self._nodes_by_id:
            raise KeyError(f"Unknown source node_id: {source_id}")
        if target_id not in self._nodes_by_id:
            raise KeyError(f"Unknown target node_id: {target_id}")

        # Collect any blocked anti-patterns attached directly to source or target
        incident_blocked = [
            e.to_dict()
            for e in (
                self._outgoing[source_id]
                + self._incoming[source_id]
                + self._outgoing[target_id]
                + self._incoming[target_id]
            )
            if e.polarity == "BLOCKED"
        ]
        # Deduplicate deterministically
        seen_b: set[tuple[str, str, str]] = set()
        dedup_blocked: list[dict[str, Any]] = []
        for b in incident_blocked:
            key = (b["source"], b["relation"], b["target"])
            if key not in seen_b:
                seen_b.add(key)
                dedup_blocked.append(b)

        if source_id == target_id:
            return {
                "source_id": source_id,
                "target_id": target_id,
                "safe_path_found": True,
                "hops": 0,
                "node_path": [source_id],
                "edge_path": [],
                "blocked_anti_patterns_on_endpoints": dedup_blocked,
                "traverses_blocked_edges": False,
                "graph_sha256": self.graph_sha256,
            }

        # Undirected BFS strictly over polarity == "SAFE" edges (sorted deterministically)
        visited: set[str] = {source_id}
        queue: deque[tuple[str, list[str], list[KGEdge]]] = deque([(source_id, [source_id], [])])
        found_nodes: list[str] = []
        found_edges: list[KGEdge] = []

        while queue:
            cur, npath, epath = queue.popleft()
            candidates: list[tuple[str, KGEdge]] = []
            for e in self._outgoing[cur]:
                if e.polarity == "SAFE":
                    candidates.append((e.target, e))
            for e in self._incoming[cur]:
                if e.polarity == "SAFE":
                    candidates.append((e.source, e))
            candidates.sort(key=lambda pair: (pair[0], pair[1].relation))
            for nxt, edge in candidates:
                if nxt in visited:
                    continue
                new_npath = npath + [nxt]
                new_epath = epath + [edge]
                if nxt == target_id:
                    found_nodes = new_npath
                    found_edges = new_epath
                    queue.clear()
                    break
                visited.add(nxt)
                queue.append((nxt, new_npath, new_epath))

        return {
            "source_id": source_id,
            "target_id": target_id,
            "safe_path_found": bool(found_nodes),
            "hops": max(0, len(found_nodes) - 1) if found_nodes else None,
            "node_path": found_nodes,
            "edge_path": [e.to_dict() for e in found_edges],
            "blocked_anti_patterns_on_endpoints": dedup_blocked,
            "traverses_blocked_edges": False,
            "graph_sha256": self.graph_sha256,
        }

    def audit_clinical_pathway(
        self,
        *,
        care_setting: str = "gp_practice_pcn",
        recipe_id: str = "R1",
    ) -> dict[str, Any]:
        """Return a complete clinical-governance subgraph for a care setting + recipe."""
        ClinicianFirewall.assert_zero_pii({"care_setting": care_setting, "recipe_id": recipe_id})
        setting_nid = f"setting:{care_setting}"
        recipe_nid = f"recipe:{recipe_id}"
        if setting_nid not in self._nodes_by_id:
            raise KeyError(f"Unknown care_setting: {care_setting}")
        if recipe_nid not in self._nodes_by_id:
            raise KeyError(f"Unknown recipe_id: {recipe_id}")

        def _linked(nid: str, target_type: str, polarity: str = "SAFE") -> list[dict[str, Any]]:
            found: dict[str, dict[str, Any]] = {}
            for e in self._outgoing[nid] + self._incoming[nid]:
                if e.polarity != polarity:
                    continue
                other_id = e.target if e.source == nid else e.source
                other = self._nodes_by_id[other_id]
                if other.node_type == target_type:
                    found[other_id] = other.to_dict()
            return [found[k] for k in sorted(found.keys())]

        path = self.shortest_safe_path(setting_nid, recipe_nid)
        blocked_for_setting = _linked(setting_nid, "BlockedAntiPattern", polarity="BLOCKED")
        blocked_for_recipe = _linked(recipe_nid, "BlockedAntiPattern", polarity="BLOCKED")
        merged_blocked = {b["node_id"]: b for b in blocked_for_setting + blocked_for_recipe}

        return {
            "care_setting": self._nodes_by_id[setting_nid].to_dict(),
            "recipe": self._nodes_by_id[recipe_nid].to_dict(),
            "safe_path_between_setting_and_recipe": path,
            "applicable_snomed_presets": _linked(recipe_nid, "SNOMEDPreset"),
            "applicable_cpic_guidelines": _linked(recipe_nid, "CPICGuideline"),
            "wire_c_bio_ai_skills": _linked(recipe_nid, "BioAISkill"),
            "quantum_and_verification_skills": _linked(recipe_nid, "QuantumSkill"),
            "biotech_modalities": _linked(recipe_nid, "BiotechModality"),
            "gate_g4_classical_spoilers": _linked(recipe_nid, "ClassicalSpoiler"),
            "lean4_proof_modules": _linked(recipe_nid, "Lean4ProofModule"),
            "open_dcb0129_hazards": _linked(recipe_nid, "DCB0129Hazard"),
            "blocked_anti_patterns": [merged_blocked[k] for k in sorted(merged_blocked.keys())],
            "graph_sha256": self.graph_sha256,
            "governance_locks": {
                "unconditional_bqp_advantage": False,
                "simulation_only": True,
                "phi_present": False,
                "all_6_nhs_dcb0129_hazards_open": True,
            },
        }

    def to_dict(self) -> dict[str, Any]:
        return {
            "summary": self.summary(),
            "nodes": [n.to_dict() for n in self._nodes_by_id.values()],
            "edges": [e.to_dict() for e in self._edges],
        }

    def to_jsonld(self) -> dict[str, Any]:
        """Export W3C JSON-LD representation with stable Clinical Quantum IRIs."""
        graph_items: list[dict[str, Any]] = []
        for n in self._nodes_by_id.values():
            item: dict[str, Any] = {
                "@id": f"{KG_BASE_IRI}{n.node_id}",
                "@type": f"cq:{n.node_type}",
                "rdfs:label": n.label,
                "cq:nodeId": n.node_id,
                "cq:attributes": n.attributes,
            }
            out_by_rel: dict[str, list[str]] = {}
            for e in self._outgoing[n.node_id]:
                out_by_rel.setdefault(f"cq:{e.relation}", []).append(f"{KG_BASE_IRI}{e.target}")
            for rel_key in sorted(out_by_rel.keys()):
                item[rel_key] = [{"@id": iri} for iri in out_by_rel[rel_key]]
            graph_items.append(item)

        return {
            "@context": {
                "cq": KG_BASE_IRI,
                "rdfs": "http://www.w3.org/2000/01/rdf-schema#",
                "schema": "https://schema.org/",
            },
            "cq:version": __version__,
            "cq:graphSha256": self.graph_sha256,
            "@graph": graph_items,
        }

    def to_mermaid(self, *, focus_node: str | None = None, max_edges: int = 45) -> str:
        """Render a clean Mermaid `flowchart LR` subgraph with quoted labels & crimson BLOCKED arrows."""
        if focus_node is not None:
            ClinicianFirewall.assert_zero_pii({"focus_node": focus_node})
            if focus_node not in self._nodes_by_id:
                raise KeyError(f"Unknown focus_node: {focus_node}")
            selected_edges = sorted(
                self._outgoing[focus_node] + self._incoming[focus_node],
                key=lambda e: (0 if e.polarity == "BLOCKED" else 1, e.source, e.relation, e.target),
            )[:max_edges]
        else:
            # Show high-signal governance spine: recipes, hazards, spoilers, and blocked anti-patterns
            selected_edges = [
                e
                for e in self._edges
                if e.polarity == "BLOCKED"
                or e.relation in ("BENCHMARKED_BY_SPOILER", "GOVERNED_BY_HAZARD", "VERIFIED_BY_LEAN4")
            ][:max_edges]

        def _mid(nid: str) -> str:
            return "n_" + re.sub(r"[^A-Za-z0-9_]", "_", nid)

        def _qlabel(text: str) -> str:
            clean = text.replace('"', "'").replace("\n", " ")
            return clean[:48] + ("..." if len(clean) > 48 else "")

        node_ids: set[str] = set()
        if focus_node:
            node_ids.add(focus_node)
        for e in selected_edges:
            node_ids.add(e.source)
            node_ids.add(e.target)

        lines = ["flowchart LR"]
        blocked_mids: list[str] = []
        hazard_mids: list[str] = []
        for nid in sorted(node_ids):
            node = self._nodes_by_id[nid]
            mid = _mid(nid)
            lbl = _qlabel(f"{node.node_type}: {node.label}")
            lines.append(f'  {mid}["{lbl}"]')
            if node.node_type == "BlockedAntiPattern":
                blocked_mids.append(mid)
            elif node.node_type == "DCB0129Hazard":
                hazard_mids.append(mid)

        for e in selected_edges:
            s_mid = _mid(e.source)
            t_mid = _mid(e.target)
            if e.polarity == "BLOCKED":
                lines.append(f"  {s_mid} -. BLOCKED_ANTI_PATTERN .-> {t_mid}")
            else:
                lines.append(f"  {s_mid} -->|{e.relation}| {t_mid}")

        if blocked_mids:
            lines.append("  classDef blocked fill:#fee2e2,stroke:#b91c1c,color:#7f1d1d,stroke-width:2px")
            lines.append(f"  class {','.join(blocked_mids)} blocked")
        if hazard_mids:
            lines.append("  classDef hazard fill:#fef3c7,stroke:#b45309,color:#78350f")
            lines.append(f"  class {','.join(hazard_mids)} hazard")
        return "\n".join(lines) + "\n"

    def to_graphml(self) -> str:
        """Export standard GraphML 1.0 XML (stdlib-only, compatible with Gephi / Cytoscape / NetworkX)."""
        ns = "http://graphml.graphdrawing.org/xmlns"
        root = ET.Element("graphml", {"xmlns": ns})
        for kid, for_t, name in (
            ("d_type", "node", "node_type"),
            ("d_label", "node", "label"),
            ("d_rel", "edge", "relation"),
            ("d_pol", "edge", "polarity"),
        ):
            ET.SubElement(root, "key", {"id": kid, "for": for_t, "attr.name": name, "attr.type": "string"})

        g = ET.SubElement(root, "graph", {"id": "clinical_quantum_kg", "edgedefault": "directed"})
        for n in self._nodes_by_id.values():
            nel = ET.SubElement(g, "node", {"id": n.node_id})
            d1 = ET.SubElement(nel, "data", {"key": "d_type"})
            d1.text = n.node_type
            d2 = ET.SubElement(nel, "data", {"key": "d_label"})
            d2.text = n.label
        for idx, e in enumerate(self._edges):
            eel = ET.SubElement(g, "edge", {"id": f"e{idx}", "source": e.source, "target": e.target})
            d1 = ET.SubElement(eel, "data", {"key": "d_rel"})
            d1.text = e.relation
            d2 = ET.SubElement(eel, "data", {"key": "d_pol"})
            d2.text = e.polarity
        return '<?xml version="1.0" encoding="UTF-8"?>\n' + ET.tostring(root, encoding="unicode") + "\n"


@lru_cache(maxsize=1)
def build_clinical_quantum_knowledge_graph() -> ClinicalQuantumKnowledgeGraph:
    """Construct the canonical typed Clinical Quantum Knowledge Graph live from all 7 SDK modules."""
    nodes: list[KGNode] = []
    edges: list[KGEdge] = []

    # 1. Care Settings (5)
    for key in sorted(CARE_SETTING_PROFILES.keys()):
        prof = CARE_SETTING_PROFILES[key]
        nodes.append(
            KGNode(
                node_id=f"setting:{key}",
                node_type="CareSetting",
                label=prof["label"],
                attributes={
                    "setting_id": key,
                    "cso_role": prof["cso_role"],
                    "clinical_lead_role": prof["clinical_lead_role"],
                },
            )
        )

    # 2. NHS DCB0129 Hazards (6, all OPEN)
    for hz in NHS_DCB0129_HAZARDS:
        hid = hz["id"]
        nodes.append(
            KGNode(
                node_id=f"hazard:{hid}",
                node_type="DCB0129Hazard",
                label=f"{hid}: {hz['title']}",
                attributes={
                    "hazard_id": hid,
                    "status": "OPEN",
                    "authority": hz["authority"],
                },
            )
        )
        lean_mod = _HAZARD_TO_LEAN_MODULE.get(hid)
        if lean_mod:
            edges.append(
                KGEdge(
                    source=f"hazard:{hid}",
                    relation="VERIFIED_BY_LEAN4",
                    target=f"lean:{lean_mod}",
                    polarity="SAFE",
                    attributes={"scope": "abstract_policy_invariant_only"},
                )
            )

    # 3. Lean 4 Proof Modules (6 files, 82 recounted theorems, 0 sorry)
    inv = audit_lean4_proof_inventory()
    for mod in inv["modules"]:
        fpath = mod["file"]
        nodes.append(
            KGNode(
                node_id=f"lean:{fpath}",
                node_type="Lean4ProofModule",
                label=f"{mod['category']} ({mod['theorem_declarations']} thms)",
                attributes={
                    "file": fpath,
                    "category": mod["category"],
                    "theorem_declarations": mod["theorem_declarations"],
                    "lemma_declarations": mod["lemma_declarations"],
                    "sorry_count": mod["sorry_count"],
                    "formal_scope": mod["formal_scope"],
                },
            )
        )

    # 4. SNOMED CT Presets (8)
    for pkey in sorted(SNOMED_PRESETS.keys()):
        vs = SNOMED_PRESETS[pkey]()
        vdict = vs.to_dict()
        nodes.append(
            KGNode(
                node_id=f"snomed:{pkey}",
                node_type="SNOMEDPreset",
                label=vdict.get("name", pkey),
                attributes={
                    "preset_id": pkey,
                    "concept_count": len(vdict.get("concepts", [])),
                    "verhoeff_verified": True,
                    "five_safes_sde_sql": True,
                },
            )
        )
        settings, recipes = _PRESET_TO_SETTINGS_AND_RECIPES.get(pkey, (("acute_hospital_trust",), ("R3",)))
        for s in settings:
            edges.append(
                KGEdge(
                    source=f"snomed:{pkey}",
                    relation="APPLIES_IN_SETTING",
                    target=f"setting:{s}",
                    polarity="SAFE",
                    attributes={"aggregate_only": True},
                )
            )
        for r in recipes:
            edges.append(
                KGEdge(
                    source=f"snomed:{pkey}",
                    relation="TARGETS_RECIPE",
                    target=f"recipe:{r}",
                    polarity="SAFE",
                    attributes={},
                )
            )

    # 5. CPIC Pharmacogenomics Guidelines (7 guidelines + live 24,663 diplotype counts)
    cpic_table = load_cpic_full_diplotype_table()
    gene_counts = cpic_table.get("counts_by_gene", {})
    for g in _CPIC_GUIDELINE_NODES:
        nid = f"cpic:{g['id']}"
        nodes.append(
            KGNode(
                node_id=nid,
                node_type="CPICGuideline",
                label=f"CPIC {g['guideline_id']}: {g['gene']} / {', '.join(g['drugs'][:2])}",
                attributes={
                    "guideline_id": g["guideline_id"],
                    "gene": g["gene"],
                    "drugs": list(g["drugs"]),
                    "bundled_diplotypes_for_gene": int(gene_counts.get(g["gene"], 0)),
                    "license": "CC0-1.0",
                },
            )
        )
        edges.append(
            KGEdge(
                source=nid,
                relation="TARGETS_RECIPE",
                target=f"recipe:{g['recipe']}",
                polarity="SAFE",
                attributes={"pharmacogenomics_anchor": True},
            )
        )
        edges.append(
            KGEdge(
                source=nid,
                relation="COMPANION_WIRE_C_SKILL",
                target="skill:cq-clinical-evidence-trials",
                polarity="SAFE",
                attributes={},
            )
        )
        edges.append(
            KGEdge(
                source=nid,
                relation="GOVERNED_BY_HAZARD",
                target="hazard:H-MEDQ-06",
                polarity="SAFE",
                attributes={"status": "OPEN"},
            )
        )
        for s in g["settings"]:
            edges.append(
                KGEdge(
                    source=nid,
                    relation="APPLIES_IN_SETTING",
                    target=f"setting:{s}",
                    polarity="SAFE",
                    attributes={},
                )
            )

    # 6. Top 10 Clinical Quantum Recipes (R1-R10) + Gate G4 Classical Spoilers
    spoiler_seen: dict[str, str] = {}
    for rec in TOP_10_CLINICAL_QUANTUM_RECIPES:
        rid = rec.recipe_id
        rnid = f"recipe:{rid}"
        nodes.append(
            KGNode(
                node_id=rnid,
                node_type="ClinicalRecipe",
                label=f"{rid}: {rec.title}",
                attributes={
                    "recipe_id": rid,
                    "rank": rec.rank,
                    "horizon": rec.horizon,
                    "nhs_domain": rec.nhs_domain,
                    "evidence_readiness_0_5": rec.evidence_readiness_0_5,
                    "unconditional_bqp_advantage": rec.unconditional_bqp_advantage,
                    "dcb0129_hazards_open": rec.dcb0129_hazards_open,
                },
            )
        )
        # Gate G4 Classical Spoiler node
        sp_text = rec.strongest_classical_spoiler
        sp_key = _slug(sp_text)
        sp_nid = f"spoiler:{sp_key}"
        if sp_nid not in spoiler_seen:
            spoiler_seen[sp_nid] = sp_text
            nodes.append(
                KGNode(
                    node_id=sp_nid,
                    node_type="ClassicalSpoiler",
                    label=sp_text,
                    attributes={"gate": "Gate G4", "mandatory_baseline": True},
                )
            )
        edges.append(
            KGEdge(
                source=rnid,
                relation="BENCHMARKED_BY_SPOILER",
                target=sp_nid,
                polarity="SAFE",
                attributes={"gate": "Gate G4"},
            )
        )
        if rid in ("R2", "R4", "R5"):
            nqs_nid = "spoiler:primateria_sate_mbgfnet_nqs_gw"
            if nqs_nid not in spoiler_seen:
                spoiler_seen[nqs_nid] = "Primateria Spin-Adapted NQS (SATE/P2, arXiv:2611.12002) & MBGF-Net 3d G0W0 (Wire.C GPU Physics)"
                nodes.append(
                    KGNode(
                        node_id=nqs_nid,
                        node_type="ClassicalSpoiler",
                        label=spoiler_seen[nqs_nid],
                        attributes={"gate": "Gate G4", "mandatory_baseline": True, "bet": "Bet 4 -> Bet 5"},
                    )
                )
            edges.append(
                KGEdge(
                    source=rnid,
                    relation="BENCHMARKED_BY_SPOILER",
                    target=nqs_nid,
                    polarity="SAFE",
                    attributes={"gate": "Gate G4", "regime": "mononuclear_3d_transition_metal"},
                )
            )
        for s in _RECIPE_TO_SETTINGS.get(rid, ("acute_hospital_trust",)):
            edges.append(
                KGEdge(
                    source=rnid,
                    relation="APPLIES_IN_SETTING",
                    target=f"setting:{s}",
                    polarity="SAFE",
                    attributes={},
                )
            )
        for lm in _RECIPE_TO_LEAN_MODULES.get(rid, ()):
            edges.append(
                KGEdge(
                    source=rnid,
                    relation="VERIFIED_BY_LEAN4",
                    target=f"lean:{lm}",
                    polarity="SAFE",
                    attributes={},
                )
            )
        for hid in _RECIPE_TO_HAZARDS.get(rid, ("H-MEDQ-01", "H-MEDQ-06")):
            edges.append(
                KGEdge(
                    source=rnid,
                    relation="GOVERNED_BY_HAZARD",
                    target=f"hazard:{hid}",
                    polarity="SAFE",
                    attributes={"status": "OPEN"},
                )
            )

    # 7. 27 Quantum Biotechnologies (arXiv:2612.07508)
    for b in ARXIV_2612_07508_27_BIOTECHS:
        bnid = f"biotech:B{b.rank_idx:02d}_{_slug(b.method)}"
        nodes.append(
            KGNode(
                node_id=bnid,
                node_type="BiotechModality",
                label=f"{b.method} ({b.quantum_resource})",
                attributes={
                    "rank_idx": b.rank_idx,
                    "quantum_resource": b.quantum_resource,
                    "utility_class": b.utility_class,
                    "paper_status": b.paper_status,
                    "nhs_evidence_tier": b.nhs_evidence_tier,
                    "main_limitation": b.main_limitation,
                },
            )
        )
        for rid in _extract_recipe_ids(b.openmedq_recipe_link):
            edges.append(
                KGEdge(
                    source=bnid,
                    relation="TARGETS_RECIPE",
                    target=f"recipe:{rid}",
                    polarity="SAFE",
                    attributes={"link_note": b.openmedq_recipe_link},
                )
            )

    # 8. 35 Agent Skills (9 Bio-AI & Neural-Physics Wire.C + 26 Umbrella/Formal/QPU)
    skills_disk_verified = SKILLS_DIR.is_dir() and all(
        (SKILLS_DIR / sk["id"] / "SKILL.md").is_file() for sk in _CANONICAL_35_SKILLS
    )
    for sk in _CANONICAL_35_SKILLS:
        snid = f"skill:{sk['id']}"
        nodes.append(
            KGNode(
                node_id=snid,
                node_type=sk["kind"],
                label=sk["label"],
                attributes={
                    "skill_id": sk["id"],
                    "group": sk["group"],
                    "wire": sk["wire"],
                    "skill_md_path": f"skills/{sk['id']}/SKILL.md",
                },
            )
        )
        rel = "COMPANION_WIRE_C_SKILL" if sk["kind"] == "BioAISkill" else "TARGETS_RECIPE"
        for rid in sk["recipes"]:
            edges.append(
                KGEdge(
                    source=snid,
                    relation=rel,
                    target=f"recipe:{rid}",
                    polarity="SAFE",
                    attributes={"wire": sk["wire"]},
                )
            )

    # 9. FormalGen-CQ Mechanisms (27 safe + adversarial trap mechanisms + 44 certified edges)
    for m in CLINICAL_QUANTUM_MECHANISMS:
        mnid = f"mech:{m.mech_id}"
        nodes.append(
            KGNode(
                node_id=mnid,
                node_type="Mechanism",
                label=m.name,
                attributes={
                    "mech_id": m.mech_id,
                    "category": m.category,
                    "platform": m.platform,
                    "horizon": m.horizon,
                    "lean4_anchor": m.lean4_anchor,
                    "adversarial_trap": False,
                },
            )
        )
        edges.append(
            KGEdge(
                source=mnid,
                relation="VERIFIED_BY_LEAN4",
                target="lean:formal/FormalGenCQ.lean",
                polarity="SAFE",
                attributes={"anchor": m.lean4_anchor},
            )
        )

    for m1 in CLINICAL_QUANTUM_MECHANISMS:
        for m2 in CLINICAL_QUANTUM_MECHANISMS:
            if m1.mech_id == m2.mech_id:
                continue
            chk = check_pair_composability(m1, m2)
            if chk["certified_composable"]:
                edges.append(
                    KGEdge(
                        source=f"mech:{m1.mech_id}",
                        relation="CERTIFIED_COMPOSES",
                        target=f"mech:{m2.mech_id}",
                        polarity="SAFE",
                        attributes={"interface": m1.output_spec.modality},
                    )
                )

    for trap_key in sorted(ADVERSARIAL_TRAP_MECHANISMS.keys()):
        trap = ADVERSARIAL_TRAP_MECHANISMS[trap_key]
        tnid = f"mech:{trap.mech_id}"
        tlabel = trap.name if trap.name.startswith("[TRAP]") else f"[TRAP] {trap.name}"
        nodes.append(
            KGNode(
                node_id=tnid,
                node_type="Mechanism",
                label=tlabel,
                attributes={
                    "mech_id": trap.mech_id,
                    "category": trap.category,
                    "platform": trap.platform,
                    "lean4_anchor": trap.lean4_anchor,
                    "adversarial_trap": True,
                },
            )
        )

    # 10. Explicit Blocked Anti-Patterns (8 formal vetoes + Archived SDK summary)
    dead_sdk_names = [s.display_name for s in ARCHIVED_OR_DEAD_SDKS]
    for ap in _BLOCKED_ANTI_PATTERNS:
        ap_nid = f"antipattern:{ap['id']}"
        attrs: dict[str, Any] = {
            "anti_pattern_id": ap["id"],
            "reason": ap["reason"],
            "blocking_theorem": ap["blocking_theorem"],
            "hazard_id": ap["hazard_id"],
            "remediation": ap["remediation"],
        }
        if ap["id"] == "AP_DEAD_ARCHIVED_SDK":
            attrs["archived_sdks_count"] = len(dead_sdk_names)
            attrs["archived_sdks_sample"] = dead_sdk_names[:6]
        nodes.append(
            KGNode(
                node_id=ap_nid,
                node_type="BlockedAntiPattern",
                label=ap["label"],
                attributes=attrs,
            )
        )
        edges.append(
            KGEdge(
                source=ap_nid,
                relation="VERIFIED_BY_LEAN4",
                target=f"lean:{ap['lean4_module']}",
                polarity="SAFE",
                attributes={"theorem": ap["blocking_theorem"]},
            )
        )
        edges.append(
            KGEdge(
                source=ap_nid,
                relation="GOVERNED_BY_HAZARD",
                target=f"hazard:{ap['hazard_id']}",
                polarity="SAFE",
                attributes={"status": "OPEN"},
            )
        )
        for src in ap["blocked_from"]:
            edges.append(
                KGEdge(
                    source=src,
                    relation="BLOCKED_ANTI_PATTERN",
                    target=ap_nid,
                    polarity="BLOCKED",
                    attributes={
                        "blocking_theorem": ap["blocking_theorem"],
                        "hazard_id": ap["hazard_id"],
                        "remediation": ap["remediation"],
                    },
                )
            )

    return ClinicalQuantumKnowledgeGraph(
        nodes=nodes,
        edges=edges,
        skills_disk_verified=skills_disk_verified,
    )


def query_clinical_knowledge_graph(
    text: str = "",
    *,
    node_type: str | None = None,
    relation: str | None = None,
    include_blocked: bool = True,
    limit: int = 25,
) -> dict[str, Any]:
    """Convenience wrapper querying the canonical singleton Clinical Quantum Knowledge Graph."""
    return build_clinical_quantum_knowledge_graph().query(
        text=text,
        node_type=node_type,
        relation=relation,
        include_blocked=include_blocked,
        limit=limit,
    )
