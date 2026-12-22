/* Auto-generated deterministically from clinical_quantum SDK ($0.00, zero PHI) */
window.CQ_DATA = {
  "version": "0.3.0",
  "brand": "Clinical Quantum\u00ae",
  "trademark": "UK IPO UK00004139363 (Class 41 \u2014 Education & Academy)",
  "author": "Arun Nadarasa \u2014 Innovation Fellow (Cohort 5), Mid and South Essex NHS Foundation Trust \u00b7 NHS Clinical Entrepreneur (Cohort 8) \u00b7 QuESP (Quantum Entrepreneurial Skills Programme) Cohort 1 \u00b7 International Social Prescribing Pharmacy Association (ISPPA), London, UK",
  "epistemic_locks": {
    "unconditional_bqp_advantage": false,
    "simulation_only": true,
    "phi_present": false,
    "all_6_nhs_dcb0129_hazards_open": true,
    "default_cost_usd": 0.0
  },
  "middleware_self_test": {
    "middleware": "OpenMedQ-MW",
    "package": "clinical-quantum",
    "version": "0.3.0",
    "all_8_adversarial_cases_passed": true,
    "rust_kernel_modes": [
      "rust_verified_parity"
    ],
    "lean4_theorem_count": 13,
    "lean4_proof_present": true,
    "cases": [
      {
        "case": "zero_phi_nhs_number_block",
        "expected_allowed": false,
        "actual_allowed": false,
        "passed": true,
        "rust_parity": true,
        "blocking_reasons": [
          "H-MEDQ-05 ZERO-PHI BLOCK: NHS DCB0129 H-MEDQ-05 PHI firewall triggered: ['nhs_number_formatted']"
        ],
        "homogeneous_batch_count": 0
      },
      {
        "case": "sirius_mock_0p67_finops_block",
        "expected_allowed": false,
        "actual_allowed": false,
        "passed": true,
        "rust_parity": true,
        "blocking_reasons": [
          "FINOPS-BLOCK: Backend 'sirius:mock' (Superconducting-Star) bills 0.67/s while allow_paid_qpu=False.",
          "FINOPS-BLOCK: 'sirius:mock' incurs non-zero cloud simulator billing (0.67 cr/s); blocked under $0.00 default lock."
        ],
        "homogeneous_batch_count": 0
      },
      {
        "case": "dfs3_planar_square_grid_block",
        "expected_allowed": false,
        "actual_allowed": false,
        "passed": true,
        "rust_parity": true,
        "blocking_reasons": [
          "TOPOLOGY-BLOCK: DFS-3 blocked on planar 'square_grid' (6.3x-8.8x SWAP TVD cliff); route to all_to_all ion or downgrade to 0-SWAP DFS-2 on 2x3 square_grid."
        ],
        "homogeneous_batch_count": 0
      },
      {
        "case": "live_mutating_qec_freeze_block",
        "expected_allowed": false,
        "actual_allowed": false,
        "passed": true,
        "rust_parity": true,
        "blocking_reasons": [
          "AI4Q-DCB0129-BLOCK: Autonomous live QEC/decoder mutation is strictly prohibited in clinical pipelines."
        ],
        "homogeneous_batch_count": 0
      },
      {
        "case": "h_medq_04_below_25pct_retention_block",
        "expected_allowed": false,
        "actual_allowed": false,
        "passed": true,
        "rust_parity": true,
        "blocking_reasons": [
          "DCB0129-H-MEDQ-04: Clinical retention floor 10.0% < 25.0%.",
          "AI4Q-DCB0129-BLOCK: Clinical retention floor 10.0% < 25.0% (H-MEDQ-04)."
        ],
        "homogeneous_batch_count": 0
      },
      {
        "case": "archived_dead_sdk_strawberryfields_block",
        "expected_allowed": false,
        "actual_allowed": false,
        "passed": true,
        "rust_parity": true,
        "blocking_reasons": [
          "SDK-HYGIENE-BLOCK: Archived/broken SDK 'Xanadu Strawberry Fields' (0.23.0 (Jun 2022)) \u2014 Repository archived in January 2026. Use instead: Piquasso 8.1.0, Quandela Perceval 1.3.2, or PsiQuantum Construct (FBQC)."
        ],
        "homogeneous_batch_count": 0
      },
      {
        "case": "qcec_failed_equivalence_bug_block",
        "expected_allowed": false,
        "actual_allowed": false,
        "passed": true,
        "rust_parity": true,
        "blocking_reasons": [
          "QCEC-BLOCK: Compiled circuit failed formal unitary equivalence verification (U_comp != U_orig)."
        ],
        "homogeneous_batch_count": 0
      },
      {
        "case": "haz_iqm_batch_001_homogeneous_split_and_pass",
        "expected_allowed": true,
        "actual_allowed": true,
        "passed": true,
        "rust_parity": true,
        "blocking_reasons": [],
        "homogeneous_batch_count": 2
      }
    ],
    "self_test_sha256": "57f9b1c17cb970425989425c7f9a99d91392e8f89eed2172fab454a4f8bdd4ef"
  },
  "lean4_theorems": [
    "OpenMedQMW.zero_phi_blocks_dispatch",
    "OpenMedQMW.classical_table_qml_blocked",
    "OpenMedQMW.dcb0129_open_required_for_dispatch",
    "OpenMedQMW.autonomous_live_qec_mutation_blocked",
    "OpenMedQMW.sirius_mock_blocked_under_zero_cost_lock",
    "OpenMedQMW.retention_below_25pct_blocked",
    "OpenMedQMW.dfs3_blocked_on_square_grid",
    "OpenMedQMW.dfs3_blocked_on_heavy_hex",
    "OpenMedQMW.batch_split_preserves_count",
    "OpenMedQMW.unconditional_bqp_advantage_locked_false",
    "OpenMedQMW.dead_sdk_blocks_dispatch",
    "OpenMedQMW.non_equivalent_circuit_blocks_dispatch",
    "OpenMedQMW.jev_cannot_relax_deterministic_block"
  ],
  "qcec_suite": {
    "schema_version": "clinical_quantum.qcec_and_sdk_hygiene.v1",
    "clinical_quantum_version": "0.3.0",
    "all_4_equivalence_checks_passed": true,
    "valid_optimizations_verified": 3,
    "adversarial_compiler_bug_caught": true,
    "t_count_cut_verified": "6 -> 2",
    "cases": [
      {
        "label": "R4_cyp450_erle_koczor_rotation_merge",
        "equivalent": true,
        "verifier_engine": "numpy_exact_unitary_fallback",
        "mqt_qcec_criterion": null,
        "n_qubits": 3,
        "process_fidelity": 1.0,
        "orig_counts": {
          "n_1q": 6,
          "n_2q": 0,
          "n_t": 0,
          "n_rz": 2
        },
        "compiled_counts": {
          "n_1q": 3,
          "n_2q": 0,
          "n_t": 0,
          "n_rz": 1
        },
        "gate_delta_1q": -3,
        "t_count_delta": 0
      },
      {
        "label": "R2_idh1_spin_echo_softrz_merge",
        "equivalent": true,
        "verifier_engine": "numpy_exact_unitary_fallback",
        "mqt_qcec_criterion": null,
        "n_qubits": 3,
        "process_fidelity": 1.0,
        "orig_counts": {
          "n_1q": 6,
          "n_2q": 2,
          "n_t": 0,
          "n_rz": 2
        },
        "compiled_counts": {
          "n_1q": 5,
          "n_2q": 2,
          "n_t": 0,
          "n_rz": 1
        },
        "gate_delta_1q": -1,
        "t_count_delta": 0
      },
      {
        "label": "R6_zx_t_cancellation_6_to_2",
        "equivalent": true,
        "verifier_engine": "numpy_exact_unitary_fallback",
        "mqt_qcec_criterion": null,
        "n_qubits": 3,
        "process_fidelity": 1.0,
        "orig_counts": {
          "n_1q": 8,
          "n_2q": 2,
          "n_t": 6,
          "n_rz": 0
        },
        "compiled_counts": {
          "n_1q": 4,
          "n_2q": 2,
          "n_t": 2,
          "n_rz": 0
        },
        "gate_delta_1q": -4,
        "t_count_delta": -4
      },
      {
        "label": "ADVERSARIAL_silent_phase_sign_flip_bug",
        "equivalent": false,
        "verifier_engine": "numpy_exact_unitary_fallback",
        "mqt_qcec_criterion": null,
        "n_qubits": 3,
        "process_fidelity": 0.975897449331,
        "orig_counts": {
          "n_1q": 6,
          "n_2q": 2,
          "n_t": 0,
          "n_rz": 2
        },
        "compiled_counts": {
          "n_1q": 5,
          "n_2q": 2,
          "n_t": 0,
          "n_rz": 1
        },
        "gate_delta_1q": -1,
        "t_count_delta": 0
      }
    ],
    "qcec_suite_sha256": "b1140aaa7e437dcd8bb90be16e1c2134f755146e1b9dd02c2de94275f77219da"
  },
  "sdk_catalog": {
    "schema_version": "clinical_quantum.sdk_hygiene_catalog.v1",
    "clinical_quantum_version": "0.3.0",
    "source_reference": "Damir Cavar / IU QAILab 59-Page Quantum SDKs Overview (Dec 22, 2026)",
    "archived_sdk_count": 10,
    "renamed_package_count": 4,
    "verified_companion_count": 7,
    "archived_sdks": [
      {
        "sdk_id": "strawberry_fields",
        "display_name": "Xanadu Strawberry Fields",
        "area": "Photonics",
        "last_release": "0.23.0 (Jun 2022)",
        "quarantine_reason": "Repository archived in January 2026.",
        "recommended_replacement": "Piquasso 8.1.0, Quandela Perceval 1.3.2, or PsiQuantum Construct (FBQC)",
        "match_tokens": [
          "strawberry fields",
          "strawberryfields"
        ]
      },
      {
        "sdk_id": "mr_mustard",
        "display_name": "Xanadu Mr Mustard",
        "area": "Photonics",
        "last_release": "0.7.3 (Mar 2024)",
        "quarantine_reason": "Repository archived; no longer maintained.",
        "recommended_replacement": "Piquasso 8.1.0 or Quandela Perceval 1.3.2",
        "match_tokens": [
          "mr mustard",
          "mrmustard",
          "mr_mustard"
        ]
      },
      {
        "sdk_id": "qadence",
        "display_name": "Pasqal Qadence",
        "area": "Neutral atoms",
        "last_release": "1.11.5 (Jun 2025)",
        "quarantine_reason": "Upstream README marks Qadence as not actively maintained.",
        "recommended_replacement": "Pasqal Pulser 1.10.3+ or QuEra Bloqade 0.39.0+",
        "match_tokens": [
          "qadence"
        ]
      },
      {
        "sdk_id": "paddle_quantum",
        "display_name": "Paddle Quantum",
        "area": "Quantum ML",
        "last_release": "2.4.0 (Apr 2023)",
        "quarantine_reason": "No commits since April 2023; also fails SafeCQ P09 tabular QML gate.",
        "recommended_replacement": "Classical Wire.C (PyTorch/JAX) or PennyLane 2.0 / TensorCircuit-NG 1.11",
        "match_tokens": [
          "paddle quantum",
          "paddle-quantum",
          "paddle_quantum"
        ]
      },
      {
        "sdk_id": "torchquantum",
        "display_name": "TorchQuantum",
        "area": "Quantum ML",
        "last_release": "0.1.8 on PyPI (Feb 2024)",
        "quarantine_reason": "PyPI wheel fails to import in Dec 2026 testing; broken supply-chain dependency.",
        "recommended_replacement": "Classical Wire.C (PyTorch) or PennyLane 2.0 / TensorCircuit-NG 1.11",
        "match_tokens": [
          "torchquantum",
          "torch-quantum"
        ]
      },
      {
        "sdk_id": "tensorcircuit_legacy",
        "display_name": "TensorCircuit (legacy v0)",
        "area": "Quantum ML / TN",
        "last_release": "0.12.0 (Mar 2024)",
        "quarantine_reason": "Superseded by TensorCircuit-NG (legacy package unmaintained).",
        "recommended_replacement": "TensorCircuit-NG 1.11.0+ or quimb / cotengra",
        "match_tokens": [
          "tensorcircuit==",
          "pip install tensorcircuit ",
          "legacy tensorcircuit"
        ]
      },
      {
        "sdk_id": "projectq",
        "display_name": "ProjectQ",
        "area": "General framework",
        "last_release": "0.8.0 (Oct 2022)",
        "quarantine_reason": "No release in >4 years; incompatible with modern NHS Python 3.11+ stacks.",
        "recommended_replacement": "Qiskit 2.x, Eclipse Qrisp, Cirq 1.8+, or Guppy 1.3+",
        "match_tokens": [
          "projectq"
        ]
      },
      {
        "sdk_id": "intel_quantum_sdk",
        "display_name": "Intel Quantum SDK",
        "area": "Hybrid C++",
        "last_release": "1.1.1 (Nov 2024 container)",
        "quarantine_reason": "Docker runtime unupdated since Nov 2024; stagnant vendor-locked container.",
        "recommended_replacement": "NVIDIA CUDA-Q, MQSS / QDMI, or OpenMedQ-MW Rust+Python",
        "match_tokens": [
          "intel quantum sdk",
          "intel-quantum-sdk"
        ]
      },
      {
        "sdk_id": "xacc",
        "display_name": "Eclipse XACC",
        "area": "Hybrid C++",
        "last_release": "Last commit Aug 2024",
        "quarantine_reason": "Dormant repository (>2 years stale).",
        "recommended_replacement": "NVIDIA CUDA-Q, MQSS / QDMI, or OpenMedQ-MW",
        "match_tokens": [
          "eclipse xacc",
          "xacc sdk",
          "xacc framework"
        ]
      },
      {
        "sdk_id": "qristal",
        "display_name": "Quantum Brilliance Qristal",
        "area": "Hybrid C++",
        "last_release": "1.8.1 (Oct 2025)",
        "quarantine_reason": "Dormant upstream commit cadence; unverified for NHS DCB0129 production.",
        "recommended_replacement": "NVIDIA CUDA-Q, Stim 1.16+, or OpenMedQ-MW",
        "match_tokens": [
          "qristal"
        ]
      }
    ],
    "renamed_packages": [
      {
        "old_name": "pyqpanda",
        "current_name": "pyqpanda3",
        "ecosystem": "Origin Quantum"
      },
      {
        "old_name": "qiskit-iqm",
        "current_name": "iqm-client[qiskit]",
        "ecosystem": "IQM Resonance"
      },
      {
        "old_name": "cirq-iqm",
        "current_name": "iqm-client[cirq]",
        "ecosystem": "IQM Resonance"
      },
      {
        "old_name": "qiskit-metal",
        "current_name": "quantum-metal",
        "ecosystem": "Superconducting EDA"
      }
    ],
    "verified_companions": [
      {
        "sdk_name": "MQT QCEC",
        "version_checked_dec2026": "3.12.0 (Nov 2026)",
        "category": "Formal Verification",
        "openmedq_mw_role": "Proves compiled/compressed clinical circuits equivalent (U_comp == U_orig) before QPU dispatch.",
        "license_hint": "MIT"
      },
      {
        "sdk_name": "PyZX",
        "version_checked_dec2026": "0.10.9 (Dec 2026)",
        "category": "ZX-Calculus Optimization",
        "openmedq_mw_role": "Audits & reduces FTQC T-count on chemistry/QPE kernels with built-in equality verification.",
        "license_hint": "Apache-2.0"
      },
      {
        "sdk_name": "QDMI (MQSS)",
        "version_checked_dec2026": "Active Dec 2026",
        "category": "Vendor-Neutral C ABI",
        "openmedq_mw_role": "C-level quantum device management interface mirrored by rust/clinical-quantum-core extern 'C' gate.",
        "license_hint": "MIT"
      },
      {
        "sdk_name": "openQSE",
        "version_checked_dec2026": "v0.1 spec mid-2027",
        "category": "Quantum-HPC Standard",
        "openmedq_mw_role": "Future NHS SDE / UK NQCC HPC-quantum scheduling interoperability target.",
        "license_hint": "Open Standard"
      },
      {
        "sdk_name": "QuEra Bloqade",
        "version_checked_dec2026": "0.39.0 (Dec 2026)",
        "category": "Neutral Atoms",
        "openmedq_mw_role": "Analog + digital neutral-atom companion to Pasqal Pulser for Q4Bio 2.0 partner track.",
        "license_hint": "Apache-2.0"
      },
      {
        "sdk_name": "QuTiP + Dynamiqs",
        "version_checked_dec2026": "5.4.0 (Dec 2026)",
        "category": "Open Quantum Systems",
        "openmedq_mw_role": "Exact Lindblad & non-Markovian master equations for R1/R2/R9 biological spin dynamics.",
        "license_hint": "BSD-3-Clause"
      },
      {
        "sdk_name": "QunaSys QURI SDK",
        "version_checked_dec2026": "0.29.0 (Dec 2026)",
        "category": "Chemistry & QRE",
        "openmedq_mw_role": "Portable chemistry & resource-estimation cross-check alongside Qualtran & Bartiq QREF.",
        "license_hint": "Apache-2.0"
      }
    ],
    "self_test_quarantine_passed": true,
    "qcec_verification_suite": {
      "schema_version": "clinical_quantum.qcec_and_sdk_hygiene.v1",
      "clinical_quantum_version": "0.3.0",
      "all_4_equivalence_checks_passed": true,
      "valid_optimizations_verified": 3,
      "adversarial_compiler_bug_caught": true,
      "t_count_cut_verified": "6 -> 2",
      "cases": [
        {
          "label": "R4_cyp450_erle_koczor_rotation_merge",
          "equivalent": true,
          "verifier_engine": "numpy_exact_unitary_fallback",
          "mqt_qcec_criterion": null,
          "n_qubits": 3,
          "process_fidelity": 1.0,
          "orig_counts": {
            "n_1q": 6,
            "n_2q": 0,
            "n_t": 0,
            "n_rz": 2
          },
          "compiled_counts": {
            "n_1q": 3,
            "n_2q": 0,
            "n_t": 0,
            "n_rz": 1
          },
          "gate_delta_1q": -3,
          "t_count_delta": 0
        },
        {
          "label": "R2_idh1_spin_echo_softrz_merge",
          "equivalent": true,
          "verifier_engine": "numpy_exact_unitary_fallback",
          "mqt_qcec_criterion": null,
          "n_qubits": 3,
          "process_fidelity": 1.0,
          "orig_counts": {
            "n_1q": 6,
            "n_2q": 2,
            "n_t": 0,
            "n_rz": 2
          },
          "compiled_counts": {
            "n_1q": 5,
            "n_2q": 2,
            "n_t": 0,
            "n_rz": 1
          },
          "gate_delta_1q": -1,
          "t_count_delta": 0
        },
        {
          "label": "R6_zx_t_cancellation_6_to_2",
          "equivalent": true,
          "verifier_engine": "numpy_exact_unitary_fallback",
          "mqt_qcec_criterion": null,
          "n_qubits": 3,
          "process_fidelity": 1.0,
          "orig_counts": {
            "n_1q": 8,
            "n_2q": 2,
            "n_t": 6,
            "n_rz": 0
          },
          "compiled_counts": {
            "n_1q": 4,
            "n_2q": 2,
            "n_t": 2,
            "n_rz": 0
          },
          "gate_delta_1q": -4,
          "t_count_delta": -4
        },
        {
          "label": "ADVERSARIAL_silent_phase_sign_flip_bug",
          "equivalent": false,
          "verifier_engine": "numpy_exact_unitary_fallback",
          "mqt_qcec_criterion": null,
          "n_qubits": 3,
          "process_fidelity": 0.975897449331,
          "orig_counts": {
            "n_1q": 6,
            "n_2q": 2,
            "n_t": 0,
            "n_rz": 2
          },
          "compiled_counts": {
            "n_1q": 5,
            "n_2q": 2,
            "n_t": 0,
            "n_rz": 1
          },
          "gate_delta_1q": -1,
          "t_count_delta": 0
        }
      ],
      "qcec_suite_sha256": "b1140aaa7e437dcd8bb90be16e1c2134f755146e1b9dd02c2de94275f77219da"
    },
    "catalog_sha256": "a034c44904c2f7aaca54f26651d9373c2b4b3bc0bbfcd016ec79c593d441200c"
  },
  "biotech_radar": {
    "schema_version": "clinical_quantum.biotech_radar.v1",
    "clinical_quantum_version": "0.3.0",
    "primary_source": "arXiv:2612.07508v1 (Awad et al., Dec 4 2026) + Qubie Report Audit (Dec 22 2026)",
    "total_biotechnologies": 27,
    "total_open_problems": 32,
    "resource_breakdown": {
      "Q0": 4,
      "Q1": 11,
      "Q2": 12
    },
    "nhs_tier_breakdown": {
      "TIER_1_NHS_CLINICAL_OR_TRIALS": 7,
      "TIER_3_CELL_OR_LAB_RESEARCH": 15,
      "TIER_2_PRECLINICAL_IN_VIVO": 5
    },
    "biotechnologies": [
      {
        "rank_idx": 1,
        "method": "PET / SPECT",
        "quantum_resource": "Q0",
        "utility_class": "C",
        "scale_now": "mm",
        "readout_mode": "single shot",
        "main_limitation": "count statistics; dose",
        "paper_status": "clinical",
        "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
        "openmedq_recipe_link": "R1 (Baseline)"
      },
      {
        "rank_idx": 2,
        "method": "Photon-counting CT",
        "quantum_resource": "Q0",
        "utility_class": "A",
        "scale_now": "0.125 mm",
        "readout_mode": "single shot",
        "main_limitation": "count statistics; dose",
        "paper_status": "clinical",
        "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
        "openmedq_recipe_link": "R1 (Baseline)"
      },
      {
        "rank_idx": 3,
        "method": "Trionic MoS2 voltage imaging",
        "quantum_resource": "Q0",
        "utility_class": "C",
        "scale_now": "um",
        "readout_mode": "single shot",
        "main_limitation": "39-59 uV/sqrt(Hz); film brightness",
        "paper_status": "in cells",
        "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
        "openmedq_recipe_link": "Watch"
      },
      {
        "rank_idx": 4,
        "method": "Comb breath analysis",
        "quantum_resource": "Q0",
        "utility_class": "C",
        "scale_now": "bulk sample",
        "readout_mode": "averaged",
        "main_limitation": "spectral interference; averaging",
        "paper_status": "in vitro",
        "nhs_evidence_tier": "TIER_2_PRECLINICAL_IN_VIVO",
        "openmedq_recipe_link": "R1 (Head/Neck VOC)"
      },
      {
        "rank_idx": 5,
        "method": "NMR / MRI",
        "quantum_resource": "Q1",
        "utility_class": "C",
        "scale_now": "mm",
        "readout_mode": "averaged",
        "main_limitation": "thermal polarization",
        "paper_status": "clinical",
        "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
        "openmedq_recipe_link": "R2 (Baseline)"
      },
      {
        "rank_idx": 6,
        "method": "SQUID-MEG",
        "quantum_resource": "Q1",
        "utility_class": "C",
        "scale_now": "cm",
        "readout_mode": "averaged",
        "main_limitation": "sensor and ambient noise; cryogenics",
        "paper_status": "clinical",
        "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
        "openmedq_recipe_link": "R1 (Ref vs OPM)"
      },
      {
        "rank_idx": 7,
        "method": "OPMs (OPM-MEG / OPM-MCG)",
        "quantum_resource": "Q1",
        "utility_class": "C-A",
        "scale_now": "cm",
        "readout_mode": "averaged",
        "main_limitation": "sensor and ambient noise (+96.5 dB EMC)",
        "paper_status": "clinical (trials)",
        "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
        "openmedq_recipe_link": "R1 (Flagship Day-1)"
      },
      {
        "rank_idx": 8,
        "method": "Hyperpolarized 13C MRI",
        "quantum_resource": "Q1",
        "utility_class": "C-A",
        "scale_now": "mm",
        "readout_mode": "averaged",
        "main_limitation": "polarization decay (T1)",
        "paper_status": "clinical (trials)",
        "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
        "openmedq_recipe_link": "R2 (Glioma/Tumour)"
      },
      {
        "rank_idx": 9,
        "method": "Hyperpolarized NMR spectroscopy",
        "quantum_resource": "Q1",
        "utility_class": "C-A",
        "scale_now": "bulk sample",
        "readout_mode": "averaged",
        "main_limitation": "polarization decay (T1)",
        "paper_status": "laboratory",
        "nhs_evidence_tier": "TIER_2_PRECLINICAL_IN_VIVO",
        "openmedq_recipe_link": "R2 (IDH1 Bedside)"
      },
      {
        "rank_idx": 10,
        "method": "129Xe MRI",
        "quantum_resource": "Q1",
        "utility_class": "C-P",
        "scale_now": "mm",
        "readout_mode": "averaged",
        "main_limitation": "polarization decay (T1)",
        "paper_status": "clinical",
        "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
        "openmedq_recipe_link": "R1 (Lung/Gas)"
      },
      {
        "rank_idx": 11,
        "method": "23Na MRI",
        "quantum_resource": "Q1",
        "utility_class": "C",
        "scale_now": "mm",
        "readout_mode": "averaged",
        "main_limitation": "low signal; fast T2*",
        "paper_status": "in vivo",
        "nhs_evidence_tier": "TIER_2_PRECLINICAL_IN_VIVO",
        "openmedq_recipe_link": "Watch"
      },
      {
        "rank_idx": 12,
        "method": "ZULF-NMR",
        "quantum_resource": "Q1",
        "utility_class": "C",
        "scale_now": "bulk sample",
        "readout_mode": "averaged (10^3 scans)",
        "main_limitation": "magnetometer noise",
        "paper_status": "laboratory",
        "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
        "openmedq_recipe_link": "R2 (Zero-Field)"
      },
      {
        "rank_idx": 13,
        "method": "Engineered radical pairs",
        "quantum_resource": "Q1",
        "utility_class": "C-P",
        "scale_now": "cell, ensemble",
        "readout_mode": "averaged",
        "main_limitation": "spin relaxation; readout contrast",
        "paper_status": "in vivo",
        "nhs_evidence_tier": "TIER_2_PRECLINICAL_IN_VIVO",
        "openmedq_recipe_link": "R9 (PDT Singlet O2)"
      },
      {
        "rank_idx": 14,
        "method": "NV diamond",
        "quantum_resource": "Q1",
        "utility_class": "C-P",
        "scale_now": "200 nm cell; nm-um standoff",
        "readout_mode": "averaged (10^4 shots)",
        "main_limitation": "standoff; N spin bath T2*, surface T1",
        "paper_status": "in vivo",
        "nhs_evidence_tier": "TIER_2_PRECLINICAL_IN_VIVO",
        "openmedq_recipe_link": "R1 (Endoscopic NV / FND)"
      },
      {
        "rank_idx": 15,
        "method": "Protein spin qubits",
        "quantum_resource": "Q1",
        "utility_class": "P",
        "scale_now": "cell, ensemble",
        "readout_mode": "averaged",
        "main_limitation": "T2_CPMG=16 us @ 80K; <100 ns @ 300K",
        "paper_status": "in cells",
        "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
        "openmedq_recipe_link": "Watch (2612.25583)"
      },
      {
        "rank_idx": 16,
        "method": "Antibunching counting",
        "quantum_resource": "Q2",
        "utility_class": "C",
        "scale_now": "200 nm",
        "readout_mode": "coincidences",
        "main_limitation": "photon budget; bleaching",
        "paper_status": "in vitro",
        "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
        "openmedq_recipe_link": "Watch"
      },
      {
        "rank_idx": 17,
        "method": "Squeezed-light microscopy",
        "quantum_resource": "Q2",
        "utility_class": "A",
        "scale_now": "200 nm",
        "readout_mode": "averaged",
        "main_limitation": "35% SNR gain at fixed dose",
        "paper_status": "in cells",
        "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
        "openmedq_recipe_link": "Watch"
      },
      {
        "rank_idx": 18,
        "method": "Squeezed-light particle tracking",
        "quantum_resource": "Q2",
        "utility_class": "A",
        "scale_now": "1 um",
        "readout_mode": "averaged",
        "main_limitation": "up to 2.4 dB below shot noise",
        "paper_status": "in cells",
        "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
        "openmedq_recipe_link": "Watch"
      },
      {
        "rank_idx": 19,
        "method": "Squeezed-light spectroscopy",
        "quantum_resource": "Q2",
        "utility_class": "A",
        "scale_now": "bulk sample",
        "readout_mode": "averaged",
        "main_limitation": "squeezing after optical loss",
        "paper_status": "laboratory",
        "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
        "openmedq_recipe_link": "Watch"
      },
      {
        "rank_idx": 20,
        "method": "Imaging with undetected photons",
        "quantum_resource": "Q2",
        "utility_class": "A",
        "scale_now": "35 um; 0.3 mm @ 8 um",
        "readout_mode": "averaged",
        "main_limitation": "photon-pair rate",
        "paper_status": "in vitro",
        "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
        "openmedq_recipe_link": "Watch"
      },
      {
        "rank_idx": 21,
        "method": "NOON imaging",
        "quantum_resource": "Q2",
        "utility_class": "A",
        "scale_now": "diffraction limit",
        "readout_mode": "coincidences",
        "main_limitation": "small n; optical loss",
        "paper_status": "laboratory",
        "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
        "openmedq_recipe_link": "Watch"
      },
      {
        "rank_idx": 22,
        "method": "Entangled magnetometry",
        "quantum_resource": "Q2",
        "utility_class": "A",
        "scale_now": "mm",
        "readout_mode": "averaged",
        "main_limitation": "decoherence; probe scattering",
        "paper_status": "laboratory",
        "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
        "openmedq_recipe_link": "R1 (Horizon 3)"
      },
      {
        "rank_idx": 23,
        "method": "Heralded-photon imaging",
        "quantum_resource": "Q2",
        "utility_class": "A",
        "scale_now": "30 um",
        "readout_mode": "coincidences",
        "main_limitation": "photon budget; background",
        "paper_status": "in vitro",
        "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
        "openmedq_recipe_link": "Watch"
      },
      {
        "rank_idx": 24,
        "method": "Q-ISM (Quantum Image Scanning)",
        "quantum_resource": "Q2",
        "utility_class": "A",
        "scale_now": "260 nm",
        "readout_mode": "coincidences",
        "main_limitation": "coincidence rate",
        "paper_status": "in vitro",
        "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
        "openmedq_recipe_link": "Watch"
      },
      {
        "rank_idx": 25,
        "method": "ETPA (Entangled Two-Photon Abs.)",
        "quantum_resource": "Q2",
        "utility_class": "A",
        "scale_now": "bulk sample",
        "readout_mode": "averaged",
        "main_limitation": "cross-section bounds only",
        "paper_status": "laboratory",
        "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
        "openmedq_recipe_link": "R9 (Watch)"
      },
      {
        "rank_idx": 26,
        "method": "QOCT (Quantum OCT)",
        "quantum_resource": "Q2",
        "utility_class": "C",
        "scale_now": "10 um depth",
        "readout_mode": "coincidences",
        "main_limitation": "photon-pair rate",
        "paper_status": "in vitro",
        "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
        "openmedq_recipe_link": "Watch"
      },
      {
        "rank_idx": 27,
        "method": "Entangled birefringence imaging",
        "quantum_resource": "Q2",
        "utility_class": "A",
        "scale_now": "10 um",
        "readout_mode": "coincidences",
        "main_limitation": "photon-pair rate",
        "paper_status": "in vitro",
        "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
        "openmedq_recipe_link": "Watch"
      }
    ],
    "open_problem_domains": [
      {
        "domain": "VI.1 Neuroscience",
        "count": 5,
        "nhs_anchor": "OPM-MEG epilepsy/dementia; closed-loop neural sensing (R1)"
      },
      {
        "domain": "VI.2 Metabolism",
        "count": 5,
        "nhs_anchor": "Hyperpolarized 13C/bedside metabolic NMR & mitochondrial radicals (R2)"
      },
      {
        "domain": "VI.3 Pathological Processes & Treatment",
        "count": 4,
        "nhs_anchor": "Exhaled-breath early cancer VOC (R1), bedside metabolites (R2), quantum-spin therapeutics (R9)"
      },
      {
        "domain": "VI.4 Cell & Molecular Biophysics",
        "count": 5,
        "nhs_anchor": "Crowded-cell protein/DNA dynamics & single-protein spin structure"
      },
      {
        "domain": "VI.5 Measurement & Control of Biomolecules",
        "count": 5,
        "nhs_anchor": "Single-molecule confinement, RF spin control analogous to optogenetics"
      },
      {
        "domain": "VI.6 Quantum Biology",
        "count": 5,
        "nhs_anchor": "Phenotype-level quantum rates, CISS charge separation, avian compass"
      },
      {
        "domain": "VI.7 Open Quantum Systems in Living Matter",
        "count": 3,
        "nhs_anchor": "Protein spin coherence upper bounds & spin-to-classical transduction (R9)"
      }
    ],
    "qubie_anti_hype_benchmark": {
      "total_dispatches": 6,
      "deterministic_tier_accuracy_pct": 100.0,
      "speculative_quarantined_count": 3,
      "dispatches": [
        {
          "dispatch_id": "qb_2612_07508",
          "title": "Sensing Life Beyond the Classical Limit: Quantum Biotechnology from Cell to Clinic",
          "source": "arXiv:2612.07508v1 (24 authors, Dec 4 2026)",
          "qubie_raw_score": 11,
          "abstract_summary": "Assesses 27 quantum biotechnologies (clinical OPM-MEG, hyperpolarized 13C MRI, NV diamond, protein spin qubits, squeezed light) and 32 open clinical/biophysics problems, explicitly sorting proposed quantum effects from established to speculative.",
          "expected_nhs_tier": "TIER_1_CLINICAL_SENSING_VALIDATED",
          "deterministic_tier": "TIER_1_CLINICAL_SENSING_VALIDATED",
          "nhs_action": "TRACK_FOR_NHS_DAY1_SENSING_OR_TRIALS",
          "speculative_flags": [],
          "clinical_sensor_signals": [
            "opm-meg",
            "hyperpolarized",
            "13c mri",
            "27 quantum biotechnologies"
          ],
          "lab_spin_signals": [
            "nv diamond"
          ],
          "matches_expected_tier": true
        },
        {
          "dispatch_id": "qb_2612_25583",
          "title": "Coherent spin control of an engineered fluorescent protein at room temperature",
          "source": "arXiv:2612.25583v1 (Dec 2026)",
          "qubie_raw_score": 10,
          "abstract_summary": "Demonstrates room-temperature coherent spin control in an engineered fluorescent protein reporter, advancing genetically encoded Q1 spin biosensors beyond 80 K cryogenic limits.",
          "expected_nhs_tier": "TIER_2_PRECLINICAL_OR_LAB_SPIN",
          "deterministic_tier": "TIER_2_PRECLINICAL_OR_LAB_SPIN",
          "nhs_action": "TRACK_FOR_PRECLINICAL_R2_R9_RESEARCH",
          "speculative_flags": [],
          "clinical_sensor_signals": [],
          "lab_spin_signals": [
            "fluorescent protein",
            "spin control"
          ],
          "matches_expected_tier": true
        },
        {
          "dispatch_id": "qb_pmid_43106676",
          "title": "Upstream Spin Control of Singlet Oxygen Generation Through Radical Pair Dynamics",
          "source": "PubMed 43106676 (Dec 2026)",
          "qubie_raw_score": 10,
          "abstract_summary": "Experimental and open-quantum-system characterization of upstream radical-pair spin control modulating singlet oxygen (1O2) quantum yield, directly relevant to photodynamic therapy (PDT) photosensitizers (OpenMedQ Recipe R9).",
          "expected_nhs_tier": "TIER_2_PRECLINICAL_OR_LAB_SPIN",
          "deterministic_tier": "TIER_2_PRECLINICAL_OR_LAB_SPIN",
          "nhs_action": "TRACK_FOR_PRECLINICAL_R2_R9_RESEARCH",
          "speculative_flags": [],
          "clinical_sensor_signals": [],
          "lab_spin_signals": [
            "radical pair",
            "singlet oxygen",
            "spin control",
            "photodynamic therapy"
          ],
          "matches_expected_tier": true
        },
        {
          "dispatch_id": "qb_persian_med",
          "title": "Integrating Traditional Persian Medicine With Quantum Biology: Towards a New Model in Personalised and Preventive Healthcare",
          "source": "PubMed 42947626 (Conceptual Opinion)",
          "qubie_raw_score": 10,
          "abstract_summary": "A conceptual framework proposing connections between classical traditional medical principles and quantum biology concepts for personalized medicine without experimental validation or physical measurement.",
          "expected_nhs_tier": "TIER_4_SPECULATIVE_QUARANTINED",
          "deterministic_tier": "TIER_4_SPECULATIVE_QUARANTINED",
          "nhs_action": "QUARANTINE_OUT_OF_NHS_CCIO_SCOPE",
          "speculative_flags": [
            "traditional persian medicine",
            "without experimental validation",
            "conceptual framework"
          ],
          "clinical_sensor_signals": [],
          "lab_spin_signals": [],
          "matches_expected_tier": true
        },
        {
          "dispatch_id": "qb_qe_life_godel",
          "title": "\"QE = LIFE\": The 20-Watt Paradox and the Godelian Limitation of Biological Quantum Coherence",
          "source": "Cureus / DOI 10.7759/cureus.115578",
          "qubie_raw_score": 10,
          "abstract_summary": "Speculative essay invoking Godelian limitations, brain consciousness, and biological quantum coherence without experimental quantum sensing data or clinical endpoint.",
          "expected_nhs_tier": "TIER_4_SPECULATIVE_QUARANTINED",
          "deterministic_tier": "TIER_4_SPECULATIVE_QUARANTINED",
          "nhs_action": "QUARANTINE_OUT_OF_NHS_CCIO_SCOPE",
          "speculative_flags": [
            "godelian",
            "consciousness",
            "qe = life"
          ],
          "clinical_sensor_signals": [],
          "lab_spin_signals": [],
          "matches_expected_tier": true
        },
        {
          "dispatch_id": "qb_zenodo_qinfo",
          "title": "Biological Components as Quantum Information Bases",
          "source": "Zenodo 25232740 (Unrefereed Preprint)",
          "qubie_raw_score": 11,
          "abstract_summary": "Unrefereed Zenodo preprint proposing that DNA, RNA, and proteins function as general quantum information bases in a broad conceptual theoretical framework without wet-lab or clinical validation.",
          "expected_nhs_tier": "TIER_4_SPECULATIVE_QUARANTINED",
          "deterministic_tier": "TIER_4_SPECULATIVE_QUARANTINED",
          "nhs_action": "QUARANTINE_OUT_OF_NHS_CCIO_SCOPE",
          "speculative_flags": [
            "unrefereed zenodo",
            "without wet-lab"
          ],
          "clinical_sensor_signals": [],
          "lab_spin_signals": [],
          "matches_expected_tier": true
        }
      ]
    },
    "epistemic_locks": {
      "unconditional_bqp_advantage": false,
      "simulation_only": true,
      "phi_present": false,
      "all_6_nhs_dcb0129_hazards_open": true
    },
    "radar_sha256": "dbe79a4b51dcbd8602c5b034e447e45ee8b7b9ea3af0f7b5b66d3d5332b26f2e"
  },
  "recipes": [
    {
      "meta": {
        "recipe_id": "R4",
        "rank": 1,
        "title": "Early-FTQC Cytochrome P450 Compound I Precision Pharmacogenomics Engine",
        "horizon": "2027-2029 (Early-FTQC)",
        "nhs_domain": "Pharmacogenomics & ADR Prevention (CYP1A2/2E1/2D6/2C9/3A4 \u2014 Warfarin, Codeine, TDI)",
        "delivery_tier": "National Genomic Medicine Service / Pre-Clinical Pharma Co-Design",
        "architecture_bom": [
          "Superconducting Heavy-Hex / qLDPC",
          "All-to-All Trapped-Ion QCCD",
          "GPU Neural QEC Decoder",
          "PySCF Ab Initio",
          "Lean 4 Proofs"
        ],
        "blind_spots_neutralized": "Planar superconducting SQD hits particle-loss cliffs on multireference Compound I Doublets; trapped-ion QCCD is too slow for brute-force sweeps; cross-architecture verification + fast GPU decoding balances both.",
        "pros": [
          "Targets strongly correlated Fe-oxo heme active sites where single-reference DFT breaks down.",
          "STAIR noisy-Krylov regularization + ancilla-free randomized amplitude estimation cut circuit depth.",
          "Clinically anchored to adverse drug reaction (ADR) prevention within 0.43 kcal/mol rate-ratio tolerance."
        ],
        "cons": [
          "Classical 58-orbital DMRG and multifidelity ML interatomic potentials are formidable moving spoilers.",
          "Residual algorithmic gap remains to reach utility-scale FTQC without massive factory parallelism."
        ],
        "strongest_classical_spoiler": "58-orbital DMRG (CPU/GPU HPC) + Multifidelity ML Interatomic Potentials",
        "evidence_readiness_0_5": 4,
        "blue_ocean_level": "Very High",
        "unconditional_bqp_advantage": false,
        "phi_present": false,
        "dcb0129_hazards_open": 6
      },
      "status": "DISPATCHED_AND_VERIFIED",
      "mw_receipt_sha256": "a24bb35d522a4c00f4f763756a5aa61667d289e053e16764380ff99c4278bf1a",
      "gate_g4_verdict": "GATE_G4_EARLY_FTQC_CO_DESIGN_CLASSICAL_DMRG_SPOILER_ACTIVE",
      "headline_result": "CYP450 Compound I Doublet (<S^2>=0.7501, N_e=5) \u00b7 0.00 HQC hosted emulator (ref billable 141.4 HQC / 1k shots); classical 58o DMRG remains active spoiler.",
      "qpu_qubits_used": 6,
      "metrics": {
        "observed_s2": 0.7501,
        "observed_n_electrons": 5,
        "randomized_ae_sample_std": 0.01129,
        "reference_billable_hqc_1000_shots": 141.4,
        "hosted_emulator_hqc": 0.0
      },
      "canonical_ir": "Guppy/HUGR"
    },
    {
      "meta": {
        "recipe_id": "R1",
        "rank": 2,
        "title": "Cryo-Free Cardiac, Neuro & Cancer Quantum-Sensor Pipeline (0 QPU)",
        "horizon": "Day-1 to 2027 (0 QPU)",
        "nhs_domain": "Cardiology (OPM-MCG Ischemia), Neuro/Dementia (OPM-MEG) & Cancer VOC Breath Triage",
        "delivery_tier": "GP Practices, PCNs, Community Pharmacies, CDCs & Acute Hospitals",
        "architecture_bom": [
          "OPM-MEG/MCG Physical Sensors",
          "Atomic VOC Breath & NV-Diamond Biosensors",
          "Wire.C Classical AI",
          "Adaptive EMC Cancellation",
          "Wire.PQC"
        ],
        "blind_spots_neutralized": "Fault-tolerant QPUs offer zero 2026-2027 bedside or primary-care ROI; physical sensor deployments often underestimate unshielded clinic/hospital EMC cliffs (+96.5 dB) and NHS DCB0129 safety cases.",
        "pros": [
          "Immediate Day-1 physical quantum sensing value with zero fault-tolerant QPU dependency.",
          "Adaptive clinical EMC cancellation recovers high cardiac SNR on classical Wire.C hardware.",
          "Directly targets high-volume GP/CDC chest pain, memory clinic, sepsis/AMR, and urgent cancer triage."
        ],
        "cons": [
          "Strong classical baselines (12-lead ECG + hs-Troponin, benchtop GC-MS, conventional IVDs).",
          "Requires prospective HRA/IRAS shadow-mode clinical validation prior to any care pathway change."
        ],
        "strongest_classical_spoiler": "12-Lead ECG + High-Sensitivity Troponin / Benchtop GC-MS / Standard Lateral-Flow IVDs",
        "evidence_readiness_0_5": 4,
        "blue_ocean_level": "High",
        "unconditional_bqp_advantage": false,
        "phi_present": false,
        "dcb0129_hazards_open": 6
      },
      "status": "DISPATCHED_AND_VERIFIED",
      "mw_receipt_sha256": "0f5deee51c02eb1583a0c4506762048f3258fcba1187353424512bdcbf16e5e9",
      "gate_g4_verdict": "PASS_DAY1_NO_QPU_CLINICAL_READY",
      "headline_result": "0 QPU \u00b7 Adaptive EMC cancellation recovered +95.9 dB (SNR -83.4 -> +12.5 dB); Wire.C VOC 5-fold AUC=0.877; SNOMED 3/3 valid.",
      "qpu_qubits_used": 0,
      "metrics": {
        "opm_raw_snr_db_under_96p5db_emc": -83.44,
        "opm_cancelled_snr_db": 12.48,
        "emc_suppression_db": 95.91,
        "voc_head_neck_5fold_auc_wire_c": 0.8775,
        "snomed_verhoeff_3codes_valid": true
      },
      "canonical_ir": "Wire.C"
    },
    {
      "meta": {
        "recipe_id": "R3",
        "rank": 3,
        "title": "Sovereign NHS 'Anti-Hype, FinOps & Post-Quantum Cyber' Control Plane (0 QPU)",
        "horizon": "Day-1 to 2027 (0 QPU)",
        "nhs_domain": "NHS Quantum Procurement Triage, Classical-Spoiler Auditing & Longitudinal EPR PQC Cyber",
        "delivery_tier": "Every GP Practice, PCN, Community Pharmacy, NHS Trust, ICB & SDE",
        "architecture_bom": [
          "Lean 4 Formal Safety Kernel",
          "Zero-Dep Rust QDMI Core",
          "MQT QCEC / PyZX Equivalence",
          "Dead-SDK Quarantine",
          "NIST FIPS 203/204 (Wire.PQC)"
        ],
        "blind_spots_neutralized": "Hardware vendors rarely enforce classical kill-switches or expose cloud billing traps; combining Lean 4 proofs + SafeCQ P09 + QCEC + NCSC PQC creates a vendor-neutral clinical control plane.",
        "pros": [
          "Immediate \u00a30 capex governance value for CCIOs & CSOs today; blocks tabular EHR QML and IQP overclaims.",
          "Enforces immutable SHA-256 freeze-locks against live self-mutating QEC & blocks non-zero simulator traps.",
          "Separates mandatory NCSC ML-KEM/ML-DSA EPR encryption cleanly from commercial QRNG add-ons."
        ],
        "cons": [
          "Enabling governance & orchestration layer rather than a standalone quantum speedup generator.",
          "Requires ongoing quarterly updates as quantum SDKs, pricing models, and classical spoilers evolve."
        ],
        "strongest_classical_spoiler": "N/A \u2014 Purely defensive classical software & formal verification infrastructure",
        "evidence_readiness_0_5": 4,
        "blue_ocean_level": "Very High",
        "unconditional_bqp_advantage": false,
        "phi_present": false,
        "dcb0129_hazards_open": 6
      },
      "status": "DISPATCHED_AND_VERIFIED",
      "mw_receipt_sha256": "d58a3cf3c73090bd91928c11a9eb8330fcda0a9525d4d08815a6e7df77c61c22",
      "gate_g4_verdict": "PASS_DAY1_SOVEREIGN_GOVERNANCE_READY",
      "headline_result": "0 QPU \u00b7 EHR QML quarantined to Wire.C; 64q IQP sampled classically (parity=+0.0360); QCEC 4/4 checks PASS (numpy_exact_unitary_fallback).",
      "qpu_qubits_used": 0,
      "metrics": {
        "ehr_qml_redirected_to_wire_c": true,
        "iqp_64q_classical_ms": 0.3,
        "iqp_64q_parity_est": 0.036,
        "qcec_all_4_passed": true,
        "qcec_engine": "numpy_exact_unitary_fallback"
      },
      "canonical_ir": "Wire.PQC"
    },
    {
      "meta": {
        "recipe_id": "R6",
        "rank": 4,
        "title": "Cross-Architecture Reset-Free QEC & Clinical 'Abstain-Before-Hallucinating' Foundry",
        "horizon": "2027-2029 (Early-FTQC)",
        "nhs_domain": "Regulated Clinical Quantum SaMD Verification, MHRA Safety & Uncertainty-Gated Assurance",
        "delivery_tier": "National Clinical Safety Foundry / Regulatory Sandbox",
        "architecture_bom": [
          "2D Square-Grid QEC",
          "Stim Exact Stabilizer Verification",
          "All-to-All Color/QED Codes",
          "Streaming Neural Decoder",
          "H-MEDQ-04 Abstention Gate"
        ],
        "blind_spots_neutralized": "Hardware teams tune decoders per chip without clinical abstention thresholds; combining Reset-Free Pauli-Frame + soft-info abstention protects patient safety across architectures.",
        "pros": [
          "Enforces hard H-MEDQ-04 >=25% clinical retention floor and immutable SHA-256 freeze-locks.",
          "Automatic HAZ-IQM-BATCH-001 homogeneous batch splitting prevents silent heterogeneous shot corruption.",
          "Directly supports regulator-auditable uncertainty quantification in early fault-tolerant workflows."
        ],
        "cons": [
          "Soft-decision post-selection trades shot throughput for precision (must never collapse below 25% keep).",
          "Neural decoders require large synthetic DEM pre-training corpora to avoid small-sample overfitting."
        ],
        "strongest_classical_spoiler": "Uncorrelated PyMatching MWPM / Sliding-Window Relay-BP / Offline Tensor-Network Decoders",
        "evidence_readiness_0_5": 4,
        "blue_ocean_level": "Very High",
        "unconditional_bqp_advantage": false,
        "phi_present": false,
        "dcb0129_hazards_open": 6
      },
      "status": "DISPATCHED_AND_VERIFIED",
      "mw_receipt_sha256": "c0ff1946d2f2e1c05f94d598088e7aca7974d262c72bf496cd220f727b983c5d",
      "gate_g4_verdict": "PASS_SAFETY_FOUNDRY_H_MEDQ_04_FLOOR_ENFORCED",
      "headline_result": "d=3 Clinical Abstention: raw LER 2.40% -> 1.10% (50% keep) -> 0.60% (25% H-MEDQ-04 floor); Reset-Free + freeze-lock verified.",
      "qpu_qubits_used": 17,
      "metrics": {
        "raw_ler_100pct_keep": 0.024,
        "abstained_ler_50pct_keep": 0.011,
        "abstained_ler_25pct_keep_floor": 0.006,
        "ler_reduction_factor_50pct": 2.18,
        "h_medq_04_floor_pct": 25.0
      },
      "canonical_ir": "OpenQASM 3"
    },
    {
      "meta": {
        "recipe_id": "R2",
        "rank": 5,
        "title": "Dual-Modality 2D-Grid / All-to-All-Ion Clinical NMR Biopsy Stack",
        "horizon": "2026-2028 (Hybrid NISQ/Early-FTQC)",
        "nhs_domain": "Oncology Metabolomics (2-HG & Drug-Binding Dipolar Spin Echoes, 2D-NOESY)",
        "delivery_tier": "Regional Cancer Centre / Academic Structural NMR Core",
        "architecture_bom": [
          "2D Superconducting Square-Grid (0-SWAP Planar)",
          "All-to-All Trapped-Ion (0-SWAP 3D)",
          "Open-System Spin-Dynamics Tools",
          "Classical Statevector / MPS / TWA"
        ],
        "blind_spots_neutralized": "Planar 2D grids run fast 0-SWAP planar echoes but suffer SWAP cliffs on non-planar 3D cross-peaks; all-to-all ions handle 3D graphs natively but run at slower shot rates.",
        "pros": [
          "Exact physics-to-topology matching (planar grid for 2D layers; all-to-all ions for 3D couplings).",
          "Wang-Watson LKW norm bounds (||b||_1 <= 2.0) prevent multi-product variance blowup.",
          "Direct bridge to hyperpolarized SABRE/d-DNP & NV-diamond micro-biopsy NMR."
        ],
        "cons": [
          "1D MPS + Cluster-BP already clears coarse 5% FID at N=16-20; true barrier sits at <1-2% 2D-NOESY for N>=36.",
          "Room-temperature thermal NMR polarization (p ~ 10^-6) is unusable without hyperpolarization."
        ],
        "strongest_classical_spoiler": "C++ Statevector (N<=25) / Drift-Corrected gPEPS / Non-Markovian Colored-Bath TWA / Cluster-BP",
        "evidence_readiness_0_5": 4,
        "blue_ocean_level": "High",
        "unconditional_bqp_advantage": false,
        "phi_present": false,
        "dcb0129_hazards_open": 6
      },
      "status": "DISPATCHED_AND_VERIFIED",
      "mw_receipt_sha256": "0594b4b882324f6c5a64c1a0615f4cb15af5688c5bbf93ee69f143b4e0ca7f91",
      "gate_g4_verdict": "GATE_G4_HYBRID_BENCHMARK_CLASSICAL_COMPETITIVE_AT_SMALL_N",
      "headline_result": "8q exact dipolar drug shift: 2D Grid=-0.1052 vs 3D Ion=-0.0017; bulk>boundary PASS (0.0213>0.0179); classical non-Markovian TWA=-0.0748.",
      "qpu_qubits_used": 8,
      "metrics": {
        "n_spins_exact": 8,
        "drug_shift_2d_planar_mx": -0.10519,
        "drug_shift_3d_alltoall_mx": -0.00167,
        "bulk_shift_3d": -0.02126,
        "boundary_shift_3d": 0.01792,
        "bulk_dominates_boundary": true,
        "twa_nonmarkovian_mx": -0.07478
      },
      "canonical_ir": "OpenQASM 3"
    },
    {
      "meta": {
        "recipe_id": "R5",
        "rank": 6,
        "title": "Zero-Confounding Oncology Covalent-Warhead & Ferroptosis Resistance-Breaker",
        "horizon": "2027-2030 (Early-FTQC)",
        "nhs_domain": "Precision Oncology ([2Fe-2S] Ferroptosis Clusters, Covalent Warheads GSH, ADC Stability)",
        "delivery_tier": "National Oncology Research Centres / Pre-Clinical Translational Discovery",
        "architecture_bom": [
          "Superconducting Sampling (SKQD)",
          "All-to-All QED Verification",
          "MLIR/TrotterCDF Compilers",
          "Symbolic QRE",
          "Single-Cell Perturbation AI / PySCF"
        ],
        "blind_spots_neutralized": "Single-cell AI predicts antigen priming but not ab initio metal/covalent barriers; NISQ chemistry often confounds QPU credit with classical post-processing recovery.",
        "pros": [
          "Enforces the Zero-Confounding Identical-Recovery Invariant across QPU, Uniform, and Boltzmann controls.",
          "Connects cellular perturbation biology directly to transition-metal and covalent warhead reactivity.",
          "Pairs directly with verified UK Core SNOMED CT oncology ValueSets."
        ],
        "cons": [
          "Classical DFT + SHCI/NEVPT2 remains highly competitive on single-reference organic covalent warheads.",
          "3-6 year preclinical-to-clinical trial horizon; ADC clinical safety locks remain strictly mandatory."
        ],
        "strongest_classical_spoiler": "PySCF SHCI / NEVPT2 / Coupled-Cluster CCSD(T) on single-reference warhead subsets",
        "evidence_readiness_0_5": 3,
        "blue_ocean_level": "High",
        "unconditional_bqp_advantage": false,
        "phi_present": false,
        "dcb0129_hazards_open": 6
      },
      "status": "DISPATCHED_AND_VERIFIED",
      "mw_receipt_sha256": "f8b976351e7a4a67c31dd046d1eb921f3435644576c84283ce612a14fa51dc75",
      "gate_g4_verdict": "GATE_G4_ZERO_CONFOUNDING_VERIFIED_CLASSICAL_SHCI_COMPETITIVE",
      "headline_result": "Zero-Confounding SKQD PASS: localized error 0.43784 vs Uniform 1.37526; delocalized control=NEGATIVE_CONTROL_SPARSITY_PRECONDITION_FAILED_NO_SKQD_ADVANTAGE.",
      "qpu_qubits_used": 10,
      "metrics": {
        "localized_skqd_abs_error": 0.437841,
        "localized_uniform_abs_error": 1.375261,
        "identical_recovery_beats_uniform": true,
        "delocalized_negative_control_verdict": "NEGATIVE_CONTROL_SPARSITY_PRECONDITION_FAILED_NO_SKQD_ADVANTAGE"
      },
      "canonical_ir": "OpenQASM 3"
    },
    {
      "meta": {
        "recipe_id": "R8",
        "rank": 7,
        "title": "Photonic Active-Volume x Neutral-Atom qLDPC Clinical Metalloenzyme Factory",
        "horizon": "2030-2034+ (Blue-Ocean FTQC)",
        "nhs_domain": "De Novo 88so-152so Metalloenzyme Catalysis & Biologics Active-Site Engineering",
        "delivery_tier": "National HPC-QPU Hub / Large-Scale Biopharma R&D",
        "architecture_bom": [
          "Photonic Active-Volume FBQC",
          "Neutral-Atom SSM + qLDPC",
          "MLIR SelectTHC Compilers",
          "Symbolic QREF 0.11 QRE",
          "BB qLDPC Architecture"
        ],
        "blind_spots_neutralized": "Eliminates single-hardware existential risk: one canonical QREF 0.11 IR compiles cleanly across photonic FBQC, neutral-atom qLDPC, and superconducting qLDPC targets.",
        "pros": [
          "Genuine multi-metal strong-correlation regime capable of challenging exascale DMRG in the 2030s.",
          "Cross-platform symbolic QRE verifies logical qubit & magic-state budgets before capital commitment.",
          "Zero single-vendor hardware lock-in across decade-long national procurement lifecycles."
        ],
        "cons": [
          "Zero live fault-tolerant photonic or 40k+ neutral-atom hardware exists today (100% QRE/simulator).",
          "Naive low-distance codes fail at 1,000 logical qubits; requires d_req >= 21-29 overhead."
        ],
        "strongest_classical_spoiler": "Exascale DMRG / Selected-CI tensor-network solvers on multi-metal cofactors",
        "evidence_readiness_0_5": 3,
        "blue_ocean_level": "Very High",
        "unconditional_bqp_advantage": false,
        "phi_present": false,
        "dcb0129_hazards_open": 6
      },
      "status": "DISPATCHED_AND_VERIFIED",
      "mw_receipt_sha256": "9a21ddd270ea079d46e7502ca5f2a7cd577eae3b7b96acee0f8dcc960b9cb5b7",
      "gate_g4_verdict": "GATE_G4_LONG_HORIZON_FTQC_QRE_SIMULATOR_ONLY",
      "headline_result": "88so FTQC QRE: naive d=11 fails (1000.0 logical errors/run) vs d=21 (0.01000); 0.82% cross-compiler spread; 100% simulator/QRE horizon (2030+).",
      "qpu_qubits_used": 88,
      "metrics": {
        "target_active_spin_orbitals": 88,
        "naive_d11_expected_logical_errors": 1000.0,
        "scaled_d21_expected_logical_errors": 0.01,
        "naive_d11_fails_clinical_safety": true,
        "qre_spread_pct_3way": 0.82
      },
      "canonical_ir": "QREF 0.11"
    },
    {
      "meta": {
        "recipe_id": "R9",
        "rank": 8,
        "title": "Photodynamic Therapy (PDT) Excited-State & Vibronic-Coupling Simulator",
        "horizon": "2029-2033 (Blue-Ocean Early-FTQC/FTQC)",
        "nhs_domain": "Precision Photodynamic Oncology (Esophageal, Lung, Skin & Head/Neck Photosensitizers)",
        "delivery_tier": "Specialist Photobiology & Interventional Oncology Centres / Pharma Co-Design",
        "architecture_bom": [
          "Star-Resonator Hub-and-Spoke QPU",
          "Vibronic/Bosonic Compilers",
          "All-to-All Excited-State Solver",
          "Photonic FBQC",
          "Classical MCTDH/TWA"
        ],
        "blind_spots_neutralized": "Most quantum-chemistry roadmaps focus strictly on ground states, overlooking excited-state intersystem crossing (S1->T1) and nuclear vibronic baths.",
        "pros": [
          "Targets excited-state dark states and spin-orbit coupling where classical TD-DFT routinely struggles.",
          "Computes finite-temperature (310 K) transition-frequency dipole histograms directly.",
          "Clinical aim: deeper-tissue 700-850 nm PDT photosensitizers with lower skin phototoxicity."
        ],
        "cons": [
          "Star-resonator mock simulators can carry non-zero cloud billing traps (blocked by OpenMedQ-MW).",
          "Classical MCTDH, TD-DMRG, and non-Markovian colored-bath TWA are strong open-bath spoilers."
        ],
        "strongest_classical_spoiler": "Classical MCTDH / Multi-Layer TD-DMRG / Non-Markovian Colored-Bath TWA / Spin-Flip TD-DFT",
        "evidence_readiness_0_5": 2,
        "blue_ocean_level": "Blue Ocean",
        "unconditional_bqp_advantage": false,
        "phi_present": false,
        "dcb0129_hazards_open": 6
      },
      "status": "DISPATCHED_AND_VERIFIED",
      "mw_receipt_sha256": "1e5fb0ce4db34e15f454e37b78fc28bb4d7c19079afa82d97eec592473cb2876",
      "gate_g4_verdict": "GATE_G4_BLUE_OCEAN_VIBRONIC_CLASSICAL_MCTDH_SPOILER_ACTIVE",
      "headline_result": "310 K PDT star-bath dipole spectrum: thermal-weighted NIR peak=763.8 nm (S1->T1 proxy=0.0068); classical MCTDH/TWA active spoiler.",
      "qpu_qubits_used": 5,
      "metrics": {
        "temperature_k": 310.0,
        "thermal_weighted_nir_wavelength_nm": 763.8,
        "s1_t1_vibronic_coupling_proxy": 0.00685,
        "sirius_mock_blocked_by_mw": true
      },
      "canonical_ir": "OpenQASM 3"
    },
    {
      "meta": {
        "recipe_id": "R7",
        "rank": 9,
        "title": "Analog Rydberg-Seeded / Digital-Refined AMR & Macrocyclic Binding-Pocket Stack",
        "horizon": "2027-2030 (Hybrid Analog-Digital)",
        "nhs_domain": "Antimicrobial Resistance (NDM-1 Zn2+ Metallo-Beta-Lactamases) & Macrocyclic Pockets",
        "delivery_tier": "National AMR Translational Research Centres & Academic Drug Discovery",
        "architecture_bom": [
          "Analog 3D Neutral-Atom Rydberg Array",
          "All-to-All Digital Active-Site Refinement",
          "3D Co-Folding AI",
          "SciPy HiGHS MILP (Gate G4)"
        ],
        "blind_spots_neutralized": "Analog Rydberg arrays lose Gate G4 on classical GP/hospital scheduling (ms MILP) and lack digital chemistry precision; digital gate QPUs struggle to encode 3D steric graphs natively.",
        "pros": [
          "Pairs native 3D spatial blockade physics with digital active-site electronic refinement.",
          "$0.00 emulation ladder de-risks paid hardware spend prior to experimental testing.",
          "Targets high-priority carbapenem-resistant metallo-beta-lactamase AMR threats."
        ],
        "cons": [
          "Formidable classical spoilers (co-folding AI, enhanced MD, millisecond SciPy HiGHS MILP at small N).",
          "Must prove strict non-classical spatial entanglement gain beyond classical MILP to clear Gate G4."
        ],
        "strongest_classical_spoiler": "3D Co-Folding AI / Enhanced Molecular Dynamics / Millisecond SciPy HiGHS MILP",
        "evidence_readiness_0_5": 3,
        "blue_ocean_level": "High",
        "unconditional_bqp_advantage": false,
        "phi_present": false,
        "dcb0129_hazards_open": 6
      },
      "status": "DISPATCHED_AND_VERIFIED",
      "mw_receipt_sha256": "bf392ded0f31fbb66dde80885aae59039550cd5d81a808717fbe2312700df2e5",
      "gate_g4_verdict": "GATE_G4_CLASSICAL_MILP_WINS_AT_N10_EXACT_MATCH",
      "headline_result": "10-node 3D NDM-1 pocket (8 steric edges): Rydberg MWIS=10.384 == SciPy HiGHS MILP=10.384 -> Honest Gate G4: classical MILP wins at N=10.",
      "qpu_qubits_used": 10,
      "metrics": {
        "n_pocket_nodes": 10,
        "n_steric_blockade_edges": 8,
        "rydberg_exact_mwis_obj": 10.3839,
        "classical_milp_mwis_obj": 10.3839,
        "classical_milp_ms": 6.17,
        "exact_match_within_1e6": true
      },
      "canonical_ir": "Pulser"
    },
    {
      "meta": {
        "recipe_id": "R10",
        "rank": 10,
        "title": "Closed-Loop 'Quantum-in-the-Loop' Rare-Disease Protein-Allostery World Model",
        "horizon": "2031-2035+ (Blue-Ocean FTQC)",
        "nhs_domain": "Rare Genetic Enzymopathies & Neurodegenerative Metalloprotein Allostery",
        "delivery_tier": "National Genomic Discovery Consortium / Long-Horizon Translational Science",
        "architecture_bom": [
          "Multifidelity Classical Surrogate World Model",
          "Active-Learning Uncertainty Oracle",
          "FTQC Active-Site Oracle",
          "Zero-PHI SDE Governance"
        ],
        "blind_spots_neutralized": "Prevents wasting scarce FTQC shots on routine conformations by querying quantum oracles strictly on high-epistemic-uncertainty multireference transition states.",
        "pros": [
          "Cuts expensive oracle queries dramatically via classical uncertainty-guided active learning.",
          "Cleanly separates classical Wire.C foundation models from targeted Wire.Q physics queries.",
          "Zero-PHI protein-level discovery architecture with full auditability."
        ],
        "cons": [
          "Longest translation horizon (2031-2035+); classical multifidelity DFT+MLIP surrogates are rapidly improving.",
          "Requires strict calibration to ensure classical surrogate blind spots do not miss true multireference barriers."
        ],
        "strongest_classical_spoiler": "Classical Multifidelity DFT + Coupled-Cluster + Active-Learning MLIP Surrogates",
        "evidence_readiness_0_5": 2,
        "blue_ocean_level": "Blue Ocean",
        "unconditional_bqp_advantage": false,
        "phi_present": false,
        "dcb0129_hazards_open": 6
      },
      "status": "DISPATCHED_AND_VERIFIED",
      "mw_receipt_sha256": "5d214ebbf88fcefbcd2a00b4116b0d99c39f0abe0d623bc577eb1c88f51d4c55",
      "gate_g4_verdict": "GATE_G4_BLUE_OCEAN_WORLD_MODEL_CLASSICAL_MLIP_BASELINE",
      "headline_result": "Multifidelity World Model: querying top 20/200 states captured 34.0% of epistemic uncertainty (3.40x over uniform).",
      "qpu_qubits_used": 12,
      "metrics": {
        "candidate_conformations": 200,
        "active_learning_oracle_queries": 20,
        "epistemic_uncertainty_captured_pct": 34.05,
        "gain_over_uniform_querying_x": 3.4
      },
      "canonical_ir": "QREF 0.11"
    }
  ],
  "recipes_suite_sha256": "9f23d97de02e54e57d059f865a5e533db50b70cb6cbe588dfa97944c65e7e637",
  "skqd_summary": {
    "localized": {
      "regime_name": "Coherent_Interference_Sparse_64d",
      "hilbert_dim": 64,
      "subspace_budget_m": 14,
      "krylov_order_k": 14,
      "shots_per_krylov": 250,
      "exact_ground_energy": -5.718141,
      "initial_reference_energy": -4.3,
      "initial_ground_overlap_sq": 0.015353,
      "skqd_energy": -5.2803,
      "skqd_abs_error": 0.437841,
      "skqd_subspace_dim": 14,
      "skqd_variational_certified": true,
      "truncated_power_energy": -4.415944,
      "truncated_power_abs_error": 1.302197,
      "truncated_power_subspace_dim": 14,
      "uniform_control_energy": -4.34288,
      "uniform_control_abs_error": 1.375261,
      "skqd_error_reduction_vs_truncated_power_x": 2.97,
      "skqd_beats_truncated_power": true,
      "skqd_beats_uniform_control": true,
      "zero_confounding_identical_subspace_eval": true,
      "sparsity_audit": {
        "hilbert_dim": 64,
        "inverse_participation_ratio": 4.9969,
        "effective_support_fraction": 0.0781,
        "l1_over_l2_norm": 3.5796,
        "top_k_95pct_mass": 16,
        "top_k_99pct_mass": 27,
        "satisfies_skqd_sparsity_precondition": true
      },
      "verdict": "SKQD_CERTIFIED_VARIATIONAL_WIN_OVER_TRUNCATED_POWER_AND_UNIFORM",
      "result_sha256": "7eb25fcf0f2d4b63b9ce1f644f618ce9522329130033ae73ac19d266d7fe4c5d"
    },
    "delocalized": {
      "regime_name": "Delocalized_Dense_NegativeControl_64d",
      "hilbert_dim": 64,
      "subspace_budget_m": 14,
      "krylov_order_k": 12,
      "shots_per_krylov": 250,
      "exact_ground_energy": -3.0,
      "initial_reference_energy": 0.083958,
      "initial_ground_overlap_sq": 0.001805,
      "skqd_energy": -1.407875,
      "skqd_abs_error": 1.592125,
      "skqd_subspace_dim": 14,
      "skqd_variational_certified": true,
      "truncated_power_energy": -1.914691,
      "truncated_power_abs_error": 1.085309,
      "truncated_power_subspace_dim": 14,
      "uniform_control_energy": -1.521325,
      "uniform_control_abs_error": 1.478675,
      "skqd_error_reduction_vs_truncated_power_x": 0.68,
      "skqd_beats_truncated_power": false,
      "skqd_beats_uniform_control": false,
      "zero_confounding_identical_subspace_eval": true,
      "sparsity_audit": {
        "hilbert_dim": 64,
        "inverse_participation_ratio": 18.4514,
        "effective_support_fraction": 0.2883,
        "l1_over_l2_norm": 6.0986,
        "top_k_95pct_mass": 33,
        "top_k_99pct_mass": 47,
        "satisfies_skqd_sparsity_precondition": false
      },
      "verdict": "NEGATIVE_CONTROL_SPARSITY_PRECONDITION_FAILED_NO_SKQD_ADVANTAGE",
      "result_sha256": "8245bf57ce812ed632771a9da71e31aed5bd7b72abe61d3bd6bdf554d6c93eb3"
    },
    "suite_sha256": "7a6f0ff132b19097bc784d44ceca4012538f44b0139f3c7ce14ce949ba12073e"
  },
  "snomed_presets": {
    "gp_smr_pgx": {
      "spec": {
        "valueset_id": "cq-nhs-gp-smr-pgx",
        "title": "Primary Care GP & PCN Structured Medication Review: Clopidogrel (CYP2C19) & Statin (SLCO1B1) PGx",
        "clinical_domain": "NHS General Practice, Primary Care Networks (PCNs) & Community Pharmacy Medication Reviews",
        "host_trust": "NHS GP Practice / Primary Care Network (PCN) / Community Pharmacy",
        "ecl_expression": "<<182836005 OR <<386952008 OR <<387584000 OR <<373444002 OR <<266257000",
        "dm_plus_d_notes": "Resolve UK dm+d VTM/VMP/AMP medicinal product codes for clopidogrel & statins via ontology.nhs.uk; NICE DG59 CYP2C19 guidance applies under GP/pharmacist authority.",
        "concepts": [
          {
            "code": "182836005",
            "display": "Review of medication",
            "semantic_tag": "procedure",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "386952008",
            "display": "Clopidogrel",
            "semantic_tag": "substance",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "387584000",
            "display": "Simvastatin",
            "semantic_tag": "substance",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "373444002",
            "display": "Atorvastatin",
            "semantic_tag": "substance",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "266257000",
            "display": "Transient cerebral ischemia",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          }
        ],
        "trust_service_scope": {
          "host_trust": "NHS GP Practice / Primary Care Network (PCN) / Community Pharmacy",
          "local_trust_service_active": true,
          "excluded_procedures": [],
          "verdict": "ACTIVE_LOCAL_NHS_TRUST_SERVICE",
          "rationale": "All referenced SNOMED CT clinical concepts align with active local Trust / ICB pathways."
        },
        "licence_notice": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "valueset_sha256": "1338f3615cd2a29e387c1253bbc2b26e7d93632d530e656bc6ba19e613f3456e"
      },
      "sql": "-- Clinical Quantum v0.3.0 Five-Safes Aggregate Cohort Feasibility Query (cq-nhs-gp-smr-pgx)\n-- Host Trust Service Scope: ACTIVE at NHS GP Practice / Primary Care Network (PCN) / Community Pharmacy\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): <<182836005 OR <<386952008 OR <<387584000 OR <<373444002 OR <<266257000\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('182836005', '386952008', '387584000', '373444002', '266257000')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-nhs-gp-smr-pgx",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-nhs-gp-smr-pgx",
        "version": "0.3.0",
        "name": "cq_nhs_gp_smr_pgx",
        "title": "Primary Care GP & PCN Structured Medication Review: Clopidogrel (CYP2C19) & Statin (SLCO1B1) PGx",
        "status": "draft",
        "experimental": true,
        "publisher": "Clinical Quantum Reference Blueprint (Apache-2.0)",
        "description": "Zero-PHI UK Core SNOMED CT ValueSet for NHS General Practice, Primary Care Networks (PCNs) & Community Pharmacy Medication Reviews. Wire.C classical cohort feasibility only; ECL: <<182836005 OR <<386952008 OR <<387584000 OR <<373444002 OR <<266257000",
        "copyright": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "compose": {
          "include": [
            {
              "system": "http://snomed.info/sct",
              "concept": [
                {
                  "code": "182836005",
                  "display": "Review of medication"
                },
                {
                  "code": "386952008",
                  "display": "Clopidogrel"
                },
                {
                  "code": "387584000",
                  "display": "Simvastatin"
                },
                {
                  "code": "373444002",
                  "display": "Atorvastatin"
                },
                {
                  "code": "266257000",
                  "display": "Transient cerebral ischemia"
                }
              ]
            }
          ]
        },
        "extension": [
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/snomed-ecl",
            "valueString": "<<182836005 OR <<386952008 OR <<387584000 OR <<373444002 OR <<266257000"
          },
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/local-trust-service-active",
            "valueBoolean": true
          }
        ],
        "id_sha256": "f2886b4beae2f533"
      }
    },
    "gp_urgent_triage_amr_memory": {
      "spec": {
        "valueset_id": "cq-nhs-gp-urgent-triage",
        "title": "Primary Care GP & Community Pharmacy Triage: Point-of-Care Sepsis/AMR & Memory Clinic Sensing",
        "clinical_domain": "NHS General Practice, Community Pharmacies & Community Diagnostic Centres (CDCs)",
        "host_trust": "NHS GP Practice / Primary Care Network (PCN) / Community Pharmacy",
        "ecl_expression": "<<91302008 OR <<409793007 OR <<52448006 OR <<38341003 OR <<44054006",
        "dm_plus_d_notes": "Supports Wire.C primary care cohort sizing for Day-1 point-of-care FND rapid infection LFTs and OPM-MEG memory triage.",
        "concepts": [
          {
            "code": "91302008",
            "display": "Sepsis",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "409793007",
            "display": "Resistant bacteria",
            "semantic_tag": "organism",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "52448006",
            "display": "Dementia",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "38341003",
            "display": "Hypertensive disorder",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "44054006",
            "display": "Type 2 diabetes mellitus",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          }
        ],
        "trust_service_scope": {
          "host_trust": "NHS GP Practice / Primary Care Network (PCN) / Community Pharmacy",
          "local_trust_service_active": true,
          "excluded_procedures": [],
          "verdict": "ACTIVE_LOCAL_NHS_TRUST_SERVICE",
          "rationale": "All referenced SNOMED CT clinical concepts align with active local Trust / ICB pathways."
        },
        "licence_notice": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "valueset_sha256": "2c1a9a0ce8ac9f71125655ff18ad5652d7e66aba1ebd155c936cdbc44a2491ae"
      },
      "sql": "-- Clinical Quantum v0.3.0 Five-Safes Aggregate Cohort Feasibility Query (cq-nhs-gp-urgent-triage)\n-- Host Trust Service Scope: ACTIVE at NHS GP Practice / Primary Care Network (PCN) / Community Pharmacy\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): <<91302008 OR <<409793007 OR <<52448006 OR <<38341003 OR <<44054006\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('91302008', '409793007', '52448006', '38341003', '44054006')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-nhs-gp-urgent-triage",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-nhs-gp-urgent-triage",
        "version": "0.3.0",
        "name": "cq_nhs_gp_urgent_triage",
        "title": "Primary Care GP & Community Pharmacy Triage: Point-of-Care Sepsis/AMR & Memory Clinic Sensing",
        "status": "draft",
        "experimental": true,
        "publisher": "Clinical Quantum Reference Blueprint (Apache-2.0)",
        "description": "Zero-PHI UK Core SNOMED CT ValueSet for NHS General Practice, Community Pharmacies & Community Diagnostic Centres (CDCs). Wire.C classical cohort feasibility only; ECL: <<91302008 OR <<409793007 OR <<52448006 OR <<38341003 OR <<44054006",
        "copyright": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "compose": {
          "include": [
            {
              "system": "http://snomed.info/sct",
              "concept": [
                {
                  "code": "91302008",
                  "display": "Sepsis"
                },
                {
                  "code": "409793007",
                  "display": "Resistant bacteria"
                },
                {
                  "code": "52448006",
                  "display": "Dementia"
                },
                {
                  "code": "38341003",
                  "display": "Hypertensive disorder"
                },
                {
                  "code": "44054006",
                  "display": "Type 2 diabetes mellitus"
                }
              ]
            }
          ]
        },
        "extension": [
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/snomed-ecl",
            "valueString": "<<91302008 OR <<409793007 OR <<52448006 OR <<38341003 OR <<44054006"
          },
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/local-trust-service-active",
            "valueBoolean": true
          }
        ],
        "id_sha256": "bb862cef92588829"
      }
    },
    "oncology_psychosis_pgx": {
      "spec": {
        "valueset_id": "cq-nhs-oncology-psychosis-pgx",
        "title": "NHS Oncology Chemotherapy (DPYD/5-FU) & Mental Health Pharmacogenomics",
        "clinical_domain": "NHS Solid-Tumour Oncology & Antipsychotic Pharmacogenomics",
        "host_trust": "GP Practice / PCN / NHS Foundation Trust / ICB (Template)",
        "ecl_expression": "(<<363346000 OR <<58214004 OR <<69322001) AND (<<387172005 OR <<386906001 OR <<386840002)",
        "dm_plus_d_notes": "Resolve UK dm+d VTM/VMP/AMP children for fluorouracil, capecitabine & antipsychotics via ontology.nhs.uk.",
        "concepts": [
          {
            "code": "363346000",
            "display": "Malignant neoplastic disease",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "387172005",
            "display": "Fluorouracil",
            "semantic_tag": "substance",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "386906001",
            "display": "Capecitabine",
            "semantic_tag": "substance",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "58214004",
            "display": "Schizophrenia",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "69322001",
            "display": "Psychotic disorder",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "386840002",
            "display": "Risperidone",
            "semantic_tag": "substance",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          }
        ],
        "trust_service_scope": {
          "host_trust": "GP Practice / PCN / NHS Foundation Trust / ICB (Template)",
          "local_trust_service_active": true,
          "excluded_procedures": [],
          "verdict": "ACTIVE_LOCAL_NHS_TRUST_SERVICE",
          "rationale": "All referenced SNOMED CT clinical concepts align with active local Trust / ICB pathways."
        },
        "licence_notice": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "valueset_sha256": "6909f9edc86f1e791f6d4558bed854b076745bb542230f9afb8b25df2f47c35c"
      },
      "sql": "-- Clinical Quantum v0.3.0 Five-Safes Aggregate Cohort Feasibility Query (cq-nhs-oncology-psychosis-pgx)\n-- Host Trust Service Scope: ACTIVE at GP Practice / PCN / NHS Foundation Trust / ICB (Template)\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): (<<363346000 OR <<58214004 OR <<69322001) AND (<<387172005 OR <<386906001 OR <<386840002)\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('363346000', '387172005', '386906001', '58214004', '69322001', '386840002')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-nhs-oncology-psychosis-pgx",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-nhs-oncology-psychosis-pgx",
        "version": "0.3.0",
        "name": "cq_nhs_oncology_psychosis_pgx",
        "title": "NHS Oncology Chemotherapy (DPYD/5-FU) & Mental Health Pharmacogenomics",
        "status": "draft",
        "experimental": true,
        "publisher": "Clinical Quantum Reference Blueprint (Apache-2.0)",
        "description": "Zero-PHI UK Core SNOMED CT ValueSet for NHS Solid-Tumour Oncology & Antipsychotic Pharmacogenomics. Wire.C classical cohort feasibility only; ECL: (<<363346000 OR <<58214004 OR <<69322001) AND (<<387172005 OR <<386906001 OR <<386840002)",
        "copyright": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "compose": {
          "include": [
            {
              "system": "http://snomed.info/sct",
              "concept": [
                {
                  "code": "363346000",
                  "display": "Malignant neoplastic disease"
                },
                {
                  "code": "387172005",
                  "display": "Fluorouracil"
                },
                {
                  "code": "386906001",
                  "display": "Capecitabine"
                },
                {
                  "code": "58214004",
                  "display": "Schizophrenia"
                },
                {
                  "code": "69322001",
                  "display": "Psychotic disorder"
                },
                {
                  "code": "386840002",
                  "display": "Risperidone"
                }
              ]
            }
          ]
        },
        "extension": [
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/snomed-ecl",
            "valueString": "(<<363346000 OR <<58214004 OR <<69322001) AND (<<387172005 OR <<386906001 OR <<386840002)"
          },
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/local-trust-service-active",
            "valueBoolean": true
          }
        ],
        "id_sha256": "5a622f0dd220f7f3"
      }
    },
    "cardiac_neuro_opm": {
      "spec": {
        "valueset_id": "cq-nhs-cardiac-neuro-opm",
        "title": "NHS Cryo-Free Cardiac OPM-MCG & Memory-Clinic OPM-MEG Quantum Sensing",
        "clinical_domain": "NHS Cardiology (Ischemia/Stent) & Early Dementia Quantum Magnetometry",
        "host_trust": "GP Practice / PCN / NHS Foundation Trust / ICB (Template)",
        "ecl_expression": "<<414545008 OR <<705643001 OR <<26929004",
        "dm_plus_d_notes": "",
        "concepts": [
          {
            "code": "414545008",
            "display": "Ischemic heart disease",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "705643001",
            "display": "Coronary artery stent",
            "semantic_tag": "physical object",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "26929004",
            "display": "Alzheimer's disease",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          }
        ],
        "trust_service_scope": {
          "host_trust": "GP Practice / PCN / NHS Foundation Trust / ICB (Template)",
          "local_trust_service_active": true,
          "excluded_procedures": [],
          "verdict": "ACTIVE_LOCAL_NHS_TRUST_SERVICE",
          "rationale": "All referenced SNOMED CT clinical concepts align with active local Trust / ICB pathways."
        },
        "licence_notice": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "valueset_sha256": "909b9c1059428753a4132a136db4e84625ccc0c7e2ba5a56843610f74d412ee5"
      },
      "sql": "-- Clinical Quantum v0.3.0 Five-Safes Aggregate Cohort Feasibility Query (cq-nhs-cardiac-neuro-opm)\n-- Host Trust Service Scope: ACTIVE at GP Practice / PCN / NHS Foundation Trust / ICB (Template)\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): <<414545008 OR <<705643001 OR <<26929004\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('414545008', '705643001', '26929004')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-nhs-cardiac-neuro-opm",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-nhs-cardiac-neuro-opm",
        "version": "0.3.0",
        "name": "cq_nhs_cardiac_neuro_opm",
        "title": "NHS Cryo-Free Cardiac OPM-MCG & Memory-Clinic OPM-MEG Quantum Sensing",
        "status": "draft",
        "experimental": true,
        "publisher": "Clinical Quantum Reference Blueprint (Apache-2.0)",
        "description": "Zero-PHI UK Core SNOMED CT ValueSet for NHS Cardiology (Ischemia/Stent) & Early Dementia Quantum Magnetometry. Wire.C classical cohort feasibility only; ECL: <<414545008 OR <<705643001 OR <<26929004",
        "copyright": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "compose": {
          "include": [
            {
              "system": "http://snomed.info/sct",
              "concept": [
                {
                  "code": "414545008",
                  "display": "Ischemic heart disease"
                },
                {
                  "code": "705643001",
                  "display": "Coronary artery stent"
                },
                {
                  "code": "26929004",
                  "display": "Alzheimer's disease"
                }
              ]
            }
          ]
        },
        "extension": [
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/snomed-ecl",
            "valueString": "<<414545008 OR <<705643001 OR <<26929004"
          },
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/local-trust-service-active",
            "valueBoolean": true
          }
        ],
        "id_sha256": "05442eb58213c47c"
      }
    },
    "amr_metalloenzyme": {
      "spec": {
        "valueset_id": "cq-nhs-amr-metalloenzyme",
        "title": "NHS Antimicrobial Resistance: Carbapenemase Metalloenzyme (NDM-1 / Sepsis)",
        "clinical_domain": "NHS Antimicrobial Stewardship & Carbapenem-Resistant Infections",
        "host_trust": "GP Practice / PCN / NHS Foundation Trust / ICB (Template)",
        "ecl_expression": "<<707497007 OR <<712662001 OR <<91302008",
        "dm_plus_d_notes": "",
        "concepts": [
          {
            "code": "707497007",
            "display": "Carbapenem-resistant bacteria",
            "semantic_tag": "organism",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "712662001",
            "display": "Carbapenem resistant Enterobacteriaceae",
            "semantic_tag": "organism",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "91302008",
            "display": "Sepsis",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          }
        ],
        "trust_service_scope": {
          "host_trust": "GP Practice / PCN / NHS Foundation Trust / ICB (Template)",
          "local_trust_service_active": true,
          "excluded_procedures": [],
          "verdict": "ACTIVE_LOCAL_NHS_TRUST_SERVICE",
          "rationale": "All referenced SNOMED CT clinical concepts align with active local Trust / ICB pathways."
        },
        "licence_notice": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "valueset_sha256": "3705c821f2214fbdc741fa0b55759ae4ec46f2fe8449c45ecc9401ac3c03292b"
      },
      "sql": "-- Clinical Quantum v0.3.0 Five-Safes Aggregate Cohort Feasibility Query (cq-nhs-amr-metalloenzyme)\n-- Host Trust Service Scope: ACTIVE at GP Practice / PCN / NHS Foundation Trust / ICB (Template)\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): <<707497007 OR <<712662001 OR <<91302008\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('707497007', '712662001', '91302008')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-nhs-amr-metalloenzyme",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-nhs-amr-metalloenzyme",
        "version": "0.3.0",
        "name": "cq_nhs_amr_metalloenzyme",
        "title": "NHS Antimicrobial Resistance: Carbapenemase Metalloenzyme (NDM-1 / Sepsis)",
        "status": "draft",
        "experimental": true,
        "publisher": "Clinical Quantum Reference Blueprint (Apache-2.0)",
        "description": "Zero-PHI UK Core SNOMED CT ValueSet for NHS Antimicrobial Stewardship & Carbapenem-Resistant Infections. Wire.C classical cohort feasibility only; ECL: <<707497007 OR <<712662001 OR <<91302008",
        "copyright": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "compose": {
          "include": [
            {
              "system": "http://snomed.info/sct",
              "concept": [
                {
                  "code": "707497007",
                  "display": "Carbapenem-resistant bacteria"
                },
                {
                  "code": "712662001",
                  "display": "Carbapenem resistant Enterobacteriaceae"
                },
                {
                  "code": "91302008",
                  "display": "Sepsis"
                }
              ]
            }
          ]
        },
        "extension": [
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/snomed-ecl",
            "valueString": "<<707497007 OR <<712662001 OR <<91302008"
          },
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/local-trust-service-active",
            "valueBoolean": true
          }
        ],
        "id_sha256": "3c3aff9e05382827"
      }
    },
    "cyp2c9_warfarin_pgx": {
      "spec": {
        "valueset_id": "cq-nhs-cyp2c9-warfarin-pgx",
        "title": "NHS Anticoagulation Pharmacogenomics: CYP2C9 Warfarin Metabolism & Bleeding Risk",
        "clinical_domain": "NHS Anticoagulation Clinics, Atrial Fibrillation & Clinical Pharmacy",
        "host_trust": "GP Practice / PCN / NHS Foundation Trust / ICB (Template)",
        "ecl_expression": "<<372756006 OR <<47546008 OR <<182764009 OR <<49436004",
        "dm_plus_d_notes": "Resolve UK dm+d warfarin tablet strengths via ontology.nhs.uk; dosing strictly under clinician authority.",
        "concepts": [
          {
            "code": "372756006",
            "display": "Warfarin",
            "semantic_tag": "substance",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "47546008",
            "display": "Warfarin overdosage",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "182764009",
            "display": "Anticoagulant therapy",
            "semantic_tag": "procedure",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "165581004",
            "display": "International normalized ratio",
            "semantic_tag": "observable entity",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "49436004",
            "display": "Atrial fibrillation",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "424446007",
            "display": "Cytochrome p450 enzyme",
            "semantic_tag": "substance",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          }
        ],
        "trust_service_scope": {
          "host_trust": "GP Practice / PCN / NHS Foundation Trust / ICB (Template)",
          "local_trust_service_active": true,
          "excluded_procedures": [],
          "verdict": "ACTIVE_LOCAL_NHS_TRUST_SERVICE",
          "rationale": "All referenced SNOMED CT clinical concepts align with active local Trust / ICB pathways."
        },
        "licence_notice": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "valueset_sha256": "0759e8cc24e4d965969aa907855a2e06cc5dde1942a7dd68a043fa9630d225f9"
      },
      "sql": "-- Clinical Quantum v0.3.0 Five-Safes Aggregate Cohort Feasibility Query (cq-nhs-cyp2c9-warfarin-pgx)\n-- Host Trust Service Scope: ACTIVE at GP Practice / PCN / NHS Foundation Trust / ICB (Template)\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): <<372756006 OR <<47546008 OR <<182764009 OR <<49436004\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('372756006', '47546008', '182764009', '165581004', '49436004', '424446007')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-nhs-cyp2c9-warfarin-pgx",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-nhs-cyp2c9-warfarin-pgx",
        "version": "0.3.0",
        "name": "cq_nhs_cyp2c9_warfarin_pgx",
        "title": "NHS Anticoagulation Pharmacogenomics: CYP2C9 Warfarin Metabolism & Bleeding Risk",
        "status": "draft",
        "experimental": true,
        "publisher": "Clinical Quantum Reference Blueprint (Apache-2.0)",
        "description": "Zero-PHI UK Core SNOMED CT ValueSet for NHS Anticoagulation Clinics, Atrial Fibrillation & Clinical Pharmacy. Wire.C classical cohort feasibility only; ECL: <<372756006 OR <<47546008 OR <<182764009 OR <<49436004",
        "copyright": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "compose": {
          "include": [
            {
              "system": "http://snomed.info/sct",
              "concept": [
                {
                  "code": "372756006",
                  "display": "Warfarin"
                },
                {
                  "code": "47546008",
                  "display": "Warfarin overdosage"
                },
                {
                  "code": "182764009",
                  "display": "Anticoagulant therapy"
                },
                {
                  "code": "165581004",
                  "display": "International normalized ratio"
                },
                {
                  "code": "49436004",
                  "display": "Atrial fibrillation"
                },
                {
                  "code": "424446007",
                  "display": "Cytochrome p450 enzyme"
                }
              ]
            }
          ]
        },
        "extension": [
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/snomed-ecl",
            "valueString": "<<372756006 OR <<47546008 OR <<182764009 OR <<49436004"
          },
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/local-trust-service-active",
            "valueBoolean": true
          }
        ],
        "id_sha256": "6fc58699f8e5d5c7"
      }
    },
    "covalent_warhead_oncology": {
      "spec": {
        "valueset_id": "cq-nhs-covalent-warhead-oncology",
        "title": "NHS Precision Oncology: Covalent Inhibitor Warhead Glutathione Reactivity",
        "clinical_domain": "NHS Precision Oncology (EGFR/KRAS/BTK Targeted Covalent Inhibitors)",
        "host_trust": "GP Practice / PCN / NHS Foundation Trust / ICB (Template)",
        "ecl_expression": "<<55477000 OR <<254637007 OR <<426964009",
        "dm_plus_d_notes": "",
        "concepts": [
          {
            "code": "55477000",
            "display": "Glutathione",
            "semantic_tag": "substance",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "254637007",
            "display": "Non-small cell lung cancer",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "426964009",
            "display": "Epidermal growth factor receptor positive non-small cell lung cancer",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          }
        ],
        "trust_service_scope": {
          "host_trust": "GP Practice / PCN / NHS Foundation Trust / ICB (Template)",
          "local_trust_service_active": true,
          "excluded_procedures": [],
          "verdict": "ACTIVE_LOCAL_NHS_TRUST_SERVICE",
          "rationale": "All referenced SNOMED CT clinical concepts align with active local Trust / ICB pathways."
        },
        "licence_notice": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "valueset_sha256": "542cb9c719558f371ccb833c2cee025fff95a36f84efd1062ba80e5f9124a6e6"
      },
      "sql": "-- Clinical Quantum v0.3.0 Five-Safes Aggregate Cohort Feasibility Query (cq-nhs-covalent-warhead-oncology)\n-- Host Trust Service Scope: ACTIVE at GP Practice / PCN / NHS Foundation Trust / ICB (Template)\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): <<55477000 OR <<254637007 OR <<426964009\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('55477000', '254637007', '426964009')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-nhs-covalent-warhead-oncology",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-nhs-covalent-warhead-oncology",
        "version": "0.3.0",
        "name": "cq_nhs_covalent_warhead_oncology",
        "title": "NHS Precision Oncology: Covalent Inhibitor Warhead Glutathione Reactivity",
        "status": "draft",
        "experimental": true,
        "publisher": "Clinical Quantum Reference Blueprint (Apache-2.0)",
        "description": "Zero-PHI UK Core SNOMED CT ValueSet for NHS Precision Oncology (EGFR/KRAS/BTK Targeted Covalent Inhibitors). Wire.C classical cohort feasibility only; ECL: <<55477000 OR <<254637007 OR <<426964009",
        "copyright": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "compose": {
          "include": [
            {
              "system": "http://snomed.info/sct",
              "concept": [
                {
                  "code": "55477000",
                  "display": "Glutathione"
                },
                {
                  "code": "254637007",
                  "display": "Non-small cell lung cancer"
                },
                {
                  "code": "426964009",
                  "display": "Epidermal growth factor receptor positive non-small cell lung cancer"
                }
              ]
            }
          ]
        },
        "extension": [
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/snomed-ecl",
            "valueString": "<<55477000 OR <<254637007 OR <<426964009"
          },
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/local-trust-service-active",
            "valueBoolean": true
          }
        ],
        "id_sha256": "5a9086c40c79155e"
      }
    },
    "glioma_external_ref": {
      "spec": {
        "valueset_id": "cq-ref-idh1-glioma-external",
        "title": "External Zero-PHI Reference: IDH-Mutant Glioma (Trust Service Scope Gate Example)",
        "clinical_domain": "External Tertiary Neuro-Oncology Reference (Non-Neurosurgical Host Trust Example)",
        "host_trust": "GP Practice / PCN / NHS Foundation Trust / ICB (Template)",
        "ecl_expression": "<<115240006 OR <<25353009",
        "dm_plus_d_notes": "",
        "concepts": [
          {
            "code": "115240006",
            "display": "Glioma",
            "semantic_tag": "disorder",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          },
          {
            "code": "25353009",
            "display": "Craniotomy",
            "semantic_tag": "procedure",
            "verified_source": "tx.fhir.org/r4 (SNOMED CT International Edition)"
          }
        ],
        "trust_service_scope": {
          "host_trust": "GP Practice / PCN / NHS Foundation Trust / ICB (Template)",
          "local_trust_service_active": false,
          "excluded_procedures": [
            "25353009 (Craniotomy)"
          ],
          "verdict": "EXCLUDED_NOT_DELIVERED_AT_HOST_TRUST",
          "rationale": "Example Trust Service Scope Gate: craniotomy (SCTID 25353009) is not commissioned at a district general hospital without neurosurgery; retained strictly as an external zero-PHI RCSB PDB benchmark."
        },
        "licence_notice": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "valueset_sha256": "5e9e56c59a5a328f43474499d974b056c1b04bb183547679abaa69ccc3d87f73"
      },
      "sql": "-- Clinical Quantum v0.3.0 Five-Safes Aggregate Cohort Feasibility Query (cq-ref-idh1-glioma-external)\n-- WARNING: EXCLUDED FROM LOCAL HOST TRUST (GP Practice / PCN / NHS Foundation Trust / ICB (Template)): Example Trust Service Scope Gate: craniotomy (SCTID 25353009) is not commissioned at a district general hospital without neurosurgery; retained strictly as an external zero-PHI RCSB PDB benchmark.\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): <<115240006 OR <<25353009\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('115240006', '25353009')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-ref-idh1-glioma-external",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-ref-idh1-glioma-external",
        "version": "0.3.0",
        "name": "cq_ref_idh1_glioma_external",
        "title": "External Zero-PHI Reference: IDH-Mutant Glioma (Trust Service Scope Gate Example)",
        "status": "draft",
        "experimental": true,
        "publisher": "Clinical Quantum Reference Blueprint (Apache-2.0)",
        "description": "Zero-PHI UK Core SNOMED CT ValueSet for External Tertiary Neuro-Oncology Reference (Non-Neurosurgical Host Trust Example). Wire.C classical cohort feasibility only; ECL: <<115240006 OR <<25353009",
        "copyright": "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence.",
        "compose": {
          "include": [
            {
              "system": "http://snomed.info/sct",
              "concept": [
                {
                  "code": "115240006",
                  "display": "Glioma"
                },
                {
                  "code": "25353009",
                  "display": "Craniotomy"
                }
              ]
            }
          ]
        },
        "extension": [
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/snomed-ecl",
            "valueString": "<<115240006 OR <<25353009"
          },
          {
            "url": "https://clinical-quantum.example.org/StructureDefinition/local-trust-service-active",
            "valueBoolean": false
          }
        ],
        "id_sha256": "eaffbd2d682eb7a4"
      }
    }
  },
  "care_setting_profiles": {
    "gp_practice_pcn": {
      "label": "GP Practice / Primary Care Network (PCN)",
      "default_org": "Example NHS GP Practice / Primary Care Network (PCN)",
      "cso_role": "ICB / PCN Clinical Safety Officer (DCB0129 / DCB0160) & Practice Caldicott Lead",
      "clinical_lead_role": "GP Partner (GMC) / PCN Lead Clinical Pharmacist (GPhC)"
    },
    "community_pharmacy": {
      "label": "Community Pharmacy / Clinical Pharmacy Service",
      "default_org": "Example NHS Community Pharmacy / PCN Pharmacy Hub",
      "cso_role": "Superintendent Pharmacist & ICB Clinical Safety Officer (DCB0129 / DCB0160)",
      "clinical_lead_role": "GPhC Responsible Pharmacist / Independent Prescriber"
    },
    "cdc": {
      "label": "Community Diagnostic Centre (CDC)",
      "default_org": "Example NHS Community Diagnostic Centre (CDC)",
      "cso_role": "Host Trust / ICB Clinical Safety Officer (DCB0129 / DCB0160)",
      "clinical_lead_role": "GMC Clinical Diagnostic Lead / Senior Clinical Scientist"
    },
    "acute_hospital_trust": {
      "label": "Acute NHS Foundation Trust / Hospital",
      "default_org": "Example NHS Foundation Trust / Hospital",
      "cso_role": "Trust Clinical Safety Officer (DCB0129 / DCB0160)",
      "clinical_lead_role": "GMC / GPhC Registered Hospital Clinical Lead"
    },
    "icb_sde": {
      "label": "Integrated Care Board (ICB) / NHS Secure Data Environment (SDE)",
      "default_org": "Example NHS Integrated Care Board (ICB) / SDE",
      "cso_role": "ICB Chief Clinical Information Officer (CCIO) & Clinical Safety Officer",
      "clinical_lead_role": "ICB Caldicott Guardian & GMC/GPhC Digital Lead"
    }
  },
  "csc_qt": {
    "url": "https://csc-qt.curistica.com/",
    "credit_notice": "Clinical Safety Case quality alignment inspired by Curistica's free, peer-reviewed Clinical Safety Case Quality Tool (CSC-QT: https://csc-qt.curistica.com/, 36 indicators across 5 DCB0129/DCB0160 domains). Clinical Quantum\u00ae is an independent open-source project and is not affiliated with or endorsed by Curistica.",
    "five_domains": [
      {
        "domain_id": "D1",
        "domain": "Scope & Context",
        "clinical_quantum_mapping": "Care-setting profile (GP Practice/PCN, Pharmacy, CDC, Hospital, ICB), WireRouter lane, SNOMED CT ValueSet & Trust Service Scope Gate."
      },
      {
        "domain_id": "D2",
        "domain": "Hazard Identification & Structure",
        "clinical_quantum_mapping": "6 core structured hazards (H-MEDQ-01..06) covering epistemic hype, simulation misuse, P09 QML routing, noise/abstention, PHI leaks & unsupervised clinical action."
      },
      {
        "domain_id": "D3",
        "domain": "Risk Assessment",
        "clinical_quantum_mapping": "Explicit initial & residual Likelihood x Severity matrices (all 6/6 strictly OPEN pending local CSO risk scoring)."
      },
      {
        "domain_id": "D4",
        "domain": "Controls & Evidence",
        "clinical_quantum_mapping": "Executable Python + Rust + 13 Lean 4 theorems, Gate G4 classical spoilers, MQT QCEC circuit equivalence, Dead-SDK quarantine & SHA-256 receipts."
      },
      {
        "domain_id": "D5",
        "domain": "Safety Argument",
        "clinical_quantum_mapping": "Hard locks (unconditional_bqp_advantage=False, simulation_only=True, phi_present=False, H-MEDQ-04 >= 25% retention) under mandatory GMC/GPhC/CSO sign-off."
      }
    ]
  },
  "dcb0129_hazards": [
    {
      "hazard_id": "H-MEDQ-01",
      "hazard_title": "Epistemic overclaim of unconditional quantum advantage without classical baselines",
      "clinical_cause": "Vendor or algorithm claims unconditional quantum speedup without benchmarking strong classical baselines (Gate G4).",
      "potential_harm": "Misallocation of NHS digital/clinical resources or premature reliance on unproven computational models.",
      "initial_likelihood": 4,
      "initial_severity": 3,
      "initial_risk_rating": 12,
      "implemented_controls": "Mandatory Gate G4 classical spoiler comparison (1D MPS/DMRG, Truncated Power, Pauli-DAOE, DFT/GPU) + unconditional_bqp_advantage=False hard lock.",
      "residual_likelihood": 2,
      "residual_severity": 2,
      "residual_risk_rating": 4,
      "status": "OPEN",
      "signoff_authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
    },
    {
      "hazard_id": "H-MEDQ-02",
      "hazard_title": "Simulation-only biophysical output misinterpreted as validated patient care advice",
      "clinical_cause": "In-silico molecular, NMR, or quantum-sensor simulation outputs treated as validated patient-facing diagnostic or prescribing advice.",
      "potential_harm": "Inappropriate clinical dosing, delayed standard-of-care pathway, or diagnostic error.",
      "initial_likelihood": 3,
      "initial_severity": 5,
      "initial_risk_rating": 15,
      "implemented_controls": "Hard simulation_only=True lock on all dossiers, rubric Problem & Value capped at 4/5 until wet-lab/HRA-IRAS validation, human GMC/GPhC gate.",
      "residual_likelihood": 1,
      "residual_severity": 4,
      "residual_risk_rating": 4,
      "status": "OPEN",
      "signoff_authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
    },
    {
      "hazard_id": "H-MEDQ-03",
      "hazard_title": "Classical-to-quantum routing error (P09 QRAM/EHR hype or Gate G4 bypass)",
      "clinical_cause": "Tabular GP (EMIS/SystmOne) or hospital EHR, FHIR, CT/PET imaging, or appointment/bed scheduling routed to noisy QML/QRAM instead of classical Wire.C infrastructure.",
      "potential_harm": "Degraded predictive accuracy vs classical GPU/MILP baselines and wasted primary or secondary care digital engineering time.",
      "initial_likelihood": 4,
      "initial_severity": 3,
      "initial_risk_rating": 12,
      "implemented_controls": "Deterministic SafeCQ P09 Anti-QRAM WireRouter + Compendium-24 (0/24 tabular EHR QML) auto-redirection to Wire.C.",
      "residual_likelihood": 1,
      "residual_severity": 2,
      "residual_risk_rating": 2,
      "status": "OPEN",
      "signoff_authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
    },
    {
      "hazard_id": "H-MEDQ-04",
      "hazard_title": "Hardware noise, shot-variance blow-up, or Maybe-Box post-selection collapse",
      "clinical_cause": "Two-qubit gate noise, non-Clifford shot-variance blow-up (||b||_1 > 2), or post-selection survival collapse (p_keep < 0.25).",
      "potential_harm": "Silent corruption of physical energy/barrier or spectroscopic estimates presented to clinicians.",
      "initial_likelihood": 4,
      "initial_severity": 4,
      "initial_risk_rating": 16,
      "implemented_controls": "ClinicalCommitGate automated vetoes (LKW ||b||_1 <= 2.0, 4t visibility >= 0.05, Maybe-Box p_keep >= 0.25) + upfront FinOps budget caps.",
      "residual_likelihood": 2,
      "residual_severity": 2,
      "residual_risk_rating": 4,
      "status": "OPEN",
      "signoff_authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
    },
    {
      "hazard_id": "H-MEDQ-05",
      "hazard_title": "Protected Health Information (PHI) or patient-identifiable data leakage",
      "clinical_cause": "Patient-identifiable data (NHS numbers, postcodes, names, raw EPR rows) accidentally pasted into external vendor/cloud compute pipelines.",
      "potential_harm": "UK GDPR / Data Protection Act 2018 breach, loss of patient trust, and ICO/Caldicott incident.",
      "initial_likelihood": 3,
      "initial_severity": 5,
      "initial_risk_rating": 15,
      "implemented_controls": "Zero-PHI ClinicianFirewall hard rejection + Five-Safes SDE aggregate-only SQL (n < 10 suppressed, nearest-5 rounded) + public RCSB PDB inputs only.",
      "residual_likelihood": 1,
      "residual_severity": 4,
      "residual_risk_rating": 4,
      "status": "OPEN",
      "signoff_authority": "NHS Trust Caldicott Guardian & CCIO"
    },
    {
      "hazard_id": "H-MEDQ-06",
      "hazard_title": "Unsupervised automated prescribing or diagnostic action without clinician sign-off",
      "clinical_cause": "Downstream workflow attempts autonomous prescribing, biopsy staging, or triage escalation without clinician verification.",
      "potential_harm": "Direct patient harm from unverified automated clinical intervention.",
      "initial_likelihood": 3,
      "initial_severity": 5,
      "initial_risk_rating": 15,
      "implemented_controls": "Human-in-the-loop authority strictly enforced; zero EHR write-back interfaces; all 6/6 DCB0129 hazards remain OPEN pending local CSO sign-off.",
      "residual_likelihood": 1,
      "residual_severity": 4,
      "residual_risk_rating": 4,
      "status": "OPEN",
      "signoff_authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
    }
  ]
};
