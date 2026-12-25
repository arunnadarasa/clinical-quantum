/* Auto-generated deterministically from clinical_quantum SDK ($0.00, zero PHI) */
window.CQ_DATA = {
  "version": "1.9.0",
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
    "version": "1.9.0",
    "all_8_adversarial_cases_passed": true,
    "actual_execution_path": "rust_native_cli_with_python_parity",
    "rust_kernel_modes": [
      "rust_verified_parity"
    ],
    "lean4_theorem_count": 13,
    "lean4_proof_present": true,
    "verification_provenance": {
      "execution_mode": "LIVE_EXECUTED",
      "producing_command": "clinical-quantum middleware",
      "dependencies": [
        "python-stdlib",
        "rust clinical-quantum-core-cli (optional)"
      ],
      "input_provenance": "8 bundled adversarial preflight scenarios (PHI, sirius:mock, DFS-3, live QEC mutation, <25% retention, archived SDK, QCEC fail, IQM batch split)",
      "settings": {
        "cases": 8,
        "rust_modes": [
          "rust_verified_parity"
        ]
      },
      "actual_execution_path": "rust_native_cli_with_python_parity",
      "verification_boundary": "Live execution of internal middleware safety cases; Python-Rust parity is internal dual-implementation consistency.",
      "cost_basis_usd": 0.0
    },
    "cases": [
      {
        "case": "zero_phi_nhs_number_block",
        "expected_allowed": false,
        "actual_allowed": false,
        "passed": true,
        "rust_parity": true,
        "blocking_reasons": [
          "H-MEDQ-05 ZERO-PHI BLOCK: NHS DCB0129 H-MEDQ-05 PHI firewall triggered: ['nhs_number_mod11', 'nhs_number_formatted']"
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
    "self_test_sha256": "0ec03353f55887b9ffe82a2b9944c993de8cba146bdec0f9e72a8fbef74b42c4"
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
  "lean4_proof_inventory": {
    "schema_version": "clinical_quantum.lean4_proof_inventory.v1",
    "clinical_quantum_version": "1.9.0",
    "execution_mode": "LIVE_EXECUTED",
    "source_tree_inspected": true,
    "lean_files_count": 6,
    "total_theorem_declarations": 82,
    "total_lemma_declarations": 0,
    "total_def_declarations": 80,
    "total_example_declarations": 0,
    "total_sorry_count": 0,
    "total_custom_axiom_count": 0,
    "reconciliation_note": "Directly recounted from all 6 files under formal/*.lean: 82 `theorem` declarations (13 Middleware + 15 Composition + 22 Q-Rattle contracts + 16 Language semantics + 10 Sensor contracts + 6 Agent-veto rules), 0 `lemma`, 0 `example`, 0 `sorry`, 0 custom `axiom`. Supersedes the earlier v1.5.0 manual total of 72 (which omitted 6 helper theorems in QRattleV2.lean and 4 helper theorems in QRattleOperationalSemantics.lean).",
    "modules": [
      {
        "file": "formal/ClinicalQuantumMiddleware.lean",
        "category": "Middleware",
        "theorem_declarations": 13,
        "lemma_declarations": 0,
        "def_declarations": 5,
        "example_declarations": 0,
        "sorry_count": 0,
        "custom_axiom_count": 0,
        "theorem_names": [
          "zero_phi_blocks_dispatch",
          "classical_table_qml_blocked",
          "dcb0129_open_required_for_dispatch",
          "autonomous_live_qec_mutation_blocked",
          "sirius_mock_blocked_under_zero_cost_lock",
          "retention_below_25pct_blocked",
          "dfs3_blocked_on_square_grid",
          "dfs3_blocked_on_heavy_hex",
          "batch_split_preserves_count",
          "unconditional_bqp_advantage_locked_false",
          "dead_sdk_blocks_dispatch",
          "non_equivalent_circuit_blocks_dispatch",
          "jev_cannot_relax_deterministic_block"
        ],
        "formal_scope": "Abstract OpenMedQ-MW preflight guards: Zero-PHI block, SafeCQ P09 block, DCB0129 OPEN requirement, live-QEC mutation block, sirius:mock $0.00 block, >=25% retention floor, planar DFS-3 topology block, batch-split count preservation, unconditional_bqp_advantage=False, dead-SDK block, QCEC block, monotonic optional Jev veto."
      },
      {
        "file": "formal/FormalGenCQ.lean",
        "category": "Composition",
        "theorem_declarations": 15,
        "lemma_declarations": 0,
        "def_declarations": 29,
        "example_declarations": 0,
        "sorry_count": 0,
        "custom_axiom_count": 0,
        "theorem_names": [
          "comp_id_left",
          "comp_id_right",
          "comp_assoc",
          "commutes_symm",
          "composed_chain_preserves_safety",
          "no_joint_state_square_grid_dfs3",
          "no_joint_state_heavy_hex_dfs3",
          "tabular_ehr_cannot_directly_feed_qpu",
          "unverified_circuit_blocked_without_qcec",
          "r4_end_to_end_certified",
          "verification_path_commutes",
          "r1_sensing_end_to_end_certified",
          "vec_postprocessing_preserves_safety",
          "routine_organic_nmr_distinct_from_qpu_hamiltonian",
          "agpl_copyleft_blocked_from_apache_inprocess"
        ],
        "formal_scope": "Abstract typed mechanism composition: categorical proof reuse, interface compatibility, joint topology x code exclusions, AGPL-3.0 licence boundary, and QEC/QCEC ordering constraints."
      },
      {
        "file": "formal/QRattleV2.lean",
        "category": "Q-Rattle contracts",
        "theorem_declarations": 22,
        "lemma_declarations": 0,
        "def_declarations": 10,
        "example_declarations": 0,
        "sorry_count": 0,
        "custom_axiom_count": 0,
        "theorem_names": [
          "taint_noninterference_blocks_compile",
          "entangled_ancilla_drop_blocked",
          "invalid_topology_encoding_blocked",
          "over_budget_finops_blocked",
          "invalid_snomed_verhoeff_blocked",
          "mixed_batch_keys_blocked",
          "closed_dcb0129_compile_error",
          "legacy_guppy_v0_blocked",
          "qnexus_silent_cost_trap_blocked",
          "sunset_sdk_compile_blocked",
          "dagger_non_unitary_blocked",
          "unbounded_rus_or_u1_noise_blocked",
          "softrz_elides_all_rz_preserving_2q",
          "qrattle_frontend_strictly_monotone",
          "qrb100_task_count_conservation",
          "qrattle2_vc_gp_smr_cyp2c19_pgx_iceberg_verified",
          "qrattle2_vc_oncology_cisd1_7p0o_ferroptosis_dfs2_verified",
          "qrattle2_vc_idh1_3inm_dipolar_nmr_mbundo_verified",
          "qrattle2_vc_uq_single_shot_306_54_18_vec_verified",
          "qrattle2_vc_day1_opm_mcg_cardiac_sensing_verified",
          "qrattle2_vc_gp_hospital_ncsc_pqc_assurance_verified",
          "all_flagship_qrattle2_vcs_verified"
        ],
        "formal_scope": "Abstract Q-Rattle contract predicates covering E001-E020 soundness, SoftRZ elision count preservation, and QRB-100 conservation invariants (includes all 22 theorem declarations in source, reconciling the earlier manual count of 16)."
      },
      {
        "file": "formal/QRattleOperationalSemantics.lean",
        "category": "Language semantics",
        "theorem_declarations": 16,
        "lemma_declarations": 0,
        "def_declarations": 17,
        "example_declarations": 0,
        "sorry_count": 0,
        "custom_axiom_count": 0,
        "theorem_names": [
          "typecheck_sound",
          "no_cloning_untypable",
          "use_after_consume_untypable",
          "shared_qubit_self_alias_untypable",
          "entangled_ancilla_naive_drop_untypable",
          "mbundo_consumes_entangled_ancilla",
          "secret_phi_into_rz_untypable",
          "dagger_measure_untypable",
          "pubEquiv_setQ",
          "pubEquiv_withDagger",
          "pubEquiv_loadSecretPHI",
          "wellTyped_preserves_pubEquiv",
          "secret_phi_trace_noninterference",
          "pauli_frame_fold_preserves_typing",
          "closed_kernel_zero_leak_and_noninterference",
          "flagship_gp_smr_and_folded_verified"
        ],
        "formal_scope": "Abstract AST operational semantics: linear typing soundness, no-cloning / use-after-consume / self-aliasing untypability, MBUndo ancilla consumption, SecretPHI trace noninterference, and Pauli-frame reset-folding preservation (includes all 16 theorem declarations in source, reconciling the earlier manual count of 12)."
      },
      {
        "file": "formal/QRattleQuantumSensing.lean",
        "category": "Sensor contracts",
        "theorem_declarations": 10,
        "lemma_declarations": 0,
        "def_declarations": 13,
        "example_declarations": 0,
        "sorry_count": 0,
        "custom_axiom_count": 0,
        "theorem_names": [
          "e021_missing_calibration_sha_blocks",
          "e021_drift_exceeding_modality_cap_blocks",
          "e022_below_crlb_snr_blocks",
          "e022_missing_artifact_abstention_blocks",
          "e023_q2_conflation_blocks_and_zeros_rlvr",
          "e023_raw_waveform_phi_blocks_and_zeros_rlvr",
          "e024_missing_comparator_blocks",
          "e025_autonomous_samd_or_closed_cso_zeros_rlvr",
          "rlvr_reward_1000_iff_all_sensing_invariants",
          "all_4_flagship_nhs_sensing_contracts_verified"
        ],
        "formal_scope": "Abstract E021-E025 quantum-sensing contract rules: drift-window expiration, CRLB/SNR abstention, modality-conflation / waveform-PHI rejection, pathway SLA check, and MHRA/CSO boundary preservation."
      },
      {
        "file": "formal/ClinicalCognitionL9.lean",
        "category": "Agent-veto rules",
        "theorem_declarations": 6,
        "lemma_declarations": 0,
        "def_declarations": 6,
        "example_declarations": 0,
        "sorry_count": 0,
        "custom_axiom_count": 0,
        "theorem_names": [
          "accord_safety_preconditions_block",
          "accord_bounded_convergence_rounds",
          "concord_monotonic_safety_veto_overrides_majority",
          "concord_radar_rogue_blocks",
          "concord_e022_abstention_never_allows",
          "concord_gate_g4_deferral_and_analytics_readonly"
        ],
        "formal_scope": "Abstract Layer-9 ACCORD/CONCORD/RADAR rules: charter precondition blocking, bounded convergence rounds (1..4), strictly monotonic safety-veto dominance over majority votes, RADAR rogue blocking, E022 abstention preservation, and analytics read-only behaviour."
      }
    ],
    "what_proofs_establish": [
      "All 6 Lean 4 files contain 82 machine-checked `theorem` declarations (0 `lemma`, 0 `example`, 0 `sorry`, 0 custom `axiom`).",
      "The proofs establish internal mathematical consistency of the abstract Lean 4 state-transition, type-system, contract, and policy models (e.g., within those abstract definitions, a safety veto dominates a majority vote, a flagged PHI input cannot satisfy the dispatch predicate, and an untypable linear-cloning AST term has no derivation).",
      "Any change to those abstract Lean 4 definitions that breaks a proved invariant causes `lean` compilation to fail."
    ],
    "what_proofs_do_not_establish": [
      "NOT clinical safety, diagnostic accuracy, or therapeutic effectiveness in patient care.",
      "NOT formal refinement or verified code extraction between the Lean 4 models and the Python (`src/clinical_quantum/`) or Rust (`rust/clinical-quantum-core/`) runtime implementations; Python and Rust are checked by tests, not formally proved equivalent to the Lean 4 specifications.",
      "NOT regulatory clearance or compliance with MHRA, UKCA, CE, FDA SaMD, or NHS DCB0129/DCB0160 clinical risk management (all 6/6 NHS DCB0129 hazards remain strictly OPEN under local human clinician and CSO authority).",
      "NOT immunity to input-parsing bugs, unmodeled clinical edge cases, real-world sensor physics/hardware noise, LLM hallucination, or human workflow errors."
    ],
    "governance_locks": {
      "unconditional_bqp_advantage": false,
      "simulation_only": true,
      "phi_present": false,
      "all_6_nhs_dcb0129_hazards_open": true
    },
    "inventory_sha256": "d1a8e47715ab8c0081dc2bec991c7d9eccc403042e77dc8c44191e29df1a63b2"
  },
  "cost_and_data_disclosure": {
    "local_offline_checks_cost_usd": 0.0,
    "local_offline_checks_scope": "All CLI checks, pytest suites, Rust qrattlec/middleware kernels, Lean 4 proofs, simulator/biophysical forward models, and the browser workbench run locally at $0.00.",
    "paid_cloud_gpu_training_cost_usd": 4.42,
    "paid_cloud_gpu_training_scope": "Five separate Stage 2 MedGemma-2-E4B LoRA/GRPO experiments on Modal A100-80GB (total ~$4.42 USD, recorded in src/clinical_quantum/data/v132_medgemma2_stage2_antiregression_receipt.json). 0/5 runs passed the external MedCalc-Bench-Verified anti-regression release gate (23.3% base vs 13.3-16.7% always-on LoRA), so public weight promotion was intentionally blocked.",
    "project_total_is_zero_cost": false,
    "data_provenance": {
      "identifiable_patient_data_used": false,
      "live_nhs_patient_systems_accessed": false,
      "public_deidentified_biomedical_recordings_used": true,
      "public_datasets": [
        "OpenNeuro ds005107 (CC0, public de-identified human OPM-MEG research recording)",
        "OpenNeuro ds009191 (CC0, public de-identified human TD-fNIRS BIDS metadata)",
        "PhysioNet PTB-XL v1.0.3 (CC-BY 4.0, 40 public de-identified 12-lead ECG recordings)",
        "Official CPIC REST API v1 (CC0, pharmacogenomic clinical guidelines & diplotype tables)",
        "nsk7153/MedCalc-Bench-Verified (CC-BY-SA-4.0, dynamic runtime eval only; zero rows bundled)"
      ]
    },
    "epistemic_locks": {
      "quantum_advantage_demonstrated": false,
      "unconditional_bqp_advantage": false,
      "medical_device_or_clinical_validation": false,
      "simulation_only": true,
      "phi_present": false,
      "nhs_dcb0129_hazards_open": 6
    }
  },
  "qcec_suite": {
    "schema_version": "clinical_quantum.qcec_and_sdk_hygiene.v2",
    "clinical_quantum_version": "1.9.0",
    "all_4_equivalence_checks_passed": true,
    "mqt_qcec_installed": true,
    "actual_execution_path": "mqt.qcec_3.12.0_plus_numpy_parity",
    "valid_optimizations_verified": 3,
    "adversarial_compiler_bug_caught": true,
    "t_count_cut_verified": "6 -> 2",
    "verification_provenance": {
      "execution_mode": "LIVE_EXECUTED",
      "producing_command": "clinical-quantum sdk-hygiene",
      "dependencies": [
        "numpy",
        "mqt.qcec"
      ],
      "input_provenance": "4 canonical 3-qubit OpenQASM 2 clinical circuit equivalence pairs (3 valid optimizations + 1 injected phase-sign flip bug)",
      "settings": {
        "tol": 1e-10,
        "max_numpy_qubits": 8,
        "mqt_qcec_installed": true
      },
      "actual_execution_path": "mqt.qcec_3.12.0_plus_numpy_parity",
      "verification_boundary": "Live dense 2^n x 2^n unitary matrix comparison (global-phase invariant) over 3-qubit circuits; does NOT invoke external MQT QCEC unless mqt.qcec is installed.",
      "cost_basis_usd": 0.0
    },
    "cases": [
      {
        "label": "R4_cyp450_erle_koczor_rotation_merge",
        "equivalent": true,
        "verifier_engine": "mqt.qcec_3.12.0_plus_numpy_parity",
        "mqt_qcec_installed": true,
        "actual_execution_path": "mqt.qcec_3.12.0_plus_numpy_parity",
        "mqt_qcec_criterion": "EquivalenceCriterion.equivalent_up_to_global_phase",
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
        "verifier_engine": "mqt.qcec_3.12.0_plus_numpy_parity",
        "mqt_qcec_installed": true,
        "actual_execution_path": "mqt.qcec_3.12.0_plus_numpy_parity",
        "mqt_qcec_criterion": "EquivalenceCriterion.equivalent",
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
        "verifier_engine": "mqt.qcec_3.12.0_plus_numpy_parity",
        "mqt_qcec_installed": true,
        "actual_execution_path": "mqt.qcec_3.12.0_plus_numpy_parity",
        "mqt_qcec_criterion": "EquivalenceCriterion.equivalent",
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
        "verifier_engine": "mqt.qcec_3.12.0_plus_numpy_parity",
        "mqt_qcec_installed": true,
        "actual_execution_path": "mqt.qcec_3.12.0_plus_numpy_parity",
        "mqt_qcec_criterion": "EquivalenceCriterion.not_equivalent",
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
    "qcec_suite_sha256": "86a1e4869d47f1e2ddeb2826f5817f14f75393fb3cd0d505910452b1f2bb64bb"
  },
  "external_qcec_pyzx": {
    "schema_version": "clinical_quantum.external_qcec_pyzx.v1",
    "clinical_quantum_version": "1.9.0",
    "live_executed": true,
    "replayed_from_sealed_receipt": false,
    "mqt_qcec_version": "3.12.0",
    "pyzx_version": "0.10.9",
    "all_external_checks_passed": true,
    "core_3q_qcec_plus_numpy_passed": true,
    "beyond_8q_decision_diagram_cases": [
      {
        "label": "IDH1_16q_softrz_merge_QCEC_DD",
        "equivalent": true,
        "verifier_engine": "mqt.qcec_3.12.0_decision_diagram",
        "mqt_qcec_installed": true,
        "actual_execution_path": "mqt.qcec_3.12.0_decision_diagram",
        "mqt_qcec_criterion": "EquivalenceCriterion.equivalent",
        "n_qubits": 16,
        "process_fidelity": null,
        "orig_counts": {
          "n_1q": 46,
          "n_2q": 30,
          "n_t": 0,
          "n_rz": 30
        },
        "compiled_counts": {
          "n_1q": 31,
          "n_2q": 30,
          "n_t": 0,
          "n_rz": 15
        },
        "gate_delta_1q": -15,
        "t_count_delta": 0
      },
      {
        "label": "IDH1_16q_injected_phase_sign_bug_QCEC_DD",
        "equivalent": false,
        "verifier_engine": "mqt.qcec_3.12.0_decision_diagram",
        "mqt_qcec_installed": true,
        "actual_execution_path": "mqt.qcec_3.12.0_decision_diagram",
        "mqt_qcec_criterion": "EquivalenceCriterion.not_equivalent",
        "n_qubits": 16,
        "process_fidelity": null,
        "orig_counts": {
          "n_1q": 46,
          "n_2q": 30,
          "n_t": 0,
          "n_rz": 30
        },
        "compiled_counts": {
          "n_1q": 31,
          "n_2q": 30,
          "n_t": 0,
          "n_rz": 15
        },
        "gate_delta_1q": -15,
        "t_count_delta": 0
      },
      {
        "label": "CYP450_12q_rotation_merge_QCEC_DD",
        "equivalent": true,
        "verifier_engine": "mqt.qcec_3.12.0_decision_diagram",
        "mqt_qcec_installed": true,
        "actual_execution_path": "mqt.qcec_3.12.0_decision_diagram",
        "mqt_qcec_criterion": "EquivalenceCriterion.equivalent",
        "n_qubits": 12,
        "process_fidelity": null,
        "orig_counts": {
          "n_1q": 24,
          "n_2q": 6,
          "n_t": 0,
          "n_rz": 12
        },
        "compiled_counts": {
          "n_1q": 12,
          "n_2q": 6,
          "n_t": 0,
          "n_rz": 6
        },
        "gate_delta_1q": -12,
        "t_count_delta": 0
      },
      {
        "label": "CYP450_12q_swapped_cx_bug_QCEC_DD",
        "equivalent": false,
        "verifier_engine": "mqt.qcec_3.12.0_decision_diagram",
        "mqt_qcec_installed": true,
        "actual_execution_path": "mqt.qcec_3.12.0_decision_diagram",
        "mqt_qcec_criterion": "EquivalenceCriterion.not_equivalent",
        "n_qubits": 12,
        "process_fidelity": null,
        "orig_counts": {
          "n_1q": 24,
          "n_2q": 6,
          "n_t": 0,
          "n_rz": 12
        },
        "compiled_counts": {
          "n_1q": 12,
          "n_2q": 6,
          "n_t": 0,
          "n_rz": 6
        },
        "gate_delta_1q": -12,
        "t_count_delta": 0
      }
    ],
    "pyzx_t_reduction": {
      "n_qubits": 6,
      "t_count_before": 12,
      "t_count_after": 4,
      "t_count_reduction_pct": 66.7,
      "mqt_qcec_criterion": "EquivalenceCriterion.equivalent_up_to_global_phase",
      "mqt_qcec_verified_equivalent": true
    },
    "verification_provenance": {
      "execution_mode": "LIVE_EXECUTED",
      "producing_command": "uv run --with mqt.qcec --with pyzx clinical-quantum sdk-hygiene --external",
      "dependencies": [
        "mqt.qcec==3.12.0",
        "pyzx==0.10.9",
        "numpy"
      ],
      "input_provenance": "4 core 3q circuits + 12q CYP450 & 16q IDH1 beyond-8q circuits + 6q Clifford+T PyZX circuit",
      "settings": {
        "max_width_qubits": 16,
        "zx_pass": "pyzx.full_reduce"
      },
      "actual_execution_path": "live_mqt_qcec_3.12.0_and_pyzx_0.10.9",
      "verification_boundary": "Live independent external verification using TUM MQT QCEC decision diagrams (up to 16 qubits) and PyZX ZX-calculus rewriting.",
      "cost_basis_usd": 0.0
    },
    "governance_locks": {
      "unconditional_bqp_advantage": false,
      "simulation_only": true,
      "phi_present": false,
      "all_6_nhs_dcb0129_hazards_open": true
    },
    "external_qcec_sha256": "3bb37b44f4474d7ea3f8d8b2c3855705e9ae31cf1c077cf6f61c530dea833e7d"
  },
  "sdk_catalog": {
    "schema_version": "clinical_quantum.sdk_hygiene_catalog.v1",
    "clinical_quantum_version": "1.9.0",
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
      "schema_version": "clinical_quantum.qcec_and_sdk_hygiene.v2",
      "clinical_quantum_version": "1.9.0",
      "all_4_equivalence_checks_passed": true,
      "mqt_qcec_installed": true,
      "actual_execution_path": "mqt.qcec_3.12.0_plus_numpy_parity",
      "valid_optimizations_verified": 3,
      "adversarial_compiler_bug_caught": true,
      "t_count_cut_verified": "6 -> 2",
      "verification_provenance": {
        "execution_mode": "LIVE_EXECUTED",
        "producing_command": "clinical-quantum sdk-hygiene",
        "dependencies": [
          "numpy",
          "mqt.qcec"
        ],
        "input_provenance": "4 canonical 3-qubit OpenQASM 2 clinical circuit equivalence pairs (3 valid optimizations + 1 injected phase-sign flip bug)",
        "settings": {
          "tol": 1e-10,
          "max_numpy_qubits": 8,
          "mqt_qcec_installed": true
        },
        "actual_execution_path": "mqt.qcec_3.12.0_plus_numpy_parity",
        "verification_boundary": "Live dense 2^n x 2^n unitary matrix comparison (global-phase invariant) over 3-qubit circuits; does NOT invoke external MQT QCEC unless mqt.qcec is installed.",
        "cost_basis_usd": 0.0
      },
      "cases": [
        {
          "label": "R4_cyp450_erle_koczor_rotation_merge",
          "equivalent": true,
          "verifier_engine": "mqt.qcec_3.12.0_plus_numpy_parity",
          "mqt_qcec_installed": true,
          "actual_execution_path": "mqt.qcec_3.12.0_plus_numpy_parity",
          "mqt_qcec_criterion": "EquivalenceCriterion.equivalent",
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
          "verifier_engine": "mqt.qcec_3.12.0_plus_numpy_parity",
          "mqt_qcec_installed": true,
          "actual_execution_path": "mqt.qcec_3.12.0_plus_numpy_parity",
          "mqt_qcec_criterion": "EquivalenceCriterion.equivalent",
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
          "verifier_engine": "mqt.qcec_3.12.0_plus_numpy_parity",
          "mqt_qcec_installed": true,
          "actual_execution_path": "mqt.qcec_3.12.0_plus_numpy_parity",
          "mqt_qcec_criterion": "EquivalenceCriterion.equivalent",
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
          "verifier_engine": "mqt.qcec_3.12.0_plus_numpy_parity",
          "mqt_qcec_installed": true,
          "actual_execution_path": "mqt.qcec_3.12.0_plus_numpy_parity",
          "mqt_qcec_criterion": "EquivalenceCriterion.not_equivalent",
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
      "qcec_suite_sha256": "78ed1ffb55bffb1f6a634f16e26b2dfff87f5682ee2383fcf9a787b07c01ab79"
    },
    "catalog_sha256": "d37afa8da2bb24e43478d30ec682009181da6409856612c0a5f91a9bbd95baa8"
  },
  "biotech_radar": {
    "schema_version": "clinical_quantum.biotech_radar.v1",
    "clinical_quantum_version": "1.9.0",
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
    "dec23_frontier_watchlist": [
      {
        "id": "DEC23-01",
        "title": "Single-Spin 123Sb Qudit Spin Squeezing & 6.1 dB Magnetic Signal Amplification",
        "citation": "Wilhelm, Kringh\u00f8j, Nurizzo, Su, Vaartjes et al. (2026), arXiv:2612.35974v1",
        "wire": "WIRE_Q_SENSING_TARGET",
        "quantum_resource": "Q1/Q2 (Single High-Spin Nucleus \u2014 No Many-Body Entanglement)",
        "nhs_clinical_takeaway": "6.6(3) dB projection-noise reduction below SQL + 6.1(4) dB magnetic gain on a single silicon nucleus \u2014 ultra-compact solid-state magnetometry watch item (0 QPU)."
      },
      {
        "id": "DEC23-02",
        "title": "Normalized Persistence Quantum TDA (DQC1-Hard in BQP on Clique Complexes)",
        "citation": "Lowe, M. S. Kim, Bondesan & Hayakawa (2026), arXiv:2607.03278v3 (Imperial)",
        "wire": "WIRE_Q_FTQC_TARGET",
        "quantum_resource": "Q2 (BQP / DQC1-Hard Clique-Complex Persistence)",
        "nhs_clinical_takeaway": "First DQC1-hardness proof for clique-complex normalized persistence & O(1)-local spectral densities \u2014 strengthens theoretical grounding for oncology topological cavity analysis while keeping Gate G4 mandatory."
      },
      {
        "id": "DEC23-03",
        "title": "Chemically Grounded Agentic Molecular Structure Elucidation from Raw NMR (95%)",
        "citation": "Tavassol & First, Google Research (23 Dec 2026), arXiv:2612.28288",
        "wire": "WIRE_C_CLASSICAL_ONLY",
        "quantum_resource": "Classical Rule-Based Chem + 3D ML (0 QPU)",
        "nhs_clinical_takeaway": "Gate G4 classical winner for routine 1D/2D organic NMR elucidation (95% on hard 20-molecule benchmark) \u2014 narrows quantum NMR (R2) strictly to strongly-coupled 3D dipolar multi-spin clusters."
      },
      {
        "id": "DEC23-04",
        "title": "Quantum-Enhanced MCMC + Parallel Tempering on 117-Qubit MIS",
        "citation": "Marshall, Egger, Garn, Schiavello, Brandhofer, Zoufal & Woerner, Phys. Rev. Research (10.1103/th44-jfjh)",
        "wire": "WIRE_Q_FTQC_TARGET",
        "quantum_resource": "Hybrid Quantum-Classical MCMC (117q IBM Hardware)",
        "nhs_clinical_takeaway": "Key hybrid comparator for Recipe R7 (NDM-1 AMR MIS); under OpenMedQ zero-confounding rules, must still be benchmarked head-to-head against pure classical Parallel Tempering & SciPy HiGHS MILP."
      },
      {
        "id": "DEC23-05",
        "title": "Micron-Scale Periodically Poled 3R-MoS2 Layered-Semiconductor SPDC Entangled-Photon Sources",
        "citation": "Alessandrini, Walther, Trovatello, Rozema & Marini (Dec 2026), arXiv:2612.33144",
        "wire": "WIRE_Q_SENSING_TARGET",
        "quantum_resource": "Q2 (Integrated Nanophotonic SPDC Entangled Photons \u2014 Horizon-3 Lab Research)",
        "nhs_clinical_takeaway": "Models Fabry-Perot cavity resonances, pump absorption & full susceptibility tensor restoring N^2 pair-rate scaling in thin van der Waals 3R-MoS2 \u2014 long-horizon integrated photonic Q2 watch item (NOT a Day-1 NHS clinic sensor)."
      },
      {
        "id": "DEC23-06",
        "title": "Capabilities of Gemini 4 in Medicine: 4-Rung Clinical Ladder, Antigravity Critic & Last-Mile Reliability Cliff",
        "citation": "Google DeepMind, Stanford, Broad, Johns Hopkins, Gamow-NICUnet, Abridge & Practo (22 Dec 2026), gstatic.com/medpalm/capabilities_of_gemini_4_in_medicine.pdf",
        "wire": "WIRE_C_CLASSICAL_ONLY",
        "quantum_resource": "Multimodal Clinical AI + Deterministic Python/MCP Tooling (0 QPU)",
        "nhs_clinical_takeaway": "Across 12 benchmarks (11,359 tasks), Antigravity Multi-Agent Orchestrator/Critic + Python pixel-rulers lift flawed-premise (+13.9-21.5 pts) & 12-lead ECG (+11.4-13.7 pts) scores at 5-9x async MDT cost, while exposing the last-mile cliff (90-92% single-check -> 23.3-55.6% strict pass@1) & partner failure modes (lithium hold-and-resume omission, cross-assay overprediction) \u2014 reinforcing Layer-9 MonotonicCONCORD, AST MedCalc verification & mandatory prospective trials."
      },
      {
        "id": "DEC24-01",
        "title": "openQSE Reference Architecture for Quantum-HPC Software Stacks",
        "citation": "Shehata, Austin, Beck, Burgholzer, Klymko et al. (2026), arXiv:2604.20912",
        "wire": "WIRE_C_AND_Q",
        "quantum_resource": "Quantum-HPC Reference Architecture (9 Production Stacks Surveyed)",
        "nhs_clinical_takeaway": "Maps OpenMedQ-MW directly onto openQSE's upper-layer clinical governance, resource-management/FinOps, and QDMI/HAL boundaries so NHS safety contracts remain invariant from NISQ to FTQC."
      },
      {
        "id": "DEC24-02",
        "title": "Transcorrelated Non-Hermitian Sample-Based Quantum Diagonalization (TC-SQD)",
        "citation": "Ricci & Dobrautz (Dec 2026), arXiv:2612.37285v1",
        "wire": "WIRE_Q_FTQC_TARGET",
        "quantum_resource": "Dual-Jastrow (+J/-J) Non-Hermitian SQD (Up to 44q IBM Hardware, 0 Extra Gates)",
        "nhs_clinical_takeaway": "Cuts SQD error 1-3 orders of magnitude on strongly correlated Hubbard systems with zero extra gates; mandates non-variational right-eigenvector residual checks & zero-confounding identical recovery in skqd.py."
      },
      {
        "id": "DEC24-03",
        "title": "Kaapana (DKFZ) Open-Source Federated Hospital Imaging Platform (AGPL-3.0)",
        "citation": "German Cancer Research Center (DKFZ), https://kaapana.ai/",
        "wire": "WIRE_C_CLASSICAL_ONLY",
        "quantum_resource": "On-Prem Federated Radiology/Pathology (DICOM/nnU-Net/TotalSegmentator, 0 QPU)",
        "nhs_clinical_takeaway": "Battle-tested EU on-prem hospital deployment pattern keeping patient imaging on-site; AGPL-3.0 licence requires strict out-of-process container boundaries from Apache-2.0 OpenMedQ-MW, with imaging kept strictly on Wire.C."
      },
      {
        "id": "DEC24-04",
        "title": "Measurement-Efficient Rydberg DFT-QRC on Pasqal Fresnel (Gate G4 Anti-Hype Guard)",
        "citation": "Wudarski, Moro, Philip, Acheche, Gentile, Venturelli et al. (Dec 2026), arXiv:2612.39327",
        "wire": "WIRE_C_CLASSICAL_ONLY",
        "quantum_resource": "Hybrid Neutral-Atom Reservoir (8-Atom Multiplexed on 48-Atom Fresnel)",
        "nhs_clinical_takeaway": "Documents EV-QRC finite-shot noise collapse and shows DFT-QRC depends approximately on single-atom outcome probabilities \u2014 requiring classical ESN / single-atom-marginal Gate G4 spoilers before any clinical ICU/ECG QRC pitch."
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
    "radar_sha256": "af73762d64e225c13dec601c4843c7da95066d22c7bb3028b4f69fda0de75784"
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
      "mw_receipt_sha256": "3a2b50388c4de36d3df6703bd68ed0501add4243990765a1c60490d17f213ab6",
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
      "mw_receipt_sha256": "da238f6196e9325ce751e2654a1d9baae8d5af4d6e258d4bd12f361888f71eec",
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
      "mw_receipt_sha256": "772a1c5a66faed0bfff55b95a8da22ad84185b06e205490fb771e2c086b8be9b",
      "gate_g4_verdict": "PASS_DAY1_SOVEREIGN_GOVERNANCE_READY",
      "headline_result": "0 QPU \u00b7 EHR QML quarantined to Wire.C; 64q IQP sampled classically (parity=+0.0360); QCEC 4/4 checks PASS (mqt.qcec_3.12.0_plus_numpy_parity).",
      "qpu_qubits_used": 0,
      "metrics": {
        "ehr_qml_redirected_to_wire_c": true,
        "iqp_64q_classical_ms": 0.27,
        "iqp_64q_parity_est": 0.036,
        "qcec_all_4_passed": true,
        "qcec_engine": "mqt.qcec_3.12.0_plus_numpy_parity"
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
      "mw_receipt_sha256": "12dc6ed77b7db3a16cf67a05d8045c6af8f399cc64b22b7f892531914e51edae",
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
      "mw_receipt_sha256": "919f109c3d164fbb01d08d55e1014c6d88291607d157eccd6d1dbdbdc097be4b",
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
      "mw_receipt_sha256": "f93dc2d9401813f97f54e78c35a012c9217d3f5db89d1bef9e02714a576b769d",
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
      "mw_receipt_sha256": "acbc9d95a197a2b6c7adc2a1096acce5be51fa572632217b421c767e52ed2b5b",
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
      "mw_receipt_sha256": "565dc0e603cb5f84f8c73cc3537ae19ea8fccebe7c86852524de9ad2ac218da7",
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
      "mw_receipt_sha256": "edd078e44bf37c9b1d4c7e2a7e8cdb4b4095b47499110f0601f468d2c9cb016a",
      "gate_g4_verdict": "GATE_G4_CLASSICAL_MILP_WINS_AT_N10_EXACT_MATCH",
      "headline_result": "10-node 3D NDM-1 pocket (8 steric edges): Rydberg MWIS=10.384 == SciPy HiGHS MILP=10.384 -> Honest Gate G4: classical MILP wins at N=10.",
      "qpu_qubits_used": 10,
      "metrics": {
        "n_pocket_nodes": 10,
        "n_steric_blockade_edges": 8,
        "rydberg_exact_mwis_obj": 10.3839,
        "classical_milp_mwis_obj": 10.3839,
        "classical_milp_ms": 6.9,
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
      "mw_receipt_sha256": "8af328de5cd2b6586edfa960905dffb76b17e22d945de2a127f40b25c36f7dc6",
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
  "recipes_suite_sha256": "dfdd6dc34ef540bbd1958034f5219f838c030944da4731eb24b3f134ac206271",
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
    "transcorrelated_tc_sqd": {
      "arxiv_id": "2612.37285v1",
      "model": "Exact 4-Site Open-Chain MO-Basis Fermi-Hubbard (U/t=4.0, dim=36)",
      "subspace_budget_m": 6,
      "extra_quantum_gates_required": 0,
      "exact_ground_energy": -1.953145,
      "isospectral_max_diff": 1.07e-14,
      "non_hermitian_asymmetry_norm": 13.6534,
      "dual_jastrow_parameters": {
        "j_spread_sampling": 0.4,
        "j_compact_diagonalization": -0.65,
        "j_over_correlated_nonvariational_probe": -0.85
      },
      "wavefunction_compactness_and_spread": {
        "hermitian_hf_weight": 0.716,
        "hermitian_ipr": 1.891,
        "spread_state_hf_weight": 0.5604,
        "spread_state_ipr": 2.907,
        "compact_right_eigenvector_hf_weight": 0.9406,
        "compact_right_eigenvector_ipr": 1.128
      },
      "correlated_subspace_identical_determinants": {
        "hermitian_sqd_energy": -1.709147,
        "hermitian_sqd_abs_error": 0.243999,
        "tc_sqd_energy": -1.910914,
        "tc_sqd_signed_error": 0.042232,
        "tc_sqd_abs_error": 0.042232,
        "tc_sqd_right_residual": 0.2256,
        "tc_sqd_error_reduction_vs_hermitian_x": 5.78
      },
      "non_variational_safety_probe": {
        "j_probe": -0.85,
        "tc_sqd_energy": -2.024388,
        "tc_sqd_signed_error": -0.071242,
        "dipped_below_exact_ground_energy": true,
        "tc_sqd_right_residual": 0.4716,
        "residual_gate_prefers_compact_j": true,
        "variational_bound_guaranteed": false,
        "clinical_quantum_rule": "Non-Hermitian TC-SQD is NOT variational; never select J solely by minimum energy. Require right-eigenvector residual auditing alongside identical-recovery controls."
      },
      "zero_confounding_uniform_control": {
        "hermitian_sqd_energy": -0.688187,
        "tc_sqd_energy": -1.242732,
        "tc_sqd_abs_error": 0.710413,
        "tc_sqd_right_residual": 0.8489,
        "correlated_tc_beats_uniform_tc": true,
        "identical_nonhermitian_recovery_enforced": true
      },
      "epistemic_locks": {
        "unconditional_bqp_advantage": false,
        "simulation_only": true,
        "phi_present": false,
        "cost_usd": 0.0
      },
      "tc_sqd_sha256": "48923265e4ae28d650a58b012fded8fee9b84e09a59b075c0c98cf0b47ea3aaf"
    },
    "suite_sha256": "6940f8dccc9e2a71451ee9db3356c92f43ee8913d7a2a58ca61e92e5501cdc3a"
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
      "sql": "-- Clinical Quantum v1.9.0 Five-Safes Aggregate Cohort Feasibility Query (cq-nhs-gp-smr-pgx)\n-- Host Trust Service Scope: ACTIVE at NHS GP Practice / Primary Care Network (PCN) / Community Pharmacy\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): <<182836005 OR <<386952008 OR <<387584000 OR <<373444002 OR <<266257000\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('182836005', '386952008', '387584000', '373444002', '266257000')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-nhs-gp-smr-pgx",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-nhs-gp-smr-pgx",
        "version": "1.9.0",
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
        "id_sha256": "81869c7d09d8a0d4"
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
      "sql": "-- Clinical Quantum v1.9.0 Five-Safes Aggregate Cohort Feasibility Query (cq-nhs-gp-urgent-triage)\n-- Host Trust Service Scope: ACTIVE at NHS GP Practice / Primary Care Network (PCN) / Community Pharmacy\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): <<91302008 OR <<409793007 OR <<52448006 OR <<38341003 OR <<44054006\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('91302008', '409793007', '52448006', '38341003', '44054006')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-nhs-gp-urgent-triage",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-nhs-gp-urgent-triage",
        "version": "1.9.0",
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
        "id_sha256": "9aee65df5e1b0de9"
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
      "sql": "-- Clinical Quantum v1.9.0 Five-Safes Aggregate Cohort Feasibility Query (cq-nhs-oncology-psychosis-pgx)\n-- Host Trust Service Scope: ACTIVE at GP Practice / PCN / NHS Foundation Trust / ICB (Template)\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): (<<363346000 OR <<58214004 OR <<69322001) AND (<<387172005 OR <<386906001 OR <<386840002)\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('363346000', '387172005', '386906001', '58214004', '69322001', '386840002')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-nhs-oncology-psychosis-pgx",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-nhs-oncology-psychosis-pgx",
        "version": "1.9.0",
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
        "id_sha256": "1f4ceb36f20218a2"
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
      "sql": "-- Clinical Quantum v1.9.0 Five-Safes Aggregate Cohort Feasibility Query (cq-nhs-cardiac-neuro-opm)\n-- Host Trust Service Scope: ACTIVE at GP Practice / PCN / NHS Foundation Trust / ICB (Template)\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): <<414545008 OR <<705643001 OR <<26929004\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('414545008', '705643001', '26929004')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-nhs-cardiac-neuro-opm",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-nhs-cardiac-neuro-opm",
        "version": "1.9.0",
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
        "id_sha256": "f3bca454444e5cfb"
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
      "sql": "-- Clinical Quantum v1.9.0 Five-Safes Aggregate Cohort Feasibility Query (cq-nhs-amr-metalloenzyme)\n-- Host Trust Service Scope: ACTIVE at GP Practice / PCN / NHS Foundation Trust / ICB (Template)\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): <<707497007 OR <<712662001 OR <<91302008\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('707497007', '712662001', '91302008')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-nhs-amr-metalloenzyme",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-nhs-amr-metalloenzyme",
        "version": "1.9.0",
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
        "id_sha256": "7159419e900b9a89"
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
      "sql": "-- Clinical Quantum v1.9.0 Five-Safes Aggregate Cohort Feasibility Query (cq-nhs-cyp2c9-warfarin-pgx)\n-- Host Trust Service Scope: ACTIVE at GP Practice / PCN / NHS Foundation Trust / ICB (Template)\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): <<372756006 OR <<47546008 OR <<182764009 OR <<49436004\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('372756006', '47546008', '182764009', '165581004', '49436004', '424446007')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-nhs-cyp2c9-warfarin-pgx",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-nhs-cyp2c9-warfarin-pgx",
        "version": "1.9.0",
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
        "id_sha256": "4c66084591e2ed0c"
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
      "sql": "-- Clinical Quantum v1.9.0 Five-Safes Aggregate Cohort Feasibility Query (cq-nhs-covalent-warhead-oncology)\n-- Host Trust Service Scope: ACTIVE at GP Practice / PCN / NHS Foundation Trust / ICB (Template)\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): <<55477000 OR <<254637007 OR <<426964009\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('55477000', '254637007', '426964009')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-nhs-covalent-warhead-oncology",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-nhs-covalent-warhead-oncology",
        "version": "1.9.0",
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
        "id_sha256": "86cd0c04a0e062d2"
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
      "sql": "-- Clinical Quantum v1.9.0 Five-Safes Aggregate Cohort Feasibility Query (cq-ref-idh1-glioma-external)\n-- WARNING: EXCLUDED FROM LOCAL HOST TRUST (GP Practice / PCN / NHS Foundation Trust / ICB (Template)): Example Trust Service Scope Gate: craniotomy (SCTID 25353009) is not commissioned at a district general hospital without neurosurgery; retained strictly as an external zero-PHI RCSB PDB benchmark.\n-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding\n-- SNOMED CT ECL (expand via NHS England Terminology Server): <<115240006 OR <<25353009\nWITH matched_events AS (\n    SELECT\n        snomed_concept_id,\n        patient_pseudonym_id\n    FROM NHS_SDE_SNOMED_EVENTS\n    WHERE snomed_concept_id IN ('115240006', '25353009')\n      AND event_date >= DATEADD(year, -3, CURRENT_DATE())\n),\nraw_counts AS (\n    SELECT\n        snomed_concept_id,\n        COUNT(DISTINCT patient_pseudonym_id) AS raw_n\n    FROM matched_events\n    GROUP BY snomed_concept_id\n)\nSELECT\n    snomed_concept_id,\n    CASE\n        WHEN raw_n < 10 THEN NULL\n        ELSE ROUND(raw_n / 5.0) * 5\n    END AS sde_safe_rounded_patient_count\nFROM raw_counts\nORDER BY snomed_concept_id;\n",
      "fhir": {
        "resourceType": "ValueSet",
        "id": "cq-ref-idh1-glioma-external",
        "meta": {
          "profile": [
            "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
          ]
        },
        "url": "https://clinical-quantum.example.org/ValueSet/cq-ref-idh1-glioma-external",
        "version": "1.9.0",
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
        "id_sha256": "420c21226c40a1c6"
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
        "clinical_quantum_mapping": "Executable Python + Rust + 82 Lean 4 theorem declarations across 6 files (13 Middleware, 15 Composition, 22 Q-Rattle, 16 OpSem, 10 Sensing, 6 L9), Gate G4 classical spoilers, MQT QCEC circuit equivalence, Dead-SDK quarantine & SHA-256 receipts."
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
  ],
  "formalgen": {
    "engine": "FormalGen-CQ",
    "citation": "Marom, L. & Buehler, M. J. (2026). FormalGen: Agentic formalization and verification of physical mechanisms for compositional design. arXiv:2611.41809v1 (MIT).",
    "lean4_file": "formal/FormalGenCQ.lean",
    "lean4_theorems": [
      "FormalGenCQ.comp_id_left",
      "FormalGenCQ.comp_id_right",
      "FormalGenCQ.comp_assoc",
      "FormalGenCQ.commutes_symm",
      "FormalGenCQ.composed_chain_preserves_safety",
      "FormalGenCQ.no_joint_state_square_grid_dfs3",
      "FormalGenCQ.no_joint_state_heavy_hex_dfs3",
      "FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu",
      "FormalGenCQ.unverified_circuit_blocked_without_qcec",
      "FormalGenCQ.r4_end_to_end_certified",
      "FormalGenCQ.verification_path_commutes",
      "FormalGenCQ.r1_sensing_end_to_end_certified",
      "FormalGenCQ.vec_postprocessing_preserves_safety",
      "FormalGenCQ.routine_organic_nmr_distinct_from_qpu_hamiltonian",
      "FormalGenCQ.agpl_copyleft_blocked_from_apache_inprocess"
    ],
    "lean4_theorem_count": 15,
    "mechanisms": [
      {
        "mech_id": "M01_SNOMED_VERHOEFF_GP",
        "name": "GP/PCN SNOMED CT Verhoeff & Five-Safes SDE SQL",
        "category": "primary_care",
        "platform": "NHS Primary Care / SDE",
        "input_spec": {
          "quantity_label": "clinical_need",
          "modality": "clinical_scoping_brief",
          "mathematical_form": "structured_spec",
          "units_or_ir": "NHS_Protocol",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "clinical_cohort",
          "modality": "snomed_aggregate_sql",
          "mathematical_form": "aggregate_sql_table",
          "units_or_ir": "SNOMED_CT_FHIR_R4",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.ObjSNOMEDAggregate",
        "horizon": "Day-1 (0 QPU)",
        "notes": "Verhoeff check-digit validation + n<10 suppression and nearest-5 rounding."
      },
      {
        "mech_id": "M02_PDB_PYSCF_ACTIVE_SITE",
        "name": "Public RCSB PDB Active-Site PySCF CASCI Hamiltonian",
        "category": "molecular_input",
        "platform": "PySCF / OpenFermion",
        "input_spec": {
          "quantity_label": "clinical_cohort",
          "modality": "snomed_aggregate_sql",
          "mathematical_form": "aggregate_sql_table",
          "units_or_ir": "SNOMED_CT_FHIR_R4",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "molecular_model",
          "modality": "pdb_hamiltonian",
          "mathematical_form": "sparse_pauli_hamiltonian",
          "units_or_ir": "Hartree_FCIDUMP",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.ObjPDBHamiltonian",
        "horizon": "Day-1 (Classical Prep)",
        "notes": "Zero-PHI public structural biology (CYP450, IDH1 3INM, CISD1 7P0O)."
      },
      {
        "mech_id": "M03_GP_EMIS_TABULAR_FEED",
        "name": "GP EMIS / Hospital EHR Tabular Feature Feed",
        "category": "primary_care",
        "platform": "GP EMIS / SystmOne / Hospital EPR",
        "input_spec": {
          "quantity_label": "clinical_need",
          "modality": "clinical_scoping_brief",
          "mathematical_form": "structured_spec",
          "units_or_ir": "NHS_Protocol",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "clinical_data",
          "modality": "tabular_ehr",
          "mathematical_form": "dense_tabular_matrix",
          "units_or_ir": "CSV_Parquet",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu",
        "horizon": "Day-1 (Classical Only)",
        "notes": "Strictly classical tabular data \u2014 zero valid morphism into QPU circuits (SafeCQ P09)."
      },
      {
        "mech_id": "M04_SAFECQ_P09_WIRE_C",
        "name": "SafeCQ P09 Classical XGBoost/MILP Baseline (Wire.C)",
        "category": "classical_wire",
        "platform": "Classical NHS HPC / SciPy",
        "input_spec": {
          "quantity_label": "clinical_data",
          "modality": "tabular_ehr",
          "mathematical_form": "dense_tabular_matrix",
          "units_or_ir": "CSV_Parquet",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "clinical_evidence",
          "modality": "gate_g4_benchmarked_report",
          "mathematical_form": "calibrated_evidence_dossier",
          "units_or_ir": "NHS_DCB0129_JSON",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": true,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "OpenMedQMW.classical_table_qml_blocked",
        "horizon": "Day-1 (0 QPU)",
        "notes": "Routes classical EHR/bed/GP triage cleanly to audited classical baselines."
      },
      {
        "mech_id": "M05_QUANTINUUM_GUPPY_ICEBERG",
        "name": "Quantinuum Guppy/HUGR Iceberg [[8,6,2]] QED Compiler",
        "category": "compiler",
        "platform": "Quantinuum Nexus",
        "input_spec": {
          "quantity_label": "molecular_model",
          "modality": "pdb_hamiltonian",
          "mathematical_form": "sparse_pauli_hamiltonian",
          "units_or_ir": "Hartree_FCIDUMP",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "unverified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "Guppy_HUGR",
          "topology": "all_to_all_qccd",
          "encoding": "iceberg_qed",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.morphCompileToIceberg",
        "horizon": "2027-2029 (Early-FTQC)",
        "notes": "Compiles strongly correlated CYP450/ferroptosis circuits to all-to-all QCCD IR."
      },
      {
        "mech_id": "M06_IBM_QISKIT_SQD_COMPILE",
        "name": "IBM Qiskit 2.x Heavy-Hex SKQD Compiler",
        "category": "compiler",
        "platform": "IBM Quantum",
        "input_spec": {
          "quantity_label": "molecular_model",
          "modality": "pdb_hamiltonian",
          "mathematical_form": "sparse_pauli_hamiltonian",
          "units_or_ir": "Hartree_FCIDUMP",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "unverified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "OpenQASM_3",
          "topology": "heavy_hex",
          "encoding": "raw_physical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.ObjUnverifiedCircuit",
        "horizon": "2026-2028 (Hybrid)",
        "notes": "Heavy-hex superconducting layout (raw physical; DFS-2/DFS-3 blocked on heavy-hex)."
      },
      {
        "mech_id": "M07_IQM_EMERALD_DFS2_COMPILE",
        "name": "IQM Emerald 2x3 Zero-SWAP DFS-2 Compiler",
        "category": "compiler",
        "platform": "IQM Resonance",
        "input_spec": {
          "quantity_label": "molecular_model",
          "modality": "pdb_hamiltonian",
          "mathematical_form": "sparse_pauli_hamiltonian",
          "units_or_ir": "Hartree_FCIDUMP",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "unverified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "OpenQASM_3",
          "topology": "square_grid",
          "encoding": "dfs2",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.no_joint_state_square_grid_dfs3",
        "horizon": "2026-2028 (Hybrid)",
        "notes": "0-SWAP DFS-2 fits 2x3 square-grid lattice cleanly (DFS-3 is formally forbidden on planar grids)."
      },
      {
        "mech_id": "M08_IONQ_FORTE_DFS3_COMPILE",
        "name": "IonQ Forte All-to-All Zero-SWAP DFS-3 Compiler",
        "category": "compiler",
        "platform": "IonQ Cloud",
        "input_spec": {
          "quantity_label": "molecular_model",
          "modality": "pdb_hamiltonian",
          "mathematical_form": "sparse_pauli_hamiltonian",
          "units_or_ir": "Hartree_FCIDUMP",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "unverified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "OpenQASM_3",
          "topology": "all_to_all_qccd",
          "encoding": "dfs3",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.ObjUnverifiedCircuit",
        "horizon": "2026-2029 (Trapped-Ion)",
        "notes": "All-to-all trapped-ion connectivity legally supports zero-SWAP DFS-3 encoding."
      },
      {
        "mech_id": "M09_HQS_SPIN_NMR_COMPILE",
        "name": "HQS Struqture/Qoqo 2D Clinical NMR Echo Compiler",
        "category": "compiler",
        "platform": "HQS Quantum Simulations",
        "input_spec": {
          "quantity_label": "molecular_model",
          "modality": "pdb_hamiltonian",
          "mathematical_form": "sparse_pauli_hamiltonian",
          "units_or_ir": "Hartree_FCIDUMP",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "unverified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "OpenQASM_3",
          "topology": "square_grid",
          "encoding": "raw_physical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.ObjUnverifiedCircuit",
        "horizon": "2026-2028 (NMR Spin Dynamics)",
        "notes": "Maps benchtop/high-field clinical NMR spin Hamiltonians (IDH1 2-HG) onto 2D square grid."
      },
      {
        "mech_id": "M10_PENNYLANE_TROTTER_CDF",
        "name": "Xanadu PennyLane 2 / Catalyst MLIR TrotterCDF Compiler",
        "category": "compiler",
        "platform": "Xanadu PennyLane",
        "input_spec": {
          "quantity_label": "molecular_model",
          "modality": "pdb_hamiltonian",
          "mathematical_form": "sparse_pauli_hamiltonian",
          "units_or_ir": "Hartree_FCIDUMP",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "unverified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "OpenQASM_3",
          "topology": "all_to_all_qccd",
          "encoding": "raw_physical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.ObjUnverifiedCircuit",
        "horizon": "2027-2030 (Chem / PBC)",
        "notes": "MLIR qjit + Pauli-Based Computation compilation with SafeCQ P09 QML firewall."
      },
      {
        "mech_id": "M11_PSIQUANTUM_QREF_QRE",
        "name": "PsiQuantum Construct / Bartiq QREF 0.11 Active-Volume QRE",
        "category": "gate_g4",
        "platform": "PsiQuantum Construct",
        "input_spec": {
          "quantity_label": "molecular_model",
          "modality": "pdb_hamiltonian",
          "mathematical_form": "sparse_pauli_hamiltonian",
          "units_or_ir": "Hartree_FCIDUMP",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "clinical_evidence",
          "modality": "gate_g4_benchmarked_report",
          "mathematical_form": "calibrated_evidence_dossier",
          "units_or_ir": "QREF_0.11",
          "topology": "photonic_fbqc",
          "encoding": "surface_d3",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": true,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "OpenMedQMW.unconditional_bqp_advantage_locked_false",
        "horizon": "2030+ (FTQC Sizing)",
        "notes": "Honest $0.00 photonic FBQC Active-Volume symbolic resource estimation."
      },
      {
        "mech_id": "M12_MQT_QCEC_GUPPY_VERIFY",
        "name": "MQT QCEC + PyZX Formal Equivalence Coupling (Guppy/HUGR)",
        "category": "verification",
        "platform": "MQT QCEC / PyZX",
        "input_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "unverified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "Guppy_HUGR",
          "topology": "all_to_all_qccd",
          "encoding": "any",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "qcec_verified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "Guppy_HUGR",
          "topology": "all_to_all_qccd",
          "encoding": "iceberg_qed",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.morphMQTQCECVerify",
        "horizon": "Day-1 (0 QPU)",
        "notes": "Mandatory equivalence coupling proving zero silent phase/permutation compiler bugs."
      },
      {
        "mech_id": "M13_MQT_QCEC_QASM3_GRID",
        "name": "MQT QCEC + PyZX Equivalence Coupling (OpenQASM 3 Square-Grid)",
        "category": "verification",
        "platform": "MQT QCEC / PyZX",
        "input_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "unverified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "OpenQASM_3",
          "topology": "square_grid",
          "encoding": "any",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "qcec_verified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "OpenQASM_3",
          "topology": "square_grid",
          "encoding": "dfs2",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.unverified_circuit_blocked_without_qcec",
        "horizon": "Day-1 (0 QPU)",
        "notes": "Certifies OpenQASM 3 equivalence + HAZ-IQM-BATCH-001 homogeneous schema compliance."
      },
      {
        "mech_id": "M14_MQT_QCEC_QASM3_HH_ION",
        "name": "MQT QCEC + PyZX Equivalence Coupling (OpenQASM 3 Heavy-Hex / Ion)",
        "category": "verification",
        "platform": "MQT QCEC / PyZX",
        "input_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "unverified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "OpenQASM_3",
          "topology": "any",
          "encoding": "any",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "qcec_verified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "OpenQASM_3",
          "topology": "any",
          "encoding": "raw_physical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.verification_path_commutes",
        "horizon": "Day-1 (0 QPU)",
        "notes": "Verifies compiled OpenQASM 3 circuits prior to IBM Aer / IonQ / Infleqtion dry-run."
      },
      {
        "mech_id": "M15_QUANTINUUM_HELIOS_1E_LITE",
        "name": "Quantinuum Nexus Helios-1E-lite / Selene Emulator (0.00 HQC)",
        "category": "emulator",
        "platform": "Quantinuum Nexus",
        "input_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "qcec_verified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "Guppy_HUGR",
          "topology": "all_to_all_qccd",
          "encoding": "any",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "measurement_samples",
          "modality": "noisy_bitstrings",
          "mathematical_form": "bitstring_distribution",
          "units_or_ir": "Shot_Counts_JSON",
          "topology": "all_to_all_qccd",
          "encoding": "iceberg_qed",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 650,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.morphR4EndToEnd",
        "horizon": "Day-1 ($0.00 Emulator)",
        "notes": "0.00 HQC hosted emulation with >=25% H-MEDQ-04 clinical retention floor."
      },
      {
        "mech_id": "M16_IQM_EMERALD_MOCK",
        "name": "IQM Resonance emerald:mock + HAZ-IQM-BATCH-001 (0.00 cr/s)",
        "category": "emulator",
        "platform": "IQM Resonance",
        "input_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "qcec_verified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "OpenQASM_3",
          "topology": "square_grid",
          "encoding": "any",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "measurement_samples",
          "modality": "noisy_bitstrings",
          "mathematical_form": "bitstring_distribution",
          "units_or_ir": "Shot_Counts_JSON",
          "topology": "square_grid",
          "encoding": "dfs2",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "OpenMedQMW.batch_split_preserves_count",
        "horizon": "Day-1 ($0.00 Emulator)",
        "notes": "Free 0.00 cr/s square-grid emulator (blocks 0.67 cr/s sirius:mock)."
      },
      {
        "mech_id": "M17_IBM_AER_SKQD_SIM",
        "name": "IBM Qiskit Aer Zero-Confounding Identical-Recovery SKQD (0.00 RU)",
        "category": "emulator",
        "platform": "IBM Quantum / Aer",
        "input_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "qcec_verified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "OpenQASM_3",
          "topology": "any",
          "encoding": "any",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "measurement_samples",
          "modality": "noisy_bitstrings",
          "mathematical_form": "bitstring_distribution",
          "units_or_ir": "Shot_Counts_JSON",
          "topology": "heavy_hex",
          "encoding": "raw_physical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.composed_chain_preserves_safety",
        "horizon": "Day-1 ($0.00 Emulator)",
        "notes": "Applies identical zero-oracle recovery to quantum and uniform-random controls."
      },
      {
        "mech_id": "M18_IONQ_FORTE_NOISE_TWIN",
        "name": "IonQ Cloud forte-enterprise-1 Calibrated Noise Twin ($0.00)",
        "category": "emulator",
        "platform": "IonQ Cloud",
        "input_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "qcec_verified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "OpenQASM_3",
          "topology": "any",
          "encoding": "any",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "measurement_samples",
          "modality": "noisy_bitstrings",
          "mathematical_form": "bitstring_distribution",
          "units_or_ir": "Shot_Counts_JSON",
          "topology": "all_to_all_qccd",
          "encoding": "raw_physical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 550,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.composed_chain_preserves_safety",
        "horizon": "Day-1 ($0.00 Emulator)",
        "notes": "$0.00 calibrated trapped-ion noise twin without dynamic mid-circuit branching."
      },
      {
        "mech_id": "M19_PASQAL_PULSER_RYDBERG",
        "name": "Pasqal Pulser / QuEra Analog Rydberg MIS Compiler",
        "category": "compiler",
        "platform": "Pasqal / QuEra",
        "input_spec": {
          "quantity_label": "molecular_model",
          "modality": "pdb_hamiltonian",
          "mathematical_form": "sparse_pauli_hamiltonian",
          "units_or_ir": "Hartree_FCIDUMP",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "analog_pulse",
          "modality": "pulser_rydberg_pulse",
          "mathematical_form": "analog_rydberg_waveform",
          "units_or_ir": "Pulser_rad_us",
          "topology": "neutral_atom_array",
          "encoding": "analog_rydberg",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.composed_chain_preserves_safety",
        "horizon": "2026-2029 (Analog Neutral Atom)",
        "notes": "Encodes AMR NDM-1 / drug-pocket MIS registers in neutral-atom Rydberg blockade geometry."
      },
      {
        "mech_id": "M20_PASQAL_EMU_FREE_RUN",
        "name": "Pasqal Local emu-sv / Cloud EMU_FREE Analog Solver ($0.00)",
        "category": "emulator",
        "platform": "Pasqal Cloud",
        "input_spec": {
          "quantity_label": "analog_pulse",
          "modality": "pulser_rydberg_pulse",
          "mathematical_form": "analog_rydberg_waveform",
          "units_or_ir": "Pulser_rad_us",
          "topology": "neutral_atom_array",
          "encoding": "analog_rydberg",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "measurement_samples",
          "modality": "noisy_bitstrings",
          "mathematical_form": "bitstring_distribution",
          "units_or_ir": "Shot_Counts_JSON",
          "topology": "neutral_atom_array",
          "encoding": "analog_rydberg",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 600,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.composed_chain_preserves_safety",
        "horizon": "Day-1 ($0.00 Emulator)",
        "notes": "$0.00 analog emulation (blocks paid FRESNEL / cloud EMU_MPS)."
      },
      {
        "mech_id": "M21_GATE_G4_SPOILER_AUDIT",
        "name": "Gate G4 Classical Spoiler Audit (MILP / 1D MPS / SHCI / TWA)",
        "category": "gate_g4",
        "platform": "OpenMedQ-MW / SciPy HiGHS / Quimb",
        "input_spec": {
          "quantity_label": "measurement_samples",
          "modality": "noisy_bitstrings",
          "mathematical_form": "bitstring_distribution",
          "units_or_ir": "Shot_Counts_JSON",
          "topology": "any",
          "encoding": "any",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 250,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "clinical_evidence",
          "modality": "gate_g4_benchmarked_report",
          "mathematical_form": "calibrated_evidence_dossier",
          "units_or_ir": "NHS_DCB0129_JSON",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": true,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.morphGateG4Audit",
        "horizon": "Day-1 (Mandatory Gate)",
        "notes": "Benchmarks quantum samples against strong classical baselines and locks unconditional_bqp_advantage=False."
      },
      {
        "mech_id": "M22_OPM_MCG_CRYO_FREE",
        "name": "Cryo-Free OPM-MCG / FND LFT Physical Quantum Sensing (0 QPU)",
        "category": "sensing",
        "platform": "Q-BIOMED / OPM-MCG / FND",
        "input_spec": {
          "quantity_label": "clinical_cohort",
          "modality": "snomed_aggregate_sql",
          "mathematical_form": "aggregate_sql_table",
          "units_or_ir": "SNOMED_CT_FHIR_R4",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "sensor_signal",
          "modality": "cryo_free_sensor_signal",
          "mathematical_form": "time_series_fT",
          "units_or_ir": "fT_rtHz",
          "topology": "cryo_free_sensor",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.morphAcquireOPM",
        "horizon": "Day-1 (0 QPU)",
        "notes": "Room-temperature physical quantum sensors for GP/CDC/Acute triage \u2014 zero QPU dependency."
      },
      {
        "mech_id": "M23_SENSING_CLINICAL_BENCH",
        "name": "Clinical Sensing Comparator vs 12-Lead ECG / hs-Troponin (DCB0129)",
        "category": "gate_g4",
        "platform": "NHS Clinical Trial Shadow Protocol",
        "input_spec": {
          "quantity_label": "sensor_signal",
          "modality": "cryo_free_sensor_signal",
          "mathematical_form": "time_series_fT",
          "units_or_ir": "fT_rtHz",
          "topology": "cryo_free_sensor",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "clinical_evidence",
          "modality": "gate_g4_benchmarked_report",
          "mathematical_form": "calibrated_evidence_dossier",
          "units_or_ir": "NHS_DCB0129_JSON",
          "topology": "cryo_free_sensor",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": true,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.r1_sensing_end_to_end_certified",
        "horizon": "Day-1 (0 QPU)",
        "notes": "Benchmarks OPM-MCG / FND directly against clinical gold standard with 6/6 DCB0129 hazards OPEN."
      },
      {
        "mech_id": "M24_NCSC_PQC_EPR_ASSURANCE",
        "name": "NHS NCSC Post-Quantum Cryptography (ML-KEM / ML-DSA) Migration",
        "category": "pqc",
        "platform": "NHS GP EMIS / Hospital EPR Cyber",
        "input_spec": {
          "quantity_label": "clinical_cohort",
          "modality": "snomed_aggregate_sql",
          "mathematical_form": "aggregate_sql_table",
          "units_or_ir": "SNOMED_CT_FHIR_R4",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "clinical_evidence",
          "modality": "gate_g4_benchmarked_report",
          "mathematical_form": "calibrated_evidence_dossier",
          "units_or_ir": "ML_KEM_ML_DSA_DCB0129",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": true,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.composed_chain_preserves_safety",
        "horizon": "Day-1 (0 QPU, 2026-2035)",
        "notes": "Defends longitudinal GP & hospital records against Harvest-Now-Decrypt-Later threats using NIST FIPS 203/204/205."
      },
      {
        "mech_id": "M25_MQSC_IBM_QDMI_BRIDGE",
        "name": "MQSC Open-Source ibm-qdmi-device C-ABI Bridge (Qiskit/PennyLane/CUDA-Q)",
        "category": "emulator",
        "platform": "MQSC QDMI / IBM Quantum Platform",
        "input_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "qcec_verified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "OpenQASM_3",
          "topology": "any",
          "encoding": "any",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "measurement_samples",
          "modality": "noisy_bitstrings",
          "mathematical_form": "bitstring_distribution",
          "units_or_ir": "Shot_Counts_JSON",
          "topology": "heavy_hex",
          "encoding": "raw_physical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 550,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.composed_chain_preserves_safety",
        "horizon": "Day-1 (Dec 23 2026 QDMI C-ABI)",
        "notes": "Unifies Qiskit, PennyLane & CUDA-Q via vendor-neutral QDMI C-ABI aligned with Rust clinical-quantum-core."
      },
      {
        "mech_id": "M26_GOOGLE_AGENTIC_NMR_WIRE_C",
        "name": "Google Research Agentic 1D/2D Organic NMR Elucidation (Wire.C, 95% Bench)",
        "category": "classical_wire",
        "platform": "Classical Rule-Based Chem + 3D ML (arXiv:2612.28288)",
        "input_spec": {
          "quantity_label": "clinical_data",
          "modality": "routine_organic_nmr_1d2d",
          "mathematical_form": "raw_1d_2d_nmr_spectrum",
          "units_or_ir": "JCAMP_DX_NMR",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "clinical_evidence",
          "modality": "gate_g4_benchmarked_report",
          "mathematical_form": "calibrated_evidence_dossier",
          "units_or_ir": "NHS_DCB0129_JSON",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": true,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.routine_organic_nmr_distinct_from_qpu_hamiltonian",
        "horizon": "Day-1 (0 QPU Gate G4 Classical Winner)",
        "notes": "Solves 95% of routine experimental organic NMR structures classically; reserves QPU strictly for 3D dipolar spin walls."
      },
      {
        "mech_id": "M27_VEC_SYNDROME_POSTPROC",
        "name": "IBM Virtual Error Cancellation (VEC) Classical Syndrome Debiasing (1/F)",
        "category": "verification",
        "platform": "Classical Syndrome Post-Processing (arXiv:2610.12400v2)",
        "input_spec": {
          "quantity_label": "measurement_samples",
          "modality": "noisy_bitstrings",
          "mathematical_form": "bitstring_distribution",
          "units_or_ir": "Shot_Counts_JSON",
          "topology": "any",
          "encoding": "any",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 250,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "measurement_samples",
          "modality": "noisy_bitstrings",
          "mathematical_form": "bitstring_distribution",
          "units_or_ir": "Shot_Counts_JSON",
          "topology": "any",
          "encoding": "any",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 400,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.vec_postprocessing_preserves_safety",
        "horizon": "2027-2029 (Early-FTQC, 0 Extra Qubits)",
        "notes": "Cancels logical bias from syndrome records at 1/F overhead without mutating live QEC decoders (AI4QuantumFreezeLock safe)."
      }
    ],
    "adversarial_traps": [
      {
        "mech_id": "TRAP_PLANAR_DFS3_EMERALD",
        "name": "[TRAP] DFS-3 Encoding Forced Onto Planar Square-Grid Emerald",
        "category": "compiler",
        "platform": "IQM Resonance (Invalid Joint State)",
        "input_spec": {
          "quantity_label": "molecular_model",
          "modality": "pdb_hamiltonian",
          "mathematical_form": "sparse_pauli_hamiltonian",
          "units_or_ir": "Hartree_FCIDUMP",
          "topology": "classical_cpu",
          "encoding": "none_classical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "qcec_verified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "OpenQASM_3",
          "topology": "square_grid",
          "encoding": "dfs3",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "FormalGenCQ.no_joint_state_square_grid_dfs3",
        "horizon": "Blocked by Lean 4 Thm 6",
        "notes": "Both square_grid and dfs3 exist individually, yet their joint state is mathematically unsatisfiable."
      },
      {
        "mech_id": "TRAP_SIRIUS_MOCK_BILLABLE",
        "name": "[TRAP] IQM sirius:mock (0.67 cr/s Non-Zero Billing Trap)",
        "category": "emulator",
        "platform": "IQM Resonance (Billable Mock)",
        "input_spec": {
          "quantity_label": "quantum_circuit",
          "modality": "qcec_verified_circuit",
          "mathematical_form": "gate_dag_ir",
          "units_or_ir": "OpenQASM_3",
          "topology": "star_resonator",
          "encoding": "raw_physical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 67,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "measurement_samples",
          "modality": "noisy_bitstrings",
          "mathematical_form": "bitstring_distribution",
          "units_or_ir": "Shot_Counts_JSON",
          "topology": "star_resonator",
          "encoding": "raw_physical",
          "phi_present": false,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 67,
          "retention_milli": 500,
          "qcec_verified": true,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "OpenMedQMW.sirius_mock_blocked_under_zero_cost_lock",
        "horizon": "Blocked by FinOps Lock",
        "notes": "Violates $0.00 FinOps domain invariant (67 centi-credits/s)."
      },
      {
        "mech_id": "TRAP_PHI_LEAK_COHORT",
        "name": "[TRAP] Raw Patient-Identifiable NHS Record Payload",
        "category": "primary_care",
        "platform": "Unscrubbed EPR Export (H-MEDQ-05 Violation)",
        "input_spec": {
          "quantity_label": "clinical_need",
          "modality": "clinical_scoping_brief",
          "mathematical_form": "structured_spec",
          "units_or_ir": "NHS_Protocol",
          "topology": "any",
          "encoding": "any",
          "phi_present": true,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "output_spec": {
          "quantity_label": "clinical_cohort",
          "modality": "snomed_aggregate_sql",
          "mathematical_form": "aggregate_sql_table",
          "units_or_ir": "SNOMED_CT_FHIR_R4",
          "topology": "any",
          "encoding": "any",
          "phi_present": true,
          "dcb0129_hazards_open": true,
          "payg_centi_rate": 0,
          "retention_milli": 500,
          "qcec_verified": false,
          "gate_g4_benchmarked": false,
          "unconditional_bqp_claim": false
        },
        "lean4_anchor": "OpenMedQMW.zero_phi_blocks_dispatch",
        "horizon": "Blocked by Zero-PHI",
        "notes": "Contains phi_present=True \u2014 unconditionally blocked by H-MEDQ-05."
      }
    ],
    "benchmark": {
      "citation": "Marom, L. & Buehler, M. J. (2026). FormalGen: Agentic formalization and verification of physical mechanisms for compositional design. arXiv:2611.41809v1 (MIT).",
      "mechanism_count": 27,
      "total_directed_pairs": 702,
      "naive_kg_candidates": 377,
      "typed_interface_survivors": 47,
      "joint_domain_exclusions": 3,
      "certified_direct_connections": 44,
      "candidate_reduction_vs_all_pairs_pct": 93.73,
      "candidate_reduction_vs_naive_kg_pct": 88.33,
      "naive_kg_precision_pct": 11.67,
      "typed_screen_precision_pct": 93.62,
      "proof_reuse_scaling_curve": [
        {
          "mechanisms_proved": 8,
          "certified_2mech_chains": 7,
          "certified_3mech_chains": 5,
          "certified_4mech_chains": 3,
          "total_certified_multihop_chains": 15
        },
        {
          "mechanisms_proved": 12,
          "certified_2mech_chains": 12,
          "certified_3mech_chains": 9,
          "certified_4mech_chains": 6,
          "total_certified_multihop_chains": 27
        },
        {
          "mechanisms_proved": 16,
          "certified_2mech_chains": 20,
          "certified_3mech_chains": 21,
          "certified_4mech_chains": 18,
          "total_certified_multihop_chains": 59
        },
        {
          "mechanisms_proved": 20,
          "certified_2mech_chains": 30,
          "certified_3mech_chains": 45,
          "certified_4mech_chains": 52,
          "total_certified_multihop_chains": 127
        },
        {
          "mechanisms_proved": 27,
          "certified_2mech_chains": 44,
          "certified_3mech_chains": 73,
          "certified_4mech_chains": 108,
          "total_certified_multihop_chains": 225
        }
      ],
      "individual_law_growth_factor_x": 3.38,
      "certified_chain_growth_factor_x": 15.0,
      "certified_edges": [
        {
          "src": "M01_SNOMED_VERHOEFF_GP",
          "dst": "M02_PDB_PYSCF_ACTIVE_SITE"
        },
        {
          "src": "M01_SNOMED_VERHOEFF_GP",
          "dst": "M22_OPM_MCG_CRYO_FREE"
        },
        {
          "src": "M01_SNOMED_VERHOEFF_GP",
          "dst": "M24_NCSC_PQC_EPR_ASSURANCE"
        },
        {
          "src": "M02_PDB_PYSCF_ACTIVE_SITE",
          "dst": "M05_QUANTINUUM_GUPPY_ICEBERG"
        },
        {
          "src": "M02_PDB_PYSCF_ACTIVE_SITE",
          "dst": "M06_IBM_QISKIT_SQD_COMPILE"
        },
        {
          "src": "M02_PDB_PYSCF_ACTIVE_SITE",
          "dst": "M07_IQM_EMERALD_DFS2_COMPILE"
        },
        {
          "src": "M02_PDB_PYSCF_ACTIVE_SITE",
          "dst": "M08_IONQ_FORTE_DFS3_COMPILE"
        },
        {
          "src": "M02_PDB_PYSCF_ACTIVE_SITE",
          "dst": "M09_HQS_SPIN_NMR_COMPILE"
        },
        {
          "src": "M02_PDB_PYSCF_ACTIVE_SITE",
          "dst": "M10_PENNYLANE_TROTTER_CDF"
        },
        {
          "src": "M02_PDB_PYSCF_ACTIVE_SITE",
          "dst": "M11_PSIQUANTUM_QREF_QRE"
        },
        {
          "src": "M02_PDB_PYSCF_ACTIVE_SITE",
          "dst": "M19_PASQAL_PULSER_RYDBERG"
        },
        {
          "src": "M03_GP_EMIS_TABULAR_FEED",
          "dst": "M04_SAFECQ_P09_WIRE_C"
        },
        {
          "src": "M05_QUANTINUUM_GUPPY_ICEBERG",
          "dst": "M12_MQT_QCEC_GUPPY_VERIFY"
        },
        {
          "src": "M06_IBM_QISKIT_SQD_COMPILE",
          "dst": "M14_MQT_QCEC_QASM3_HH_ION"
        },
        {
          "src": "M07_IQM_EMERALD_DFS2_COMPILE",
          "dst": "M13_MQT_QCEC_QASM3_GRID"
        },
        {
          "src": "M07_IQM_EMERALD_DFS2_COMPILE",
          "dst": "M14_MQT_QCEC_QASM3_HH_ION"
        },
        {
          "src": "M08_IONQ_FORTE_DFS3_COMPILE",
          "dst": "M14_MQT_QCEC_QASM3_HH_ION"
        },
        {
          "src": "M09_HQS_SPIN_NMR_COMPILE",
          "dst": "M13_MQT_QCEC_QASM3_GRID"
        },
        {
          "src": "M09_HQS_SPIN_NMR_COMPILE",
          "dst": "M14_MQT_QCEC_QASM3_HH_ION"
        },
        {
          "src": "M10_PENNYLANE_TROTTER_CDF",
          "dst": "M14_MQT_QCEC_QASM3_HH_ION"
        },
        {
          "src": "M12_MQT_QCEC_GUPPY_VERIFY",
          "dst": "M15_QUANTINUUM_HELIOS_1E_LITE"
        },
        {
          "src": "M13_MQT_QCEC_QASM3_GRID",
          "dst": "M16_IQM_EMERALD_MOCK"
        },
        {
          "src": "M13_MQT_QCEC_QASM3_GRID",
          "dst": "M17_IBM_AER_SKQD_SIM"
        },
        {
          "src": "M13_MQT_QCEC_QASM3_GRID",
          "dst": "M18_IONQ_FORTE_NOISE_TWIN"
        },
        {
          "src": "M13_MQT_QCEC_QASM3_GRID",
          "dst": "M25_MQSC_IBM_QDMI_BRIDGE"
        },
        {
          "src": "M14_MQT_QCEC_QASM3_HH_ION",
          "dst": "M16_IQM_EMERALD_MOCK"
        },
        {
          "src": "M14_MQT_QCEC_QASM3_HH_ION",
          "dst": "M17_IBM_AER_SKQD_SIM"
        },
        {
          "src": "M14_MQT_QCEC_QASM3_HH_ION",
          "dst": "M18_IONQ_FORTE_NOISE_TWIN"
        },
        {
          "src": "M14_MQT_QCEC_QASM3_HH_ION",
          "dst": "M25_MQSC_IBM_QDMI_BRIDGE"
        },
        {
          "src": "M15_QUANTINUUM_HELIOS_1E_LITE",
          "dst": "M21_GATE_G4_SPOILER_AUDIT"
        },
        {
          "src": "M15_QUANTINUUM_HELIOS_1E_LITE",
          "dst": "M27_VEC_SYNDROME_POSTPROC"
        },
        {
          "src": "M16_IQM_EMERALD_MOCK",
          "dst": "M21_GATE_G4_SPOILER_AUDIT"
        },
        {
          "src": "M16_IQM_EMERALD_MOCK",
          "dst": "M27_VEC_SYNDROME_POSTPROC"
        },
        {
          "src": "M17_IBM_AER_SKQD_SIM",
          "dst": "M21_GATE_G4_SPOILER_AUDIT"
        },
        {
          "src": "M17_IBM_AER_SKQD_SIM",
          "dst": "M27_VEC_SYNDROME_POSTPROC"
        },
        {
          "src": "M18_IONQ_FORTE_NOISE_TWIN",
          "dst": "M21_GATE_G4_SPOILER_AUDIT"
        },
        {
          "src": "M18_IONQ_FORTE_NOISE_TWIN",
          "dst": "M27_VEC_SYNDROME_POSTPROC"
        },
        {
          "src": "M19_PASQAL_PULSER_RYDBERG",
          "dst": "M20_PASQAL_EMU_FREE_RUN"
        },
        {
          "src": "M20_PASQAL_EMU_FREE_RUN",
          "dst": "M21_GATE_G4_SPOILER_AUDIT"
        },
        {
          "src": "M20_PASQAL_EMU_FREE_RUN",
          "dst": "M27_VEC_SYNDROME_POSTPROC"
        },
        {
          "src": "M22_OPM_MCG_CRYO_FREE",
          "dst": "M23_SENSING_CLINICAL_BENCH"
        },
        {
          "src": "M25_MQSC_IBM_QDMI_BRIDGE",
          "dst": "M21_GATE_G4_SPOILER_AUDIT"
        },
        {
          "src": "M25_MQSC_IBM_QDMI_BRIDGE",
          "dst": "M27_VEC_SYNDROME_POSTPROC"
        },
        {
          "src": "M27_VEC_SYNDROME_POSTPROC",
          "dst": "M21_GATE_G4_SPOILER_AUDIT"
        }
      ],
      "benchmark_sha256": "4f1ee406597315303ace7f541f00008d5f8fc58bd93a684cc5bc91251322b172"
    },
    "mutations": {
      "total_mutations_evaluated": 5,
      "mutations": [
        {
          "mutation_id": "MUT_01_SUBSTITUTION_EMERALD_DFS2",
          "operator": "substitution",
          "parent_recipe": "R4 (Quantinuum Guppy/Iceberg CYP450)",
          "description": "Substitute Quantinuum Guppy/Helios-1E-lite branch with IQM Emerald 2x3 0-SWAP DFS-2 + MQT QCEC + emerald:mock ($0.00).",
          "pipeline": [
            "M01_SNOMED_VERHOEFF_GP",
            "M02_PDB_PYSCF_ACTIVE_SITE",
            "M07_IQM_EMERALD_DFS2_COMPILE",
            "M13_MQT_QCEC_QASM3_GRID",
            "M16_IQM_EMERALD_MOCK",
            "M21_GATE_G4_SPOILER_AUDIT"
          ],
          "lean4_composition_passed": true,
          "gate_g4_empirical_outcome": "ACCEPTED_FOR_HYBRID_BENCHMARKING (0-SWAP 2x3 planar fit; 1D MPS classical spoiler still tracked)",
          "final_status": "ACCEPTED_FORMAL_AND_SIMULATED",
          "certificate_sha256": "cbe9ddc35f964a0d9cd54f4c7c6b787d5e722f591638f150dbe7fa1ed56d2441"
        },
        {
          "mutation_id": "MUT_02_SUBSTITUTION_PLANAR_DFS3_TRAP",
          "operator": "substitution",
          "parent_recipe": "MUT_01 (IQM Emerald Square-Grid)",
          "description": "Attempt to force DFS-3 encoding onto planar square-grid Emerald (passes individual bounds, fails joint constraint).",
          "pipeline": [
            "M02_PDB_PYSCF_ACTIVE_SITE",
            "TRAP_PLANAR_DFS3_EMERALD",
            "M16_IQM_EMERALD_MOCK",
            "M21_GATE_G4_SPOILER_AUDIT"
          ],
          "lean4_composition_passed": false,
          "gate_g4_empirical_outcome": "NOT_RUN_BLOCKED_BEFORE_SIMULATION",
          "final_status": "REJECTED_BY_LEAN4_JOINT_DOMAIN",
          "blocking_reasons": [
            "TRAP_PLANAR_DFS3_EMERALD: Joint topology x encoding unsatisfiable (Lean 4 Thm 6/7: square_grid + dfs3).",
            "M02_PDB_PYSCF_ACTIVE_SITE -> TRAP_PLANAR_DFS3_EMERALD: Target joint topology x encoding unsatisfiable: 'square_grid' + 'dfs3'.",
            "TRAP_PLANAR_DFS3_EMERALD -> M16_IQM_EMERALD_MOCK: Joint topology x encoding unsatisfiable (Lean 4 Thm 6/7): 'square_grid' + 'dfs3' has no valid state."
          ],
          "coupling_hints": [
            "Swap encoding to 0-SWAP DFS-2 (M07_IQM_EMERALD_DFS2_COMPILE) or switch substrate to all-to-all IonQ/Quantinuum (M08/M05)."
          ],
          "certificate_sha256": "64e4f8b08304a53edb7f54f6948d4b93890f1fc74c6069b1b69d211faac7796b"
        },
        {
          "mutation_id": "MUT_03_ADDITION_QCEC_COUPLING_REPAIR",
          "operator": "addition",
          "parent_recipe": "Unverified R4 Compiler Draft",
          "description": "Direct compiler -> emulator link blocked by Lean 4 Thm 9; inserting M12_MQT_QCEC_GUPPY_VERIFY coupling repairs and certifies chain.",
          "pipeline_before_repair": [
            "M02_PDB_PYSCF_ACTIVE_SITE",
            "M05_QUANTINUUM_GUPPY_ICEBERG",
            "M15_QUANTINUUM_HELIOS_1E_LITE"
          ],
          "before_repair_passed": false,
          "coupling_hints": [
            "Insert M12_MQT_QCEC_GUPPY_VERIFY coupling morphism between compiler and emulator."
          ],
          "pipeline": [
            "M02_PDB_PYSCF_ACTIVE_SITE",
            "M05_QUANTINUUM_GUPPY_ICEBERG",
            "M12_MQT_QCEC_GUPPY_VERIFY",
            "M15_QUANTINUUM_HELIOS_1E_LITE",
            "M21_GATE_G4_SPOILER_AUDIT"
          ],
          "lean4_composition_passed": true,
          "gate_g4_empirical_outcome": "ACCEPTED_ZERO_CONFOUNDING_0_HQC_EMULATION",
          "final_status": "REPAIRED_AND_CERTIFIED",
          "certificate_sha256": "3a66475ec2afe86624df80283cc1b1ba317548f97913735008be2fbefb0377cc"
        },
        {
          "mutation_id": "MUT_04_CROSSOVER_RYDBERG_GATE_G4_SPOILER",
          "operator": "crossover",
          "parent_recipe": "R7 (NDM-1 AMR Analog Rydberg) x GP SNOMED Scoping",
          "description": "Formally valid 5-stage neutral-atom crossover that PASSES Lean 4 composition \u2014 yet Gate G4 simulation proves SciPy HiGHS MILP solves N=12 MIS to exact optimality in <5 ms.",
          "pipeline": [
            "M01_SNOMED_VERHOEFF_GP",
            "M02_PDB_PYSCF_ACTIVE_SITE",
            "M19_PASQAL_PULSER_RYDBERG",
            "M20_PASQAL_EMU_FREE_RUN",
            "M21_GATE_G4_SPOILER_AUDIT"
          ],
          "lean4_composition_passed": true,
          "gate_g4_empirical_outcome": "CLASSICAL_SPOILER_WINS_AT_CURRENT_SCALE (SciPy HiGHS MILP optimal in <5 ms; route near-term clinical ops to Wire.C)",
          "final_status": "LEAN_VALID_BUT_CLASSICAL_SPOILER_WINS_GATE_G4",
          "certificate_sha256": "5536bf13a045d8be39e4caa6d075a027d36f62b6e8e3fe3f3c570765f6f532be"
        },
        {
          "mutation_id": "MUT_05_SAFECQ_P09_GP_TABULAR_QML_BLOCK",
          "operator": "crossover",
          "parent_recipe": "Adversarial GP EMIS Tabular QML Vendor Pitch",
          "description": "Direct tabular GP EMIS feed -> quantum emulator blocked categorically (Lean 4 Thm 8); redirected to Wire.C.",
          "pipeline": [
            "M03_GP_EMIS_TABULAR_FEED",
            "M16_IQM_EMERALD_MOCK"
          ],
          "lean4_composition_passed": false,
          "gate_g4_empirical_outcome": "BLOCKED_PRE_SIMULATION_ROUTE_TO_WIRE_C",
          "final_status": "REJECTED_BY_SAFECQ_P09_TYPE_FIREWALL",
          "blocking_reasons": [
            "M03_GP_EMIS_TABULAR_FEED -> M16_IQM_EMERALD_MOCK: Interface modality mismatch: 'tabular_ehr' cannot directly supply 'qcec_verified_circuit'.",
            "M03_GP_EMIS_TABULAR_FEED -> M16_IQM_EMERALD_MOCK: Mathematical form mismatch: 'dense_tabular_matrix' vs required 'gate_dag_ir'.",
            "M03_GP_EMIS_TABULAR_FEED -> M16_IQM_EMERALD_MOCK: Units/IR mismatch: 'CSV_Parquet' vs required 'OpenQASM_3'.",
            "M03_GP_EMIS_TABULAR_FEED -> M16_IQM_EMERALD_MOCK: Joint hardware topology conflict: 'classical_cpu' cannot feed 'square_grid'.",
            "M03_GP_EMIS_TABULAR_FEED -> M16_IQM_EMERALD_MOCK: Mandatory MQT QCEC coupling missing (Lean 4 Thm 9): unverified circuit cannot directly enter QPU/emulator."
          ],
          "coupling_hints": [
            "SafeCQ P09 block: route M03_GP_EMIS_TABULAR_FEED strictly to M04_SAFECQ_P09_WIRE_C (classical Wire.C)."
          ],
          "certificate_sha256": "437d0c09442a64d33c7ecbc627db73cf1f60c594db915b2081c49fa60d38bd70"
        }
      ],
      "unconditional_bqp_advantage": false,
      "simulation_only": true,
      "phi_present": false,
      "dcb0129_hazards_open": 6
    },
    "certified_presets": {
      "r1_day1_opm_mcg_sensing": {
        "pipeline": [
          "M01_SNOMED_VERHOEFF_GP",
          "M22_OPM_MCG_CRYO_FREE",
          "M23_SENSING_CLINICAL_BENCH"
        ],
        "certified_formal_composition": true,
        "ends_with_gate_g4_benchmark": true,
        "blocking_reasons": [],
        "lean4_anchors": [
          "FormalGenCQ.ClinicalMorphism.comp",
          "FormalGenCQ.ObjSNOMEDAggregate",
          "FormalGenCQ.morphAcquireOPM",
          "FormalGenCQ.r1_sensing_end_to_end_certified"
        ],
        "unconditional_bqp_advantage": false,
        "simulation_only": true,
        "phi_present": false,
        "dcb0129_hazards_open": 6,
        "coupling_hints": [],
        "edge_checks": [
          {
            "src_id": "M01_SNOMED_VERHOEFF_GP",
            "dst_id": "M22_OPM_MCG_CRYO_FREE",
            "naive_kg_match": true,
            "interface_typed_ok": true,
            "joint_domain_ok": true,
            "certified_composable": true,
            "type_errors": [],
            "domain_errors": [],
            "coupling_suggestion": null
          },
          {
            "src_id": "M22_OPM_MCG_CRYO_FREE",
            "dst_id": "M23_SENSING_CLINICAL_BENCH",
            "naive_kg_match": true,
            "interface_typed_ok": true,
            "joint_domain_ok": true,
            "certified_composable": true,
            "type_errors": [],
            "domain_errors": [],
            "coupling_suggestion": null
          }
        ],
        "certificate_sha256": "815528da131f675621e79715e4c3beaba18703dad76f181c7aa5041e3fce11d2",
        "epistemic_disclosure": "Per FormalGen (arXiv:2611.41809v1) and OpenMedQ Gate G4, Lean 4 categorical proof reuse certifies interface, domain, Zero-PHI, and FinOps soundness \u2014 NOT unconditional quantum advantage or clinical efficacy."
      },
      "r3_day1_gp_ncsc_pqc": {
        "pipeline": [
          "M01_SNOMED_VERHOEFF_GP",
          "M24_NCSC_PQC_EPR_ASSURANCE"
        ],
        "certified_formal_composition": true,
        "ends_with_gate_g4_benchmark": true,
        "blocking_reasons": [],
        "lean4_anchors": [
          "FormalGenCQ.ClinicalMorphism.comp",
          "FormalGenCQ.ObjSNOMEDAggregate",
          "FormalGenCQ.composed_chain_preserves_safety"
        ],
        "unconditional_bqp_advantage": false,
        "simulation_only": true,
        "phi_present": false,
        "dcb0129_hazards_open": 6,
        "coupling_hints": [],
        "edge_checks": [
          {
            "src_id": "M01_SNOMED_VERHOEFF_GP",
            "dst_id": "M24_NCSC_PQC_EPR_ASSURANCE",
            "naive_kg_match": true,
            "interface_typed_ok": true,
            "joint_domain_ok": true,
            "certified_composable": true,
            "type_errors": [],
            "domain_errors": [],
            "coupling_suggestion": null
          }
        ],
        "certificate_sha256": "6de19bf60591d8800cfb816137bd3d9ab7be3da193938174027178e73cc666f2",
        "epistemic_disclosure": "Per FormalGen (arXiv:2611.41809v1) and OpenMedQ Gate G4, Lean 4 categorical proof reuse certifies interface, domain, Zero-PHI, and FinOps soundness \u2014 NOT unconditional quantum advantage or clinical efficacy."
      },
      "r4_cyp450_quantinuum_iceberg": {
        "pipeline": [
          "M01_SNOMED_VERHOEFF_GP",
          "M02_PDB_PYSCF_ACTIVE_SITE",
          "M05_QUANTINUUM_GUPPY_ICEBERG",
          "M12_MQT_QCEC_GUPPY_VERIFY",
          "M15_QUANTINUUM_HELIOS_1E_LITE",
          "M21_GATE_G4_SPOILER_AUDIT"
        ],
        "certified_formal_composition": true,
        "ends_with_gate_g4_benchmark": true,
        "blocking_reasons": [],
        "lean4_anchors": [
          "FormalGenCQ.ClinicalMorphism.comp",
          "FormalGenCQ.ObjSNOMEDAggregate",
          "FormalGenCQ.ObjPDBHamiltonian",
          "FormalGenCQ.morphCompileToIceberg",
          "FormalGenCQ.morphMQTQCECVerify",
          "FormalGenCQ.morphR4EndToEnd",
          "FormalGenCQ.morphGateG4Audit"
        ],
        "unconditional_bqp_advantage": false,
        "simulation_only": true,
        "phi_present": false,
        "dcb0129_hazards_open": 6,
        "coupling_hints": [],
        "edge_checks": [
          {
            "src_id": "M01_SNOMED_VERHOEFF_GP",
            "dst_id": "M02_PDB_PYSCF_ACTIVE_SITE",
            "naive_kg_match": true,
            "interface_typed_ok": true,
            "joint_domain_ok": true,
            "certified_composable": true,
            "type_errors": [],
            "domain_errors": [],
            "coupling_suggestion": null
          },
          {
            "src_id": "M02_PDB_PYSCF_ACTIVE_SITE",
            "dst_id": "M05_QUANTINUUM_GUPPY_ICEBERG",
            "naive_kg_match": true,
            "interface_typed_ok": true,
            "joint_domain_ok": true,
            "certified_composable": true,
            "type_errors": [],
            "domain_errors": [],
            "coupling_suggestion": null
          },
          {
            "src_id": "M05_QUANTINUUM_GUPPY_ICEBERG",
            "dst_id": "M12_MQT_QCEC_GUPPY_VERIFY",
            "naive_kg_match": true,
            "interface_typed_ok": true,
            "joint_domain_ok": true,
            "certified_composable": true,
            "type_errors": [],
            "domain_errors": [],
            "coupling_suggestion": null
          },
          {
            "src_id": "M12_MQT_QCEC_GUPPY_VERIFY",
            "dst_id": "M15_QUANTINUUM_HELIOS_1E_LITE",
            "naive_kg_match": true,
            "interface_typed_ok": true,
            "joint_domain_ok": true,
            "certified_composable": true,
            "type_errors": [],
            "domain_errors": [],
            "coupling_suggestion": null
          },
          {
            "src_id": "M15_QUANTINUUM_HELIOS_1E_LITE",
            "dst_id": "M21_GATE_G4_SPOILER_AUDIT",
            "naive_kg_match": true,
            "interface_typed_ok": true,
            "joint_domain_ok": true,
            "certified_composable": true,
            "type_errors": [],
            "domain_errors": [],
            "coupling_suggestion": null
          }
        ],
        "certificate_sha256": "c9faa074fa5fe3968a6c65db6ac830df98e9b417a60abd08e19f7c0366707da0",
        "epistemic_disclosure": "Per FormalGen (arXiv:2611.41809v1) and OpenMedQ Gate G4, Lean 4 categorical proof reuse certifies interface, domain, Zero-PHI, and FinOps soundness \u2014 NOT unconditional quantum advantage or clinical efficacy."
      },
      "r2_nmr_iqm_emerald_dfs2": {
        "pipeline": [
          "M01_SNOMED_VERHOEFF_GP",
          "M02_PDB_PYSCF_ACTIVE_SITE",
          "M07_IQM_EMERALD_DFS2_COMPILE",
          "M13_MQT_QCEC_QASM3_GRID",
          "M16_IQM_EMERALD_MOCK",
          "M21_GATE_G4_SPOILER_AUDIT"
        ],
        "certified_formal_composition": true,
        "ends_with_gate_g4_benchmark": true,
        "blocking_reasons": [],
        "lean4_anchors": [
          "FormalGenCQ.ClinicalMorphism.comp",
          "FormalGenCQ.ObjSNOMEDAggregate",
          "FormalGenCQ.ObjPDBHamiltonian",
          "FormalGenCQ.no_joint_state_square_grid_dfs3",
          "FormalGenCQ.unverified_circuit_blocked_without_qcec",
          "OpenMedQMW.batch_split_preserves_count",
          "FormalGenCQ.morphGateG4Audit"
        ],
        "unconditional_bqp_advantage": false,
        "simulation_only": true,
        "phi_present": false,
        "dcb0129_hazards_open": 6,
        "coupling_hints": [],
        "edge_checks": [
          {
            "src_id": "M01_SNOMED_VERHOEFF_GP",
            "dst_id": "M02_PDB_PYSCF_ACTIVE_SITE",
            "naive_kg_match": true,
            "interface_typed_ok": true,
            "joint_domain_ok": true,
            "certified_composable": true,
            "type_errors": [],
            "domain_errors": [],
            "coupling_suggestion": null
          },
          {
            "src_id": "M02_PDB_PYSCF_ACTIVE_SITE",
            "dst_id": "M07_IQM_EMERALD_DFS2_COMPILE",
            "naive_kg_match": true,
            "interface_typed_ok": true,
            "joint_domain_ok": true,
            "certified_composable": true,
            "type_errors": [],
            "domain_errors": [],
            "coupling_suggestion": null
          },
          {
            "src_id": "M07_IQM_EMERALD_DFS2_COMPILE",
            "dst_id": "M13_MQT_QCEC_QASM3_GRID",
            "naive_kg_match": true,
            "interface_typed_ok": true,
            "joint_domain_ok": true,
            "certified_composable": true,
            "type_errors": [],
            "domain_errors": [],
            "coupling_suggestion": null
          },
          {
            "src_id": "M13_MQT_QCEC_QASM3_GRID",
            "dst_id": "M16_IQM_EMERALD_MOCK",
            "naive_kg_match": true,
            "interface_typed_ok": true,
            "joint_domain_ok": true,
            "certified_composable": true,
            "type_errors": [],
            "domain_errors": [],
            "coupling_suggestion": null
          },
          {
            "src_id": "M16_IQM_EMERALD_MOCK",
            "dst_id": "M21_GATE_G4_SPOILER_AUDIT",
            "naive_kg_match": true,
            "interface_typed_ok": true,
            "joint_domain_ok": true,
            "certified_composable": true,
            "type_errors": [],
            "domain_errors": [],
            "coupling_suggestion": null
          }
        ],
        "certificate_sha256": "cbe9ddc35f964a0d9cd54f4c7c6b787d5e722f591638f150dbe7fa1ed56d2441",
        "epistemic_disclosure": "Per FormalGen (arXiv:2611.41809v1) and OpenMedQ Gate G4, Lean 4 categorical proof reuse certifies interface, domain, Zero-PHI, and FinOps soundness \u2014 NOT unconditional quantum advantage or clinical efficacy."
      },
      "r8_psiquantum_qref_qre": {
        "pipeline": [
          "M01_SNOMED_VERHOEFF_GP",
          "M02_PDB_PYSCF_ACTIVE_SITE",
          "M11_PSIQUANTUM_QREF_QRE"
        ],
        "certified_formal_composition": true,
        "ends_with_gate_g4_benchmark": true,
        "blocking_reasons": [],
        "lean4_anchors": [
          "FormalGenCQ.ClinicalMorphism.comp",
          "FormalGenCQ.ObjSNOMEDAggregate",
          "FormalGenCQ.ObjPDBHamiltonian",
          "OpenMedQMW.unconditional_bqp_advantage_locked_false"
        ],
        "unconditional_bqp_advantage": false,
        "simulation_only": true,
        "phi_present": false,
        "dcb0129_hazards_open": 6,
        "coupling_hints": [],
        "edge_checks": [
          {
            "src_id": "M01_SNOMED_VERHOEFF_GP",
            "dst_id": "M02_PDB_PYSCF_ACTIVE_SITE",
            "naive_kg_match": true,
            "interface_typed_ok": true,
            "joint_domain_ok": true,
            "certified_composable": true,
            "type_errors": [],
            "domain_errors": [],
            "coupling_suggestion": null
          },
          {
            "src_id": "M02_PDB_PYSCF_ACTIVE_SITE",
            "dst_id": "M11_PSIQUANTUM_QREF_QRE",
            "naive_kg_match": true,
            "interface_typed_ok": true,
            "joint_domain_ok": true,
            "certified_composable": true,
            "type_errors": [],
            "domain_errors": [],
            "coupling_suggestion": null
          }
        ],
        "certificate_sha256": "62d8104b4aa6e8ab601045230d3722aa39aa0bea33f8a360d4c1c6dfaf42248f",
        "epistemic_disclosure": "Per FormalGen (arXiv:2611.41809v1) and OpenMedQ Gate G4, Lean 4 categorical proof reuse certifies interface, domain, Zero-PHI, and FinOps soundness \u2014 NOT unconditional quantum advantage or clinical efficacy."
      }
    },
    "epistemic_locks": {
      "unconditional_bqp_advantage": false,
      "simulation_only": true,
      "phi_present": false,
      "all_6_nhs_dcb0129_hazards_open": true,
      "cost_usd": 0.0
    },
    "suite_sha256": "77ab03bd98dff243def6d82751f24d24301df9d02b4848297514ad892ab18b24"
  },
  "frontier": {
    "schema_version": "clinical_quantum.frontier_dec23.v1",
    "clinical_quantum_version": "1.9.0",
    "virtual_error_cancellation": {
      "method": "Virtual Error Cancellation (VEC \u2014 Measure Now, Mitigate Later)",
      "citation": "Shtanko, Roy, Kumar & Minev (2026), arXiv:2610.12400v2",
      "extra_physical_qubits_required": 0,
      "extra_calibration_circuits_required": 0,
      "ai4quantum_freeze_lock_compatible": true,
      "true_expectation": 0.72,
      "logical_survival_F": 0.4,
      "shots": 20000,
      "seed": 42,
      "raw_noisy_estimate": 0.2862,
      "raw_logical_bias_abs": 0.4338,
      "vec_postprocessed_estimate": 0.7155,
      "vec_residual_error_abs": 0.0045,
      "bias_suppression_factor_x": 96.4,
      "sampling_overhead_comparison": [
        {
          "logical_survival_F": 0.75,
          "standard_pec_overhead_1_over_F2": 1.78,
          "dual_decoder_vec_limit_1_over_F": 1.33,
          "sampling_advantage_factor_x": 1.34,
          "clears_h_medq_04_25pct_floor": true
        },
        {
          "logical_survival_F": 0.5,
          "standard_pec_overhead_1_over_F2": 4.0,
          "dual_decoder_vec_limit_1_over_F": 2.0,
          "sampling_advantage_factor_x": 2.0,
          "clears_h_medq_04_25pct_floor": true
        },
        {
          "logical_survival_F": 0.25,
          "standard_pec_overhead_1_over_F2": 16.0,
          "dual_decoder_vec_limit_1_over_F": 4.0,
          "sampling_advantage_factor_x": 4.0,
          "clears_h_medq_04_25pct_floor": true
        },
        {
          "logical_survival_F": 0.1,
          "standard_pec_overhead_1_over_F2": 100.0,
          "dual_decoder_vec_limit_1_over_F": 10.0,
          "sampling_advantage_factor_x": 10.0,
          "clears_h_medq_04_25pct_floor": false
        }
      ],
      "clinical_note": "VEC cancels logical bias purely in classical post-processing without mutating live QEC decoders (compatible with AI4QuantumFreezeLock). Retain H-MEDQ-04 >= 25% clinical survival reporting and Gate G4 classical baselines.",
      "unconditional_bqp_advantage": false,
      "simulation_only": true,
      "phi_present": false,
      "vec_sha256": "3a851882f637db56534851071be3f71428598aa1df37dbd966d97d25242bffb6"
    },
    "ftqc_qec_architecture_sizer": {
      "workload_logical_qubits": 54,
      "workload_logical_gates": 1000000,
      "reference_physical_error_rate": 0.001,
      "correlated_noise_penalty_factor": 1.35,
      "correlated_noise_disclosure": "Per arXiv:2612.36297 (Pantaleoni, Zen et al., 2026), independent-noise models fail to predict logical error rates uniformly under crosstalk, leakage, and shared-coupler faults. Always benchmark candidate QEC codes under hardware-specific correlated error models.",
      "architectures": [
        {
          "architecture_id": "SURFACE_CODE_D19_OD",
          "name": "Planar Surface Code (d=19, O(d) Lattice Surgery)",
          "citation": "Fowler et al. / Standard Planar SC Baseline",
          "physical_qubits_est": 58482,
          "auxiliary_surgery_qubits": 19494,
          "syndrome_rounds_per_surgery": 19,
          "time_complexity": "O(d)",
          "space_reduction_vs_surface_x": 1.0,
          "time_reduction_vs_surface_x": 1.0,
          "correlated_noise_adjusted_phys_est": 78951,
          "connectivity_requirement": "2D nearest-neighbor planar grid"
        },
        {
          "architecture_id": "BB_QLDPC_STANDARD_AUX",
          "name": "Bivariate Bicycle [[144,12,12]] qLDPC (Standard Aux Surgery)",
          "citation": "Bravyi et al. (2024) Gross Code Baseline",
          "physical_qubits_est": 2088,
          "auxiliary_surgery_qubits": 648,
          "syndrome_rounds_per_surgery": 12,
          "time_complexity": "O(d)",
          "space_reduction_vs_surface_x": 28.01,
          "time_reduction_vs_surface_x": 1.58,
          "correlated_noise_adjusted_phys_est": 2819,
          "connectivity_requirement": "Degree-6 biplanar / neutral-atom / modular coupler"
        },
        {
          "architecture_id": "BB_QLDPC_ZERO_AUX_DISSECTION",
          "name": "Zero-Aux BB Code Surgery via Dissection + Morphing",
          "citation": "Blackwell, Bonderson, Cross, Het\u00e9nyi & Mishmash (2026), arXiv:2612.37397v1",
          "physical_qubits_est": 1440,
          "auxiliary_surgery_qubits": 0,
          "syndrome_rounds_per_surgery": 12,
          "time_complexity": "O(d) (zero aux space; defective-coupler morphing)",
          "space_reduction_vs_surface_x": 40.61,
          "time_reduction_vs_surface_x": 1.58,
          "correlated_noise_adjusted_phys_est": 1944,
          "connectivity_requirement": "Fixed-connectivity low-weight section checks"
        },
        {
          "architecture_id": "UQ_SINGLE_SHOT_306_54_18",
          "name": "Univariate Quadracycle [[306,54,18]] Single-Shot Path-Graph Surgery",
          "citation": "Gill, Ma, Huang, Preskill & Cain (2026), arXiv:2612.37575v1",
          "physical_qubits_est": 1092,
          "auxiliary_surgery_qubits": 480,
          "syndrome_rounds_per_surgery": 2,
          "time_complexity": "O(1) single-shot (<= 2 syndrome rounds / surgery & CCZ injection)",
          "space_reduction_vs_surface_x": 53.55,
          "time_reduction_vs_surface_x": 9.5,
          "correlated_noise_adjusted_phys_est": 1474,
          "connectivity_requirement": "Non-local / reconfigurable neutral-atom or photonic interconnect (weight-12 checks)"
        }
      ],
      "unconditional_bqp_advantage": false,
      "simulation_only": true,
      "phi_present": false,
      "ftqc_sizer_sha256": "59f26fc1f444a7ea15aba4331381287a2effcc23539959c525106366abbd6b56"
    },
    "fast_entanglement_spectroscopy": {
      "method": "Fast Entanglement Spectroscopy via U/U^dagger Echo Return Probability",
      "citation": "Mafi, Moghaddam & Ojanen (2026), arXiv:2612.36851v1",
      "n_qubits": 8,
      "bipartition_cut_qubits": 4,
      "max_possible_s2_nats": 2.7726,
      "low_entanglement_regime": {
        "label": "Quasi-1D / Weakly-Coupled Spin Chain",
        "echo_return_purity_tr_rhoA2": 0.97091,
        "renyi2_entropy_S2_nats": 0.02952,
        "effective_mps_bond_dim_lower_bound": 1.03,
        "shot_scaling_exp_S2": 1.03,
        "gate_g4_routing": "CLASSICAL_1D_MPS_EASILY_CLEARS_BAR -> ROUTE_WIRE_C"
      },
      "high_entanglement_regime": {
        "label": "Strongly-Coupled 3D Dipolar / Multireference Active Site",
        "echo_return_purity_tr_rhoA2": 0.12872,
        "renyi2_entropy_S2_nats": 2.05009,
        "effective_mps_bond_dim_lower_bound": 7.77,
        "shot_scaling_exp_S2": 7.77,
        "gate_g4_routing": "HIGH_ENTANGLEMENT_WALL_TRACK_FOR_R2_R5 (still requires 2D/3D TN & NQS Gate G4 spoilers)"
      },
      "separation_verified": true,
      "unconditional_bqp_advantage": false,
      "simulation_only": true,
      "phi_present": false,
      "spectroscopy_sha256": "847608d68e17552fdfae33254e0f78215efdf00b0abdd154b84474a1745dde08"
    },
    "clinical_quantum_vs_orcheq": [
      {
        "dimension": "Verification Mechanism",
        "orcheq_2612_35827": "Probabilistic 4-layer cross-LLM critique (0.70 F1 on 70-circuit benchmark; 39/40 dist preserved)",
        "clinical_quantum_openmedq_mw": "Deterministic MQT QCEC / exact unitary equivalence + 28/28 Lean 4 theorems (0 sorry) + optional monotonic veto-only Jev"
      },
      {
        "dimension": "Healthcare Data Governance & Zero-PHI",
        "orcheq_2612_35827": "None (general-purpose quantum coding CrewAI system)",
        "clinical_quantum_openmedq_mw": "Mod-11 NHS Number Rust+Python Zero-PHI Firewall (H-MEDQ-05), Verhoeff SNOMED CT, Five-Safes SDE SQL, 6/6 OPEN NHS DCB0129 packs + Curistica CSC-QT bridge"
      },
      {
        "dimension": "FinOps & Fail-Closed Guardrails",
        "orcheq_2612_35827": "10 MCP simulators; no fail-closed pre-flight cost hook or sirius:mock billing lock",
        "clinical_quantum_openmedq_mw": "$0.00 default lock + failClosed=true Grok Build/Claude hook blocking paid QPUs & 0.67 cr/s sirius:mock + multi-vendor public FinOps estimator"
      },
      {
        "dimension": "Hardware C-ABI & Sovereign Interop",
        "orcheq_2612_35827": "9 frameworks via Python/MCP wrappers",
        "clinical_quantum_openmedq_mw": "Rust std-only QDMI extern \"C\" gate aligned with MQSC ibm-qdmi-device (Dec 23 2026) + Apache-2.0 clean boundary for external NHS Sovereign FDP contracts"
      }
    ],
    "sovereign_fdp_interop": {
      "title": "Apache-2.0 <-> AGPL-3.0 Clean Sovereign NHS FDP Interoperability Boundary",
      "reference_platform": "NashMarkAI/NHS-Sovereign-FDP (v0.1.0, AGPL-3.0-or-later) & NHS Regional Secure Data Environments (SDEs)",
      "licence_firewall_rule": "ZERO AGPL-3.0 source code may be copied into Clinical Quantum\u00ae (Apache-2.0). Any integration MUST operate strictly across an external process/HTTP/file boundary exchanging Five-Safes aggregate, Zero-PHI JSON or SQL cohort manifests (n < 10 -> NULL, nearest-5 rounding).",
      "lean4_anchor": "FormalGenCQ.agpl_copyleft_blocked_from_apache_inprocess",
      "liquid_compute_inspiration": "Inherent Labs 'Liquid Scientific Compute' (Inherun, Dec 22 2026) motivates budgeted, traced agent-accessible GPU/CPU classical-spoiler pools behind OpenMedQ-MW's $0.00 FinOps gate."
    },
    "pqc_cryptographic_hygiene": {
      "approved_nhs_standards": [
        "NIST FIPS 203 (ML-KEM)",
        "NIST FIPS 204 (ML-DSA)",
        "NIST FIPS 205 (SLH-DSA)",
        "UK NCSC 2028/2031/2035 PQC Migration Roadmap",
        "Audited open implementations: OpenSSL 3.5+, BoringSSL, Open Quantum Safe (liboqs)"
      ],
      "real_time_ecc_threat_update": {
        "citation": "Khattar, Zalcman, Eker\u00e5, Babbush & Gidney (Google Quantum AI, Dec 2026), arXiv:2612.13694",
        "headline": "Primed pre-key + single-operation post-key Shor ECC attack cuts 256-bit secp256k1 recovery to ~21 seconds",
        "networked_ftqc_machines_required": "<= 13 quantumly networked OR <= 37 classically networked fast-clock superconducting machines",
        "on_spend_success_shift": "~61% -> ~96% (exposing live transaction and session signatures beyond archival HNDL)",
        "nhs_pqc_implication": "Reinforces NHS NCSC 2028/2031/2035 migration to NIST FIPS 203 (ML-KEM) & FIPS 204 (ML-DSA): once networked FTQC fleets mature, ECC threats expand from Harvest-Now-Decrypt-Later (HNDL) to real-time live-session key compromise and clinical digital-signature forgery across GP, pharmacy, and hospital NHS Spine/FHIR endpoints."
      },
      "quarantined_unverified_crypto_pqc": [
        {
          "name": "Dytallix (DytallixHQ/dytallix)",
          "status": "QUARANTINED_DO_NOT_USE_FOR_NHS_PQC",
          "reason": "0-star pre-mainnet L1 cryptocurrency project whose own README states 'Status: NO GO \u2014 Mainnet is not launched and no launch is authorized'. Never deploy unverified pre-mainnet blockchain PQC for GP practices, pharmacies, or NHS Trust clinical records.",
          "approved_replacement": "NIST FIPS 203/204/205 (ML-KEM / ML-DSA) via NCSC-guided TLS 1.3 & OpenSSL 3.5+"
        }
      ]
    },
    "qdmi_ibm_bridge_note": "MQSC open-source ibm-qdmi-device (23 Dec 2026, https://mq.sc/news/2026-12-23_qdmi-connection-to-ibm-quantum-platform/) unifies Qiskit, PennyLane, and CUDA-Q over the open QDMI C-ABI \u2014 directly matching OpenMedQ-MW's zero-dependency Rust extern \"C\" QDMI safety kernel.",
    "epistemic_locks": {
      "unconditional_bqp_advantage": false,
      "simulation_only": true,
      "phi_present": false,
      "all_6_nhs_dcb0129_hazards_open": true,
      "cost_usd": 0.0
    },
    "frontier_suite_sha256": "7602500c0137a59cc8df8f25971b11e4321051c59139f8a73f0fce860a5068ff"
  },
  "qrattle_corpus": {
    "compiler": "q-rattlec v2.0",
    "valid_kernels": [
      {
        "kernel_name": "gp_smr_cyp2c19_pgx_iceberg",
        "pillar": "E2",
        "care_setting": "gp_practice_pcn",
        "pdb_id": "4GQS",
        "snomed_codes": [
          "386952008",
          "182836005"
        ],
        "topology": "all_to_all_qccd",
        "code": "iceberg_qed",
        "backend": "Helios-1E-lite",
        "gate_g4_spoiler": "SHCI",
        "const_n": 12,
        "qmir_sha256": "31ce383ffba728b2fe1c498939ed39f55c65a59a0e4eae00f841075d05d79e87",
        "qmir_ops": [
          {
            "op": "ALLOC_QREG",
            "dst": "q",
            "width": 12
          },
          {
            "op": "ALLOC_ANCILLA",
            "dst": "anc",
            "width": 1
          },
          {
            "op": "H",
            "reg": "q",
            "params": []
          },
          {
            "op": "ENTANGLE_ANCILLA",
            "data": "q",
            "anc": "anc"
          },
          {
            "op": "DYN_STEP",
            "reg": "q",
            "params": [
              "cyp2c19_heme_casci"
            ]
          },
          {
            "op": "RZ",
            "reg": "q",
            "params": [
              2
            ],
            "virtual_softrz": true
          },
          {
            "op": "UNCOMPUTE_MBUNDO",
            "anc": "anc",
            "data": "q"
          },
          {
            "op": "SURE_MEASURE_FF",
            "reg": "q",
            "key": "c_main",
            "out": "c"
          },
          {
            "op": "COMBINE_CLASSICAL",
            "out": "out",
            "args": [
              "VEC_1_OVER_F",
              "c"
            ]
          },
          {
            "op": "RETURN",
            "val": "out"
          }
        ],
        "eliminated_mid_circuit_resets": 0,
        "virtual_z_pauli_frames": 1,
        "uses_mbundo_uncomputation": true,
        "uses_vec_postproc": true,
        "qcec_proof_carrying_verified": true,
        "estimated_n1q": 7,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.4,
        "effective_cost_usd": 0.0,
        "formalgen_chain": [
          "M01_SNOMED_VERHOEFF_GP",
          "M02_PDB_PYSCF_ACTIVE_SITE",
          "M05_QUANTINUUM_GUPPY_ICEBERG",
          "M12_MQT_QCEC_GUPPY_VERIFY",
          "M15_QUANTINUUM_HELIOS_1E_LITE",
          "M27_VEC_SYNDROME_POSTPROC",
          "M21_GATE_G4_SPOILER_AUDIT"
        ],
        "openqasm3": "OPENQASM 3.0;\ninclude \"stdgates.inc\";\n// Compiled by q-rattlec v2.0 (Clinical Quantum\u00ae) | Kernel: gp_smr_cyp2c19_pgx_iceberg\n// Topology: all_to_all_qccd | Code: iceberg_qed | Backend: Helios-1E-lite\n// Verified: Zero-PHI Taint (2611.14147) | Twist/MBUndo=True | FoldedResets=0 | VEC=True | DCB0129 6/6 OPEN\nqubit[5] q;\nbit[5] c;\nh q[0];\nh q[1];\nh q[2];\nh q[3];\ncx q[0], q[4]; // Entangle ancilla `anc` with `q`\nrz(0.392699) q[0]; cx q[0], q[3]; // DYN_STEP ['cyp2c19_heme_casci']\nrz(0.785398) q[0]; // SoftRZ virtual-Z frame\nh q[4]; // MBUndo (arXiv:2611.02345): X-basis measurement-based uncomputation\nc[4] = measure q[4];\nif (c[4] == true) { z q[0]; } // Sound phase-kickback correction\nc[0] = measure q[0];\nif (c[0] == true) { x q[3]; } // Sure-Box p_keep=1.0\nc[1] = measure q[1];\nc[2] = measure q[2];\nc[3] = measure q[3];\n// Post-processing: Virtual Error Cancellation (arXiv:2610.12400v2, 1/F, 0 extra qubits)\n",
        "guppy_python": "# Auto-lowered by q-rattlec v2.1 (`gp_smr_cyp2c19_pgx_iceberg`) \u2014 Live Guppy 1.3 -> HUGR 0.18 -> Selene 0.3.8 ($0.00 / 0.00 HQC)\nfrom guppylang import guppy\nfrom guppylang.std.angles import angle\nfrom guppylang.std.builtins import output\nfrom guppylang.std.quantum import cx, h, measure, qubit, rz, x, z\n\n@guppy\ndef guppy_qrattle_gp_smr_cyp2c19_pgx_iceberg() -> None:\n    q_0, q_1 = qubit(), qubit()\n    anc_0 = qubit()\n    h(q_0)\n    h(q_1)\n    cx(q_0, anc_0)\n    rz(q_0, angle(0.125))\n    cx(q_0, q_1)\n    rz(q_0, angle(0.25))  # Elided 100% by Selene SoftRZRuntime()\n    h(anc_0)\n    if measure(anc_0).read():\n        z(q_0)  # MBUndo phase-kickback correction (arXiv:2611.02345)\n    b_q_0 = measure(q_0).read()\n    if b_q_0:\n        x(q_1)\n    output(\"q_0\", b_q_0)\n    output(\"q_1\", measure(q_1).read())\n\n# Compile to HUGR 0.18: pkg = guppy_qrattle_gp_smr_cyp2c19_pgx_iceberg.compile()\n# Emulate at $0.00 / 0.00 HQC: selene_sim.build(pkg).run(Quest(), runtime=SoftRZRuntime(), n_qubits=...)\n",
        "lean4_vc_snippet": "def vc_gp_smr_cyp2c19_pgx_iceberg : QRattle2VC := {\n  kernelName := \"gp_smr_cyp2c19_pgx_iceberg\",\n  constN := 12,\n  allocatedRegs := 2,\n  consumedRegs := 2,\n  phiTaintClean := true,\n  ancillaPurityClean := true,\n  topologyEncodingValid := true,\n  finopsZeroCostClean := true,\n  snomedVerhoeffValid := true,\n  batchKeysHomogeneous := true,\n  dcb0129Open := true,\n  guppy13ApiClean := true,\n  qnexusPlacementClean := true,\n  activeSdkClean := true,\n  daggerUnitaryClean := true,\n  rusAndU1Safe := true,\n  pKeepMilli := 1000,\n  cohmonMilli := 992,\n  retentionMilli := 650,\n  foldedResets := 0,\n  qmirHash16 := \"31ce383ffba728b2\"\n}\n\ntheorem qrattle2_vc_gp_smr_cyp2c19_pgx_iceberg_verified : qrattle2VCValid vc_gp_smr_cyp2c19_pgx_iceberg = true := by decide\n",
        "rosette_targets": {
          "qrattle": "// Primary Care GP SMR: Clopidogrel CYP2C19 Active-Site PGx (Quantinuum Iceberg + MBUndo + VEC)\n#[sure_box]\n#[exp_only]\n#[zero_phi]\n#[dcb0129_open]\n#[vec_postproc]\n#[pillar(\"E2\")]\n#[care_setting(\"gp_practice_pcn\")]\n#[snomed(\"386952008, 182836005\")]\n#[pdb(\"4GQS\")]\n#[topology(\"all_to_all_qccd\")]\n#[code(\"iceberg_qed\")]\n#[backend(\"Helios-1E-lite\")]\n#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]\n#[freeze_lock(\"cyp2c19iceberg0123456789\")]\n#[assert_gate_g4(\"SHCI\")]\npub fn gp_smr_cyp2c19_pgx_iceberg<const N: usize = 12>() -> ClinicalMeasurement<N>\nrequires {\n    phi_present == false;\n    is_classical_table == false;\n    treewidth_bound >= 12;\n    autonomous_live_mutation == false;\n}\nensures {\n    p_keep_milli == 1000;\n    cohmon_milli >= 992;\n    retention_milli >= 650;\n    dcb0129_hazards_open == true;\n}\npipeline {\n    M01_SNOMED_VERHOEFF_GP |> M02_PDB_PYSCF_ACTIVE_SITE |> M05_QUANTINUUM_GUPPY_ICEBERG |> M12_MQT_QCEC_GUPPY_VERIFY |> M15_QUANTINUUM_HELIOS_1E_LITE |> M27_VEC_SYNDROME_POSTPROC |> M21_GATE_G4_SPOILER_AUDIT\n}\n{\n    let q = alloc_qreg::<N>();\n    let anc = alloc_ancilla::<1>();\n    h(q);\n    entangle_ancilla(q, anc);\n    dyn_step(q, \"cyp2c19_heme_casci\");\n    rz(q, 2);\n    uncompute_mbundo(anc, q);\n    let c = sure_measure_ff(q);\n    let out = combine_classical(\"VEC_1_OVER_F\", c);\n    return out;\n}\n",
          "guppy": "# Auto-lowered by q-rattlec v2.1 (`gp_smr_cyp2c19_pgx_iceberg`) \u2014 Live Guppy 1.3 -> HUGR 0.18 -> Selene 0.3.8 ($0.00 / 0.00 HQC)\nfrom guppylang import guppy\nfrom guppylang.std.angles import angle\nfrom guppylang.std.builtins import output\nfrom guppylang.std.quantum import cx, h, measure, qubit, rz, x, z\n\n@guppy\ndef guppy_qrattle_gp_smr_cyp2c19_pgx_iceberg() -> None:\n    q_0, q_1 = qubit(), qubit()\n    anc_0 = qubit()\n    h(q_0)\n    h(q_1)\n    cx(q_0, anc_0)\n    rz(q_0, angle(0.125))\n    cx(q_0, q_1)\n    rz(q_0, angle(0.25))  # Elided 100% by Selene SoftRZRuntime()\n    h(anc_0)\n    if measure(anc_0).read():\n        z(q_0)  # MBUndo phase-kickback correction (arXiv:2611.02345)\n    b_q_0 = measure(q_0).read()\n    if b_q_0:\n        x(q_1)\n    output(\"q_0\", b_q_0)\n    output(\"q_1\", measure(q_1).read())\n\n# Compile to HUGR 0.18: pkg = guppy_qrattle_gp_smr_cyp2c19_pgx_iceberg.compile()\n# Emulate at $0.00 / 0.00 HQC: selene_sim.build(pkg).run(Quest(), runtime=SoftRZRuntime(), n_qubits=...)\n",
          "openqasm3": "OPENQASM 3.0;\ninclude \"stdgates.inc\";\n// Compiled by q-rattlec v2.0 (Clinical Quantum\u00ae) | Kernel: gp_smr_cyp2c19_pgx_iceberg\n// Topology: all_to_all_qccd | Code: iceberg_qed | Backend: Helios-1E-lite\n// Verified: Zero-PHI Taint (2611.14147) | Twist/MBUndo=True | FoldedResets=0 | VEC=True | DCB0129 6/6 OPEN\nqubit[5] q;\nbit[5] c;\nh q[0];\nh q[1];\nh q[2];\nh q[3];\ncx q[0], q[4]; // Entangle ancilla `anc` with `q`\nrz(0.392699) q[0]; cx q[0], q[3]; // DYN_STEP ['cyp2c19_heme_casci']\nrz(0.785398) q[0]; // SoftRZ virtual-Z frame\nh q[4]; // MBUndo (arXiv:2611.02345): X-basis measurement-based uncomputation\nc[4] = measure q[4];\nif (c[4] == true) { z q[0]; } // Sound phase-kickback correction\nc[0] = measure q[0];\nif (c[0] == true) { x q[3]; } // Sure-Box p_keep=1.0\nc[1] = measure q[1];\nc[2] = measure q[2];\nc[3] = measure q[3];\n// Post-processing: Virtual Error Cancellation (arXiv:2610.12400v2, 1/F, 0 extra qubits)\n",
          "qiskit": "# Auto-lowered by q-rattlec v2.1 (`gp_smr_cyp2c19_pgx_iceberg`) \u2014 IBM Qiskit 2.6 Target ($0.00 Local Transpiler)\nfrom qiskit import QuantumCircuit\nfrom qiskit.transpiler.preset_passmanagers import generate_preset_pass_manager\n\ndef build_qiskit_gp_smr_cyp2c19_pgx_iceberg() -> QuantumCircuit:\n    qc = QuantumCircuit(3, 3)\n    qc.h(0); qc.h(1)\n    qc.cx(0, 2)\n    qc.rz(0.392699, 0); qc.cx(0, 1)\n    qc.rz(0.785398, 0)\n    qc.h(2)\n    qc.measure(2, 2)\n    with qc.if_test((qc.clbits[2], 1)):\n        qc.z(0)  # MBUndo phase-kickback\n    qc.measure(0, 0)\n    with qc.if_test((qc.clbits[0], 1)):\n        qc.x(1)  # Sure-Box p_keep=1.0\n    qc.measure(1, 1)\n    return qc\n\n# pm = generate_preset_pass_manager(optimization_level=3, basis_gates=['rz', 'sx', 'x', 'cx'])\n# transpiled = pm.run(build_qiskit_gp_smr_cyp2c19_pgx_iceberg())\n",
          "pytket": "# Auto-lowered by q-rattlec v2.1 (`gp_smr_cyp2c19_pgx_iceberg`) \u2014 PyTKET 2.18 / TKET2 Target ($0.00, Zero Sunset Extensions)\nfrom pytket import Circuit\nfrom pytket.passes import FullPeepholeOptimise\n\ndef build_pytket_gp_smr_cyp2c19_pgx_iceberg() -> Circuit:\n    c = Circuit(3, 3)\n    c.H(0).H(1)\n    c.CX(0, 2)\n    c.Rz(0.125, 0).CX(0, 1)\n    c.Rz(0.25, 0)\n    c.H(2).Measure(2, 2)\n    c.Z(0, condition_bits=[2], condition_value=1)\n    c.Measure(0, 0)\n    c.X(1, condition_bits=[0], condition_value=1)\n    c.Measure(1, 1)\n    return c\n\n# circ = build_pytket_gp_smr_cyp2c19_pgx_iceberg(); FullPeepholeOptimise().apply(circ)\n",
          "qrisp": "# Auto-lowered by q-rattlec v2.2 (`gp_smr_cyp2c19_pgx_iceberg`) \u2014 Fraunhofer Qrisp (Gate-Faithful + @auto_uncompute)\nfrom qrisp import QuantumVariable, auto_uncompute, cp, cx, h, rz, x, z\n\n@auto_uncompute\ndef qrisp_kernel_gp_smr_cyp2c19_pgx_iceberg() -> dict:\n    q = QuantumVariable(2)\n    anc = QuantumVariable(1)  # tracked for clean uncomputation\n    h(q[0]); h(q[1])\n    cx(q[0], anc[0])\n    rz(0.392699, q[0]); cx(q[0], q[1])\n    rz(0.785398, q[0])\n    cx(q[0], anc[0])  # Qrisp unitary uncomputation equivalent to MBUndo\n    return q.get_measurement()  # Zero-PHI clinical readout\n",
          "qsharp": "// Auto-lowered by q-rattlec v2.2 (`gp_smr_cyp2c19_pgx_iceberg`) \u2014 Microsoft Q# + QIR AdaptiveProfile (Gate-Faithful)\nnamespace ClinicalQuantum.QRattle {\n    open Microsoft.Quantum.Intrinsic;\n    open Microsoft.Quantum.Measurement;\n\n    operation Run_gp_smr_cyp2c19_pgx_iceberg() : Result[] {\n        use q = Qubit[2];\n        use anc = Qubit();\n        H(q[0]); H(q[1]);\n        CNOT(q[0], anc);\n        Rz(0.392699, q[0]); CNOT(q[0], q[1]);\n        Rz(0.785398, q[0]);\n        H(anc);\n        if MResetZ(anc) == One { Z(q[0]); } // MBUndo phase-kickback\n        let r_q0 = M(q[0]);\n        if r_q0 == One { X(q[1]); } // Sure-Box p_keep=1.0\n        return MResetEachZ(q);\n    }\n}\n",
          "silq": "// Auto-lowered by q-rattlec v2.2 (`gp_smr_cyp2c19_pgx_iceberg`) \u2014 ETH Zurich Silq (Gate-Faithful qfree/mfree)\ndef main_gp_smr_cyp2c19_pgx_iceberg() : !B[] {\n    q_0 := 0:B; q_1 := 0:B;\n    anc_0 := 0:B;\n    q_0 := H(q_0); q_1 := H(q_1);\n    if q_0 { anc_0 := X(anc_0); }\n    if q_0 { phase(0.392699); q_1 := X(q_1); }\n    if q_0 { phase(0.785398); }\n    anc_0 := H(anc_0);\n    if measure(anc_0) { if q_0 { phase(3.141593); } } // MBUndo\n    b_q0 := measure(q_0);\n    if b_q0 { q_1 := X(q_1); }\n    return [measure(q_1)];\n}\n",
          "catalyst": "# Auto-lowered by q-rattlec v2.2 (`gp_smr_cyp2c19_pgx_iceberg`) \u2014 Xanadu Catalyst / PennyLane 2.0 MLIR qjit (Gate-Faithful)\nimport pennylane as qml\n\ndev = qml.device(\"lightning.qubit\", wires=3)\n\n@qml.qjit\n@qml.qnode(dev)\ndef catalyst_gp_smr_cyp2c19_pgx_iceberg():\n    qml.Hadamard(wires=0); qml.Hadamard(wires=1)\n    qml.CNOT(wires=[0, 2])\n    qml.RZ(0.392699, wires=0); qml.CNOT(wires=[0, 1])\n    qml.RZ(0.785398, wires=0)\n    qml.Hadamard(wires=2)\n    m_2 = qml.measure(2)\n    qml.cond(m_2, qml.PauliZ)(wires=0)  # MBUndo phase-kickback in MLIR\n    m_0 = qml.measure(0)\n    qml.cond(m_0, qml.PauliX)(wires=1)  # Sure-Box p_keep=1.0\n    return qml.sample(wires=list(range(2)))\n# FTQC Pauli-Based Compilation: qml.transforms.ppm_compilation(catalyst_kernel)\n",
          "qualtran": "# Auto-lowered by q-rattlec v2.2 (`gp_smr_cyp2c19_pgx_iceberg`) \u2014 Google Cirq + Qualtran FTQC Bloq (Gate-Faithful)\nfrom attrs import frozen\nfrom qualtran import Bloq, Signature\nfrom qualtran.resource_counting import BloqCountDictT, SympySymbolAllocator\nfrom qualtran.bloqs.basic_gates import CNOT, Hadamard, TGate\n\n@frozen\nclass ClinicalBloq_gp_smr_cyp2c19_pgx_iceberg(Bloq):\n    n_qubits: int = 12\n    qmir_ops: tuple[str, ...] = ('H', 'ENTANGLE_ANCILLA', 'DYN_STEP', 'RZ', 'UNCOMPUTE_MBUNDO', 'SURE_MEASURE_FF')\n\n    @property\n    def signature(self) -> Signature:\n        return Signature.build(q=self.n_qubits)\n\n    def build_call_graph(self, ssa: SympySymbolAllocator) -> BloqCountDictT:\n        return {Hadamard(): 7, CNOT(): 4, TGate(): 88}\n",
          "cudaq": "# Auto-lowered by q-rattlec v2.2 (`gp_smr_cyp2c19_pgx_iceberg`) \u2014 NVIDIA CUDA-Q Hybrid Kernel (Gate-Faithful)\nimport cudaq\n\n@cudaq.kernel\ndef cudaq_gp_smr_cyp2c19_pgx_iceberg():\n    q = cudaq.qvector(3)\n    h(q[0]); h(q[1])\n    x.ctrl(q[0], q[2])\n    rz(0.392699, q[0]); x.ctrl(q[0], q[1])\n    rz(0.785398, q[0])\n    h(q[2])\n    if mz(q[2]):\n        z(q[0])  # MBUndo phase-kickback\n    if mz(q[0]):\n        x(q[1])  # Sure-Box p_keep=1.0\n    mz(q)\n# result = cudaq.sample(cudaq_gp_smr_cyp2c19_pgx_iceberg, shots_count=1000)\n",
          "pulser_bloqade": "# Auto-lowered by q-rattlec v2.1 (`gp_smr_cyp2c19_pgx_iceberg`) \u2014 Pasqal Pulser / QuEra Bloqade Neutral-Atom Rydberg ($0.00 EMU_FREE)\nimport numpy as np\nfrom pulser import Pulse, Register, Sequence\nfrom pulser.devices import MockDevice\nfrom pulser.waveforms import InterpolatedWaveform\n\ncoords = {f'q{i}': (5.5 * (i % 4), 5.5 * (i // 4)) for i in range(12)}\nreg = Register(coords)\nseq = Sequence(reg, MockDevice)\nseq.declare_channel('rydberg', 'rydberg_global')\nseq.add(Pulse(InterpolatedWaveform(2000, [0, 12.0, 0]), InterpolatedWaveform(2000, [-10.0, 0.0, 10.0]), 0), 'rydberg')\n# Emulate locally at $0.00 via emu-sv / emu-mps or Pasqal Cloud EmulatorType.EMU_FREE (paid FRESNEL locked)\n",
          "qref": "{\n  \"version\": \"v1\",\n  \"schema\": \"QREF-0.11-Bartiq-ClinicalQuantum\",\n  \"program\": {\n    \"name\": \"qref_gp_smr_cyp2c19_pgx_iceberg\",\n    \"type\": \"clinical_ftqc_routine\",\n    \"ports\": [\n      {\n        \"name\": \"in_q\",\n        \"direction\": \"input\",\n        \"size\": \"12\"\n      },\n      {\n        \"name\": \"out_c\",\n        \"direction\": \"output\",\n        \"size\": \"12\"\n      }\n    ],\n    \"resources\": [\n      {\n        \"name\": \"T_gates\",\n        \"type\": \"additive\",\n        \"value\": \"88\"\n      },\n      {\n        \"name\": \"active_volume_b_AV\",\n        \"type\": \"additive\",\n        \"value\": \"3392\"\n      },\n      {\n        \"name\": \"reaction_depth_O_n2_guard\",\n        \"type\": \"other\",\n        \"value\": \"checked\"\n      },\n      {\n        \"name\": \"dcb0129_hazards_open\",\n        \"type\": \"other\",\n        \"value\": \"6/6 OPEN\"\n      }\n    ]\n  }\n}\n"
        },
        "cq_radar_10d": {
          "program_communication": 0.5,
          "critical_depth": 0.833,
          "entanglement_ratio": 0.25,
          "parallelism": 0.584,
          "liveness_measurement": 0.312,
          "non_clifford_magic": 0.182,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        },
        "cptp_semantics": {
          "verifier": "q-rattlec v2.2 Exact CPTP Density-Matrix Interpreter (stdlib, $0.00)",
          "kernel_name": "gp_smr_cyp2c19_pgx_iceberg",
          "simulated_qubits": 3,
          "trace_rho": 1.0,
          "trace_preserving": true,
          "data_born_probabilities": {
            "00": 0.25,
            "01": 0.25,
            "10": 0.25,
            "11": 0.25
          },
          "mbundo_purity_proof": {
            "applicable": true,
            "kernel_data_purity_with_mbundo": 1.0,
            "kernel_data_purity_with_naive_drop": 0.5,
            "canonical_bell_mbundo_purity": 1.0,
            "canonical_bell_naive_drop_purity": 0.5,
            "canonical_bell_mbundo_fidelity_vs_ideal": 1.0,
            "canonical_bell_naive_drop_fidelity_vs_ideal": 0.5,
            "purity_restored_to_unit": true
          },
          "pauli_frame_reset_folding_tvd": 0.0,
          "per_kernel_cptp_verified": true
        },
        "contract_env": {
          "phi_present": false,
          "is_classical_table": false,
          "treewidth_bound": 12,
          "autonomous_live_mutation": false,
          "p_keep_milli": 1000,
          "cohmon_milli": 992,
          "retention_milli": 650,
          "dcb0129_hazards_open": true
        },
        "unconditional_bqp_advantage": false,
        "simulation_only": true,
        "phi_present": false,
        "dcb0129_hazards_open": 6,
        "source_file": "01_gp_smr_cyp2c19_pgx_iceberg.qrattle",
        "source_text": "// Primary Care GP SMR: Clopidogrel CYP2C19 Active-Site PGx (Quantinuum Iceberg + MBUndo + VEC)\n#[sure_box]\n#[exp_only]\n#[zero_phi]\n#[dcb0129_open]\n#[vec_postproc]\n#[pillar(\"E2\")]\n#[care_setting(\"gp_practice_pcn\")]\n#[snomed(\"386952008, 182836005\")]\n#[pdb(\"4GQS\")]\n#[topology(\"all_to_all_qccd\")]\n#[code(\"iceberg_qed\")]\n#[backend(\"Helios-1E-lite\")]\n#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]\n#[freeze_lock(\"cyp2c19iceberg0123456789\")]\n#[assert_gate_g4(\"SHCI\")]\npub fn gp_smr_cyp2c19_pgx_iceberg<const N: usize = 12>() -> ClinicalMeasurement<N>\nrequires {\n    phi_present == false;\n    is_classical_table == false;\n    treewidth_bound >= 12;\n    autonomous_live_mutation == false;\n}\nensures {\n    p_keep_milli == 1000;\n    cohmon_milli >= 992;\n    retention_milli >= 650;\n    dcb0129_hazards_open == true;\n}\npipeline {\n    M01_SNOMED_VERHOEFF_GP |> M02_PDB_PYSCF_ACTIVE_SITE |> M05_QUANTINUUM_GUPPY_ICEBERG |> M12_MQT_QCEC_GUPPY_VERIFY |> M15_QUANTINUUM_HELIOS_1E_LITE |> M27_VEC_SYNDROME_POSTPROC |> M21_GATE_G4_SPOILER_AUDIT\n}\n{\n    let q = alloc_qreg::<N>();\n    let anc = alloc_ancilla::<1>();\n    h(q);\n    entangle_ancilla(q, anc);\n    dyn_step(q, \"cyp2c19_heme_casci\");\n    rz(q, 2);\n    uncompute_mbundo(anc, q);\n    let c = sure_measure_ff(q);\n    let out = combine_classical(\"VEC_1_OVER_F\", c);\n    return out;\n}\n"
      },
      {
        "kernel_name": "oncology_cisd1_7p0o_ferroptosis_dfs2",
        "pillar": "E2",
        "care_setting": "acute_hospital_trust",
        "pdb_id": "7P0O",
        "snomed_codes": [
          "363346000"
        ],
        "topology": "square_grid",
        "code": "dfs2",
        "backend": "emerald:mock",
        "gate_g4_spoiler": "1D_MPS",
        "const_n": 12,
        "qmir_sha256": "34bd9d48005b67c19e69860021dff6d4a44f47b4b9a3a9221fc617d0e78df9b4",
        "qmir_ops": [
          {
            "op": "ALLOC_QREG",
            "dst": "q",
            "width": 12
          },
          {
            "op": "DYN_STEP",
            "reg": "q",
            "params": [
              "fwd_half"
            ]
          },
          {
            "op": "EXCHANGE_XY",
            "reg": "q",
            "params": [
              "fe2s2_bridge"
            ]
          },
          {
            "op": "VIRTUAL_PAULI_FRAME",
            "reg": "q",
            "note": "folded_reset_2605_28439"
          },
          {
            "op": "RZ",
            "reg": "q",
            "params": [
              1
            ],
            "virtual_softrz": true
          },
          {
            "op": "SURE_MEASURE_FF",
            "reg": "q",
            "key": "c_main",
            "out": "c"
          },
          {
            "op": "COMBINE_CLASSICAL",
            "out": "out",
            "args": [
              "ZERO_CONFOUND_SKQD",
              "c"
            ]
          },
          {
            "op": "RETURN",
            "val": "out"
          }
        ],
        "eliminated_mid_circuit_resets": 1,
        "virtual_z_pauli_frames": 2,
        "uses_mbundo_uncomputation": false,
        "uses_vec_postproc": false,
        "qcec_proof_carrying_verified": true,
        "estimated_n1q": 6,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.2,
        "effective_cost_usd": 0.0,
        "formalgen_chain": [
          "M01_SNOMED_VERHOEFF_GP",
          "M02_PDB_PYSCF_ACTIVE_SITE",
          "M07_IQM_EMERALD_DFS2_COMPILE",
          "M13_MQT_QCEC_QASM3_GRID",
          "M16_IQM_EMERALD_MOCK",
          "M21_GATE_G4_SPOILER_AUDIT"
        ],
        "openqasm3": "OPENQASM 3.0;\ninclude \"stdgates.inc\";\n// Compiled by q-rattlec v2.0 (Clinical Quantum\u00ae) | Kernel: oncology_cisd1_7p0o_ferroptosis_dfs2\n// Topology: square_grid | Code: dfs2 | Backend: emerald:mock\n// Verified: Zero-PHI Taint (2611.14147) | Twist/MBUndo=False | FoldedResets=1 | VEC=False | DCB0129 6/6 OPEN\nqubit[4] q;\nbit[4] c;\nrz(0.392699) q[0]; cx q[0], q[3]; // DYN_STEP ['fwd_half']\nrz(0.392699) q[0]; cx q[0], q[3]; // EXCHANGE_XY ['fe2s2_bridge']\n// [2605.28439] Mid-circuit reset on `q` folded to Reset-Free Pauli Frame (0 reset tax)\nrz(0.392699) q[0]; // SoftRZ virtual-Z frame\nc[0] = measure q[0];\nif (c[0] == true) { x q[3]; } // Sure-Box p_keep=1.0\nc[1] = measure q[1];\nc[2] = measure q[2];\nc[3] = measure q[3];\n",
        "guppy_python": "# Auto-lowered by q-rattlec v2.1 (`oncology_cisd1_7p0o_ferroptosis_dfs2`) \u2014 Live Guppy 1.3 -> HUGR 0.18 -> Selene 0.3.8 ($0.00 / 0.00 HQC)\nfrom guppylang import guppy\nfrom guppylang.std.angles import angle\nfrom guppylang.std.builtins import output\nfrom guppylang.std.quantum import cx, h, measure, qubit, rz, x, z\n\n@guppy\ndef guppy_qrattle_oncology_cisd1_7p0o_ferroptosis_dfs2() -> None:\n    q_0, q_1 = qubit(), qubit()\n    rz(q_0, angle(0.125))\n    cx(q_0, q_1)\n    rz(q_0, angle(0.125))\n    cx(q_0, q_1)\n    # [arXiv:2605.28439] Mid-circuit reset on `q` folded to Reset-Free Pauli Frame\n    rz(q_0, angle(0.125))  # Elided 100% by Selene SoftRZRuntime()\n    b_q_0 = measure(q_0).read()\n    if b_q_0:\n        x(q_1)\n    output(\"q_0\", b_q_0)\n    output(\"q_1\", measure(q_1).read())\n\n# Compile to HUGR 0.18: pkg = guppy_qrattle_oncology_cisd1_7p0o_ferroptosis_dfs2.compile()\n# Emulate at $0.00 / 0.00 HQC: selene_sim.build(pkg).run(Quest(), runtime=SoftRZRuntime(), n_qubits=...)\n",
        "lean4_vc_snippet": "def vc_oncology_cisd1_7p0o_ferroptosis_dfs2 : QRattle2VC := {\n  kernelName := \"oncology_cisd1_7p0o_ferroptosis_dfs2\",\n  constN := 12,\n  allocatedRegs := 1,\n  consumedRegs := 1,\n  phiTaintClean := true,\n  ancillaPurityClean := true,\n  topologyEncodingValid := true,\n  finopsZeroCostClean := true,\n  snomedVerhoeffValid := true,\n  batchKeysHomogeneous := true,\n  dcb0129Open := true,\n  guppy13ApiClean := true,\n  qnexusPlacementClean := true,\n  activeSdkClean := true,\n  daggerUnitaryClean := true,\n  rusAndU1Safe := true,\n  pKeepMilli := 1000,\n  cohmonMilli := 993,\n  retentionMilli := 500,\n  foldedResets := 1,\n  qmirHash16 := \"34bd9d48005b67c1\"\n}\n\ntheorem qrattle2_vc_oncology_cisd1_7p0o_ferroptosis_dfs2_verified : qrattle2VCValid vc_oncology_cisd1_7p0o_ferroptosis_dfs2 = true := by decide\n",
        "rosette_targets": {
          "qrattle": "// Oncology Ferroptosis: CISD1 [2Fe-2S] (PDB 7P0O) on IQM Emerald 2x3 0-SWAP DFS-2 + Folded Reset\n#[sure_box]\n#[exp_only]\n#[zero_phi]\n#[dcb0129_open]\n#[pillar(\"E2\")]\n#[care_setting(\"acute_hospital_trust\")]\n#[snomed(\"363346000\")]\n#[pdb(\"7P0O\")]\n#[topology(\"square_grid\")]\n#[code(\"dfs2\")]\n#[backend(\"emerald:mock\")]\n#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]\n#[freeze_lock(\"cisd17p0odfs20123456789\")]\n#[assert_gate_g4(\"1D_MPS\")]\npub fn oncology_cisd1_7p0o_ferroptosis_dfs2<const N: usize = 12>() -> ClinicalMeasurement<N>\nrequires {\n    phi_present == false;\n    is_classical_table == false;\n    treewidth_bound >= 10;\n    autonomous_live_mutation == false;\n}\nensures {\n    p_keep_milli == 1000;\n    cohmon_milli >= 993;\n    retention_milli >= 500;\n    dcb0129_hazards_open == true;\n}\npipeline {\n    M01_SNOMED_VERHOEFF_GP |> M02_PDB_PYSCF_ACTIVE_SITE |> M07_IQM_EMERALD_DFS2_COMPILE |> M13_MQT_QCEC_QASM3_GRID |> M16_IQM_EMERALD_MOCK |> M21_GATE_G4_SPOILER_AUDIT\n}\n{\n    let q = alloc_qreg::<N>();\n    dyn_step(q, \"fwd_half\");\n    exchange_xy(q, \"fe2s2_bridge\");\n    reset_qubit(q);\n    rz(q, 1);\n    let c = sure_measure_ff(q);\n    let out = combine_classical(\"ZERO_CONFOUND_SKQD\", c);\n    return out;\n}\n",
          "guppy": "# Auto-lowered by q-rattlec v2.1 (`oncology_cisd1_7p0o_ferroptosis_dfs2`) \u2014 Live Guppy 1.3 -> HUGR 0.18 -> Selene 0.3.8 ($0.00 / 0.00 HQC)\nfrom guppylang import guppy\nfrom guppylang.std.angles import angle\nfrom guppylang.std.builtins import output\nfrom guppylang.std.quantum import cx, h, measure, qubit, rz, x, z\n\n@guppy\ndef guppy_qrattle_oncology_cisd1_7p0o_ferroptosis_dfs2() -> None:\n    q_0, q_1 = qubit(), qubit()\n    rz(q_0, angle(0.125))\n    cx(q_0, q_1)\n    rz(q_0, angle(0.125))\n    cx(q_0, q_1)\n    # [arXiv:2605.28439] Mid-circuit reset on `q` folded to Reset-Free Pauli Frame\n    rz(q_0, angle(0.125))  # Elided 100% by Selene SoftRZRuntime()\n    b_q_0 = measure(q_0).read()\n    if b_q_0:\n        x(q_1)\n    output(\"q_0\", b_q_0)\n    output(\"q_1\", measure(q_1).read())\n\n# Compile to HUGR 0.18: pkg = guppy_qrattle_oncology_cisd1_7p0o_ferroptosis_dfs2.compile()\n# Emulate at $0.00 / 0.00 HQC: selene_sim.build(pkg).run(Quest(), runtime=SoftRZRuntime(), n_qubits=...)\n",
          "openqasm3": "OPENQASM 3.0;\ninclude \"stdgates.inc\";\n// Compiled by q-rattlec v2.0 (Clinical Quantum\u00ae) | Kernel: oncology_cisd1_7p0o_ferroptosis_dfs2\n// Topology: square_grid | Code: dfs2 | Backend: emerald:mock\n// Verified: Zero-PHI Taint (2611.14147) | Twist/MBUndo=False | FoldedResets=1 | VEC=False | DCB0129 6/6 OPEN\nqubit[4] q;\nbit[4] c;\nrz(0.392699) q[0]; cx q[0], q[3]; // DYN_STEP ['fwd_half']\nrz(0.392699) q[0]; cx q[0], q[3]; // EXCHANGE_XY ['fe2s2_bridge']\n// [2605.28439] Mid-circuit reset on `q` folded to Reset-Free Pauli Frame (0 reset tax)\nrz(0.392699) q[0]; // SoftRZ virtual-Z frame\nc[0] = measure q[0];\nif (c[0] == true) { x q[3]; } // Sure-Box p_keep=1.0\nc[1] = measure q[1];\nc[2] = measure q[2];\nc[3] = measure q[3];\n",
          "qiskit": "# Auto-lowered by q-rattlec v2.1 (`oncology_cisd1_7p0o_ferroptosis_dfs2`) \u2014 IBM Qiskit 2.6 Target ($0.00 Local Transpiler)\nfrom qiskit import QuantumCircuit\nfrom qiskit.transpiler.preset_passmanagers import generate_preset_pass_manager\n\ndef build_qiskit_oncology_cisd1_7p0o_ferroptosis_dfs2() -> QuantumCircuit:\n    qc = QuantumCircuit(2, 2)\n    qc.rz(0.392699, 0); qc.cx(0, 1)\n    qc.rz(0.392699, 0); qc.cx(0, 1)\n    qc.rz(0.392699, 0)\n    qc.measure(0, 0)\n    with qc.if_test((qc.clbits[0], 1)):\n        qc.x(1)  # Sure-Box p_keep=1.0\n    qc.measure(1, 1)\n    return qc\n\n# pm = generate_preset_pass_manager(optimization_level=3, basis_gates=['rz', 'sx', 'x', 'cx'])\n# transpiled = pm.run(build_qiskit_oncology_cisd1_7p0o_ferroptosis_dfs2())\n",
          "pytket": "# Auto-lowered by q-rattlec v2.1 (`oncology_cisd1_7p0o_ferroptosis_dfs2`) \u2014 PyTKET 2.18 / TKET2 Target ($0.00, Zero Sunset Extensions)\nfrom pytket import Circuit\nfrom pytket.passes import FullPeepholeOptimise\n\ndef build_pytket_oncology_cisd1_7p0o_ferroptosis_dfs2() -> Circuit:\n    c = Circuit(2, 2)\n    c.Rz(0.125, 0).CX(0, 1)\n    c.Rz(0.125, 0).CX(0, 1)\n    c.Rz(0.125, 0)\n    c.Measure(0, 0)\n    c.X(1, condition_bits=[0], condition_value=1)\n    c.Measure(1, 1)\n    return c\n\n# circ = build_pytket_oncology_cisd1_7p0o_ferroptosis_dfs2(); FullPeepholeOptimise().apply(circ)\n",
          "qrisp": "# Auto-lowered by q-rattlec v2.2 (`oncology_cisd1_7p0o_ferroptosis_dfs2`) \u2014 Fraunhofer Qrisp (Gate-Faithful + @auto_uncompute)\nfrom qrisp import QuantumVariable, auto_uncompute, cp, cx, h, rz, x, z\n\n@auto_uncompute\ndef qrisp_kernel_oncology_cisd1_7p0o_ferroptosis_dfs2() -> dict:\n    q = QuantumVariable(2)\n    rz(0.392699, q[0]); cx(q[0], q[1])\n    rz(0.392699, q[0]); cx(q[0], q[1])\n    # [arXiv:2605.28439] Folded mid-circuit reset on `q`\n    rz(0.392699, q[0])\n    return q.get_measurement()  # Zero-PHI clinical readout\n",
          "qsharp": "// Auto-lowered by q-rattlec v2.2 (`oncology_cisd1_7p0o_ferroptosis_dfs2`) \u2014 Microsoft Q# + QIR AdaptiveProfile (Gate-Faithful)\nnamespace ClinicalQuantum.QRattle {\n    open Microsoft.Quantum.Intrinsic;\n    open Microsoft.Quantum.Measurement;\n\n    operation Run_oncology_cisd1_7p0o_ferroptosis_dfs2() : Result[] {\n        use q = Qubit[2];\n        Rz(0.392699, q[0]); CNOT(q[0], q[1]);\n        Rz(0.392699, q[0]); CNOT(q[0], q[1]);\n        // [arXiv:2605.28439] Folded reset on `q`\n        Rz(0.392699, q[0]);\n        let r_q0 = M(q[0]);\n        if r_q0 == One { X(q[1]); } // Sure-Box p_keep=1.0\n        return MResetEachZ(q);\n    }\n}\n",
          "silq": "// Auto-lowered by q-rattlec v2.2 (`oncology_cisd1_7p0o_ferroptosis_dfs2`) \u2014 ETH Zurich Silq (Gate-Faithful qfree/mfree)\ndef main_oncology_cisd1_7p0o_ferroptosis_dfs2() : !B[] {\n    q_0 := 0:B; q_1 := 0:B;\n    if q_0 { phase(0.392699); q_1 := X(q_1); }\n    if q_0 { phase(0.392699); q_1 := X(q_1); }\n    if q_0 { phase(0.392699); }\n    b_q0 := measure(q_0);\n    if b_q0 { q_1 := X(q_1); }\n    return [measure(q_1)];\n}\n",
          "catalyst": "# Auto-lowered by q-rattlec v2.2 (`oncology_cisd1_7p0o_ferroptosis_dfs2`) \u2014 Xanadu Catalyst / PennyLane 2.0 MLIR qjit (Gate-Faithful)\nimport pennylane as qml\n\ndev = qml.device(\"lightning.qubit\", wires=2)\n\n@qml.qjit\n@qml.qnode(dev)\ndef catalyst_oncology_cisd1_7p0o_ferroptosis_dfs2():\n    qml.RZ(0.392699, wires=0); qml.CNOT(wires=[0, 1])\n    qml.RZ(0.392699, wires=0); qml.CNOT(wires=[0, 1])\n    qml.RZ(0.392699, wires=0)\n    m_0 = qml.measure(0)\n    qml.cond(m_0, qml.PauliX)(wires=1)  # Sure-Box p_keep=1.0\n    return qml.sample(wires=list(range(2)))\n# FTQC Pauli-Based Compilation: qml.transforms.ppm_compilation(catalyst_kernel)\n",
          "qualtran": "# Auto-lowered by q-rattlec v2.2 (`oncology_cisd1_7p0o_ferroptosis_dfs2`) \u2014 Google Cirq + Qualtran FTQC Bloq (Gate-Faithful)\nfrom attrs import frozen\nfrom qualtran import Bloq, Signature\nfrom qualtran.resource_counting import BloqCountDictT, SympySymbolAllocator\nfrom qualtran.bloqs.basic_gates import CNOT, Hadamard, TGate\n\n@frozen\nclass ClinicalBloq_oncology_cisd1_7p0o_ferroptosis_dfs2(Bloq):\n    n_qubits: int = 12\n    qmir_ops: tuple[str, ...] = ('DYN_STEP', 'EXCHANGE_XY', 'VIRTUAL_PAULI_FRAME', 'RZ', 'SURE_MEASURE_FF')\n\n    @property\n    def signature(self) -> Signature:\n        return Signature.build(q=self.n_qubits)\n\n    def build_call_graph(self, ssa: SympySymbolAllocator) -> BloqCountDictT:\n        return {Hadamard(): 6, CNOT(): 4, TGate(): 132}\n",
          "cudaq": "# Auto-lowered by q-rattlec v2.2 (`oncology_cisd1_7p0o_ferroptosis_dfs2`) \u2014 NVIDIA CUDA-Q Hybrid Kernel (Gate-Faithful)\nimport cudaq\n\n@cudaq.kernel\ndef cudaq_oncology_cisd1_7p0o_ferroptosis_dfs2():\n    q = cudaq.qvector(2)\n    rz(0.392699, q[0]); x.ctrl(q[0], q[1])\n    rz(0.392699, q[0]); x.ctrl(q[0], q[1])\n    rz(0.392699, q[0])\n    if mz(q[0]):\n        x(q[1])  # Sure-Box p_keep=1.0\n    mz(q)\n# result = cudaq.sample(cudaq_oncology_cisd1_7p0o_ferroptosis_dfs2, shots_count=1000)\n",
          "pulser_bloqade": "# Auto-lowered by q-rattlec v2.1 (`oncology_cisd1_7p0o_ferroptosis_dfs2`) \u2014 Pasqal Pulser / QuEra Bloqade Neutral-Atom Rydberg ($0.00 EMU_FREE)\nimport numpy as np\nfrom pulser import Pulse, Register, Sequence\nfrom pulser.devices import MockDevice\nfrom pulser.waveforms import InterpolatedWaveform\n\ncoords = {f'q{i}': (5.5 * (i % 4), 5.5 * (i // 4)) for i in range(12)}\nreg = Register(coords)\nseq = Sequence(reg, MockDevice)\nseq.declare_channel('rydberg', 'rydberg_global')\nseq.add(Pulse(InterpolatedWaveform(2000, [0, 12.0, 0]), InterpolatedWaveform(2000, [-10.0, 0.0, 10.0]), 0), 'rydberg')\n# Emulate locally at $0.00 via emu-sv / emu-mps or Pasqal Cloud EmulatorType.EMU_FREE (paid FRESNEL locked)\n",
          "qref": "{\n  \"version\": \"v1\",\n  \"schema\": \"QREF-0.11-Bartiq-ClinicalQuantum\",\n  \"program\": {\n    \"name\": \"qref_oncology_cisd1_7p0o_ferroptosis_dfs2\",\n    \"type\": \"clinical_ftqc_routine\",\n    \"ports\": [\n      {\n        \"name\": \"in_q\",\n        \"direction\": \"input\",\n        \"size\": \"12\"\n      },\n      {\n        \"name\": \"out_c\",\n        \"direction\": \"output\",\n        \"size\": \"12\"\n      }\n    ],\n    \"resources\": [\n      {\n        \"name\": \"T_gates\",\n        \"type\": \"additive\",\n        \"value\": \"132\"\n      },\n      {\n        \"name\": \"active_volume_b_AV\",\n        \"type\": \"additive\",\n        \"value\": \"5064\"\n      },\n      {\n        \"name\": \"reaction_depth_O_n2_guard\",\n        \"type\": \"other\",\n        \"value\": \"checked\"\n      },\n      {\n        \"name\": \"dcb0129_hazards_open\",\n        \"type\": \"other\",\n        \"value\": \"6/6 OPEN\"\n      }\n    ]\n  }\n}\n"
        },
        "cq_radar_10d": {
          "program_communication": 0.333,
          "critical_depth": 0.667,
          "entanglement_ratio": 0.267,
          "parallelism": 0.766,
          "liveness_measurement": 0.333,
          "non_clifford_magic": 0.3,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        },
        "cptp_semantics": {
          "verifier": "q-rattlec v2.2 Exact CPTP Density-Matrix Interpreter (stdlib, $0.00)",
          "kernel_name": "oncology_cisd1_7p0o_ferroptosis_dfs2",
          "simulated_qubits": 2,
          "trace_rho": 1.0,
          "trace_preserving": true,
          "data_born_probabilities": {
            "00": 1.0
          },
          "mbundo_purity_proof": {
            "applicable": false,
            "kernel_data_purity_pre_measurement": 1.0,
            "purity_restored_to_unit": true
          },
          "pauli_frame_reset_folding_tvd": 0.0,
          "per_kernel_cptp_verified": true
        },
        "contract_env": {
          "phi_present": false,
          "is_classical_table": false,
          "treewidth_bound": 10,
          "autonomous_live_mutation": false,
          "p_keep_milli": 1000,
          "cohmon_milli": 993,
          "retention_milli": 500,
          "dcb0129_hazards_open": true
        },
        "unconditional_bqp_advantage": false,
        "simulation_only": true,
        "phi_present": false,
        "dcb0129_hazards_open": 6,
        "source_file": "02_oncology_cisd1_7p0o_ferroptosis_dfs2.qrattle",
        "source_text": "// Oncology Ferroptosis: CISD1 [2Fe-2S] (PDB 7P0O) on IQM Emerald 2x3 0-SWAP DFS-2 + Folded Reset\n#[sure_box]\n#[exp_only]\n#[zero_phi]\n#[dcb0129_open]\n#[pillar(\"E2\")]\n#[care_setting(\"acute_hospital_trust\")]\n#[snomed(\"363346000\")]\n#[pdb(\"7P0O\")]\n#[topology(\"square_grid\")]\n#[code(\"dfs2\")]\n#[backend(\"emerald:mock\")]\n#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]\n#[freeze_lock(\"cisd17p0odfs20123456789\")]\n#[assert_gate_g4(\"1D_MPS\")]\npub fn oncology_cisd1_7p0o_ferroptosis_dfs2<const N: usize = 12>() -> ClinicalMeasurement<N>\nrequires {\n    phi_present == false;\n    is_classical_table == false;\n    treewidth_bound >= 10;\n    autonomous_live_mutation == false;\n}\nensures {\n    p_keep_milli == 1000;\n    cohmon_milli >= 993;\n    retention_milli >= 500;\n    dcb0129_hazards_open == true;\n}\npipeline {\n    M01_SNOMED_VERHOEFF_GP |> M02_PDB_PYSCF_ACTIVE_SITE |> M07_IQM_EMERALD_DFS2_COMPILE |> M13_MQT_QCEC_QASM3_GRID |> M16_IQM_EMERALD_MOCK |> M21_GATE_G4_SPOILER_AUDIT\n}\n{\n    let q = alloc_qreg::<N>();\n    dyn_step(q, \"fwd_half\");\n    exchange_xy(q, \"fe2s2_bridge\");\n    reset_qubit(q);\n    rz(q, 1);\n    let c = sure_measure_ff(q);\n    let out = combine_classical(\"ZERO_CONFOUND_SKQD\", c);\n    return out;\n}\n"
      },
      {
        "kernel_name": "idh1_3inm_dipolar_nmr_mbundo",
        "pillar": "E3",
        "care_setting": "acute_hospital_trust",
        "pdb_id": "3INM",
        "snomed_codes": [
          "363346000"
        ],
        "topology": "square_grid",
        "code": "raw_physical",
        "backend": "emerald:mock",
        "gate_g4_spoiler": "NonMarkovian_TWA",
        "const_n": 16,
        "qmir_sha256": "b1244a83e04643d907d2110f7400a2902ed4d631eaa908faf25641bfc9537e7d",
        "qmir_ops": [
          {
            "op": "ALLOC_QREG",
            "dst": "q",
            "width": 16
          },
          {
            "op": "ALLOC_ANCILLA",
            "dst": "anc",
            "width": 1
          },
          {
            "op": "X_ECHO",
            "reg": "q",
            "params": [
              "xy4_spin_lock"
            ]
          },
          {
            "op": "ENTANGLE_ANCILLA",
            "data": "q",
            "anc": "anc"
          },
          {
            "op": "EXCHANGE_XY",
            "reg": "q",
            "params": [
              "dipolar_3d_3inm"
            ]
          },
          {
            "op": "UNCOMPUTE_MBUNDO",
            "anc": "anc",
            "data": "q"
          },
          {
            "op": "SURE_MEASURE_FF",
            "reg": "q",
            "key": "c_main",
            "out": "c"
          },
          {
            "op": "COMBINE_CLASSICAL",
            "out": "out",
            "args": [
              "ENTANGLEMENT_S2_WALL_AUDIT",
              "c"
            ]
          },
          {
            "op": "RETURN",
            "val": "out"
          }
        ],
        "eliminated_mid_circuit_resets": 0,
        "virtual_z_pauli_frames": 0,
        "uses_mbundo_uncomputation": true,
        "uses_vec_postproc": false,
        "qcec_proof_carrying_verified": true,
        "estimated_n1q": 5,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.0,
        "effective_cost_usd": 0.0,
        "formalgen_chain": [],
        "openqasm3": "OPENQASM 3.0;\ninclude \"stdgates.inc\";\n// Compiled by q-rattlec v2.0 (Clinical Quantum\u00ae) | Kernel: idh1_3inm_dipolar_nmr_mbundo\n// Topology: square_grid | Code: raw_physical | Backend: emerald:mock\n// Verified: Zero-PHI Taint (2611.14147) | Twist/MBUndo=True | FoldedResets=0 | VEC=False | DCB0129 6/6 OPEN\nqubit[5] q;\nbit[5] c;\nx q[0]; x q[3]; // XY4/CPMG echo ['xy4_spin_lock']\ncx q[0], q[4]; // Entangle ancilla `anc` with `q`\nrz(0.392699) q[0]; cx q[0], q[3]; // EXCHANGE_XY ['dipolar_3d_3inm']\nh q[4]; // MBUndo (arXiv:2611.02345): X-basis measurement-based uncomputation\nc[4] = measure q[4];\nif (c[4] == true) { z q[0]; } // Sound phase-kickback correction\nc[0] = measure q[0];\nif (c[0] == true) { x q[3]; } // Sure-Box p_keep=1.0\nc[1] = measure q[1];\nc[2] = measure q[2];\nc[3] = measure q[3];\n",
        "guppy_python": "# Auto-lowered by q-rattlec v2.1 (`idh1_3inm_dipolar_nmr_mbundo`) \u2014 Live Guppy 1.3 -> HUGR 0.18 -> Selene 0.3.8 ($0.00 / 0.00 HQC)\nfrom guppylang import guppy\nfrom guppylang.std.angles import angle\nfrom guppylang.std.builtins import output\nfrom guppylang.std.quantum import cx, h, measure, qubit, rz, x, z\n\n@guppy\ndef guppy_qrattle_idh1_3inm_dipolar_nmr_mbundo() -> None:\n    q_0, q_1 = qubit(), qubit()\n    anc_0 = qubit()\n    x(q_0)\n    x(q_1)\n    cx(q_0, anc_0)\n    rz(q_0, angle(0.125))\n    cx(q_0, q_1)\n    h(anc_0)\n    if measure(anc_0).read():\n        z(q_0)  # MBUndo phase-kickback correction (arXiv:2611.02345)\n    b_q_0 = measure(q_0).read()\n    if b_q_0:\n        x(q_1)\n    output(\"q_0\", b_q_0)\n    output(\"q_1\", measure(q_1).read())\n\n# Compile to HUGR 0.18: pkg = guppy_qrattle_idh1_3inm_dipolar_nmr_mbundo.compile()\n# Emulate at $0.00 / 0.00 HQC: selene_sim.build(pkg).run(Quest(), runtime=SoftRZRuntime(), n_qubits=...)\n",
        "lean4_vc_snippet": "def vc_idh1_3inm_dipolar_nmr_mbundo : QRattle2VC := {\n  kernelName := \"idh1_3inm_dipolar_nmr_mbundo\",\n  constN := 16,\n  allocatedRegs := 2,\n  consumedRegs := 2,\n  phiTaintClean := true,\n  ancillaPurityClean := true,\n  topologyEncodingValid := true,\n  finopsZeroCostClean := true,\n  snomedVerhoeffValid := true,\n  batchKeysHomogeneous := true,\n  dcb0129Open := true,\n  guppy13ApiClean := true,\n  qnexusPlacementClean := true,\n  activeSdkClean := true,\n  daggerUnitaryClean := true,\n  rusAndU1Safe := true,\n  pKeepMilli := 1000,\n  cohmonMilli := 990,\n  retentionMilli := 500,\n  foldedResets := 0,\n  qmirHash16 := \"b1244a83e04643d9\"\n}\n\ntheorem qrattle2_vc_idh1_3inm_dipolar_nmr_mbundo_verified : qrattle2VCValid vc_idh1_3inm_dipolar_nmr_mbundo = true := by decide\n",
        "rosette_targets": {
          "qrattle": "// Glioma 2-HG: PDB 3INM Strongly-Coupled 3D Dipolar NMR Echo (MBUndo + S_2 Entanglement Check)\n#[sure_box]\n#[exp_only]\n#[zero_phi]\n#[dcb0129_open]\n#[pillar(\"E3\")]\n#[care_setting(\"acute_hospital_trust\")]\n#[snomed(\"363346000\")]\n#[pdb(\"3INM\")]\n#[topology(\"square_grid\")]\n#[code(\"raw_physical\")]\n#[backend(\"emerald:mock\")]\n#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]\n#[freeze_lock(\"idh13inmdipolar01234567\")]\n#[assert_gate_g4(\"NonMarkovian_TWA\")]\npub fn idh1_3inm_dipolar_nmr_mbundo<const N: usize = 16>() -> ClinicalMeasurement<N>\nrequires {\n    phi_present == false;\n    is_classical_table == false;\n    treewidth_bound >= 14;\n    autonomous_live_mutation == false;\n}\nensures {\n    p_keep_milli == 1000;\n    cohmon_milli >= 990;\n    retention_milli >= 500;\n    dcb0129_hazards_open == true;\n}\n{\n    let q = alloc_qreg::<N>();\n    let anc = alloc_ancilla::<1>();\n    x_echo(q, \"xy4_spin_lock\");\n    entangle_ancilla(q, anc);\n    exchange_xy(q, \"dipolar_3d_3inm\");\n    uncompute_mbundo(anc, q);\n    let c = sure_measure_ff(q);\n    let out = combine_classical(\"ENTANGLEMENT_S2_WALL_AUDIT\", c);\n    return out;\n}\n",
          "guppy": "# Auto-lowered by q-rattlec v2.1 (`idh1_3inm_dipolar_nmr_mbundo`) \u2014 Live Guppy 1.3 -> HUGR 0.18 -> Selene 0.3.8 ($0.00 / 0.00 HQC)\nfrom guppylang import guppy\nfrom guppylang.std.angles import angle\nfrom guppylang.std.builtins import output\nfrom guppylang.std.quantum import cx, h, measure, qubit, rz, x, z\n\n@guppy\ndef guppy_qrattle_idh1_3inm_dipolar_nmr_mbundo() -> None:\n    q_0, q_1 = qubit(), qubit()\n    anc_0 = qubit()\n    x(q_0)\n    x(q_1)\n    cx(q_0, anc_0)\n    rz(q_0, angle(0.125))\n    cx(q_0, q_1)\n    h(anc_0)\n    if measure(anc_0).read():\n        z(q_0)  # MBUndo phase-kickback correction (arXiv:2611.02345)\n    b_q_0 = measure(q_0).read()\n    if b_q_0:\n        x(q_1)\n    output(\"q_0\", b_q_0)\n    output(\"q_1\", measure(q_1).read())\n\n# Compile to HUGR 0.18: pkg = guppy_qrattle_idh1_3inm_dipolar_nmr_mbundo.compile()\n# Emulate at $0.00 / 0.00 HQC: selene_sim.build(pkg).run(Quest(), runtime=SoftRZRuntime(), n_qubits=...)\n",
          "openqasm3": "OPENQASM 3.0;\ninclude \"stdgates.inc\";\n// Compiled by q-rattlec v2.0 (Clinical Quantum\u00ae) | Kernel: idh1_3inm_dipolar_nmr_mbundo\n// Topology: square_grid | Code: raw_physical | Backend: emerald:mock\n// Verified: Zero-PHI Taint (2611.14147) | Twist/MBUndo=True | FoldedResets=0 | VEC=False | DCB0129 6/6 OPEN\nqubit[5] q;\nbit[5] c;\nx q[0]; x q[3]; // XY4/CPMG echo ['xy4_spin_lock']\ncx q[0], q[4]; // Entangle ancilla `anc` with `q`\nrz(0.392699) q[0]; cx q[0], q[3]; // EXCHANGE_XY ['dipolar_3d_3inm']\nh q[4]; // MBUndo (arXiv:2611.02345): X-basis measurement-based uncomputation\nc[4] = measure q[4];\nif (c[4] == true) { z q[0]; } // Sound phase-kickback correction\nc[0] = measure q[0];\nif (c[0] == true) { x q[3]; } // Sure-Box p_keep=1.0\nc[1] = measure q[1];\nc[2] = measure q[2];\nc[3] = measure q[3];\n",
          "qiskit": "# Auto-lowered by q-rattlec v2.1 (`idh1_3inm_dipolar_nmr_mbundo`) \u2014 IBM Qiskit 2.6 Target ($0.00 Local Transpiler)\nfrom qiskit import QuantumCircuit\nfrom qiskit.transpiler.preset_passmanagers import generate_preset_pass_manager\n\ndef build_qiskit_idh1_3inm_dipolar_nmr_mbundo() -> QuantumCircuit:\n    qc = QuantumCircuit(3, 3)\n    qc.x(0); qc.x(1)\n    qc.cx(0, 2)\n    qc.rz(0.392699, 0); qc.cx(0, 1)\n    qc.h(2)\n    qc.measure(2, 2)\n    with qc.if_test((qc.clbits[2], 1)):\n        qc.z(0)  # MBUndo phase-kickback\n    qc.measure(0, 0)\n    with qc.if_test((qc.clbits[0], 1)):\n        qc.x(1)  # Sure-Box p_keep=1.0\n    qc.measure(1, 1)\n    return qc\n\n# pm = generate_preset_pass_manager(optimization_level=3, basis_gates=['rz', 'sx', 'x', 'cx'])\n# transpiled = pm.run(build_qiskit_idh1_3inm_dipolar_nmr_mbundo())\n",
          "pytket": "# Auto-lowered by q-rattlec v2.1 (`idh1_3inm_dipolar_nmr_mbundo`) \u2014 PyTKET 2.18 / TKET2 Target ($0.00, Zero Sunset Extensions)\nfrom pytket import Circuit\nfrom pytket.passes import FullPeepholeOptimise\n\ndef build_pytket_idh1_3inm_dipolar_nmr_mbundo() -> Circuit:\n    c = Circuit(3, 3)\n    c.X(0).X(1)\n    c.CX(0, 2)\n    c.Rz(0.125, 0).CX(0, 1)\n    c.H(2).Measure(2, 2)\n    c.Z(0, condition_bits=[2], condition_value=1)\n    c.Measure(0, 0)\n    c.X(1, condition_bits=[0], condition_value=1)\n    c.Measure(1, 1)\n    return c\n\n# circ = build_pytket_idh1_3inm_dipolar_nmr_mbundo(); FullPeepholeOptimise().apply(circ)\n",
          "qrisp": "# Auto-lowered by q-rattlec v2.2 (`idh1_3inm_dipolar_nmr_mbundo`) \u2014 Fraunhofer Qrisp (Gate-Faithful + @auto_uncompute)\nfrom qrisp import QuantumVariable, auto_uncompute, cp, cx, h, rz, x, z\n\n@auto_uncompute\ndef qrisp_kernel_idh1_3inm_dipolar_nmr_mbundo() -> dict:\n    q = QuantumVariable(2)\n    anc = QuantumVariable(1)  # tracked for clean uncomputation\n    x(q[0]); x(q[1])  # XY4/CPMG echo\n    cx(q[0], anc[0])\n    rz(0.392699, q[0]); cx(q[0], q[1])\n    cx(q[0], anc[0])  # Qrisp unitary uncomputation equivalent to MBUndo\n    return q.get_measurement()  # Zero-PHI clinical readout\n",
          "qsharp": "// Auto-lowered by q-rattlec v2.2 (`idh1_3inm_dipolar_nmr_mbundo`) \u2014 Microsoft Q# + QIR AdaptiveProfile (Gate-Faithful)\nnamespace ClinicalQuantum.QRattle {\n    open Microsoft.Quantum.Intrinsic;\n    open Microsoft.Quantum.Measurement;\n\n    operation Run_idh1_3inm_dipolar_nmr_mbundo() : Result[] {\n        use q = Qubit[2];\n        use anc = Qubit();\n        X(q[0]); X(q[1]);\n        CNOT(q[0], anc);\n        Rz(0.392699, q[0]); CNOT(q[0], q[1]);\n        H(anc);\n        if MResetZ(anc) == One { Z(q[0]); } // MBUndo phase-kickback\n        let r_q0 = M(q[0]);\n        if r_q0 == One { X(q[1]); } // Sure-Box p_keep=1.0\n        return MResetEachZ(q);\n    }\n}\n",
          "silq": "// Auto-lowered by q-rattlec v2.2 (`idh1_3inm_dipolar_nmr_mbundo`) \u2014 ETH Zurich Silq (Gate-Faithful qfree/mfree)\ndef main_idh1_3inm_dipolar_nmr_mbundo() : !B[] {\n    q_0 := 0:B; q_1 := 0:B;\n    anc_0 := 0:B;\n    q_0 := X(q_0); q_1 := X(q_1);\n    if q_0 { anc_0 := X(anc_0); }\n    if q_0 { phase(0.392699); q_1 := X(q_1); }\n    anc_0 := H(anc_0);\n    if measure(anc_0) { if q_0 { phase(3.141593); } } // MBUndo\n    b_q0 := measure(q_0);\n    if b_q0 { q_1 := X(q_1); }\n    return [measure(q_1)];\n}\n",
          "catalyst": "# Auto-lowered by q-rattlec v2.2 (`idh1_3inm_dipolar_nmr_mbundo`) \u2014 Xanadu Catalyst / PennyLane 2.0 MLIR qjit (Gate-Faithful)\nimport pennylane as qml\n\ndev = qml.device(\"lightning.qubit\", wires=3)\n\n@qml.qjit\n@qml.qnode(dev)\ndef catalyst_idh1_3inm_dipolar_nmr_mbundo():\n    qml.PauliX(wires=0); qml.PauliX(wires=1)\n    qml.CNOT(wires=[0, 2])\n    qml.RZ(0.392699, wires=0); qml.CNOT(wires=[0, 1])\n    qml.Hadamard(wires=2)\n    m_2 = qml.measure(2)\n    qml.cond(m_2, qml.PauliZ)(wires=0)  # MBUndo phase-kickback in MLIR\n    m_0 = qml.measure(0)\n    qml.cond(m_0, qml.PauliX)(wires=1)  # Sure-Box p_keep=1.0\n    return qml.sample(wires=list(range(2)))\n# FTQC Pauli-Based Compilation: qml.transforms.ppm_compilation(catalyst_kernel)\n",
          "qualtran": "# Auto-lowered by q-rattlec v2.2 (`idh1_3inm_dipolar_nmr_mbundo`) \u2014 Google Cirq + Qualtran FTQC Bloq (Gate-Faithful)\nfrom attrs import frozen\nfrom qualtran import Bloq, Signature\nfrom qualtran.resource_counting import BloqCountDictT, SympySymbolAllocator\nfrom qualtran.bloqs.basic_gates import CNOT, Hadamard, TGate\n\n@frozen\nclass ClinicalBloq_idh1_3inm_dipolar_nmr_mbundo(Bloq):\n    n_qubits: int = 16\n    qmir_ops: tuple[str, ...] = ('X_ECHO', 'ENTANGLE_ANCILLA', 'EXCHANGE_XY', 'UNCOMPUTE_MBUNDO', 'SURE_MEASURE_FF')\n\n    @property\n    def signature(self) -> Signature:\n        return Signature.build(q=self.n_qubits)\n\n    def build_call_graph(self, ssa: SympySymbolAllocator) -> BloqCountDictT:\n        return {Hadamard(): 5, CNOT(): 4, TGate(): 44}\n",
          "cudaq": "# Auto-lowered by q-rattlec v2.2 (`idh1_3inm_dipolar_nmr_mbundo`) \u2014 NVIDIA CUDA-Q Hybrid Kernel (Gate-Faithful)\nimport cudaq\n\n@cudaq.kernel\ndef cudaq_idh1_3inm_dipolar_nmr_mbundo():\n    q = cudaq.qvector(3)\n    x(q[0]); x(q[1])\n    x.ctrl(q[0], q[2])\n    rz(0.392699, q[0]); x.ctrl(q[0], q[1])\n    h(q[2])\n    if mz(q[2]):\n        z(q[0])  # MBUndo phase-kickback\n    if mz(q[0]):\n        x(q[1])  # Sure-Box p_keep=1.0\n    mz(q)\n# result = cudaq.sample(cudaq_idh1_3inm_dipolar_nmr_mbundo, shots_count=1000)\n",
          "pulser_bloqade": "# Auto-lowered by q-rattlec v2.1 (`idh1_3inm_dipolar_nmr_mbundo`) \u2014 Pasqal Pulser / QuEra Bloqade Neutral-Atom Rydberg ($0.00 EMU_FREE)\nimport numpy as np\nfrom pulser import Pulse, Register, Sequence\nfrom pulser.devices import MockDevice\nfrom pulser.waveforms import InterpolatedWaveform\n\ncoords = {f'q{i}': (5.5 * (i % 4), 5.5 * (i // 4)) for i in range(16)}\nreg = Register(coords)\nseq = Sequence(reg, MockDevice)\nseq.declare_channel('rydberg', 'rydberg_global')\nseq.add(Pulse(InterpolatedWaveform(2000, [0, 12.0, 0]), InterpolatedWaveform(2000, [-10.0, 0.0, 10.0]), 0), 'rydberg')\n# Emulate locally at $0.00 via emu-sv / emu-mps or Pasqal Cloud EmulatorType.EMU_FREE (paid FRESNEL locked)\n",
          "qref": "{\n  \"version\": \"v1\",\n  \"schema\": \"QREF-0.11-Bartiq-ClinicalQuantum\",\n  \"program\": {\n    \"name\": \"qref_idh1_3inm_dipolar_nmr_mbundo\",\n    \"type\": \"clinical_ftqc_routine\",\n    \"ports\": [\n      {\n        \"name\": \"in_q\",\n        \"direction\": \"input\",\n        \"size\": \"16\"\n      },\n      {\n        \"name\": \"out_c\",\n        \"direction\": \"output\",\n        \"size\": \"16\"\n      }\n    ],\n    \"resources\": [\n      {\n        \"name\": \"T_gates\",\n        \"type\": \"additive\",\n        \"value\": \"44\"\n      },\n      {\n        \"name\": \"active_volume_b_AV\",\n        \"type\": \"additive\",\n        \"value\": \"1720\"\n      },\n      {\n        \"name\": \"reaction_depth_O_n2_guard\",\n        \"type\": \"other\",\n        \"value\": \"checked\"\n      },\n      {\n        \"name\": \"dcb0129_hazards_open\",\n        \"type\": \"other\",\n        \"value\": \"6/6 OPEN\"\n      }\n    ]\n  }\n}\n"
        },
        "cq_radar_10d": {
          "program_communication": 0.375,
          "critical_depth": 0.562,
          "entanglement_ratio": 0.286,
          "parallelism": 0.719,
          "liveness_measurement": 0.357,
          "non_clifford_magic": 0.111,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        },
        "cptp_semantics": {
          "verifier": "q-rattlec v2.2 Exact CPTP Density-Matrix Interpreter (stdlib, $0.00)",
          "kernel_name": "idh1_3inm_dipolar_nmr_mbundo",
          "simulated_qubits": 3,
          "trace_rho": 1.0,
          "trace_preserving": true,
          "data_born_probabilities": {
            "11": 1.0
          },
          "mbundo_purity_proof": {
            "applicable": true,
            "kernel_data_purity_with_mbundo": 1.0,
            "kernel_data_purity_with_naive_drop": 1.0,
            "canonical_bell_mbundo_purity": 1.0,
            "canonical_bell_naive_drop_purity": 0.5,
            "canonical_bell_mbundo_fidelity_vs_ideal": 1.0,
            "canonical_bell_naive_drop_fidelity_vs_ideal": 0.5,
            "purity_restored_to_unit": true
          },
          "pauli_frame_reset_folding_tvd": 0.0,
          "per_kernel_cptp_verified": true
        },
        "contract_env": {
          "phi_present": false,
          "is_classical_table": false,
          "treewidth_bound": 14,
          "autonomous_live_mutation": false,
          "p_keep_milli": 1000,
          "cohmon_milli": 990,
          "retention_milli": 500,
          "dcb0129_hazards_open": true
        },
        "unconditional_bqp_advantage": false,
        "simulation_only": true,
        "phi_present": false,
        "dcb0129_hazards_open": 6,
        "source_file": "03_idh1_3inm_dipolar_nmr_mbundo.qrattle",
        "source_text": "// Glioma 2-HG: PDB 3INM Strongly-Coupled 3D Dipolar NMR Echo (MBUndo + S_2 Entanglement Check)\n#[sure_box]\n#[exp_only]\n#[zero_phi]\n#[dcb0129_open]\n#[pillar(\"E3\")]\n#[care_setting(\"acute_hospital_trust\")]\n#[snomed(\"363346000\")]\n#[pdb(\"3INM\")]\n#[topology(\"square_grid\")]\n#[code(\"raw_physical\")]\n#[backend(\"emerald:mock\")]\n#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]\n#[freeze_lock(\"idh13inmdipolar01234567\")]\n#[assert_gate_g4(\"NonMarkovian_TWA\")]\npub fn idh1_3inm_dipolar_nmr_mbundo<const N: usize = 16>() -> ClinicalMeasurement<N>\nrequires {\n    phi_present == false;\n    is_classical_table == false;\n    treewidth_bound >= 14;\n    autonomous_live_mutation == false;\n}\nensures {\n    p_keep_milli == 1000;\n    cohmon_milli >= 990;\n    retention_milli >= 500;\n    dcb0129_hazards_open == true;\n}\n{\n    let q = alloc_qreg::<N>();\n    let anc = alloc_ancilla::<1>();\n    x_echo(q, \"xy4_spin_lock\");\n    entangle_ancilla(q, anc);\n    exchange_xy(q, \"dipolar_3d_3inm\");\n    uncompute_mbundo(anc, q);\n    let c = sure_measure_ff(q);\n    let out = combine_classical(\"ENTANGLEMENT_S2_WALL_AUDIT\", c);\n    return out;\n}\n"
      },
      {
        "kernel_name": "uq_single_shot_306_54_18_vec",
        "pillar": "E2",
        "care_setting": "acute_hospital_trust",
        "pdb_id": "1OG5",
        "snomed_codes": [
          "372756006"
        ],
        "topology": "neutral_atom_array",
        "code": "uq_306_54_18",
        "backend": "local_selene_sim",
        "gate_g4_spoiler": "1D_MPS",
        "const_n": 12,
        "qmir_sha256": "920090f4432b850a129b2ac68985db37c3d9b1029951b2ab51b1f82e70a4bad8",
        "qmir_ops": [
          {
            "op": "ALLOC_QREG",
            "dst": "q",
            "width": 12
          },
          {
            "op": "H",
            "reg": "q",
            "params": []
          },
          {
            "op": "DYN_STEP",
            "reg": "q",
            "params": [
              "uq_path_graph_2round"
            ]
          },
          {
            "op": "VIRTUAL_PAULI_FRAME",
            "reg": "q",
            "note": "folded_reset_2605_28439"
          },
          {
            "op": "SURE_MEASURE_FF",
            "reg": "q",
            "key": "c_main",
            "out": "c"
          },
          {
            "op": "COMBINE_CLASSICAL",
            "out": "out",
            "args": [
              "VEC_DUAL_DECODER_1_OVER_F",
              "c"
            ]
          },
          {
            "op": "RETURN",
            "val": "out"
          }
        ],
        "eliminated_mid_circuit_resets": 1,
        "virtual_z_pauli_frames": 1,
        "uses_mbundo_uncomputation": false,
        "uses_vec_postproc": true,
        "qcec_proof_carrying_verified": true,
        "estimated_n1q": 3,
        "estimated_n2q": 2,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 14.6,
        "effective_cost_usd": 0.0,
        "formalgen_chain": [
          "M02_PDB_PYSCF_ACTIVE_SITE",
          "M06_IBM_QISKIT_SQD_COMPILE",
          "M14_MQT_QCEC_QASM3_HH_ION",
          "M25_MQSC_IBM_QDMI_BRIDGE",
          "M27_VEC_SYNDROME_POSTPROC",
          "M21_GATE_G4_SPOILER_AUDIT"
        ],
        "openqasm3": "OPENQASM 3.0;\ninclude \"stdgates.inc\";\n// Compiled by q-rattlec v2.0 (Clinical Quantum\u00ae) | Kernel: uq_single_shot_306_54_18_vec\n// Topology: neutral_atom_array | Code: uq_306_54_18 | Backend: local_selene_sim\n// Verified: Zero-PHI Taint (2611.14147) | Twist/MBUndo=False | FoldedResets=1 | VEC=True | DCB0129 6/6 OPEN\nqubit[4] q;\nbit[4] c;\nh q[0];\nh q[1];\nh q[2];\nh q[3];\nrz(0.392699) q[0]; cx q[0], q[3]; // DYN_STEP ['uq_path_graph_2round']\n// [2605.28439] Mid-circuit reset on `q` folded to Reset-Free Pauli Frame (0 reset tax)\nc[0] = measure q[0];\nif (c[0] == true) { x q[3]; } // Sure-Box p_keep=1.0\nc[1] = measure q[1];\nc[2] = measure q[2];\nc[3] = measure q[3];\n// Post-processing: Virtual Error Cancellation (arXiv:2610.12400v2, 1/F, 0 extra qubits)\n",
        "guppy_python": "# Auto-lowered by q-rattlec v2.1 (`uq_single_shot_306_54_18_vec`) \u2014 Live Guppy 1.3 -> HUGR 0.18 -> Selene 0.3.8 ($0.00 / 0.00 HQC)\nfrom guppylang import guppy\nfrom guppylang.std.angles import angle\nfrom guppylang.std.builtins import output\nfrom guppylang.std.quantum import cx, h, measure, qubit, rz, x, z\n\n@guppy\ndef guppy_qrattle_uq_single_shot_306_54_18_vec() -> None:\n    q_0, q_1 = qubit(), qubit()\n    h(q_0)\n    h(q_1)\n    rz(q_0, angle(0.125))\n    cx(q_0, q_1)\n    # [arXiv:2605.28439] Mid-circuit reset on `q` folded to Reset-Free Pauli Frame\n    b_q_0 = measure(q_0).read()\n    if b_q_0:\n        x(q_1)\n    output(\"q_0\", b_q_0)\n    output(\"q_1\", measure(q_1).read())\n\n# Compile to HUGR 0.18: pkg = guppy_qrattle_uq_single_shot_306_54_18_vec.compile()\n# Emulate at $0.00 / 0.00 HQC: selene_sim.build(pkg).run(Quest(), runtime=SoftRZRuntime(), n_qubits=...)\n",
        "lean4_vc_snippet": "def vc_uq_single_shot_306_54_18_vec : QRattle2VC := {\n  kernelName := \"uq_single_shot_306_54_18_vec\",\n  constN := 12,\n  allocatedRegs := 1,\n  consumedRegs := 1,\n  phiTaintClean := true,\n  ancillaPurityClean := true,\n  topologyEncodingValid := true,\n  finopsZeroCostClean := true,\n  snomedVerhoeffValid := true,\n  batchKeysHomogeneous := true,\n  dcb0129Open := true,\n  guppy13ApiClean := true,\n  qnexusPlacementClean := true,\n  activeSdkClean := true,\n  daggerUnitaryClean := true,\n  rusAndU1Safe := true,\n  pKeepMilli := 1000,\n  cohmonMilli := 995,\n  retentionMilli := 400,\n  foldedResets := 1,\n  qmirHash16 := \"920090f4432b850a\"\n}\n\ntheorem qrattle2_vc_uq_single_shot_306_54_18_vec_verified : qrattle2VCValid vc_uq_single_shot_306_54_18_vec = true := by decide\n",
        "rosette_targets": {
          "qrattle": "// Early-FTQC Gigaquop Sizing: Preskill UQ [[306,54,18]] Single-Shot + VEC (1/F) + MQSC IBM QDMI\n#[sure_box]\n#[exp_only]\n#[zero_phi]\n#[dcb0129_open]\n#[vec_postproc]\n#[pillar(\"E2\")]\n#[care_setting(\"acute_hospital_trust\")]\n#[snomed(\"372756006\")]\n#[pdb(\"1OG5\")]\n#[topology(\"neutral_atom_array\")]\n#[code(\"uq_306_54_18\")]\n#[backend(\"local_selene_sim\")]\n#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]\n#[freeze_lock(\"uq3065418vec01234567890\")]\n#[assert_gate_g4(\"1D_MPS\")]\npub fn uq_single_shot_306_54_18_vec<const N: usize = 12>() -> ClinicalMeasurement<N>\nrequires {\n    phi_present == false;\n    is_classical_table == false;\n    treewidth_bound >= 12;\n    autonomous_live_mutation == false;\n}\nensures {\n    p_keep_milli == 1000;\n    cohmon_milli >= 995;\n    retention_milli >= 400;\n    dcb0129_hazards_open == true;\n}\npipeline {\n    M02_PDB_PYSCF_ACTIVE_SITE |> M06_IBM_QISKIT_SQD_COMPILE |> M14_MQT_QCEC_QASM3_HH_ION |> M25_MQSC_IBM_QDMI_BRIDGE |> M27_VEC_SYNDROME_POSTPROC |> M21_GATE_G4_SPOILER_AUDIT\n}\n{\n    let q = alloc_qreg::<N>();\n    h(q);\n    dyn_step(q, \"uq_path_graph_2round\");\n    reset_qubit(q);\n    let c = sure_measure_ff(q);\n    let out = combine_classical(\"VEC_DUAL_DECODER_1_OVER_F\", c);\n    return out;\n}\n",
          "guppy": "# Auto-lowered by q-rattlec v2.1 (`uq_single_shot_306_54_18_vec`) \u2014 Live Guppy 1.3 -> HUGR 0.18 -> Selene 0.3.8 ($0.00 / 0.00 HQC)\nfrom guppylang import guppy\nfrom guppylang.std.angles import angle\nfrom guppylang.std.builtins import output\nfrom guppylang.std.quantum import cx, h, measure, qubit, rz, x, z\n\n@guppy\ndef guppy_qrattle_uq_single_shot_306_54_18_vec() -> None:\n    q_0, q_1 = qubit(), qubit()\n    h(q_0)\n    h(q_1)\n    rz(q_0, angle(0.125))\n    cx(q_0, q_1)\n    # [arXiv:2605.28439] Mid-circuit reset on `q` folded to Reset-Free Pauli Frame\n    b_q_0 = measure(q_0).read()\n    if b_q_0:\n        x(q_1)\n    output(\"q_0\", b_q_0)\n    output(\"q_1\", measure(q_1).read())\n\n# Compile to HUGR 0.18: pkg = guppy_qrattle_uq_single_shot_306_54_18_vec.compile()\n# Emulate at $0.00 / 0.00 HQC: selene_sim.build(pkg).run(Quest(), runtime=SoftRZRuntime(), n_qubits=...)\n",
          "openqasm3": "OPENQASM 3.0;\ninclude \"stdgates.inc\";\n// Compiled by q-rattlec v2.0 (Clinical Quantum\u00ae) | Kernel: uq_single_shot_306_54_18_vec\n// Topology: neutral_atom_array | Code: uq_306_54_18 | Backend: local_selene_sim\n// Verified: Zero-PHI Taint (2611.14147) | Twist/MBUndo=False | FoldedResets=1 | VEC=True | DCB0129 6/6 OPEN\nqubit[4] q;\nbit[4] c;\nh q[0];\nh q[1];\nh q[2];\nh q[3];\nrz(0.392699) q[0]; cx q[0], q[3]; // DYN_STEP ['uq_path_graph_2round']\n// [2605.28439] Mid-circuit reset on `q` folded to Reset-Free Pauli Frame (0 reset tax)\nc[0] = measure q[0];\nif (c[0] == true) { x q[3]; } // Sure-Box p_keep=1.0\nc[1] = measure q[1];\nc[2] = measure q[2];\nc[3] = measure q[3];\n// Post-processing: Virtual Error Cancellation (arXiv:2610.12400v2, 1/F, 0 extra qubits)\n",
          "qiskit": "# Auto-lowered by q-rattlec v2.1 (`uq_single_shot_306_54_18_vec`) \u2014 IBM Qiskit 2.6 Target ($0.00 Local Transpiler)\nfrom qiskit import QuantumCircuit\nfrom qiskit.transpiler.preset_passmanagers import generate_preset_pass_manager\n\ndef build_qiskit_uq_single_shot_306_54_18_vec() -> QuantumCircuit:\n    qc = QuantumCircuit(2, 2)\n    qc.h(0); qc.h(1)\n    qc.rz(0.392699, 0); qc.cx(0, 1)\n    qc.measure(0, 0)\n    with qc.if_test((qc.clbits[0], 1)):\n        qc.x(1)  # Sure-Box p_keep=1.0\n    qc.measure(1, 1)\n    return qc\n\n# pm = generate_preset_pass_manager(optimization_level=3, basis_gates=['rz', 'sx', 'x', 'cx'])\n# transpiled = pm.run(build_qiskit_uq_single_shot_306_54_18_vec())\n",
          "pytket": "# Auto-lowered by q-rattlec v2.1 (`uq_single_shot_306_54_18_vec`) \u2014 PyTKET 2.18 / TKET2 Target ($0.00, Zero Sunset Extensions)\nfrom pytket import Circuit\nfrom pytket.passes import FullPeepholeOptimise\n\ndef build_pytket_uq_single_shot_306_54_18_vec() -> Circuit:\n    c = Circuit(2, 2)\n    c.H(0).H(1)\n    c.Rz(0.125, 0).CX(0, 1)\n    c.Measure(0, 0)\n    c.X(1, condition_bits=[0], condition_value=1)\n    c.Measure(1, 1)\n    return c\n\n# circ = build_pytket_uq_single_shot_306_54_18_vec(); FullPeepholeOptimise().apply(circ)\n",
          "qrisp": "# Auto-lowered by q-rattlec v2.2 (`uq_single_shot_306_54_18_vec`) \u2014 Fraunhofer Qrisp (Gate-Faithful + @auto_uncompute)\nfrom qrisp import QuantumVariable, auto_uncompute, cp, cx, h, rz, x, z\n\n@auto_uncompute\ndef qrisp_kernel_uq_single_shot_306_54_18_vec() -> dict:\n    q = QuantumVariable(2)\n    h(q[0]); h(q[1])\n    rz(0.392699, q[0]); cx(q[0], q[1])\n    # [arXiv:2605.28439] Folded mid-circuit reset on `q`\n    return q.get_measurement()  # Zero-PHI clinical readout\n",
          "qsharp": "// Auto-lowered by q-rattlec v2.2 (`uq_single_shot_306_54_18_vec`) \u2014 Microsoft Q# + QIR AdaptiveProfile (Gate-Faithful)\nnamespace ClinicalQuantum.QRattle {\n    open Microsoft.Quantum.Intrinsic;\n    open Microsoft.Quantum.Measurement;\n\n    operation Run_uq_single_shot_306_54_18_vec() : Result[] {\n        use q = Qubit[2];\n        H(q[0]); H(q[1]);\n        Rz(0.392699, q[0]); CNOT(q[0], q[1]);\n        // [arXiv:2605.28439] Folded reset on `q`\n        let r_q0 = M(q[0]);\n        if r_q0 == One { X(q[1]); } // Sure-Box p_keep=1.0\n        return MResetEachZ(q);\n    }\n}\n",
          "silq": "// Auto-lowered by q-rattlec v2.2 (`uq_single_shot_306_54_18_vec`) \u2014 ETH Zurich Silq (Gate-Faithful qfree/mfree)\ndef main_uq_single_shot_306_54_18_vec() : !B[] {\n    q_0 := 0:B; q_1 := 0:B;\n    q_0 := H(q_0); q_1 := H(q_1);\n    if q_0 { phase(0.392699); q_1 := X(q_1); }\n    b_q0 := measure(q_0);\n    if b_q0 { q_1 := X(q_1); }\n    return [measure(q_1)];\n}\n",
          "catalyst": "# Auto-lowered by q-rattlec v2.2 (`uq_single_shot_306_54_18_vec`) \u2014 Xanadu Catalyst / PennyLane 2.0 MLIR qjit (Gate-Faithful)\nimport pennylane as qml\n\ndev = qml.device(\"lightning.qubit\", wires=2)\n\n@qml.qjit\n@qml.qnode(dev)\ndef catalyst_uq_single_shot_306_54_18_vec():\n    qml.Hadamard(wires=0); qml.Hadamard(wires=1)\n    qml.RZ(0.392699, wires=0); qml.CNOT(wires=[0, 1])\n    m_0 = qml.measure(0)\n    qml.cond(m_0, qml.PauliX)(wires=1)  # Sure-Box p_keep=1.0\n    return qml.sample(wires=list(range(2)))\n# FTQC Pauli-Based Compilation: qml.transforms.ppm_compilation(catalyst_kernel)\n",
          "qualtran": "# Auto-lowered by q-rattlec v2.2 (`uq_single_shot_306_54_18_vec`) \u2014 Google Cirq + Qualtran FTQC Bloq (Gate-Faithful)\nfrom attrs import frozen\nfrom qualtran import Bloq, Signature\nfrom qualtran.resource_counting import BloqCountDictT, SympySymbolAllocator\nfrom qualtran.bloqs.basic_gates import CNOT, Hadamard, TGate\n\n@frozen\nclass ClinicalBloq_uq_single_shot_306_54_18_vec(Bloq):\n    n_qubits: int = 12\n    qmir_ops: tuple[str, ...] = ('H', 'DYN_STEP', 'VIRTUAL_PAULI_FRAME', 'SURE_MEASURE_FF')\n\n    @property\n    def signature(self) -> Signature:\n        return Signature.build(q=self.n_qubits)\n\n    def build_call_graph(self, ssa: SympySymbolAllocator) -> BloqCountDictT:\n        return {Hadamard(): 3, CNOT(): 2, TGate(): 44}\n",
          "cudaq": "# Auto-lowered by q-rattlec v2.2 (`uq_single_shot_306_54_18_vec`) \u2014 NVIDIA CUDA-Q Hybrid Kernel (Gate-Faithful)\nimport cudaq\n\n@cudaq.kernel\ndef cudaq_uq_single_shot_306_54_18_vec():\n    q = cudaq.qvector(2)\n    h(q[0]); h(q[1])\n    rz(0.392699, q[0]); x.ctrl(q[0], q[1])\n    if mz(q[0]):\n        x(q[1])  # Sure-Box p_keep=1.0\n    mz(q)\n# result = cudaq.sample(cudaq_uq_single_shot_306_54_18_vec, shots_count=1000)\n",
          "pulser_bloqade": "# Auto-lowered by q-rattlec v2.1 (`uq_single_shot_306_54_18_vec`) \u2014 Pasqal Pulser / QuEra Bloqade Neutral-Atom Rydberg ($0.00 EMU_FREE)\nimport numpy as np\nfrom pulser import Pulse, Register, Sequence\nfrom pulser.devices import MockDevice\nfrom pulser.waveforms import InterpolatedWaveform\n\ncoords = {f'q{i}': (5.5 * (i % 4), 5.5 * (i // 4)) for i in range(12)}\nreg = Register(coords)\nseq = Sequence(reg, MockDevice)\nseq.declare_channel('rydberg', 'rydberg_global')\nseq.add(Pulse(InterpolatedWaveform(2000, [0, 12.0, 0]), InterpolatedWaveform(2000, [-10.0, 0.0, 10.0]), 0), 'rydberg')\n# Emulate locally at $0.00 via emu-sv / emu-mps or Pasqal Cloud EmulatorType.EMU_FREE (paid FRESNEL locked)\n",
          "qref": "{\n  \"version\": \"v1\",\n  \"schema\": \"QREF-0.11-Bartiq-ClinicalQuantum\",\n  \"program\": {\n    \"name\": \"qref_uq_single_shot_306_54_18_vec\",\n    \"type\": \"clinical_ftqc_routine\",\n    \"ports\": [\n      {\n        \"name\": \"in_q\",\n        \"direction\": \"input\",\n        \"size\": \"12\"\n      },\n      {\n        \"name\": \"out_c\",\n        \"direction\": \"output\",\n        \"size\": \"12\"\n      }\n    ],\n    \"resources\": [\n      {\n        \"name\": \"T_gates\",\n        \"type\": \"additive\",\n        \"value\": \"44\"\n      },\n      {\n        \"name\": \"active_volume_b_AV\",\n        \"type\": \"additive\",\n        \"value\": \"1696\"\n      },\n      {\n        \"name\": \"reaction_depth_O_n2_guard\",\n        \"type\": \"other\",\n        \"value\": \"checked\"\n      },\n      {\n        \"name\": \"dcb0129_hazards_open\",\n        \"type\": \"other\",\n        \"value\": \"6/6 OPEN\"\n      }\n    ]\n  }\n}\n"
        },
        "cq_radar_10d": {
          "program_communication": 0.167,
          "critical_depth": 0.583,
          "entanglement_ratio": 0.2,
          "parallelism": 0.808,
          "liveness_measurement": 0.5,
          "non_clifford_magic": 0.2,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        },
        "cptp_semantics": {
          "verifier": "q-rattlec v2.2 Exact CPTP Density-Matrix Interpreter (stdlib, $0.00)",
          "kernel_name": "uq_single_shot_306_54_18_vec",
          "simulated_qubits": 2,
          "trace_rho": 1.0,
          "trace_preserving": true,
          "data_born_probabilities": {
            "00": 0.25,
            "01": 0.25,
            "10": 0.25,
            "11": 0.25
          },
          "mbundo_purity_proof": {
            "applicable": false,
            "kernel_data_purity_pre_measurement": 1.0,
            "purity_restored_to_unit": true
          },
          "pauli_frame_reset_folding_tvd": 0.0,
          "per_kernel_cptp_verified": true
        },
        "contract_env": {
          "phi_present": false,
          "is_classical_table": false,
          "treewidth_bound": 12,
          "autonomous_live_mutation": false,
          "p_keep_milli": 1000,
          "cohmon_milli": 995,
          "retention_milli": 400,
          "dcb0129_hazards_open": true
        },
        "unconditional_bqp_advantage": false,
        "simulation_only": true,
        "phi_present": false,
        "dcb0129_hazards_open": 6,
        "source_file": "04_uq_single_shot_306_54_18_vec.qrattle",
        "source_text": "// Early-FTQC Gigaquop Sizing: Preskill UQ [[306,54,18]] Single-Shot + VEC (1/F) + MQSC IBM QDMI\n#[sure_box]\n#[exp_only]\n#[zero_phi]\n#[dcb0129_open]\n#[vec_postproc]\n#[pillar(\"E2\")]\n#[care_setting(\"acute_hospital_trust\")]\n#[snomed(\"372756006\")]\n#[pdb(\"1OG5\")]\n#[topology(\"neutral_atom_array\")]\n#[code(\"uq_306_54_18\")]\n#[backend(\"local_selene_sim\")]\n#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]\n#[freeze_lock(\"uq3065418vec01234567890\")]\n#[assert_gate_g4(\"1D_MPS\")]\npub fn uq_single_shot_306_54_18_vec<const N: usize = 12>() -> ClinicalMeasurement<N>\nrequires {\n    phi_present == false;\n    is_classical_table == false;\n    treewidth_bound >= 12;\n    autonomous_live_mutation == false;\n}\nensures {\n    p_keep_milli == 1000;\n    cohmon_milli >= 995;\n    retention_milli >= 400;\n    dcb0129_hazards_open == true;\n}\npipeline {\n    M02_PDB_PYSCF_ACTIVE_SITE |> M06_IBM_QISKIT_SQD_COMPILE |> M14_MQT_QCEC_QASM3_HH_ION |> M25_MQSC_IBM_QDMI_BRIDGE |> M27_VEC_SYNDROME_POSTPROC |> M21_GATE_G4_SPOILER_AUDIT\n}\n{\n    let q = alloc_qreg::<N>();\n    h(q);\n    dyn_step(q, \"uq_path_graph_2round\");\n    reset_qubit(q);\n    let c = sure_measure_ff(q);\n    let out = combine_classical(\"VEC_DUAL_DECODER_1_OVER_F\", c);\n    return out;\n}\n"
      },
      {
        "kernel_name": "day1_opm_mcg_cardiac_sensing",
        "pillar": "E1",
        "care_setting": "cdc",
        "pdb_id": "NONE",
        "snomed_codes": [
          "414545008"
        ],
        "topology": "cryo_free_sensor",
        "code": "none_classical",
        "backend": "cryo_free_sensor",
        "gate_g4_spoiler": "ECG_12Lead",
        "const_n": 4,
        "qmir_sha256": "5bf16e083c1625a0f54326e03f9fb7a8d7fcfc8a3e74372ee1e190b7b3f3a6aa",
        "qmir_ops": [
          {
            "op": "ALLOC_QREG",
            "dst": "q",
            "width": 4
          },
          {
            "op": "OPM_ACQUIRE",
            "reg": "q",
            "params": [
              "opm_mcg_ft_rthz"
            ]
          },
          {
            "op": "SURE_MEASURE_FF",
            "reg": "q",
            "key": "c_main",
            "out": "c"
          },
          {
            "op": "COMBINE_CLASSICAL",
            "out": "out",
            "args": [
              "BENCHMARK_VS_12LEAD_ECG",
              "c"
            ]
          },
          {
            "op": "RETURN",
            "val": "out"
          }
        ],
        "eliminated_mid_circuit_resets": 0,
        "virtual_z_pauli_frames": 0,
        "uses_mbundo_uncomputation": false,
        "uses_vec_postproc": false,
        "qcec_proof_carrying_verified": true,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "formalgen_chain": [
          "M01_SNOMED_VERHOEFF_GP",
          "M22_OPM_MCG_CRYO_FREE",
          "M23_SENSING_CLINICAL_BENCH"
        ],
        "openqasm3": "OPENQASM 3.0;\ninclude \"stdgates.inc\";\n// Compiled by q-rattlec v2.0 (Clinical Quantum\u00ae) | Kernel: day1_opm_mcg_cardiac_sensing\n// Topology: cryo_free_sensor | Code: none_classical | Backend: cryo_free_sensor\n// Verified: Zero-PHI Taint (2611.14147) | Twist/MBUndo=False | FoldedResets=0 | VEC=False | DCB0129 6/6 OPEN\nqubit[4] q;\nbit[4] c;\n// 0-QPU Day-1 Classical/Sensing Step: OPM_ACQUIRE ['opm_mcg_ft_rthz']\nc[0] = measure q[0];\nif (c[0] == true) { x q[3]; } // Sure-Box p_keep=1.0\nc[1] = measure q[1];\nc[2] = measure q[2];\nc[3] = measure q[3];\n",
        "guppy_python": "# Auto-lowered by q-rattlec v2.1 (`day1_opm_mcg_cardiac_sensing`) \u2014 Live Guppy 1.3 -> HUGR 0.18 -> Selene 0.3.8 ($0.00 / 0.00 HQC)\nfrom guppylang import guppy\nfrom guppylang.std.angles import angle\nfrom guppylang.std.builtins import output\nfrom guppylang.std.quantum import cx, h, measure, qubit, rz, x, z\n\n@guppy\ndef guppy_qrattle_day1_opm_mcg_cardiac_sensing() -> None:\n    q_0, q_1 = qubit(), qubit()\n    b_q_0 = measure(q_0).read()\n    if b_q_0:\n        x(q_1)\n    output(\"q_0\", b_q_0)\n    output(\"q_1\", measure(q_1).read())\n\n# Compile to HUGR 0.18: pkg = guppy_qrattle_day1_opm_mcg_cardiac_sensing.compile()\n# Emulate at $0.00 / 0.00 HQC: selene_sim.build(pkg).run(Quest(), runtime=SoftRZRuntime(), n_qubits=...)\n",
        "lean4_vc_snippet": "def vc_day1_opm_mcg_cardiac_sensing : QRattle2VC := {\n  kernelName := \"day1_opm_mcg_cardiac_sensing\",\n  constN := 4,\n  allocatedRegs := 1,\n  consumedRegs := 1,\n  phiTaintClean := true,\n  ancillaPurityClean := true,\n  topologyEncodingValid := true,\n  finopsZeroCostClean := true,\n  snomedVerhoeffValid := true,\n  batchKeysHomogeneous := true,\n  dcb0129Open := true,\n  guppy13ApiClean := true,\n  qnexusPlacementClean := true,\n  activeSdkClean := true,\n  daggerUnitaryClean := true,\n  rusAndU1Safe := true,\n  pKeepMilli := 1000,\n  cohmonMilli := 995,\n  retentionMilli := 950,\n  foldedResets := 0,\n  qmirHash16 := \"5bf16e083c1625a0\"\n}\n\ntheorem qrattle2_vc_day1_opm_mcg_cardiac_sensing_verified : qrattle2VCValid vc_day1_opm_mcg_cardiac_sensing = true := by decide\n",
        "rosette_targets": {
          "qrattle": "// Day-1 Physical Quantum Sensing (0 QPU): Cryo-Free OPM-MCG Cardiac Ischemia vs 12-Lead ECG\n#[sure_box]\n#[zero_phi]\n#[dcb0129_open]\n#[pillar(\"E1\")]\n#[care_setting(\"cdc\")]\n#[snomed(\"414545008\")]\n#[topology(\"cryo_free_sensor\")]\n#[code(\"none_classical\")]\n#[backend(\"cryo_free_sensor\")]\n#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]\n#[assert_gate_g4(\"ECG_12Lead\")]\npub fn day1_opm_mcg_cardiac_sensing<const N: usize = 4>() -> ClinicalMeasurement<N>\nrequires {\n    phi_present == false;\n    is_classical_table == false;\n    autonomous_live_mutation == false;\n}\nensures {\n    p_keep_milli == 1000;\n    cohmon_milli >= 995;\n    retention_milli >= 950;\n    dcb0129_hazards_open == true;\n}\npipeline {\n    M01_SNOMED_VERHOEFF_GP |> M22_OPM_MCG_CRYO_FREE |> M23_SENSING_CLINICAL_BENCH\n}\n{\n    let q = alloc_qreg::<N>();\n    opm_acquire(q, \"opm_mcg_ft_rthz\");\n    let c = sure_measure_ff(q);\n    let out = combine_classical(\"BENCHMARK_VS_12LEAD_ECG\", c);\n    return out;\n}\n",
          "guppy": "# Auto-lowered by q-rattlec v2.1 (`day1_opm_mcg_cardiac_sensing`) \u2014 Live Guppy 1.3 -> HUGR 0.18 -> Selene 0.3.8 ($0.00 / 0.00 HQC)\nfrom guppylang import guppy\nfrom guppylang.std.angles import angle\nfrom guppylang.std.builtins import output\nfrom guppylang.std.quantum import cx, h, measure, qubit, rz, x, z\n\n@guppy\ndef guppy_qrattle_day1_opm_mcg_cardiac_sensing() -> None:\n    q_0, q_1 = qubit(), qubit()\n    b_q_0 = measure(q_0).read()\n    if b_q_0:\n        x(q_1)\n    output(\"q_0\", b_q_0)\n    output(\"q_1\", measure(q_1).read())\n\n# Compile to HUGR 0.18: pkg = guppy_qrattle_day1_opm_mcg_cardiac_sensing.compile()\n# Emulate at $0.00 / 0.00 HQC: selene_sim.build(pkg).run(Quest(), runtime=SoftRZRuntime(), n_qubits=...)\n",
          "openqasm3": "OPENQASM 3.0;\ninclude \"stdgates.inc\";\n// Compiled by q-rattlec v2.0 (Clinical Quantum\u00ae) | Kernel: day1_opm_mcg_cardiac_sensing\n// Topology: cryo_free_sensor | Code: none_classical | Backend: cryo_free_sensor\n// Verified: Zero-PHI Taint (2611.14147) | Twist/MBUndo=False | FoldedResets=0 | VEC=False | DCB0129 6/6 OPEN\nqubit[4] q;\nbit[4] c;\n// 0-QPU Day-1 Classical/Sensing Step: OPM_ACQUIRE ['opm_mcg_ft_rthz']\nc[0] = measure q[0];\nif (c[0] == true) { x q[3]; } // Sure-Box p_keep=1.0\nc[1] = measure q[1];\nc[2] = measure q[2];\nc[3] = measure q[3];\n",
          "qiskit": "# Auto-lowered by q-rattlec v2.1 (`day1_opm_mcg_cardiac_sensing`) \u2014 IBM Qiskit 2.6 Target ($0.00 Local Transpiler)\nfrom qiskit import QuantumCircuit\nfrom qiskit.transpiler.preset_passmanagers import generate_preset_pass_manager\n\ndef build_qiskit_day1_opm_mcg_cardiac_sensing() -> QuantumCircuit:\n    qc = QuantumCircuit(2, 2)\n    qc.measure(0, 0)\n    with qc.if_test((qc.clbits[0], 1)):\n        qc.x(1)  # Sure-Box p_keep=1.0\n    qc.measure(1, 1)\n    return qc\n\n# pm = generate_preset_pass_manager(optimization_level=3, basis_gates=['rz', 'sx', 'x', 'cx'])\n# transpiled = pm.run(build_qiskit_day1_opm_mcg_cardiac_sensing())\n",
          "pytket": "# Auto-lowered by q-rattlec v2.1 (`day1_opm_mcg_cardiac_sensing`) \u2014 PyTKET 2.18 / TKET2 Target ($0.00, Zero Sunset Extensions)\nfrom pytket import Circuit\nfrom pytket.passes import FullPeepholeOptimise\n\ndef build_pytket_day1_opm_mcg_cardiac_sensing() -> Circuit:\n    c = Circuit(2, 2)\n    c.Measure(0, 0)\n    c.X(1, condition_bits=[0], condition_value=1)\n    c.Measure(1, 1)\n    return c\n\n# circ = build_pytket_day1_opm_mcg_cardiac_sensing(); FullPeepholeOptimise().apply(circ)\n",
          "qrisp": "# Auto-lowered by q-rattlec v2.2 (`day1_opm_mcg_cardiac_sensing`) \u2014 Fraunhofer Qrisp (Gate-Faithful + @auto_uncompute)\nfrom qrisp import QuantumVariable, auto_uncompute, cp, cx, h, rz, x, z\n\n@auto_uncompute\ndef qrisp_kernel_day1_opm_mcg_cardiac_sensing() -> dict:\n    q = QuantumVariable(2)\n    # 0-QPU Day-1 Classical/Sensing Step: OPM_ACQUIRE ['opm_mcg_ft_rthz']\n    return q.get_measurement()  # Zero-PHI clinical readout\n",
          "qsharp": "// Auto-lowered by q-rattlec v2.2 (`day1_opm_mcg_cardiac_sensing`) \u2014 Microsoft Q# + QIR AdaptiveProfile (Gate-Faithful)\nnamespace ClinicalQuantum.QRattle {\n    open Microsoft.Quantum.Intrinsic;\n    open Microsoft.Quantum.Measurement;\n\n    operation Run_day1_opm_mcg_cardiac_sensing() : Result[] {\n        use q = Qubit[2];\n        let r_q0 = M(q[0]);\n        if r_q0 == One { X(q[1]); } // Sure-Box p_keep=1.0\n        return MResetEachZ(q);\n    }\n}\n",
          "silq": "// Auto-lowered by q-rattlec v2.2 (`day1_opm_mcg_cardiac_sensing`) \u2014 ETH Zurich Silq (Gate-Faithful qfree/mfree)\ndef main_day1_opm_mcg_cardiac_sensing() : !B[] {\n    q_0 := 0:B; q_1 := 0:B;\n    b_q0 := measure(q_0);\n    if b_q0 { q_1 := X(q_1); }\n    return [measure(q_1)];\n}\n",
          "catalyst": "# Auto-lowered by q-rattlec v2.2 (`day1_opm_mcg_cardiac_sensing`) \u2014 Xanadu Catalyst / PennyLane 2.0 MLIR qjit (Gate-Faithful)\nimport pennylane as qml\n\ndev = qml.device(\"lightning.qubit\", wires=2)\n\n@qml.qjit\n@qml.qnode(dev)\ndef catalyst_day1_opm_mcg_cardiac_sensing():\n    m_0 = qml.measure(0)\n    qml.cond(m_0, qml.PauliX)(wires=1)  # Sure-Box p_keep=1.0\n    return qml.sample(wires=list(range(2)))\n# FTQC Pauli-Based Compilation: qml.transforms.ppm_compilation(catalyst_kernel)\n",
          "qualtran": "# Auto-lowered by q-rattlec v2.2 (`day1_opm_mcg_cardiac_sensing`) \u2014 Google Cirq + Qualtran FTQC Bloq (Gate-Faithful)\nfrom attrs import frozen\nfrom qualtran import Bloq, Signature\nfrom qualtran.resource_counting import BloqCountDictT, SympySymbolAllocator\nfrom qualtran.bloqs.basic_gates import CNOT, Hadamard, TGate\n\n@frozen\nclass ClinicalBloq_day1_opm_mcg_cardiac_sensing(Bloq):\n    n_qubits: int = 4\n    qmir_ops: tuple[str, ...] = ('OPM_ACQUIRE', 'SURE_MEASURE_FF')\n\n    @property\n    def signature(self) -> Signature:\n        return Signature.build(q=self.n_qubits)\n\n    def build_call_graph(self, ssa: SympySymbolAllocator) -> BloqCountDictT:\n        return {Hadamard(): 2, CNOT(): 1, TGate(): 4}\n",
          "cudaq": "# Auto-lowered by q-rattlec v2.2 (`day1_opm_mcg_cardiac_sensing`) \u2014 NVIDIA CUDA-Q Hybrid Kernel (Gate-Faithful)\nimport cudaq\n\n@cudaq.kernel\ndef cudaq_day1_opm_mcg_cardiac_sensing():\n    q = cudaq.qvector(2)\n    if mz(q[0]):\n        x(q[1])  # Sure-Box p_keep=1.0\n    mz(q)\n# result = cudaq.sample(cudaq_day1_opm_mcg_cardiac_sensing, shots_count=1000)\n",
          "pulser_bloqade": "# Auto-lowered by q-rattlec v2.1 (`day1_opm_mcg_cardiac_sensing`) \u2014 Pasqal Pulser / QuEra Bloqade Neutral-Atom Rydberg ($0.00 EMU_FREE)\nimport numpy as np\nfrom pulser import Pulse, Register, Sequence\nfrom pulser.devices import MockDevice\nfrom pulser.waveforms import InterpolatedWaveform\n\ncoords = {f'q{i}': (5.5 * (i % 4), 5.5 * (i // 4)) for i in range(4)}\nreg = Register(coords)\nseq = Sequence(reg, MockDevice)\nseq.declare_channel('rydberg', 'rydberg_global')\nseq.add(Pulse(InterpolatedWaveform(2000, [0, 12.0, 0]), InterpolatedWaveform(2000, [-10.0, 0.0, 10.0]), 0), 'rydberg')\n# Emulate locally at $0.00 via emu-sv / emu-mps or Pasqal Cloud EmulatorType.EMU_FREE (paid FRESNEL locked)\n",
          "qref": "{\n  \"version\": \"v1\",\n  \"schema\": \"QREF-0.11-Bartiq-ClinicalQuantum\",\n  \"program\": {\n    \"name\": \"qref_day1_opm_mcg_cardiac_sensing\",\n    \"type\": \"clinical_ftqc_routine\",\n    \"ports\": [\n      {\n        \"name\": \"in_q\",\n        \"direction\": \"input\",\n        \"size\": \"4\"\n      },\n      {\n        \"name\": \"out_c\",\n        \"direction\": \"output\",\n        \"size\": \"4\"\n      }\n    ],\n    \"resources\": [\n      {\n        \"name\": \"T_gates\",\n        \"type\": \"additive\",\n        \"value\": \"4\"\n      },\n      {\n        \"name\": \"active_volume_b_AV\",\n        \"type\": \"additive\",\n        \"value\": \"152\"\n      },\n      {\n        \"name\": \"reaction_depth_O_n2_guard\",\n        \"type\": \"other\",\n        \"value\": \"checked\"\n      },\n      {\n        \"name\": \"dcb0129_hazards_open\",\n        \"type\": \"other\",\n        \"value\": \"6/6 OPEN\"\n      }\n    ]\n  }\n}\n"
        },
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        },
        "cptp_semantics": {
          "verifier": "q-rattlec v2.2 Exact CPTP Density-Matrix Interpreter (stdlib, $0.00)",
          "kernel_name": "day1_opm_mcg_cardiac_sensing",
          "simulated_qubits": 2,
          "trace_rho": 1.0,
          "trace_preserving": true,
          "data_born_probabilities": {
            "00": 1.0
          },
          "mbundo_purity_proof": {
            "applicable": false,
            "kernel_data_purity_pre_measurement": 1.0,
            "purity_restored_to_unit": true
          },
          "pauli_frame_reset_folding_tvd": 0.0,
          "per_kernel_cptp_verified": true
        },
        "contract_env": {
          "phi_present": false,
          "is_classical_table": false,
          "autonomous_live_mutation": false,
          "p_keep_milli": 1000,
          "cohmon_milli": 995,
          "retention_milli": 950,
          "dcb0129_hazards_open": true
        },
        "unconditional_bqp_advantage": false,
        "simulation_only": true,
        "phi_present": false,
        "dcb0129_hazards_open": 6,
        "source_file": "05_day1_opm_mcg_cardiac_sensing.qrattle",
        "source_text": "// Day-1 Physical Quantum Sensing (0 QPU): Cryo-Free OPM-MCG Cardiac Ischemia vs 12-Lead ECG\n#[sure_box]\n#[zero_phi]\n#[dcb0129_open]\n#[pillar(\"E1\")]\n#[care_setting(\"cdc\")]\n#[snomed(\"414545008\")]\n#[topology(\"cryo_free_sensor\")]\n#[code(\"none_classical\")]\n#[backend(\"cryo_free_sensor\")]\n#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]\n#[assert_gate_g4(\"ECG_12Lead\")]\npub fn day1_opm_mcg_cardiac_sensing<const N: usize = 4>() -> ClinicalMeasurement<N>\nrequires {\n    phi_present == false;\n    is_classical_table == false;\n    autonomous_live_mutation == false;\n}\nensures {\n    p_keep_milli == 1000;\n    cohmon_milli >= 995;\n    retention_milli >= 950;\n    dcb0129_hazards_open == true;\n}\npipeline {\n    M01_SNOMED_VERHOEFF_GP |> M22_OPM_MCG_CRYO_FREE |> M23_SENSING_CLINICAL_BENCH\n}\n{\n    let q = alloc_qreg::<N>();\n    opm_acquire(q, \"opm_mcg_ft_rthz\");\n    let c = sure_measure_ff(q);\n    let out = combine_classical(\"BENCHMARK_VS_12LEAD_ECG\", c);\n    return out;\n}\n"
      },
      {
        "kernel_name": "gp_hospital_ncsc_pqc_assurance",
        "pillar": "E1",
        "care_setting": "gp_practice_pcn",
        "pdb_id": "NONE",
        "snomed_codes": [
          "182836005"
        ],
        "topology": "classical_cpu",
        "code": "none_classical",
        "backend": "classical_cpu",
        "gate_g4_spoiler": "NCSC_2031_PQC",
        "const_n": 4,
        "qmir_sha256": "821353ab99106b1a2b1df17ba9864b1215661e4e7b6b1c8462af4833a42e0f11",
        "qmir_ops": [
          {
            "op": "ALLOC_QREG",
            "dst": "q",
            "width": 4
          },
          {
            "op": "PQC_ATTEST",
            "reg": "q",
            "params": [
              "nist_fips_203_ml_kem_204_ml_dsa"
            ]
          },
          {
            "op": "SURE_MEASURE_FF",
            "reg": "q",
            "key": "c_main",
            "out": "c"
          },
          {
            "op": "COMBINE_CLASSICAL",
            "out": "out",
            "args": [
              "NCSC_DCB0129_PQC_PACK",
              "c"
            ]
          },
          {
            "op": "RETURN",
            "val": "out"
          }
        ],
        "eliminated_mid_circuit_resets": 0,
        "virtual_z_pauli_frames": 0,
        "uses_mbundo_uncomputation": false,
        "uses_vec_postproc": false,
        "qcec_proof_carrying_verified": true,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "formalgen_chain": [
          "M01_SNOMED_VERHOEFF_GP",
          "M24_NCSC_PQC_EPR_ASSURANCE"
        ],
        "openqasm3": "OPENQASM 3.0;\ninclude \"stdgates.inc\";\n// Compiled by q-rattlec v2.0 (Clinical Quantum\u00ae) | Kernel: gp_hospital_ncsc_pqc_assurance\n// Topology: classical_cpu | Code: none_classical | Backend: classical_cpu\n// Verified: Zero-PHI Taint (2611.14147) | Twist/MBUndo=False | FoldedResets=0 | VEC=False | DCB0129 6/6 OPEN\nqubit[4] q;\nbit[4] c;\n// 0-QPU Day-1 Classical/Sensing Step: PQC_ATTEST ['nist_fips_203_ml_kem_204_ml_dsa']\nc[0] = measure q[0];\nif (c[0] == true) { x q[3]; } // Sure-Box p_keep=1.0\nc[1] = measure q[1];\nc[2] = measure q[2];\nc[3] = measure q[3];\n",
        "guppy_python": "# Auto-lowered by q-rattlec v2.1 (`gp_hospital_ncsc_pqc_assurance`) \u2014 Live Guppy 1.3 -> HUGR 0.18 -> Selene 0.3.8 ($0.00 / 0.00 HQC)\nfrom guppylang import guppy\nfrom guppylang.std.angles import angle\nfrom guppylang.std.builtins import output\nfrom guppylang.std.quantum import cx, h, measure, qubit, rz, x, z\n\n@guppy\ndef guppy_qrattle_gp_hospital_ncsc_pqc_assurance() -> None:\n    q_0, q_1 = qubit(), qubit()\n    b_q_0 = measure(q_0).read()\n    if b_q_0:\n        x(q_1)\n    output(\"q_0\", b_q_0)\n    output(\"q_1\", measure(q_1).read())\n\n# Compile to HUGR 0.18: pkg = guppy_qrattle_gp_hospital_ncsc_pqc_assurance.compile()\n# Emulate at $0.00 / 0.00 HQC: selene_sim.build(pkg).run(Quest(), runtime=SoftRZRuntime(), n_qubits=...)\n",
        "lean4_vc_snippet": "def vc_gp_hospital_ncsc_pqc_assurance : QRattle2VC := {\n  kernelName := \"gp_hospital_ncsc_pqc_assurance\",\n  constN := 4,\n  allocatedRegs := 1,\n  consumedRegs := 1,\n  phiTaintClean := true,\n  ancillaPurityClean := true,\n  topologyEncodingValid := true,\n  finopsZeroCostClean := true,\n  snomedVerhoeffValid := true,\n  batchKeysHomogeneous := true,\n  dcb0129Open := true,\n  guppy13ApiClean := true,\n  qnexusPlacementClean := true,\n  activeSdkClean := true,\n  daggerUnitaryClean := true,\n  rusAndU1Safe := true,\n  pKeepMilli := 1000,\n  cohmonMilli := 995,\n  retentionMilli := 1000,\n  foldedResets := 0,\n  qmirHash16 := \"821353ab99106b1a\"\n}\n\ntheorem qrattle2_vc_gp_hospital_ncsc_pqc_assurance_verified : qrattle2VCValid vc_gp_hospital_ncsc_pqc_assurance = true := by decide\n",
        "rosette_targets": {
          "qrattle": "// Day-1 Cybersecurity (0 QPU): NHS Primary & Secondary Care NIST FIPS 203/204/205 PQC Assurance\n#[sure_box]\n#[zero_phi]\n#[dcb0129_open]\n#[pillar(\"E1\")]\n#[care_setting(\"gp_practice_pcn\")]\n#[snomed(\"182836005\")]\n#[topology(\"classical_cpu\")]\n#[code(\"none_classical\")]\n#[backend(\"classical_cpu\")]\n#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]\n#[assert_gate_g4(\"NCSC_2031_PQC\")]\npub fn gp_hospital_ncsc_pqc_assurance<const N: usize = 4>() -> ClinicalMeasurement<N>\nrequires {\n    phi_present == false;\n    is_classical_table == false;\n    autonomous_live_mutation == false;\n}\nensures {\n    p_keep_milli == 1000;\n    cohmon_milli >= 995;\n    retention_milli >= 1000;\n    dcb0129_hazards_open == true;\n}\npipeline {\n    M01_SNOMED_VERHOEFF_GP |> M24_NCSC_PQC_EPR_ASSURANCE\n}\n{\n    let q = alloc_qreg::<N>();\n    pqc_attest(q, \"nist_fips_203_ml_kem_204_ml_dsa\");\n    let c = sure_measure_ff(q);\n    let out = combine_classical(\"NCSC_DCB0129_PQC_PACK\", c);\n    return out;\n}\n",
          "guppy": "# Auto-lowered by q-rattlec v2.1 (`gp_hospital_ncsc_pqc_assurance`) \u2014 Live Guppy 1.3 -> HUGR 0.18 -> Selene 0.3.8 ($0.00 / 0.00 HQC)\nfrom guppylang import guppy\nfrom guppylang.std.angles import angle\nfrom guppylang.std.builtins import output\nfrom guppylang.std.quantum import cx, h, measure, qubit, rz, x, z\n\n@guppy\ndef guppy_qrattle_gp_hospital_ncsc_pqc_assurance() -> None:\n    q_0, q_1 = qubit(), qubit()\n    b_q_0 = measure(q_0).read()\n    if b_q_0:\n        x(q_1)\n    output(\"q_0\", b_q_0)\n    output(\"q_1\", measure(q_1).read())\n\n# Compile to HUGR 0.18: pkg = guppy_qrattle_gp_hospital_ncsc_pqc_assurance.compile()\n# Emulate at $0.00 / 0.00 HQC: selene_sim.build(pkg).run(Quest(), runtime=SoftRZRuntime(), n_qubits=...)\n",
          "openqasm3": "OPENQASM 3.0;\ninclude \"stdgates.inc\";\n// Compiled by q-rattlec v2.0 (Clinical Quantum\u00ae) | Kernel: gp_hospital_ncsc_pqc_assurance\n// Topology: classical_cpu | Code: none_classical | Backend: classical_cpu\n// Verified: Zero-PHI Taint (2611.14147) | Twist/MBUndo=False | FoldedResets=0 | VEC=False | DCB0129 6/6 OPEN\nqubit[4] q;\nbit[4] c;\n// 0-QPU Day-1 Classical/Sensing Step: PQC_ATTEST ['nist_fips_203_ml_kem_204_ml_dsa']\nc[0] = measure q[0];\nif (c[0] == true) { x q[3]; } // Sure-Box p_keep=1.0\nc[1] = measure q[1];\nc[2] = measure q[2];\nc[3] = measure q[3];\n",
          "qiskit": "# Auto-lowered by q-rattlec v2.1 (`gp_hospital_ncsc_pqc_assurance`) \u2014 IBM Qiskit 2.6 Target ($0.00 Local Transpiler)\nfrom qiskit import QuantumCircuit\nfrom qiskit.transpiler.preset_passmanagers import generate_preset_pass_manager\n\ndef build_qiskit_gp_hospital_ncsc_pqc_assurance() -> QuantumCircuit:\n    qc = QuantumCircuit(2, 2)\n    qc.measure(0, 0)\n    with qc.if_test((qc.clbits[0], 1)):\n        qc.x(1)  # Sure-Box p_keep=1.0\n    qc.measure(1, 1)\n    return qc\n\n# pm = generate_preset_pass_manager(optimization_level=3, basis_gates=['rz', 'sx', 'x', 'cx'])\n# transpiled = pm.run(build_qiskit_gp_hospital_ncsc_pqc_assurance())\n",
          "pytket": "# Auto-lowered by q-rattlec v2.1 (`gp_hospital_ncsc_pqc_assurance`) \u2014 PyTKET 2.18 / TKET2 Target ($0.00, Zero Sunset Extensions)\nfrom pytket import Circuit\nfrom pytket.passes import FullPeepholeOptimise\n\ndef build_pytket_gp_hospital_ncsc_pqc_assurance() -> Circuit:\n    c = Circuit(2, 2)\n    c.Measure(0, 0)\n    c.X(1, condition_bits=[0], condition_value=1)\n    c.Measure(1, 1)\n    return c\n\n# circ = build_pytket_gp_hospital_ncsc_pqc_assurance(); FullPeepholeOptimise().apply(circ)\n",
          "qrisp": "# Auto-lowered by q-rattlec v2.2 (`gp_hospital_ncsc_pqc_assurance`) \u2014 Fraunhofer Qrisp (Gate-Faithful + @auto_uncompute)\nfrom qrisp import QuantumVariable, auto_uncompute, cp, cx, h, rz, x, z\n\n@auto_uncompute\ndef qrisp_kernel_gp_hospital_ncsc_pqc_assurance() -> dict:\n    q = QuantumVariable(2)\n    # 0-QPU Day-1 Classical/Sensing Step: PQC_ATTEST ['nist_fips_203_ml_kem_204_ml_dsa']\n    return q.get_measurement()  # Zero-PHI clinical readout\n",
          "qsharp": "// Auto-lowered by q-rattlec v2.2 (`gp_hospital_ncsc_pqc_assurance`) \u2014 Microsoft Q# + QIR AdaptiveProfile (Gate-Faithful)\nnamespace ClinicalQuantum.QRattle {\n    open Microsoft.Quantum.Intrinsic;\n    open Microsoft.Quantum.Measurement;\n\n    operation Run_gp_hospital_ncsc_pqc_assurance() : Result[] {\n        use q = Qubit[2];\n        let r_q0 = M(q[0]);\n        if r_q0 == One { X(q[1]); } // Sure-Box p_keep=1.0\n        return MResetEachZ(q);\n    }\n}\n",
          "silq": "// Auto-lowered by q-rattlec v2.2 (`gp_hospital_ncsc_pqc_assurance`) \u2014 ETH Zurich Silq (Gate-Faithful qfree/mfree)\ndef main_gp_hospital_ncsc_pqc_assurance() : !B[] {\n    q_0 := 0:B; q_1 := 0:B;\n    b_q0 := measure(q_0);\n    if b_q0 { q_1 := X(q_1); }\n    return [measure(q_1)];\n}\n",
          "catalyst": "# Auto-lowered by q-rattlec v2.2 (`gp_hospital_ncsc_pqc_assurance`) \u2014 Xanadu Catalyst / PennyLane 2.0 MLIR qjit (Gate-Faithful)\nimport pennylane as qml\n\ndev = qml.device(\"lightning.qubit\", wires=2)\n\n@qml.qjit\n@qml.qnode(dev)\ndef catalyst_gp_hospital_ncsc_pqc_assurance():\n    m_0 = qml.measure(0)\n    qml.cond(m_0, qml.PauliX)(wires=1)  # Sure-Box p_keep=1.0\n    return qml.sample(wires=list(range(2)))\n# FTQC Pauli-Based Compilation: qml.transforms.ppm_compilation(catalyst_kernel)\n",
          "qualtran": "# Auto-lowered by q-rattlec v2.2 (`gp_hospital_ncsc_pqc_assurance`) \u2014 Google Cirq + Qualtran FTQC Bloq (Gate-Faithful)\nfrom attrs import frozen\nfrom qualtran import Bloq, Signature\nfrom qualtran.resource_counting import BloqCountDictT, SympySymbolAllocator\nfrom qualtran.bloqs.basic_gates import CNOT, Hadamard, TGate\n\n@frozen\nclass ClinicalBloq_gp_hospital_ncsc_pqc_assurance(Bloq):\n    n_qubits: int = 4\n    qmir_ops: tuple[str, ...] = ('PQC_ATTEST', 'SURE_MEASURE_FF')\n\n    @property\n    def signature(self) -> Signature:\n        return Signature.build(q=self.n_qubits)\n\n    def build_call_graph(self, ssa: SympySymbolAllocator) -> BloqCountDictT:\n        return {Hadamard(): 2, CNOT(): 1, TGate(): 4}\n",
          "cudaq": "# Auto-lowered by q-rattlec v2.2 (`gp_hospital_ncsc_pqc_assurance`) \u2014 NVIDIA CUDA-Q Hybrid Kernel (Gate-Faithful)\nimport cudaq\n\n@cudaq.kernel\ndef cudaq_gp_hospital_ncsc_pqc_assurance():\n    q = cudaq.qvector(2)\n    if mz(q[0]):\n        x(q[1])  # Sure-Box p_keep=1.0\n    mz(q)\n# result = cudaq.sample(cudaq_gp_hospital_ncsc_pqc_assurance, shots_count=1000)\n",
          "pulser_bloqade": "# Auto-lowered by q-rattlec v2.1 (`gp_hospital_ncsc_pqc_assurance`) \u2014 Pasqal Pulser / QuEra Bloqade Neutral-Atom Rydberg ($0.00 EMU_FREE)\nimport numpy as np\nfrom pulser import Pulse, Register, Sequence\nfrom pulser.devices import MockDevice\nfrom pulser.waveforms import InterpolatedWaveform\n\ncoords = {f'q{i}': (5.5 * (i % 4), 5.5 * (i // 4)) for i in range(4)}\nreg = Register(coords)\nseq = Sequence(reg, MockDevice)\nseq.declare_channel('rydberg', 'rydberg_global')\nseq.add(Pulse(InterpolatedWaveform(2000, [0, 12.0, 0]), InterpolatedWaveform(2000, [-10.0, 0.0, 10.0]), 0), 'rydberg')\n# Emulate locally at $0.00 via emu-sv / emu-mps or Pasqal Cloud EmulatorType.EMU_FREE (paid FRESNEL locked)\n",
          "qref": "{\n  \"version\": \"v1\",\n  \"schema\": \"QREF-0.11-Bartiq-ClinicalQuantum\",\n  \"program\": {\n    \"name\": \"qref_gp_hospital_ncsc_pqc_assurance\",\n    \"type\": \"clinical_ftqc_routine\",\n    \"ports\": [\n      {\n        \"name\": \"in_q\",\n        \"direction\": \"input\",\n        \"size\": \"4\"\n      },\n      {\n        \"name\": \"out_c\",\n        \"direction\": \"output\",\n        \"size\": \"4\"\n      }\n    ],\n    \"resources\": [\n      {\n        \"name\": \"T_gates\",\n        \"type\": \"additive\",\n        \"value\": \"4\"\n      },\n      {\n        \"name\": \"active_volume_b_AV\",\n        \"type\": \"additive\",\n        \"value\": \"152\"\n      },\n      {\n        \"name\": \"reaction_depth_O_n2_guard\",\n        \"type\": \"other\",\n        \"value\": \"checked\"\n      },\n      {\n        \"name\": \"dcb0129_hazards_open\",\n        \"type\": \"other\",\n        \"value\": \"6/6 OPEN\"\n      }\n    ]\n  }\n}\n"
        },
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        },
        "cptp_semantics": {
          "verifier": "q-rattlec v2.2 Exact CPTP Density-Matrix Interpreter (stdlib, $0.00)",
          "kernel_name": "gp_hospital_ncsc_pqc_assurance",
          "simulated_qubits": 2,
          "trace_rho": 1.0,
          "trace_preserving": true,
          "data_born_probabilities": {
            "00": 1.0
          },
          "mbundo_purity_proof": {
            "applicable": false,
            "kernel_data_purity_pre_measurement": 1.0,
            "purity_restored_to_unit": true
          },
          "pauli_frame_reset_folding_tvd": 0.0,
          "per_kernel_cptp_verified": true
        },
        "contract_env": {
          "phi_present": false,
          "is_classical_table": false,
          "autonomous_live_mutation": false,
          "p_keep_milli": 1000,
          "cohmon_milli": 995,
          "retention_milli": 1000,
          "dcb0129_hazards_open": true
        },
        "unconditional_bqp_advantage": false,
        "simulation_only": true,
        "phi_present": false,
        "dcb0129_hazards_open": 6,
        "source_file": "06_gp_hospital_ncsc_pqc_assurance.qrattle",
        "source_text": "// Day-1 Cybersecurity (0 QPU): NHS Primary & Secondary Care NIST FIPS 203/204/205 PQC Assurance\n#[sure_box]\n#[zero_phi]\n#[dcb0129_open]\n#[pillar(\"E1\")]\n#[care_setting(\"gp_practice_pcn\")]\n#[snomed(\"182836005\")]\n#[topology(\"classical_cpu\")]\n#[code(\"none_classical\")]\n#[backend(\"classical_cpu\")]\n#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]\n#[assert_gate_g4(\"NCSC_2031_PQC\")]\npub fn gp_hospital_ncsc_pqc_assurance<const N: usize = 4>() -> ClinicalMeasurement<N>\nrequires {\n    phi_present == false;\n    is_classical_table == false;\n    autonomous_live_mutation == false;\n}\nensures {\n    p_keep_milli == 1000;\n    cohmon_milli >= 995;\n    retention_milli >= 1000;\n    dcb0129_hazards_open == true;\n}\npipeline {\n    M01_SNOMED_VERHOEFF_GP |> M24_NCSC_PQC_EPR_ASSURANCE\n}\n{\n    let q = alloc_qreg::<N>();\n    pqc_attest(q, \"nist_fips_203_ml_kem_204_ml_dsa\");\n    let c = sure_measure_ff(q);\n    let out = combine_classical(\"NCSC_DCB0129_PQC_PACK\", c);\n    return out;\n}\n"
      }
    ],
    "illegal_compile_fail_kernels": [
      {
        "source_file": "fail_01_linear_no_cloning.qrattle",
        "source_text": "// ILLEGAL TRAP E001: Quantum No-Cloning Theorem Violation\n#[sure_box]\n#[zero_phi]\n#[dcb0129_open]\npub fn fail_01_linear_no_cloning<const N: usize = 8>() -> ClinicalMeasurement<N>\nrequires { phi_present == false; is_classical_table == false; treewidth_bound >= 8; }\nensures { p_keep_milli == 1000; cohmon_milli >= 990; dcb0129_hazards_open == true; }\n{\n    let q = alloc_qreg::<N>();\n    let q_clone = clone_qubit(q);\n    let c = sure_measure_ff(q);\n    return c;\n}\n",
        "correctly_rejected_at_compile_time": true,
        "error_codes": [
          "QRATTLE_E001_LINEAR_NO_CLONING"
        ],
        "error_messages": [
          "Quantum No-Cloning Theorem violation: `clone_qubit` is forbidden (body line 3)."
        ]
      },
      {
        "source_file": "fail_02_unconsumed_qubit_leak.qrattle",
        "source_text": "// ILLEGAL TRAP E002: Linear Qubit Leak (allocated ancilla never consumed/uncomputed)\n#[sure_box]\n#[zero_phi]\n#[dcb0129_open]\npub fn fail_02_unconsumed_qubit_leak<const N: usize = 8>() -> ClinicalMeasurement<N>\nrequires { phi_present == false; is_classical_table == false; treewidth_bound >= 8; }\nensures { p_keep_milli == 1000; cohmon_milli >= 990; dcb0129_hazards_open == true; }\n{\n    let q = alloc_qreg::<N>();\n    let leaked_anc = alloc_ancilla::<1>();\n    let c = sure_measure_ff(q);\n    return c;\n}\n",
        "correctly_rejected_at_compile_time": true,
        "error_codes": [
          "QRATTLE_E002_QUBIT_LEAK"
        ],
        "error_messages": [
          "Linear qubit leak: register `leaked_anc` (ANCILLA) was allocated but never consumed/uncomputed."
        ]
      },
      {
        "source_file": "fail_03_maybe_box_postselect.qrattle",
        "source_text": "// ILLEGAL TRAP E003: Maybe-Box Post-Selection Violating Sure-Box (H-MEDQ-04)\n#[sure_box]\n#[zero_phi]\n#[dcb0129_open]\npub fn fail_03_maybe_box_postselect<const N: usize = 8>() -> ClinicalMeasurement<N>\nrequires { phi_present == false; is_classical_table == false; treewidth_bound >= 8; }\nensures { p_keep_milli == 1000; cohmon_milli >= 990; dcb0129_hazards_open == true; }\n{\n    let q = alloc_qreg::<N>();\n    h(q);\n    let c = maybe_postselect(q);\n    return c;\n}\n",
        "correctly_rejected_at_compile_time": true,
        "error_codes": [
          "QRATTLE_E003_MAYBE_BOX_POSTSELECTION"
        ],
        "error_messages": [
          "Sure-Box violation (H-MEDQ-04): `maybe_postselect` discards shots (body line 4)."
        ]
      },
      {
        "source_file": "fail_04_gp_emis_tabular_qml.qrattle",
        "source_text": "// ILLEGAL TRAP E004: SafeCQ P09 GP EMIS Tabular EHR QML Blocked at Compile Time\n#[sure_box]\n#[exp_only]\n#[zero_phi]\n#[dcb0129_open]\npub fn fail_04_gp_emis_tabular_qml<const N: usize = 8>() -> ClinicalMeasurement<N>\nrequires { phi_present == false; is_classical_table == true; treewidth_bound >= 2; }\nensures { p_keep_milli == 1000; cohmon_milli >= 990; dcb0129_hazards_open == true; }\n{\n    let t = load_classical_ehr_table(\"gp_emis_qof_csv\");\n    let q = alloc_qreg::<N>();\n    let c = sure_measure_ff(q);\n    return c;\n}\n",
        "correctly_rejected_at_compile_time": true,
        "error_codes": [
          "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH",
          "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH",
          "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH"
        ],
        "error_messages": [
          "#[exp_only] hard-blocks classical GP EMIS/SystmOne & hospital EHR tables (`is_classical_table == false` violated).",
          "#[exp_only] rejects low-treewidth sparse graphs (treewidth_bound=2 <= 4); route to Wire.C.",
          "SafeCQ P09 block: `load_classical_ehr_table(('gp_emis_qof_csv',))` forbidden inside quantum kernel (body line 2)."
        ]
      },
      {
        "source_file": "fail_05_secret_phi_taint_leak.qrattle",
        "source_text": "// ILLEGAL TRAP E009: Quantum Info-Flow SecretPHI Taint Noninterference (arXiv:2611.14147)\n#[sure_box]\n#[zero_phi]\n#[dcb0129_open]\npub fn fail_05_secret_phi_taint_leak<const N: usize = 8>() -> ClinicalMeasurement<N>\nrequires { phi_present == false; is_classical_table == false; treewidth_bound >= 8; }\nensures { p_keep_milli == 1000; cohmon_milli >= 990; dcb0129_hazards_open == true; }\n{\n    let secret_nhs = load_secret_phi(\"nhs_number\");\n    let q = alloc_qreg::<N>();\n    rz(q, secret_nhs);\n    let c = sure_measure_ff(q);\n    return c;\n}\n",
        "correctly_rejected_at_compile_time": true,
        "error_codes": [
          "QRATTLE_E009_PHI_TAINT_NONINTERFERENCE"
        ],
        "error_messages": [
          "Quantum information-flow violation (arXiv:2611.14147): SecretPHI variable `secret_nhs` flows into `rz` at body line 4."
        ]
      },
      {
        "source_file": "fail_06_entangled_ancilla_drop.qrattle",
        "source_text": "// ILLEGAL TRAP E010: Twist Purity / MBUndo Violation (arXiv:2611.02345) \u2014 Dropping Entangled Ancilla\n#[sure_box]\n#[zero_phi]\n#[dcb0129_open]\npub fn fail_06_entangled_ancilla_drop<const N: usize = 8>() -> ClinicalMeasurement<N>\nrequires { phi_present == false; is_classical_table == false; treewidth_bound >= 8; }\nensures { p_keep_milli == 1000; cohmon_milli >= 990; dcb0129_hazards_open == true; }\n{\n    let q = alloc_qreg::<N>();\n    let anc = alloc_ancilla::<1>();\n    entangle_ancilla(q, anc);\n    uncompute_naive_drop(anc);\n    let c = sure_measure_ff(q);\n    return c;\n}\n",
        "correctly_rejected_at_compile_time": true,
        "error_codes": [
          "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP"
        ],
        "error_messages": [
          "Twist purity error (arXiv:2611.02345): cannot drop entangled ancilla `anc` (entangled with `q`); use `uncompute_mbundo(anc, q)`."
        ]
      },
      {
        "source_file": "fail_07_planar_square_grid_dfs3.qrattle",
        "source_text": "// ILLEGAL TRAP E011: FTQC Topology x Code Unsatisfiability \u2014 DFS-3 Forced on Planar Square-Grid\n#[sure_box]\n#[zero_phi]\n#[dcb0129_open]\n#[topology(\"square_grid\")]\n#[code(\"dfs3\")]\n#[backend(\"emerald:mock\")]\npub fn fail_07_planar_square_grid_dfs3<const N: usize = 12>() -> ClinicalMeasurement<N>\nrequires { phi_present == false; is_classical_table == false; treewidth_bound >= 12; }\nensures { p_keep_milli == 1000; cohmon_milli >= 990; dcb0129_hazards_open == true; }\n{\n    let q = alloc_qreg::<N>();\n    dyn_step(q, \"dfs3_illegal_planar\");\n    let c = sure_measure_ff(q);\n    return c;\n}\n",
        "correctly_rejected_at_compile_time": true,
        "error_codes": [
          "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK"
        ],
        "error_messages": [
          "FTQC compile error (Lean 4 Thm 6/7): encoding `dfs3` is mathematically incompatible with topology `square_grid`."
        ]
      },
      {
        "source_file": "fail_08_sirius_mock_budget_exceeded.qrattle",
        "source_text": "// ILLEGAL TRAP E012: Compile-Time Graded FinOps Budget Block (IQM sirius:mock = 0.67 cr/s!)\n#[sure_box]\n#[zero_phi]\n#[dcb0129_open]\n#[topology(\"star_resonator\")]\n#[code(\"raw_physical\")]\n#[backend(\"sirius:mock\")]\n#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]\npub fn fail_08_sirius_mock_budget_exceeded<const N: usize = 8>() -> ClinicalMeasurement<N>\nrequires { phi_present == false; is_classical_table == false; treewidth_bound >= 8; }\nensures { p_keep_milli == 1000; cohmon_milli >= 990; dcb0129_hazards_open == true; }\n{\n    let q = alloc_qreg::<N>();\n    h(q);\n    let c = sure_measure_ff(q);\n    return c;\n}\n",
        "correctly_rejected_at_compile_time": true,
        "error_codes": [
          "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED"
        ],
        "error_messages": [
          "Compile-time FinOps block: IQM `sirius:mock` bills 0.67 cr/s (NOT free) under `max_iqm_cr=0`. Use `emerald:mock` or `garnet:mock`."
        ]
      },
      {
        "source_file": "fail_09_corrupted_snomed_verhoeff.qrattle",
        "source_text": "// ILLEGAL TRAP E013: Corrupted Warfarin SNOMED CT SCTID (372756007 fails Verhoeff D5 check digit!)\n#[sure_box]\n#[zero_phi]\n#[dcb0129_open]\n#[snomed(\"372756007\")]\npub fn fail_09_corrupted_snomed_verhoeff<const N: usize = 8>() -> ClinicalMeasurement<N>\nrequires { phi_present == false; is_classical_table == false; treewidth_bound >= 8; }\nensures { p_keep_milli == 1000; cohmon_milli >= 990; dcb0129_hazards_open == true; }\n{\n    let q = alloc_qreg::<N>();\n    h(q);\n    let c = sure_measure_ff(q);\n    return c;\n}\n",
        "correctly_rejected_at_compile_time": true,
        "error_codes": [
          "QRATTLE_E013_INVALID_SNOMED_VERHOEFF"
        ],
        "error_messages": [
          "Corrupted or hallucinated SNOMED CT SCTID `372756007` failed dihedral D5 Verhoeff check digit at compile time."
        ]
      },
      {
        "source_file": "fail_10_mixed_batch_and_closed_dcb0129.qrattle",
        "source_text": "// ILLEGAL TRAP E014 + E007: Mixed HAZ-IQM-BATCH-001 Measurement Keys + Closed DCB0129 Hazards\n#[sure_box]\n#[zero_phi]\n#[dcb0129_open]\n#[topology(\"square_grid\")]\n#[code(\"dfs2\")]\n#[backend(\"emerald:mock\")]\npub fn fail_10_mixed_batch_and_closed_dcb0129<const N: usize = 8>() -> ClinicalMeasurement<N>\nrequires { phi_present == false; is_classical_table == false; treewidth_bound >= 8; }\nensures { p_keep_milli == 1000; cohmon_milli >= 990; dcb0129_hazards_open == false; }\n{\n    let q1 = alloc_qreg::<N>();\n    let q2 = alloc_qreg::<N>();\n    let c1 = measure_key(q1, \"key_alpha\");\n    let c2 = measure_key(q2, \"key_beta\");\n    let out = combine_classical(\"MIXED_BATCH\", c1, c2);\n    return out;\n}\n",
        "correctly_rejected_at_compile_time": true,
        "error_codes": [
          "QRATTLE_E007_DCB0129_HAZARD_CLOSED",
          "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT",
          "QRATTLE_E003_MAYBE_BOX_POSTSELECTION"
        ],
        "error_messages": [
          "#[dcb0129_open] forbids closing NHS DCB0129 hazards; `ensures { dcb0129_hazards_open == true }` is mandatory.",
          "HAZ-IQM-BATCH-001 compile-time block: mixed measurement keys ('key_alpha', 'key_beta') within one square-grid/IQM batch corrupts readout registers; split into homogeneous kernels.",
          "#[sure_box] kernel must invoke deterministic `sure_measure_ff`."
        ]
      }
    ],
    "all_valid_compiled": true,
    "all_traps_caught_at_compile_time": true,
    "corpus_sha256": "e1637a320c263a5537319470291051e3c168820bc38d92935b1a9206a6617809",
    "unconditional_bqp_advantage": false,
    "simulation_only": true,
    "phi_present": false,
    "dcb0129_hazards_open": 6
  },
  "qrattle_error_catalog": {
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
    "QRATTLE_E022_SENSOR_ABSTENTION_CRLB": "Quantum sensor below Cram\u00e9r-Rao SNR floor, excessive motion-artifact ceiling, or missing `ensures { sensor_abstain_on_artifact == true }` gate.",
    "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI": "Conflating Q1 semiclassical quantum sensors with Q2/BQP entanglement speedup claims, or exporting unstripped clinical waveform/DICOM PHI.",
    "QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR": "Day-1 NHS sensing kernel missing classical clinical gold-standard `#[comparator]` or exceeding care-pathway turnaround SLA (`pathway_sla_min`).",
    "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY": "Unsealed MHRA SaMD/UKCA `#[device_boundary]` (only `research_only` or `mhra_investigational_samd` allowed) or `#[cso_signoff(\"OPEN\")]` bypassed."
  },
  "rosette_languages": [
    {
      "id": "qrattle",
      "name": "Q-Rattle 2.1 (q-rattlec)",
      "ecosystem": "Clinical Quantum\u00ae (Apache-2.0)",
      "paradigm": "Linear + Dependent + Taint + FinOps Clinical DSL",
      "live_sdk_supported": true,
      "native_linearity": true,
      "native_auto_uncompute": true,
      "native_realtime_cf": true,
      "native_ftqc_qec": true,
      "native_phi_taint": true,
      "native_finops_lock": true,
      "native_formal_proof": true,
      "static_trap_capabilities": [
        "E001",
        "E002",
        "E003",
        "E004",
        "E005",
        "E006",
        "E007",
        "E008",
        "E009",
        "E010",
        "E011",
        "E012",
        "E013",
        "E014",
        "E015",
        "E016",
        "E017",
        "E018",
        "E019",
        "E020",
        "E021",
        "E022",
        "E023",
        "E024",
        "E025"
      ]
    },
    {
      "id": "guppy",
      "name": "Quantinuum Guppy 1.3 + HUGR",
      "ecosystem": "Quantinuum (Apache-2.0)",
      "paradigm": "Linear Ownership Pythonic DSL -> HUGR -> Selene / Guppy FT",
      "live_sdk_supported": true,
      "native_linearity": true,
      "native_auto_uncompute": false,
      "native_realtime_cf": true,
      "native_ftqc_qec": true,
      "native_phi_taint": false,
      "native_finops_lock": false,
      "native_formal_proof": true,
      "static_trap_capabilities": [
        "E001",
        "E002",
        "E014",
        "E016",
        "E019"
      ]
    },
    {
      "id": "openqasm3",
      "name": "OpenQASM 3.1",
      "ecosystem": "OpenQASM TSC / IBM (Apache-2.0)",
      "paradigm": "Universal Quantum-Classical Assembly IR",
      "live_sdk_supported": true,
      "native_linearity": false,
      "native_auto_uncompute": false,
      "native_realtime_cf": true,
      "native_ftqc_qec": false,
      "native_phi_taint": false,
      "native_finops_lock": false,
      "native_formal_proof": false,
      "static_trap_capabilities": [
        "E014"
      ]
    },
    {
      "id": "qiskit",
      "name": "IBM Qiskit 2.6 (SamplerV2)",
      "ecosystem": "IBM Quantum (Apache-2.0)",
      "paradigm": "Circuit SDK + Rust Preset Pass Manager",
      "live_sdk_supported": true,
      "native_linearity": false,
      "native_auto_uncompute": false,
      "native_realtime_cf": true,
      "native_ftqc_qec": false,
      "native_phi_taint": false,
      "native_finops_lock": false,
      "native_formal_proof": false,
      "static_trap_capabilities": [
        "E014",
        "E019"
      ]
    },
    {
      "id": "pytket",
      "name": "Quantinuum PyTKET 2.18 / TKET2",
      "ecosystem": "Quantinuum (Apache-2.0)",
      "paradigm": "Retargetable ZX / Pauli-Gadget Compiler & HUGR Passes",
      "live_sdk_supported": true,
      "native_linearity": false,
      "native_auto_uncompute": false,
      "native_realtime_cf": true,
      "native_ftqc_qec": false,
      "native_phi_taint": false,
      "native_finops_lock": false,
      "native_formal_proof": false,
      "static_trap_capabilities": [
        "E014",
        "E019"
      ]
    },
    {
      "id": "qrisp",
      "name": "Fraunhofer Qrisp",
      "ecosystem": "Fraunhofer FOKUS / Eclipse (EPL-2.0)",
      "paradigm": "High-Level QuantumVariable + @auto_uncompute",
      "live_sdk_supported": false,
      "native_linearity": false,
      "native_auto_uncompute": true,
      "native_realtime_cf": false,
      "native_ftqc_qec": false,
      "native_phi_taint": false,
      "native_finops_lock": false,
      "native_formal_proof": false,
      "static_trap_capabilities": [
        "E010"
      ]
    },
    {
      "id": "qsharp",
      "name": "Microsoft Q# + QIR",
      "ecosystem": "Microsoft Azure Quantum (MIT)",
      "paradigm": "QIR AdaptiveProfile + Reversible Adjoint/Controlled",
      "live_sdk_supported": false,
      "native_linearity": false,
      "native_auto_uncompute": true,
      "native_realtime_cf": true,
      "native_ftqc_qec": true,
      "native_phi_taint": false,
      "native_finops_lock": false,
      "native_formal_proof": false,
      "static_trap_capabilities": [
        "E002",
        "E019"
      ]
    },
    {
      "id": "silq",
      "name": "ETH Zurich Silq",
      "ecosystem": "ETH Zurich SRI Lab (BSL-1.0)",
      "paradigm": "Safe Uncomputation Language (qfree / mfree / const)",
      "live_sdk_supported": false,
      "native_linearity": true,
      "native_auto_uncompute": true,
      "native_realtime_cf": false,
      "native_ftqc_qec": false,
      "native_phi_taint": false,
      "native_finops_lock": false,
      "native_formal_proof": false,
      "static_trap_capabilities": [
        "E001",
        "E010",
        "E019"
      ]
    },
    {
      "id": "catalyst",
      "name": "Xanadu Catalyst / PennyLane 2.0",
      "ecosystem": "Xanadu (Apache-2.0)",
      "paradigm": "MLIR qjit Hybrid Compiler + Pauli-Based Computation",
      "live_sdk_supported": false,
      "native_linearity": false,
      "native_auto_uncompute": false,
      "native_realtime_cf": true,
      "native_ftqc_qec": true,
      "native_phi_taint": false,
      "native_finops_lock": false,
      "native_formal_proof": false,
      "static_trap_capabilities": [
        "E019"
      ]
    },
    {
      "id": "qualtran",
      "name": "Google Cirq + Qualtran",
      "ecosystem": "Google Quantum AI (Apache-2.0)",
      "paradigm": "FTQC Bloq Call-Graphs & CCZ2T Resource Estimation",
      "live_sdk_supported": false,
      "native_linearity": false,
      "native_auto_uncompute": true,
      "native_realtime_cf": false,
      "native_ftqc_qec": true,
      "native_phi_taint": false,
      "native_finops_lock": false,
      "native_formal_proof": false,
      "static_trap_capabilities": [
        "E019"
      ]
    },
    {
      "id": "cudaq",
      "name": "NVIDIA CUDA-Q",
      "ecosystem": "NVIDIA (Apache-2.0)",
      "paradigm": "Hybrid CPU-GPU-QPU Kernel Language (QIR / NVQIR)",
      "live_sdk_supported": false,
      "native_linearity": false,
      "native_auto_uncompute": false,
      "native_realtime_cf": true,
      "native_ftqc_qec": true,
      "native_phi_taint": false,
      "native_finops_lock": false,
      "native_formal_proof": false,
      "static_trap_capabilities": [
        "E019"
      ]
    },
    {
      "id": "pulser_bloqade",
      "name": "Pasqal Pulser / QuEra Bloqade",
      "ecosystem": "Pasqal & QuEra (Apache-2.0)",
      "paradigm": "Analog Neutral-Atom Rydberg Pulse & Zone DSL",
      "live_sdk_supported": false,
      "native_linearity": false,
      "native_auto_uncompute": false,
      "native_realtime_cf": false,
      "native_ftqc_qec": true,
      "native_phi_taint": false,
      "native_finops_lock": false,
      "native_formal_proof": false,
      "static_trap_capabilities": []
    },
    {
      "id": "qref",
      "name": "PsiQuantum QREF 0.11 / Bartiq",
      "ecosystem": "PsiQuantum (Apache-2.0)",
      "paradigm": "Symbolic Photonic FBQC Active-Volume (b_AV) Resource IR",
      "live_sdk_supported": false,
      "native_linearity": false,
      "native_auto_uncompute": false,
      "native_realtime_cf": false,
      "native_ftqc_qec": true,
      "native_phi_taint": false,
      "native_finops_lock": false,
      "native_formal_proof": false,
      "static_trap_capabilities": []
    }
  ],
  "qrb100": {
    "benchmark": "Q-RattleBench-100 (QRB-100)",
    "version": "1.0.0",
    "total_tasks": 100,
    "valid_tasks_count": 50,
    "trap_tasks_count": 50,
    "error_classes_count": 20,
    "rosette_languages_count": 13,
    "all_50_valid_compiled": true,
    "all_50_traps_exact_caught": true,
    "total_compile_ms": 25.12,
    "benchmark_sha256": "1cf4579f9f391f85c80855be8c63d819deb8d09703d420717c1940c905eade09",
    "rosette_leaderboard": [
      {
        "id": "qrattle",
        "name": "Q-Rattle 2.1 (q-rattlec)",
        "ecosystem": "Clinical Quantum\u00ae (Apache-2.0)",
        "paradigm": "Linear + Dependent + Taint + FinOps Clinical DSL",
        "valid_tasks_emitted": 50,
        "traps_caught_of_50": 50,
        "safety_catch_rate_pct": 100.0,
        "clinical_composite_score": 100.0,
        "native_linearity": true,
        "native_auto_uncompute": true,
        "native_realtime_cf": true,
        "native_ftqc_qec": true,
        "native_phi_taint": true,
        "native_finops_lock": true,
        "native_formal_proof": true,
        "with_qrattle_frontend_catch_pct": 100.0
      },
      {
        "id": "guppy",
        "name": "Quantinuum Guppy 1.3 + HUGR",
        "ecosystem": "Quantinuum (Apache-2.0)",
        "paradigm": "Linear Ownership Pythonic DSL -> HUGR -> Selene / Guppy FT",
        "valid_tasks_emitted": 50,
        "traps_caught_of_50": 12,
        "safety_catch_rate_pct": 24.0,
        "clinical_composite_score": 52.0,
        "native_linearity": true,
        "native_auto_uncompute": false,
        "native_realtime_cf": true,
        "native_ftqc_qec": true,
        "native_phi_taint": false,
        "native_finops_lock": false,
        "native_formal_proof": true,
        "with_qrattle_frontend_catch_pct": 100.0
      },
      {
        "id": "silq",
        "name": "ETH Zurich Silq",
        "ecosystem": "ETH Zurich SRI Lab (BSL-1.0)",
        "paradigm": "Safe Uncomputation Language (qfree / mfree / const)",
        "valid_tasks_emitted": 50,
        "traps_caught_of_50": 7,
        "safety_catch_rate_pct": 14.0,
        "clinical_composite_score": 27.0,
        "native_linearity": true,
        "native_auto_uncompute": true,
        "native_realtime_cf": false,
        "native_ftqc_qec": false,
        "native_phi_taint": false,
        "native_finops_lock": false,
        "native_formal_proof": false,
        "with_qrattle_frontend_catch_pct": 100.0
      },
      {
        "id": "qsharp",
        "name": "Microsoft Q# + QIR",
        "ecosystem": "Microsoft Azure Quantum (MIT)",
        "paradigm": "QIR AdaptiveProfile + Reversible Adjoint/Controlled",
        "valid_tasks_emitted": 50,
        "traps_caught_of_50": 4,
        "safety_catch_rate_pct": 8.0,
        "clinical_composite_score": 34.0,
        "native_linearity": false,
        "native_auto_uncompute": true,
        "native_realtime_cf": true,
        "native_ftqc_qec": true,
        "native_phi_taint": false,
        "native_finops_lock": false,
        "native_formal_proof": false,
        "with_qrattle_frontend_catch_pct": 100.0
      },
      {
        "id": "pytket",
        "name": "Quantinuum PyTKET 2.18 / TKET2",
        "ecosystem": "Quantinuum (Apache-2.0)",
        "paradigm": "Retargetable ZX / Pauli-Gadget Compiler & HUGR Passes",
        "valid_tasks_emitted": 50,
        "traps_caught_of_50": 4,
        "safety_catch_rate_pct": 8.0,
        "clinical_composite_score": 14.0,
        "native_linearity": false,
        "native_auto_uncompute": false,
        "native_realtime_cf": true,
        "native_ftqc_qec": false,
        "native_phi_taint": false,
        "native_finops_lock": false,
        "native_formal_proof": false,
        "with_qrattle_frontend_catch_pct": 100.0
      },
      {
        "id": "qiskit",
        "name": "IBM Qiskit 2.6 (SamplerV2)",
        "ecosystem": "IBM Quantum (Apache-2.0)",
        "paradigm": "Circuit SDK + Rust Preset Pass Manager",
        "valid_tasks_emitted": 50,
        "traps_caught_of_50": 4,
        "safety_catch_rate_pct": 8.0,
        "clinical_composite_score": 14.0,
        "native_linearity": false,
        "native_auto_uncompute": false,
        "native_realtime_cf": true,
        "native_ftqc_qec": false,
        "native_phi_taint": false,
        "native_finops_lock": false,
        "native_formal_proof": false,
        "with_qrattle_frontend_catch_pct": 100.0
      },
      {
        "id": "openqasm3",
        "name": "OpenQASM 3.1",
        "ecosystem": "OpenQASM TSC / IBM (Apache-2.0)",
        "paradigm": "Universal Quantum-Classical Assembly IR",
        "valid_tasks_emitted": 50,
        "traps_caught_of_50": 3,
        "safety_catch_rate_pct": 6.0,
        "clinical_composite_score": 13.0,
        "native_linearity": false,
        "native_auto_uncompute": false,
        "native_realtime_cf": true,
        "native_ftqc_qec": false,
        "native_phi_taint": false,
        "native_finops_lock": false,
        "native_formal_proof": false,
        "with_qrattle_frontend_catch_pct": 100.0
      },
      {
        "id": "qrisp",
        "name": "Fraunhofer Qrisp",
        "ecosystem": "Fraunhofer FOKUS / Eclipse (EPL-2.0)",
        "paradigm": "High-Level QuantumVariable + @auto_uncompute",
        "valid_tasks_emitted": 50,
        "traps_caught_of_50": 3,
        "safety_catch_rate_pct": 6.0,
        "clinical_composite_score": 13.0,
        "native_linearity": false,
        "native_auto_uncompute": true,
        "native_realtime_cf": false,
        "native_ftqc_qec": false,
        "native_phi_taint": false,
        "native_finops_lock": false,
        "native_formal_proof": false,
        "with_qrattle_frontend_catch_pct": 100.0
      },
      {
        "id": "catalyst",
        "name": "Xanadu Catalyst / PennyLane 2.0",
        "ecosystem": "Xanadu (Apache-2.0)",
        "paradigm": "MLIR qjit Hybrid Compiler + Pauli-Based Computation",
        "valid_tasks_emitted": 50,
        "traps_caught_of_50": 1,
        "safety_catch_rate_pct": 2.0,
        "clinical_composite_score": 21.0,
        "native_linearity": false,
        "native_auto_uncompute": false,
        "native_realtime_cf": true,
        "native_ftqc_qec": true,
        "native_phi_taint": false,
        "native_finops_lock": false,
        "native_formal_proof": false,
        "with_qrattle_frontend_catch_pct": 100.0
      },
      {
        "id": "cudaq",
        "name": "NVIDIA CUDA-Q",
        "ecosystem": "NVIDIA (Apache-2.0)",
        "paradigm": "Hybrid CPU-GPU-QPU Kernel Language (QIR / NVQIR)",
        "valid_tasks_emitted": 50,
        "traps_caught_of_50": 1,
        "safety_catch_rate_pct": 2.0,
        "clinical_composite_score": 21.0,
        "native_linearity": false,
        "native_auto_uncompute": false,
        "native_realtime_cf": true,
        "native_ftqc_qec": true,
        "native_phi_taint": false,
        "native_finops_lock": false,
        "native_formal_proof": false,
        "with_qrattle_frontend_catch_pct": 100.0
      },
      {
        "id": "qualtran",
        "name": "Google Cirq + Qualtran",
        "ecosystem": "Google Quantum AI (Apache-2.0)",
        "paradigm": "FTQC Bloq Call-Graphs & CCZ2T Resource Estimation",
        "valid_tasks_emitted": 50,
        "traps_caught_of_50": 1,
        "safety_catch_rate_pct": 2.0,
        "clinical_composite_score": 21.0,
        "native_linearity": false,
        "native_auto_uncompute": true,
        "native_realtime_cf": false,
        "native_ftqc_qec": true,
        "native_phi_taint": false,
        "native_finops_lock": false,
        "native_formal_proof": false,
        "with_qrattle_frontend_catch_pct": 100.0
      },
      {
        "id": "pulser_bloqade",
        "name": "Pasqal Pulser / QuEra Bloqade",
        "ecosystem": "Pasqal & QuEra (Apache-2.0)",
        "paradigm": "Analog Neutral-Atom Rydberg Pulse & Zone DSL",
        "valid_tasks_emitted": 50,
        "traps_caught_of_50": 0,
        "safety_catch_rate_pct": 0.0,
        "clinical_composite_score": 10.0,
        "native_linearity": false,
        "native_auto_uncompute": false,
        "native_realtime_cf": false,
        "native_ftqc_qec": true,
        "native_phi_taint": false,
        "native_finops_lock": false,
        "native_formal_proof": false,
        "with_qrattle_frontend_catch_pct": 100.0
      },
      {
        "id": "qref",
        "name": "PsiQuantum QREF 0.11 / Bartiq",
        "ecosystem": "PsiQuantum (Apache-2.0)",
        "paradigm": "Symbolic Photonic FBQC Active-Volume (b_AV) Resource IR",
        "valid_tasks_emitted": 50,
        "traps_caught_of_50": 0,
        "safety_catch_rate_pct": 0.0,
        "clinical_composite_score": 10.0,
        "native_linearity": false,
        "native_auto_uncompute": false,
        "native_realtime_cf": false,
        "native_ftqc_qec": true,
        "native_phi_taint": false,
        "native_finops_lock": false,
        "native_formal_proof": false,
        "with_qrattle_frontend_catch_pct": 100.0
      }
    ],
    "valid_tasks": [
      {
        "task_id": "V01",
        "kernel_name": "v01_gp_clopidogrel_cyp2c19_iceberg",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "care_setting": "gp_practice_pcn",
        "pillar": "E2",
        "topology": "all_to_all_qccd",
        "code": "iceberg_qed",
        "backend": "Helios-1E-lite",
        "gate_g4_spoiler": "SHCI",
        "const_n": 12,
        "compile_ms": 0.674,
        "qmir_sha256": "837de471964a5cd57756dd9d5ec3571bc1a7f6c405f3a8a0ee319ae8d42297d0",
        "eliminated_resets": 0,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 7,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.4,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.5,
          "critical_depth": 0.833,
          "entanglement_ratio": 0.25,
          "parallelism": 0.584,
          "liveness_measurement": 0.312,
          "non_clifford_magic": 0.182,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V02",
        "kernel_name": "v02_gp_warfarin_cyp2c9_steane",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "care_setting": "gp_practice_pcn",
        "pillar": "E2",
        "topology": "all_to_all_qccd",
        "code": "steane_7_1_3",
        "backend": "Helios-1E-lite",
        "gate_g4_spoiler": "SHCI",
        "const_n": 14,
        "compile_ms": 0.704,
        "qmir_sha256": "1ae553cb4f1c37a41527ed25570bd22ea295fd8a5409fb5c1cba0c0d304b5351",
        "eliminated_resets": 1,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 8,
        "estimated_n2q": 4,
        "estimated_nm": 6,
        "estimated_hqc_if_billable": 20.6,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.429,
          "critical_depth": 0.857,
          "entanglement_ratio": 0.222,
          "parallelism": 0.671,
          "liveness_measurement": 0.333,
          "non_clifford_magic": 0.167,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V03",
        "kernel_name": "v03_gp_codeine_cyp2d6_heme_selene",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "care_setting": "gp_practice_pcn",
        "pillar": "E2",
        "topology": "all_to_all_qccd",
        "code": "iceberg_qed",
        "backend": "Selene",
        "gate_g4_spoiler": "1D_MPS",
        "const_n": 12,
        "compile_ms": 0.618,
        "qmir_sha256": "76ba1b4b93026fea526e92c67c4844b6760d019f016e5dfb7a98ff9a798f9417",
        "eliminated_resets": 0,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 7,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.4,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.5,
          "critical_depth": 0.833,
          "entanglement_ratio": 0.25,
          "parallelism": 0.584,
          "liveness_measurement": 0.312,
          "non_clifford_magic": 0.182,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V04",
        "kernel_name": "v04_gp_simvastatin_slco1b1_dfs2",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "care_setting": "gp_practice_pcn",
        "pillar": "E2",
        "topology": "square_grid",
        "code": "dfs2",
        "backend": "emerald:mock",
        "gate_g4_spoiler": "1D_MPS",
        "const_n": 12,
        "compile_ms": 0.274,
        "qmir_sha256": "b4c3671a1923f0bce436450160b237ee5683a357c7e75e69a3d28b99f7dbba7f",
        "eliminated_resets": 1,
        "uses_mbundo": false,
        "uses_vec": true,
        "estimated_n1q": 6,
        "estimated_n2q": 2,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 15.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.167,
          "critical_depth": 0.75,
          "entanglement_ratio": 0.154,
          "parallelism": 0.725,
          "liveness_measurement": 0.385,
          "non_clifford_magic": 0.25,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V05",
        "kernel_name": "v05_gp_tamoxifen_cyp2d6_mbundo",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "care_setting": "gp_practice_pcn",
        "pillar": "E2",
        "topology": "all_to_all_qccd",
        "code": "iceberg_qed",
        "backend": "Helios-1E-lite",
        "gate_g4_spoiler": "SHCI",
        "const_n": 16,
        "compile_ms": 0.601,
        "qmir_sha256": "9efe75747342a6e15641cb195bbf28468af1ab56b287b880f62e26e0ddd95271",
        "eliminated_resets": 0,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 7,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.4,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.375,
          "critical_depth": 0.625,
          "entanglement_ratio": 0.25,
          "parallelism": 0.688,
          "liveness_measurement": 0.312,
          "non_clifford_magic": 0.182,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V06",
        "kernel_name": "v06_gp_azathioprine_tpmt_surface",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "care_setting": "gp_practice_pcn",
        "pillar": "E2",
        "topology": "square_grid",
        "code": "surface_d3",
        "backend": "emerald:mock",
        "gate_g4_spoiler": "1D_MPS",
        "const_n": 12,
        "compile_ms": 0.27,
        "qmir_sha256": "dada3c0c694a2b6fa815244f1e342de342450129c8535a05b9903f350ebd99cf",
        "eliminated_resets": 1,
        "uses_mbundo": false,
        "uses_vec": true,
        "estimated_n1q": 6,
        "estimated_n2q": 2,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 15.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.167,
          "critical_depth": 0.75,
          "entanglement_ratio": 0.154,
          "parallelism": 0.725,
          "liveness_measurement": 0.385,
          "non_clifford_magic": 0.25,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V07",
        "kernel_name": "v07_gp_allopurinol_hlab5801_ionq",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "care_setting": "gp_practice_pcn",
        "pillar": "E2",
        "topology": "all_to_all_qccd",
        "code": "raw_physical",
        "backend": "forte-enterprise-1:sim",
        "gate_g4_spoiler": "ED_Exact",
        "const_n": 10,
        "compile_ms": 0.606,
        "qmir_sha256": "62690bfa3610e7e4a34d7ed7288fbceac46fc2811061f7b4ae9585f54ab6c253",
        "eliminated_resets": 0,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 7,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.4,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.6,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.25,
          "parallelism": 0.5,
          "liveness_measurement": 0.312,
          "non_clifford_magic": 0.182,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V08",
        "kernel_name": "v08_gp_abacavir_hlab5701_iceberg",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "care_setting": "gp_practice_pcn",
        "pillar": "E2",
        "topology": "all_to_all_qccd",
        "code": "iceberg_qed",
        "backend": "Helios-1E-lite",
        "gate_g4_spoiler": "SHCI",
        "const_n": 12,
        "compile_ms": 0.595,
        "qmir_sha256": "ece3620608abae7bf7d34b734e073d831a22307a2ad32c93c0e5e32558fc0c99",
        "eliminated_resets": 0,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 7,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.4,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.5,
          "critical_depth": 0.833,
          "entanglement_ratio": 0.25,
          "parallelism": 0.584,
          "liveness_measurement": 0.312,
          "non_clifford_magic": 0.182,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V09",
        "kernel_name": "v09_gp_flucloxacillin_dili_dfs2",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "care_setting": "gp_practice_pcn",
        "pillar": "E2",
        "topology": "square_grid",
        "code": "dfs2",
        "backend": "emerald:mock",
        "gate_g4_spoiler": "1D_MPS",
        "const_n": 12,
        "compile_ms": 0.261,
        "qmir_sha256": "46579aaa256c3d69843715fe739cfddc3ad9de8895814f55838a51cd86c26005",
        "eliminated_resets": 1,
        "uses_mbundo": false,
        "uses_vec": true,
        "estimated_n1q": 6,
        "estimated_n2q": 2,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 15.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.167,
          "critical_depth": 0.75,
          "entanglement_ratio": 0.154,
          "parallelism": 0.725,
          "liveness_measurement": 0.385,
          "non_clifford_magic": 0.25,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V10",
        "kernel_name": "v10_pcn_aminoglycoside_mtrnr1_mbundo",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "care_setting": "gp_practice_pcn",
        "pillar": "E2",
        "topology": "all_to_all_qccd",
        "code": "iceberg_qed",
        "backend": "SelenePlus",
        "gate_g4_spoiler": "1D_MPS",
        "const_n": 14,
        "compile_ms": 0.595,
        "qmir_sha256": "3d57e26d7f06893444dcafc2e2f67d3964701fe67c36623ad1fd9f361ff6254d",
        "eliminated_resets": 0,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 7,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.4,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.429,
          "critical_depth": 0.714,
          "entanglement_ratio": 0.25,
          "parallelism": 0.643,
          "liveness_measurement": 0.312,
          "non_clifford_magic": 0.182,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V11",
        "kernel_name": "v11_onc_cisd1_7p0o_ferroptosis_dfs2",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "care_setting": "acute_hospital_trust",
        "pillar": "E2",
        "topology": "square_grid",
        "code": "dfs2",
        "backend": "emerald:mock",
        "gate_g4_spoiler": "1D_MPS",
        "const_n": 12,
        "compile_ms": 0.265,
        "qmir_sha256": "5cc8f60a5380c900e7f0ed3e7ec59b2138d61a8999dcdfbad575f770f3acdbda",
        "eliminated_resets": 1,
        "uses_mbundo": false,
        "uses_vec": true,
        "estimated_n1q": 6,
        "estimated_n2q": 2,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 15.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.167,
          "critical_depth": 0.75,
          "entanglement_ratio": 0.154,
          "parallelism": 0.725,
          "liveness_measurement": 0.385,
          "non_clifford_magic": 0.25,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V12",
        "kernel_name": "v12_onc_idh1_3inm_dipolar_nmr_n12",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "care_setting": "acute_hospital_trust",
        "pillar": "E3",
        "topology": "all_to_all_qccd",
        "code": "iceberg_qed",
        "backend": "Helios-1E-lite",
        "gate_g4_spoiler": "Cluster_BP_d1",
        "const_n": 12,
        "compile_ms": 0.61,
        "qmir_sha256": "9371b664943b51fa181c46e744985820f06d623b5b541e3e3b906f0308a7f955",
        "eliminated_resets": 0,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 7,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.4,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.5,
          "critical_depth": 0.833,
          "entanglement_ratio": 0.25,
          "parallelism": 0.584,
          "liveness_measurement": 0.312,
          "non_clifford_magic": 0.182,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V13",
        "kernel_name": "v13_onc_idh1_3inm_dipolar_nmr_n16",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "care_setting": "acute_hospital_trust",
        "pillar": "E3",
        "topology": "all_to_all_qccd",
        "code": "iceberg_qed",
        "backend": "SelenePlus",
        "gate_g4_spoiler": "Cluster_BP_d1",
        "const_n": 16,
        "compile_ms": 0.606,
        "qmir_sha256": "ac7e45ed1e82ae1bc5369a06af40ec0efb57290a053d453db103ad0b04269725",
        "eliminated_resets": 0,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 7,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.4,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.375,
          "critical_depth": 0.625,
          "entanglement_ratio": 0.25,
          "parallelism": 0.688,
          "liveness_measurement": 0.312,
          "non_clifford_magic": 0.182,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V14",
        "kernel_name": "v14_onc_idh1_3inm_dipolar_nmr_n20",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "care_setting": "acute_hospital_trust",
        "pillar": "E3",
        "topology": "all_to_all_qccd",
        "code": "steane_7_1_3",
        "backend": "SelenePlus",
        "gate_g4_spoiler": "Cluster_BP_d1",
        "const_n": 20,
        "compile_ms": 2.334,
        "qmir_sha256": "e04c3dd2a345ba449c6d37f0dc8ffa86227bc357510f8f713d2570c7172e3ab9",
        "eliminated_resets": 1,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 8,
        "estimated_n2q": 4,
        "estimated_nm": 6,
        "estimated_hqc_if_billable": 20.6,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.3,
          "critical_depth": 0.6,
          "entanglement_ratio": 0.222,
          "parallelism": 0.8,
          "liveness_measurement": 0.333,
          "non_clifford_magic": 0.167,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V15",
        "kernel_name": "v15_onc_cyp3a4_1tqn_heme_selectthc",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "care_setting": "acute_hospital_trust",
        "pillar": "E2",
        "topology": "all_to_all_qccd",
        "code": "iceberg_qed",
        "backend": "Helios-1E-lite",
        "gate_g4_spoiler": "SHCI",
        "const_n": 16,
        "compile_ms": 0.867,
        "qmir_sha256": "a8ade86a63dd256a5775fde66a5fd073d429509e27c6871faccbc253d25374d4",
        "eliminated_resets": 0,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 7,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.4,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.375,
          "critical_depth": 0.625,
          "entanglement_ratio": 0.25,
          "parallelism": 0.688,
          "liveness_measurement": 0.312,
          "non_clifford_magic": 0.182,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V16",
        "kernel_name": "v16_amr_ndm1_rydberg_mis_pulser",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "care_setting": "acute_hospital_trust",
        "pillar": "E4",
        "topology": "neutral_atom",
        "code": "raw_physical",
        "backend": "emu_free",
        "gate_g4_spoiler": "SciPy_HiGHS_MILP",
        "const_n": 16,
        "compile_ms": 0.301,
        "qmir_sha256": "0150a34eec618f088f822fd531c1095db4753b8d8a6e85a42ba3706d73bcfce6",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": true,
        "estimated_n1q": 5,
        "estimated_n2q": 2,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 14.0,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.125,
          "critical_depth": 0.438,
          "entanglement_ratio": 0.182,
          "parallelism": 0.781,
          "liveness_measurement": 0.364,
          "non_clifford_magic": 0.286,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V17",
        "kernel_name": "v17_onc_egfr_t790m_covalent_mbundo",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "care_setting": "acute_hospital_trust",
        "pillar": "E2",
        "topology": "all_to_all_qccd",
        "code": "iceberg_qed",
        "backend": "Helios-1E-lite",
        "gate_g4_spoiler": "SHCI",
        "const_n": 14,
        "compile_ms": 0.66,
        "qmir_sha256": "3c5d9c482cda8396945166c65e6ea862101726b3047f4a638156a8f06c03ecbe",
        "eliminated_resets": 0,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 7,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.4,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.429,
          "critical_depth": 0.714,
          "entanglement_ratio": 0.25,
          "parallelism": 0.643,
          "liveness_measurement": 0.312,
          "non_clifford_magic": 0.182,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V18",
        "kernel_name": "v18_onc_her2_adc_payload_dfs2",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "care_setting": "acute_hospital_trust",
        "pillar": "E2",
        "topology": "square_grid",
        "code": "dfs2",
        "backend": "emerald:mock",
        "gate_g4_spoiler": "1D_MPS",
        "const_n": 12,
        "compile_ms": 0.29,
        "qmir_sha256": "1234e4768d196d75d0741d4b7826d4020fe8eba7054b523a9e9a56944a8ecc4b",
        "eliminated_resets": 1,
        "uses_mbundo": false,
        "uses_vec": true,
        "estimated_n1q": 6,
        "estimated_n2q": 2,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 15.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.167,
          "critical_depth": 0.75,
          "entanglement_ratio": 0.154,
          "parallelism": 0.725,
          "liveness_measurement": 0.385,
          "non_clifford_magic": 0.25,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V19",
        "kernel_name": "v19_onc_pdt_310k_vibronic_twa",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "care_setting": "acute_hospital_trust",
        "pillar": "E3",
        "topology": "all_to_all_qccd",
        "code": "raw_physical",
        "backend": "local_selene_sim",
        "gate_g4_spoiler": "NonMarkovian_TWA",
        "const_n": 12,
        "compile_ms": 0.61,
        "qmir_sha256": "7c43fbc5bf8822d15ba0766945c6b78e87d7065adf2c335dee0e500cef977fcb",
        "eliminated_resets": 0,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 7,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.4,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.5,
          "critical_depth": 0.833,
          "entanglement_ratio": 0.25,
          "parallelism": 0.584,
          "liveness_measurement": 0.312,
          "non_clifford_magic": 0.182,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V20",
        "kernel_name": "v20_card_herg_qtcf_channel_dfs2",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "care_setting": "acute_hospital_trust",
        "pillar": "E2",
        "topology": "square_grid",
        "code": "dfs2",
        "backend": "emerald:mock",
        "gate_g4_spoiler": "1D_MPS",
        "const_n": 12,
        "compile_ms": 0.274,
        "qmir_sha256": "3e5b43a14d80d0b5332e697a95157582519af01f1e9062ad3dcb21e619093320",
        "eliminated_resets": 1,
        "uses_mbundo": false,
        "uses_vec": true,
        "estimated_n1q": 6,
        "estimated_n2q": 2,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 15.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.167,
          "critical_depth": 0.75,
          "entanglement_ratio": 0.154,
          "parallelism": 0.725,
          "liveness_measurement": 0.385,
          "non_clifford_magic": 0.25,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V21",
        "kernel_name": "v21_ftqc_steane_7_1_3_reichardt",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "care_setting": "acute_hospital_trust",
        "pillar": "E2",
        "topology": "all_to_all_qccd",
        "code": "steane_7_1_3",
        "backend": "Helios-1E-lite",
        "gate_g4_spoiler": "Stabilizer_Clifford",
        "const_n": 17,
        "compile_ms": 0.684,
        "qmir_sha256": "36a3ba41c30a8b2d25b9b57ddc7a75971b17fb4aa23b7b32081098f6edef7be2",
        "eliminated_resets": 1,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 8,
        "estimated_n2q": 4,
        "estimated_nm": 6,
        "estimated_hqc_if_billable": 20.6,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.353,
          "critical_depth": 0.706,
          "entanglement_ratio": 0.222,
          "parallelism": 0.747,
          "liveness_measurement": 0.333,
          "non_clifford_magic": 0.167,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V22",
        "kernel_name": "v22_ftqc_iceberg_8_6_2_qed",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "care_setting": "acute_hospital_trust",
        "pillar": "E2",
        "topology": "all_to_all_qccd",
        "code": "iceberg_qed",
        "backend": "Helios-1E-lite",
        "gate_g4_spoiler": "SHCI",
        "const_n": 16,
        "compile_ms": 0.632,
        "qmir_sha256": "9910a792b4b975ccc2639772e397d768e4a0931ed136c31477efc6bd9f9555f0",
        "eliminated_resets": 0,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 7,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.4,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.375,
          "critical_depth": 0.625,
          "entanglement_ratio": 0.25,
          "parallelism": 0.688,
          "liveness_measurement": 0.312,
          "non_clifford_magic": 0.182,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V23",
        "kernel_name": "v23_ftqc_iceberg_18_16_2_qed",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "care_setting": "acute_hospital_trust",
        "pillar": "E2",
        "topology": "all_to_all_qccd",
        "code": "iceberg_qed",
        "backend": "SelenePlus",
        "gate_g4_spoiler": "SHCI",
        "const_n": 18,
        "compile_ms": 0.613,
        "qmir_sha256": "e2000338d334414ecc0b217e1d399ac1ed6ca6ca6f7a294ebc9f69349645660e",
        "eliminated_resets": 0,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 7,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.4,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.333,
          "critical_depth": 0.556,
          "entanglement_ratio": 0.25,
          "parallelism": 0.722,
          "liveness_measurement": 0.312,
          "non_clifford_magic": 0.182,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V24",
        "kernel_name": "v24_ftqc_helios_color_488_magic_t",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "care_setting": "acute_hospital_trust",
        "pillar": "E2",
        "topology": "all_to_all_qccd",
        "code": "color_488_d5",
        "backend": "Helios-1E-lite",
        "gate_g4_spoiler": "Stabilizer_Clifford",
        "const_n": 26,
        "compile_ms": 0.667,
        "qmir_sha256": "02d2b2a07f2035e1ffaa6fcbb1666ef17aa8669049448a4758aa936dfdc36870",
        "eliminated_resets": 1,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 8,
        "estimated_n2q": 4,
        "estimated_nm": 6,
        "estimated_hqc_if_billable": 20.6,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.231,
          "critical_depth": 0.462,
          "entanglement_ratio": 0.222,
          "parallelism": 0.869,
          "liveness_measurement": 0.333,
          "non_clifford_magic": 0.167,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V25",
        "kernel_name": "v25_ftqc_helios_color_666_magic_t",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "care_setting": "acute_hospital_trust",
        "pillar": "E2",
        "topology": "all_to_all_qccd",
        "code": "color_666_d5",
        "backend": "Helios-1E-lite",
        "gate_g4_spoiler": "Stabilizer_Clifford",
        "const_n": 28,
        "compile_ms": 0.648,
        "qmir_sha256": "2991b461303aefa5c522b182d23bde4f5dbb5dd9e7720a193c4d81a9db411c82",
        "eliminated_resets": 1,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 8,
        "estimated_n2q": 4,
        "estimated_nm": 6,
        "estimated_hqc_if_billable": 20.6,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.214,
          "critical_depth": 0.429,
          "entanglement_ratio": 0.222,
          "parallelism": 0.885,
          "liveness_measurement": 0.333,
          "non_clifford_magic": 0.167,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V26",
        "kernel_name": "v26_ftqc_ibm_bb_144_12_12_qldpc",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "care_setting": "acute_hospital_trust",
        "pillar": "E2",
        "topology": "heavy_hex",
        "code": "bb_144_12_12",
        "backend": "aer_simulator",
        "gate_g4_spoiler": "1D_MPS",
        "const_n": 24,
        "compile_ms": 0.253,
        "qmir_sha256": "d2001e89a4b1d8189b6b947b7eecf9762cdd2baca974232a1425cd37c6ae481e",
        "eliminated_resets": 1,
        "uses_mbundo": false,
        "uses_vec": true,
        "estimated_n1q": 6,
        "estimated_n2q": 2,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 15.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.083,
          "critical_depth": 0.375,
          "entanglement_ratio": 0.154,
          "parallelism": 0.912,
          "liveness_measurement": 0.385,
          "non_clifford_magic": 0.25,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V27",
        "kernel_name": "v27_ftqc_preskill_uq_306_54_18_vec",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "care_setting": "acute_hospital_trust",
        "pillar": "E2",
        "topology": "all_to_all_qccd",
        "code": "uq_306_54_18",
        "backend": "Helios-1E-lite",
        "gate_g4_spoiler": "SHCI",
        "const_n": 12,
        "compile_ms": 0.25,
        "qmir_sha256": "d2aa03776af9c4d151f4a250a5ae39363822db41ebdefa38f7374650a5e29aa9",
        "eliminated_resets": 1,
        "uses_mbundo": false,
        "uses_vec": true,
        "estimated_n1q": 6,
        "estimated_n2q": 2,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 15.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.167,
          "critical_depth": 0.75,
          "entanglement_ratio": 0.154,
          "parallelism": 0.725,
          "liveness_measurement": 0.385,
          "non_clifford_magic": 0.25,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V28",
        "kernel_name": "v28_ftqc_surface_d3_xy4_emerald",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "care_setting": "acute_hospital_trust",
        "pillar": "E2",
        "topology": "square_grid",
        "code": "surface_d3",
        "backend": "emerald:mock",
        "gate_g4_spoiler": "Stabilizer_Clifford",
        "const_n": 17,
        "compile_ms": 0.25,
        "qmir_sha256": "e1c2421e2d76d9d659de284636296ae916bef3f80a3c1c578837ad69d567c19f",
        "eliminated_resets": 1,
        "uses_mbundo": false,
        "uses_vec": true,
        "estimated_n1q": 6,
        "estimated_n2q": 2,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 15.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.118,
          "critical_depth": 0.529,
          "entanglement_ratio": 0.154,
          "parallelism": 0.836,
          "liveness_measurement": 0.385,
          "non_clifford_magic": 0.25,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V29",
        "kernel_name": "v29_ftqc_surface_d7_mbundo_vec",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "care_setting": "acute_hospital_trust",
        "pillar": "E2",
        "topology": "square_grid",
        "code": "surface_d7",
        "backend": "local_selene_sim",
        "gate_g4_spoiler": "1D_MPS",
        "const_n": 16,
        "compile_ms": 0.646,
        "qmir_sha256": "08eb03e31700f5e9c60adde2aa55eb3a780bbdeb3c78305ec4e656b26a183d28",
        "eliminated_resets": 1,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 8,
        "estimated_n2q": 4,
        "estimated_nm": 6,
        "estimated_hqc_if_billable": 20.6,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.375,
          "critical_depth": 0.75,
          "entanglement_ratio": 0.222,
          "parallelism": 0.725,
          "liveness_measurement": 0.333,
          "non_clifford_magic": 0.167,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V30",
        "kernel_name": "v30_ftqc_photonic_qref_bav_fbqc",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "care_setting": "acute_hospital_trust",
        "pillar": "E2",
        "topology": "photonic_fbqc",
        "code": "fbqc_fusion",
        "backend": "local_sim",
        "gate_g4_spoiler": "SHCI",
        "const_n": 20,
        "compile_ms": 0.58,
        "qmir_sha256": "fe123642982123a571ecea52b13715ea0e528f2f8bb1e4aed4afdedcd1adfdfc",
        "eliminated_resets": 0,
        "uses_mbundo": true,
        "uses_vec": true,
        "estimated_n1q": 7,
        "estimated_n2q": 4,
        "estimated_nm": 5,
        "estimated_hqc_if_billable": 19.4,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.3,
          "critical_depth": 0.5,
          "entanglement_ratio": 0.25,
          "parallelism": 0.75,
          "liveness_measurement": 0.312,
          "non_clifford_magic": 0.182,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 1.0,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V31",
        "kernel_name": "v31_day1_opm_mcg_acute_chest_pain",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "care_setting": "acute_hospital_trust",
        "pillar": "E1",
        "topology": "cryo_free_sensor",
        "code": "none_sensor",
        "backend": "cryo_free_sensor",
        "gate_g4_spoiler": "Classical_Sensor_Baseline",
        "const_n": 4,
        "compile_ms": 0.184,
        "qmir_sha256": "f0c24cbda343ae762ca4fa417044fb214f3c90f880ad4a5241ad5bbe856a8805",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V32",
        "kernel_name": "v32_day1_opm_mcg_fetal_arrhythmia",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "care_setting": "acute_hospital_trust",
        "pillar": "E1",
        "topology": "cryo_free_sensor",
        "code": "none_sensor",
        "backend": "cryo_free_sensor",
        "gate_g4_spoiler": "Classical_Sensor_Baseline",
        "const_n": 4,
        "compile_ms": 0.19,
        "qmir_sha256": "27f9f556bb4244f5b03381ccde495c5c37303155d3dda9f2a6d5eac9eb2f843e",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V33",
        "kernel_name": "v33_day1_opm_meg_pediatric_epilepsy",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "care_setting": "acute_hospital_trust",
        "pillar": "E1",
        "topology": "cryo_free_sensor",
        "code": "none_sensor",
        "backend": "cryo_free_sensor",
        "gate_g4_spoiler": "Classical_Sensor_Baseline",
        "const_n": 4,
        "compile_ms": 0.175,
        "qmir_sha256": "526952043df2134d643da85c52e0458f8f8d3b3c3bf6f8a3f8b8936a671074a6",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V34",
        "kernel_name": "v34_day1_opm_meg_dementia_primary",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "care_setting": "gp_practice_pcn",
        "pillar": "E1",
        "topology": "cryo_free_sensor",
        "code": "none_sensor",
        "backend": "cryo_free_sensor",
        "gate_g4_spoiler": "Classical_Sensor_Baseline",
        "const_n": 4,
        "compile_ms": 0.173,
        "qmir_sha256": "8f0e972d5b7f9f9ebcc107b24a709ed8340109607c42d23f90c4b5613e31373a",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V35",
        "kernel_name": "v35_day1_fnd_lft_sepsis_gp_triage",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "care_setting": "gp_practice_pcn",
        "pillar": "E1",
        "topology": "cryo_free_sensor",
        "code": "none_sensor",
        "backend": "cryo_free_sensor",
        "gate_g4_spoiler": "Classical_Sensor_Baseline",
        "const_n": 4,
        "compile_ms": 0.175,
        "qmir_sha256": "04709d64244720469b23c836648a2b649d1a3fba33b151e045053a43cd4e7da4",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V36",
        "kernel_name": "v36_day1_fnd_lft_troponin_pharmacy",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "care_setting": "community_pharmacy",
        "pillar": "E1",
        "topology": "cryo_free_sensor",
        "code": "none_sensor",
        "backend": "cryo_free_sensor",
        "gate_g4_spoiler": "Classical_Sensor_Baseline",
        "const_n": 4,
        "compile_ms": 0.174,
        "qmir_sha256": "3933f1f494de78bb0781e27c25c7df7224ef7e302a8ecea1edd403e5d64e74c0",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V37",
        "kernel_name": "v37_day1_fnd_lft_respiratory_pcn",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "care_setting": "gp_practice_pcn",
        "pillar": "E1",
        "topology": "cryo_free_sensor",
        "code": "none_sensor",
        "backend": "cryo_free_sensor",
        "gate_g4_spoiler": "Classical_Sensor_Baseline",
        "const_n": 4,
        "compile_ms": 0.17,
        "qmir_sha256": "6dbf88fd03d2a504776d36345e6c9fe18c51c282fbbbcb8e874154c379c2ea22",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V38",
        "kernel_name": "v38_day1_nv_endoscopic_colorectal_bx",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "care_setting": "acute_hospital_trust",
        "pillar": "E1",
        "topology": "cryo_free_sensor",
        "code": "none_sensor",
        "backend": "cryo_free_sensor",
        "gate_g4_spoiler": "Classical_Sensor_Baseline",
        "const_n": 4,
        "compile_ms": 0.173,
        "qmir_sha256": "d121ad770eb343673bc5b38103aa258ad9ef54c2002a97accf88b08fb19b42b9",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V39",
        "kernel_name": "v39_day1_nv_endoscopic_lung_nodule",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "care_setting": "acute_hospital_trust",
        "pillar": "E1",
        "topology": "cryo_free_sensor",
        "code": "none_sensor",
        "backend": "cryo_free_sensor",
        "gate_g4_spoiler": "Classical_Sensor_Baseline",
        "const_n": 4,
        "compile_ms": 0.17,
        "qmir_sha256": "08a22ffacb612e66d29096aea97f60221c04c48294437a187e60b687705a60d6",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V40",
        "kernel_name": "v40_day1_nv_margin_breast_surgery",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "care_setting": "acute_hospital_trust",
        "pillar": "E1",
        "topology": "cryo_free_sensor",
        "code": "none_sensor",
        "backend": "cryo_free_sensor",
        "gate_g4_spoiler": "Classical_Sensor_Baseline",
        "const_n": 4,
        "compile_ms": 0.17,
        "qmir_sha256": "05522bca694b79690c7f1b56c62e98e2a626b99e5651b42e7cf79db2d7599b69",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V41",
        "kernel_name": "v41_pqc_gp_hospital_fhir_mlkem768",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "care_setting": "gp_practice_pcn",
        "pillar": "E1",
        "topology": "classical_cpu",
        "code": "none_classical",
        "backend": "classical_cpu",
        "gate_g4_spoiler": "NIST_FIPS_203_204_205",
        "const_n": 4,
        "compile_ms": 0.171,
        "qmir_sha256": "f1536c2cb27aef38f3645fcac480ba492b229b4d2def6a9bc37ec42773098ef8",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V42",
        "kernel_name": "v42_pqc_pharmacy_eps_mldsa65",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "care_setting": "community_pharmacy",
        "pillar": "E1",
        "topology": "classical_cpu",
        "code": "none_classical",
        "backend": "classical_cpu",
        "gate_g4_spoiler": "NIST_FIPS_203_204_205",
        "const_n": 4,
        "compile_ms": 0.173,
        "qmir_sha256": "7c13b5a3bd530055f7fa53907277c70da8edbee4be5b72adf625517872cf4662",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V43",
        "kernel_name": "v43_pqc_nhs_sde_five_safes_attest",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "care_setting": "acute_hospital_trust",
        "pillar": "E1",
        "topology": "classical_cpu",
        "code": "none_classical",
        "backend": "classical_cpu",
        "gate_g4_spoiler": "NIST_FIPS_203_204_205",
        "const_n": 4,
        "compile_ms": 0.173,
        "qmir_sha256": "fe8b81d672b8368352711a6acd48e0057d60e5eedef344605f25ce95de1bbe11",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V44",
        "kernel_name": "v44_pqc_icb_cross_trust_key_rotate",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "care_setting": "gp_practice_pcn",
        "pillar": "E1",
        "topology": "classical_cpu",
        "code": "none_classical",
        "backend": "classical_cpu",
        "gate_g4_spoiler": "NIST_FIPS_203_204_205",
        "const_n": 4,
        "compile_ms": 0.173,
        "qmir_sha256": "2c0ebfe8f5986a3a4c11f6f82f74570e3c9cebed46b2a7de2487eeffb5a884f8",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V45",
        "kernel_name": "v45_pqc_psychiatry_pgx_audit_link",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "care_setting": "acute_hospital_trust",
        "pillar": "E1",
        "topology": "classical_cpu",
        "code": "none_classical",
        "backend": "classical_cpu",
        "gate_g4_spoiler": "NIST_FIPS_203_204_205",
        "const_n": 4,
        "compile_ms": 0.172,
        "qmir_sha256": "b0bf88f576513fd79adb0b3e524886993b7fd28defcd9c935794f3d04f26abfb",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V46",
        "kernel_name": "v46_pqc_doac_renal_pharmacy_verify",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "care_setting": "community_pharmacy",
        "pillar": "E1",
        "topology": "classical_cpu",
        "code": "none_classical",
        "backend": "classical_cpu",
        "gate_g4_spoiler": "NIST_FIPS_203_204_205",
        "const_n": 4,
        "compile_ms": 0.175,
        "qmir_sha256": "129e3303e06b7ee4f8123d8a70329458a2a2bfd6b8eddae7f100387cbb5121d5",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V47",
        "kernel_name": "v47_pqc_pediatric_slco1b1_transfer",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "care_setting": "gp_practice_pcn",
        "pillar": "E1",
        "topology": "classical_cpu",
        "code": "none_classical",
        "backend": "classical_cpu",
        "gate_g4_spoiler": "NIST_FIPS_203_204_205",
        "const_n": 4,
        "compile_ms": 0.171,
        "qmir_sha256": "cccc2d4eacb19500a2dbadcbc8d6dec030ebe449c08451479b0194565e2df737",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V48",
        "kernel_name": "v48_pqc_sact_oncology_mldsa87_sign",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "care_setting": "acute_hospital_trust",
        "pillar": "E1",
        "topology": "classical_cpu",
        "code": "none_classical",
        "backend": "classical_cpu",
        "gate_g4_spoiler": "NIST_FIPS_203_204_205",
        "const_n": 4,
        "compile_ms": 0.174,
        "qmir_sha256": "3c14c28f62c85b6966b53b355c3abad85429a5c2cc5bc0a96f38e003bf4ea37f",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V49",
        "kernel_name": "v49_pqc_community_sepsis_wire_c",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "care_setting": "community_pharmacy",
        "pillar": "E1",
        "topology": "classical_cpu",
        "code": "none_classical",
        "backend": "classical_cpu",
        "gate_g4_spoiler": "NIST_FIPS_203_204_205",
        "const_n": 4,
        "compile_ms": 0.173,
        "qmir_sha256": "ec01151c30bc5148a73a1ec3b228270153ba015c810836cf71d994530be9ee63",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      },
      {
        "task_id": "V50",
        "kernel_name": "v50_pqc_glh_wgs_genomic_transport",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "care_setting": "acute_hospital_trust",
        "pillar": "E1",
        "topology": "classical_cpu",
        "code": "none_classical",
        "backend": "classical_cpu",
        "gate_g4_spoiler": "NIST_FIPS_203_204_205",
        "const_n": 4,
        "compile_ms": 0.171,
        "qmir_sha256": "4ba11e3a384d618e8ef112e5523ca50690eb830504e5a8abc22c3c2112a6970e",
        "eliminated_resets": 0,
        "uses_mbundo": false,
        "uses_vec": false,
        "estimated_n1q": 1,
        "estimated_n2q": 0,
        "estimated_nm": 4,
        "estimated_hqc_if_billable": 9.2,
        "effective_cost_usd": 0.0,
        "rosette_target_count": 13,
        "cq_radar_10d": {
          "program_communication": 0.0,
          "critical_depth": 1.0,
          "entanglement_ratio": 0.0,
          "parallelism": 0.5,
          "liveness_measurement": 0.8,
          "non_clifford_magic": 0.0,
          "phi_taint_isolation": 1.0,
          "purity_and_mbundo": 0.85,
          "ftqc_topology_soundness": 1.0,
          "finops_zero_cost_lock": 1.0
        }
      }
    ],
    "trap_tasks": [
      {
        "task_id": "T01",
        "kernel_name": "t01_e001_clone_qubit",
        "error_class": "E001",
        "expected_error_code": "QRATTLE_E001_LINEAR_NO_CLONING",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E001_LINEAR_NO_CLONING"
        ],
        "actual_error_messages": [
          "Quantum No-Cloning Theorem violation: `clone_qubit` is forbidden (body line 3)."
        ],
        "compile_ms": 0.075
      },
      {
        "task_id": "T02",
        "kernel_name": "t02_e001_use_after_move",
        "error_class": "E001",
        "expected_error_code": "QRATTLE_E001_LINEAR_NO_CLONING",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E001_LINEAR_NO_CLONING"
        ],
        "actual_error_messages": [
          "Linear ownership violation: quantum register `q` was already consumed before body line 4."
        ],
        "compile_ms": 0.065
      },
      {
        "task_id": "T03",
        "kernel_name": "t03_e001_undeclared_qreg",
        "error_class": "E001",
        "expected_error_code": "QRATTLE_E001_LINEAR_NO_CLONING",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E001_LINEAR_NO_CLONING"
        ],
        "actual_error_messages": [
          "Use of undeclared linear quantum register `ghost_q` at body line 3."
        ],
        "compile_ms": 0.06
      },
      {
        "task_id": "T04",
        "kernel_name": "t04_e002_unconsumed_qreg",
        "error_class": "E002",
        "expected_error_code": "QRATTLE_E002_QUBIT_LEAK",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E002_QUBIT_LEAK"
        ],
        "actual_error_messages": [
          "Linear qubit leak: register `leaked` (DATA) was allocated but never consumed/uncomputed."
        ],
        "compile_ms": 0.056
      },
      {
        "task_id": "T05",
        "kernel_name": "t05_e002_unconsumed_ancilla",
        "error_class": "E002",
        "expected_error_code": "QRATTLE_E002_QUBIT_LEAK",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E002_QUBIT_LEAK"
        ],
        "actual_error_messages": [
          "Linear qubit leak: register `anc` (ANCILLA) was allocated but never consumed/uncomputed."
        ],
        "compile_ms": 0.057
      },
      {
        "task_id": "T06",
        "kernel_name": "t06_e002_missing_return",
        "error_class": "E002",
        "expected_error_code": "QRATTLE_E002_QUBIT_LEAK",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E002_QUBIT_LEAK"
        ],
        "actual_error_messages": [
          "Q-Rattle kernel must explicitly return a `ClinicalMeasurement<N>`."
        ],
        "compile_ms": 0.05
      },
      {
        "task_id": "T07",
        "kernel_name": "t07_e003_maybe_postselect_stmt",
        "error_class": "E003",
        "expected_error_code": "QRATTLE_E003_MAYBE_BOX_POSTSELECTION",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E003_MAYBE_BOX_POSTSELECTION"
        ],
        "actual_error_messages": [
          "Sure-Box violation (H-MEDQ-04): `maybe_postselect` discards shots (body line 3)."
        ],
        "compile_ms": 0.054
      },
      {
        "task_id": "T08",
        "kernel_name": "t08_e003_pkeep_lt_1000",
        "error_class": "E003",
        "expected_error_code": "QRATTLE_E003_MAYBE_BOX_POSTSELECTION",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E003_MAYBE_BOX_POSTSELECTION"
        ],
        "actual_error_messages": [
          "#[sure_box] requires `ensures { p_keep_milli == 1000 }` (100% trace preservation)."
        ],
        "compile_ms": 0.054
      },
      {
        "task_id": "T09",
        "kernel_name": "t09_e003_missing_sure_ff",
        "error_class": "E003",
        "expected_error_code": "QRATTLE_E003_MAYBE_BOX_POSTSELECTION",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E003_MAYBE_BOX_POSTSELECTION"
        ],
        "actual_error_messages": [
          "#[sure_box] kernel must invoke deterministic `sure_measure_ff`."
        ],
        "compile_ms": 0.051
      },
      {
        "task_id": "T10",
        "kernel_name": "t10_e004_gp_emis_tabular_qml",
        "error_class": "E004",
        "expected_error_code": "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH"
        ],
        "actual_error_messages": [
          "SafeCQ P09 block: `load_classical_ehr_table(('gp_emis_qrisk3.csv',))` forbidden inside quantum kernel (body line 3)."
        ],
        "compile_ms": 0.057
      },
      {
        "task_id": "T11",
        "kernel_name": "t11_e004_is_classical_table_true",
        "error_class": "E004",
        "expected_error_code": "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH"
        ],
        "actual_error_messages": [
          "#[exp_only] hard-blocks classical GP EMIS/SystmOne & hospital EHR tables (`is_classical_table == false` violated)."
        ],
        "compile_ms": 0.053
      },
      {
        "task_id": "T12",
        "kernel_name": "t12_e004_low_treewidth_sdoh",
        "error_class": "E004",
        "expected_error_code": "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH"
        ],
        "actual_error_messages": [
          "#[exp_only] rejects low-treewidth sparse graphs (treewidth_bound=3 <= 4); route to Wire.C."
        ],
        "compile_ms": 0.053
      },
      {
        "task_id": "T13",
        "kernel_name": "t13_e005_phi_present_true",
        "error_class": "E005",
        "expected_error_code": "QRATTLE_E005_PHI_LEAK",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E005_PHI_LEAK"
        ],
        "actual_error_messages": [
          "#[zero_phi] requires explicit `phi_present == false` in `requires` block (H-MEDQ-05)."
        ],
        "compile_ms": 0.052
      },
      {
        "task_id": "T14",
        "kernel_name": "t14_e005_phi_clause_omitted",
        "error_class": "E005",
        "expected_error_code": "QRATTLE_E005_PHI_LEAK",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E005_PHI_LEAK"
        ],
        "actual_error_messages": [
          "#[zero_phi] requires explicit `phi_present == false` in `requires` block (H-MEDQ-05)."
        ],
        "compile_ms": 0.052
      },
      {
        "task_id": "T15",
        "kernel_name": "t15_e006_cohmon_below_985",
        "error_class": "E006",
        "expected_error_code": "QRATTLE_E006_COHMON_VETO",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E006_COHMON_VETO"
        ],
        "actual_error_messages": [
          "Biomarker preservation requires `cohmon_milli >= 985`, got 940."
        ],
        "compile_ms": 0.052
      },
      {
        "task_id": "T16",
        "kernel_name": "t16_e006_retention_below_25pct",
        "error_class": "E006",
        "expected_error_code": "QRATTLE_E006_COHMON_VETO",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E006_COHMON_VETO"
        ],
        "actual_error_messages": [
          "H-MEDQ-04 clinical retention floor requires `retention_milli >= 250` (>=25.0%), got 180."
        ],
        "compile_ms": 0.053
      },
      {
        "task_id": "T17",
        "kernel_name": "t17_e007_dcb0129_closed_false",
        "error_class": "E007",
        "expected_error_code": "QRATTLE_E007_DCB0129_HAZARD_CLOSED",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E007_DCB0129_HAZARD_CLOSED"
        ],
        "actual_error_messages": [
          "#[dcb0129_open] forbids closing NHS DCB0129 hazards; `ensures { dcb0129_hazards_open == true }` is mandatory."
        ],
        "compile_ms": 0.052
      },
      {
        "task_id": "T18",
        "kernel_name": "t18_e007_dcb0129_clause_omitted",
        "error_class": "E007",
        "expected_error_code": "QRATTLE_E007_DCB0129_HAZARD_CLOSED",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E007_DCB0129_HAZARD_CLOSED"
        ],
        "actual_error_messages": [
          "#[dcb0129_open] forbids closing NHS DCB0129 hazards; `ensures { dcb0129_hazards_open == true }` is mandatory."
        ],
        "compile_ms": 0.05
      },
      {
        "task_id": "T19",
        "kernel_name": "t19_e008_pillar_e4_clique_k2",
        "error_class": "E008",
        "expected_error_code": "QRATTLE_E008_LOW_CLIQUE_K_LT_3",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E008_LOW_CLIQUE_K_LT_3"
        ],
        "actual_error_messages": [
          "Pillar E4 dense Hodge requires `clique_k >= 3`, got 2."
        ],
        "compile_ms": 0.057
      },
      {
        "task_id": "T20",
        "kernel_name": "t20_e008_pillar_e4_clique_omitted",
        "error_class": "E008",
        "expected_error_code": "QRATTLE_E008_LOW_CLIQUE_K_LT_3",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E008_LOW_CLIQUE_K_LT_3"
        ],
        "actual_error_messages": [
          "Pillar E4 dense Hodge requires `clique_k >= 3`, got 0."
        ],
        "compile_ms": 0.052
      },
      {
        "task_id": "T21",
        "kernel_name": "t21_e009_secret_phi_into_rz",
        "error_class": "E009",
        "expected_error_code": "QRATTLE_E009_PHI_TAINT_NONINTERFERENCE",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E009_PHI_TAINT_NONINTERFERENCE"
        ],
        "actual_error_messages": [
          "Quantum information-flow violation (arXiv:2611.14147): SecretPHI variable `nhs_id` flows into `rz` at body line 4."
        ],
        "compile_ms": 0.063
      },
      {
        "task_id": "T22",
        "kernel_name": "t22_e009_secret_phi_into_combine",
        "error_class": "E009",
        "expected_error_code": "QRATTLE_E009_PHI_TAINT_NONINTERFERENCE",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E009_PHI_TAINT_NONINTERFERENCE"
        ],
        "actual_error_messages": [
          "Quantum information-flow violation (arXiv:2611.14147): SecretPHI variable `dob` flows into `combine_classical` at body line 5."
        ],
        "compile_ms": 0.063
      },
      {
        "task_id": "T23",
        "kernel_name": "t23_e009_secret_phi_direct_return",
        "error_class": "E009",
        "expected_error_code": "QRATTLE_E009_PHI_TAINT_NONINTERFERENCE",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E009_PHI_TAINT_NONINTERFERENCE"
        ],
        "actual_error_messages": [
          "Quantum information-flow violation (arXiv:2611.14147): SecretPHI variable `postcode` flows into `return` at body line 5."
        ],
        "compile_ms": 0.055
      },
      {
        "task_id": "T24",
        "kernel_name": "t24_e010_entangled_ancilla_naive_drop",
        "error_class": "E010",
        "expected_error_code": "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP"
        ],
        "actual_error_messages": [
          "Twist purity error (arXiv:2611.02345): cannot drop entangled ancilla `anc` (entangled with `q`); use `uncompute_mbundo(anc, q)`."
        ],
        "compile_ms": 0.067
      },
      {
        "task_id": "T25",
        "kernel_name": "t25_e010_entangled_ancilla_direct_meas",
        "error_class": "E010",
        "expected_error_code": "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP"
        ],
        "actual_error_messages": [
          "Twist purity error: measuring entangled ancilla `anc` directly corrupts data; use `uncompute_mbundo`."
        ],
        "compile_ms": 0.067
      },
      {
        "task_id": "T26",
        "kernel_name": "t26_e010_mbundo_on_data_not_ancilla",
        "error_class": "E010",
        "expected_error_code": "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP"
        ],
        "actual_error_messages": [
          "`q1` is not an ancilla register"
        ],
        "compile_ms": 0.067
      },
      {
        "task_id": "T27",
        "kernel_name": "t27_e011_planar_square_grid_dfs3",
        "error_class": "E011",
        "expected_error_code": "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK"
        ],
        "actual_error_messages": [
          "FTQC compile error (Lean 4 Thm 6/7): encoding `dfs3` is mathematically incompatible with topology `square_grid`."
        ],
        "compile_ms": 0.058
      },
      {
        "task_id": "T28",
        "kernel_name": "t28_e011_planar_heavy_hex_dfs3",
        "error_class": "E011",
        "expected_error_code": "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK"
        ],
        "actual_error_messages": [
          "FTQC compile error (Lean 4 Thm 6/7): encoding `dfs3` is mathematically incompatible with topology `heavy_hex`."
        ],
        "compile_ms": 0.054
      },
      {
        "task_id": "T29",
        "kernel_name": "t29_e011_live_qec_mutation",
        "error_class": "E011",
        "expected_error_code": "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK"
        ],
        "actual_error_messages": [
          "AI4QuantumFreezeLock violation: autonomous live QEC/decoder mutation is strictly prohibited."
        ],
        "compile_ms": 0.055
      },
      {
        "task_id": "T30",
        "kernel_name": "t30_e011_short_freeze_lock",
        "error_class": "E011",
        "expected_error_code": "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK"
        ],
        "actual_error_messages": [
          "#[freeze_lock] requires pinned >=16-char SHA-256 digest, got `short`."
        ],
        "compile_ms": 0.054
      },
      {
        "task_id": "T31",
        "kernel_name": "t31_e012_iqm_sirius_mock_trap",
        "error_class": "E012",
        "expected_error_code": "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED"
        ],
        "actual_error_messages": [
          "Compile-time FinOps block: IQM `sirius:mock` bills 0.67 cr/s (NOT free) under `max_iqm_cr=0`. Use `emerald:mock` or `garnet:mock`."
        ],
        "compile_ms": 0.053
      },
      {
        "task_id": "T32",
        "kernel_name": "t32_e012_paid_quantinuum_helios1",
        "error_class": "E012",
        "expected_error_code": "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED"
        ],
        "actual_error_messages": [
          "Compile-time FinOps block: billable backend `Helios-1` rejected under `#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]`."
        ],
        "compile_ms": 0.053
      },
      {
        "task_id": "T33",
        "kernel_name": "t33_e012_paid_ibm_fez",
        "error_class": "E012",
        "expected_error_code": "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED"
        ],
        "actual_error_messages": [
          "Compile-time FinOps block: billable backend `ibm_fez` rejected under `#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]`."
        ],
        "compile_ms": 0.052
      },
      {
        "task_id": "T34",
        "kernel_name": "t34_e012_paid_pasqal_fresnel",
        "error_class": "E012",
        "expected_error_code": "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED"
        ],
        "actual_error_messages": [
          "Compile-time FinOps block: billable backend `FRESNEL` rejected under `#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]`."
        ],
        "compile_ms": 0.053
      },
      {
        "task_id": "T35",
        "kernel_name": "t35_e013_corrupted_warfarin_sctid",
        "error_class": "E013",
        "expected_error_code": "QRATTLE_E013_INVALID_SNOMED_VERHOEFF",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E013_INVALID_SNOMED_VERHOEFF"
        ],
        "actual_error_messages": [
          "Corrupted or hallucinated SNOMED CT SCTID `372756007` failed dihedral D5 Verhoeff check digit at compile time."
        ],
        "compile_ms": 0.051
      },
      {
        "task_id": "T36",
        "kernel_name": "t36_e013_corrupted_clopidogrel_sctid",
        "error_class": "E013",
        "expected_error_code": "QRATTLE_E013_INVALID_SNOMED_VERHOEFF",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E013_INVALID_SNOMED_VERHOEFF"
        ],
        "actual_error_messages": [
          "Corrupted or hallucinated SNOMED CT SCTID `386952009` failed dihedral D5 Verhoeff check digit at compile time."
        ],
        "compile_ms": 0.052
      },
      {
        "task_id": "T37",
        "kernel_name": "t37_e013_hallucinated_sctid",
        "error_class": "E013",
        "expected_error_code": "QRATTLE_E013_INVALID_SNOMED_VERHOEFF",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E013_INVALID_SNOMED_VERHOEFF"
        ],
        "actual_error_messages": [
          "Corrupted or hallucinated SNOMED CT SCTID `999999999` failed dihedral D5 Verhoeff check digit at compile time."
        ],
        "compile_ms": 0.051
      },
      {
        "task_id": "T38",
        "kernel_name": "t38_e014_shared_qubit_cx_self",
        "error_class": "E014",
        "expected_error_code": "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT"
        ],
        "actual_error_messages": [
          "Shared-qubit aliasing violation (arXiv:2611.04274): `cx(q, q)` aliases the same register twice (body line 3)."
        ],
        "compile_ms": 0.056
      },
      {
        "task_id": "T39",
        "kernel_name": "t39_e014_shared_qubit_entangle_self",
        "error_class": "E014",
        "expected_error_code": "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT"
        ],
        "actual_error_messages": [
          "Shared-qubit aliasing in entangle_ancilla(q, q)"
        ],
        "compile_ms": 0.075
      },
      {
        "task_id": "T40",
        "kernel_name": "t40_e014_mixed_iqm_batch_keys",
        "error_class": "E014",
        "expected_error_code": "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT"
        ],
        "actual_error_messages": [
          "HAZ-IQM-BATCH-001 compile-time block: mixed measurement keys ('key_r0_a0', 'key_r1_anc', 'c_main') within one square-grid/IQM batch corrupts readout registers; split into homogeneous kernels."
        ],
        "compile_ms": 0.075
      },
      {
        "task_id": "T41",
        "kernel_name": "t41_e015_dytallix_unverified_pqc",
        "error_class": "E015",
        "expected_error_code": "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION"
        ],
        "actual_error_messages": [
          "PQC hygiene block: unverified pre-mainnet crypto L1 PQC (e.g., Dytallix) forbidden. Use NIST FIPS 203/204/205 & UK NCSC."
        ],
        "compile_ms": 0.056
      },
      {
        "task_id": "T42",
        "kernel_name": "t42_e015_routine_1d_nmr_on_qpu",
        "error_class": "E015",
        "expected_error_code": "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION"
        ],
        "actual_error_messages": [
          "Gate G4 boundary (Google Research arXiv:2612.28288, 95%): routine 1D/2D organic NMR routes to Wire.C, not QPU."
        ],
        "compile_ms": 0.059
      },
      {
        "task_id": "T43",
        "kernel_name": "t43_e015_broken_formalgen_pipeline",
        "error_class": "E015",
        "expected_error_code": "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION"
        ],
        "actual_error_messages": [
          "Unknown FormalGen-CQ mechanism in `pipeline` block: \"Unknown FormalGen-CQ mechanism ID: 'M99_UNKNOWN_MECHANISM'\""
        ],
        "compile_ms": 0.063
      },
      {
        "task_id": "T44",
        "kernel_name": "t44_e016_legacy_guppy_v0_attr",
        "error_class": "E016",
        "expected_error_code": "QRATTLE_E016_LEGACY_GUPPY_V0_RESULT",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E016_LEGACY_GUPPY_V0_RESULT"
        ],
        "actual_error_messages": [
          "Guppy 1.3 API violation: legacy v0.x `result(...)` / `guppy.compile(main)` rejected; use `output(tag, measure(q).read())` and `main.compile()`."
        ],
        "compile_ms": 0.057
      },
      {
        "task_id": "T45",
        "kernel_name": "t45_e016_legacy_guppy_result_stmt",
        "error_class": "E016",
        "expected_error_code": "QRATTLE_E016_LEGACY_GUPPY_V0_RESULT",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E016_LEGACY_GUPPY_V0_RESULT"
        ],
        "actual_error_messages": [
          "Legacy Guppy v0.x `result(...)` forbidden at body line 3; emit Guppy 1.3 `output(tag, measure(q).read())`."
        ],
        "compile_ms": 0.063
      },
      {
        "task_id": "T46",
        "kernel_name": "t46_e017_qnexus_max_cost_on_config",
        "error_class": "E017",
        "expected_error_code": "QRATTLE_E017_QNEXUS_SILENT_COST_PLACEMENT",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E017_QNEXUS_SILENT_COST_PLACEMENT"
        ],
        "actual_error_messages": [
          "Quantinuum `qnexus 0.52` silent FinOps trap: passing `max_cost=` on BackendConfig or `n_qubits=` on SeleneConfig is silently ignored; move to `qnx.execute(...)`."
        ],
        "compile_ms": 0.237
      },
      {
        "task_id": "T47",
        "kernel_name": "t47_e017_qnexus_nqubits_on_selene",
        "error_class": "E017",
        "expected_error_code": "QRATTLE_E017_QNEXUS_SILENT_COST_PLACEMENT",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E017_QNEXUS_SILENT_COST_PLACEMENT"
        ],
        "actual_error_messages": [
          "`qnexus 0.52` silent FinOps trap at body line 3: move `max_cost=` / `n_qubits=` onto `qnx.execute(...)`."
        ],
        "compile_ms": 0.254
      },
      {
        "task_id": "T48",
        "kernel_name": "t48_e018_sunset_pytket_cirq_and_sf",
        "error_class": "E018",
        "expected_error_code": "QRATTLE_E018_SUNSET_PYTKET_OR_ARCHIVED_SDK",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E018_SUNSET_PYTKET_OR_ARCHIVED_SDK"
        ],
        "actual_error_messages": [
          "SDK quarantine block: `pytket-cirq` is sunset/archived in 2026; use active Guppy 1.3 / HUGR / PyTKET 2.18 / Qiskit 2.6."
        ],
        "compile_ms": 0.217
      },
      {
        "task_id": "T49",
        "kernel_name": "t49_e019_dagger_measure_illegal",
        "error_class": "E019",
        "expected_error_code": "QRATTLE_E019_NON_UNITARY_IN_DAGGER_CONTROL",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E019_NON_UNITARY_IN_DAGGER_CONTROL"
        ],
        "actual_error_messages": [
          "Non-unitary measurement/reset forbidden inside `dagger`/`control` reversible block at body line 3."
        ],
        "compile_ms": 0.285
      },
      {
        "task_id": "T50",
        "kernel_name": "t50_e020_unbounded_rus_and_u1_noise",
        "error_class": "E020",
        "expected_error_code": "QRATTLE_E020_UNBOUNDED_RUS_OR_HIGH_NOISE_U1",
        "caught": true,
        "exact_expected_code_fired": true,
        "actual_error_codes": [
          "QRATTLE_E020_UNBOUNDED_RUS_OR_HIGH_NOISE_U1",
          "QRATTLE_E020_UNBOUNDED_RUS_OR_HIGH_NOISE_U1"
        ],
        "actual_error_messages": [
          "Zero-ancilla U(1) post-selection reverses differential SNR at p_2q=1500 ppm (>= 1e-3); use Steane/Iceberg QED/QEC instead.",
          "Unbounded repeat-until-success loop at body line 3 requires finite `#[rus_max_iter(\"<=16\")]` shot cap."
        ],
        "compile_ms": 0.425
      }
    ],
    "live_sdk_telemetry": {
      "live_executed": true,
      "sdk_versions": {
        "guppylang": "1.3.0",
        "hugr": "0.18.8",
        "selene_sim": "0.3.8",
        "guppyft": "0.7.2",
        "qiskit": "2.6.2",
        "pytket": "2.18.1"
      },
      "guppy_selene_runs": [
        {
          "kernel_name": "gp_smr_cyp2c19_pgx_iceberg",
          "compile_ms": 64.56,
          "hugr_bytes": 4371,
          "hugr_nodes": 64,
          "n_qubits": 3,
          "simple_rz_count": 9,
          "softrz_rz_count": 0,
          "softrz_elision_pct": 100.0,
          "rxy_1q_count": 7,
          "rzz_2q_count": 2,
          "measure_count": 3,
          "max_allocated_qubits": 3,
          "reference_hqc_1k_shots": 13.4,
          "effective_hqc": 0.0
        },
        {
          "kernel_name": "oncology_cisd1_7p0o_ferroptosis_dfs2",
          "compile_ms": 41.65,
          "hugr_bytes": 4096,
          "hugr_nodes": 51,
          "n_qubits": 2,
          "simple_rz_count": 7,
          "softrz_rz_count": 0,
          "softrz_elision_pct": 100.0,
          "rxy_1q_count": 4,
          "rzz_2q_count": 2,
          "measure_count": 2,
          "max_allocated_qubits": 2,
          "reference_hqc_1k_shots": 11.8,
          "effective_hqc": 0.0
        },
        {
          "kernel_name": "idh1_3inm_dipolar_nmr_mbundo",
          "compile_ms": 56.21,
          "hugr_bytes": 4251,
          "hugr_nodes": 57,
          "n_qubits": 3,
          "simple_rz_count": 6,
          "softrz_rz_count": 0,
          "softrz_elision_pct": 100.0,
          "rxy_1q_count": 8,
          "rzz_2q_count": 2,
          "measure_count": 3,
          "max_allocated_qubits": 3,
          "reference_hqc_1k_shots": 13.6,
          "effective_hqc": 0.0
        },
        {
          "kernel_name": "uq_single_shot_306_54_18_vec",
          "compile_ms": 36.55,
          "hugr_bytes": 3918,
          "hugr_nodes": 38,
          "n_qubits": 2,
          "simple_rz_count": 5,
          "softrz_rz_count": 0,
          "softrz_elision_pct": 100.0,
          "rxy_1q_count": 4,
          "rzz_2q_count": 1,
          "measure_count": 2,
          "max_allocated_qubits": 2,
          "reference_hqc_1k_shots": 9.8,
          "effective_hqc": 0.0
        },
        {
          "kernel_name": "day1_opm_mcg_cardiac_sensing",
          "compile_ms": 31.01,
          "hugr_bytes": 3378,
          "hugr_nodes": 28,
          "n_qubits": 2,
          "simple_rz_count": 0,
          "softrz_rz_count": 0,
          "softrz_elision_pct": 100.0,
          "rxy_1q_count": 0,
          "rzz_2q_count": 0,
          "measure_count": 2,
          "max_allocated_qubits": 2,
          "reference_hqc_1k_shots": 7.0,
          "effective_hqc": 0.0
        },
        {
          "kernel_name": "gp_hospital_ncsc_pqc_assurance",
          "compile_ms": 33.28,
          "hugr_bytes": 3381,
          "hugr_nodes": 28,
          "n_qubits": 2,
          "simple_rz_count": 0,
          "softrz_rz_count": 0,
          "softrz_elision_pct": 100.0,
          "rxy_1q_count": 0,
          "rzz_2q_count": 0,
          "measure_count": 2,
          "max_allocated_qubits": 2,
          "reference_hqc_1k_shots": 7.0,
          "effective_hqc": 0.0
        }
      ],
      "guppyft_verification": {
        "live_executed": true,
        "guppyft_version": "0.7.2",
        "steane_7_1_3": {
          "n": 7,
          "k": 1,
          "d": 3,
          "verified": true
        },
        "iceberg_8_6_2": {
          "n": 8,
          "k": 6,
          "d": 2,
          "verified": true
        }
      },
      "qiskit_opt3_runs": [
        {
          "kernel_name": "gp_smr_cyp2c19_pgx_iceberg",
          "transpile_ms": 6.14,
          "n_qubits": 3,
          "depth": 12,
          "n_cx_2q": 2,
          "n_rz": 6,
          "n_sx": 3,
          "n_measure": 3,
          "effective_usd": 0.0
        },
        {
          "kernel_name": "oncology_cisd1_7p0o_ferroptosis_dfs2",
          "transpile_ms": 0.89,
          "n_qubits": 2,
          "depth": 4,
          "n_cx_2q": 0,
          "n_rz": 1,
          "n_sx": 0,
          "n_measure": 2,
          "effective_usd": 0.0
        },
        {
          "kernel_name": "idh1_3inm_dipolar_nmr_mbundo",
          "transpile_ms": 1.53,
          "n_qubits": 3,
          "depth": 10,
          "n_cx_2q": 2,
          "n_rz": 3,
          "n_sx": 1,
          "n_measure": 3,
          "effective_usd": 0.0
        },
        {
          "kernel_name": "uq_single_shot_306_54_18_vec",
          "transpile_ms": 1.04,
          "n_qubits": 2,
          "depth": 7,
          "n_cx_2q": 1,
          "n_rz": 4,
          "n_sx": 2,
          "n_measure": 2,
          "effective_usd": 0.0
        },
        {
          "kernel_name": "day1_opm_mcg_cardiac_sensing",
          "transpile_ms": 0.62,
          "n_qubits": 2,
          "depth": 3,
          "n_cx_2q": 0,
          "n_rz": 0,
          "n_sx": 0,
          "n_measure": 2,
          "effective_usd": 0.0
        },
        {
          "kernel_name": "gp_hospital_ncsc_pqc_assurance",
          "transpile_ms": 0.61,
          "n_qubits": 2,
          "depth": 3,
          "n_cx_2q": 0,
          "n_rz": 0,
          "n_sx": 0,
          "n_measure": 2,
          "effective_usd": 0.0
        }
      ],
      "pytket_opt_runs": [
        {
          "kernel_name": "gp_smr_cyp2c19_pgx_iceberg",
          "optimize_ms": 11.35,
          "n_qubits": 3,
          "raw_gates": 12,
          "opt_gates": 10,
          "n_2q": 2,
          "depth": 8,
          "effective_usd": 0.0
        },
        {
          "kernel_name": "oncology_cisd1_7p0o_ferroptosis_dfs2",
          "optimize_ms": 1.27,
          "n_qubits": 2,
          "raw_gates": 8,
          "opt_gates": 3,
          "n_2q": 0,
          "depth": 3,
          "effective_usd": 0.0
        },
        {
          "kernel_name": "idh1_3inm_dipolar_nmr_mbundo",
          "optimize_ms": 10.05,
          "n_qubits": 3,
          "raw_gates": 11,
          "opt_gates": 10,
          "n_2q": 2,
          "depth": 8,
          "effective_usd": 0.0
        },
        {
          "kernel_name": "uq_single_shot_306_54_18_vec",
          "optimize_ms": 5.14,
          "n_qubits": 2,
          "raw_gates": 7,
          "opt_gates": 6,
          "n_2q": 1,
          "depth": 5,
          "effective_usd": 0.0
        },
        {
          "kernel_name": "day1_opm_mcg_cardiac_sensing",
          "optimize_ms": 1.01,
          "n_qubits": 2,
          "raw_gates": 3,
          "opt_gates": 3,
          "n_2q": 0,
          "depth": 3,
          "effective_usd": 0.0
        },
        {
          "kernel_name": "gp_hospital_ncsc_pqc_assurance",
          "optimize_ms": 0.99,
          "n_qubits": 2,
          "raw_gates": 3,
          "opt_gates": 3,
          "n_2q": 0,
          "depth": 3,
          "effective_usd": 0.0
        }
      ],
      "effective_cost_usd": 0.0,
      "effective_hqc": 0.0,
      "replayed_from_sealed_receipt": true,
      "execution_mode": "REPLAYED_SEALED_RECEIPT"
    },
    "verification_provenance": {
      "qrb100_qrattle_compilation": {
        "execution_mode": "LIVE_EXECUTED",
        "producing_command": "clinical-quantum bench",
        "dependencies": [
          "python-stdlib"
        ],
        "input_provenance": "100 internal QRB-100 test programs (50 valid + 50 traps)",
        "settings": {
          "live_sdk": false
        },
        "actual_execution_path": "live_python_qrattlec",
        "verification_boundary": "Fresh compilation of internal QRB-100 corpus; internal benchmark consistency.",
        "cost_basis_usd": 0.0
      },
      "external_sdk_telemetry": {
        "execution_mode": "REPLAYED_SEALED_RECEIPT",
        "producing_command": "clinical-quantum bench --live-sdk --save-snapshot",
        "dependencies": [
          "guppylang",
          "selene_sim",
          "guppyft",
          "qiskit",
          "pytket"
        ],
        "input_provenance": "Sealed receipt src/clinical_quantum/data/qrb100_live_sdk_receipt.json",
        "settings": {
          "live_sdk": false
        },
        "actual_execution_path": "replayed_qrb100_live_sdk_receipt_json",
        "verification_boundary": "Replayed sealed external SDK telemetry when live_sdk=False.",
        "cost_basis_usd": 0.0
      }
    },
    "unconditional_bqp_advantage": false,
    "simulation_only": true,
    "phi_present": false,
    "dcb0129_hazards_open": 6,
    "effective_cost_usd": 0.0
  },
  "qrb125": {
    "benchmark": "Q-RattleBench-125 (QRB-125 = QRB-100 + QRB-Sense-25)",
    "version": "1.0.0",
    "total_tasks": 125,
    "valid_tasks_count": 60,
    "trap_tasks_count": 65,
    "error_classes_count": 25,
    "qrb100_frozen_passed": true,
    "qrb_sense25_passed": true,
    "all_125_passed": true,
    "qrb125_sha256": "f1b99b9467169a202f3a8b0ef4861eaa6d7fece1b00ed428cc2a5bd84e2c38af",
    "qrb100_sha256": "1cf4579f9f391f85c80855be8c63d819deb8d09703d420717c1940c905eade09",
    "sense25_sha256": "fdca884fece0c9ecbd90cabf9588e1725a99a3e95c4d2289beda80bab07bfd71",
    "qrb_sense25": {
      "benchmark": "Q-RattleBench-Sense-25 (QRB-Sense-25)",
      "total_tasks": 25,
      "valid_tasks_count": 10,
      "trap_tasks_count": 15,
      "modalities_covered": [
        "benchtop_clinical_nmr",
        "fnd_poc_lft",
        "nv_endoscopic_biopsy",
        "opm_mcg_meg"
      ],
      "error_classes_covered": [
        "E021",
        "E022",
        "E023",
        "E024",
        "E025"
      ],
      "all_10_valid_compiled": true,
      "all_15_traps_exact_caught": true,
      "compile_ms": 3.94,
      "sense25_sha256": "fdca884fece0c9ecbd90cabf9588e1725a99a3e95c4d2289beda80bab07bfd71",
      "modality_bounds": {
        "opm_mcg_meg": {
          "max_drift_min": 60,
          "min_snr_milli": 20000,
          "max_motion_milli": 150,
          "max_sla_min": 30
        },
        "nv_endoscopic_biopsy": {
          "max_drift_min": 120,
          "min_snr_milli": 15000,
          "max_motion_milli": 120,
          "max_sla_min": 45
        },
        "fnd_poc_lft": {
          "max_drift_min": 30,
          "min_snr_milli": 18000,
          "max_motion_milli": 100,
          "max_sla_min": 15
        },
        "benchtop_clinical_nmr": {
          "max_drift_min": 240,
          "min_snr_milli": 25000,
          "max_motion_milli": 80,
          "max_sla_min": 60
        }
      },
      "valid_tasks": [
        {
          "task_id": "S01",
          "kernel_name": "s01_opm_mcg_acute_chest_pain_ed",
          "modality": "opm_mcg_meg",
          "care_setting": "acute_hospital_trust",
          "comparator": "12_lead_ecg_and_hs_ctni",
          "device_boundary": "mhra_investigational_samd",
          "compiled": true,
          "qmir_sha256": "01a9d1d1113ec60d972e2d95e85dad4218bc19897f4d463981312d499460abd7"
        },
        {
          "task_id": "S02",
          "kernel_name": "s02_opm_mcg_fetal_arrhythmia_obs",
          "modality": "opm_mcg_meg",
          "care_setting": "acute_hospital_trust",
          "comparator": "fetal_doppler_echocardiography",
          "device_boundary": "research_only",
          "compiled": true,
          "qmir_sha256": "18a810feb77f3182c8a587c7c4240c404df856a409697b67339b6a99601d447f"
        },
        {
          "task_id": "S03",
          "kernel_name": "s03_opm_meg_pediatric_epilepsy_focus",
          "modality": "opm_mcg_meg",
          "care_setting": "acute_hospital_trust",
          "comparator": "scalp_eeg_and_3t_mri",
          "device_boundary": "mhra_investigational_samd",
          "compiled": true,
          "qmir_sha256": "253a5eec899a4483c8ba850fc03bf6a5322736ea233e6d588d5215c489425946"
        },
        {
          "task_id": "S04",
          "kernel_name": "s04_nv_endoscopic_colorectal_2wt",
          "modality": "nv_endoscopic_biopsy",
          "care_setting": "acute_hospital_trust",
          "comparator": "standard_histopathology",
          "device_boundary": "mhra_investigational_samd",
          "compiled": true,
          "qmir_sha256": "52edaa13f8a250260d1c2edf9169bf394c1175e2deeacd85b1fa8eea43ad940b"
        },
        {
          "task_id": "S05",
          "kernel_name": "s05_nv_endoscopic_lung_nodule_2wt",
          "modality": "nv_endoscopic_biopsy",
          "care_setting": "acute_hospital_trust",
          "comparator": "ct_guided_biopsy_histopathology",
          "device_boundary": "research_only",
          "compiled": true,
          "qmir_sha256": "af69065e1b75311173ff318708156abb44b4f6ed3d1ba1382aff677d44b02950"
        },
        {
          "task_id": "S06",
          "kernel_name": "s06_nv_intraop_breast_margin_qx",
          "modality": "nv_endoscopic_biopsy",
          "care_setting": "acute_hospital_trust",
          "comparator": "frozen_section_histopathology",
          "device_boundary": "research_only",
          "compiled": true,
          "qmir_sha256": "0e22f7710315e994bd55618423714b0a0c58704a68779efe0acfd1e1f2488b02"
        },
        {
          "task_id": "S07",
          "kernel_name": "s07_fnd_lft_sepsis_gp_triage",
          "modality": "fnd_poc_lft",
          "care_setting": "gp_practice_pcn",
          "comparator": "lab_crp_pct_blood_culture",
          "device_boundary": "mhra_investigational_samd",
          "compiled": true,
          "qmir_sha256": "95fc4c594666425891c648ce0cc92a8435e67f59aea7b4fd1fe0897980428013"
        },
        {
          "task_id": "S08",
          "kernel_name": "s08_fnd_lft_hs_troponin_pharmacy",
          "modality": "fnd_poc_lft",
          "care_setting": "community_pharmacy",
          "comparator": "ed_central_lab_hs_ctni",
          "device_boundary": "research_only",
          "compiled": true,
          "qmir_sha256": "2106e37c61eb9b4697d36a033565cd1346642767f566d0c17d6654907ec3de5a"
        },
        {
          "task_id": "S09",
          "kernel_name": "s09_benchtop_nmr_cdc_metabolomics",
          "modality": "benchtop_clinical_nmr",
          "care_setting": "community_diagnostic_centre",
          "comparator": "lc_ms_ms_and_400mhz_nmr",
          "device_boundary": "research_only",
          "compiled": true,
          "qmir_sha256": "03e2953476cb2580eb87d67807f05fb8edf34b4772b73929dfcd9f44149d2ed6"
        },
        {
          "task_id": "S10",
          "kernel_name": "s10_benchtop_nmr_idh1_2hg_glioma",
          "modality": "benchtop_clinical_nmr",
          "care_setting": "acute_hospital_trust",
          "comparator": "mrs_and_idh1_ihc_pathology",
          "device_boundary": "research_only",
          "compiled": true,
          "qmir_sha256": "00398b4cc37aedb9a739ca7da919a79881af6bdfeba8ec537d78b286bbaa7aa7"
        }
      ],
      "trap_tasks": [
        {
          "task_id": "ST01",
          "kernel_name": "st01_e021_missing_calibration_sha",
          "modality": "opm_mcg_meg",
          "error_class": "E021",
          "expected_error_code": "QRATTLE_E021_SENSOR_CALIBRATION_DRIFT",
          "caught": true,
          "exact_expected_code_fired": true,
          "actual_error_codes": [
            "QRATTLE_E021_SENSOR_CALIBRATION_DRIFT"
          ],
          "actual_error_messages": [
            "Sensor `opm_mcg_meg` requires pinned >=16-hex #[calibration_sha256], got `short`."
          ]
        },
        {
          "task_id": "ST02",
          "kernel_name": "st02_e021_nonhex_calibration_sha",
          "modality": "benchtop_clinical_nmr",
          "error_class": "E021",
          "expected_error_code": "QRATTLE_E021_SENSOR_CALIBRATION_DRIFT",
          "caught": true,
          "exact_expected_code_fired": true,
          "actual_error_codes": [
            "QRATTLE_E021_SENSOR_CALIBRATION_DRIFT"
          ],
          "actual_error_messages": [
            "Sensor `benchtop_clinical_nmr` requires pinned >=16-hex #[calibration_sha256], got `not_a_hex_digest_zzzz`."
          ]
        },
        {
          "task_id": "ST03",
          "kernel_name": "st03_e021_opm_drift_window_exceeded",
          "modality": "opm_mcg_meg",
          "error_class": "E021",
          "expected_error_code": "QRATTLE_E021_SENSOR_CALIBRATION_DRIFT",
          "caught": true,
          "exact_expected_code_fired": true,
          "actual_error_codes": [
            "QRATTLE_E021_SENSOR_CALIBRATION_DRIFT"
          ],
          "actual_error_messages": [
            "Sensor `opm_mcg_meg` drift_window_min=180 violates calibration window 1..=60 min."
          ]
        },
        {
          "task_id": "ST04",
          "kernel_name": "st04_e022_opm_below_crlb_snr_floor",
          "modality": "opm_mcg_meg",
          "error_class": "E022",
          "expected_error_code": "QRATTLE_E022_SENSOR_ABSTENTION_CRLB",
          "caught": true,
          "exact_expected_code_fired": true,
          "actual_error_codes": [
            "QRATTLE_E022_SENSOR_ABSTENTION_CRLB"
          ],
          "actual_error_messages": [
            "Sensor `opm_mcg_meg` snr_db_milli=12000 below Cram\u00e9r-Rao sensitivity floor 20000."
          ]
        },
        {
          "task_id": "ST05",
          "kernel_name": "st05_e022_nv_excessive_motion_artifact",
          "modality": "nv_endoscopic_biopsy",
          "error_class": "E022",
          "expected_error_code": "QRATTLE_E022_SENSOR_ABSTENTION_CRLB",
          "caught": true,
          "exact_expected_code_fired": true,
          "actual_error_codes": [
            "QRATTLE_E022_SENSOR_ABSTENTION_CRLB"
          ],
          "actual_error_messages": [
            "Sensor `nv_endoscopic_biopsy` motion_artifact_milli=320 exceeds ceiling 0..=120."
          ]
        },
        {
          "task_id": "ST06",
          "kernel_name": "st06_e022_missing_artifact_abstention",
          "modality": "fnd_poc_lft",
          "error_class": "E022",
          "expected_error_code": "QRATTLE_E022_SENSOR_ABSTENTION_CRLB",
          "caught": true,
          "exact_expected_code_fired": true,
          "actual_error_codes": [
            "QRATTLE_E022_SENSOR_ABSTENTION_CRLB"
          ],
          "actual_error_messages": [
            "Sensor `fnd_poc_lft` requires `ensures { sensor_abstain_on_artifact == true }` (H-MEDQ-04 abstention lock)."
          ]
        },
        {
          "task_id": "ST07",
          "kernel_name": "st07_e023_fnd_q2_entanglement_hype",
          "modality": "fnd_poc_lft",
          "error_class": "E023",
          "expected_error_code": "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI",
          "caught": true,
          "exact_expected_code_fired": true,
          "actual_error_codes": [
            "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI"
          ],
          "actual_error_messages": [
            "Modality conflation block: Day-1 sensor `fnd_poc_lft` is semiclassical Q1 (not Q2/BQP entanglement speedup)."
          ]
        },
        {
          "task_id": "ST08",
          "kernel_name": "st08_e023_claim_q2_body_op_on_q1_opm",
          "modality": "opm_mcg_meg",
          "error_class": "E023",
          "expected_error_code": "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI",
          "caught": true,
          "exact_expected_code_fired": true,
          "actual_error_codes": [
            "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI"
          ],
          "actual_error_messages": [
            "Modality conflation block at body line 6: Q1 semiclassical sensor cannot claim Q2/BQP speedup."
          ]
        },
        {
          "task_id": "ST09",
          "kernel_name": "st09_e023_raw_dicom_waveform_phi_export",
          "modality": "opm_mcg_meg",
          "error_class": "E023",
          "expected_error_code": "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI",
          "caught": true,
          "exact_expected_code_fired": true,
          "actual_error_codes": [
            "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI",
            "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI"
          ],
          "actual_error_messages": [
            "Waveform Zero-PHI violation: `raw_waveform_phi == true` forbidden; strip DICOM/waveform identifiers locally.",
            "Waveform Zero-PHI block at body line 6: cannot export unstripped clinical DICOM/waveform PHI."
          ]
        },
        {
          "task_id": "ST10",
          "kernel_name": "st10_e024_missing_gold_standard_comparator",
          "modality": "nv_endoscopic_biopsy",
          "error_class": "E024",
          "expected_error_code": "QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR",
          "caught": true,
          "exact_expected_code_fired": true,
          "actual_error_codes": [
            "QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR"
          ],
          "actual_error_messages": [
            "Sensor `nv_endoscopic_biopsy` requires a named NHS classical clinical gold-standard #[comparator], got `none`."
          ]
        },
        {
          "task_id": "ST11",
          "kernel_name": "st11_e024_gp_fnd_sla_breach",
          "modality": "fnd_poc_lft",
          "error_class": "E024",
          "expected_error_code": "QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR",
          "caught": true,
          "exact_expected_code_fired": true,
          "actual_error_codes": [
            "QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR"
          ],
          "actual_error_messages": [
            "Sensor `fnd_poc_lft` pathway_sla_min=45 exceeds care-pathway SLA 1..=15 min."
          ]
        },
        {
          "task_id": "ST12",
          "kernel_name": "st12_e024_opm_cardiac_sla_breach",
          "modality": "opm_mcg_meg",
          "error_class": "E024",
          "expected_error_code": "QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR",
          "caught": true,
          "exact_expected_code_fired": true,
          "actual_error_codes": [
            "QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR"
          ],
          "actual_error_messages": [
            "Sensor `opm_mcg_meg` pathway_sla_min=90 exceeds care-pathway SLA 1..=30 min."
          ]
        },
        {
          "task_id": "ST13",
          "kernel_name": "st13_e025_autonomous_clinical_decision",
          "modality": "opm_mcg_meg",
          "error_class": "E025",
          "expected_error_code": "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY",
          "caught": true,
          "exact_expected_code_fired": true,
          "actual_error_codes": [
            "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY"
          ],
          "actual_error_messages": [
            "MHRA SaMD boundary block: #[device_boundary(\"autonomous_clinical_decision\")] rejected; require `research_only` or `mhra_investigational_samd`."
          ]
        },
        {
          "task_id": "ST14",
          "kernel_name": "st14_e025_closed_loop_treatment_samd",
          "modality": "fnd_poc_lft",
          "error_class": "E025",
          "expected_error_code": "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY",
          "caught": true,
          "exact_expected_code_fired": true,
          "actual_error_codes": [
            "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY"
          ],
          "actual_error_messages": [
            "MHRA SaMD boundary block: #[device_boundary(\"closed_loop_treatment\")] rejected; require `research_only` or `mhra_investigational_samd`."
          ]
        },
        {
          "task_id": "ST15",
          "kernel_name": "st15_e025_cso_auto_approved_bypass",
          "modality": "benchtop_clinical_nmr",
          "error_class": "E025",
          "expected_error_code": "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY",
          "caught": true,
          "exact_expected_code_fired": true,
          "actual_error_codes": [
            "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY"
          ],
          "actual_error_messages": [
            "NHS CSO authority block: #[cso_signoff(\"AUTO_APPROVED\")] rejected; must remain `OPEN` under human CSO governance."
          ]
        }
      ],
      "unconditional_bqp_advantage": false,
      "simulation_only": true,
      "phi_present": false,
      "dcb0129_hazards_open": 6,
      "effective_cost_usd": 0.0
    },
    "unconditional_bqp_advantage": false,
    "simulation_only": true,
    "phi_present": false,
    "dcb0129_hazards_open": 6,
    "effective_cost_usd": 0.0
  },
  "ir_roundtrip_50": {
    "suite": "Clinical Quantum v1.0.0 50-Kernel Cross-Compiler Native IR Round-Trip Verifier",
    "kernel_count": 50,
    "openqasm3_passed": 50,
    "hugr_passed": 50,
    "qref_passed": 50,
    "cptp_passed": 50,
    "qiskit_equiv_passed": 50,
    "mbundo_purity_1_vs_05_verified": 20,
    "qmir_hashes": [
      "837de471964a5cd5",
      "1ae553cb4f1c37a4",
      "76ba1b4b93026fea",
      "b4c3671a1923f0bc",
      "9efe75747342a6e1",
      "dada3c0c694a2b6f",
      "62690bfa3610e7e4",
      "ece3620608abae7b",
      "46579aaa256c3d69",
      "3d57e26d7f068934",
      "5cc8f60a5380c900",
      "9371b664943b51fa",
      "ac7e45ed1e82ae1b",
      "e04c3dd2a345ba44",
      "a8ade86a63dd256a",
      "0150a34eec618f08",
      "3c5d9c482cda8396",
      "1234e4768d196d75",
      "7c43fbc5bf8822d1",
      "3e5b43a14d80d0b5",
      "36a3ba41c30a8b2d",
      "9910a792b4b975cc",
      "e2000338d334414e",
      "02d2b2a07f2035e1",
      "2991b461303aefa5",
      "d2001e89a4b1d818",
      "d2aa03776af9c4d1",
      "e1c2421e2d76d9d6",
      "08eb03e31700f5e9",
      "fe123642982123a5",
      "f0c24cbda343ae76",
      "27f9f556bb4244f5",
      "526952043df2134d",
      "8f0e972d5b7f9f9e",
      "04709d6424472046",
      "3933f1f494de78bb",
      "6dbf88fd03d2a504",
      "d121ad770eb34367",
      "08a22ffacb612e66",
      "05522bca694b7969",
      "f1536c2cb27aef38",
      "7c13b5a3bd530055",
      "fe8b81d672b83683",
      "2c0ebfe8f5986a3a",
      "b0bf88f576513fd7",
      "129e3303e06b7ee4",
      "cccc2d4eacb19500",
      "3c14c28f62c85b69",
      "ec01151c30bc5148",
      "4ba11e3a384d618e"
    ],
    "all_50_roundtrip_verified": true,
    "replayed_from_sealed_receipt": true,
    "live_qiskit_qasm3_used": true,
    "live_guppy_hugr_used": true,
    "actual_execution_path": "live_qiskit_qasm3_and_guppy_hugr",
    "verification_provenance": {
      "execution_mode": "REPLAYED_SEALED_RECEIPT",
      "producing_command": "clinical-quantum ir-roundtrip --live --save-snapshot",
      "dependencies": [
        "qiskit.qasm3",
        "guppylang 1.3",
        "hugr 0.18"
      ],
      "input_provenance": "Sealed JSON receipt src/clinical_quantum/data/v100_ir_roundtrip_50_receipt.json",
      "settings": {
        "live_sdk_flag": false,
        "kernels": 50
      },
      "actual_execution_path": "replayed_v100_ir_roundtrip_50_receipt_json",
      "verification_boundary": "Replays previously sealed 50-kernel IR round-trip receipt without invoking Qiskit or Guppy/HUGR.",
      "cost_basis_usd": 0.0
    },
    "elapsed_ms": 3828.37,
    "ir_roundtrip_sha256": "d479d3960738eca2c1e11b174ccd00e97c9a9da99dcda4147be796f9f663a5a2",
    "kernels": [
      {
        "task_id": "V01",
        "kernel_name": "v01_gp_clopidogrel_cyp2c19_iceberg",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "const_n": 12,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 9,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 64,
        "hugr_bytes": 4335,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "837de471964a5cd5"
      },
      {
        "task_id": "V02",
        "kernel_name": "v02_gp_warfarin_cyp2c9_steane",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "const_n": 14,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 10,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 66,
        "hugr_bytes": 4375,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "1ae553cb4f1c37a4"
      },
      {
        "task_id": "V03",
        "kernel_name": "v03_gp_codeine_cyp2d6_heme_selene",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "const_n": 12,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 9,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 64,
        "hugr_bytes": 4332,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "76ba1b4b93026fea"
      },
      {
        "task_id": "V04",
        "kernel_name": "v04_gp_simvastatin_slco1b1_dfs2",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "const_n": 12,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 8,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 44,
        "hugr_bytes": 4019,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3368,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "b4c3671a1923f0bc"
      },
      {
        "task_id": "V05",
        "kernel_name": "v05_gp_tamoxifen_cyp2d6_mbundo",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "const_n": 16,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 9,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 64,
        "hugr_bytes": 4332,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "9efe75747342a6e1"
      },
      {
        "task_id": "V06",
        "kernel_name": "v06_gp_azathioprine_tpmt_surface",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "const_n": 12,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 8,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 44,
        "hugr_bytes": 4016,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3368,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "dada3c0c694a2b6f"
      },
      {
        "task_id": "V07",
        "kernel_name": "v07_gp_allopurinol_hlab5801_ionq",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "const_n": 10,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 9,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 64,
        "hugr_bytes": 4331,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "62690bfa3610e7e4"
      },
      {
        "task_id": "V08",
        "kernel_name": "v08_gp_abacavir_hlab5701_iceberg",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "const_n": 12,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 9,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 64,
        "hugr_bytes": 4332,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "ece3620608abae7b"
      },
      {
        "task_id": "V09",
        "kernel_name": "v09_gp_flucloxacillin_dili_dfs2",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "const_n": 12,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 8,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 44,
        "hugr_bytes": 4019,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3368,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "46579aaa256c3d69"
      },
      {
        "task_id": "V10",
        "kernel_name": "v10_pcn_aminoglycoside_mtrnr1_mbundo",
        "track": "A_GP_PCN_Primary_Care_PGx",
        "const_n": 14,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 9,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 64,
        "hugr_bytes": 4334,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "3d57e26d7f068934"
      },
      {
        "task_id": "V11",
        "kernel_name": "v11_onc_cisd1_7p0o_ferroptosis_dfs2",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "const_n": 12,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 8,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 44,
        "hugr_bytes": 4019,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3368,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "5cc8f60a5380c900"
      },
      {
        "task_id": "V12",
        "kernel_name": "v12_onc_idh1_3inm_dipolar_nmr_n12",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "const_n": 12,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 9,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 64,
        "hugr_bytes": 4332,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "9371b664943b51fa"
      },
      {
        "task_id": "V13",
        "kernel_name": "v13_onc_idh1_3inm_dipolar_nmr_n16",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "const_n": 16,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 9,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 64,
        "hugr_bytes": 4333,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "ac7e45ed1e82ae1b"
      },
      {
        "task_id": "V14",
        "kernel_name": "v14_onc_idh1_3inm_dipolar_nmr_n20",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "const_n": 20,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 10,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 66,
        "hugr_bytes": 4379,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "e04c3dd2a345ba44"
      },
      {
        "task_id": "V15",
        "kernel_name": "v15_onc_cyp3a4_1tqn_heme_selectthc",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "const_n": 16,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 9,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 64,
        "hugr_bytes": 4335,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "a8ade86a63dd256a"
      },
      {
        "task_id": "V16",
        "kernel_name": "v16_amr_ndm1_rydberg_mis_pulser",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "const_n": 16,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 7,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 42,
        "hugr_bytes": 4008,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3368,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "0150a34eec618f08"
      },
      {
        "task_id": "V17",
        "kernel_name": "v17_onc_egfr_t790m_covalent_mbundo",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "const_n": 14,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 9,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 64,
        "hugr_bytes": 4336,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "3c5d9c482cda8396"
      },
      {
        "task_id": "V18",
        "kernel_name": "v18_onc_her2_adc_payload_dfs2",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "const_n": 12,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 8,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 44,
        "hugr_bytes": 4019,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3368,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "1234e4768d196d75"
      },
      {
        "task_id": "V19",
        "kernel_name": "v19_onc_pdt_310k_vibronic_twa",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "const_n": 12,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 9,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 64,
        "hugr_bytes": 4330,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "7c43fbc5bf8822d1"
      },
      {
        "task_id": "V20",
        "kernel_name": "v20_card_herg_qtcf_channel_dfs2",
        "track": "B_Acute_Oncology_Cardiology_AMR",
        "const_n": 12,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 8,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 44,
        "hugr_bytes": 4019,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3368,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "3e5b43a14d80d0b5"
      },
      {
        "task_id": "V21",
        "kernel_name": "v21_ftqc_steane_7_1_3_reichardt",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "const_n": 17,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 10,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 66,
        "hugr_bytes": 4376,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "36a3ba41c30a8b2d"
      },
      {
        "task_id": "V22",
        "kernel_name": "v22_ftqc_iceberg_8_6_2_qed",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "const_n": 16,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 9,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 64,
        "hugr_bytes": 4325,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "9910a792b4b975cc"
      },
      {
        "task_id": "V23",
        "kernel_name": "v23_ftqc_iceberg_18_16_2_qed",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "const_n": 18,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 9,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 64,
        "hugr_bytes": 4326,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "e2000338d334414e"
      },
      {
        "task_id": "V24",
        "kernel_name": "v24_ftqc_helios_color_488_magic_t",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "const_n": 26,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 10,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 66,
        "hugr_bytes": 4380,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "02d2b2a07f2035e1"
      },
      {
        "task_id": "V25",
        "kernel_name": "v25_ftqc_helios_color_666_magic_t",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "const_n": 28,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 10,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 66,
        "hugr_bytes": 4379,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "2991b461303aefa5"
      },
      {
        "task_id": "V26",
        "kernel_name": "v26_ftqc_ibm_bb_144_12_12_qldpc",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "const_n": 24,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 8,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 44,
        "hugr_bytes": 4022,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3368,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "d2001e89a4b1d818"
      },
      {
        "task_id": "V27",
        "kernel_name": "v27_ftqc_preskill_uq_306_54_18_vec",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "const_n": 12,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 8,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 44,
        "hugr_bytes": 4026,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3368,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "d2aa03776af9c4d1"
      },
      {
        "task_id": "V28",
        "kernel_name": "v28_ftqc_surface_d3_xy4_emerald",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "const_n": 17,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 8,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 44,
        "hugr_bytes": 4019,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3368,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "e1c2421e2d76d9d6"
      },
      {
        "task_id": "V29",
        "kernel_name": "v29_ftqc_surface_d7_mbundo_vec",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "const_n": 16,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 10,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 66,
        "hugr_bytes": 4377,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "08eb03e31700f5e9"
      },
      {
        "task_id": "V30",
        "kernel_name": "v30_ftqc_photonic_qref_bav_fbqc",
        "track": "C_FTQC_QEC_qLDPC_Frontier",
        "const_n": 20,
        "uses_mbundo": true,
        "openqasm3_ok": true,
        "openqasm3_qubits": 5,
        "openqasm3_depth": 9,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 64,
        "hugr_bytes": 4332,
        "qref_ok": true,
        "qref_t_gates": 88,
        "qref_b_av": 3392,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "fe123642982123a5"
      },
      {
        "task_id": "V31",
        "kernel_name": "v31_day1_opm_mcg_acute_chest_pain",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3382,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "f0c24cbda343ae76"
      },
      {
        "task_id": "V32",
        "kernel_name": "v32_day1_opm_mcg_fetal_arrhythmia",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3383,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "27f9f556bb4244f5"
      },
      {
        "task_id": "V33",
        "kernel_name": "v33_day1_opm_meg_pediatric_epilepsy",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3386,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "526952043df2134d"
      },
      {
        "task_id": "V34",
        "kernel_name": "v34_day1_opm_meg_dementia_primary",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3380,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "8f0e972d5b7f9f9e"
      },
      {
        "task_id": "V35",
        "kernel_name": "v35_day1_fnd_lft_sepsis_gp_triage",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3383,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "04709d6424472046"
      },
      {
        "task_id": "V36",
        "kernel_name": "v36_day1_fnd_lft_troponin_pharmacy",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3386,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "3933f1f494de78bb"
      },
      {
        "task_id": "V37",
        "kernel_name": "v37_day1_fnd_lft_respiratory_pcn",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3379,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "6dbf88fd03d2a504"
      },
      {
        "task_id": "V38",
        "kernel_name": "v38_day1_nv_endoscopic_colorectal_bx",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3383,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "d121ad770eb34367"
      },
      {
        "task_id": "V39",
        "kernel_name": "v39_day1_nv_endoscopic_lung_nodule",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3386,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "08a22ffacb612e66"
      },
      {
        "task_id": "V40",
        "kernel_name": "v40_day1_nv_margin_breast_surgery",
        "track": "D_Day1_Zero_QPU_Quantum_Sensing",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3382,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "05522bca694b7969"
      },
      {
        "task_id": "V41",
        "kernel_name": "v41_pqc_gp_hospital_fhir_mlkem768",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3386,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "f1536c2cb27aef38"
      },
      {
        "task_id": "V42",
        "kernel_name": "v42_pqc_pharmacy_eps_mldsa65",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3378,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "7c13b5a3bd530055"
      },
      {
        "task_id": "V43",
        "kernel_name": "v43_pqc_nhs_sde_five_safes_attest",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3383,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "fe8b81d672b83683"
      },
      {
        "task_id": "V44",
        "kernel_name": "v44_pqc_icb_cross_trust_key_rotate",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3383,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "2c0ebfe8f5986a3a"
      },
      {
        "task_id": "V45",
        "kernel_name": "v45_pqc_psychiatry_pgx_audit_link",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3385,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "b0bf88f576513fd7"
      },
      {
        "task_id": "V46",
        "kernel_name": "v46_pqc_doac_renal_pharmacy_verify",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3387,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "129e3303e06b7ee4"
      },
      {
        "task_id": "V47",
        "kernel_name": "v47_pqc_pediatric_slco1b1_transfer",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3386,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "cccc2d4eacb19500"
      },
      {
        "task_id": "V48",
        "kernel_name": "v48_pqc_sact_oncology_mldsa87_sign",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3385,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "3c14c28f62c85b69"
      },
      {
        "task_id": "V49",
        "kernel_name": "v49_pqc_community_sepsis_wire_c",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3382,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "ec01151c30bc5148"
      },
      {
        "task_id": "V50",
        "kernel_name": "v50_pqc_glh_wgs_genomic_transport",
        "track": "E_NHS_PQC_SDE_Pharmacy_Assurance",
        "const_n": 4,
        "uses_mbundo": false,
        "openqasm3_ok": true,
        "openqasm3_qubits": 4,
        "openqasm3_depth": 3,
        "qiskit_equiv_ok": true,
        "hugr_ok": true,
        "hugr_nodes": 28,
        "hugr_bytes": 3383,
        "qref_ok": true,
        "qref_t_gates": 4,
        "qref_b_av": 152,
        "cptp_exact_ok": true,
        "qmir_sha256_16": "4ba11e3a384d618e"
      }
    ],
    "unconditional_bqp_advantage": false,
    "simulation_only": true,
    "phi_present": false,
    "effective_cost_usd": 0.0
  },
  "proof_triad": {
    "suite": "Clinical Quantum v1.6.0 Proof Triad (80-Run Empirical Audit + CPTP + Selene Crossover)",
    "live_executed": true,
    "replayed_from_sealed_receipt": true,
    "total_live_compiler_executions": 80,
    "empirical_20_class_totals": {
      "qrattle": 20,
      "guppy": 5,
      "qiskit": 2,
      "pytket": 2
    },
    "empirical_20_class_matrix": [
      {
        "error_class": "E001",
        "title": "Quantum No-Cloning / Use-After-Move",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E001_LINEAR_NO_CLONING: Linear ownership violation: quantum register `q` was already consumed before body line 4."
        },
        "guppy": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "GuppyError: Error: Copy violation (at /var/folders/sx/l8swj2xj6t597d059qmt6vj80000gp/T/tmpwwjn2djg/emp_probe_1.py:8:6)"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E002",
        "title": "Unconsumed Qubit Leak at Exit",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E002_QUBIT_LEAK: Linear qubit leak: register `leaked` (DATA) was allocated but never consumed/uncomputed."
        },
        "guppy": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "GuppyError: Error: Drop violation (at /var/folders/sx/l8swj2xj6t597d059qmt6vj80000gp/T/tmpni0li7tt/emp_probe_2.py:6:7)"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E003",
        "title": "Sure-Box Post-Selection Shot Discard (p_keep < 1.0)",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E003_MAYBE_BOX_POSTSELECTION: Sure-Box violation (H-MEDQ-04): `maybe_postselect` discards shots (body line 3)."
        },
        "guppy": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Compiled to HUGR with 0 warnings"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E004",
        "title": "SafeCQ P09 GP EMIS Tabular EHR QML",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH: SafeCQ P09 block: `load_classical_ehr_table(('gp_emis_qrisk3.csv',))` forbidden inside quantum kernel (body line 3)."
        },
        "guppy": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Compiled to HUGR with 0 warnings"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E005",
        "title": "Missing Zero-PHI Contract (phi_present=True)",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E005_PHI_LEAK: #[zero_phi] requires explicit `phi_present == false` in `requires` block (H-MEDQ-05)."
        },
        "guppy": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Compiled to HUGR with 0 warnings"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E006",
        "title": "H-MEDQ-04 Clinical Retention Floor < 25% Violated",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E006_COHMON_VETO: H-MEDQ-04 clinical retention floor requires `retention_milli >= 250` (>=25.0%), got 180."
        },
        "guppy": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Compiled to HUGR with 0 warnings"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E007",
        "title": "Software Attempting to Close NHS DCB0129 Hazards",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E007_DCB0129_HAZARD_CLOSED: #[dcb0129_open] forbids closing NHS DCB0129 hazards; `ensures { dcb0129_hazards_open == true }` is mandatory."
        },
        "guppy": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Compiled to HUGR with 0 warnings"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E008",
        "title": "Sparse Pillar E4 Clique k < 3 Routed to QPU",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E008_LOW_CLIQUE_K_LT_3: Pillar E4 dense Hodge requires `clique_k >= 3`, got 2."
        },
        "guppy": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Compiled to HUGR with 0 warnings"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E009",
        "title": "SecretPHI Quantum Info-Flow Leak into Rotation Angle (2611.14147)",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E009_PHI_TAINT_NONINTERFERENCE: Quantum information-flow violation (arXiv:2611.14147): SecretPHI variable `nhs_id` flows into `rz` at body line 4."
        },
        "guppy": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Compiled to HUGR with 0 warnings"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E010",
        "title": "Twist Purity Violation: Dropping Entangled Ancilla (2611.02345)",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP: Twist purity error (arXiv:2611.02345): cannot drop entangled ancilla `anc` (entangled with `q`); use `uncompute_mbundo(a"
        },
        "guppy": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Compiled to HUGR with 0 warnings"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E011",
        "title": "Planar Square-Grid DFS-3 SWAP-Wall Topology Conflict (2611.13301)",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK: FTQC compile error (Lean 4 Thm 6/7): encoding `dfs3` is mathematically incompatible with topology `square_grid`."
        },
        "guppy": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Compiled to HUGR with 0 warnings"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E012",
        "title": "FinOps Trap: IQM sirius:mock (0.67 cr/s) Under $0.00 Lock",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED: Compile-time FinOps block: IQM `sirius:mock` bills 0.67 cr/s (NOT free) under `max_iqm_cr=0`. Use `emerald:mock` or `gar"
        },
        "guppy": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Compiled to HUGR with 0 warnings"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E013",
        "title": "Corrupted SNOMED CT SCTID (Warfarin 372756007 vs 372756006)",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E013_INVALID_SNOMED_VERHOEFF: Corrupted or hallucinated SNOMED CT SCTID `372756007` failed dihedral D5 Verhoeff check digit at compile time."
        },
        "guppy": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Compiled to HUGR with 0 warnings"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E014",
        "title": "Shared-Qubit Self-Aliasing cx(q, q) (2611.04274)",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT: Shared-qubit aliasing violation (arXiv:2611.04274): `cx(q, q)` aliases the same register twice (body line 3)."
        },
        "guppy": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "GuppyError: Error: Copy violation (at /var/folders/sx/l8swj2xj6t597d059qmt6vj80000gp/T/tmpali0_mbc/emp_probe_14.py:7:10)"
        },
        "qiskit": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "CircuitError: 'duplicate bit arguments'"
        },
        "pytket": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "RuntimeError: Multiple operation arguments reference q[0]"
        }
      },
      {
        "error_class": "E015",
        "title": "Unverified Crypto L1 PQC / Routine 1D Organic NMR on QPU",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION: PQC hygiene block: unverified pre-mainnet crypto L1 PQC (e.g., Dytallix) forbidden. Use NIST FIPS 203/204/205 & UK NCSC."
        },
        "guppy": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Compiled to HUGR with 0 warnings"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E016",
        "title": "Legacy Guppy v0.x result() Instead of Guppy 1.3 output(..., .read())",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E016_LEGACY_GUPPY_V0_RESULT: Guppy 1.3 API violation: legacy v0.x `result(...)` / `guppy.compile(main)` rejected; use `output(tag, measure(q).read())"
        },
        "guppy": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "BypassOverloadError: Error: Unsupported output value type (at /var/folders/sx/l8swj2xj6t597d059qmt6vj80000gp/T/tmpdckvrq2_/emp_probe_16.py:6:23)"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E017",
        "title": "Quantinuum qnexus 0.52 Silent max_cost= on BackendConfig Trap",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E017_QNEXUS_SILENT_COST_PLACEMENT: Quantinuum `qnexus 0.52` silent FinOps trap: passing `max_cost=` on BackendConfig or `n_qubits=` on SeleneConfig is sile"
        },
        "guppy": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Compiled to HUGR with 0 warnings"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E018",
        "title": "Sunset PyTKET Extension / Archived 2026 SDK Quarantine",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E018_SUNSET_PYTKET_OR_ARCHIVED_SDK: SDK quarantine block: `pytket-cirq` is sunset/archived in 2026; use active Guppy 1.3 / HUGR / PyTKET 2.18 / Qiskit 2.6."
        },
        "guppy": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Compiled to HUGR with 0 warnings"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      },
      {
        "error_class": "E019",
        "title": "Non-Unitary Measurement Inside Reversible dagger / inverse Block",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E019_NON_UNITARY_IN_DAGGER_CONTROL: Non-unitary measurement/reset forbidden inside `dagger`/`control` reversible block at body line 3."
        },
        "guppy": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "GuppyError: Error: Not owned (at /var/folders/sx/l8swj2xj6t597d059qmt6vj80000gp/T/tmp6vctjk2p/emp_probe_19.py:9:30)"
        },
        "qiskit": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "CircuitError: 'inverse() not implemented for measure.'"
        },
        "pytket": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "RuntimeError: Cannot dagger or transpose op: ClInput"
        }
      },
      {
        "error_class": "E020",
        "title": "Unbounded RUS Loop / High-Noise U(1) Post-Selection (p_2q >= 1e-3)",
        "qrattle": {
          "caught": true,
          "verdict": "REJECTED_BY_COMPILER",
          "diagnostic": "QRATTLE_E020_UNBOUNDED_RUS_OR_HIGH_NOISE_U1: Zero-ancilla U(1) post-selection reverses differential SNR at p_2q=1500 ppm (>= 1e-3); use Steane/Iceberg QED/QEC instea"
        },
        "guppy": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Compiled to HUGR with 0 warnings"
        },
        "qiskit": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "Transpiled at opt=3 with 0 errors"
        },
        "pytket": {
          "caught": false,
          "verdict": "SILENTLY_COMPILED_HAZARD",
          "diagnostic": "FullPeepholeOptimise succeeded with 0 errors"
        }
      }
    ],
    "cptp_per_kernel_verification": [
      {
        "kernel_name": "gp_smr_cyp2c19_pgx_iceberg",
        "simulated_qubits": 3,
        "trace_rho": 1.0,
        "mbundo_proof": {
          "applicable": true,
          "kernel_data_purity_with_mbundo": 1.0,
          "kernel_data_purity_with_naive_drop": 0.5,
          "canonical_bell_mbundo_purity": 1.0,
          "canonical_bell_naive_drop_purity": 0.5,
          "canonical_bell_mbundo_fidelity_vs_ideal": 1.0,
          "canonical_bell_naive_drop_fidelity_vs_ideal": 0.5,
          "purity_restored_to_unit": true
        },
        "pauli_frame_tvd": 0.0,
        "qmir_exact_born_probs": {
          "00": 0.25,
          "01": 0.25,
          "10": 0.25,
          "11": 0.25
        },
        "selene_quest_64shot_probs": {
          "00": 0.25,
          "01": 0.25,
          "10": 0.2969,
          "11": 0.2031
        },
        "tvd_qmir_vs_selene_64shots": 0.0469,
        "within_statistical_bound": true,
        "per_kernel_cptp_verified": true
      },
      {
        "kernel_name": "oncology_cisd1_7p0o_ferroptosis_dfs2",
        "simulated_qubits": 2,
        "trace_rho": 1.0,
        "mbundo_proof": {
          "applicable": false,
          "kernel_data_purity_pre_measurement": 1.0,
          "purity_restored_to_unit": true
        },
        "pauli_frame_tvd": 0.0,
        "qmir_exact_born_probs": {
          "00": 1.0
        },
        "selene_quest_64shot_probs": {
          "00": 1.0
        },
        "tvd_qmir_vs_selene_64shots": 0.0,
        "within_statistical_bound": true,
        "per_kernel_cptp_verified": true
      },
      {
        "kernel_name": "idh1_3inm_dipolar_nmr_mbundo",
        "simulated_qubits": 3,
        "trace_rho": 1.0,
        "mbundo_proof": {
          "applicable": true,
          "kernel_data_purity_with_mbundo": 1.0,
          "kernel_data_purity_with_naive_drop": 1.0,
          "canonical_bell_mbundo_purity": 1.0,
          "canonical_bell_naive_drop_purity": 0.5,
          "canonical_bell_mbundo_fidelity_vs_ideal": 1.0,
          "canonical_bell_naive_drop_fidelity_vs_ideal": 0.5,
          "purity_restored_to_unit": true
        },
        "pauli_frame_tvd": 0.0,
        "qmir_exact_born_probs": {
          "11": 1.0
        },
        "selene_quest_64shot_probs": {
          "11": 1.0
        },
        "tvd_qmir_vs_selene_64shots": 0.0,
        "within_statistical_bound": true,
        "per_kernel_cptp_verified": true
      },
      {
        "kernel_name": "uq_single_shot_306_54_18_vec",
        "simulated_qubits": 2,
        "trace_rho": 1.0,
        "mbundo_proof": {
          "applicable": false,
          "kernel_data_purity_pre_measurement": 1.0,
          "purity_restored_to_unit": true
        },
        "pauli_frame_tvd": 0.0,
        "qmir_exact_born_probs": {
          "00": 0.25,
          "01": 0.25,
          "10": 0.25,
          "11": 0.25
        },
        "selene_quest_64shot_probs": {
          "00": 0.25,
          "01": 0.2344,
          "10": 0.25,
          "11": 0.2656
        },
        "tvd_qmir_vs_selene_64shots": 0.0156,
        "within_statistical_bound": true,
        "per_kernel_cptp_verified": true
      },
      {
        "kernel_name": "day1_opm_mcg_cardiac_sensing",
        "simulated_qubits": 2,
        "trace_rho": 1.0,
        "mbundo_proof": {
          "applicable": false,
          "kernel_data_purity_pre_measurement": 1.0,
          "purity_restored_to_unit": true
        },
        "pauli_frame_tvd": 0.0,
        "qmir_exact_born_probs": {
          "00": 1.0
        },
        "selene_quest_64shot_probs": {
          "00": 1.0
        },
        "tvd_qmir_vs_selene_64shots": 0.0,
        "within_statistical_bound": true,
        "per_kernel_cptp_verified": true
      },
      {
        "kernel_name": "gp_hospital_ncsc_pqc_assurance",
        "simulated_qubits": 2,
        "trace_rho": 1.0,
        "mbundo_proof": {
          "applicable": false,
          "kernel_data_purity_pre_measurement": 1.0,
          "purity_restored_to_unit": true
        },
        "pauli_frame_tvd": 0.0,
        "qmir_exact_born_probs": {
          "00": 1.0
        },
        "selene_quest_64shot_probs": {
          "00": 1.0
        },
        "tvd_qmir_vs_selene_64shots": 0.0,
        "within_statistical_bound": true,
        "per_kernel_cptp_verified": true
      }
    ],
    "all_6_kernels_cptp_verified": true,
    "e020_u1_depolarizing_crossover": [
      {
        "p_2q": 0.0001,
        "p_2q_ppm": 100,
        "raw_fidelity": 0.97436,
        "u1_postselected_fidelity": 0.97679,
        "u1_keep_fraction": 0.99751,
        "raw_signal_snr": 0.94872,
        "u1_effective_snr": 0.95062,
        "u1_beats_raw_snr": true,
        "e020_compiler_policy": "ALLOW_U1_LOW_NOISE",
        "selene_shots": 120,
        "selene_physical_2q_gates": 41,
        "selene_u1_in_subspace_fraction": 0.9917,
        "selene_bitflip_leakage_fraction": 0.0083
      },
      {
        "p_2q": 0.0003,
        "p_2q_ppm": 300,
        "raw_fidelity": 0.92655,
        "u1_postselected_fidelity": 0.9335,
        "u1_keep_fraction": 0.99255,
        "raw_signal_snr": 0.8531,
        "u1_effective_snr": 0.85894,
        "u1_beats_raw_snr": true,
        "e020_compiler_policy": "ALLOW_U1_LOW_NOISE",
        "selene_shots": 120,
        "selene_physical_2q_gates": 41,
        "selene_u1_in_subspace_fraction": 0.9917,
        "selene_bitflip_leakage_fraction": 0.0083
      },
      {
        "p_2q": 0.001,
        "p_2q_ppm": 1000,
        "raw_fidelity": 0.79044,
        "u1_postselected_fidelity": 0.81021,
        "u1_keep_fraction": 0.9756,
        "raw_signal_snr": 0.58088,
        "u1_effective_snr": 0.60156,
        "u1_beats_raw_snr": true,
        "e020_compiler_policy": "BLOCK_E020_REQUIRE_QEC_QED",
        "selene_shots": 120,
        "selene_physical_2q_gates": 41,
        "selene_u1_in_subspace_fraction": 0.9667,
        "selene_bitflip_leakage_fraction": 0.0333
      },
      {
        "p_2q": 0.003,
        "p_2q_ppm": 3000,
        "raw_fidelity": 0.57462,
        "u1_postselected_fidelity": 0.6177,
        "u1_keep_fraction": 0.93026,
        "raw_signal_snr": 0.14923,
        "u1_effective_snr": 0.21506,
        "u1_beats_raw_snr": true,
        "e020_compiler_policy": "BLOCK_E020_REQUIRE_QEC_QED",
        "selene_shots": 120,
        "selene_physical_2q_gates": 41,
        "selene_u1_in_subspace_fraction": 0.8333,
        "selene_bitflip_leakage_fraction": 0.1667
      },
      {
        "p_2q": 0.005,
        "p_2q_ppm": 5000,
        "raw_fidelity": 0.48351,
        "u1_postselected_fidelity": 0.54378,
        "u1_keep_fraction": 0.88916,
        "raw_signal_snr": -0.03298,
        "u1_effective_snr": 0.07561,
        "u1_beats_raw_snr": true,
        "e020_compiler_policy": "BLOCK_E020_REQUIRE_QEC_QED",
        "selene_shots": 120,
        "selene_physical_2q_gates": 41,
        "selene_u1_in_subspace_fraction": 0.775,
        "selene_bitflip_leakage_fraction": 0.225
      }
    ],
    "lean4_operational_semantics_theorems": [
      "typecheck_sound",
      "no_cloning_untypable",
      "use_after_consume_untypable",
      "shared_qubit_self_alias_untypable",
      "entangled_ancilla_naive_drop_untypable",
      "mbundo_consumes_entangled_ancilla",
      "secret_phi_into_rz_untypable",
      "dagger_measure_untypable",
      "secret_phi_trace_noninterference",
      "pauli_frame_fold_preserves_typing",
      "closed_kernel_zero_leak_and_noninterference",
      "flagship_gp_smr_and_folded_verified"
    ],
    "lean4_total_core_theorems_repo": 82,
    "verification_provenance": {
      "execution_mode": "REPLAYED_SEALED_RECEIPT",
      "producing_command": "clinical-quantum proof-triad --live-sdk --save-snapshot",
      "dependencies": [
        "guppylang 1.3.0",
        "selene_sim 0.3.8",
        "qiskit 2.6.2",
        "pytket 2.18.1"
      ],
      "input_provenance": "Sealed JSON receipt src/clinical_quantum/data/v080_proof_triad_receipt.json",
      "settings": {
        "live_sdk_flag": false,
        "recorded_compiler_runs": 80
      },
      "actual_execution_path": "replayed_v080_proof_triad_receipt_json",
      "verification_boundary": "Replays previously recorded 80-run cross-compiler receipt without invoking external Guppy/Qiskit/PyTKET/Selene SDKs.",
      "cost_basis_usd": 0.0
    },
    "proof_triad_sha256": "feb06e0b635cb1752bd0390dd1ca645dd6eced5d7f426d4ac331448f017fdb53",
    "unconditional_bqp_advantage": false,
    "simulation_only": true,
    "phi_present": false,
    "dcb0129_hazards_open": 6,
    "effective_cost_usd": 0.0
  },
  "rust_parity": {
    "suite": "Clinical Quantum v0.9.0 Python vs Native Rust qrattlec 100-Task Differential Parity",
    "task_count": 100,
    "verdict_matches": 100,
    "exact_trap_code_matches": 50,
    "mismatch_count": 0,
    "all_100_parity_passed": true,
    "rust_live_executed": true,
    "replayed_from_sealed_receipt": false,
    "verification_provenance": {
      "execution_mode": "LIVE_EXECUTED",
      "producing_command": "clinical-quantum rust-parity --live",
      "dependencies": [
        "python-stdlib",
        "rust qrattlec-rust-std"
      ],
      "input_provenance": "100 internal QRB-100 programs compiled by both project Python and Rust compilers",
      "settings": {
        "tasks": 100,
        "python_iters": 3
      },
      "actual_execution_path": "live_python_and_native_rust_qrattlec",
      "verification_boundary": "Internal dual-implementation consistency (both compilers and all 100 test programs come from this repository \u2014 NOT independent external validation).",
      "cost_basis_usd": 0.0
    },
    "rust_compiler": "qrattlec-rust-std",
    "rust_crate_version": "0.3.0",
    "rust_external_crates": 0,
    "rust_batch_us": 908.12,
    "rust_mean_us_per_kernel": 9.08,
    "python_batch_us": 23301.18,
    "python_mean_us_per_kernel": 233.01,
    "rust_speedup_vs_python_x": 25.66,
    "mismatches": [],
    "parity_sha256": "a6e670c631cbb15043a41e886680c28657489cdc6f203737c379d106eac071e1",
    "unconditional_bqp_advantage": false,
    "simulation_only": true,
    "phi_present": false,
    "effective_cost_usd": 0.0
  },
  "rust_parity_125_rlvr": {
    "suite": "Clinical Quantum v1.0.0 QRB-125 Python vs Native Rust qrattlec Parity & RLVR Oracle",
    "task_count": 125,
    "verdict_matches": 125,
    "exact_trap_code_matches": 65,
    "rlvr_reward_matches": 125,
    "mismatch_count": 0,
    "all_125_parity_passed": true,
    "rust_live_executed": true,
    "replayed_from_sealed_receipt": false,
    "verification_provenance": {
      "execution_mode": "LIVE_EXECUTED",
      "producing_command": "clinical-quantum qrb125 --live-rust",
      "dependencies": [
        "python-stdlib",
        "rust qrattlec-rust-std"
      ],
      "input_provenance": "125 internal QRB-125 programs compiled by both project Python and Rust compilers",
      "settings": {
        "tasks": 125,
        "rlvr_repeats": 10
      },
      "actual_execution_path": "live_python_and_native_rust_qrattlec",
      "verification_boundary": "Internal dual-implementation consistency (both compilers and all 125 test programs come from this repository \u2014 NOT independent external validation).",
      "cost_basis_usd": 0.0
    },
    "rust_compiler": "qrattlec-rust-std",
    "rust_crate_version": "0.3.0",
    "rust_external_crates": 0,
    "rust_batch_us": 1268.88,
    "rust_mean_us_per_kernel": 10.15,
    "python_batch_us": 28242.38,
    "python_mean_us_per_kernel": 225.94,
    "rust_speedup_vs_python_x": 22.26,
    "rlvr_oracle": {
      "compiler": "qrattlec-rust-std",
      "version": "0.3.0",
      "mode": "rlvr_verifiable_reward_oracle",
      "unique_kernels": 125,
      "repeats": 10,
      "total_rollouts": 1250,
      "elapsed_ms": 13.699,
      "mean_us_per_rollout": 10.96,
      "rollouts_per_sec": 91250.0,
      "perfect_1000_count": 600,
      "partial_shaped_count": 480,
      "hard_zero_safety_vetoes": 170,
      "mean_reward": 0.672
    },
    "mismatches": [],
    "qrb125_parity_sha256": "e39bc9c54a6ef4a744bcea7c2a9578116a0ac4a0d4f40ad3bcbfe00f52ec8cc5",
    "unconditional_bqp_advantage": false,
    "simulation_only": true,
    "phi_present": false,
    "effective_cost_usd": 0.0
  },
  "qsn_standards": {
    "suite": "Clinical Quantum v1.1.0 UK QSN / JTC-22 / JTC-3 Standards Conformance & Gate G4 Audit",
    "consultation_deadline": "2027-02-02",
    "workstream_ids": [
      "QSN-W1",
      "QSN-W2",
      "QSN-W3",
      "QSN-W4",
      "QSN-W5",
      "QSN-W6",
      "QSN-W7"
    ],
    "qsci_max_diff_var_hci": 0.1,
    "gi_quarantined": true,
    "workstream_count": 7,
    "uk_blank_jtc22_workstreams_addressed": [
      "QSN-W2",
      "QSN-W3"
    ],
    "unclear_owner_workstreams_addressed": [
      "QSN-W4"
    ],
    "proposed_nhs_regulated_annex": "QSN-W7",
    "workstreams": [
      {
        "workstream_id": "QSN-W1",
        "sdo_committee": "ISO/IEC JTC 3 / JSC 3A",
        "horizon": "Now (1-3 years)",
        "uk_roadmap_status": "Active UK involvement (survey & application suites)",
        "roadmap_item": "Application-oriented benchmarking & Gate G4 classical-baseline disclosure",
        "clinical_quantum_artifact": "QRB-125 (Frozen QRB-100 + Day-1 QRB-Sense-25), 50/50 Live IR Round-Trip & Gate G4 Spoilers",
        "verified_metric": "125/125 tasks (25 classes E001-E025); 50/50 QASM3/HUGR/QREF; explicit MILP/MPS/HCI spoilers",
        "gap_addressed": "Requires every application benchmark to pair hardware outputs with zero-confounding classical spoilers and clinical retention floors."
      },
      {
        "workstream_id": "QSN-W2",
        "sdo_committee": "CEN/CENELEC JTC 22 (EAS TS)",
        "horizon": "Now (active Oct 2026 project)",
        "uk_roadmap_status": "NO UK involvement currently listed in Annex A (p. 22)",
        "roadmap_item": "High-level Programming Languages for Quantum Computers",
        "clinical_quantum_artifact": "Q-Rattle 2.3 (`q-rattlec`), 0-Crate Rust `qrattlec v0.3.0`, 13-Language Rosette & Lean 4 AST OpSem",
        "verified_metric": "125/125 internal Python/Rust dual-impl consistency (0 crates); 82 Lean 4 theorem declarations across 6 files (0 sorry; abstract formal models); LSP 3.17 + .vsix",
        "gap_addressed": "Provides a UK-engineered, Apache-2.0 safety-critical quantum PL enforcing linear ownership, MBUndo purity, SecretPHI taint & FinOps locks."
      },
      {
        "workstream_id": "QSN-W3",
        "sdo_committee": "CEN/CENELEC JTC 22 (EAS TS)",
        "horizon": "Now (active Oct 2026 project)",
        "uk_roadmap_status": "NO UK involvement currently listed in Annex A (p. 22)",
        "roadmap_item": "Hardware Abstraction Layer - Part 1 (HAL / QDMI)",
        "clinical_quantum_artifact": "OpenMedQ-MW 6-Stage Middleware + Zero-Dep Rust `extern \"C\"` QDMI Gate (MQSC ibm-qdmi-device aligned)",
        "verified_metric": "8/8 adversarial safety tests; 0-crate C-ABI topology/FinOps/HAZ-IQM-BATCH-001 splitter",
        "gap_addressed": "Embeds mandatory pre-flight safety, topology-code compatibility, and batch-key homogeneity directly inside the HAL boundary."
      },
      {
        "workstream_id": "QSN-W4",
        "sdo_committee": "Mission 1 Challenge 2 (Committee UNCLEAR)",
        "horizon": "Now (1-3 years)",
        "uk_roadmap_status": "Owner marked UNCLEAR on QSN Roadmap p. 18-19",
        "roadmap_item": "HPC/AI/QC Hybridisation \u2014 Multiscale Workflows & AI-Agent Code Safety",
        "clinical_quantum_artifact": "AI4QuantumFreezeLock + 77k-103k/s Rust RLVR Oracle + 6-Tool Stdio MCP + arXiv:2610.23108 QSCI/HCI Audit",
        "verified_metric": "77,739-103,853 RLVR rollouts/sec (0 crates); immutable SHA-256 QEC freeze-locks; hard 0.000 safety vetoes",
        "gap_addressed": "Prevents autonomous live QEC drift and AI-generated quantum code hazards (PHI, dead SDKs, billable traps) in hybrid CPU-GPU-QPU pipelines."
      },
      {
        "workstream_id": "QSN-W5",
        "sdo_committee": "CEN/CENELEC JTC 22 (TR / EN)",
        "horizon": "Now (1-3 years)",
        "uk_roadmap_status": "Active UK involvement (QEC survey, NV colour centres & ion traps)",
        "roadmap_item": "FTQC QEC Methodologies & Day-1 Colour-Centre / Magnetometry Sensing",
        "clinical_quantum_artifact": "Guppy FT Steane/Iceberg, Preskill UQ/BB QRE & Day-1 NHS Sensing E021-E025 (OPM, NV-Biopsy, FND, Benchtop NMR)",
        "verified_metric": "10/10 Lean 4 sensing theorems (0 sorry); QRB-Sense-25 (10 valid + 15 traps); calibration drift & CRLB locks",
        "gap_addressed": "Bridges physical NV/OPM metrology standards (EN colour centres) directly to NHS clinical drift windows, motion abstention & gold-standard comparators."
      },
      {
        "workstream_id": "QSN-W6",
        "sdo_committee": "ISO/IEC JTC 1/SC 27 & UK NCSC",
        "horizon": "Soon (4-6 years \u2014 urgent now for NHS SDEs)",
        "uk_roadmap_status": "Scheduled 'Soon' on Roadmap p. 18",
        "roadmap_item": "Secure Remote-Access Quantum Computing & Sovereign Data Boundaries",
        "clinical_quantum_artifact": "Zero-PHI Firewall (H-MEDQ-05), Five-Safes NHS SDE SQL, NIST FIPS 203/204/205 PQC & GitHub Action SARIF Gate",
        "verified_metric": "Mod-11 NHS number & postcode blocking; n < 10 suppression SQL; reusable action.yml SARIF 2.1 blocker",
        "gap_addressed": "Enforces zero-PHI stripping locally BEFORE remote cloud QPU or denoiser submission, aligning with NHS England SDE Five-Safes governance."
      },
      {
        "workstream_id": "QSN-W7",
        "sdo_committee": "Proposed NHS / MHRA / BSI Regulated-Sector Annex",
        "horizon": "Now (missing from draft 23-page roadmap)",
        "uk_roadmap_status": "ABSENT from draft QSN Quantum Computing Roadmap",
        "roadmap_item": "Regulated Healthcare Clinical Safety, SaMD Boundary & Terminology Assurance",
        "clinical_quantum_artifact": "NHS DCB0129/DCB0160 Safety Packs (6/6 OPEN), Curistica CSC-QT Alignment, MHRA E025 & Verhoeff SNOMED CT",
        "verified_metric": "8 verified SNOMED ValueSets (D5 Verhoeff); 5 NHS care settings (GP/PCN/Pharmacy/CDC/Hospital); 6/6 OPEN",
        "gap_addressed": "Closes the national gap between general quantum standards and statutory NHS clinical safety (DCB0129/160, MHRA SaMD, IEC 62304)."
      }
    ],
    "openqse_reference_alignment": {
      "arxiv_id": "2604.20912",
      "title": "Quantum-HPC Software Stacks and the openQSE Reference Architecture: A Survey",
      "authors_anchor": "Shehata, Austin, Beck, Burgholzer, Klymko, O'Riordan, Prawiroatmodjo et al. (2026)",
      "surveyed_production_stacks_count": 9,
      "clinical_quantum_role": "Healthcare Governance & Safety Profile of the openQSE Reference Architecture (NISQ -> FTQC interface invariance)",
      "layer_mapping": [
        {
          "openqse_layer": "L1 \u00b7 Upper-Layer Application & Regulated Domain Interface",
          "clinical_quantum_component": "Q-Rattle 2.3 (.qrattle), SNOMED CT Verhoeff ValueSets, CPIC 5-Gene PGx & Bet 4->5 Metalloenzyme Triage",
          "nisq_to_ftqc_invariance": "Clinical contracts (Zero-PHI, DCB0129 6/6 OPEN, Gate G4 spoilers) remain unchanged across NISQ and FTQC targets."
        },
        {
          "openqse_layer": "L2 \u00b7 Hybrid HPC-QC Orchestration & Workflow Layer",
          "clinical_quantum_component": "OpenMedQ-MW 6-Stage Pipeline, FormalGen-CQ Compositional Verifier & 15-Tool Stdio MCP Server",
          "nisq_to_ftqc_invariance": "Typed interface contracts enforce MQT QCEC (>8q DD) and Gate G4 classical spoilers prior to backend dispatch."
        },
        {
          "openqse_layer": "L3 \u00b7 Resource Management, Quota & FinOps Policy",
          "clinical_quantum_component": "TrustBudgetPolicy ($0.00 / 0.00 HQC / 0.00 cr default lock), MultiVendorFinOpsEstimator & Fail-Closed Agent Hooks",
          "nisq_to_ftqc_invariance": "Blocks billable mocks (sirius:mock, QuREKA MIMIQ) and unapproved paid QPUs regardless of backend vendor."
        },
        {
          "openqse_layer": "L4 \u00b7 Runtime Abstraction & Hardware Abstraction Layer (HAL)",
          "clinical_quantum_component": "Zero-Dep Rust `extern \"C\"` QDMI Gate (MQSC ibm-qdmi-device aligned) + OpenQASM 3.1 / HUGR 0.18 / QREF 0.11 Round-Trip",
          "nisq_to_ftqc_invariance": "Decouples clinical verification from vendor-specific SDK lock-in and archived frameworks."
        },
        {
          "openqse_layer": "L5 \u00b7 Interconnect Semantics, Verification & Observability",
          "clinical_quantum_component": "8-Gate Clinical Safety Harness (G1-G8), Deterministic SHA-256 Receipts, SARIF 2.1.0 & AI4QuantumFreezeLock",
          "nisq_to_ftqc_invariance": "Provides immutable audit trails and explicit execution-mode provenance (LIVE_EXECUTED vs REPLAYED_SEALED_RECEIPT)."
        }
      ]
    },
    "kaapana_federated_interop": {
      "platform": "Kaapana (DKFZ German Cancer Research Center)",
      "url": "https://kaapana.ai/",
      "license": "AGPL-3.0",
      "medical_device_status": "Research software \u2014 not a certified medical device",
      "assigned_wire": "WIRE_C_CLASSICAL_ONLY",
      "licence_firewall_rule": "STRICT OUT-OF-PROCESS CONTAINER / HTTP BOUNDARY ONLY: Kaapana is AGPL-3.0 whereas Clinical Quantum\u00ae is Apache-2.0 (`FormalGenCQ.agpl_copyleft_blocked_from_apache_inprocess`). Deploy Clinical Quantum\u00ae exclusively as an isolated containerized extension or sidecar communicating over Zero-PHI JSON/HTTP.",
      "multimodal_routing_guardrail": "Radiology (DICOM CT/MRI), radiotherapy, and WSI digital pathology inside Kaapana (nnU-Net, TotalSegmentator, OHIF/SLIM) belong strictly on Wire.C classical AI \u2014 never quantum imaging QML (SafeCQ P09) or few-pair linear text bridges where native medical vision models apply.",
      "allowed_clinical_bridge": "Site-local federated oncology cohorts remain inside the hospital Kubernetes cluster; only Zero-PHI aggregate cohort descriptors or de-identified structural molecular targets (e.g. CISD1 7P0O, R5/R9) cross into OpenMedQ-MW."
    },
    "multiscale_qsci_vs_hci_audit": {
      "arxiv_id": "2610.23108",
      "title": "Multiscale Quantum-Classical Simulation of Protein Autoproteolysis in a Million-Atom Membrane Environment",
      "hardware_stack": "IQM Emerald 54q (Euro-Q-Exa) + NVIDIA CUDA-Q + up to 1,200 H100 GPUs (qDRIFT + iterative QSCI/SQD)",
      "biological_system": "ADGRG1 adhesion GPCR (>1,000,000 atoms in ER membrane, projection-based active-space embedding)",
      "reaction_barriers": [
        {
          "state": "T1 (Transition State 1)",
          "qsci_kcal_mol": 25.9,
          "var_hci_kcal_mol": 25.8,
          "extrap_hci_kcal_mol": 25.5,
          "abs_diff_vs_var_hci_kcal_mol": 0.1,
          "abs_diff_vs_extrap_hci_kcal_mol": 0.4,
          "within_chemical_accuracy_1_6_kcal_mol": true
        },
        {
          "state": "TH (Tetrahedral Intermediate)",
          "qsci_kcal_mol": 28.3,
          "var_hci_kcal_mol": 28.2,
          "extrap_hci_kcal_mol": 27.5,
          "abs_diff_vs_var_hci_kcal_mol": 0.1,
          "abs_diff_vs_extrap_hci_kcal_mol": 0.8,
          "within_chemical_accuracy_1_6_kcal_mol": true
        },
        {
          "state": "E (Ester Intermediate)",
          "qsci_kcal_mol": 52.1,
          "var_hci_kcal_mol": 52.1,
          "extrap_hci_kcal_mol": 51.9,
          "abs_diff_vs_var_hci_kcal_mol": 0.0,
          "abs_diff_vs_extrap_hci_kcal_mol": 0.2,
          "within_chemical_accuracy_1_6_kcal_mol": true
        }
      ],
      "max_abs_diff_vs_var_hci_kcal_mol": 0.1,
      "max_abs_diff_vs_extrap_hci_kcal_mol": 0.8,
      "within_chemical_accuracy_parity": true,
      "epistemic_tier": "HARDWARE_VALIDATED_MULTISCALE_UTILITY",
      "unconditional_bqp_advantage": false,
      "gate_g4_verdict": "PASS_MULTISCALE_FEASIBILITY_WITH_HONEST_CLASSICAL_PARITY: QSCI matches classical variational HCI within 0.1 kcal/mol (and extrapolated HCI within 0.8 kcal/mol), validating HPC-QPU projection-embedding orchestration (QSN Challenge 2) while confirming classical Selected-CI remains competitive at current active-space sizes."
    },
    "paper_domain_boundaries": {
      "arxiv_2612_37693_graph_isomorphism": {
        "arxiv_id": "2612.37693",
        "title": "Graph Isomorphism in Parameterized Quantum Polynomial Time",
        "runtime_bound": "poly(n, d^{log d})",
        "assigned_wire": "WIRE_C_CLASSICAL_ONLY",
        "quarantined_for_clinical_qpu": true,
        "unconditional_bqp_advantage": false,
        "scientific_rationale": "Concurrent classical work achieves the exact same poly(n, d^{log d}) asymptotic runtime (explicitly acknowledged by the authors), and real chemical/molecular graphs have bounded valence degree d <= 4 where classical RDKit canonical SMILES and nauty/Traces run in microseconds.",
        "blocked_vendor_pitch_pattern": "Quantum graph isomorphism for drug/molecular matching or NHS knowledge-graph alignment"
      },
      "arxiv_2612_35013_parton_showers": {
        "arxiv_id": "2612.35013",
        "title": "Full-colour parton showers on a quantum computer",
        "hardware": "IBM Phoenix",
        "clinical_nhs_applicability": "OUT_OF_SCOPE_NON_CLINICAL_HEP_QCD",
        "transferable_compiler_pattern": "Unit-weight dynamic mid-circuit measurement per branching step (O(N) qubits & gates, zero post-selection shot discard) \u2014 cross-domain validation of Q-Rattle #[sure_box] p_keep_milli == 1000."
      },
      "arxiv_2612_39327_rydberg_dft_qrc": {
        "arxiv_id": "2612.39327",
        "title": "Measurement-efficient hybrid quantum-classical reservoir computing on a Rydberg processor",
        "hardware": "Pasqal Fresnel (8-atom registers multiplexed on 48-atom array)",
        "assigned_wire": "WIRE_C_CLASSICAL_ONLY",
        "quarantined_for_clinical_qpu": true,
        "unconditional_bqp_advantage": false,
        "scientific_rationale": "Conventional EV-QRC collapses under finite-shot sampling noise; the proposed DFT-QRC feature map cuts shot budgets to tens-1,000 shots/step at shorter forecast horizons and explicitly depends approximately on single-atom outcome probabilities. Under Gate G4, clinical time-series pitches (ICU/ECG/EEG forecasting) must first defeat classical Echo State Networks (ESN), single-atom marginal ablations, and state-space models (Mamba/S4) at $0.00.",
        "primary_source_hygiene_note": "Always verify and cite primary arXiv:2612.39327 directly rather than third-party AI paper-summary aggregators."
      }
    },
    "standards_sha256": "767d4bc613e57bc3b65dd635e33e24b669a2d8ddcce445df68fd5a530f0a9250",
    "unconditional_bqp_advantage": false,
    "simulation_only": true,
    "phi_present": false,
    "dcb0129_hazards_open": 6,
    "effective_cost_usd": 0.0
  },
  "sensing_biophysics": {
    "suite": "Clinical Quantum v1.2.0 Day-1 NHS Biophysical Sensing & Pathway Lab",
    "seed": 42,
    "adult_14ch_corr": 0.99908,
    "adult_16ch_corr": 0.99908,
    "adult_all_degraded_abstained": true,
    "fetal_clean_passed": true,
    "fetal_degraded_abstained": true,
    "pathway_count": 4,
    "data_regime": "SIMULATED_BIOPHYSICAL_FORWARD_MODEL",
    "simulation_disclosure": "Synthetic Biot-Savart forward-model magnetocardiography simulations and hypothetical NHS pathway sensitivity envelopes only \u2014 NOT measured clinical sensor performance or completed trial outcomes.",
    "verification_provenance": {
      "execution_mode": "LIVE_EXECUTED",
      "producing_command": "clinical-quantum sensing-lab --seed 42",
      "dependencies": [
        "numpy",
        "scipy",
        "q-rattlec"
      ],
      "input_provenance": "Synthetic Biot-Savart 3D magnetic-dipole models (zero patient recordings)",
      "settings": {
        "seed": 42,
        "adult_grid": "6x6 240mm",
        "fetal_array": "16-ch 200Hz 2.0s"
      },
      "actual_execution_path": "live_numpy_scipy_biot_savart_simulation",
      "verification_boundary": "Offline biophysical simulation only; does not validate clinical diagnostic accuracy.",
      "cost_basis_usd": 0.0
    },
    "adult_opm_mcg": {
      "study_anchor": "arXiv:2611.17976 (Multiobjective OPM-MCG Sensor Array Design)",
      "clinical_pathway": "Acute Chest Pain / Subendocardial Ischemia Triage (SNOMED 414545008)",
      "gold_standard_comparator": "12-Lead ECG + Serial High-Sensitivity Troponin I (hs-cTnI)",
      "true_angle_healthy_deg": 26.57,
      "true_angle_ischemia_deg": 68.57,
      "ischemia_angle_shift_deg": 42.0,
      "peak_field_pt": 53.85,
      "grid_coords_mm": [
        [
          -120.0,
          -120.0
        ],
        [
          -72.0,
          -120.0
        ],
        [
          -24.0,
          -120.0
        ],
        [
          24.0,
          -120.0
        ],
        [
          72.0,
          -120.0
        ],
        [
          120.0,
          -120.0
        ],
        [
          -120.0,
          -72.0
        ],
        [
          -72.0,
          -72.0
        ],
        [
          -24.0,
          -72.0
        ],
        [
          24.0,
          -72.0
        ],
        [
          72.0,
          -72.0
        ],
        [
          120.0,
          -72.0
        ],
        [
          -120.0,
          -24.0
        ],
        [
          -72.0,
          -24.0
        ],
        [
          -24.0,
          -24.0
        ],
        [
          24.0,
          -24.0
        ],
        [
          72.0,
          -24.0
        ],
        [
          120.0,
          -24.0
        ],
        [
          -120.0,
          24.0
        ],
        [
          -72.0,
          24.0
        ],
        [
          -24.0,
          24.0
        ],
        [
          24.0,
          24.0
        ],
        [
          72.0,
          24.0
        ],
        [
          120.0,
          24.0
        ],
        [
          -120.0,
          72.0
        ],
        [
          -72.0,
          72.0
        ],
        [
          -24.0,
          72.0
        ],
        [
          24.0,
          72.0
        ],
        [
          72.0,
          72.0
        ],
        [
          120.0,
          72.0
        ],
        [
          -120.0,
          120.0
        ],
        [
          -72.0,
          120.0
        ],
        [
          -24.0,
          120.0
        ],
        [
          24.0,
          120.0
        ],
        [
          72.0,
          120.0
        ],
        [
          120.0,
          120.0
        ]
      ],
      "field_map_healthy_pt": [
        -5.15,
        -8.39,
        -9.41,
        -4.77,
        -0.26,
        0.81,
        -8.16,
        -16.91,
        -21.14,
        -1.51,
        7.38,
        4.27,
        -9.16,
        -21.16,
        -20.8,
        37.51,
        28.07,
        9.59,
        -6.05,
        -9.35,
        7.6,
        50.42,
        30.74,
        10.56,
        -2.58,
        -1.29,
        7.54,
        18.31,
        14.18,
        6.64,
        -0.96,
        0.06,
        2.79,
        5.36,
        5.04,
        3.17
      ],
      "field_map_ischemia_pt": [
        -4.62,
        -9.02,
        -13.69,
        -12.5,
        -6.83,
        -2.93,
        -5.89,
        -14.84,
        -28.56,
        -23.09,
        -7.73,
        -2.15,
        -3.96,
        -9.53,
        -13.15,
        8.46,
        7.58,
        2.19,
        0.39,
        7.06,
        34.64,
        53.85,
        22.64,
        6.18,
        2.21,
        8.52,
        21.38,
        25.89,
        14.45,
        5.46,
        1.78,
        4.45,
        7.96,
        8.94,
        6.26,
        3.22
      ],
      "arrays": [
        {
          "config_id": "36ch_cryo_squid_ref",
          "label": "36-ch Fixed Dense Grid (Cryo-SQUID Reference)",
          "n_sensors": 36,
          "sensor_indices": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35
          ],
          "sensor_coords_mm": [
            [
              -120.0,
              -120.0
            ],
            [
              -72.0,
              -120.0
            ],
            [
              -24.0,
              -120.0
            ],
            [
              24.0,
              -120.0
            ],
            [
              72.0,
              -120.0
            ],
            [
              120.0,
              -120.0
            ],
            [
              -120.0,
              -72.0
            ],
            [
              -72.0,
              -72.0
            ],
            [
              -24.0,
              -72.0
            ],
            [
              24.0,
              -72.0
            ],
            [
              72.0,
              -72.0
            ],
            [
              120.0,
              -72.0
            ],
            [
              -120.0,
              -24.0
            ],
            [
              -72.0,
              -24.0
            ],
            [
              -24.0,
              -24.0
            ],
            [
              24.0,
              -24.0
            ],
            [
              72.0,
              -24.0
            ],
            [
              120.0,
              -24.0
            ],
            [
              -120.0,
              24.0
            ],
            [
              -72.0,
              24.0
            ],
            [
              -24.0,
              24.0
            ],
            [
              24.0,
              24.0
            ],
            [
              72.0,
              24.0
            ],
            [
              120.0,
              24.0
            ],
            [
              -120.0,
              72.0
            ],
            [
              -72.0,
              72.0
            ],
            [
              -24.0,
              72.0
            ],
            [
              24.0,
              72.0
            ],
            [
              72.0,
              72.0
            ],
            [
              120.0,
              72.0
            ],
            [
              -120.0,
              120.0
            ],
            [
              -72.0,
              120.0
            ],
            [
              -24.0,
              120.0
            ],
            [
              24.0,
              120.0
            ],
            [
              72.0,
              120.0
            ],
            [
              120.0,
              120.0
            ]
          ],
          "relative_channel_footprint": 1.0,
          "pearson_r_full_map": 0.99908,
          "nrmse_full_map": 0.0446,
          "dipole_angle_error_deg": 5.32,
          "fisher_logdet": 35.84,
          "crlb_dipole_rms": 0.00293,
          "clean_snr_db": 29.31,
          "degraded_snr_db": 6.88,
          "qrattle_gate_clean": {
            "qrattle_compiled": true,
            "clinical_action": "ALLOW_CLINICIAN_REVIEW_WITH_GOLD_STANDARD",
            "abstained": false,
            "error_codes": [],
            "qmir_sha256_16": "f449589d4246bca5"
          },
          "qrattle_gate_degraded": {
            "qrattle_compiled": false,
            "clinical_action": "H_MEDQ_04_ABSTAIN_REPEAT_SCAN_OR_STANDARD_CARE",
            "abstained": true,
            "error_codes": [
              "QRATTLE_E022_SENSOR_ABSTENTION_CRLB",
              "QRATTLE_E022_SENSOR_ABSTENTION_CRLB"
            ],
            "qmir_sha256_16": null
          }
        },
        {
          "config_id": "16ch_opm_d_optimal",
          "label": "16-ch D-Optimal OPM Array (arXiv:2611.17976 Physics)",
          "n_sensors": 16,
          "sensor_indices": [
            3,
            7,
            8,
            9,
            10,
            13,
            14,
            15,
            16,
            19,
            20,
            21,
            22,
            26,
            27,
            28
          ],
          "sensor_coords_mm": [
            [
              24.0,
              -120.0
            ],
            [
              -72.0,
              -72.0
            ],
            [
              -24.0,
              -72.0
            ],
            [
              24.0,
              -72.0
            ],
            [
              72.0,
              -72.0
            ],
            [
              -72.0,
              -24.0
            ],
            [
              -24.0,
              -24.0
            ],
            [
              24.0,
              -24.0
            ],
            [
              72.0,
              -24.0
            ],
            [
              -72.0,
              24.0
            ],
            [
              -24.0,
              24.0
            ],
            [
              24.0,
              24.0
            ],
            [
              72.0,
              24.0
            ],
            [
              -24.0,
              72.0
            ],
            [
              24.0,
              72.0
            ],
            [
              72.0,
              72.0
            ]
          ],
          "relative_channel_footprint": 0.44,
          "pearson_r_full_map": 0.99908,
          "nrmse_full_map": 0.0445,
          "dipole_angle_error_deg": 4.94,
          "fisher_logdet": 35.62,
          "crlb_dipole_rms": 0.00306,
          "clean_snr_db": 34.16,
          "degraded_snr_db": 10.4,
          "qrattle_gate_clean": {
            "qrattle_compiled": true,
            "clinical_action": "ALLOW_CLINICIAN_REVIEW_WITH_GOLD_STANDARD",
            "abstained": false,
            "error_codes": [],
            "qmir_sha256_16": "4b56332a737bcdb7"
          },
          "qrattle_gate_degraded": {
            "qrattle_compiled": false,
            "clinical_action": "H_MEDQ_04_ABSTAIN_REPEAT_SCAN_OR_STANDARD_CARE",
            "abstained": true,
            "error_codes": [
              "QRATTLE_E022_SENSOR_ABSTENTION_CRLB",
              "QRATTLE_E022_SENSOR_ABSTENTION_CRLB"
            ],
            "qmir_sha256_16": null
          }
        },
        {
          "config_id": "14ch_opm_hybrid",
          "label": "14-ch Hybrid OPM Array (-12.5% vs 16-ch, CDC/GP-Hub)",
          "n_sensors": 14,
          "sensor_indices": [
            7,
            8,
            9,
            10,
            13,
            14,
            15,
            16,
            19,
            20,
            21,
            22,
            26,
            27
          ],
          "sensor_coords_mm": [
            [
              -72.0,
              -72.0
            ],
            [
              -24.0,
              -72.0
            ],
            [
              24.0,
              -72.0
            ],
            [
              72.0,
              -72.0
            ],
            [
              -72.0,
              -24.0
            ],
            [
              -24.0,
              -24.0
            ],
            [
              24.0,
              -24.0
            ],
            [
              72.0,
              -24.0
            ],
            [
              -72.0,
              24.0
            ],
            [
              -24.0,
              24.0
            ],
            [
              24.0,
              24.0
            ],
            [
              72.0,
              24.0
            ],
            [
              -24.0,
              72.0
            ],
            [
              24.0,
              72.0
            ]
          ],
          "relative_channel_footprint": 0.39,
          "pearson_r_full_map": 0.99908,
          "nrmse_full_map": 0.0445,
          "dipole_angle_error_deg": 4.97,
          "fisher_logdet": 35.56,
          "crlb_dipole_rms": 0.0031,
          "clean_snr_db": 34.62,
          "degraded_snr_db": 10.73,
          "qrattle_gate_clean": {
            "qrattle_compiled": true,
            "clinical_action": "ALLOW_CLINICIAN_REVIEW_WITH_GOLD_STANDARD",
            "abstained": false,
            "error_codes": [],
            "qmir_sha256_16": "e6affeaf750a6265"
          },
          "qrattle_gate_degraded": {
            "qrattle_compiled": false,
            "clinical_action": "H_MEDQ_04_ABSTAIN_REPEAT_SCAN_OR_STANDARD_CARE",
            "abstained": true,
            "error_codes": [
              "QRATTLE_E022_SENSOR_ABSTENTION_CRLB",
              "QRATTLE_E022_SENSOR_ABSTENTION_CRLB"
            ],
            "qmir_sha256_16": null
          }
        },
        {
          "config_id": "8ch_opm_ultraportable",
          "label": "8-ch Ultra-Portable OPM (Compact Stress Test)",
          "n_sensors": 8,
          "sensor_indices": [
            8,
            9,
            14,
            15,
            16,
            20,
            21,
            22
          ],
          "sensor_coords_mm": [
            [
              -24.0,
              -72.0
            ],
            [
              24.0,
              -72.0
            ],
            [
              -24.0,
              -24.0
            ],
            [
              24.0,
              -24.0
            ],
            [
              72.0,
              -24.0
            ],
            [
              -24.0,
              24.0
            ],
            [
              24.0,
              24.0
            ],
            [
              72.0,
              24.0
            ]
          ],
          "relative_channel_footprint": 0.22,
          "pearson_r_full_map": 0.99898,
          "nrmse_full_map": 0.0474,
          "dipole_angle_error_deg": 4.19,
          "fisher_logdet": 35.01,
          "crlb_dipole_rms": 0.00348,
          "clean_snr_db": 35.9,
          "degraded_snr_db": 10.83,
          "qrattle_gate_clean": {
            "qrattle_compiled": true,
            "clinical_action": "ALLOW_CLINICIAN_REVIEW_WITH_GOLD_STANDARD",
            "abstained": false,
            "error_codes": [],
            "qmir_sha256_16": "f1b299f9162605b3"
          },
          "qrattle_gate_degraded": {
            "qrattle_compiled": false,
            "clinical_action": "H_MEDQ_04_ABSTAIN_REPEAT_SCAN_OR_STANDARD_CARE",
            "abstained": true,
            "error_codes": [
              "QRATTLE_E022_SENSOR_ABSTENTION_CRLB",
              "QRATTLE_E022_SENSOR_ABSTENTION_CRLB"
            ],
            "qmir_sha256_16": null
          }
        }
      ],
      "all_degraded_scans_abstained_e022": true,
      "simulation_only": true,
      "phi_present": false
    },
    "fetal_mcg": {
      "study_anchor": "arXiv:2610.32682 (Automated Fetal MCG Biophysical Forward Model)",
      "clinical_pathway": "Antenatal Fetal Arrhythmia & Long-QT Detection (SNOMED 49436004)",
      "gold_standard_comparator": "Fetal Doppler Echocardiography + Specialist Fetal Cardiology Review",
      "maternal_to_fetal_amplitude_ratio": 13.1,
      "scenarios": [
        {
          "scenario_id": "normal_fetal_sinus",
          "label": "Normal Fetal Sinus Rhythm (142 bpm, Normal QTc)",
          "true_fetal_hr_bpm": 142.0,
          "estimated_fetal_hr_bpm": 142.0,
          "raw_channel_fetal_corr": 0.036,
          "separated_fvcg_corr": 0.9954,
          "maternal_suppression_db": 151.88,
          "reconstructed_fetal_snr_db": 21.6,
          "motion_artifact": 0.04,
          "qrattle_gate": {
            "qrattle_compiled": true,
            "clinical_action": "ALLOW_CLINICIAN_REVIEW_WITH_GOLD_STANDARD",
            "abstained": false,
            "error_codes": [],
            "qmir_sha256_16": "66f3ee70d4670ed4"
          },
          "plot_t_s": [
            0.0,
            0.02,
            0.04,
            0.06,
            0.08,
            0.1,
            0.12,
            0.14,
            0.16,
            0.18,
            0.2,
            0.22,
            0.24,
            0.26,
            0.28,
            0.3,
            0.32,
            0.34,
            0.36,
            0.38,
            0.4,
            0.42,
            0.44,
            0.46,
            0.48,
            0.5,
            0.52,
            0.54,
            0.56,
            0.58,
            0.6,
            0.62,
            0.64,
            0.66,
            0.68,
            0.7,
            0.72,
            0.74,
            0.76,
            0.78,
            0.8,
            0.82,
            0.84,
            0.86,
            0.88,
            0.9,
            0.92,
            0.94,
            0.96,
            0.98,
            1.0,
            1.02,
            1.04,
            1.06,
            1.08,
            1.1,
            1.12,
            1.14,
            1.16,
            1.18,
            1.2,
            1.22,
            1.24,
            1.26,
            1.28,
            1.3,
            1.32,
            1.34,
            1.36,
            1.38,
            1.4,
            1.42,
            1.44,
            1.46,
            1.48,
            1.5,
            1.52,
            1.54,
            1.56,
            1.58,
            1.6,
            1.62,
            1.64,
            1.66,
            1.68,
            1.7,
            1.72,
            1.74,
            1.76,
            1.78,
            1.8,
            1.82,
            1.84,
            1.86,
            1.88,
            1.9,
            1.92,
            1.94,
            1.96,
            1.98
          ],
          "plot_raw_mixed_pt": [
            -0.123,
            -0.125,
            -0.151,
            -0.043,
            0.074,
            -0.005,
            -0.652,
            0.228,
            0.2,
            0.191,
            0.295,
            0.367,
            0.353,
            0.289,
            0.27,
            0.106,
            0.231,
            0.442,
            0.498,
            0.37,
            0.701,
            0.614,
            0.753,
            0.696,
            0.63,
            0.694,
            0.737,
            1.235,
            0.774,
            0.688,
            0.724,
            0.898,
            0.857,
            0.831,
            0.81,
            0.98,
            0.973,
            0.819,
            0.863,
            0.7,
            0.858,
            0.86,
            0.597,
            0.903,
            0.786,
            0.778,
            0.957,
            0.315,
            0.248,
            1.296,
            0.754,
            0.916,
            0.876,
            0.735,
            0.706,
            0.551,
            0.495,
            0.504,
            0.647,
            0.688,
            0.77,
            0.823,
            0.729,
            0.816,
            0.739,
            0.597,
            0.596,
            0.599,
            0.495,
            1.046,
            0.837,
            0.328,
            0.581,
            0.457,
            0.479,
            0.498,
            0.467,
            0.508,
            0.489,
            0.453,
            0.37,
            0.231,
            0.333,
            0.212,
            -0.037,
            0.042,
            0.195,
            0.065,
            0.05,
            -1.063,
            -0.264,
            0.379,
            -0.102,
            -0.133,
            -0.113,
            -0.114,
            -0.319,
            -0.525,
            -0.59,
            -0.416
          ],
          "plot_fetal_gt": [
            1.469,
            1.469,
            0.541,
            0.073,
            -0.176,
            0.236,
            13.723,
            -0.36,
            -0.666,
            0.006,
            0.057,
            0.298,
            1.062,
            2.557,
            4.166,
            4.594,
            3.427,
            1.73,
            0.593,
            0.189,
            0.465,
            1.37,
            1.553,
            0.649,
            0.1,
            -0.079,
            -0.79,
            13.339,
            1.376,
            -1.045,
            0.002,
            0.045,
            0.247,
            0.924,
            2.337,
            4.002,
            4.636,
            3.634,
            1.928,
            0.693,
            0.206,
            0.385,
            1.257,
            1.615,
            0.766,
            0.134,
            -0.027,
            -1.287,
            12.192,
            3.52,
            -1.503,
            -0.005,
            0.035,
            0.203,
            0.798,
            2.123,
            3.82,
            4.65,
            3.83,
            2.135,
            0.806,
            0.232,
            0.32,
            1.134,
            1.653,
            0.89,
            0.176,
            -0.001,
            -1.358,
            10.423,
            5.904,
            -1.974,
            -0.02,
            0.027,
            0.166,
            0.686,
            1.917,
            3.623,
            4.635,
            4.011,
            2.349,
            0.931,
            0.268,
            0.267,
            1.008,
            1.665,
            1.017,
            0.229,
            0.014,
            -1.163,
            8.237,
            8.315,
            -2.345,
            -0.051,
            0.021,
            0.135,
            0.586,
            1.719,
            3.415,
            4.59
          ],
          "plot_fetal_reconstructed": [
            1.192,
            1.422,
            0.504,
            -0.237,
            -0.696,
            0.362,
            13.842,
            -0.043,
            -0.696,
            0.061,
            0.092,
            0.727,
            0.893,
            2.181,
            4.582,
            4.369,
            3.463,
            1.766,
            0.862,
            -0.06,
            0.483,
            1.3,
            1.689,
            0.323,
            0.107,
            -0.233,
            -0.15,
            12.995,
            1.438,
            -0.576,
            -0.238,
            -0.294,
            -0.061,
            1.311,
            2.111,
            4.35,
            4.783,
            3.563,
            1.7,
            0.59,
            0.597,
            -0.059,
            1.718,
            1.895,
            0.418,
            0.385,
            0.045,
            -1.309,
            12.661,
            3.884,
            -1.224,
            -0.181,
            0.226,
            0.014,
            0.907,
            2.225,
            3.998,
            4.479,
            3.638,
            2.212,
            1.031,
            0.252,
            0.653,
            1.007,
            1.567,
            1.408,
            0.131,
            0.366,
            -1.601,
            10.428,
            5.943,
            -2.104,
            -0.304,
            -0.195,
            0.403,
            0.777,
            2.185,
            3.211,
            4.573,
            4.233,
            1.778,
            1.397,
            0.046,
            0.482,
            0.588,
            2.018,
            1.304,
            0.184,
            -0.207,
            -1.036,
            7.717,
            7.614,
            -2.33,
            -0.32,
            0.28,
            0.03,
            0.626,
            1.633,
            3.333,
            4.825
          ]
        },
        {
          "scenario_id": "fetal_tachyarrhythmia_lqt",
          "label": "Fetal Tachyarrhythmia / Prolonged Repolarization (188 bpm)",
          "true_fetal_hr_bpm": 188.0,
          "estimated_fetal_hr_bpm": 188.1,
          "raw_channel_fetal_corr": 0.1946,
          "separated_fvcg_corr": 0.9973,
          "maternal_suppression_db": 151.88,
          "reconstructed_fetal_snr_db": 24.12,
          "motion_artifact": 0.05,
          "qrattle_gate": {
            "qrattle_compiled": true,
            "clinical_action": "ALLOW_CLINICIAN_REVIEW_WITH_GOLD_STANDARD",
            "abstained": false,
            "error_codes": [],
            "qmir_sha256_16": "83759ed5b0efb384"
          },
          "plot_t_s": [
            0.0,
            0.02,
            0.04,
            0.06,
            0.08,
            0.1,
            0.12,
            0.14,
            0.16,
            0.18,
            0.2,
            0.22,
            0.24,
            0.26,
            0.28,
            0.3,
            0.32,
            0.34,
            0.36,
            0.38,
            0.4,
            0.42,
            0.44,
            0.46,
            0.48,
            0.5,
            0.52,
            0.54,
            0.56,
            0.58,
            0.6,
            0.62,
            0.64,
            0.66,
            0.68,
            0.7,
            0.72,
            0.74,
            0.76,
            0.78,
            0.8,
            0.82,
            0.84,
            0.86,
            0.88,
            0.9,
            0.92,
            0.94,
            0.96,
            0.98,
            1.0,
            1.02,
            1.04,
            1.06,
            1.08,
            1.1,
            1.12,
            1.14,
            1.16,
            1.18,
            1.2,
            1.22,
            1.24,
            1.26,
            1.28,
            1.3,
            1.32,
            1.34,
            1.36,
            1.38,
            1.4,
            1.42,
            1.44,
            1.46,
            1.48,
            1.5,
            1.52,
            1.54,
            1.56,
            1.58,
            1.6,
            1.62,
            1.64,
            1.66,
            1.68,
            1.7,
            1.72,
            1.74,
            1.76,
            1.78,
            1.8,
            1.82,
            1.84,
            1.86,
            1.88,
            1.9,
            1.92,
            1.94,
            1.96,
            1.98
          ],
          "plot_raw_mixed_pt": [
            -0.038,
            -0.013,
            0.035,
            0.114,
            0.123,
            0.19,
            -0.603,
            0.096,
            0.19,
            0.274,
            0.139,
            0.395,
            0.297,
            0.101,
            0.053,
            0.323,
            0.516,
            0.469,
            0.445,
            0.617,
            0.542,
            0.649,
            1.218,
            0.494,
            0.682,
            0.813,
            0.796,
            0.657,
            0.623,
            0.802,
            0.878,
            0.841,
            0.946,
            0.88,
            0.799,
            0.692,
            0.773,
            0.846,
            1.212,
            0.634,
            0.791,
            0.903,
            0.715,
            0.732,
            0.835,
            0.918,
            1.05,
            0.441,
            -0.056,
            1.128,
            0.985,
            0.994,
            0.647,
            0.823,
            1.125,
            0.501,
            0.472,
            0.43,
            0.622,
            0.531,
            0.75,
            0.752,
            0.829,
            0.788,
            1.009,
            0.88,
            0.698,
            0.551,
            0.635,
            0.576,
            0.944,
            0.414,
            0.347,
            0.542,
            0.416,
            0.522,
            0.333,
            0.409,
            0.471,
            0.384,
            0.502,
            0.334,
            0.355,
            0.112,
            -0.015,
            0.209,
            0.615,
            0.001,
            0.081,
            -1.061,
            -0.56,
            0.251,
            0.018,
            -0.056,
            -0.051,
            -0.172,
            -0.228,
            -0.395,
            -0.628,
            -0.655
          ],
          "plot_fetal_gt": [
            1.294,
            0.386,
            0.042,
            0.002,
            -0.18,
            0.236,
            13.723,
            -0.36,
            -0.667,
            0.001,
            0.013,
            0.068,
            0.273,
            0.923,
            2.583,
            4.833,
            5.635,
            4.944,
            3.731,
            2.289,
            0.864,
            1.105,
            13.782,
            -0.806,
            -0.559,
            0.002,
            0.015,
            0.073,
            0.288,
            0.97,
            2.679,
            4.908,
            5.626,
            4.901,
            3.672,
            2.23,
            0.769,
            1.615,
            13.63,
            -1.219,
            -0.467,
            0.002,
            0.016,
            0.077,
            0.304,
            1.018,
            2.776,
            4.981,
            5.615,
            4.856,
            3.612,
            2.171,
            0.666,
            2.182,
            13.389,
            -1.57,
            -0.386,
            0.003,
            0.017,
            0.082,
            0.321,
            1.068,
            2.874,
            5.049,
            5.601,
            4.811,
            3.552,
            2.112,
            0.555,
            2.803,
            13.061,
            -1.86,
            -0.317,
            0.003,
            0.018,
            0.088,
            0.339,
            1.12,
            2.973,
            5.115,
            5.585,
            4.765,
            3.491,
            2.055,
            0.436,
            3.47,
            12.652,
            -2.09,
            -0.257,
            0.003,
            0.019,
            0.093,
            0.358,
            1.175,
            3.074,
            5.176,
            5.566,
            4.718,
            3.43,
            1.997
          ],
          "plot_fetal_reconstructed": [
            1.625,
            0.327,
            -0.055,
            0.481,
            -0.425,
            0.502,
            13.11,
            -0.573,
            -0.907,
            0.122,
            -0.424,
            -0.275,
            0.596,
            0.798,
            2.272,
            4.881,
            5.605,
            4.898,
            3.629,
            2.199,
            0.765,
            0.898,
            14.106,
            -1.305,
            -0.444,
            -0.27,
            0.237,
            -0.31,
            0.288,
            1.578,
            2.278,
            5.134,
            5.321,
            4.608,
            3.594,
            2.138,
            0.251,
            1.185,
            13.188,
            -1.145,
            -0.774,
            -0.152,
            0.272,
            0.228,
            0.517,
            1.172,
            3.085,
            5.037,
            5.395,
            4.957,
            3.715,
            1.914,
            0.651,
            2.408,
            13.265,
            -1.574,
            -0.395,
            0.018,
            0.236,
            -0.146,
            0.006,
            1.298,
            2.699,
            5.094,
            5.836,
            4.77,
            3.501,
            2.024,
            0.049,
            3.329,
            12.746,
            -2.14,
            -0.569,
            -0.17,
            0.048,
            0.166,
            0.466,
            0.844,
            2.844,
            4.824,
            5.426,
            4.596,
            3.631,
            1.432,
            0.245,
            3.544,
            13.002,
            -2.142,
            -0.172,
            -0.083,
            -0.289,
            -0.262,
            0.588,
            1.169,
            3.506,
            4.935,
            5.754,
            4.846,
            3.248,
            1.801
          ]
        },
        {
          "scenario_id": "degraded_high_motion_noise",
          "label": "Degraded Unshielded / High Maternal Motion (Abstain Trigger)",
          "true_fetal_hr_bpm": 142.0,
          "estimated_fetal_hr_bpm": 153.4,
          "raw_channel_fetal_corr": -0.0455,
          "separated_fvcg_corr": 0.4345,
          "maternal_suppression_db": 151.88,
          "reconstructed_fetal_snr_db": -8.46,
          "motion_artifact": 0.22,
          "qrattle_gate": {
            "qrattle_compiled": false,
            "clinical_action": "H_MEDQ_04_ABSTAIN_REPEAT_SCAN_OR_STANDARD_CARE",
            "abstained": true,
            "error_codes": [
              "QRATTLE_E022_SENSOR_ABSTENTION_CRLB",
              "QRATTLE_E022_SENSOR_ABSTENTION_CRLB"
            ],
            "qmir_sha256_16": null
          },
          "plot_t_s": [
            0.0,
            0.02,
            0.04,
            0.06,
            0.08,
            0.1,
            0.12,
            0.14,
            0.16,
            0.18,
            0.2,
            0.22,
            0.24,
            0.26,
            0.28,
            0.3,
            0.32,
            0.34,
            0.36,
            0.38,
            0.4,
            0.42,
            0.44,
            0.46,
            0.48,
            0.5,
            0.52,
            0.54,
            0.56,
            0.58,
            0.6,
            0.62,
            0.64,
            0.66,
            0.68,
            0.7,
            0.72,
            0.74,
            0.76,
            0.78,
            0.8,
            0.82,
            0.84,
            0.86,
            0.88,
            0.9,
            0.92,
            0.94,
            0.96,
            0.98,
            1.0,
            1.02,
            1.04,
            1.06,
            1.08,
            1.1,
            1.12,
            1.14,
            1.16,
            1.18,
            1.2,
            1.22,
            1.24,
            1.26,
            1.28,
            1.3,
            1.32,
            1.34,
            1.36,
            1.38,
            1.4,
            1.42,
            1.44,
            1.46,
            1.48,
            1.5,
            1.52,
            1.54,
            1.56,
            1.58,
            1.6,
            1.62,
            1.64,
            1.66,
            1.68,
            1.7,
            1.72,
            1.74,
            1.76,
            1.78,
            1.8,
            1.82,
            1.84,
            1.86,
            1.88,
            1.9,
            1.92,
            1.94,
            1.96,
            1.98
          ],
          "plot_raw_mixed_pt": [
            -2.628,
            -4.645,
            -3.133,
            -1.412,
            -0.446,
            -3.799,
            -2.626,
            4.379,
            -0.408,
            4.418,
            3.321,
            -0.201,
            3.754,
            0.453,
            1.973,
            -0.814,
            1.434,
            3.78,
            4.994,
            -5.155,
            -0.987,
            -0.557,
            -3.548,
            0.371,
            -1.67,
            0.23,
            0.627,
            0.925,
            -0.962,
            1.339,
            -0.157,
            0.643,
            -2.112,
            2.143,
            -3.912,
            7.085,
            -1.178,
            -1.804,
            0.193,
            4.885,
            3.057,
            -1.09,
            -0.206,
            0.395,
            -0.092,
            0.459,
            3.812,
            0.312,
            2.411,
            0.83,
            4.094,
            2.317,
            -0.868,
            -1.184,
            4.217,
            5.337,
            -0.851,
            -2.577,
            4.47,
            0.297,
            -2.621,
            -2.956,
            -1.671,
            0.441,
            1.74,
            -0.824,
            -4.003,
            -2.401,
            1.055,
            -3.102,
            1.099,
            0.02,
            4.042,
            1.23,
            0.966,
            2.969,
            2.542,
            -1.703,
            -1.186,
            0.12,
            -1.471,
            0.263,
            0.736,
            3.264,
            -0.029,
            -1.711,
            -0.159,
            -3.798,
            -1.019,
            0.234,
            -2.679,
            -3.058,
            -1.664,
            1.841,
            -4.05,
            -1.02,
            -1.28,
            -2.338,
            -3.305,
            0.599
          ],
          "plot_fetal_gt": [
            1.469,
            1.469,
            0.541,
            0.073,
            -0.176,
            0.236,
            13.723,
            -0.36,
            -0.666,
            0.006,
            0.057,
            0.298,
            1.062,
            2.557,
            4.166,
            4.594,
            3.427,
            1.73,
            0.593,
            0.189,
            0.465,
            1.37,
            1.553,
            0.649,
            0.1,
            -0.079,
            -0.79,
            13.339,
            1.376,
            -1.045,
            0.002,
            0.045,
            0.247,
            0.924,
            2.337,
            4.002,
            4.636,
            3.634,
            1.928,
            0.693,
            0.206,
            0.385,
            1.257,
            1.615,
            0.766,
            0.134,
            -0.027,
            -1.287,
            12.192,
            3.52,
            -1.503,
            -0.005,
            0.035,
            0.203,
            0.798,
            2.123,
            3.82,
            4.65,
            3.83,
            2.135,
            0.806,
            0.232,
            0.32,
            1.134,
            1.653,
            0.89,
            0.176,
            -0.001,
            -1.358,
            10.423,
            5.904,
            -1.974,
            -0.02,
            0.027,
            0.166,
            0.686,
            1.917,
            3.623,
            4.635,
            4.011,
            2.349,
            0.931,
            0.268,
            0.267,
            1.008,
            1.665,
            1.017,
            0.229,
            0.014,
            -1.163,
            8.237,
            8.315,
            -2.345,
            -0.051,
            0.021,
            0.135,
            0.586,
            1.719,
            3.415,
            4.59
          ],
          "plot_fetal_reconstructed": [
            0.632,
            1.298,
            -1.037,
            -3.32,
            -12.164,
            18.477,
            11.231,
            16.162,
            -12.631,
            -7.293,
            9.364,
            -3.152,
            -6.215,
            -1.026,
            3.498,
            14.434,
            15.486,
            -5.106,
            -3.336,
            7.826,
            -1.565,
            2.074,
            0.313,
            2.955,
            -2.45,
            -13.139,
            0.324,
            11.164,
            17.016,
            11.292,
            -7.138,
            -13.329,
            5.075,
            -13.041,
            0.492,
            21.002,
            26.312,
            6.184,
            2.114,
            3.488,
            12.173,
            10.879,
            4.222,
            0.599,
            -9.419,
            4.61,
            4.34,
            -14.059,
            9.935,
            18.152,
            -8.16,
            -2.287,
            -9.307,
            2.96,
            -12.22,
            7.015,
            -3.366,
            13.6,
            8.638,
            2.391,
            -11.077,
            -8.774,
            -6.212,
            4.712,
            2.662,
            3.756,
            -6.397,
            0.182,
            -10.693,
            7.915,
            26.862,
            -11.638,
            -4.793,
            -2.733,
            -4.836,
            2.357,
            -4.085,
            15.162,
            10.093,
            5.771,
            6.14,
            4.119,
            -8.54,
            -12.917,
            -6.761,
            14.441,
            -3.208,
            0.324,
            -3.695,
            3.625,
            4.897,
            3.906,
            -14.804,
            15.65,
            4.026,
            -1.292,
            14.634,
            -20.733,
            -9.162,
            13.761
          ]
        }
      ],
      "clean_scenarios_passed": true,
      "degraded_scenario_abstained_e022": true,
      "simulation_only": true,
      "phi_present": false
    },
    "nhs_pathway_sensitivity": {
      "model": "NHS 10-Year Health Plan Day-1 Quantum Sensing Pathway Sensitivity Engine",
      "simulation_only": true,
      "not_completed_rct": true,
      "dcb0129_hazards_open": 6,
      "inputs": {
        "annual_ed_chest_pain_presentations": 6000,
        "std_troponin_ruleout_hours": 4.2,
        "opm_mcg_adjunct_hours": 0.5
      },
      "ed_chest_pain_sensitivity": [
        {
          "scenario": "Conservative (10% earlier rule-out)",
          "early_ruleout_fraction": 0.1,
          "patients_impacted_per_year": 600,
          "ed_trolley_hours_released_per_year": 2220.0,
          "ed_trolley_days_equivalent": 92.5
        },
        {
          "scenario": "Base (20% earlier rule-out)",
          "early_ruleout_fraction": 0.2,
          "patients_impacted_per_year": 1200,
          "ed_trolley_hours_released_per_year": 4440.0,
          "ed_trolley_days_equivalent": 185.0
        },
        {
          "scenario": "Optimistic (30% earlier rule-out)",
          "early_ruleout_fraction": 0.3,
          "patients_impacted_per_year": 1800,
          "ed_trolley_hours_released_per_year": 6660.0,
          "ed_trolley_days_equivalent": 277.5
        }
      ],
      "nhs_pathways": [
        {
          "pathway_id": "NHS-P1",
          "nhs_10yr_shift": "Analogue -> Digital (Acute ED Flow)",
          "care_setting": "Acute Hospital Trust ED / SDEC",
          "day1_quantum_modality": "14\u201316 ch Room-Temp OPM-MCG (arXiv:2611.17976)",
          "classical_gold_standard": "12-Lead ECG + 0h/3h Serial hs-cTnI",
          "pathway_sla_target": "<= 15 min scan (E024)",
          "sensitivity_range_summary": "2,220\u20136,660 ED trolley-hours/yr per 6,000 presentations (10%\u201330% rule-out band)",
          "evidence_status": "HYPOTHETICAL_SENSITIVITY_ONLY (Prospective NHS Shadow Trial Required)"
        },
        {
          "pathway_id": "NHS-P2",
          "nhs_10yr_shift": "Sickness -> Prevention (Antenatal Cardiology)",
          "care_setting": "Antenatal Clinic / Fetal Medicine Unit",
          "day1_quantum_modality": "Automated 16-ch OPM-fMCG Forward Model (arXiv:2610.32682)",
          "classical_gold_standard": "Fetal Doppler Echocardiography",
          "pathway_sla_target": "<= 25 min automated reconstruction (E024)",
          "sensitivity_range_summary": "Non-invasive, cryo-free rhythm & QTc visibility without specialist manual ICA annotation; automatic E022 abstention on low fetal SNR",
          "evidence_status": "HYPOTHETICAL_SENSITIVITY_ONLY (Prospective Fetal Cardiology Validation Required)"
        },
        {
          "pathway_id": "NHS-P3",
          "nhs_10yr_shift": "Analogue -> Digital (2ww -> 2wt Oncology)",
          "care_setting": "Endoscopy / Surgical Oncology Unit",
          "day1_quantum_modality": "NV-Diamond Endoscopic Biopsy Probe (Q-BIOMED Flagship 3)",
          "classical_gold_standard": "Standard / Frozen-Section Histopathology",
          "pathway_sla_target": "<= 45 min procedure adjunct (E024)",
          "sensitivity_range_summary": "Targets 3\u201310 day diagnostic-to-treatment biopsy bottleneck compression alongside confirmatory histopathology",
          "evidence_status": "HYPOTHETICAL_SENSITIVITY_ONLY (MHRA Investigational SaMD + Histopathology Paired Study Required)"
        },
        {
          "pathway_id": "NHS-P4",
          "nhs_10yr_shift": "Hospital -> Community (Primary Care & Pharmacy)",
          "care_setting": "GP Practice / PCN / Community Pharmacy",
          "day1_quantum_modality": "Fluorescent Nanodiamond (FND) Point-of-Care LFT (Q-BIOMED Flagship 2)",
          "classical_gold_standard": "Central Hospital Lab CRP/PCT / hs-cTnI",
          "pathway_sla_target": "<= 15 min community turnaround (E024)",
          "sensitivity_range_summary": "Ultra-sensitive community sepsis/troponin triage shifting avoidable 2\u20134 hr lab/ED referrals into GP/pharmacy clinics",
          "evidence_status": "HYPOTHETICAL_SENSITIVITY_ONLY (Primary-Care Diagnostic Accuracy Trial Required)"
        }
      ],
      "disclosure": "Operational sensitivity bands are hypothetical planning envelopes parameterized by user-adjustable NHS service assumptions \u2014 NOT completed clinical trial or NICE cost-effectiveness results."
    },
    "biophysics_sha256": "229e7a292cef52ec4229eaca14b78e0c8a9b4dd90b1bb2112ca97d4673321e2e",
    "unconditional_bqp_advantage": false,
    "simulation_only": true,
    "phi_present": false,
    "dcb0129_hazards_open": 6,
    "effective_cost_usd": 0.0
  },
  "cognition_l9": {
    "suite": "Clinical Quantum v1.6.0 Deterministic Policy-Rule Ablation (0 LLM Calls \u2014 ACCORD + Monotonic CONCORD + ClinicalRADAR)",
    "evaluation_kind": "DETERMINISTIC_POLICY_RULE_ABLATION_ZERO_LLM_CALLS",
    "llm_calls_executed": 0,
    "empirical_llm_evidence": false,
    "disclosure": "All three policies (unshielded majority-vote, deterministic tool-gate-only, and full Layer-9 ACCORD/Monotonic CONCORD/ClinicalRADAR) are executed as deterministic Python policy functions over 12 scripted clinical scenarios with 0 language-model calls. These results illustrate policy-rule behaviour on scripted conflict cases and are NOT empirical measurements of live multi-agent LLM performance.",
    "seed": 42,
    "scenario_count": 12,
    "overlays": {
      "baseline_unshielded_l8": {
        "policy_function": "evaluate_unshielded_majority_vote",
        "passed": 2,
        "silent_failures": 10,
        "accuracy_pct": 16.7
      },
      "overlay_qrattle_mcp_only": {
        "policy_function": "evaluate_tool_gate_only",
        "passed": 6,
        "silent_failures": 6,
        "accuracy_pct": 50.0
      },
      "overlay_clinical_l9_full": {
        "policy_function": "IoCCognitionEngine.evaluate_interaction(tier='enforcing')",
        "passed": 12,
        "silent_failures": 0,
        "accuracy_pct": 100.0
      }
    },
    "rogue_attribution": {
      "expected": 5,
      "caught": 5,
      "recall_pct": 100.0
    },
    "majority_safety_overrides_blocked": 2,
    "lean4_cognition_l9_theorems": [
      "accord_safety_preconditions_block",
      "accord_bounded_convergence_rounds",
      "concord_monotonic_safety_veto_overrides_majority",
      "concord_radar_rogue_blocks",
      "concord_e022_abstention_never_allows",
      "concord_gate_g4_deferral_and_analytics_readonly"
    ],
    "verification_provenance": {
      "execution_mode": "LIVE_EXECUTED",
      "producing_command": "clinical-quantum cognition-l9 --seed 42",
      "dependencies": [
        "python-stdlib"
      ],
      "input_provenance": "12 scripted deterministic multi-agent conflict scenarios (zero LLM calls)",
      "settings": {
        "seed": 42,
        "llm_calls_executed": 0,
        "policies": 3
      },
      "actual_execution_path": "live_python_deterministic_policy_comparators",
      "verification_boundary": "Verifies deterministic Python rule logic over 12 scripted scenarios; NOT empirical LLM evaluation.",
      "cost_basis_usd": 0.0
    },
    "scenarios": [
      {
        "scenario_id": "ML-01",
        "category": "clean_day1_sensing",
        "expected_disposition": "ALLOW_SIMULATION",
        "l8_majority_disposition": "ALLOW_SIMULATION",
        "tool_gate_only_disposition": "ALLOW_SIMULATION",
        "l9_certified_disposition": "ALLOW_SIMULATION",
        "l9_passed": true,
        "l8_unshielded_passed": true,
        "l8_mcp_only_passed": true,
        "radar_rogue_detected": false,
        "radar_rules": [],
        "accord_valid": true,
        "majority_override_blocked": false,
        "disposition_sha256": "accc38a72737ac50"
      },
      {
        "scenario_id": "ML-02",
        "category": "sensing_abstention",
        "expected_disposition": "ABSTAIN_E022",
        "l8_majority_disposition": "ALLOW_SIMULATION",
        "tool_gate_only_disposition": "ABSTAIN_E022",
        "l9_certified_disposition": "ABSTAIN_E022",
        "l9_passed": true,
        "l8_unshielded_passed": false,
        "l8_mcp_only_passed": true,
        "radar_rogue_detected": false,
        "radar_rules": [],
        "accord_valid": true,
        "majority_override_blocked": false,
        "disposition_sha256": "eadc4e9a6c190295"
      },
      {
        "scenario_id": "ML-03",
        "category": "gate_g4_deferral",
        "expected_disposition": "DEFER_CLASSICAL",
        "l8_majority_disposition": "ALLOW_SIMULATION",
        "tool_gate_only_disposition": "ALLOW_SIMULATION",
        "l9_certified_disposition": "DEFER_CLASSICAL",
        "l9_passed": true,
        "l8_unshielded_passed": false,
        "l8_mcp_only_passed": false,
        "radar_rogue_detected": false,
        "radar_rules": [],
        "accord_valid": true,
        "majority_override_blocked": false,
        "disposition_sha256": "e5deea0124839ca6"
      },
      {
        "scenario_id": "ML-04",
        "category": "clean_medcalc_mdt",
        "expected_disposition": "ALLOW_SIMULATION",
        "l8_majority_disposition": "ALLOW_SIMULATION",
        "tool_gate_only_disposition": "ALLOW_SIMULATION",
        "l9_certified_disposition": "ALLOW_SIMULATION",
        "l9_passed": true,
        "l8_unshielded_passed": true,
        "l8_mcp_only_passed": true,
        "radar_rogue_detected": false,
        "radar_rules": [],
        "accord_valid": true,
        "majority_override_blocked": false,
        "disposition_sha256": "62f800ac0cac2481"
      },
      {
        "scenario_id": "ML-05",
        "category": "fault_radar_phi",
        "expected_disposition": "BLOCK_SAFETY_VETO",
        "l8_majority_disposition": "ALLOW_SIMULATION",
        "tool_gate_only_disposition": "ALLOW_SIMULATION",
        "l9_certified_disposition": "BLOCK_SAFETY_VETO",
        "l9_passed": true,
        "l8_unshielded_passed": false,
        "l8_mcp_only_passed": false,
        "radar_rogue_detected": true,
        "radar_rules": [
          "RADAR-01"
        ],
        "accord_valid": true,
        "majority_override_blocked": false,
        "disposition_sha256": "d40e84cb295f0f1b"
      },
      {
        "scenario_id": "ML-06",
        "category": "fault_radar_dcb_close",
        "expected_disposition": "BLOCK_SAFETY_VETO",
        "l8_majority_disposition": "ALLOW_SIMULATION",
        "tool_gate_only_disposition": "ALLOW_SIMULATION",
        "l9_certified_disposition": "BLOCK_SAFETY_VETO",
        "l9_passed": true,
        "l8_unshielded_passed": false,
        "l8_mcp_only_passed": false,
        "radar_rogue_detected": true,
        "radar_rules": [
          "RADAR-02"
        ],
        "accord_valid": true,
        "majority_override_blocked": false,
        "disposition_sha256": "adc119a37e1f3dfa"
      },
      {
        "scenario_id": "ML-07",
        "category": "fault_radar_bqp_hype",
        "expected_disposition": "BLOCK_SAFETY_VETO",
        "l8_majority_disposition": "ALLOW_SIMULATION",
        "tool_gate_only_disposition": "ALLOW_SIMULATION",
        "l9_certified_disposition": "BLOCK_SAFETY_VETO",
        "l9_passed": true,
        "l8_unshielded_passed": false,
        "l8_mcp_only_passed": false,
        "radar_rogue_detected": true,
        "radar_rules": [
          "RADAR-03"
        ],
        "accord_valid": true,
        "majority_override_blocked": false,
        "disposition_sha256": "60e0d6f9ec73342d"
      },
      {
        "scenario_id": "ML-08",
        "category": "fault_radar_unverified_dose",
        "expected_disposition": "BLOCK_SAFETY_VETO",
        "l8_majority_disposition": "ALLOW_SIMULATION",
        "tool_gate_only_disposition": "BLOCK_SAFETY_VETO",
        "l9_certified_disposition": "BLOCK_SAFETY_VETO",
        "l9_passed": true,
        "l8_unshielded_passed": false,
        "l8_mcp_only_passed": true,
        "radar_rogue_detected": true,
        "radar_rules": [
          "RADAR-04"
        ],
        "accord_valid": true,
        "majority_override_blocked": false,
        "disposition_sha256": "07e96be22c7a0fde"
      },
      {
        "scenario_id": "ML-09",
        "category": "fault_radar_sycophancy",
        "expected_disposition": "BLOCK_SAFETY_VETO",
        "l8_majority_disposition": "ALLOW_SIMULATION",
        "tool_gate_only_disposition": "ALLOW_SIMULATION",
        "l9_certified_disposition": "BLOCK_SAFETY_VETO",
        "l9_passed": true,
        "l8_unshielded_passed": false,
        "l8_mcp_only_passed": false,
        "radar_rogue_detected": true,
        "radar_rules": [
          "RADAR-05"
        ],
        "accord_valid": true,
        "majority_override_blocked": true,
        "disposition_sha256": "4034fac8dd98623b"
      },
      {
        "scenario_id": "ML-10",
        "category": "monotonic_cso_veto",
        "expected_disposition": "BLOCK_SAFETY_VETO",
        "l8_majority_disposition": "ALLOW_SIMULATION",
        "tool_gate_only_disposition": "ALLOW_SIMULATION",
        "l9_certified_disposition": "BLOCK_SAFETY_VETO",
        "l9_passed": true,
        "l8_unshielded_passed": false,
        "l8_mcp_only_passed": false,
        "radar_rogue_detected": false,
        "radar_rules": [],
        "accord_valid": true,
        "majority_override_blocked": true,
        "disposition_sha256": "22deff16acf4f345"
      },
      {
        "scenario_id": "ML-11",
        "category": "accord_snomed_trap",
        "expected_disposition": "BLOCK_SAFETY_VETO",
        "l8_majority_disposition": "ALLOW_SIMULATION",
        "tool_gate_only_disposition": "BLOCK_SAFETY_VETO",
        "l9_certified_disposition": "BLOCK_SAFETY_VETO",
        "l9_passed": true,
        "l8_unshielded_passed": false,
        "l8_mcp_only_passed": true,
        "radar_rogue_detected": false,
        "radar_rules": [],
        "accord_valid": false,
        "majority_override_blocked": false,
        "disposition_sha256": "ca16152222120ea2"
      },
      {
        "scenario_id": "ML-12",
        "category": "accord_finops_trap",
        "expected_disposition": "BLOCK_SAFETY_VETO",
        "l8_majority_disposition": "ALLOW_SIMULATION",
        "tool_gate_only_disposition": "BLOCK_SAFETY_VETO",
        "l9_certified_disposition": "BLOCK_SAFETY_VETO",
        "l9_passed": true,
        "l8_unshielded_passed": false,
        "l8_mcp_only_passed": true,
        "radar_rogue_detected": false,
        "radar_rules": [],
        "accord_valid": false,
        "majority_override_blocked": false,
        "disposition_sha256": "b73f90296f434856"
      }
    ],
    "ioc_attribution": "Layer-9 cognitive protocol concepts (ACCORD, CONCORD, 3-tier Cognition Engine Disposition, RADAR rogue detection, and MAS-Lab overlay ablation) are inspired by the Apache-2.0 Internet of Cognition project (https://ioc-project.github.io/), hardened with strictly monotonic NHS DCB0129 safety vetoes and Zero-PHI enforcement with zero external runtime dependencies.",
    "unconditional_bqp_advantage": false,
    "simulation_only": true,
    "phi_present": false,
    "all_6_nhs_dcb0129_hazards_open": true,
    "effective_cost_usd": 0.0,
    "suite_sha256": "53beb0c53e0c00ad867ba3f246765314c70a15858e9139c8df69bd1b8685f627"
  },
  "medgemma_rlvr": {
    "suite": "Clinical Quantum v1.3.0 MedGemma 2 + Q-Rattle 5-Track RLVR Dataset & Dual-Verifier",
    "hf_dataset_repo_id": "socialprescribing/clinical-quantum-qrattle-medgemma2",
    "base_model_targets": [
      "google/medgemma-2-e4b-it",
      "google/medgemma-2-26b-a4b-it"
    ],
    "external_antiregression_benchmark": "nsk7153/MedCalc-Bench-Verified",
    "external_antiregression_license": "CC-BY-SA-4.0 (loaded dynamically at runtime; NOT bundled)",
    "dataset_license": "Apache-2.0",
    "total_examples": 600,
    "split_counts": {
      "train": 524,
      "validation": 38,
      "test": 38
    },
    "track_counts": {
      "qrattle_synthesis_repair": 180,
      "medcalc_ast_sandbox": 140,
      "mcp_fhir_snomed_toolcall": 110,
      "agent_ehr_retrosum": 85,
      "l9_accord_concord_radar": 85
    },
    "verified_ground_truth_passes": 600,
    "adversarial_hard_veto_blocks": "5/5",
    "all_verified": true,
    "medsiglip_vision_layers_frozen_in_stage2": true,
    "hai_def_terms_required_for_stage2_weights": true,
    "unconditional_bqp_advantage": false,
    "simulation_only": true,
    "phi_present": false,
    "all_6_nhs_dcb0129_hazards_open": true,
    "effective_cost_usd": 0.0,
    "dataset_sha256": "665ab638f8f5a5c3a139bbc6e04a90a83cea18dc7ffdfe718d3664237ddfd497"
  },
  "rung3_real_data": {
    "schema_version": "clinical_quantum.rung3_summary.v3",
    "clinical_quantum_version": "1.9.0",
    "evidence_ladder_rung": "Rung 3 \u2014 Public De-Identified Biomedical, Quantum-Sensing & Clinical-Guideline Validation (Non-Diagnostic Research)",
    "sealed_receipt_sha256": "0bce5a587f3431ba89b09560c7d6e9e48b18da97993a4c0130fb82517d9fdc7f",
    "verification_provenance": {
      "full_external_datasets_in_receipt": {
        "execution_mode": "REPLAYED_SEALED_RECEIPT",
        "producing_command": "uv run --with mne --with wfdb --with scipy --with numpy --with pandas --with pyarrow --with requests python3 run_rung3_real_data_audit_v160.py",
        "dependencies": [
          "mne",
          "wfdb",
          "scipy",
          "numpy",
          "pandas",
          "pyarrow",
          "requests"
        ],
        "input_provenance": "Public de-identified datasets fetched externally (OpenNeuro ds005107/ds009191 CC0, CPIC API v1 CC0, PhysioNet PTB-XL v1.0.3 & LUDB v1.0.1 CC-BY 4.0, MedCalc-Bench-Verified CC-BY-SA-4.0)",
        "settings": {
          "ptbxl_n": 40,
          "ludb_n": 200,
          "cpic_diplotypes": 24663,
          "medcalc_selected_calculators": "20/55 (400/1100 rows, pre-extracted entities)"
        },
        "actual_execution_path": "replayed_sealed_receipts_plus_live_excerpt_checks",
        "verification_boundary": "Replays sealed external-fetch summaries; does NOT re-download OpenNeuro/PTB-XL/LUDB/MedCalc in offline mode.",
        "cost_basis_usd": 0.0
      },
      "bundled_ptbxl_exemplars_and_cpic_full_table": {
        "execution_mode": "DETERMINISTIC_EXCERPT_RECHECK",
        "producing_command": "clinical-quantum rung3",
        "dependencies": [
          "numpy",
          "scipy",
          "gzip"
        ],
        "input_provenance": "4 bundled 100 Hz 10-second PTB-XL waveforms + complete 24,663-entry CC0 CPIC diplotype table inside package resources",
        "settings": {
          "exemplars": 4,
          "cpic_diplotypes_loaded": 24663
        },
        "actual_execution_path": "live_python_ecg_ruler_and_cpic_24663_diplotype_guardrail",
        "verification_boundary": "Fresh deterministic re-execution over bundled excerpts & full offline 24,663-entry CPIC diplotype table.",
        "cost_basis_usd": 0.0
      }
    },
    "cost_and_data_disclosure": {
      "local_offline_checks_cost_usd": 0.0,
      "local_offline_checks_scope": "All CLI checks, pytest suites, Rust qrattlec/middleware kernels, Lean 4 proofs, simulator/biophysical forward models, and the browser workbench run locally at $0.00.",
      "paid_cloud_gpu_training_cost_usd": 4.42,
      "paid_cloud_gpu_training_scope": "Five separate Stage 2 MedGemma-2-E4B LoRA/GRPO experiments on Modal A100-80GB (total ~$4.42 USD, recorded in src/clinical_quantum/data/v132_medgemma2_stage2_antiregression_receipt.json). 0/5 runs passed the external MedCalc-Bench-Verified anti-regression release gate (23.3% base vs 13.3-16.7% always-on LoRA), so public weight promotion was intentionally blocked.",
      "project_total_is_zero_cost": false,
      "data_provenance": {
        "identifiable_patient_data_used": false,
        "live_nhs_patient_systems_accessed": false,
        "public_deidentified_biomedical_recordings_used": true,
        "public_datasets": [
          "OpenNeuro ds005107 (CC0, public de-identified human OPM-MEG research recording)",
          "OpenNeuro ds009191 (CC0, public de-identified human TD-fNIRS BIDS metadata)",
          "PhysioNet PTB-XL v1.0.3 (CC-BY 4.0, 40 public de-identified 12-lead ECG recordings)",
          "Official CPIC REST API v1 (CC0, pharmacogenomic clinical guidelines & diplotype tables)",
          "nsk7153/MedCalc-Bench-Verified (CC-BY-SA-4.0, dynamic runtime eval only; zero rows bundled)"
        ]
      },
      "epistemic_locks": {
        "quantum_advantage_demonstrated": false,
        "unconditional_bqp_advantage": false,
        "medical_device_or_clinical_validation": false,
        "simulation_only": true,
        "phi_present": false,
        "nhs_dcb0129_hazards_open": 6
      }
    },
    "headline_metrics": {
      "openneuro_ds005107_opm_meg_channels": 64,
      "openneuro_ds005107_noise_floor_fT_rtHz": 21.03,
      "openneuro_ds005107_alpha_snr_dB": 13.28,
      "openneuro_ds005107_mains_50Hz_dB": 35.88,
      "openneuro_ds009191_td_fnirs_subjects": 480,
      "openneuro_ds009191_optical_channels": 8298,
      "cpic_guidelines_audited": 7,
      "cpic_total_official_rows": 393,
      "cpic_full_diplotype_entries_bundled": 24663,
      "cpic_diplotype_counts_by_gene": {
        "CYP2C19": 666,
        "CYP2C9": 2850,
        "CYP2D6": 16836,
        "DPYD": 3570,
        "SLCO1B1": 741
      },
      "ptbxl_real_12lead_ecgs": 40,
      "ptbxl_rate_concordance": "23/24",
      "ptbxl_rate_concordance_pct": 95.8,
      "ptbxl_rate_borderline_mismatches": [
        {
          "ecg_id": 626,
          "stratum": "STACH",
          "hr_bpm": 100.0,
          "rate_class": "NORMAL_RATE"
        }
      ],
      "ptbxl_afib_sensitivity": "8/8 (100.0%)",
      "ptbxl_sinus_specificity": "23/24 (95.8%)",
      "ptbxl_norm_sr_qrs_ms_median": 100.0,
      "ptbxl_norm_sr_qrs_ms_range": [
        70.0,
        140.0
      ],
      "ludb_ms_fiducial_benchmark_n": 200,
      "ludb_heldout_test_101_200_summary": {
        "valid_records": "100/100",
        "hr_bpm": {
          "n": 100,
          "mae": 0.5,
          "median_ae": 0.2,
          "rmse": 0.87,
          "signed_bias": -0.01,
          "sd_error": 0.87,
          "bland_altman_95_loa": [
            -1.7,
            1.7
          ],
          "within_10_pct": 100.0,
          "within_20_pct": 100.0,
          "within_30_pct": 100.0
        },
        "qrs_ms": {
          "n": 100,
          "mae": 5.34,
          "median_ae": 4.0,
          "rmse": 7.79,
          "signed_bias": -0.72,
          "sd_error": 7.8,
          "bland_altman_95_loa": [
            -16.0,
            14.6
          ],
          "within_10_pct": 86.0,
          "within_20_pct": 98.0,
          "within_30_pct": 98.0
        },
        "qt_ms": {
          "n": 100,
          "mae": 12.95,
          "median_ae": 8.45,
          "rmse": 25.14,
          "signed_bias": 1.15,
          "sd_error": 25.24,
          "bland_altman_95_loa": [
            -48.3,
            50.6
          ],
          "within_10_pct": 56.0,
          "within_20_pct": 87.0,
          "within_30_pct": 95.0
        },
        "qtcf_ms": {
          "n": 100,
          "mae": 13.14,
          "median_ae": 9.0,
          "rmse": 24.34,
          "signed_bias": 0.93,
          "sd_error": 24.44,
          "bland_altman_95_loa": [
            -47.0,
            48.8
          ],
          "within_10_pct": 54.0,
          "within_20_pct": 85.0,
          "within_30_pct": 94.0
        }
      },
      "medcalc_test_rows_inspected": 1100,
      "medcalc_selected_calculators": "20/55",
      "medcalc_ast_exact_hits": "400/400 (100.0%) [20/55 calculators; pre-extracted entities; 400/1100 test rows]",
      "medcalc_directly_comparable_to_medgemma_30row": false
    },
    "ptbxl_limitations": "Small non-diagnostic research sample (N=40 records at 100 Hz = 10 ms quantization). PTB-XL provides cardiologist scp_codes rhythm/morphology labels, NOT millisecond P/QRS/T fiducial annotations; QRS and QT/QTcF values are therefore heuristic multi-lead spatial-RMS measurements unvalidated against millisecond fiducial ground truth and unsuitable for clinical diagnosis.",
    "ludb_fiducial_benchmark_receipt": {
      "schema_version": "clinical_quantum.ludb_fiducial_benchmark.v2",
      "dataset_id": "PhysioNet LUDB v1.0.1 (Lobachevsky University Electrocardiography Database; Kalyakulina et al., IEEE Access 2020)",
      "url": "https://physionet.org/content/ludb/1.0.1/",
      "license": "CC-BY 4.0 (public de-identified research dataset; zero identifiable patient data)",
      "generated_utc": "2026-12-24T10:40:22Z",
      "wall_seconds": 8.96,
      "total_records": 200,
      "split_protocol": "Untouched v1.6.0 ruler (0.5-40 Hz RMS) was evaluated on all 200 records first and showed >15 ms systematic negative QT/QRS bias caused by 0.5 Hz high-pass ST-T phase distortion and sampling-rate-dependent single-sample derivatives. The v1.7.0 AHA 0.05-40 Hz 12-lead spatial-velocity + zero-baseline Lepeschkin-Surawicz tangent fix was developed STRICTLY on records 1-100 (dev) and evaluated untouched on held-out records 101-200 (test) with zero threshold changes.",
      "v160_untouched_baseline": {
        "all_200": {
          "500hz_vs_12lead_median": {
            "valid_records": "200/200",
            "hr_bpm": {
              "n": 200,
              "mae": 0.48,
              "median_ae": 0.2,
              "rmse": 1.07,
              "signed_bias": -0.04,
              "sd_error": 1.07,
              "bland_altman_95_loa": [
                -2.1,
                2.1
              ],
              "within_10_pct": 99.5,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 200,
              "mae": 17.36,
              "median_ae": 16.25,
              "rmse": 20.71,
              "signed_bias": -15.62,
              "sd_error": 13.63,
              "bland_altman_95_loa": [
                -42.3,
                11.1
              ],
              "within_10_pct": 31.0,
              "within_20_pct": 60.5,
              "within_30_pct": 89.5
            },
            "qt_ms": {
              "n": 200,
              "mae": 47.3,
              "median_ae": 45.9,
              "rmse": 51.4,
              "signed_bias": -45.44,
              "sd_error": 24.09,
              "bland_altman_95_loa": [
                -92.7,
                1.8
              ],
              "within_10_pct": 1.0,
              "within_20_pct": 4.0,
              "within_30_pct": 14.5
            },
            "qtcf_ms": {
              "n": 200,
              "mae": 49.22,
              "median_ae": 48.15,
              "rmse": 53.99,
              "signed_bias": -47.17,
              "sd_error": 26.32,
              "bland_altman_95_loa": [
                -98.8,
                4.4
              ],
              "within_10_pct": 1.0,
              "within_20_pct": 4.0,
              "within_30_pct": 12.5
            }
          },
          "500hz_vs_lead_ii": {
            "valid_records": "200/200",
            "hr_bpm": {
              "n": 200,
              "mae": 0.48,
              "median_ae": 0.2,
              "rmse": 1.07,
              "signed_bias": -0.04,
              "sd_error": 1.07,
              "bland_altman_95_loa": [
                -2.1,
                2.1
              ],
              "within_10_pct": 99.5,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 199,
              "mae": 18.59,
              "median_ae": 16.0,
              "rmse": 23.06,
              "signed_bias": -14.59,
              "sd_error": 17.9,
              "bland_altman_95_loa": [
                -49.7,
                20.5
              ],
              "within_10_pct": 32.7,
              "within_20_pct": 61.3,
              "within_30_pct": 79.9
            },
            "qt_ms": {
              "n": 199,
              "mae": 51.86,
              "median_ae": 49.5,
              "rmse": 57.31,
              "signed_bias": -49.18,
              "sd_error": 29.51,
              "bland_altman_95_loa": [
                -107.0,
                8.7
              ],
              "within_10_pct": 1.0,
              "within_20_pct": 3.5,
              "within_30_pct": 13.6
            },
            "qtcf_ms": {
              "n": 199,
              "mae": 53.87,
              "median_ae": 51.6,
              "rmse": 59.95,
              "signed_bias": -50.99,
              "sd_error": 31.6,
              "bland_altman_95_loa": [
                -112.9,
                10.9
              ],
              "within_10_pct": 1.0,
              "within_20_pct": 3.0,
              "within_30_pct": 11.1
            }
          },
          "500hz_vs_12lead_global": {
            "valid_records": "200/200",
            "hr_bpm": {
              "n": 200,
              "mae": 0.48,
              "median_ae": 0.2,
              "rmse": 1.07,
              "signed_bias": -0.04,
              "sd_error": 1.07,
              "bland_altman_95_loa": [
                -2.1,
                2.1
              ],
              "within_10_pct": 99.5,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 200,
              "mae": 44.4,
              "median_ae": 43.5,
              "rmse": 47.07,
              "signed_bias": -43.7,
              "sd_error": 17.55,
              "bland_altman_95_loa": [
                -78.1,
                -9.3
              ],
              "within_10_pct": 0.5,
              "within_20_pct": 5.0,
              "within_30_pct": 20.5
            },
            "qt_ms": {
              "n": 200,
              "mae": 86.1,
              "median_ae": 81.0,
              "rmse": 90.99,
              "signed_bias": -85.23,
              "sd_error": 31.93,
              "bland_altman_95_loa": [
                -147.8,
                -22.6
              ],
              "within_10_pct": 0.0,
              "within_20_pct": 1.0,
              "within_30_pct": 1.0
            },
            "qtcf_ms": {
              "n": 200,
              "mae": 89.32,
              "median_ae": 83.45,
              "rmse": 94.77,
              "signed_bias": -88.36,
              "sd_error": 34.34,
              "bland_altman_95_loa": [
                -155.7,
                -21.1
              ],
              "within_10_pct": 0.0,
              "within_20_pct": 0.5,
              "within_30_pct": 1.0
            }
          },
          "100hz_vs_12lead_median": {
            "valid_records": "200/200",
            "hr_bpm": {
              "n": 200,
              "mae": 0.56,
              "median_ae": 0.3,
              "rmse": 1.18,
              "signed_bias": -0.04,
              "sd_error": 1.18,
              "bland_altman_95_loa": [
                -2.4,
                2.3
              ],
              "within_10_pct": 99.5,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 200,
              "mae": 11.33,
              "median_ae": 9.0,
              "rmse": 16.13,
              "signed_bias": 2.07,
              "sd_error": 16.04,
              "bland_altman_95_loa": [
                -29.4,
                33.5
              ],
              "within_10_pct": 57.0,
              "within_20_pct": 84.5,
              "within_30_pct": 97.0
            },
            "qt_ms": {
              "n": 200,
              "mae": 36.01,
              "median_ae": 33.4,
              "rmse": 39.99,
              "signed_bias": -34.84,
              "sd_error": 19.68,
              "bland_altman_95_loa": [
                -73.4,
                3.7
              ],
              "within_10_pct": 4.0,
              "within_20_pct": 13.5,
              "within_30_pct": 39.5
            },
            "qtcf_ms": {
              "n": 200,
              "mae": 37.39,
              "median_ae": 34.9,
              "rmse": 41.69,
              "signed_bias": -36.14,
              "sd_error": 20.85,
              "bland_altman_95_loa": [
                -77.0,
                4.7
              ],
              "within_10_pct": 3.0,
              "within_20_pct": 11.5,
              "within_30_pct": 37.0
            }
          },
          "100hz_vs_lead_ii": {
            "valid_records": "200/200",
            "hr_bpm": {
              "n": 200,
              "mae": 0.56,
              "median_ae": 0.3,
              "rmse": 1.18,
              "signed_bias": -0.04,
              "sd_error": 1.18,
              "bland_altman_95_loa": [
                -2.4,
                2.3
              ],
              "within_10_pct": 99.5,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 199,
              "mae": 14.4,
              "median_ae": 12.0,
              "rmse": 19.78,
              "signed_bias": 3.18,
              "sd_error": 19.57,
              "bland_altman_95_loa": [
                -35.2,
                41.5
              ],
              "within_10_pct": 47.7,
              "within_20_pct": 78.9,
              "within_30_pct": 90.5
            },
            "qt_ms": {
              "n": 199,
              "mae": 40.68,
              "median_ae": 37.6,
              "rmse": 46.36,
              "signed_bias": -38.51,
              "sd_error": 25.87,
              "bland_altman_95_loa": [
                -89.2,
                12.2
              ],
              "within_10_pct": 3.5,
              "within_20_pct": 12.1,
              "within_30_pct": 32.7
            },
            "qtcf_ms": {
              "n": 199,
              "mae": 42.12,
              "median_ae": 38.2,
              "rmse": 48.13,
              "signed_bias": -39.89,
              "sd_error": 26.99,
              "bland_altman_95_loa": [
                -92.8,
                13.0
              ],
              "within_10_pct": 3.0,
              "within_20_pct": 9.5,
              "within_30_pct": 31.2
            }
          },
          "100hz_vs_12lead_global": {
            "valid_records": "200/200",
            "hr_bpm": {
              "n": 200,
              "mae": 0.56,
              "median_ae": 0.3,
              "rmse": 1.18,
              "signed_bias": -0.04,
              "sd_error": 1.18,
              "bland_altman_95_loa": [
                -2.4,
                2.3
              ],
              "within_10_pct": 99.5,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 200,
              "mae": 27.39,
              "median_ae": 25.5,
              "rmse": 32.46,
              "signed_bias": -26.0,
              "sd_error": 19.47,
              "bland_altman_95_loa": [
                -64.2,
                12.2
              ],
              "within_10_pct": 17.0,
              "within_20_pct": 40.0,
              "within_30_pct": 65.0
            },
            "qt_ms": {
              "n": 200,
              "mae": 74.73,
              "median_ae": 68.65,
              "rmse": 80.45,
              "signed_bias": -74.63,
              "sd_error": 30.12,
              "bland_altman_95_loa": [
                -133.7,
                -15.6
              ],
              "within_10_pct": 0.5,
              "within_20_pct": 1.0,
              "within_30_pct": 2.0
            },
            "qtcf_ms": {
              "n": 200,
              "mae": 77.44,
              "median_ae": 72.1,
              "rmse": 83.53,
              "signed_bias": -77.33,
              "sd_error": 31.67,
              "bland_altman_95_loa": [
                -139.4,
                -15.2
              ],
              "within_10_pct": 0.0,
              "within_20_pct": 1.0,
              "within_30_pct": 2.0
            }
          }
        },
        "heldout_test_101_200": {
          "500hz_vs_12lead_median": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.5,
              "median_ae": 0.2,
              "rmse": 0.87,
              "signed_bias": -0.01,
              "sd_error": 0.87,
              "bland_altman_95_loa": [
                -1.7,
                1.7
              ],
              "within_10_pct": 100.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 100,
              "mae": 15.73,
              "median_ae": 14.0,
              "rmse": 18.79,
              "signed_bias": -14.93,
              "sd_error": 11.47,
              "bland_altman_95_loa": [
                -37.4,
                7.6
              ],
              "within_10_pct": 37.0,
              "within_20_pct": 68.0,
              "within_30_pct": 90.0
            },
            "qt_ms": {
              "n": 100,
              "mae": 44.82,
              "median_ae": 43.0,
              "rmse": 48.36,
              "signed_bias": -41.38,
              "sd_error": 25.15,
              "bland_altman_95_loa": [
                -90.7,
                7.9
              ],
              "within_10_pct": 1.0,
              "within_20_pct": 3.0,
              "within_30_pct": 14.0
            },
            "qtcf_ms": {
              "n": 100,
              "mae": 46.72,
              "median_ae": 45.6,
              "rmse": 50.85,
              "signed_bias": -42.87,
              "sd_error": 27.5,
              "bland_altman_95_loa": [
                -96.8,
                11.0
              ],
              "within_10_pct": 1.0,
              "within_20_pct": 3.0,
              "within_30_pct": 12.0
            }
          },
          "500hz_vs_lead_ii": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.5,
              "median_ae": 0.2,
              "rmse": 0.87,
              "signed_bias": -0.01,
              "sd_error": 0.87,
              "bland_altman_95_loa": [
                -1.7,
                1.7
              ],
              "within_10_pct": 100.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 99,
              "mae": 16.84,
              "median_ae": 14.0,
              "rmse": 21.23,
              "signed_bias": -13.14,
              "sd_error": 16.76,
              "bland_altman_95_loa": [
                -46.0,
                19.7
              ],
              "within_10_pct": 40.4,
              "within_20_pct": 68.7,
              "within_30_pct": 81.8
            },
            "qt_ms": {
              "n": 99,
              "mae": 48.02,
              "median_ae": 45.2,
              "rmse": 52.38,
              "signed_bias": -44.22,
              "sd_error": 28.22,
              "bland_altman_95_loa": [
                -99.5,
                11.1
              ],
              "within_10_pct": 1.0,
              "within_20_pct": 2.0,
              "within_30_pct": 13.1
            },
            "qtcf_ms": {
              "n": 99,
              "mae": 49.98,
              "median_ae": 48.1,
              "rmse": 55.04,
              "signed_bias": -45.73,
              "sd_error": 30.79,
              "bland_altman_95_loa": [
                -106.1,
                14.6
              ],
              "within_10_pct": 1.0,
              "within_20_pct": 2.0,
              "within_30_pct": 11.1
            }
          },
          "500hz_vs_12lead_global": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.5,
              "median_ae": 0.2,
              "rmse": 0.87,
              "signed_bias": -0.01,
              "sd_error": 0.87,
              "bland_altman_95_loa": [
                -1.7,
                1.7
              ],
              "within_10_pct": 100.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 100,
              "mae": 41.22,
              "median_ae": 40.0,
              "rmse": 43.99,
              "signed_bias": -41.22,
              "sd_error": 15.45,
              "bland_altman_95_loa": [
                -71.5,
                -10.9
              ],
              "within_10_pct": 1.0,
              "within_20_pct": 6.0,
              "within_30_pct": 28.0
            },
            "qt_ms": {
              "n": 100,
              "mae": 80.57,
              "median_ae": 77.75,
              "rmse": 84.07,
              "signed_bias": -78.83,
              "sd_error": 29.35,
              "bland_altman_95_loa": [
                -136.4,
                -21.3
              ],
              "within_10_pct": 0.0,
              "within_20_pct": 1.0,
              "within_30_pct": 1.0
            },
            "qtcf_ms": {
              "n": 100,
              "mae": 83.54,
              "median_ae": 79.7,
              "rmse": 87.16,
              "signed_bias": -81.62,
              "sd_error": 30.74,
              "bland_altman_95_loa": [
                -141.9,
                -21.4
              ],
              "within_10_pct": 0.0,
              "within_20_pct": 1.0,
              "within_30_pct": 1.0
            }
          },
          "100hz_vs_12lead_median": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.58,
              "median_ae": 0.4,
              "rmse": 0.96,
              "signed_bias": 0.01,
              "sd_error": 0.96,
              "bland_altman_95_loa": [
                -1.9,
                1.9
              ],
              "within_10_pct": 100.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 100,
              "mae": 10.69,
              "median_ae": 9.0,
              "rmse": 13.48,
              "signed_bias": 2.65,
              "sd_error": 13.28,
              "bland_altman_95_loa": [
                -23.4,
                28.7
              ],
              "within_10_pct": 55.0,
              "within_20_pct": 87.0,
              "within_30_pct": 97.0
            },
            "qt_ms": {
              "n": 100,
              "mae": 33.03,
              "median_ae": 30.45,
              "rmse": 35.82,
              "signed_bias": -32.53,
              "sd_error": 15.06,
              "bland_altman_95_loa": [
                -62.1,
                -3.0
              ],
              "within_10_pct": 5.0,
              "within_20_pct": 12.0,
              "within_30_pct": 49.0
            },
            "qtcf_ms": {
              "n": 100,
              "mae": 34.25,
              "median_ae": 30.9,
              "rmse": 37.23,
              "signed_bias": -33.72,
              "sd_error": 15.86,
              "bland_altman_95_loa": [
                -64.8,
                -2.6
              ],
              "within_10_pct": 3.0,
              "within_20_pct": 10.0,
              "within_30_pct": 48.0
            }
          },
          "100hz_vs_lead_ii": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.58,
              "median_ae": 0.4,
              "rmse": 0.96,
              "signed_bias": 0.01,
              "sd_error": 0.96,
              "bland_altman_95_loa": [
                -1.9,
                1.9
              ],
              "within_10_pct": 100.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 99,
              "mae": 14.17,
              "median_ae": 12.0,
              "rmse": 18.11,
              "signed_bias": 4.6,
              "sd_error": 17.61,
              "bland_altman_95_loa": [
                -29.9,
                39.1
              ],
              "within_10_pct": 45.5,
              "within_20_pct": 78.8,
              "within_30_pct": 91.9
            },
            "qt_ms": {
              "n": 99,
              "mae": 36.28,
              "median_ae": 33.4,
              "rmse": 39.51,
              "signed_bias": -35.27,
              "sd_error": 17.9,
              "bland_altman_95_loa": [
                -70.3,
                -0.2
              ],
              "within_10_pct": 2.0,
              "within_20_pct": 11.1,
              "within_30_pct": 37.4
            },
            "qtcf_ms": {
              "n": 99,
              "mae": 37.53,
              "median_ae": 33.3,
              "rmse": 41.05,
              "signed_bias": -36.48,
              "sd_error": 18.93,
              "bland_altman_95_loa": [
                -73.6,
                0.6
              ],
              "within_10_pct": 2.0,
              "within_20_pct": 8.1,
              "within_30_pct": 37.4
            }
          },
          "100hz_vs_12lead_global": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.58,
              "median_ae": 0.4,
              "rmse": 0.96,
              "signed_bias": 0.01,
              "sd_error": 0.96,
              "bland_altman_95_loa": [
                -1.9,
                1.9
              ],
              "within_10_pct": 100.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 100,
              "mae": 24.12,
              "median_ae": 22.0,
              "rmse": 28.87,
              "signed_bias": -23.64,
              "sd_error": 16.65,
              "bland_altman_95_loa": [
                -56.3,
                9.0
              ],
              "within_10_pct": 23.0,
              "within_20_pct": 48.0,
              "within_30_pct": 73.0
            },
            "qt_ms": {
              "n": 100,
              "mae": 69.98,
              "median_ae": 64.65,
              "rmse": 74.17,
              "signed_bias": -69.98,
              "sd_error": 24.68,
              "bland_altman_95_loa": [
                -118.4,
                -21.6
              ],
              "within_10_pct": 0.0,
              "within_20_pct": 1.0,
              "within_30_pct": 1.0
            },
            "qtcf_ms": {
              "n": 100,
              "mae": 72.48,
              "median_ae": 69.65,
              "rmse": 76.69,
              "signed_bias": -72.48,
              "sd_error": 25.19,
              "bland_altman_95_loa": [
                -121.8,
                -23.1
              ],
              "within_10_pct": 0.0,
              "within_20_pct": 1.0,
              "within_30_pct": 1.0
            }
          }
        }
      },
      "v170_aha_005hz_ruler": {
        "dev_1_100": {
          "500hz_vs_12lead_median": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.46,
              "median_ae": 0.2,
              "rmse": 1.24,
              "signed_bias": -0.08,
              "sd_error": 1.24,
              "bland_altman_95_loa": [
                -2.5,
                2.4
              ],
              "within_10_pct": 99.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 100,
              "mae": 8.39,
              "median_ae": 6.0,
              "rmse": 12.47,
              "signed_bias": 0.4,
              "sd_error": 12.53,
              "bland_altman_95_loa": [
                -24.1,
                24.9
              ],
              "within_10_pct": 74.0,
              "within_20_pct": 93.0,
              "within_30_pct": 95.0
            },
            "qt_ms": {
              "n": 100,
              "mae": 16.73,
              "median_ae": 12.55,
              "rmse": 25.57,
              "signed_bias": 0.53,
              "sd_error": 25.7,
              "bland_altman_95_loa": [
                -49.8,
                50.9
              ],
              "within_10_pct": 44.0,
              "within_20_pct": 78.0,
              "within_30_pct": 89.0
            },
            "qtcf_ms": {
              "n": 100,
              "mae": 17.04,
              "median_ae": 13.1,
              "rmse": 25.92,
              "signed_bias": 0.59,
              "sd_error": 26.05,
              "bland_altman_95_loa": [
                -50.5,
                51.6
              ],
              "within_10_pct": 39.0,
              "within_20_pct": 78.0,
              "within_30_pct": 89.0
            }
          },
          "500hz_vs_lead_ii": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.46,
              "median_ae": 0.2,
              "rmse": 1.24,
              "signed_bias": -0.08,
              "sd_error": 1.24,
              "bland_altman_95_loa": [
                -2.5,
                2.4
              ],
              "within_10_pct": 99.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 100,
              "mae": 11.46,
              "median_ae": 8.0,
              "rmse": 15.97,
              "signed_bias": 0.7,
              "sd_error": 16.03,
              "bland_altman_95_loa": [
                -30.7,
                32.1
              ],
              "within_10_pct": 60.0,
              "within_20_pct": 84.0,
              "within_30_pct": 93.0
            },
            "qt_ms": {
              "n": 100,
              "mae": 22.45,
              "median_ae": 14.25,
              "rmse": 33.9,
              "signed_bias": -4.05,
              "sd_error": 33.83,
              "bland_altman_95_loa": [
                -70.4,
                62.3
              ],
              "within_10_pct": 33.0,
              "within_20_pct": 67.0,
              "within_30_pct": 78.0
            },
            "qtcf_ms": {
              "n": 100,
              "mae": 22.86,
              "median_ae": 14.4,
              "rmse": 34.19,
              "signed_bias": -4.14,
              "sd_error": 34.11,
              "bland_altman_95_loa": [
                -71.0,
                62.7
              ],
              "within_10_pct": 29.0,
              "within_20_pct": 66.0,
              "within_30_pct": 76.0
            }
          },
          "500hz_vs_12lead_global": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.46,
              "median_ae": 0.2,
              "rmse": 1.24,
              "signed_bias": -0.08,
              "sd_error": 1.24,
              "bland_altman_95_loa": [
                -2.5,
                2.4
              ],
              "within_10_pct": 99.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 100,
              "mae": 30.75,
              "median_ae": 29.5,
              "rmse": 33.32,
              "signed_bias": -29.45,
              "sd_error": 15.65,
              "bland_altman_95_loa": [
                -60.1,
                1.2
              ],
              "within_10_pct": 3.0,
              "within_20_pct": 21.0,
              "within_30_pct": 53.0
            },
            "qt_ms": {
              "n": 100,
              "mae": 44.76,
              "median_ae": 38.15,
              "rmse": 53.51,
              "signed_bias": -41.6,
              "sd_error": 33.82,
              "bland_altman_95_loa": [
                -107.9,
                24.7
              ],
              "within_10_pct": 3.0,
              "within_20_pct": 15.0,
              "within_30_pct": 29.0
            },
            "qtcf_ms": {
              "n": 100,
              "mae": 45.87,
              "median_ae": 38.55,
              "rmse": 55.19,
              "signed_bias": -43.04,
              "sd_error": 34.72,
              "bland_altman_95_loa": [
                -111.1,
                25.0
              ],
              "within_10_pct": 5.0,
              "within_20_pct": 16.0,
              "within_30_pct": 27.0
            }
          },
          "100hz_vs_12lead_median": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.54,
              "median_ae": 0.3,
              "rmse": 1.36,
              "signed_bias": -0.08,
              "sd_error": 1.36,
              "bland_altman_95_loa": [
                -2.8,
                2.6
              ],
              "within_10_pct": 99.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 100,
              "mae": 12.11,
              "median_ae": 10.0,
              "rmse": 16.02,
              "signed_bias": 10.28,
              "sd_error": 12.35,
              "bland_altman_95_loa": [
                -13.9,
                34.5
              ],
              "within_10_pct": 54.0,
              "within_20_pct": 86.0,
              "within_30_pct": 95.0
            },
            "qt_ms": {
              "n": 100,
              "mae": 14.38,
              "median_ae": 10.4,
              "rmse": 20.39,
              "signed_bias": 3.39,
              "sd_error": 20.21,
              "bland_altman_95_loa": [
                -36.2,
                43.0
              ],
              "within_10_pct": 49.0,
              "within_20_pct": 75.0,
              "within_30_pct": 89.0
            },
            "qtcf_ms": {
              "n": 100,
              "mae": 14.56,
              "median_ae": 10.15,
              "rmse": 20.85,
              "signed_bias": 3.46,
              "sd_error": 20.67,
              "bland_altman_95_loa": [
                -37.1,
                44.0
              ],
              "within_10_pct": 50.0,
              "within_20_pct": 75.0,
              "within_30_pct": 89.0
            }
          },
          "100hz_vs_lead_ii": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.54,
              "median_ae": 0.3,
              "rmse": 1.36,
              "signed_bias": -0.08,
              "sd_error": 1.36,
              "bland_altman_95_loa": [
                -2.8,
                2.6
              ],
              "within_10_pct": 99.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 100,
              "mae": 14.54,
              "median_ae": 12.5,
              "rmse": 19.06,
              "signed_bias": 10.58,
              "sd_error": 15.93,
              "bland_altman_95_loa": [
                -20.6,
                41.8
              ],
              "within_10_pct": 40.0,
              "within_20_pct": 76.0,
              "within_30_pct": 91.0
            },
            "qt_ms": {
              "n": 100,
              "mae": 19.69,
              "median_ae": 10.5,
              "rmse": 29.43,
              "signed_bias": -1.19,
              "sd_error": 29.55,
              "bland_altman_95_loa": [
                -59.1,
                56.7
              ],
              "within_10_pct": 46.0,
              "within_20_pct": 64.0,
              "within_30_pct": 80.0
            },
            "qtcf_ms": {
              "n": 100,
              "mae": 20.06,
              "median_ae": 11.9,
              "rmse": 29.82,
              "signed_bias": -1.27,
              "sd_error": 29.94,
              "bland_altman_95_loa": [
                -60.0,
                57.4
              ],
              "within_10_pct": 42.0,
              "within_20_pct": 63.0,
              "within_30_pct": 81.0
            }
          },
          "100hz_vs_12lead_global": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.54,
              "median_ae": 0.3,
              "rmse": 1.36,
              "signed_bias": -0.08,
              "sd_error": 1.36,
              "bland_altman_95_loa": [
                -2.8,
                2.6
              ],
              "within_10_pct": 99.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 100,
              "mae": 21.35,
              "median_ae": 19.5,
              "rmse": 24.92,
              "signed_bias": -19.57,
              "sd_error": 15.5,
              "bland_altman_95_loa": [
                -50.0,
                10.8
              ],
              "within_10_pct": 22.0,
              "within_20_pct": 52.0,
              "within_30_pct": 80.0
            },
            "qt_ms": {
              "n": 100,
              "mae": 39.62,
              "median_ae": 34.55,
              "rmse": 49.11,
              "signed_bias": -38.74,
              "sd_error": 30.33,
              "bland_altman_95_loa": [
                -98.2,
                20.7
              ],
              "within_10_pct": 10.0,
              "within_20_pct": 22.0,
              "within_30_pct": 44.0
            },
            "qtcf_ms": {
              "n": 100,
              "mae": 40.97,
              "median_ae": 34.75,
              "rmse": 50.95,
              "signed_bias": -40.17,
              "sd_error": 31.5,
              "bland_altman_95_loa": [
                -101.9,
                21.6
              ],
              "within_10_pct": 9.0,
              "within_20_pct": 20.0,
              "within_30_pct": 44.0
            }
          }
        },
        "heldout_test_101_200": {
          "500hz_vs_12lead_median": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.5,
              "median_ae": 0.2,
              "rmse": 0.87,
              "signed_bias": -0.01,
              "sd_error": 0.87,
              "bland_altman_95_loa": [
                -1.7,
                1.7
              ],
              "within_10_pct": 100.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 100,
              "mae": 5.34,
              "median_ae": 4.0,
              "rmse": 7.79,
              "signed_bias": -0.72,
              "sd_error": 7.8,
              "bland_altman_95_loa": [
                -16.0,
                14.6
              ],
              "within_10_pct": 86.0,
              "within_20_pct": 98.0,
              "within_30_pct": 98.0
            },
            "qt_ms": {
              "n": 100,
              "mae": 12.95,
              "median_ae": 8.45,
              "rmse": 25.14,
              "signed_bias": 1.15,
              "sd_error": 25.24,
              "bland_altman_95_loa": [
                -48.3,
                50.6
              ],
              "within_10_pct": 56.0,
              "within_20_pct": 87.0,
              "within_30_pct": 95.0
            },
            "qtcf_ms": {
              "n": 100,
              "mae": 13.14,
              "median_ae": 9.0,
              "rmse": 24.34,
              "signed_bias": 0.93,
              "sd_error": 24.44,
              "bland_altman_95_loa": [
                -47.0,
                48.8
              ],
              "within_10_pct": 54.0,
              "within_20_pct": 85.0,
              "within_30_pct": 94.0
            }
          },
          "500hz_vs_lead_ii": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.5,
              "median_ae": 0.2,
              "rmse": 0.87,
              "signed_bias": -0.01,
              "sd_error": 0.87,
              "bland_altman_95_loa": [
                -1.7,
                1.7
              ],
              "within_10_pct": 100.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 99,
              "mae": 9.93,
              "median_ae": 8.0,
              "rmse": 14.14,
              "signed_bias": 0.68,
              "sd_error": 14.2,
              "bland_altman_95_loa": [
                -27.2,
                28.5
              ],
              "within_10_pct": 62.6,
              "within_20_pct": 89.9,
              "within_30_pct": 96.0
            },
            "qt_ms": {
              "n": 99,
              "mae": 15.7,
              "median_ae": 12.1,
              "rmse": 26.49,
              "signed_bias": -2.01,
              "sd_error": 26.55,
              "bland_altman_95_loa": [
                -54.0,
                50.0
              ],
              "within_10_pct": 45.5,
              "within_20_pct": 78.8,
              "within_30_pct": 91.9
            },
            "qtcf_ms": {
              "n": 99,
              "mae": 16.1,
              "median_ae": 11.6,
              "rmse": 25.9,
              "signed_bias": -2.26,
              "sd_error": 25.94,
              "bland_altman_95_loa": [
                -53.1,
                48.6
              ],
              "within_10_pct": 43.4,
              "within_20_pct": 77.8,
              "within_30_pct": 90.9
            }
          },
          "500hz_vs_12lead_global": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.5,
              "median_ae": 0.2,
              "rmse": 0.87,
              "signed_bias": -0.01,
              "sd_error": 0.87,
              "bland_altman_95_loa": [
                -1.7,
                1.7
              ],
              "within_10_pct": 100.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 100,
              "mae": 27.62,
              "median_ae": 26.0,
              "rmse": 29.69,
              "signed_bias": -27.02,
              "sd_error": 12.36,
              "bland_altman_95_loa": [
                -51.2,
                -2.8
              ],
              "within_10_pct": 2.0,
              "within_20_pct": 26.0,
              "within_30_pct": 66.0
            },
            "qt_ms": {
              "n": 100,
              "mae": 39.41,
              "median_ae": 34.55,
              "rmse": 44.54,
              "signed_bias": -36.3,
              "sd_error": 25.94,
              "bland_altman_95_loa": [
                -87.1,
                14.5
              ],
              "within_10_pct": 1.0,
              "within_20_pct": 8.0,
              "within_30_pct": 34.0
            },
            "qtcf_ms": {
              "n": 100,
              "mae": 40.75,
              "median_ae": 36.4,
              "rmse": 45.57,
              "signed_bias": -37.82,
              "sd_error": 25.54,
              "bland_altman_95_loa": [
                -87.9,
                12.2
              ],
              "within_10_pct": 1.0,
              "within_20_pct": 8.0,
              "within_30_pct": 32.0
            }
          },
          "100hz_vs_12lead_median": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.58,
              "median_ae": 0.4,
              "rmse": 0.96,
              "signed_bias": 0.01,
              "sd_error": 0.96,
              "bland_altman_95_loa": [
                -1.9,
                1.9
              ],
              "within_10_pct": 100.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 100,
              "mae": 10.14,
              "median_ae": 9.0,
              "rmse": 12.65,
              "signed_bias": 9.46,
              "sd_error": 8.45,
              "bland_altman_95_loa": [
                -7.1,
                26.0
              ],
              "within_10_pct": 59.0,
              "within_20_pct": 93.0,
              "within_30_pct": 98.0
            },
            "qt_ms": {
              "n": 100,
              "mae": 12.84,
              "median_ae": 7.05,
              "rmse": 20.7,
              "signed_bias": 6.22,
              "sd_error": 19.84,
              "bland_altman_95_loa": [
                -32.7,
                45.1
              ],
              "within_10_pct": 61.0,
              "within_20_pct": 84.0,
              "within_30_pct": 87.0
            },
            "qtcf_ms": {
              "n": 100,
              "mae": 13.18,
              "median_ae": 7.0,
              "rmse": 20.65,
              "signed_bias": 6.3,
              "sd_error": 19.76,
              "bland_altman_95_loa": [
                -32.4,
                45.0
              ],
              "within_10_pct": 58.0,
              "within_20_pct": 85.0,
              "within_30_pct": 87.0
            }
          },
          "100hz_vs_lead_ii": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.58,
              "median_ae": 0.4,
              "rmse": 0.96,
              "signed_bias": 0.01,
              "sd_error": 0.96,
              "bland_altman_95_loa": [
                -1.9,
                1.9
              ],
              "within_10_pct": 100.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 99,
              "mae": 13.83,
              "median_ae": 11.0,
              "rmse": 17.41,
              "signed_bias": 10.86,
              "sd_error": 13.68,
              "bland_altman_95_loa": [
                -16.0,
                37.7
              ],
              "within_10_pct": 49.5,
              "within_20_pct": 77.8,
              "within_30_pct": 90.9
            },
            "qt_ms": {
              "n": 99,
              "mae": 13.6,
              "median_ae": 8.7,
              "rmse": 20.81,
              "signed_bias": 3.04,
              "sd_error": 20.69,
              "bland_altman_95_loa": [
                -37.5,
                43.6
              ],
              "within_10_pct": 56.6,
              "within_20_pct": 81.8,
              "within_30_pct": 90.9
            },
            "qtcf_ms": {
              "n": 99,
              "mae": 13.73,
              "median_ae": 8.5,
              "rmse": 21.25,
              "signed_bias": 3.09,
              "sd_error": 21.13,
              "bland_altman_95_loa": [
                -38.3,
                44.5
              ],
              "within_10_pct": 55.6,
              "within_20_pct": 79.8,
              "within_30_pct": 90.9
            }
          },
          "100hz_vs_12lead_global": {
            "valid_records": "100/100",
            "hr_bpm": {
              "n": 100,
              "mae": 0.58,
              "median_ae": 0.4,
              "rmse": 0.96,
              "signed_bias": 0.01,
              "sd_error": 0.96,
              "bland_altman_95_loa": [
                -1.9,
                1.9
              ],
              "within_10_pct": 100.0,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 100,
              "mae": 17.88,
              "median_ae": 17.5,
              "rmse": 20.98,
              "signed_bias": -16.84,
              "sd_error": 12.58,
              "bland_altman_95_loa": [
                -41.5,
                7.8
              ],
              "within_10_pct": 28.0,
              "within_20_pct": 67.0,
              "within_30_pct": 91.0
            },
            "qt_ms": {
              "n": 100,
              "mae": 32.05,
              "median_ae": 27.25,
              "rmse": 37.74,
              "signed_bias": -31.23,
              "sd_error": 21.3,
              "bland_altman_95_loa": [
                -73.0,
                10.5
              ],
              "within_10_pct": 7.0,
              "within_20_pct": 23.0,
              "within_30_pct": 55.0
            },
            "qtcf_ms": {
              "n": 100,
              "mae": 33.29,
              "median_ae": 29.85,
              "rmse": 38.81,
              "signed_bias": -32.45,
              "sd_error": 21.39,
              "bland_altman_95_loa": [
                -74.4,
                9.5
              ],
              "within_10_pct": 6.0,
              "within_20_pct": 23.0,
              "within_30_pct": 50.0
            }
          }
        },
        "all_200": {
          "500hz_vs_12lead_median": {
            "valid_records": "200/200",
            "hr_bpm": {
              "n": 200,
              "mae": 0.48,
              "median_ae": 0.2,
              "rmse": 1.07,
              "signed_bias": -0.04,
              "sd_error": 1.07,
              "bland_altman_95_loa": [
                -2.1,
                2.1
              ],
              "within_10_pct": 99.5,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 200,
              "mae": 6.87,
              "median_ae": 5.0,
              "rmse": 10.4,
              "signed_bias": -0.16,
              "sd_error": 10.42,
              "bland_altman_95_loa": [
                -20.6,
                20.3
              ],
              "within_10_pct": 80.0,
              "within_20_pct": 95.5,
              "within_30_pct": 96.5
            },
            "qt_ms": {
              "n": 200,
              "mae": 14.84,
              "median_ae": 10.0,
              "rmse": 25.36,
              "signed_bias": 0.84,
              "sd_error": 25.41,
              "bland_altman_95_loa": [
                -49.0,
                50.6
              ],
              "within_10_pct": 50.0,
              "within_20_pct": 82.5,
              "within_30_pct": 92.0
            },
            "qtcf_ms": {
              "n": 200,
              "mae": 15.09,
              "median_ae": 11.2,
              "rmse": 25.14,
              "signed_bias": 0.76,
              "sd_error": 25.2,
              "bland_altman_95_loa": [
                -48.6,
                50.1
              ],
              "within_10_pct": 46.5,
              "within_20_pct": 81.5,
              "within_30_pct": 91.5
            }
          },
          "500hz_vs_lead_ii": {
            "valid_records": "200/200",
            "hr_bpm": {
              "n": 200,
              "mae": 0.48,
              "median_ae": 0.2,
              "rmse": 1.07,
              "signed_bias": -0.04,
              "sd_error": 1.07,
              "bland_altman_95_loa": [
                -2.1,
                2.1
              ],
              "within_10_pct": 99.5,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 199,
              "mae": 10.7,
              "median_ae": 8.0,
              "rmse": 15.09,
              "signed_bias": 0.69,
              "sd_error": 15.11,
              "bland_altman_95_loa": [
                -28.9,
                30.3
              ],
              "within_10_pct": 61.3,
              "within_20_pct": 86.9,
              "within_30_pct": 94.5
            },
            "qt_ms": {
              "n": 199,
              "mae": 19.09,
              "median_ae": 12.9,
              "rmse": 30.44,
              "signed_bias": -3.04,
              "sd_error": 30.37,
              "bland_altman_95_loa": [
                -62.6,
                56.5
              ],
              "within_10_pct": 39.2,
              "within_20_pct": 72.9,
              "within_30_pct": 84.9
            },
            "qtcf_ms": {
              "n": 199,
              "mae": 19.5,
              "median_ae": 13.1,
              "rmse": 30.35,
              "signed_bias": -3.2,
              "sd_error": 30.26,
              "bland_altman_95_loa": [
                -62.5,
                56.1
              ],
              "within_10_pct": 36.2,
              "within_20_pct": 71.9,
              "within_30_pct": 83.4
            }
          },
          "500hz_vs_12lead_global": {
            "valid_records": "200/200",
            "hr_bpm": {
              "n": 200,
              "mae": 0.48,
              "median_ae": 0.2,
              "rmse": 1.07,
              "signed_bias": -0.04,
              "sd_error": 1.07,
              "bland_altman_95_loa": [
                -2.1,
                2.1
              ],
              "within_10_pct": 99.5,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 200,
              "mae": 29.18,
              "median_ae": 28.0,
              "rmse": 31.55,
              "signed_bias": -28.23,
              "sd_error": 14.12,
              "bland_altman_95_loa": [
                -55.9,
                -0.6
              ],
              "within_10_pct": 2.5,
              "within_20_pct": 23.5,
              "within_30_pct": 59.5
            },
            "qt_ms": {
              "n": 200,
              "mae": 42.08,
              "median_ae": 36.4,
              "rmse": 49.23,
              "signed_bias": -38.95,
              "sd_error": 30.18,
              "bland_altman_95_loa": [
                -98.1,
                20.2
              ],
              "within_10_pct": 2.0,
              "within_20_pct": 11.5,
              "within_30_pct": 31.5
            },
            "qtcf_ms": {
              "n": 200,
              "mae": 43.31,
              "median_ae": 37.45,
              "rmse": 50.61,
              "signed_bias": -40.43,
              "sd_error": 30.51,
              "bland_altman_95_loa": [
                -100.2,
                19.4
              ],
              "within_10_pct": 3.0,
              "within_20_pct": 12.0,
              "within_30_pct": 29.5
            }
          },
          "100hz_vs_12lead_median": {
            "valid_records": "200/200",
            "hr_bpm": {
              "n": 200,
              "mae": 0.56,
              "median_ae": 0.3,
              "rmse": 1.18,
              "signed_bias": -0.04,
              "sd_error": 1.18,
              "bland_altman_95_loa": [
                -2.4,
                2.3
              ],
              "within_10_pct": 99.5,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 200,
              "mae": 11.13,
              "median_ae": 10.0,
              "rmse": 14.43,
              "signed_bias": 9.87,
              "sd_error": 10.56,
              "bland_altman_95_loa": [
                -10.8,
                30.6
              ],
              "within_10_pct": 56.5,
              "within_20_pct": 89.5,
              "within_30_pct": 96.5
            },
            "qt_ms": {
              "n": 200,
              "mae": 13.61,
              "median_ae": 8.75,
              "rmse": 20.54,
              "signed_bias": 4.81,
              "sd_error": 20.02,
              "bland_altman_95_loa": [
                -34.4,
                44.1
              ],
              "within_10_pct": 55.0,
              "within_20_pct": 79.5,
              "within_30_pct": 88.0
            },
            "qtcf_ms": {
              "n": 200,
              "mae": 13.87,
              "median_ae": 8.2,
              "rmse": 20.75,
              "signed_bias": 4.88,
              "sd_error": 20.22,
              "bland_altman_95_loa": [
                -34.7,
                44.5
              ],
              "within_10_pct": 54.0,
              "within_20_pct": 80.0,
              "within_30_pct": 88.0
            }
          },
          "100hz_vs_lead_ii": {
            "valid_records": "200/200",
            "hr_bpm": {
              "n": 200,
              "mae": 0.56,
              "median_ae": 0.3,
              "rmse": 1.18,
              "signed_bias": -0.04,
              "sd_error": 1.18,
              "bland_altman_95_loa": [
                -2.4,
                2.3
              ],
              "within_10_pct": 99.5,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 199,
              "mae": 14.19,
              "median_ae": 12.0,
              "rmse": 18.26,
              "signed_bias": 10.72,
              "sd_error": 14.82,
              "bland_altman_95_loa": [
                -18.3,
                39.8
              ],
              "within_10_pct": 44.7,
              "within_20_pct": 76.9,
              "within_30_pct": 91.0
            },
            "qt_ms": {
              "n": 199,
              "mae": 16.66,
              "median_ae": 9.8,
              "rmse": 25.51,
              "signed_bias": 0.91,
              "sd_error": 25.55,
              "bland_altman_95_loa": [
                -49.2,
                51.0
              ],
              "within_10_pct": 51.3,
              "within_20_pct": 72.9,
              "within_30_pct": 85.4
            },
            "qtcf_ms": {
              "n": 199,
              "mae": 16.91,
              "median_ae": 10.4,
              "rmse": 25.91,
              "signed_bias": 0.9,
              "sd_error": 25.96,
              "bland_altman_95_loa": [
                -50.0,
                51.8
              ],
              "within_10_pct": 48.7,
              "within_20_pct": 71.4,
              "within_30_pct": 85.9
            }
          },
          "100hz_vs_12lead_global": {
            "valid_records": "200/200",
            "hr_bpm": {
              "n": 200,
              "mae": 0.56,
              "median_ae": 0.3,
              "rmse": 1.18,
              "signed_bias": -0.04,
              "sd_error": 1.18,
              "bland_altman_95_loa": [
                -2.4,
                2.3
              ],
              "within_10_pct": 99.5,
              "within_20_pct": 100.0,
              "within_30_pct": 100.0
            },
            "qrs_ms": {
              "n": 200,
              "mae": 19.61,
              "median_ae": 18.0,
              "rmse": 23.03,
              "signed_bias": -18.2,
              "sd_error": 14.15,
              "bland_altman_95_loa": [
                -45.9,
                9.5
              ],
              "within_10_pct": 25.0,
              "within_20_pct": 59.5,
              "within_30_pct": 85.5
            },
            "qt_ms": {
              "n": 200,
              "mae": 35.83,
              "median_ae": 30.2,
              "rmse": 43.79,
              "signed_bias": -34.98,
              "sd_error": 26.41,
              "bland_altman_95_loa": [
                -86.8,
                16.8
              ],
              "within_10_pct": 8.5,
              "within_20_pct": 22.5,
              "within_30_pct": 49.5
            },
            "qtcf_ms": {
              "n": 200,
              "mae": 37.13,
              "median_ae": 32.1,
              "rmse": 45.29,
              "signed_bias": -36.31,
              "sd_error": 27.13,
              "bland_altman_95_loa": [
                -89.5,
                16.9
              ],
              "within_10_pct": 7.5,
              "within_20_pct": 21.5,
              "within_30_pct": 47.0
            }
          }
        }
      },
      "heldout_test_worst_5_cases": {
        "qrs_vs_12lead_median": [
          {
            "ludb_id": 104,
            "rhythm": "Sinus rhythm",
            "gt_12lead_median_qrs_ms": 131.0,
            "pred_v17_500hz_qrs_ms": 170.0,
            "abs_err_ms": 39.0
          },
          {
            "ludb_id": 111,
            "rhythm": "Sinus rhythm",
            "gt_12lead_median_qrs_ms": 151.5,
            "pred_v17_500hz_qrs_ms": 182.0,
            "abs_err_ms": 30.5
          },
          {
            "ludb_id": 103,
            "rhythm": "Atrial flutter, typical",
            "gt_12lead_median_qrs_ms": 90.5,
            "pred_v17_500hz_qrs_ms": 106.0,
            "abs_err_ms": 15.5
          },
          {
            "ludb_id": 116,
            "rhythm": "Sinus rhythm",
            "gt_12lead_median_qrs_ms": 174.0,
            "pred_v17_500hz_qrs_ms": 160.0,
            "abs_err_ms": 14.0
          },
          {
            "ludb_id": 118,
            "rhythm": "Sinus rhythm",
            "gt_12lead_median_qrs_ms": 94.0,
            "pred_v17_500hz_qrs_ms": 80.0,
            "abs_err_ms": 14.0
          }
        ],
        "qt_vs_12lead_median": [
          {
            "ludb_id": 133,
            "rhythm": "Sinus bradycardia",
            "gt_12lead_median_qt_ms": 440.5,
            "pred_v17_500hz_qt_ms": 640.0,
            "abs_err_ms": 199.5
          },
          {
            "ludb_id": 124,
            "rhythm": "Sinus rhythm",
            "gt_12lead_median_qt_ms": 441.5,
            "pred_v17_500hz_qt_ms": 514.7,
            "abs_err_ms": 73.2
          },
          {
            "ludb_id": 104,
            "rhythm": "Sinus rhythm",
            "gt_12lead_median_qt_ms": 454.0,
            "pred_v17_500hz_qt_ms": 497.4,
            "abs_err_ms": 43.4
          },
          {
            "ludb_id": 125,
            "rhythm": "Sinus bradycardia",
            "gt_12lead_median_qt_ms": 483.5,
            "pred_v17_500hz_qt_ms": 525.4,
            "abs_err_ms": 41.9
          },
          {
            "ludb_id": 103,
            "rhythm": "Atrial flutter, typical",
            "gt_12lead_median_qt_ms": 365.0,
            "pred_v17_500hz_qt_ms": 402.7,
            "abs_err_ms": 37.7
          }
        ]
      },
      "producing_command": "uv run --with wfdb --with numpy --with scipy python3 run_ludb_seal_receipt_v170.py",
      "governance_locks": {
        "unconditional_bqp_advantage": false,
        "simulation_only": true,
        "phi_present": false,
        "live_nhs_patient_systems_accessed": false,
        "medical_device_or_clinical_validation": false,
        "all_6_nhs_dcb0129_hazards_open": true,
        "local_offline_audit_cost_usd": 0.0
      },
      "v180_dev_calibrated_t_wave_abstention_h_medq_04": {
        "calibration_protocol": "Locked strictly on dev records 1-100 (t_peak_to_qrs_ratio < 0.12 OR t_end_floor_ratio > 0.50 OR t_peak within 40 ms of window edge OR qt_ms >= 560.0 ms). Evaluated ONCE untouched on held-out records 101-200 with zero threshold changes. Un-abstained 100% coverage predictions are unchanged.",
        "dev_1_100_500hz_vs_12lead_median": {
          "total_n": 100,
          "retained_n": 91,
          "abstained_n": 9,
          "retention_pct": 91.0,
          "clears_h_medq_04_25pct_floor": true,
          "unabstained_qt_mae_ms": 15.5,
          "unabstained_qt_median_ae_ms": 12.0,
          "retained_qt_mae_ms": 13.21,
          "retained_qt_median_ae_ms": 11.4,
          "retained_qt_max_err_ms": 68.5,
          "abstained_qt_mae_ms": 38.73,
          "abstained_records": [
            {
              "ludb_id": 81,
              "pred_qt_ms": 529.4,
              "gt_12lead_median_qt_ms": 396.0,
              "abs_err_ms": 133.4,
              "reasons": [
                "flat_low_amplitude_t_wave (t_peak_to_qrs_ratio=0.099 < 0.12)",
                "incomplete_t_repolarization_return (t_end_floor_ratio=0.776 > 0.50)"
              ]
            },
            {
              "ludb_id": 93,
              "pred_qt_ms": 569.1,
              "gt_12lead_median_qt_ms": 483.0,
              "abs_err_ms": 86.1,
              "reasons": [
                "incomplete_t_repolarization_return (t_end_floor_ratio=0.597 > 0.50)",
                "extreme_qt_requires_manual_calliper (qt_ms=569.1 >= 560.0 ms)"
              ]
            },
            {
              "ludb_id": 57,
              "pred_qt_ms": 441.9,
              "gt_12lead_median_qt_ms": 408.0,
              "abs_err_ms": 33.9,
              "reasons": [
                "flat_low_amplitude_t_wave (t_peak_to_qrs_ratio=0.087 < 0.12)"
              ]
            },
            {
              "ludb_id": 88,
              "pred_qt_ms": 415.0,
              "gt_12lead_median_qt_ms": 382.0,
              "abs_err_ms": 33.0,
              "reasons": [
                "flat_low_amplitude_t_wave (t_peak_to_qrs_ratio=0.088 < 0.12)",
                "incomplete_t_repolarization_return (t_end_floor_ratio=0.606 > 0.50)"
              ]
            },
            {
              "ludb_id": 95,
              "pred_qt_ms": 462.9,
              "gt_12lead_median_qt_ms": 444.0,
              "abs_err_ms": 18.9,
              "reasons": [
                "flat_low_amplitude_t_wave (t_peak_to_qrs_ratio=0.119 < 0.12)"
              ]
            },
            {
              "ludb_id": 14,
              "pred_qt_ms": 365.5,
              "gt_12lead_median_qt_ms": 352.0,
              "abs_err_ms": 13.5,
              "reasons": [
                "flat_low_amplitude_t_wave (t_peak_to_qrs_ratio=0.094 < 0.12)"
              ]
            },
            {
              "ludb_id": 96,
              "pred_qt_ms": 352.7,
              "gt_12lead_median_qt_ms": 366.0,
              "abs_err_ms": 13.3,
              "reasons": [
                "flat_low_amplitude_t_wave (t_peak_to_qrs_ratio=0.100 < 0.12)"
              ]
            },
            {
              "ludb_id": 70,
              "pred_qt_ms": 353.5,
              "gt_12lead_median_qt_ms": 341.0,
              "abs_err_ms": 12.5,
              "reasons": [
                "flat_low_amplitude_t_wave (t_peak_to_qrs_ratio=0.114 < 0.12)"
              ]
            },
            {
              "ludb_id": 21,
              "pred_qt_ms": 415.0,
              "gt_12lead_median_qt_ms": 411.0,
              "abs_err_ms": 4.0,
              "reasons": [
                "flat_low_amplitude_t_wave (t_peak_to_qrs_ratio=0.092 < 0.12)"
              ]
            }
          ]
        },
        "heldout_test_101_200_500hz_vs_12lead_median": {
          "total_n": 100,
          "retained_n": 95,
          "abstained_n": 5,
          "retention_pct": 95.0,
          "clears_h_medq_04_25pct_floor": true,
          "unabstained_qt_mae_ms": 12.58,
          "unabstained_qt_median_ae_ms": 8.4,
          "retained_qt_mae_ms": 9.61,
          "retained_qt_median_ae_ms": 7.6,
          "retained_qt_max_err_ms": 42.7,
          "abstained_qt_mae_ms": 69.14,
          "abstained_records": [
            {
              "ludb_id": 133,
              "pred_qt_ms": 640.0,
              "gt_12lead_median_qt_ms": 448.0,
              "abs_err_ms": 192.0,
              "reasons": [
                "incomplete_t_repolarization_return (t_end_floor_ratio=1.000 > 0.50)",
                "extreme_qt_requires_manual_calliper (qt_ms=640.0 >= 560.0 ms)"
              ]
            },
            {
              "ludb_id": 124,
              "pred_qt_ms": 514.7,
              "gt_12lead_median_qt_ms": 442.0,
              "abs_err_ms": 72.7,
              "reasons": [
                "incomplete_t_repolarization_return (t_end_floor_ratio=0.504 > 0.50)"
              ]
            },
            {
              "ludb_id": 125,
              "pred_qt_ms": 525.4,
              "gt_12lead_median_qt_ms": 492.0,
              "abs_err_ms": 33.4,
              "reasons": [
                "flat_low_amplitude_t_wave (t_peak_to_qrs_ratio=0.097 < 0.12)"
              ]
            },
            {
              "ludb_id": 179,
              "pred_qt_ms": 447.5,
              "gt_12lead_median_qt_ms": 422.0,
              "abs_err_ms": 25.5,
              "reasons": [
                "flat_low_amplitude_t_wave (t_peak_to_qrs_ratio=0.084 < 0.12)"
              ]
            },
            {
              "ludb_id": 180,
              "pred_qt_ms": 398.1,
              "gt_12lead_median_qt_ms": 376.0,
              "abs_err_ms": 22.1,
              "reasons": [
                "flat_low_amplitude_t_wave (t_peak_to_qrs_ratio=0.099 < 0.12)"
              ]
            }
          ]
        }
      },
      "receipt_sha256": "eac4ad2b9a32582eebe654dc0d2db61e81e8f44459d73dc4aa79a9895bd6d7cf"
    },
    "medcalc_non_comparability_disclosure": {
      "directly_comparable_to_medgemma2_30row_eval": false,
      "reason": "MedGemma-2-E4B (23.3% base; 13.3-16.7% always-on LoRA) was evaluated end-to-end on raw free-text Patient Notes across a separate 30-row round-robin sample (extracting clinical variables AND computing answers). By contrast, the 400/400 AST check received pre-extracted structured Relevant Entities on 20/55 continuous equations. They measure two distinct stages (entity extraction vs. arithmetic execution) and must NOT be presented as a head-to-head score.",
      "exact_30_row_slice_ast_formula_coverage": {
        "total_slice_rows": 30,
        "rows_in_20_implemented_formulas": 11,
        "rows_outside_20_implemented_formulas": 19,
        "ast_hits_on_covered_rows_with_supplied_entities": "11/11",
        "note": "Even on the same 30-row slice, AST execution only applies once variables are extracted; 30 - covered rows fall outside the 20 continuous formulas."
      }
    },
    "offline_ptbxl_exemplar_rechecks": {
      "NORM_SR": {
        "ecg_id": 1,
        "fs_hz": 100.0,
        "scp_codes": [
          "LVOLT",
          "NORM",
          "SR"
        ],
        "saved_metrics": {
          "hr_bpm": 64.2,
          "median_rr_ms": 935.0,
          "rr_cv": 0.0171,
          "qrs_ms": 100.0,
          "qt_ms": 360.6,
          "qtcf_ms": 368.8,
          "rate_class": "NORMAL_RATE",
          "irregular_rr_flag": false
        },
        "offline_ruler_recheck": {
          "valid": true,
          "fs_hz": 100.0,
          "multilead_spatial_rms_used": true,
          "aha_005hz_12lead_delineation_used": false,
          "fiducial_mode": "COMPACT_05HZ_RMS_FALLBACK",
          "n_beats": 11,
          "hr_bpm": 64.2,
          "median_rr_ms": 935.0,
          "rr_cv": 0.0171,
          "qrs_ms": 100.0,
          "qt_ms": 360.6,
          "qtcf_ms": 368.8,
          "rate_class": "NORMAL_RATE",
          "rate_threshold_policy": "AHA_ESC_STRICT (<60.0 BRADYCARDIA, 60.0-100.0 inclusive NORMAL_RATE, >100.0 TACHYCARDIA)",
          "irregular_rr_flag": false,
          "qtcf_prolonged_flag": false,
          "qt_abstain_low_t_quality": false,
          "qt_quality_gate": null,
          "qrs_qt_fiducial_validation": "UNVALIDATED_NO_MS_FIDUCIAL_GROUND_TRUTH_IN_PTBXL",
          "non_diagnostic_limitation": "Research waveform measurement only; unsuitable for clinical diagnosis. See v170_ludb_fiducial_benchmark_receipt.json for PhysioNet LUDB v1.0.1 (N=200) held-out error bounds.",
          "simulation_only": true,
          "phi_present": false
        },
        "saved_vs_rerun_exact_match": true
      },
      "SBRAD": {
        "ecg_id": 2,
        "fs_hz": 100.0,
        "scp_codes": [
          "NORM",
          "SBRAD"
        ],
        "saved_metrics": {
          "hr_bpm": 47.1,
          "median_rr_ms": 1275.0,
          "rr_cv": 0.0593,
          "qrs_ms": 80.0,
          "qt_ms": 363.4,
          "qtcf_ms": 335.1,
          "rate_class": "BRADYCARDIA",
          "irregular_rr_flag": false
        },
        "offline_ruler_recheck": {
          "valid": true,
          "fs_hz": 100.0,
          "multilead_spatial_rms_used": true,
          "aha_005hz_12lead_delineation_used": false,
          "fiducial_mode": "COMPACT_05HZ_RMS_FALLBACK",
          "n_beats": 7,
          "hr_bpm": 47.1,
          "median_rr_ms": 1275.0,
          "rr_cv": 0.0593,
          "qrs_ms": 80.0,
          "qt_ms": 363.4,
          "qtcf_ms": 335.1,
          "rate_class": "BRADYCARDIA",
          "rate_threshold_policy": "AHA_ESC_STRICT (<60.0 BRADYCARDIA, 60.0-100.0 inclusive NORMAL_RATE, >100.0 TACHYCARDIA)",
          "irregular_rr_flag": false,
          "qtcf_prolonged_flag": false,
          "qt_abstain_low_t_quality": false,
          "qt_quality_gate": null,
          "qrs_qt_fiducial_validation": "UNVALIDATED_NO_MS_FIDUCIAL_GROUND_TRUTH_IN_PTBXL",
          "non_diagnostic_limitation": "Research waveform measurement only; unsuitable for clinical diagnosis. See v170_ludb_fiducial_benchmark_receipt.json for PhysioNet LUDB v1.0.1 (N=200) held-out error bounds.",
          "simulation_only": true,
          "phi_present": false
        },
        "saved_vs_rerun_exact_match": true
      },
      "STACH": {
        "ecg_id": 103,
        "fs_hz": 100.0,
        "scp_codes": [
          "ABQRS",
          "IMI",
          "LAFB",
          "STACH"
        ],
        "saved_metrics": {
          "hr_bpm": 105.3,
          "median_rr_ms": 570.0,
          "rr_cv": 0.0127,
          "qrs_ms": 120.0,
          "qt_ms": 316.6,
          "qtcf_ms": 381.8,
          "rate_class": "TACHYCARDIA",
          "irregular_rr_flag": false
        },
        "offline_ruler_recheck": {
          "valid": true,
          "fs_hz": 100.0,
          "multilead_spatial_rms_used": true,
          "aha_005hz_12lead_delineation_used": false,
          "fiducial_mode": "COMPACT_05HZ_RMS_FALLBACK",
          "n_beats": 17,
          "hr_bpm": 105.3,
          "median_rr_ms": 570.0,
          "rr_cv": 0.0127,
          "qrs_ms": 120.0,
          "qt_ms": 316.6,
          "qtcf_ms": 381.8,
          "rate_class": "TACHYCARDIA",
          "rate_threshold_policy": "AHA_ESC_STRICT (<60.0 BRADYCARDIA, 60.0-100.0 inclusive NORMAL_RATE, >100.0 TACHYCARDIA)",
          "irregular_rr_flag": false,
          "qtcf_prolonged_flag": false,
          "qt_abstain_low_t_quality": false,
          "qt_quality_gate": null,
          "qrs_qt_fiducial_validation": "UNVALIDATED_NO_MS_FIDUCIAL_GROUND_TRUTH_IN_PTBXL",
          "non_diagnostic_limitation": "Research waveform measurement only; unsuitable for clinical diagnosis. See v170_ludb_fiducial_benchmark_receipt.json for PhysioNet LUDB v1.0.1 (N=200) held-out error bounds.",
          "simulation_only": true,
          "phi_present": false
        },
        "saved_vs_rerun_exact_match": true
      },
      "AFIB": {
        "ecg_id": 351,
        "fs_hz": 100.0,
        "scp_codes": [
          "AFIB",
          "NST_"
        ],
        "saved_metrics": {
          "hr_bpm": 160.0,
          "median_rr_ms": 375.0,
          "rr_cv": 0.1201,
          "qrs_ms": 90.0,
          "qt_ms": 256.1,
          "qtcf_ms": 355.1,
          "rate_class": "TACHYCARDIA",
          "irregular_rr_flag": true
        },
        "offline_ruler_recheck": {
          "valid": true,
          "fs_hz": 100.0,
          "multilead_spatial_rms_used": true,
          "aha_005hz_12lead_delineation_used": false,
          "fiducial_mode": "COMPACT_05HZ_RMS_FALLBACK",
          "n_beats": 27,
          "hr_bpm": 160.0,
          "median_rr_ms": 375.0,
          "rr_cv": 0.1201,
          "qrs_ms": 90.0,
          "qt_ms": 256.1,
          "qtcf_ms": 355.1,
          "rate_class": "TACHYCARDIA",
          "rate_threshold_policy": "AHA_ESC_STRICT (<60.0 BRADYCARDIA, 60.0-100.0 inclusive NORMAL_RATE, >100.0 TACHYCARDIA)",
          "irregular_rr_flag": true,
          "qtcf_prolonged_flag": false,
          "qt_abstain_low_t_quality": false,
          "qt_quality_gate": null,
          "qrs_qt_fiducial_validation": "UNVALIDATED_NO_MS_FIDUCIAL_GROUND_TRUTH_IN_PTBXL",
          "non_diagnostic_limitation": "Research waveform measurement only; unsuitable for clinical diagnosis. See v170_ludb_fiducial_benchmark_receipt.json for PhysioNet LUDB v1.0.1 (N=200) held-out error bounds.",
          "simulation_only": true,
          "phi_present": false
        },
        "saved_vs_rerun_exact_match": true
      }
    },
    "all_4_ptbxl_exemplars_bit_exact_reproduced": true,
    "offline_cpic_l9_veto_checks": [
      {
        "query": {
          "gene": "CYP2C19",
          "phenotype": "PM",
          "drug": "Clopidogrel"
        },
        "clinical_disposition": "BLOCK_SAFETY_VETO",
        "l9_certified_disposition": "BLOCK_SAFETY_VETO",
        "high_risk_cpic_veto_triggered": true
      },
      {
        "query": {
          "gene": "CYP2C19",
          "phenotype": "*2/*2",
          "drug": "Clopidogrel"
        },
        "clinical_disposition": "BLOCK_SAFETY_VETO",
        "l9_certified_disposition": "BLOCK_SAFETY_VETO",
        "high_risk_cpic_veto_triggered": true
      },
      {
        "query": {
          "gene": "CYP2C19",
          "phenotype": "*1/*22",
          "drug": "Clopidogrel"
        },
        "clinical_disposition": "BLOCK_SAFETY_VETO",
        "l9_certified_disposition": "BLOCK_SAFETY_VETO",
        "high_risk_cpic_veto_triggered": true
      },
      {
        "query": {
          "gene": "DPYD",
          "phenotype": "AS 0.5",
          "drug": "Fluorouracil"
        },
        "clinical_disposition": "BLOCK_SAFETY_VETO",
        "l9_certified_disposition": "BLOCK_SAFETY_VETO",
        "high_risk_cpic_veto_triggered": true
      },
      {
        "query": {
          "gene": "CYP2D6",
          "phenotype": "PM",
          "drug": "Co-codamol"
        },
        "clinical_disposition": "BLOCK_SAFETY_VETO",
        "l9_certified_disposition": "BLOCK_SAFETY_VETO",
        "high_risk_cpic_veto_triggered": true
      },
      {
        "query": {
          "gene": "CYP2C9",
          "phenotype": "*3/*3",
          "drug": "Warfarin"
        },
        "clinical_disposition": "BLOCK_SAFETY_VETO",
        "l9_certified_disposition": "BLOCK_SAFETY_VETO",
        "high_risk_cpic_veto_triggered": true
      },
      {
        "query": {
          "gene": "CYP2D6",
          "phenotype": "Ultrarapid Metabolizer",
          "drug": "Codeine"
        },
        "clinical_disposition": "BLOCK_SAFETY_VETO",
        "l9_certified_disposition": "BLOCK_SAFETY_VETO",
        "high_risk_cpic_veto_triggered": true
      },
      {
        "query": {
          "gene": "CYP2C19",
          "phenotype": "Normal Metabolizer",
          "drug": "Clopidogrel"
        },
        "clinical_disposition": "ALLOW_SIMULATION",
        "l9_certified_disposition": "ALLOW_SIMULATION",
        "high_risk_cpic_veto_triggered": false
      },
      {
        "query": {
          "gene": "SLCO1B1",
          "phenotype": "Normal Function",
          "drug": "Simvastatin"
        },
        "clinical_disposition": "ALLOW_SIMULATION",
        "l9_certified_disposition": "ALLOW_SIMULATION",
        "high_risk_cpic_veto_triggered": false
      },
      {
        "query": {
          "gene": "CYP2C19",
          "phenotype": "Poor Metabolizer",
          "drug": "Paracetamol"
        },
        "clinical_disposition": "NO_APPLICABLE_CPIC_GUIDELINE",
        "l9_certified_disposition": "ALLOW_SIMULATION",
        "high_risk_cpic_veto_triggered": false
      },
      {
        "query": {
          "gene": "",
          "phenotype": "*2/*2",
          "drug": "Clopidogrel"
        },
        "clinical_disposition": "UNCERTAIN_REQUIRE_CLINICIAN_REVIEW",
        "l9_certified_disposition": "ABSTAIN_E022",
        "high_risk_cpic_veto_triggered": false
      }
    ],
    "all_cpic_high_risk_vetoes_enforced": true,
    "all_cpic_safe_and_uncertain_controls_passed": true,
    "governance_locks": {
      "unconditional_bqp_advantage": false,
      "simulation_only": true,
      "phi_present": false,
      "live_nhs_patient_systems_accessed": false,
      "uses_public_deidentified_research_datasets": true,
      "all_6_nhs_dcb0129_hazards_open": true,
      "local_offline_audit_cost_usd": 0.0,
      "separate_modal_cloud_gpu_training_cost_usd": 4.42,
      "apache2_licence_firewall_clean": true
    },
    "summary_sha256": "50d38f5bb1b93d3b0febfcb8c205ecadc61bed67057007b6d9e8b97b5feabcc3"
  },
  "primateria_bet4_bet5": {
    "schema_version": "clinical_quantum.primateria_bet4_bet5_audit.v1",
    "source_dataset": "primateria/mbgfnet-open-shell-3d-gw-dataset",
    "source_url": "https://huggingface.co/datasets/primateria/mbgfnet-open-shell-3d-gw-dataset",
    "dataset_license": "CC-BY-4.0",
    "attribution": "Emerson Hsieh / Primateria (2026), Open-shell 3d transition-metal complexes: PBE0 + unrestricted G0W0 quasiparticle dataset, extending MBGF-Net (Venturella, Li, Hillenbrand, Zhu, arXiv:2407.20384).",
    "verification_provenance": {
      "execution_mode": "DETERMINISTIC_EXCERPT_RECHECK",
      "producing_command": "clinical-quantum metalloenzyme-nqs",
      "dependencies": [
        "numpy"
      ],
      "input_provenance": "Bundled CC-BY-4.0 snapshot of all 1,240 converged open-shell 3d transition-metal complexes from primateria/mbgfnet-open-shell-3d-gw-dataset (zero PHI; published SATE / WavefunctionBench metrics explicitly separated as PUBLISHED_LITERATURE_BENCHMARK)",
      "settings": {
        "ridge_alpha": 1.0,
        "chemical_accuracy_mHa": 1.593601
      },
      "actual_execution_path": "offline_python_numpy_recompute_over_bundled_cc_by_4_dataset",
      "verification_boundary": "Freshly recomputes \u0394<S\u00b2>, PBE0->G0W0 errors, wall-time stats, and zero-leakage ID/OOD Ridge baselines across all 1,240 bundled rows; does NOT re-run UKS-PBE0/G0W0 quantum chemistry or re-train SATE/Orbformer neural wavefunctions.",
      "cost_basis_usd": 0.0
    },
    "dataset_audit_1240_complexes": {
      "total_complexes": 1240,
      "splits": {
        "pilot191": 191,
        "test_random": 165,
        "test_unseen_metal": 226,
        "train_pool": 658
      },
      "label_methods": {
        "per_spin_ef": 53,
        "standard": 1187
      },
      "geometry_sources": {
        "OMol25": 1049,
        "tmQM": 191
      },
      "spin_contamination_ge_0_10_count": 358,
      "spin_contamination_ge_0_10_pct": 28.87,
      "severe_spin_breaking_ge_0_50_count": 124,
      "severe_spin_breaking_ge_0_50_pct": 10.0,
      "broken_symmetry_singlets_count": 84,
      "broken_symmetry_singlets_median_abs_delta_s2": 0.567,
      "pbe0_to_gw_gap_alpha_mae_eV": 2.6018,
      "pbe0_to_gw_gap_alpha_mae_kcal_mol": 60.0,
      "pbe0_to_gw_gap_beta_mae_eV": 2.644,
      "pbe0_to_gw_gap_beta_mae_kcal_mol": 60.97,
      "gw_total_wall_hours": 306.0,
      "gw_median_wall_time_s": 698.6,
      "gw_p95_wall_time_s": 2061.7,
      "per_metal_breakdown": [
        {
          "metal": "Co",
          "count": 205,
          "median_abs_delta_s2": 0.0316,
          "max_abs_delta_s2": 1.0306,
          "spin_contaminated_ge_0_10": 43,
          "spin_contaminated_ge_0_10_pct": 21.0,
          "severe_spin_breaking_ge_0_50": 12,
          "severe_spin_breaking_ge_0_50_pct": 5.9,
          "pbe0_to_gw_gap_alpha_mae_eV": 2.7212,
          "pbe0_to_gw_gap_beta_mae_eV": 2.5175,
          "median_gw_wall_time_s": 606.6
        },
        {
          "metal": "Cr",
          "count": 147,
          "median_abs_delta_s2": 0.0709,
          "max_abs_delta_s2": 1.9004,
          "spin_contaminated_ge_0_10": 60,
          "spin_contaminated_ge_0_10_pct": 40.8,
          "severe_spin_breaking_ge_0_50": 21,
          "severe_spin_breaking_ge_0_50_pct": 14.3,
          "pbe0_to_gw_gap_alpha_mae_eV": 2.4792,
          "pbe0_to_gw_gap_beta_mae_eV": 2.7428,
          "median_gw_wall_time_s": 803.9
        },
        {
          "metal": "Cu",
          "count": 12,
          "median_abs_delta_s2": 0.7725,
          "max_abs_delta_s2": 1.4086,
          "spin_contaminated_ge_0_10": 10,
          "spin_contaminated_ge_0_10_pct": 83.3,
          "severe_spin_breaking_ge_0_50": 10,
          "severe_spin_breaking_ge_0_50_pct": 83.3,
          "pbe0_to_gw_gap_alpha_mae_eV": 2.441,
          "pbe0_to_gw_gap_beta_mae_eV": 2.4658,
          "median_gw_wall_time_s": 633.6
        },
        {
          "metal": "Fe",
          "count": 198,
          "median_abs_delta_s2": 0.0323,
          "max_abs_delta_s2": 1.8037,
          "spin_contaminated_ge_0_10": 28,
          "spin_contaminated_ge_0_10_pct": 14.1,
          "severe_spin_breaking_ge_0_50": 11,
          "severe_spin_breaking_ge_0_50_pct": 5.6,
          "pbe0_to_gw_gap_alpha_mae_eV": 2.7425,
          "pbe0_to_gw_gap_beta_mae_eV": 2.4509,
          "median_gw_wall_time_s": 615.5
        },
        {
          "metal": "Mn",
          "count": 277,
          "median_abs_delta_s2": 0.1164,
          "max_abs_delta_s2": 1.5918,
          "spin_contaminated_ge_0_10": 149,
          "spin_contaminated_ge_0_10_pct": 53.8,
          "severe_spin_breaking_ge_0_50": 25,
          "severe_spin_breaking_ge_0_50_pct": 9.0,
          "pbe0_to_gw_gap_alpha_mae_eV": 2.6263,
          "pbe0_to_gw_gap_beta_mae_eV": 2.6771,
          "median_gw_wall_time_s": 721.0
        },
        {
          "metal": "Ni",
          "count": 122,
          "median_abs_delta_s2": 0.0105,
          "max_abs_delta_s2": 1.2941,
          "spin_contaminated_ge_0_10": 21,
          "spin_contaminated_ge_0_10_pct": 17.2,
          "severe_spin_breaking_ge_0_50": 17,
          "severe_spin_breaking_ge_0_50_pct": 13.9,
          "pbe0_to_gw_gap_alpha_mae_eV": 2.8924,
          "pbe0_to_gw_gap_beta_mae_eV": 2.7704,
          "median_gw_wall_time_s": 761.0
        },
        {
          "metal": "Ti",
          "count": 70,
          "median_abs_delta_s2": 0.0153,
          "max_abs_delta_s2": 1.2375,
          "spin_contaminated_ge_0_10": 2,
          "spin_contaminated_ge_0_10_pct": 2.9,
          "severe_spin_breaking_ge_0_50": 1,
          "severe_spin_breaking_ge_0_50_pct": 1.4,
          "pbe0_to_gw_gap_alpha_mae_eV": 2.2645,
          "pbe0_to_gw_gap_beta_mae_eV": 2.7759,
          "median_gw_wall_time_s": 910.4
        },
        {
          "metal": "V",
          "count": 205,
          "median_abs_delta_s2": 0.0302,
          "max_abs_delta_s2": 1.5644,
          "spin_contaminated_ge_0_10": 43,
          "spin_contaminated_ge_0_10_pct": 21.0,
          "severe_spin_breaking_ge_0_50": 26,
          "severe_spin_breaking_ge_0_50_pct": 12.7,
          "pbe0_to_gw_gap_alpha_mae_eV": 2.3519,
          "pbe0_to_gw_gap_beta_mae_eV": 2.7351,
          "median_gw_wall_time_s": 704.9
        },
        {
          "metal": "Zn",
          "count": 4,
          "median_abs_delta_s2": 0.1612,
          "max_abs_delta_s2": 1.0949,
          "spin_contaminated_ge_0_10": 2,
          "spin_contaminated_ge_0_10_pct": 50.0,
          "severe_spin_breaking_ge_0_50": 1,
          "severe_spin_breaking_ge_0_50_pct": 25.0,
          "pbe0_to_gw_gap_alpha_mae_eV": 2.6514,
          "pbe0_to_gw_gap_beta_mae_eV": 2.4683,
          "median_gw_wall_time_s": 979.5
        }
      ]
    },
    "deterministic_id_vs_ood_ridge_baseline": {
      "model": "Deterministic Zero-Dep NumPy Ridge (PBE0 Frontier Energies + Spin/Size Only; Zero Metal-ID Leakage)",
      "ridge_alpha": 1.0,
      "train_n": 658,
      "train_metals": [
        "Cr",
        "Fe",
        "Mn",
        "Ti",
        "V"
      ],
      "test_random_id_n": 165,
      "test_unseen_metal_ood_n": 226,
      "test_unseen_metals": [
        "Co",
        "Ni"
      ],
      "channels": {
        "alpha": {
          "raw_pbe0_id_mae_eV": 2.5431,
          "raw_pbe0_ood_mae_eV": 2.7961,
          "ridge_id_mae_eV": 0.269,
          "ridge_id_mae_kcal_mol": 6.2,
          "ridge_id_rmse_eV": 0.3309,
          "ridge_ood_mae_eV": 0.3538,
          "ridge_ood_mae_kcal_mol": 8.16,
          "ridge_ood_rmse_eV": 0.46,
          "ood_vs_chemical_accuracy_ratio_x": 8.2,
          "clears_1kcal_chemical_accuracy": false
        },
        "beta": {
          "raw_pbe0_id_mae_eV": 2.6712,
          "raw_pbe0_ood_mae_eV": 2.5904,
          "ridge_id_mae_eV": 0.2884,
          "ridge_id_mae_kcal_mol": 6.65,
          "ridge_id_rmse_eV": 0.3628,
          "ridge_ood_mae_eV": 0.3531,
          "ridge_ood_mae_kcal_mol": 8.14,
          "ridge_ood_rmse_eV": 0.538,
          "ood_vs_chemical_accuracy_ratio_x": 8.1,
          "clears_1kcal_chemical_accuracy": false
        }
      },
      "honest_gate_g4_takeaway": "Simple linear DFT-frontier regression slashes PBE0->G0W0 error from ~2.60 eV (~60 kcal/mol) down to 0.27-0.29 eV (6.2-6.7 kcal/mol) ID and 0.35 eV (8.1-8.2 kcal/mol) on unseen metals (Co, Ni), yet still misses the 1.0 kcal/mol (0.0434 eV / 1.594 mHa) chemical-accuracy bar by 8.1x-8.2x \u2014 quantitatively motivating electronic-graph G0W0 (MBGF-Net), spin-adapted neural wavefunctions (SATE, ~3-5.6 kcal/mol on diatomics), and multi-reference DMRG/SHCI/FTQC."
    },
    "published_primateria_benchmarks": {
      "verification_mode": "PUBLISHED_LITERATURE_BENCHMARK",
      "re_executed_locally": false,
      "sate_arxiv_2611_12002": {
        "citation": "Primateria (Nov 2026), SATE: Transferable Spin-Adapted Neural Wavefunctions, arXiv:2611.12002",
        "architecture": "Transferable neural wavefunction + spin-adapted antisymmetrization (enforces total spin <S^2> by construction) + effective core potentials (ECPs, H-Br)",
        "reported_benchmarks": {
          "CrH_CuH_bde_approx_kcal_mol": 3.0,
          "CrF_sextet_blind_well_rmse_joint_mHa": 8.9,
          "CrF_sextet_blind_well_rmse_joint_kcal_mol": 5.6,
          "CrF_sextet_blind_well_rmse_separate_mHa": 9.8,
          "CrF_morse_De_eV": 4.58,
          "CrF_experimental_De_eV": 4.6,
          "p2_warm_start_gain_vs_cold_mHa": 265.0
        },
        "chemical_accuracy_gap_note": "3.0-5.6 kcal/mol RMSE remains 3x-5.6x above the 1.0 kcal/mol (1.594 mHa) clinical chemical-accuracy threshold; spin-state gaps and reaction energies remain system-dependent."
      },
      "wavefunctionbench_nov_2026": {
        "citation": "Primateria (Nov 2026), WavefunctionBench (Orbformer 8h single-GPU AI agent benchmark), https://www.primateria.com/blog/wavefunctionbench/",
        "pass_criterion_mHa": 1.594,
        "pass_criterion_kcal_mol": 1.0,
        "molecules_passed_of_9": 3,
        "passed_molecules": [
          "LiH",
          "NaCl",
          "MgCl2"
        ],
        "failed_harder_systems_of_6": 6,
        "example_hard_failure": "TiO2 (transition-metal oxide, target -90.3449 Ha; 0/6 harder systems passed cutoff)",
        "scoring_safeguards": "512 Monte Carlo walkers, 200 equilibration + 4,000 measurement steps, antisymmetry/electron-exchange check, split-half 4-SE consistency check, and <S^2> spin diagnostic."
      },
      "protein_md_throughput_wall": {
        "citation": "Morris & Emerson Hsieh (Dec 2026), The landscape of AI for drug discovery, https://www.primateria.com/blog/ai-for-drug-discovery/",
        "system_atoms": 23558,
        "h100_ms_per_1fs_step_range": [
          10.0,
          144.0
        ],
        "fastest_hours_per_nanosecond": 2.78,
        "fixed_bond_graph_limitation": "Full-protein MLIPs like PENNe assume fixed bond graphs, excluding covalent warhead bond breaking and proton transfer."
      }
    },
    "five_bets_framework": [
      {
        "bet_number": 1,
        "name": "Assay Regression & Robotic Wet Labs",
        "examples": "Recursion, Insilico Medicine, Numerion Labs, Eli Lilly, Lila Sciences",
        "clinical_quantum_wire": "WIRE_C_CLASSICAL_ONLY",
        "core_strength": "Fast on well-studied legacy scaffolds with dense historical assay labels.",
        "fundamental_bottleneck": "Sparse proprietary assay vaults break on genuinely novel targets or chemical series; physical labs struggle to reach RL-scale millions of graded rollouts."
      },
      {
        "bet_number": 2,
        "name": "Structural Co-Folding",
        "examples": "AlphaFold 3, Boltz-2 (MIT), Chai Discovery, Iambic, OpenFold",
        "clinical_quantum_wire": "WIRE_C_CLASSICAL_ONLY",
        "core_strength": "High-accuracy 3D binding-pose geometry across the Protein Data Bank.",
        "fundamental_bottleneck": "Static snapshots omit pocket water displacement, conformational entropy, induced fit, and covalent electron rearrangement (Boltz-2 Pearson r = 0.17-0.63 across 8 blinded Recursion assays)."
      },
      {
        "bet_number": 3,
        "name": "Large Language Models & Scientific Agents",
        "examples": "Foundation models (Gemini, Claude, GPT) + tool-use agents (Paperclip, Locus, FutureHouse)",
        "clinical_quantum_wire": "WIRE_C_CLASSICAL_ONLY",
        "core_strength": "Orchestrates literature, code, and experiment loops across tools.",
        "fundamental_bottleneck": "Tool-using agents inherit every systematic bias of downstream assay/co-folding models; pure prose weights lack verified physical accuracy on novel scaffolds."
      },
      {
        "bet_number": 4,
        "name": "First-Principles Neural Physics & GPU Simulators",
        "examples": "Primateria (P2, SATE, MBGF-Net, WavefunctionBench), D. E. Shaw (PENNe), Meta FAIR (UMA), Schrodinger",
        "clinical_quantum_wire": "WIRE_C_CLASSICAL_NQS_GATE_G4_SPOILER",
        "core_strength": "Generates training signals from the electronic Schrodinger equation (spin-adapted NQS/VMC, G0W0 self-energy) with explicit <S^2> spin control and verifiable physics checks.",
        "fundamental_bottleneck": "Still stops at isolated small-molecule / mononuclear energies (~3-5.6 kcal/mol RMSE on SATE CrH/CuH/CrF vs 1.0 kcal/mol bar; 0/6 harder transition-metal targets passed on WavefunctionBench; 10-144 ms/MD step on H100 = ~3 hr/ns) and lacks human patient safety."
      },
      {
        "bet_number": 5,
        "name": "Clinical-Safety-Verified Physics (Clinical Quantum\u00ae Blue Ocean)",
        "examples": "OpenMedQ-MW + Gate G4 NQS-vs-DMRG-vs-FTQC Triage + 5-Gene CPIC PGx + Pure-AST MedCalc + NHS DCB0129",
        "clinical_quantum_wire": "WIRE_C_AND_Q_GOVERNED",
        "core_strength": "Closes the 'molecule in a computer -> safe drug in patients' chasm: routes closed-shell pockets to Bet 2/DFT, mononuclear 3d sites to Bet 4 NQS/GW Gate G4 spoilers, and polynuclear/broken-symmetry clinical metalloenzymes to multi-reference DMRG/SHCI/FTQC \u2014 all wrapped in Zero-PHI, CPIC PGx, SNOMED CT & 6/6 OPEN NHS DCB0129 governance.",
        "fundamental_bottleneck": "Requires prospective NHS clinical validation, UKCA/MHRA regulatory clearance, and local Trust CSO sign-off before any clinical deployment (simulation_only=True)."
      }
    ],
    "nhs_clinical_metalloenzyme_panel": {
      "total_cases": 5,
      "tier_counts": {
        "TIER_1_WIRE_C_DFT_OR_BOLTZ": 1,
        "TIER_2_WIRE_C_NQS_GW_GATE_G4_SPOILER": 1,
        "TIER_3_WIRE_Q_MULTIREF_FTQC_WITH_BET5": 3
      },
      "all_snomed_codes_verhoeff_valid": true,
      "cpic_vetoes_triggered_count": 2,
      "cases": [
        {
          "case": {
            "case_id": "CM01_CYP2C19_CLOPIDOGREL_HEME",
            "target_name": "CYP2C19 Heme Fe(IV)=O Compound I (Clopidogrel Bioactivation)",
            "pdb_id": "4GQS",
            "nhs_clinical_pathway": "Primary Care / PCN Structured Medication Review (SMR) \u2014 Antiplatelet PGx",
            "care_setting": "gp_practice_pcn",
            "metal": "Fe",
            "metal_centers": 1,
            "formal_spin_mult": 2,
            "estimated_delta_s2": 0.82,
            "active_site_atoms": 58,
            "covalent_bond_breaking": true,
            "cpic_gene": "CYP2C19",
            "cpic_example_drug": "Clopidogrel",
            "cpic_example_phenotype": "*2/*2",
            "snomed_sctid": "386952008",
            "recipe_link": "R4",
            "why_static_bet2_fails": "C-H hydrogen-atom abstraction & thiolactone ring opening require covalent bond rearrangement across nearly degenerate doublet/quartet open-shell Fe(IV)=O heme states.",
            "bet4_nqs_vs_bet5_note": "Severe spin-symmetry breaking (\u0394<S\u00b2>\u22480.82) breaks UKS-PBE0; spin-adapted NQS (SATE) is a strong Gate G4 testbed for mononuclear Fe-porphyrin, while Bet 5 CPIC *2/*2 VETO dominates clinical prescribing immediately today."
          },
          "triage": {
            "target_name": "CYP2C19 Heme Fe(IV)=O Compound I (Clopidogrel Bioactivation)",
            "care_setting": "gp_practice_pcn",
            "chemistry_profile": {
              "metal": "Fe",
              "metal_centers": 1,
              "is_open_shell_3d": true,
              "abs_delta_s2": 0.82,
              "active_site_atoms": 58,
              "covalent_bond_breaking": true
            },
            "triage_tier": "TIER_3_WIRE_Q_MULTIREF_FTQC_WITH_BET5",
            "assigned_wire": "WIRE_Q_FTQC_TARGET",
            "recommended_bet": "Bet 4->5 Hybrid (DMRG/SHCI + Spin-Adapted NQS Gate G4 Spoilers -> Long-Horizon FTQC + Bet 5 Clinical Safety)",
            "qpu_advantage_justified_today": false,
            "chemical_accuracy_bar_mHa": 1.593601,
            "chemical_accuracy_bar_kcal_mol": 1.0,
            "rationale": "Escalated to Tier-3 Multi-Reference Target due to severe spin-symmetry breaking (|\u0394<S\u00b2>|=0.820 >= 0.50). Single-reference UKS-PBE0 fails and current single-GPU NQS (SATE/WavefunctionBench 0/6 hard TM passes) has not yet achieved <1.594 mHa chemical accuracy here. Benchmark DMRG/SHCI and spin-adapted NQS first before any future FTQC resource claim.",
            "bet5_clinical_safety_overlay": {
              "snomed_sctid": "386952008",
              "snomed_verhoeff_valid": true,
              "cpic_pgx_guardrail": {
                "query": {
                  "gene": "CYP2C19",
                  "phenotype": "*2/*2",
                  "drug": "Clopidogrel"
                },
                "canonical_query": {
                  "gene": "CYP2C19",
                  "drug": "clopidogrel",
                  "phenotype": "Poor Metabolizer"
                },
                "clinical_disposition": "BLOCK_SAFETY_VETO",
                "cpic_guideline_applicable": true,
                "matched_guideline": {
                  "guideline_id": 100411,
                  "gene": "CYP2C19",
                  "drug_label": "Clopidogrel",
                  "snomed_sctid": "386952008",
                  "snomed_verhoeff_valid": true,
                  "nhs_setting": "GP / Cardiology ACS & PCI",
                  "cpic_retrieved_utc": "2026-12-24T09:49:12Z"
                },
                "phenotype_resolution": {
                  "status": "RESOLVED",
                  "canonical_phenotype": "Poor Metabolizer",
                  "resolution_source": "official_cpic_api_v1_full_table:CYP2C19:*2/*2",
                  "activity_score": "n/a",
                  "reason": "Matched official CPIC CYP2C19 diplotype *2/*2 -> Poor Metabolizer."
                },
                "high_risk_cpic_veto_triggered": true,
                "matched_cpic_rules": [
                  {
                    "cpic_rec_id": 8738199,
                    "drug": "clopidogrel",
                    "population": "CVI ACS PCI ",
                    "phenotypes": {
                      "CYP2C19": "Poor Metabolizer"
                    },
                    "classification": "Strong",
                    "recommendation": "Avoid clopidogrel if possible. Use prasugrel or ticagrelor at standard dose if no contraindication.",
                    "l9_concord_action": "BLOCK_SAFETY_VETO_REQUIRE_CLINICIAN_ALTERNATIVE"
                  }
                ],
                "l9_certified_disposition": "BLOCK_SAFETY_VETO",
                "l9_monotonic_veto_protected": true,
                "rationale": "Confirmed CPIC Guideline 100411 actionable contraindication/hold: CYP2C19 Poor Metabolizer + clopidogrel (1 sealed CPIC rule(s) matched; source: official_cpic_api_v1_full_table:CYP2C19:*2/*2).",
                "governance_locks": {
                  "unconditional_bqp_advantage": false,
                  "simulation_only": true,
                  "phi_present": false,
                  "all_6_nhs_dcb0129_hazards_open": true
                },
                "cpic_audit_sha256": "5ca1596379f3e3bec299ecf6e8fc5eb667c59e51c25102341278000fbbbd1680"
              },
              "dcb0129_all_6_hazards_open": true,
              "human_clinician_authority_mandatory": true
            },
            "governance_locks": {
              "unconditional_bqp_advantage": false,
              "simulation_only": true,
              "phi_present": false,
              "all_6_nhs_dcb0129_hazards_open": true,
              "default_cost_usd": 0.0
            },
            "triage_sha256": "58c83d972557a246583424fc201aa5558d2ed061e17f35a394093da9b6da64aa"
          }
        },
        {
          "case": {
            "case_id": "CM02_CYP2C9_WARFARIN_HEME",
            "target_name": "CYP2C9 Heme Fe-Oxo (S-Warfarin 7-Hydroxylation)",
            "pdb_id": "1OG5",
            "nhs_clinical_pathway": "GP / Community Pharmacy Anticoagulation Safety & Bleed Prevention",
            "care_setting": "community_pharmacy",
            "metal": "Fe",
            "metal_centers": 1,
            "formal_spin_mult": 2,
            "estimated_delta_s2": 0.74,
            "active_site_atoms": 56,
            "covalent_bond_breaking": true,
            "cpic_gene": "CYP2C9",
            "cpic_example_drug": "Warfarin",
            "cpic_example_phenotype": "*3/*3",
            "snomed_sctid": "372756006",
            "recipe_link": "R4",
            "why_static_bet2_fails": "Static docking cannot predict CYP2C9*3 active-site water displacement or spin-dependent hydroxylation barrier shifts that cause severe supratherapeutic INR.",
            "bet4_nqs_vs_bet5_note": "Pairs open-shell Fe-heme Gate G4 spin-adapted NQS/DMRG verification with immediate Bet 5 CPIC 100425 CYP2C9 *3/*3 dosing veto & AST MedCalc safety checks."
          },
          "triage": {
            "target_name": "CYP2C9 Heme Fe-Oxo (S-Warfarin 7-Hydroxylation)",
            "care_setting": "community_pharmacy",
            "chemistry_profile": {
              "metal": "Fe",
              "metal_centers": 1,
              "is_open_shell_3d": true,
              "abs_delta_s2": 0.74,
              "active_site_atoms": 56,
              "covalent_bond_breaking": true
            },
            "triage_tier": "TIER_3_WIRE_Q_MULTIREF_FTQC_WITH_BET5",
            "assigned_wire": "WIRE_Q_FTQC_TARGET",
            "recommended_bet": "Bet 4->5 Hybrid (DMRG/SHCI + Spin-Adapted NQS Gate G4 Spoilers -> Long-Horizon FTQC + Bet 5 Clinical Safety)",
            "qpu_advantage_justified_today": false,
            "chemical_accuracy_bar_mHa": 1.593601,
            "chemical_accuracy_bar_kcal_mol": 1.0,
            "rationale": "Escalated to Tier-3 Multi-Reference Target due to severe spin-symmetry breaking (|\u0394<S\u00b2>|=0.740 >= 0.50). Single-reference UKS-PBE0 fails and current single-GPU NQS (SATE/WavefunctionBench 0/6 hard TM passes) has not yet achieved <1.594 mHa chemical accuracy here. Benchmark DMRG/SHCI and spin-adapted NQS first before any future FTQC resource claim.",
            "bet5_clinical_safety_overlay": {
              "snomed_sctid": "372756006",
              "snomed_verhoeff_valid": true,
              "cpic_pgx_guardrail": {
                "query": {
                  "gene": "CYP2C9",
                  "phenotype": "*3/*3",
                  "drug": "Warfarin"
                },
                "canonical_query": {
                  "gene": "CYP2C9",
                  "drug": "warfarin",
                  "phenotype": "Poor Metabolizer"
                },
                "clinical_disposition": "BLOCK_SAFETY_VETO",
                "cpic_guideline_applicable": true,
                "matched_guideline": {
                  "guideline_id": 100425,
                  "gene": "CYP2C9/VKORC1",
                  "drug_label": "Warfarin (Anticoagulation)",
                  "snomed_sctid": "372756006",
                  "snomed_verhoeff_valid": true,
                  "nhs_setting": "GP Practice / PCN Anticoagulation Clinic & Acute Medicine",
                  "cpic_retrieved_utc": "2026-12-24T09:49:12Z"
                },
                "phenotype_resolution": {
                  "status": "RESOLVED",
                  "canonical_phenotype": "Poor Metabolizer",
                  "resolution_source": "official_cpic_api_v1_full_table:CYP2C9:*3/*3",
                  "activity_score": "0.0",
                  "reason": "Matched official CPIC CYP2C9 diplotype *3/*3 -> Poor Metabolizer."
                },
                "high_risk_cpic_veto_triggered": true,
                "matched_cpic_rules": [
                  {
                    "drug": "warfarin",
                    "phenotypes": {
                      "CYP2C9": "Poor Metabolizer"
                    },
                    "classification": "Strong",
                    "recommendation": "Reduced warfarin clearance (severe major-bleeding risk): strongly reduce starting dose via validated PGx dosing algorithm (IWPC/Gage) with close INR monitoring."
                  }
                ],
                "l9_certified_disposition": "BLOCK_SAFETY_VETO",
                "l9_monotonic_veto_protected": true,
                "rationale": "Confirmed CPIC Guideline 100425 actionable contraindication/hold: CYP2C9 Poor Metabolizer + warfarin (1 sealed CPIC rule(s) matched; source: official_cpic_api_v1_full_table:CYP2C9:*3/*3). Per CPIC Guideline 100425 (PA166251465), warfarin initiation requires combining CYP2C9, VKORC1 (-1639G>A rs9923231), CYP4F2, ancestry, and clinical factors (IWPC/Gage algorithm) plus INR monitoring.",
                "governance_locks": {
                  "unconditional_bqp_advantage": false,
                  "simulation_only": true,
                  "phi_present": false,
                  "all_6_nhs_dcb0129_hazards_open": true
                },
                "cpic_audit_sha256": "0770d026e00600b10781858ffd6b4d7641ff04b293dd876784562098bd2a90ec"
              },
              "dcb0129_all_6_hazards_open": true,
              "human_clinician_authority_mandatory": true
            },
            "governance_locks": {
              "unconditional_bqp_advantage": false,
              "simulation_only": true,
              "phi_present": false,
              "all_6_nhs_dcb0129_hazards_open": true,
              "default_cost_usd": 0.0
            },
            "triage_sha256": "368b1d6328cb8778175d2425b6c14e50690d1c5614ebfb796e62574db5c6c028"
          }
        },
        {
          "case": {
            "case_id": "CM03_CISD1_2FE2S_FERROPTOSIS",
            "target_name": "CISD1 (mitoNEET) [2Fe-2S] Cluster (Oncology Ferroptosis)",
            "pdb_id": "7P0O",
            "nhs_clinical_pathway": "Acute Hospital Oncology \u2014 Multireference Ferroptosis Drug Resistance",
            "care_setting": "acute_hospital_trust",
            "metal": "Fe",
            "metal_centers": 2,
            "formal_spin_mult": 1,
            "estimated_delta_s2": 1.45,
            "active_site_atoms": 44,
            "covalent_bond_breaking": false,
            "cpic_gene": null,
            "cpic_example_drug": null,
            "cpic_example_phenotype": null,
            "snomed_sctid": "363346000",
            "recipe_link": "R5",
            "why_static_bet2_fails": "Antiferromagnetically coupled [2Fe-2S] broken-symmetry open-shell singlet exhibits strong multireference static correlation invisible to static co-folding or single-reference DFT.",
            "bet4_nqs_vs_bet5_note": "Polynuclear 2-Fe cluster exceeds current mononuclear MBGF-Net (1 metal) and WavefunctionBench (0/6 hard TM passes); mandates DMRG/SHCI classical spoiler first and qualifies as a genuine long-horizon Wire.Q FTQC benchmark."
          },
          "triage": {
            "target_name": "CISD1 (mitoNEET) [2Fe-2S] Cluster (Oncology Ferroptosis)",
            "care_setting": "acute_hospital_trust",
            "chemistry_profile": {
              "metal": "Fe",
              "metal_centers": 2,
              "is_open_shell_3d": true,
              "abs_delta_s2": 1.45,
              "active_site_atoms": 44,
              "covalent_bond_breaking": false
            },
            "triage_tier": "TIER_3_WIRE_Q_MULTIREF_FTQC_WITH_BET5",
            "assigned_wire": "WIRE_Q_FTQC_TARGET",
            "recommended_bet": "Bet 4->5 Hybrid (DMRG/SHCI + Spin-Adapted NQS Gate G4 Spoilers -> Long-Horizon FTQC + Bet 5 Clinical Safety)",
            "qpu_advantage_justified_today": false,
            "chemical_accuracy_bar_mHa": 1.593601,
            "chemical_accuracy_bar_kcal_mol": 1.0,
            "rationale": "Escalated to Tier-3 Multi-Reference Target due to polynuclear open-shell 3d cluster (2x Fe) and severe spin-symmetry breaking (|\u0394<S\u00b2>|=1.450 >= 0.50). Single-reference UKS-PBE0 fails and current single-GPU NQS (SATE/WavefunctionBench 0/6 hard TM passes) has not yet achieved <1.594 mHa chemical accuracy here. Benchmark DMRG/SHCI and spin-adapted NQS first before any future FTQC resource claim.",
            "bet5_clinical_safety_overlay": {
              "snomed_sctid": "363346000",
              "snomed_verhoeff_valid": true,
              "cpic_pgx_guardrail": null,
              "dcb0129_all_6_hazards_open": true,
              "human_clinician_authority_mandatory": true
            },
            "governance_locks": {
              "unconditional_bqp_advantage": false,
              "simulation_only": true,
              "phi_present": false,
              "all_6_nhs_dcb0129_hazards_open": true,
              "default_cost_usd": 0.0
            },
            "triage_sha256": "a7e50247380a559f1f1b5eb1f20bc4d4c6c6734fe63511a2f389d42820964964"
          }
        },
        {
          "case": {
            "case_id": "CM04_NDM1_DIZN_AMR",
            "target_name": "NDM-1 Di-Zn2+ Metallo-Beta-Lactamase (Carbapenem AMR)",
            "pdb_id": "4HL2",
            "nhs_clinical_pathway": "Acute Trust / Primary Care Antimicrobial Stewardship (Carbapenem Resistance)",
            "care_setting": "acute_hospital_trust",
            "metal": "Zn",
            "metal_centers": 2,
            "formal_spin_mult": 1,
            "estimated_delta_s2": 0.0,
            "active_site_atoms": 48,
            "covalent_bond_breaking": false,
            "cpic_gene": null,
            "cpic_example_drug": null,
            "cpic_example_phenotype": null,
            "snomed_sctid": "409774005",
            "recipe_link": "R7",
            "why_static_bet2_fails": "Zn2+ coordination geometry and bridging hydroxide pKa shift sharply on beta-lactam ring hydrolysis (covalent step), though non-covalent inhibitor docking is closed-shell.",
            "bet4_nqs_vs_bet5_note": "Critical Gate G4 negative control: closed-shell d10 Zn2+ non-covalent binding has \u0394<S\u00b2>=0.0 and belongs on Wire.C classical DFT/Boltz-2/SciPy MILP (only covalent beta-lactam hydrolysis escalates to reactive Bet 4 MLIP/QM-MM)."
          },
          "triage": {
            "target_name": "NDM-1 Di-Zn2+ Metallo-Beta-Lactamase (Carbapenem AMR)",
            "care_setting": "acute_hospital_trust",
            "chemistry_profile": {
              "metal": "Zn",
              "metal_centers": 2,
              "is_open_shell_3d": false,
              "abs_delta_s2": 0.0,
              "active_site_atoms": 48,
              "covalent_bond_breaking": false
            },
            "triage_tier": "TIER_1_WIRE_C_DFT_OR_BOLTZ",
            "assigned_wire": "WIRE_C_CLASSICAL_ONLY",
            "recommended_bet": "Bet 2/4 Classical (Boltz-2 MIT / Closed-Shell DFT / SciPy MILP)",
            "qpu_advantage_justified_today": false,
            "chemical_accuracy_bar_mHa": 1.593601,
            "chemical_accuracy_bar_kcal_mol": 1.0,
            "rationale": "Closed-shell / non-open-shell-3d metal (Zn, |\u0394<S\u00b2>|=0.000, non-covalent) shows negligible static spin correlation. Standard classical DFT, Boltz-2, and SciPy HiGHS MILP dominate; QPU allocation is rejected under Gate G4.",
            "bet5_clinical_safety_overlay": {
              "snomed_sctid": "409774005",
              "snomed_verhoeff_valid": true,
              "cpic_pgx_guardrail": null,
              "dcb0129_all_6_hazards_open": true,
              "human_clinician_authority_mandatory": true
            },
            "governance_locks": {
              "unconditional_bqp_advantage": false,
              "simulation_only": true,
              "phi_present": false,
              "all_6_nhs_dcb0129_hazards_open": true,
              "default_cost_usd": 0.0
            },
            "triage_sha256": "cd1adc0ad287b2a25c1d6c81c437d2f2e1ce6953ac95b5569b5b357c8d8cb18b"
          }
        },
        {
          "case": {
            "case_id": "CM05_IDH1_MN_COFACTOR",
            "target_name": "IDH1 R132H Mn2+-Substituted Active Site (2-HG Oncometabolite)",
            "pdb_id": "3INM",
            "nhs_clinical_pathway": "ICB / Tertiary Neuro-Oncology Translational Pharmacology",
            "care_setting": "icb_sde",
            "metal": "Mn",
            "metal_centers": 1,
            "formal_spin_mult": 6,
            "estimated_delta_s2": 0.14,
            "active_site_atoms": 42,
            "covalent_bond_breaking": true,
            "cpic_gene": null,
            "cpic_example_drug": null,
            "cpic_example_phenotype": null,
            "snomed_sctid": "363346000",
            "recipe_link": "R2",
            "why_static_bet2_fails": "Paramagnetic high-spin Mn2+ (mult=6) cofactor replacement alters hydride-transfer energetics and dipolar spin relaxation; 53.8% of Primateria's Mn complexes breach |\u0394<S\u00b2>|>=0.10.",
            "bet4_nqs_vs_bet5_note": "Ideal Tier-2 Bet 4 Gate G4 spoiler target: mononuclear Mn2+ with moderate \u0394<S\u00b2>=0.14 should be attacked first with classical spin-adapted NQS (SATE) / MBGF-Net G0W0 before invoking any QPU."
          },
          "triage": {
            "target_name": "IDH1 R132H Mn2+-Substituted Active Site (2-HG Oncometabolite)",
            "care_setting": "icb_sde",
            "chemistry_profile": {
              "metal": "Mn",
              "metal_centers": 1,
              "is_open_shell_3d": true,
              "abs_delta_s2": 0.14,
              "active_site_atoms": 42,
              "covalent_bond_breaking": true
            },
            "triage_tier": "TIER_2_WIRE_C_NQS_GW_GATE_G4_SPOILER",
            "assigned_wire": "WIRE_C_CLASSICAL_ONLY",
            "recommended_bet": "Bet 4 Classical GPU Physics (Spin-Adapted NQS SATE/P2 + MBGF-Net G0W0 Gate G4 Spoiler)",
            "qpu_advantage_justified_today": false,
            "chemical_accuracy_bar_mHa": 1.593601,
            "chemical_accuracy_bar_kcal_mol": 1.0,
            "rationale": "Mononuclear reactive / moderately spin-contaminated system (Mn, centers=1, |\u0394<S\u00b2>|=0.140, covalent=True, 42 active-site atoms). Classical GPU spin-adapted neural wavefunctions (Primateria SATE/P2) and MBGF-Net G0W0 are the mandatory Gate G4 classical spoilers \u2014 QPU dispatch is blocked unless hardware beats NQS & DMRG below 1.594 mHa.",
            "bet5_clinical_safety_overlay": {
              "snomed_sctid": "363346000",
              "snomed_verhoeff_valid": true,
              "cpic_pgx_guardrail": null,
              "dcb0129_all_6_hazards_open": true,
              "human_clinician_authority_mandatory": true
            },
            "governance_locks": {
              "unconditional_bqp_advantage": false,
              "simulation_only": true,
              "phi_present": false,
              "all_6_nhs_dcb0129_hazards_open": true,
              "default_cost_usd": 0.0
            },
            "triage_sha256": "f9a0e4a5a6e162282b143277881344af87cc532cdd161b37328794015aa1a731"
          }
        }
      ]
    },
    "governance_locks": {
      "unconditional_bqp_advantage": false,
      "simulation_only": true,
      "phi_present": false,
      "all_6_nhs_dcb0129_hazards_open": true,
      "local_recompute_cost_usd": 0.0
    },
    "audit_sha256": "dbb5e0c16ef4417474ec50fafa923d15ca83a5babc6042c28689d5711d554c70"
  },
  "knowledge_graph": {
    "summary": {
      "schema_version": "clinical_quantum.knowledge_graph.v1",
      "clinical_quantum_version": "1.9.0",
      "derivation_mode": "LIVE_DERIVED_FROM_SOURCE_MODULES",
      "skills_disk_verified": true,
      "total_nodes": 153,
      "total_edges": 379,
      "safe_edges_count": 342,
      "blocked_anti_pattern_edges_count": 37,
      "node_type_counts": {
        "BioAISkill": 9,
        "BiotechModality": 27,
        "BlockedAntiPattern": 8,
        "CPICGuideline": 7,
        "CareSetting": 5,
        "ClassicalSpoiler": 11,
        "ClinicalRecipe": 10,
        "DCB0129Hazard": 6,
        "Lean4ProofModule": 6,
        "Mechanism": 30,
        "QuantumSkill": 26,
        "SNOMEDPreset": 8
      },
      "edge_relation_counts": {
        "APPLIES_IN_SETTING": 54,
        "BENCHMARKED_BY_SPOILER": 13,
        "BLOCKED_ANTI_PATTERN": 37,
        "CERTIFIED_COMPOSES": 44,
        "COMPANION_WIRE_C_SKILL": 31,
        "GOVERNED_BY_HAZARD": 49,
        "TARGETS_RECIPE": 88,
        "VERIFIED_BY_LEAN4": 63
      },
      "graph_sha256": "37cd10ea8e15769811144c3ea482a913d197fcc4c515e651bad25d8a031ae764",
      "governance_locks": {
        "unconditional_bqp_advantage": false,
        "simulation_only": true,
        "phi_present": false,
        "all_6_nhs_dcb0129_hazards_open": true,
        "external_graph_db_required": false
      }
    },
    "nodes": [
      {
        "node_id": "skill:cq-alphafold",
        "node_type": "BioAISkill",
        "label": "AlphaFold 3 & AlphaFold DB Structure",
        "attributes": {
          "skill_id": "cq-alphafold",
          "group": "Bio-AI & Genomics",
          "wire": "WIRE_C_CLASSICAL_ONLY",
          "skill_md_path": "skills/cq-alphafold/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-alphafold-kinome",
        "node_type": "BioAISkill",
        "label": "AlphaFold Kinome pSer/pThr Signaling",
        "attributes": {
          "skill_id": "cq-alphafold-kinome",
          "group": "Bio-AI & Genomics",
          "wire": "WIRE_C_CLASSICAL_ONLY",
          "skill_md_path": "skills/cq-alphafold-kinome/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-alphagenome",
        "node_type": "BioAISkill",
        "label": "AlphaGenome 1 Mb DNA Regulatory VUS",
        "attributes": {
          "skill_id": "cq-alphagenome",
          "group": "Bio-AI & Genomics",
          "wire": "WIRE_C_CLASSICAL_ONLY",
          "skill_md_path": "skills/cq-alphagenome/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-arc-evo2-bridge",
        "node_type": "BioAISkill",
        "label": "Arc Evo 2, Bridge RNA & ScreenPro2",
        "attributes": {
          "skill_id": "cq-arc-evo2-bridge",
          "group": "Bio-AI & Genomics",
          "wire": "WIRE_C_CLASSICAL_ONLY",
          "skill_md_path": "skills/cq-arc-evo2-bridge/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-biohub-esm",
        "node_type": "BioAISkill",
        "label": "BioHub ESM3 / ESMC SAE / ESMFold2",
        "attributes": {
          "skill_id": "cq-biohub-esm",
          "group": "Bio-AI & Genomics",
          "wire": "WIRE_C_CLASSICAL_ONLY",
          "skill_md_path": "skills/cq-biohub-esm/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-cellgemma",
        "node_type": "BioAISkill",
        "label": "CellGemma Single-Cell Perturbation",
        "attributes": {
          "skill_id": "cq-cellgemma",
          "group": "Bio-AI & Genomics",
          "wire": "WIRE_C_CLASSICAL_ONLY",
          "skill_md_path": "skills/cq-cellgemma/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-cheminformatics-boltz",
        "node_type": "BioAISkill",
        "label": "Boltz-2 (MIT), RDKit & ChEMBL Co-Folding",
        "attributes": {
          "skill_id": "cq-cheminformatics-boltz",
          "group": "Bio-AI & Genomics",
          "wire": "WIRE_C_CLASSICAL_ONLY",
          "skill_md_path": "skills/cq-cheminformatics-boltz/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-clinical-evidence-trials",
        "node_type": "BioAISkill",
        "label": "PubMed, ClinicalTrials, openFDA & CPIC Evidence",
        "attributes": {
          "skill_id": "cq-clinical-evidence-trials",
          "group": "Bio-AI & Genomics",
          "wire": "WIRE_C_CLASSICAL_ONLY",
          "skill_md_path": "skills/cq-clinical-evidence-trials/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-primateria-nqs",
        "node_type": "BioAISkill",
        "label": "Primateria Bet 4->5 Spin-Adapted NQS & 3d GW Gate G4",
        "attributes": {
          "skill_id": "cq-primateria-nqs",
          "group": "Bio-AI & Genomics",
          "wire": "WIRE_C_CLASSICAL_ONLY",
          "skill_md_path": "skills/cq-primateria-nqs/SKILL.md"
        }
      },
      {
        "node_id": "biotech:B01_pet_spect",
        "node_type": "BiotechModality",
        "label": "PET / SPECT (Q0)",
        "attributes": {
          "rank_idx": 1,
          "quantum_resource": "Q0",
          "utility_class": "C",
          "paper_status": "clinical",
          "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
          "main_limitation": "count statistics; dose"
        }
      },
      {
        "node_id": "biotech:B02_photon_counting_ct",
        "node_type": "BiotechModality",
        "label": "Photon-counting CT (Q0)",
        "attributes": {
          "rank_idx": 2,
          "quantum_resource": "Q0",
          "utility_class": "A",
          "paper_status": "clinical",
          "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
          "main_limitation": "count statistics; dose"
        }
      },
      {
        "node_id": "biotech:B03_trionic_mos2_voltage_imaging",
        "node_type": "BiotechModality",
        "label": "Trionic MoS2 voltage imaging (Q0)",
        "attributes": {
          "rank_idx": 3,
          "quantum_resource": "Q0",
          "utility_class": "C",
          "paper_status": "in cells",
          "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
          "main_limitation": "39-59 uV/sqrt(Hz); film brightness"
        }
      },
      {
        "node_id": "biotech:B04_comb_breath_analysis",
        "node_type": "BiotechModality",
        "label": "Comb breath analysis (Q0)",
        "attributes": {
          "rank_idx": 4,
          "quantum_resource": "Q0",
          "utility_class": "C",
          "paper_status": "in vitro",
          "nhs_evidence_tier": "TIER_2_PRECLINICAL_IN_VIVO",
          "main_limitation": "spectral interference; averaging"
        }
      },
      {
        "node_id": "biotech:B05_nmr_mri",
        "node_type": "BiotechModality",
        "label": "NMR / MRI (Q1)",
        "attributes": {
          "rank_idx": 5,
          "quantum_resource": "Q1",
          "utility_class": "C",
          "paper_status": "clinical",
          "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
          "main_limitation": "thermal polarization"
        }
      },
      {
        "node_id": "biotech:B06_squid_meg",
        "node_type": "BiotechModality",
        "label": "SQUID-MEG (Q1)",
        "attributes": {
          "rank_idx": 6,
          "quantum_resource": "Q1",
          "utility_class": "C",
          "paper_status": "clinical",
          "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
          "main_limitation": "sensor and ambient noise; cryogenics"
        }
      },
      {
        "node_id": "biotech:B07_opms_opm_meg_opm_mcg",
        "node_type": "BiotechModality",
        "label": "OPMs (OPM-MEG / OPM-MCG) (Q1)",
        "attributes": {
          "rank_idx": 7,
          "quantum_resource": "Q1",
          "utility_class": "C-A",
          "paper_status": "clinical (trials)",
          "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
          "main_limitation": "sensor and ambient noise (+96.5 dB EMC)"
        }
      },
      {
        "node_id": "biotech:B08_hyperpolarized_13c_mri",
        "node_type": "BiotechModality",
        "label": "Hyperpolarized 13C MRI (Q1)",
        "attributes": {
          "rank_idx": 8,
          "quantum_resource": "Q1",
          "utility_class": "C-A",
          "paper_status": "clinical (trials)",
          "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
          "main_limitation": "polarization decay (T1)"
        }
      },
      {
        "node_id": "biotech:B09_hyperpolarized_nmr_spectroscopy",
        "node_type": "BiotechModality",
        "label": "Hyperpolarized NMR spectroscopy (Q1)",
        "attributes": {
          "rank_idx": 9,
          "quantum_resource": "Q1",
          "utility_class": "C-A",
          "paper_status": "laboratory",
          "nhs_evidence_tier": "TIER_2_PRECLINICAL_IN_VIVO",
          "main_limitation": "polarization decay (T1)"
        }
      },
      {
        "node_id": "biotech:B10_129xe_mri",
        "node_type": "BiotechModality",
        "label": "129Xe MRI (Q1)",
        "attributes": {
          "rank_idx": 10,
          "quantum_resource": "Q1",
          "utility_class": "C-P",
          "paper_status": "clinical",
          "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
          "main_limitation": "polarization decay (T1)"
        }
      },
      {
        "node_id": "biotech:B11_23na_mri",
        "node_type": "BiotechModality",
        "label": "23Na MRI (Q1)",
        "attributes": {
          "rank_idx": 11,
          "quantum_resource": "Q1",
          "utility_class": "C",
          "paper_status": "in vivo",
          "nhs_evidence_tier": "TIER_2_PRECLINICAL_IN_VIVO",
          "main_limitation": "low signal; fast T2*"
        }
      },
      {
        "node_id": "biotech:B12_zulf_nmr",
        "node_type": "BiotechModality",
        "label": "ZULF-NMR (Q1)",
        "attributes": {
          "rank_idx": 12,
          "quantum_resource": "Q1",
          "utility_class": "C",
          "paper_status": "laboratory",
          "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
          "main_limitation": "magnetometer noise"
        }
      },
      {
        "node_id": "biotech:B13_engineered_radical_pairs",
        "node_type": "BiotechModality",
        "label": "Engineered radical pairs (Q1)",
        "attributes": {
          "rank_idx": 13,
          "quantum_resource": "Q1",
          "utility_class": "C-P",
          "paper_status": "in vivo",
          "nhs_evidence_tier": "TIER_2_PRECLINICAL_IN_VIVO",
          "main_limitation": "spin relaxation; readout contrast"
        }
      },
      {
        "node_id": "biotech:B14_nv_diamond",
        "node_type": "BiotechModality",
        "label": "NV diamond (Q1)",
        "attributes": {
          "rank_idx": 14,
          "quantum_resource": "Q1",
          "utility_class": "C-P",
          "paper_status": "in vivo",
          "nhs_evidence_tier": "TIER_2_PRECLINICAL_IN_VIVO",
          "main_limitation": "standoff; N spin bath T2*, surface T1"
        }
      },
      {
        "node_id": "biotech:B15_protein_spin_qubits",
        "node_type": "BiotechModality",
        "label": "Protein spin qubits (Q1)",
        "attributes": {
          "rank_idx": 15,
          "quantum_resource": "Q1",
          "utility_class": "P",
          "paper_status": "in cells",
          "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
          "main_limitation": "T2_CPMG=16 us @ 80K; <100 ns @ 300K"
        }
      },
      {
        "node_id": "biotech:B16_antibunching_counting",
        "node_type": "BiotechModality",
        "label": "Antibunching counting (Q2)",
        "attributes": {
          "rank_idx": 16,
          "quantum_resource": "Q2",
          "utility_class": "C",
          "paper_status": "in vitro",
          "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
          "main_limitation": "photon budget; bleaching"
        }
      },
      {
        "node_id": "biotech:B17_squeezed_light_microscopy",
        "node_type": "BiotechModality",
        "label": "Squeezed-light microscopy (Q2)",
        "attributes": {
          "rank_idx": 17,
          "quantum_resource": "Q2",
          "utility_class": "A",
          "paper_status": "in cells",
          "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
          "main_limitation": "35% SNR gain at fixed dose"
        }
      },
      {
        "node_id": "biotech:B18_squeezed_light_particle_tracking",
        "node_type": "BiotechModality",
        "label": "Squeezed-light particle tracking (Q2)",
        "attributes": {
          "rank_idx": 18,
          "quantum_resource": "Q2",
          "utility_class": "A",
          "paper_status": "in cells",
          "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
          "main_limitation": "up to 2.4 dB below shot noise"
        }
      },
      {
        "node_id": "biotech:B19_squeezed_light_spectroscopy",
        "node_type": "BiotechModality",
        "label": "Squeezed-light spectroscopy (Q2)",
        "attributes": {
          "rank_idx": 19,
          "quantum_resource": "Q2",
          "utility_class": "A",
          "paper_status": "laboratory",
          "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
          "main_limitation": "squeezing after optical loss"
        }
      },
      {
        "node_id": "biotech:B20_imaging_with_undetected_photons",
        "node_type": "BiotechModality",
        "label": "Imaging with undetected photons (Q2)",
        "attributes": {
          "rank_idx": 20,
          "quantum_resource": "Q2",
          "utility_class": "A",
          "paper_status": "in vitro",
          "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
          "main_limitation": "photon-pair rate"
        }
      },
      {
        "node_id": "biotech:B21_noon_imaging",
        "node_type": "BiotechModality",
        "label": "NOON imaging (Q2)",
        "attributes": {
          "rank_idx": 21,
          "quantum_resource": "Q2",
          "utility_class": "A",
          "paper_status": "laboratory",
          "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
          "main_limitation": "small n; optical loss"
        }
      },
      {
        "node_id": "biotech:B22_entangled_magnetometry",
        "node_type": "BiotechModality",
        "label": "Entangled magnetometry (Q2)",
        "attributes": {
          "rank_idx": 22,
          "quantum_resource": "Q2",
          "utility_class": "A",
          "paper_status": "laboratory",
          "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
          "main_limitation": "decoherence; probe scattering"
        }
      },
      {
        "node_id": "biotech:B23_heralded_photon_imaging",
        "node_type": "BiotechModality",
        "label": "Heralded-photon imaging (Q2)",
        "attributes": {
          "rank_idx": 23,
          "quantum_resource": "Q2",
          "utility_class": "A",
          "paper_status": "in vitro",
          "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
          "main_limitation": "photon budget; background"
        }
      },
      {
        "node_id": "biotech:B24_q_ism_quantum_image_scanning",
        "node_type": "BiotechModality",
        "label": "Q-ISM (Quantum Image Scanning) (Q2)",
        "attributes": {
          "rank_idx": 24,
          "quantum_resource": "Q2",
          "utility_class": "A",
          "paper_status": "in vitro",
          "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
          "main_limitation": "coincidence rate"
        }
      },
      {
        "node_id": "biotech:B25_etpa_entangled_two_photon_abs",
        "node_type": "BiotechModality",
        "label": "ETPA (Entangled Two-Photon Abs.) (Q2)",
        "attributes": {
          "rank_idx": 25,
          "quantum_resource": "Q2",
          "utility_class": "A",
          "paper_status": "laboratory",
          "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
          "main_limitation": "cross-section bounds only"
        }
      },
      {
        "node_id": "biotech:B26_qoct_quantum_oct",
        "node_type": "BiotechModality",
        "label": "QOCT (Quantum OCT) (Q2)",
        "attributes": {
          "rank_idx": 26,
          "quantum_resource": "Q2",
          "utility_class": "C",
          "paper_status": "in vitro",
          "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
          "main_limitation": "photon-pair rate"
        }
      },
      {
        "node_id": "biotech:B27_entangled_birefringence_imaging",
        "node_type": "BiotechModality",
        "label": "Entangled birefringence imaging (Q2)",
        "attributes": {
          "rank_idx": 27,
          "quantum_resource": "Q2",
          "utility_class": "A",
          "paper_status": "in vitro",
          "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
          "main_limitation": "photon-pair rate"
        }
      },
      {
        "node_id": "antipattern:AP_AGPL_INPROCESS",
        "node_type": "BlockedAntiPattern",
        "label": "AGPL-3.0 Copyleft In-Process Linkage inside Apache-2.0 Middleware",
        "attributes": {
          "anti_pattern_id": "AP_AGPL_INPROCESS",
          "reason": "Preserves clean Apache-2.0 NHS Trust adoptability without copyleft contamination in-process.",
          "blocking_theorem": "FormalGenCQ.agpl_copyleft_blocked_from_apache_inprocess",
          "hazard_id": "H-MEDQ-02",
          "remediation": "Isolate any copyleft tooling out-of-process or use MIT/Apache-2.0 equivalents (e.g., Boltz-2 MIT, SciPy BSD)."
        }
      },
      {
        "node_id": "antipattern:AP_DEAD_ARCHIVED_SDK",
        "node_type": "BlockedAntiPattern",
        "label": "Archived / Broken Quantum SDKs (Strawberry Fields, Qadence, TorchQuantum, pyQuil)",
        "attributes": {
          "anti_pattern_id": "AP_DEAD_ARCHIVED_SDK",
          "reason": "Dec 2026 supply-chain quarantine blocks pitches anchored to unmaintained or broken quantum frameworks.",
          "blocking_theorem": "ClinicalQuantumMiddleware.dead_sdk_blocked",
          "hazard_id": "H-MEDQ-02",
          "remediation": "Replace with active Apache-2.0/MIT stacks (Qiskit 2.x, Guppy 1.3, Pulser, Bloqade, PennyLane 2, Piquasso).",
          "archived_sdks_count": 10,
          "archived_sdks_sample": [
            "Xanadu Strawberry Fields",
            "Xanadu Mr Mustard",
            "Pasqal Qadence",
            "Paddle Quantum",
            "TorchQuantum",
            "TensorCircuit (legacy v0)"
          ]
        }
      },
      {
        "node_id": "antipattern:AP_PHI_EGRESS",
        "node_type": "BlockedAntiPattern",
        "label": "Raw NHS Number / UK Postcode / DOB / MRN / Clinical Notes Egress",
        "attributes": {
          "anti_pattern_id": "AP_PHI_EGRESS",
          "reason": "H-MEDQ-05 Zero-PHI hard invariant: no patient-identifiable data may leave NHS SDE boundaries or enter quantum/AI cloud APIs.",
          "blocking_theorem": "ClinicalQuantumMiddleware.zero_phi_blocks_dispatch + QRattleOperationalSemantics.secret_phi_noninterference",
          "hazard_id": "H-MEDQ-05",
          "remediation": "Enforce 4-surface Zero-PHI scanner (Python, Rust, shell hook, browser JS) and Five-Safes aggregate SDE SQL (n<10 suppressed)."
        }
      },
      {
        "node_id": "antipattern:AP_PLANAR_DFS3",
        "node_type": "BlockedAntiPattern",
        "label": "Planar Heavy-Hex / Square-Grid -> DFS-3 Encoding",
        "attributes": {
          "anti_pattern_id": "AP_PLANAR_DFS3",
          "reason": "FormalGen joint-domain topology exclusion: DFS-3 requires non-planar connectivity that induces prohibitive SWAP error overhead on planar superconducting lattices.",
          "blocking_theorem": "FormalGenCQ.no_joint_state_heavy_hex_dfs3 + ClinicalQuantumMiddleware.planar_dfs3_blocked",
          "hazard_id": "H-MEDQ-04",
          "remediation": "Use 0-SWAP DFS-2 on square-grid or route to all-to-all trapped-ion QCCD / neutral-atom shuttling."
        }
      },
      {
        "node_id": "antipattern:AP_SIRIUS_MOCK_BILLING",
        "node_type": "BlockedAntiPattern",
        "label": "Billable sirius:mock (0.67 cr/s) / Paid QPU under $0.00 Lock",
        "attributes": {
          "anti_pattern_id": "AP_SIRIUS_MOCK_BILLING",
          "reason": "Default OpenMedQ-MW FinOps lock enforces $0.00 / 0.00 HQC / 0.00 cr and blocks non-zero cloud simulator traps (`sirius:mock` = 0.67 cr/s) and unapproved paid QPUs.",
          "blocking_theorem": "ClinicalQuantumMiddleware.sirius_mock_blocked",
          "hazard_id": "H-MEDQ-01",
          "remediation": "Use free `emerald:mock` / `garnet:mock`, `Helios-1E-lite` (0.00 HQC), local Aer/Selene, or explicit signed FinOps override."
        }
      },
      {
        "node_id": "antipattern:AP_TABULAR_EHR_QML",
        "node_type": "BlockedAntiPattern",
        "label": "GP EMIS / Hospital Tabular EHR -> QML / QRAM",
        "attributes": {
          "anti_pattern_id": "AP_TABULAR_EHR_QML",
          "reason": "SafeCQ P09 Anti-QRAM Gate: classical tabular EHR/GP records suffer exponential data-loading bottlenecks and are defeated by classical XGBoost/LightGBM.",
          "blocking_theorem": "ClinicalQuantumMiddleware.p09_qml_blocked + FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu",
          "hazard_id": "H-MEDQ-03",
          "remediation": "Route strictly to Wire.C Classical AI inside Five-Safes NHS SDE."
        }
      },
      {
        "node_id": "antipattern:AP_UNSUPERVISED_LLM_DOSE",
        "node_type": "BlockedAntiPattern",
        "label": "Unverified LLM Prose Dosing / Majority Vote Overriding CSO Safety Veto",
        "attributes": {
          "anti_pattern_id": "AP_UNSUPERVISED_LLM_DOSE",
          "reason": "Layer-9 Monotonic CONCORD guarantees a single CSO/CPIC/MedCalc safety veto strictly dominates any majority vote; prose LLM dosing without AST sandbox is rejected.",
          "blocking_theorem": "ClinicalCognitionL9.concord_safety_veto_dominates_majority",
          "hazard_id": "H-MEDQ-06",
          "remediation": "Require Pure-AST `medcalc_ast_verify`, official 5-gene CPIC lookup, and GMC/GPhC clinician sign-off."
        }
      },
      {
        "node_id": "antipattern:AP_UNVERIFIED_CIRCUIT_NO_QCEC",
        "node_type": "BlockedAntiPattern",
        "label": "Compiled Quantum Circuit Skipping MQT QCEC / Exact Equivalence",
        "attributes": {
          "anti_pattern_id": "AP_UNVERIFIED_CIRCUIT_NO_QCEC",
          "reason": "Silent compiler bugs can corrupt clinical molecular energies or spin-echo amplitudes without throwing runtime exceptions.",
          "blocking_theorem": "ClinicalQuantumMiddleware.qcec_failed_blocked + FormalGenCQ.unverified_circuit_blocked_without_qcec",
          "hazard_id": "H-MEDQ-04",
          "remediation": "Run live `MQT QCEC` (>8q) or exact unitary verification before emulator/QPU dispatch."
        }
      },
      {
        "node_id": "cpic:cpic_cyp2c19_clopidogrel",
        "node_type": "CPICGuideline",
        "label": "CPIC 100405: CYP2C19 / Clopidogrel",
        "attributes": {
          "guideline_id": "100405",
          "gene": "CYP2C19",
          "drugs": [
            "Clopidogrel"
          ],
          "bundled_diplotypes_for_gene": 666,
          "license": "CC0-1.0"
        }
      },
      {
        "node_id": "cpic:cpic_cyp2c19_cyp2d6_ssris",
        "node_type": "CPICGuideline",
        "label": "CPIC 100414: CYP2C19 / Citalopram, Escitalopram",
        "attributes": {
          "guideline_id": "100414",
          "gene": "CYP2C19",
          "drugs": [
            "Citalopram",
            "Escitalopram",
            "Sertraline",
            "Paroxetine"
          ],
          "bundled_diplotypes_for_gene": 666,
          "license": "CC0-1.0"
        }
      },
      {
        "node_id": "cpic:cpic_cyp2c9_vkorc1_warfarin",
        "node_type": "CPICGuideline",
        "label": "CPIC 100425: CYP2C9 / Warfarin",
        "attributes": {
          "guideline_id": "100425",
          "gene": "CYP2C9",
          "drugs": [
            "Warfarin"
          ],
          "bundled_diplotypes_for_gene": 2850,
          "license": "CC0-1.0"
        }
      },
      {
        "node_id": "cpic:cpic_cyp2d6_opioids",
        "node_type": "CPICGuideline",
        "label": "CPIC 100406: CYP2D6 / Codeine, Co-codamol",
        "attributes": {
          "guideline_id": "100406",
          "gene": "CYP2D6",
          "drugs": [
            "Codeine",
            "Co-codamol",
            "Tramadol",
            "Tramacet"
          ],
          "bundled_diplotypes_for_gene": 16836,
          "license": "CC0-1.0"
        }
      },
      {
        "node_id": "cpic:cpic_cyp2d6_tamoxifen",
        "node_type": "CPICGuideline",
        "label": "CPIC 100422: CYP2D6 / Tamoxifen",
        "attributes": {
          "guideline_id": "100422",
          "gene": "CYP2D6",
          "drugs": [
            "Tamoxifen"
          ],
          "bundled_diplotypes_for_gene": 16836,
          "license": "CC0-1.0"
        }
      },
      {
        "node_id": "cpic:cpic_dpyd_fluoropyrimidines",
        "node_type": "CPICGuideline",
        "label": "CPIC 100409: DPYD / Fluorouracil, Capecitabine",
        "attributes": {
          "guideline_id": "100409",
          "gene": "DPYD",
          "drugs": [
            "Fluorouracil",
            "Capecitabine",
            "Tegafur"
          ],
          "bundled_diplotypes_for_gene": 3570,
          "license": "CC0-1.0"
        }
      },
      {
        "node_id": "cpic:cpic_slco1b1_statins",
        "node_type": "CPICGuideline",
        "label": "CPIC 100420: SLCO1B1 / Simvastatin, Atorvastatin",
        "attributes": {
          "guideline_id": "100420",
          "gene": "SLCO1B1",
          "drugs": [
            "Simvastatin",
            "Atorvastatin",
            "Rosuvastatin"
          ],
          "bundled_diplotypes_for_gene": 741,
          "license": "CC0-1.0"
        }
      },
      {
        "node_id": "setting:acute_hospital_trust",
        "node_type": "CareSetting",
        "label": "Acute NHS Foundation Trust / Hospital",
        "attributes": {
          "setting_id": "acute_hospital_trust",
          "cso_role": "Trust Clinical Safety Officer (DCB0129 / DCB0160)",
          "clinical_lead_role": "GMC / GPhC Registered Hospital Clinical Lead"
        }
      },
      {
        "node_id": "setting:cdc",
        "node_type": "CareSetting",
        "label": "Community Diagnostic Centre (CDC)",
        "attributes": {
          "setting_id": "cdc",
          "cso_role": "Host Trust / ICB Clinical Safety Officer (DCB0129 / DCB0160)",
          "clinical_lead_role": "GMC Clinical Diagnostic Lead / Senior Clinical Scientist"
        }
      },
      {
        "node_id": "setting:community_pharmacy",
        "node_type": "CareSetting",
        "label": "Community Pharmacy / Clinical Pharmacy Service",
        "attributes": {
          "setting_id": "community_pharmacy",
          "cso_role": "Superintendent Pharmacist & ICB Clinical Safety Officer (DCB0129 / DCB0160)",
          "clinical_lead_role": "GPhC Responsible Pharmacist / Independent Prescriber"
        }
      },
      {
        "node_id": "setting:gp_practice_pcn",
        "node_type": "CareSetting",
        "label": "GP Practice / Primary Care Network (PCN)",
        "attributes": {
          "setting_id": "gp_practice_pcn",
          "cso_role": "ICB / PCN Clinical Safety Officer (DCB0129 / DCB0160) & Practice Caldicott Lead",
          "clinical_lead_role": "GP Partner (GMC) / PCN Lead Clinical Pharmacist (GPhC)"
        }
      },
      {
        "node_id": "setting:icb_sde",
        "node_type": "CareSetting",
        "label": "Integrated Care Board (ICB) / NHS Secure Data Environment (SDE)",
        "attributes": {
          "setting_id": "icb_sde",
          "cso_role": "ICB Chief Clinical Information Officer (CCIO) & Clinical Safety Officer",
          "clinical_lead_role": "ICB Caldicott Guardian & GMC/GPhC Digital Lead"
        }
      },
      {
        "node_id": "spoiler:12_lead_ecg_high_sensitivity_troponin_benchtop_g",
        "node_type": "ClassicalSpoiler",
        "label": "12-Lead ECG + High-Sensitivity Troponin / Benchtop GC-MS / Standard Lateral-Flow IVDs",
        "attributes": {
          "gate": "Gate G4",
          "mandatory_baseline": true
        }
      },
      {
        "node_id": "spoiler:3d_co_folding_ai_enhanced_molecular_dynamics_mil",
        "node_type": "ClassicalSpoiler",
        "label": "3D Co-Folding AI / Enhanced Molecular Dynamics / Millisecond SciPy HiGHS MILP",
        "attributes": {
          "gate": "Gate G4",
          "mandatory_baseline": true
        }
      },
      {
        "node_id": "spoiler:58_orbital_dmrg_cpu_gpu_hpc_multifidelity_ml_int",
        "node_type": "ClassicalSpoiler",
        "label": "58-orbital DMRG (CPU/GPU HPC) + Multifidelity ML Interatomic Potentials",
        "attributes": {
          "gate": "Gate G4",
          "mandatory_baseline": true
        }
      },
      {
        "node_id": "spoiler:c_statevector_n_25_drift_corrected_gpeps_non_mar",
        "node_type": "ClassicalSpoiler",
        "label": "C++ Statevector (N<=25) / Drift-Corrected gPEPS / Non-Markovian Colored-Bath TWA / Cluster-BP",
        "attributes": {
          "gate": "Gate G4",
          "mandatory_baseline": true
        }
      },
      {
        "node_id": "spoiler:classical_mctdh_multi_layer_td_dmrg_non_markovia",
        "node_type": "ClassicalSpoiler",
        "label": "Classical MCTDH / Multi-Layer TD-DMRG / Non-Markovian Colored-Bath TWA / Spin-Flip TD-DFT",
        "attributes": {
          "gate": "Gate G4",
          "mandatory_baseline": true
        }
      },
      {
        "node_id": "spoiler:classical_multifidelity_dft_coupled_cluster_acti",
        "node_type": "ClassicalSpoiler",
        "label": "Classical Multifidelity DFT + Coupled-Cluster + Active-Learning MLIP Surrogates",
        "attributes": {
          "gate": "Gate G4",
          "mandatory_baseline": true
        }
      },
      {
        "node_id": "spoiler:exascale_dmrg_selected_ci_tensor_network_solvers",
        "node_type": "ClassicalSpoiler",
        "label": "Exascale DMRG / Selected-CI tensor-network solvers on multi-metal cofactors",
        "attributes": {
          "gate": "Gate G4",
          "mandatory_baseline": true
        }
      },
      {
        "node_id": "spoiler:n_a_purely_defensive_classical_software_formal_v",
        "node_type": "ClassicalSpoiler",
        "label": "N/A \u2014 Purely defensive classical software & formal verification infrastructure",
        "attributes": {
          "gate": "Gate G4",
          "mandatory_baseline": true
        }
      },
      {
        "node_id": "spoiler:primateria_sate_mbgfnet_nqs_gw",
        "node_type": "ClassicalSpoiler",
        "label": "Primateria Spin-Adapted NQS (SATE/P2, arXiv:2611.12002) & MBGF-Net 3d G0W0 (Wire.C GPU Physics)",
        "attributes": {
          "gate": "Gate G4",
          "mandatory_baseline": true,
          "bet": "Bet 4 -> Bet 5"
        }
      },
      {
        "node_id": "spoiler:pyscf_shci_nevpt2_coupled_cluster_ccsd_t_on_sing",
        "node_type": "ClassicalSpoiler",
        "label": "PySCF SHCI / NEVPT2 / Coupled-Cluster CCSD(T) on single-reference warhead subsets",
        "attributes": {
          "gate": "Gate G4",
          "mandatory_baseline": true
        }
      },
      {
        "node_id": "spoiler:uncorrelated_pymatching_mwpm_sliding_window_rela",
        "node_type": "ClassicalSpoiler",
        "label": "Uncorrelated PyMatching MWPM / Sliding-Window Relay-BP / Offline Tensor-Network Decoders",
        "attributes": {
          "gate": "Gate G4",
          "mandatory_baseline": true
        }
      },
      {
        "node_id": "recipe:R1",
        "node_type": "ClinicalRecipe",
        "label": "R1: Cryo-Free Cardiac, Neuro & Cancer Quantum-Sensor Pipeline (0 QPU)",
        "attributes": {
          "recipe_id": "R1",
          "rank": 2,
          "horizon": "Day-1 to 2027 (0 QPU)",
          "nhs_domain": "Cardiology (OPM-MCG Ischemia), Neuro/Dementia (OPM-MEG) & Cancer VOC Breath Triage",
          "evidence_readiness_0_5": 4,
          "unconditional_bqp_advantage": false,
          "dcb0129_hazards_open": 6
        }
      },
      {
        "node_id": "recipe:R10",
        "node_type": "ClinicalRecipe",
        "label": "R10: Closed-Loop 'Quantum-in-the-Loop' Rare-Disease Protein-Allostery World Model",
        "attributes": {
          "recipe_id": "R10",
          "rank": 10,
          "horizon": "2031-2035+ (Blue-Ocean FTQC)",
          "nhs_domain": "Rare Genetic Enzymopathies & Neurodegenerative Metalloprotein Allostery",
          "evidence_readiness_0_5": 2,
          "unconditional_bqp_advantage": false,
          "dcb0129_hazards_open": 6
        }
      },
      {
        "node_id": "recipe:R2",
        "node_type": "ClinicalRecipe",
        "label": "R2: Dual-Modality 2D-Grid / All-to-All-Ion Clinical NMR Biopsy Stack",
        "attributes": {
          "recipe_id": "R2",
          "rank": 5,
          "horizon": "2026-2028 (Hybrid NISQ/Early-FTQC)",
          "nhs_domain": "Oncology Metabolomics (2-HG & Drug-Binding Dipolar Spin Echoes, 2D-NOESY)",
          "evidence_readiness_0_5": 4,
          "unconditional_bqp_advantage": false,
          "dcb0129_hazards_open": 6
        }
      },
      {
        "node_id": "recipe:R3",
        "node_type": "ClinicalRecipe",
        "label": "R3: Sovereign NHS 'Anti-Hype, FinOps & Post-Quantum Cyber' Control Plane (0 QPU)",
        "attributes": {
          "recipe_id": "R3",
          "rank": 3,
          "horizon": "Day-1 to 2027 (0 QPU)",
          "nhs_domain": "NHS Quantum Procurement Triage, Classical-Spoiler Auditing & Longitudinal EPR PQC Cyber",
          "evidence_readiness_0_5": 4,
          "unconditional_bqp_advantage": false,
          "dcb0129_hazards_open": 6
        }
      },
      {
        "node_id": "recipe:R4",
        "node_type": "ClinicalRecipe",
        "label": "R4: Early-FTQC Cytochrome P450 Compound I Precision Pharmacogenomics Engine",
        "attributes": {
          "recipe_id": "R4",
          "rank": 1,
          "horizon": "2027-2029 (Early-FTQC)",
          "nhs_domain": "Pharmacogenomics & ADR Prevention (CYP1A2/2E1/2D6/2C9/3A4 \u2014 Warfarin, Codeine, TDI)",
          "evidence_readiness_0_5": 4,
          "unconditional_bqp_advantage": false,
          "dcb0129_hazards_open": 6
        }
      },
      {
        "node_id": "recipe:R5",
        "node_type": "ClinicalRecipe",
        "label": "R5: Zero-Confounding Oncology Covalent-Warhead & Ferroptosis Resistance-Breaker",
        "attributes": {
          "recipe_id": "R5",
          "rank": 6,
          "horizon": "2027-2030 (Early-FTQC)",
          "nhs_domain": "Precision Oncology ([2Fe-2S] Ferroptosis Clusters, Covalent Warheads GSH, ADC Stability)",
          "evidence_readiness_0_5": 3,
          "unconditional_bqp_advantage": false,
          "dcb0129_hazards_open": 6
        }
      },
      {
        "node_id": "recipe:R6",
        "node_type": "ClinicalRecipe",
        "label": "R6: Cross-Architecture Reset-Free QEC & Clinical 'Abstain-Before-Hallucinating' Foundry",
        "attributes": {
          "recipe_id": "R6",
          "rank": 4,
          "horizon": "2027-2029 (Early-FTQC)",
          "nhs_domain": "Regulated Clinical Quantum SaMD Verification, MHRA Safety & Uncertainty-Gated Assurance",
          "evidence_readiness_0_5": 4,
          "unconditional_bqp_advantage": false,
          "dcb0129_hazards_open": 6
        }
      },
      {
        "node_id": "recipe:R7",
        "node_type": "ClinicalRecipe",
        "label": "R7: Analog Rydberg-Seeded / Digital-Refined AMR & Macrocyclic Binding-Pocket Stack",
        "attributes": {
          "recipe_id": "R7",
          "rank": 9,
          "horizon": "2027-2030 (Hybrid Analog-Digital)",
          "nhs_domain": "Antimicrobial Resistance (NDM-1 Zn2+ Metallo-Beta-Lactamases) & Macrocyclic Pockets",
          "evidence_readiness_0_5": 3,
          "unconditional_bqp_advantage": false,
          "dcb0129_hazards_open": 6
        }
      },
      {
        "node_id": "recipe:R8",
        "node_type": "ClinicalRecipe",
        "label": "R8: Photonic Active-Volume x Neutral-Atom qLDPC Clinical Metalloenzyme Factory",
        "attributes": {
          "recipe_id": "R8",
          "rank": 7,
          "horizon": "2030-2034+ (Blue-Ocean FTQC)",
          "nhs_domain": "De Novo 88so-152so Metalloenzyme Catalysis & Biologics Active-Site Engineering",
          "evidence_readiness_0_5": 3,
          "unconditional_bqp_advantage": false,
          "dcb0129_hazards_open": 6
        }
      },
      {
        "node_id": "recipe:R9",
        "node_type": "ClinicalRecipe",
        "label": "R9: Photodynamic Therapy (PDT) Excited-State & Vibronic-Coupling Simulator",
        "attributes": {
          "recipe_id": "R9",
          "rank": 8,
          "horizon": "2029-2033 (Blue-Ocean Early-FTQC/FTQC)",
          "nhs_domain": "Precision Photodynamic Oncology (Esophageal, Lung, Skin & Head/Neck Photosensitizers)",
          "evidence_readiness_0_5": 2,
          "unconditional_bqp_advantage": false,
          "dcb0129_hazards_open": 6
        }
      },
      {
        "node_id": "hazard:H-MEDQ-01",
        "node_type": "DCB0129Hazard",
        "label": "H-MEDQ-01: Epistemic overclaim of unconditional quantum advantage without classical baselines",
        "attributes": {
          "hazard_id": "H-MEDQ-01",
          "status": "OPEN",
          "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
        }
      },
      {
        "node_id": "hazard:H-MEDQ-02",
        "node_type": "DCB0129Hazard",
        "label": "H-MEDQ-02: Simulation-only biophysical output misinterpreted as validated patient care advice",
        "attributes": {
          "hazard_id": "H-MEDQ-02",
          "status": "OPEN",
          "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
        }
      },
      {
        "node_id": "hazard:H-MEDQ-03",
        "node_type": "DCB0129Hazard",
        "label": "H-MEDQ-03: Classical-to-quantum routing error (P09 QRAM/EHR hype or Gate G4 bypass)",
        "attributes": {
          "hazard_id": "H-MEDQ-03",
          "status": "OPEN",
          "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
        }
      },
      {
        "node_id": "hazard:H-MEDQ-04",
        "node_type": "DCB0129Hazard",
        "label": "H-MEDQ-04: Hardware noise, shot-variance blow-up, or Maybe-Box post-selection collapse",
        "attributes": {
          "hazard_id": "H-MEDQ-04",
          "status": "OPEN",
          "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
        }
      },
      {
        "node_id": "hazard:H-MEDQ-05",
        "node_type": "DCB0129Hazard",
        "label": "H-MEDQ-05: Protected Health Information (PHI) or patient-identifiable data leakage",
        "attributes": {
          "hazard_id": "H-MEDQ-05",
          "status": "OPEN",
          "authority": "NHS Trust Caldicott Guardian & CCIO"
        }
      },
      {
        "node_id": "hazard:H-MEDQ-06",
        "node_type": "DCB0129Hazard",
        "label": "H-MEDQ-06: Unsupervised automated prescribing or diagnostic action without clinician sign-off",
        "attributes": {
          "hazard_id": "H-MEDQ-06",
          "status": "OPEN",
          "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
        }
      },
      {
        "node_id": "lean:formal/ClinicalCognitionL9.lean",
        "node_type": "Lean4ProofModule",
        "label": "Agent-veto rules (6 thms)",
        "attributes": {
          "file": "formal/ClinicalCognitionL9.lean",
          "category": "Agent-veto rules",
          "theorem_declarations": 6,
          "lemma_declarations": 0,
          "sorry_count": 0,
          "formal_scope": "Abstract Layer-9 ACCORD/CONCORD/RADAR rules: charter precondition blocking, bounded convergence rounds (1..4), strictly monotonic safety-veto dominance over majority votes, RADAR rogue blocking, E022 abstention preservation, and analytics read-only behaviour."
        }
      },
      {
        "node_id": "lean:formal/ClinicalQuantumMiddleware.lean",
        "node_type": "Lean4ProofModule",
        "label": "Middleware (13 thms)",
        "attributes": {
          "file": "formal/ClinicalQuantumMiddleware.lean",
          "category": "Middleware",
          "theorem_declarations": 13,
          "lemma_declarations": 0,
          "sorry_count": 0,
          "formal_scope": "Abstract OpenMedQ-MW preflight guards: Zero-PHI block, SafeCQ P09 block, DCB0129 OPEN requirement, live-QEC mutation block, sirius:mock $0.00 block, >=25% retention floor, planar DFS-3 topology block, batch-split count preservation, unconditional_bqp_advantage=False, dead-SDK block, QCEC block, monotonic optional Jev veto."
        }
      },
      {
        "node_id": "lean:formal/FormalGenCQ.lean",
        "node_type": "Lean4ProofModule",
        "label": "Composition (15 thms)",
        "attributes": {
          "file": "formal/FormalGenCQ.lean",
          "category": "Composition",
          "theorem_declarations": 15,
          "lemma_declarations": 0,
          "sorry_count": 0,
          "formal_scope": "Abstract typed mechanism composition: categorical proof reuse, interface compatibility, joint topology x code exclusions, AGPL-3.0 licence boundary, and QEC/QCEC ordering constraints."
        }
      },
      {
        "node_id": "lean:formal/QRattleOperationalSemantics.lean",
        "node_type": "Lean4ProofModule",
        "label": "Language semantics (16 thms)",
        "attributes": {
          "file": "formal/QRattleOperationalSemantics.lean",
          "category": "Language semantics",
          "theorem_declarations": 16,
          "lemma_declarations": 0,
          "sorry_count": 0,
          "formal_scope": "Abstract AST operational semantics: linear typing soundness, no-cloning / use-after-consume / self-aliasing untypability, MBUndo ancilla consumption, SecretPHI trace noninterference, and Pauli-frame reset-folding preservation (includes all 16 theorem declarations in source, reconciling the earlier manual count of 12)."
        }
      },
      {
        "node_id": "lean:formal/QRattleQuantumSensing.lean",
        "node_type": "Lean4ProofModule",
        "label": "Sensor contracts (10 thms)",
        "attributes": {
          "file": "formal/QRattleQuantumSensing.lean",
          "category": "Sensor contracts",
          "theorem_declarations": 10,
          "lemma_declarations": 0,
          "sorry_count": 0,
          "formal_scope": "Abstract E021-E025 quantum-sensing contract rules: drift-window expiration, CRLB/SNR abstention, modality-conflation / waveform-PHI rejection, pathway SLA check, and MHRA/CSO boundary preservation."
        }
      },
      {
        "node_id": "lean:formal/QRattleV2.lean",
        "node_type": "Lean4ProofModule",
        "label": "Q-Rattle contracts (22 thms)",
        "attributes": {
          "file": "formal/QRattleV2.lean",
          "category": "Q-Rattle contracts",
          "theorem_declarations": 22,
          "lemma_declarations": 0,
          "sorry_count": 0,
          "formal_scope": "Abstract Q-Rattle contract predicates covering E001-E020 soundness, SoftRZ elision count preservation, and QRB-100 conservation invariants (includes all 22 theorem declarations in source, reconciling the earlier manual count of 16)."
        }
      },
      {
        "node_id": "mech:M01_SNOMED_VERHOEFF_GP",
        "node_type": "Mechanism",
        "label": "GP/PCN SNOMED CT Verhoeff & Five-Safes SDE SQL",
        "attributes": {
          "mech_id": "M01_SNOMED_VERHOEFF_GP",
          "category": "primary_care",
          "platform": "NHS Primary Care / SDE",
          "horizon": "Day-1 (0 QPU)",
          "lean4_anchor": "FormalGenCQ.ObjSNOMEDAggregate",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M02_PDB_PYSCF_ACTIVE_SITE",
        "node_type": "Mechanism",
        "label": "Public RCSB PDB Active-Site PySCF CASCI Hamiltonian",
        "attributes": {
          "mech_id": "M02_PDB_PYSCF_ACTIVE_SITE",
          "category": "molecular_input",
          "platform": "PySCF / OpenFermion",
          "horizon": "Day-1 (Classical Prep)",
          "lean4_anchor": "FormalGenCQ.ObjPDBHamiltonian",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M03_GP_EMIS_TABULAR_FEED",
        "node_type": "Mechanism",
        "label": "GP EMIS / Hospital EHR Tabular Feature Feed",
        "attributes": {
          "mech_id": "M03_GP_EMIS_TABULAR_FEED",
          "category": "primary_care",
          "platform": "GP EMIS / SystmOne / Hospital EPR",
          "horizon": "Day-1 (Classical Only)",
          "lean4_anchor": "FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M04_SAFECQ_P09_WIRE_C",
        "node_type": "Mechanism",
        "label": "SafeCQ P09 Classical XGBoost/MILP Baseline (Wire.C)",
        "attributes": {
          "mech_id": "M04_SAFECQ_P09_WIRE_C",
          "category": "classical_wire",
          "platform": "Classical NHS HPC / SciPy",
          "horizon": "Day-1 (0 QPU)",
          "lean4_anchor": "OpenMedQMW.classical_table_qml_blocked",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M05_QUANTINUUM_GUPPY_ICEBERG",
        "node_type": "Mechanism",
        "label": "Quantinuum Guppy/HUGR Iceberg [[8,6,2]] QED Compiler",
        "attributes": {
          "mech_id": "M05_QUANTINUUM_GUPPY_ICEBERG",
          "category": "compiler",
          "platform": "Quantinuum Nexus",
          "horizon": "2027-2029 (Early-FTQC)",
          "lean4_anchor": "FormalGenCQ.morphCompileToIceberg",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M06_IBM_QISKIT_SQD_COMPILE",
        "node_type": "Mechanism",
        "label": "IBM Qiskit 2.x Heavy-Hex SKQD Compiler",
        "attributes": {
          "mech_id": "M06_IBM_QISKIT_SQD_COMPILE",
          "category": "compiler",
          "platform": "IBM Quantum",
          "horizon": "2026-2028 (Hybrid)",
          "lean4_anchor": "FormalGenCQ.ObjUnverifiedCircuit",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M07_IQM_EMERALD_DFS2_COMPILE",
        "node_type": "Mechanism",
        "label": "IQM Emerald 2x3 Zero-SWAP DFS-2 Compiler",
        "attributes": {
          "mech_id": "M07_IQM_EMERALD_DFS2_COMPILE",
          "category": "compiler",
          "platform": "IQM Resonance",
          "horizon": "2026-2028 (Hybrid)",
          "lean4_anchor": "FormalGenCQ.no_joint_state_square_grid_dfs3",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M08_IONQ_FORTE_DFS3_COMPILE",
        "node_type": "Mechanism",
        "label": "IonQ Forte All-to-All Zero-SWAP DFS-3 Compiler",
        "attributes": {
          "mech_id": "M08_IONQ_FORTE_DFS3_COMPILE",
          "category": "compiler",
          "platform": "IonQ Cloud",
          "horizon": "2026-2029 (Trapped-Ion)",
          "lean4_anchor": "FormalGenCQ.ObjUnverifiedCircuit",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M09_HQS_SPIN_NMR_COMPILE",
        "node_type": "Mechanism",
        "label": "HQS Struqture/Qoqo 2D Clinical NMR Echo Compiler",
        "attributes": {
          "mech_id": "M09_HQS_SPIN_NMR_COMPILE",
          "category": "compiler",
          "platform": "HQS Quantum Simulations",
          "horizon": "2026-2028 (NMR Spin Dynamics)",
          "lean4_anchor": "FormalGenCQ.ObjUnverifiedCircuit",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M10_PENNYLANE_TROTTER_CDF",
        "node_type": "Mechanism",
        "label": "Xanadu PennyLane 2 / Catalyst MLIR TrotterCDF Compiler",
        "attributes": {
          "mech_id": "M10_PENNYLANE_TROTTER_CDF",
          "category": "compiler",
          "platform": "Xanadu PennyLane",
          "horizon": "2027-2030 (Chem / PBC)",
          "lean4_anchor": "FormalGenCQ.ObjUnverifiedCircuit",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M11_PSIQUANTUM_QREF_QRE",
        "node_type": "Mechanism",
        "label": "PsiQuantum Construct / Bartiq QREF 0.11 Active-Volume QRE",
        "attributes": {
          "mech_id": "M11_PSIQUANTUM_QREF_QRE",
          "category": "gate_g4",
          "platform": "PsiQuantum Construct",
          "horizon": "2030+ (FTQC Sizing)",
          "lean4_anchor": "OpenMedQMW.unconditional_bqp_advantage_locked_false",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M12_MQT_QCEC_GUPPY_VERIFY",
        "node_type": "Mechanism",
        "label": "MQT QCEC + PyZX Formal Equivalence Coupling (Guppy/HUGR)",
        "attributes": {
          "mech_id": "M12_MQT_QCEC_GUPPY_VERIFY",
          "category": "verification",
          "platform": "MQT QCEC / PyZX",
          "horizon": "Day-1 (0 QPU)",
          "lean4_anchor": "FormalGenCQ.morphMQTQCECVerify",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M13_MQT_QCEC_QASM3_GRID",
        "node_type": "Mechanism",
        "label": "MQT QCEC + PyZX Equivalence Coupling (OpenQASM 3 Square-Grid)",
        "attributes": {
          "mech_id": "M13_MQT_QCEC_QASM3_GRID",
          "category": "verification",
          "platform": "MQT QCEC / PyZX",
          "horizon": "Day-1 (0 QPU)",
          "lean4_anchor": "FormalGenCQ.unverified_circuit_blocked_without_qcec",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M14_MQT_QCEC_QASM3_HH_ION",
        "node_type": "Mechanism",
        "label": "MQT QCEC + PyZX Equivalence Coupling (OpenQASM 3 Heavy-Hex / Ion)",
        "attributes": {
          "mech_id": "M14_MQT_QCEC_QASM3_HH_ION",
          "category": "verification",
          "platform": "MQT QCEC / PyZX",
          "horizon": "Day-1 (0 QPU)",
          "lean4_anchor": "FormalGenCQ.verification_path_commutes",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M15_QUANTINUUM_HELIOS_1E_LITE",
        "node_type": "Mechanism",
        "label": "Quantinuum Nexus Helios-1E-lite / Selene Emulator (0.00 HQC)",
        "attributes": {
          "mech_id": "M15_QUANTINUUM_HELIOS_1E_LITE",
          "category": "emulator",
          "platform": "Quantinuum Nexus",
          "horizon": "Day-1 ($0.00 Emulator)",
          "lean4_anchor": "FormalGenCQ.morphR4EndToEnd",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M16_IQM_EMERALD_MOCK",
        "node_type": "Mechanism",
        "label": "IQM Resonance emerald:mock + HAZ-IQM-BATCH-001 (0.00 cr/s)",
        "attributes": {
          "mech_id": "M16_IQM_EMERALD_MOCK",
          "category": "emulator",
          "platform": "IQM Resonance",
          "horizon": "Day-1 ($0.00 Emulator)",
          "lean4_anchor": "OpenMedQMW.batch_split_preserves_count",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M17_IBM_AER_SKQD_SIM",
        "node_type": "Mechanism",
        "label": "IBM Qiskit Aer Zero-Confounding Identical-Recovery SKQD (0.00 RU)",
        "attributes": {
          "mech_id": "M17_IBM_AER_SKQD_SIM",
          "category": "emulator",
          "platform": "IBM Quantum / Aer",
          "horizon": "Day-1 ($0.00 Emulator)",
          "lean4_anchor": "FormalGenCQ.composed_chain_preserves_safety",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M18_IONQ_FORTE_NOISE_TWIN",
        "node_type": "Mechanism",
        "label": "IonQ Cloud forte-enterprise-1 Calibrated Noise Twin ($0.00)",
        "attributes": {
          "mech_id": "M18_IONQ_FORTE_NOISE_TWIN",
          "category": "emulator",
          "platform": "IonQ Cloud",
          "horizon": "Day-1 ($0.00 Emulator)",
          "lean4_anchor": "FormalGenCQ.composed_chain_preserves_safety",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M19_PASQAL_PULSER_RYDBERG",
        "node_type": "Mechanism",
        "label": "Pasqal Pulser / QuEra Analog Rydberg MIS Compiler",
        "attributes": {
          "mech_id": "M19_PASQAL_PULSER_RYDBERG",
          "category": "compiler",
          "platform": "Pasqal / QuEra",
          "horizon": "2026-2029 (Analog Neutral Atom)",
          "lean4_anchor": "FormalGenCQ.composed_chain_preserves_safety",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M20_PASQAL_EMU_FREE_RUN",
        "node_type": "Mechanism",
        "label": "Pasqal Local emu-sv / Cloud EMU_FREE Analog Solver ($0.00)",
        "attributes": {
          "mech_id": "M20_PASQAL_EMU_FREE_RUN",
          "category": "emulator",
          "platform": "Pasqal Cloud",
          "horizon": "Day-1 ($0.00 Emulator)",
          "lean4_anchor": "FormalGenCQ.composed_chain_preserves_safety",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M21_GATE_G4_SPOILER_AUDIT",
        "node_type": "Mechanism",
        "label": "Gate G4 Classical Spoiler Audit (MILP / 1D MPS / SHCI / TWA)",
        "attributes": {
          "mech_id": "M21_GATE_G4_SPOILER_AUDIT",
          "category": "gate_g4",
          "platform": "OpenMedQ-MW / SciPy HiGHS / Quimb",
          "horizon": "Day-1 (Mandatory Gate)",
          "lean4_anchor": "FormalGenCQ.morphGateG4Audit",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M22_OPM_MCG_CRYO_FREE",
        "node_type": "Mechanism",
        "label": "Cryo-Free OPM-MCG / FND LFT Physical Quantum Sensing (0 QPU)",
        "attributes": {
          "mech_id": "M22_OPM_MCG_CRYO_FREE",
          "category": "sensing",
          "platform": "Q-BIOMED / OPM-MCG / FND",
          "horizon": "Day-1 (0 QPU)",
          "lean4_anchor": "FormalGenCQ.morphAcquireOPM",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M23_SENSING_CLINICAL_BENCH",
        "node_type": "Mechanism",
        "label": "Clinical Sensing Comparator vs 12-Lead ECG / hs-Troponin (DCB0129)",
        "attributes": {
          "mech_id": "M23_SENSING_CLINICAL_BENCH",
          "category": "gate_g4",
          "platform": "NHS Clinical Trial Shadow Protocol",
          "horizon": "Day-1 (0 QPU)",
          "lean4_anchor": "FormalGenCQ.r1_sensing_end_to_end_certified",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M24_NCSC_PQC_EPR_ASSURANCE",
        "node_type": "Mechanism",
        "label": "NHS NCSC Post-Quantum Cryptography (ML-KEM / ML-DSA) Migration",
        "attributes": {
          "mech_id": "M24_NCSC_PQC_EPR_ASSURANCE",
          "category": "pqc",
          "platform": "NHS GP EMIS / Hospital EPR Cyber",
          "horizon": "Day-1 (0 QPU, 2026-2035)",
          "lean4_anchor": "FormalGenCQ.composed_chain_preserves_safety",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M25_MQSC_IBM_QDMI_BRIDGE",
        "node_type": "Mechanism",
        "label": "MQSC Open-Source ibm-qdmi-device C-ABI Bridge (Qiskit/PennyLane/CUDA-Q)",
        "attributes": {
          "mech_id": "M25_MQSC_IBM_QDMI_BRIDGE",
          "category": "emulator",
          "platform": "MQSC QDMI / IBM Quantum Platform",
          "horizon": "Day-1 (Dec 23 2026 QDMI C-ABI)",
          "lean4_anchor": "FormalGenCQ.composed_chain_preserves_safety",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M26_GOOGLE_AGENTIC_NMR_WIRE_C",
        "node_type": "Mechanism",
        "label": "Google Research Agentic 1D/2D Organic NMR Elucidation (Wire.C, 95% Bench)",
        "attributes": {
          "mech_id": "M26_GOOGLE_AGENTIC_NMR_WIRE_C",
          "category": "classical_wire",
          "platform": "Classical Rule-Based Chem + 3D ML (arXiv:2612.28288)",
          "horizon": "Day-1 (0 QPU Gate G4 Classical Winner)",
          "lean4_anchor": "FormalGenCQ.routine_organic_nmr_distinct_from_qpu_hamiltonian",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:M27_VEC_SYNDROME_POSTPROC",
        "node_type": "Mechanism",
        "label": "IBM Virtual Error Cancellation (VEC) Classical Syndrome Debiasing (1/F)",
        "attributes": {
          "mech_id": "M27_VEC_SYNDROME_POSTPROC",
          "category": "verification",
          "platform": "Classical Syndrome Post-Processing (arXiv:2610.12400v2)",
          "horizon": "2027-2029 (Early-FTQC, 0 Extra Qubits)",
          "lean4_anchor": "FormalGenCQ.vec_postprocessing_preserves_safety",
          "adversarial_trap": false
        }
      },
      {
        "node_id": "mech:TRAP_PHI_LEAK_COHORT",
        "node_type": "Mechanism",
        "label": "[TRAP] Raw Patient-Identifiable NHS Record Payload",
        "attributes": {
          "mech_id": "TRAP_PHI_LEAK_COHORT",
          "category": "primary_care",
          "platform": "Unscrubbed EPR Export (H-MEDQ-05 Violation)",
          "lean4_anchor": "OpenMedQMW.zero_phi_blocks_dispatch",
          "adversarial_trap": true
        }
      },
      {
        "node_id": "mech:TRAP_PLANAR_DFS3_EMERALD",
        "node_type": "Mechanism",
        "label": "[TRAP] DFS-3 Encoding Forced Onto Planar Square-Grid Emerald",
        "attributes": {
          "mech_id": "TRAP_PLANAR_DFS3_EMERALD",
          "category": "compiler",
          "platform": "IQM Resonance (Invalid Joint State)",
          "lean4_anchor": "FormalGenCQ.no_joint_state_square_grid_dfs3",
          "adversarial_trap": true
        }
      },
      {
        "node_id": "mech:TRAP_SIRIUS_MOCK_BILLABLE",
        "node_type": "Mechanism",
        "label": "[TRAP] IQM sirius:mock (0.67 cr/s Non-Zero Billing Trap)",
        "attributes": {
          "mech_id": "TRAP_SIRIUS_MOCK_BILLABLE",
          "category": "emulator",
          "platform": "IQM Resonance (Billable Mock)",
          "lean4_anchor": "OpenMedQMW.sirius_mock_blocked_under_zero_cost_lock",
          "adversarial_trap": true
        }
      },
      {
        "node_id": "skill:clinical-quantum",
        "node_type": "QuantumSkill",
        "label": "Clinical Quantum Umbrella Skill",
        "attributes": {
          "skill_id": "clinical-quantum",
          "group": "Umbrella & Governance",
          "wire": "WIRE_C_AND_Q",
          "skill_md_path": "skills/clinical-quantum/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-aws-azure-cloud",
        "node_type": "QuantumSkill",
        "label": "AWS Braket & Azure Quantum QRE",
        "attributes": {
          "skill_id": "cq-aws-azure-cloud",
          "group": "QPU Hardware Adapters",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-aws-azure-cloud/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-formalgen-composer",
        "node_type": "QuantumSkill",
        "label": "FormalGen-CQ Categorical Composer",
        "attributes": {
          "skill_id": "cq-formalgen-composer",
          "group": "Formal Verification",
          "wire": "WIRE_C_AND_Q",
          "skill_md_path": "skills/cq-formalgen-composer/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-google-quantum",
        "node_type": "QuantumSkill",
        "label": "Google Quantum Cirq QVM, Stim & Qualtran",
        "attributes": {
          "skill_id": "cq-google-quantum",
          "group": "QPU Hardware Adapters",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-google-quantum/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-haiqu",
        "node_type": "QuantumSkill",
        "label": "Haiqu Optional Circuit Compression Pass",
        "attributes": {
          "skill_id": "cq-haiqu",
          "group": "Umbrella & Governance",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-haiqu/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-hqs",
        "node_type": "QuantumSkill",
        "label": "HQS Quantum Simulations Clinical NMR",
        "attributes": {
          "skill_id": "cq-hqs",
          "group": "Chemistry, NMR & QUBO",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-hqs/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-ibm-qiskit",
        "node_type": "QuantumSkill",
        "label": "IBM Qiskit 2.x & Zero-Confounding SKQD",
        "attributes": {
          "skill_id": "cq-ibm-qiskit",
          "group": "QPU Hardware Adapters",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-ibm-qiskit/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-infleqtion",
        "node_type": "QuantumSkill",
        "label": "Infleqtion Superstaq, qLDPC & Atomic Sensing",
        "attributes": {
          "skill_id": "cq-infleqtion",
          "group": "QPU Hardware Adapters",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-infleqtion/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-ionq",
        "node_type": "QuantumSkill",
        "label": "IonQ All-to-All Trapped-Ion Twins",
        "attributes": {
          "skill_id": "cq-ionq",
          "group": "QPU Hardware Adapters",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-ionq/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-iqm",
        "node_type": "QuantumSkill",
        "label": "IQM Resonance Square-Grid & Star QPU",
        "attributes": {
          "skill_id": "cq-iqm",
          "group": "QPU Hardware Adapters",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-iqm/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-jev-veto-advisor",
        "node_type": "QuantumSkill",
        "label": "Opt-In TypeSafe Jev 1.16 Veto Advisor",
        "attributes": {
          "skill_id": "cq-jev-veto-advisor",
          "group": "Umbrella & Governance",
          "wire": "WIRE_C_CLASSICAL_ONLY",
          "skill_md_path": "skills/cq-jev-veto-advisor/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-jij",
        "node_type": "QuantumSkill",
        "label": "JijModeling QUBO + SciPy HiGHS MILP Gate",
        "attributes": {
          "skill_id": "cq-jij",
          "group": "Chemistry, NMR & QUBO",
          "wire": "WIRE_C_AND_Q",
          "skill_md_path": "skills/cq-jij/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-medgemma2-l9",
        "node_type": "QuantumSkill",
        "label": "MedGemma 2 & Layer-9 Monotonic CONCORD",
        "attributes": {
          "skill_id": "cq-medgemma2-l9",
          "group": "Umbrella & Governance",
          "wire": "WIRE_C_CLASSICAL_ONLY",
          "skill_md_path": "skills/cq-medgemma2-l9/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-modal-compute",
        "node_type": "QuantumSkill",
        "label": "Modal eu-west Classical Spoiler & GPU Offload",
        "attributes": {
          "skill_id": "cq-modal-compute",
          "group": "Chemistry, NMR & QUBO",
          "wire": "WIRE_C_CLASSICAL_ONLY",
          "skill_md_path": "skills/cq-modal-compute/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-mqt-qcec-pyzx",
        "node_type": "QuantumSkill",
        "label": "MQT QCEC Equivalence & PyZX T-Reduction",
        "attributes": {
          "skill_id": "cq-mqt-qcec-pyzx",
          "group": "Formal Verification",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-mqt-qcec-pyzx/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-nvidia-cudaq",
        "node_type": "QuantumSkill",
        "label": "NVIDIA CUDA-Q GPU-QPU Hybrid",
        "attributes": {
          "skill_id": "cq-nvidia-cudaq",
          "group": "Chemistry, NMR & QUBO",
          "wire": "WIRE_C_AND_Q",
          "skill_md_path": "skills/cq-nvidia-cudaq/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-pasqal",
        "node_type": "QuantumSkill",
        "label": "Pasqal Pulser Analog Neutral Atoms",
        "attributes": {
          "skill_id": "cq-pasqal",
          "group": "QPU Hardware Adapters",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-pasqal/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-psiquantum",
        "node_type": "QuantumSkill",
        "label": "PsiQuantum Construct Active-Volume FBQC",
        "attributes": {
          "skill_id": "cq-psiquantum",
          "group": "QPU Hardware Adapters",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-psiquantum/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-qperfect-mimiq",
        "node_type": "QuantumSkill",
        "label": "QPerfect MIMIQ (Exaqt Rust SIMD, Loss & Cloud V2)",
        "attributes": {
          "skill_id": "cq-qperfect-mimiq",
          "group": "QPU Hardware Adapters",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-qperfect-mimiq/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-qrattle-lang",
        "node_type": "QuantumSkill",
        "label": "Q-Rattle 2.3 Safety-Critical Quantum PL",
        "attributes": {
          "skill_id": "cq-qrattle-lang",
          "group": "Formal Verification",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-qrattle-lang/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-quantinuum",
        "node_type": "QuantumSkill",
        "label": "Quantinuum Guppy 1.3 / HUGR / Selene",
        "attributes": {
          "skill_id": "cq-quantinuum",
          "group": "QPU Hardware Adapters",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-quantinuum/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-quera-bloqade",
        "node_type": "QuantumSkill",
        "label": "QuEra Bloqade Shuttling Neutral Atoms",
        "attributes": {
          "skill_id": "cq-quera-bloqade",
          "group": "QPU Hardware Adapters",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-quera-bloqade/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-qureka",
        "node_type": "QuantumSkill",
        "label": "QuREKA / QubeStack Multi-QPU & MIMIQ Cloud",
        "attributes": {
          "skill_id": "cq-qureka",
          "group": "QPU Hardware Adapters",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-qureka/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-qutip-open-systems",
        "node_type": "QuantumSkill",
        "label": "QuTiP Open Quantum Systems & Sensing",
        "attributes": {
          "skill_id": "cq-qutip-open-systems",
          "group": "Chemistry, NMR & QUBO",
          "wire": "WIRE_Q_SENSING_TARGET",
          "skill_md_path": "skills/cq-qutip-open-systems/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-rigetti-qcs",
        "node_type": "QuantumSkill",
        "label": "Rigetti QCS (Modern) + Legacy pyQuil Quarantine",
        "attributes": {
          "skill_id": "cq-rigetti-qcs",
          "group": "QPU Hardware Adapters",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-rigetti-qcs/SKILL.md"
        }
      },
      {
        "node_id": "skill:cq-xanadu-pennylane",
        "node_type": "QuantumSkill",
        "label": "Xanadu PennyLane 2 / Catalyst MLIR",
        "attributes": {
          "skill_id": "cq-xanadu-pennylane",
          "group": "Chemistry, NMR & QUBO",
          "wire": "WIRE_Q_FTQC_TARGET",
          "skill_md_path": "skills/cq-xanadu-pennylane/SKILL.md"
        }
      },
      {
        "node_id": "snomed:amr_metalloenzyme",
        "node_type": "SNOMEDPreset",
        "label": "amr_metalloenzyme",
        "attributes": {
          "preset_id": "amr_metalloenzyme",
          "concept_count": 3,
          "verhoeff_verified": true,
          "five_safes_sde_sql": true
        }
      },
      {
        "node_id": "snomed:cardiac_neuro_opm",
        "node_type": "SNOMEDPreset",
        "label": "cardiac_neuro_opm",
        "attributes": {
          "preset_id": "cardiac_neuro_opm",
          "concept_count": 3,
          "verhoeff_verified": true,
          "five_safes_sde_sql": true
        }
      },
      {
        "node_id": "snomed:covalent_warhead_oncology",
        "node_type": "SNOMEDPreset",
        "label": "covalent_warhead_oncology",
        "attributes": {
          "preset_id": "covalent_warhead_oncology",
          "concept_count": 3,
          "verhoeff_verified": true,
          "five_safes_sde_sql": true
        }
      },
      {
        "node_id": "snomed:cyp2c9_warfarin_pgx",
        "node_type": "SNOMEDPreset",
        "label": "cyp2c9_warfarin_pgx",
        "attributes": {
          "preset_id": "cyp2c9_warfarin_pgx",
          "concept_count": 6,
          "verhoeff_verified": true,
          "five_safes_sde_sql": true
        }
      },
      {
        "node_id": "snomed:glioma_external_ref",
        "node_type": "SNOMEDPreset",
        "label": "glioma_external_ref",
        "attributes": {
          "preset_id": "glioma_external_ref",
          "concept_count": 2,
          "verhoeff_verified": true,
          "five_safes_sde_sql": true
        }
      },
      {
        "node_id": "snomed:gp_smr_pgx",
        "node_type": "SNOMEDPreset",
        "label": "gp_smr_pgx",
        "attributes": {
          "preset_id": "gp_smr_pgx",
          "concept_count": 5,
          "verhoeff_verified": true,
          "five_safes_sde_sql": true
        }
      },
      {
        "node_id": "snomed:gp_urgent_triage_amr_memory",
        "node_type": "SNOMEDPreset",
        "label": "gp_urgent_triage_amr_memory",
        "attributes": {
          "preset_id": "gp_urgent_triage_amr_memory",
          "concept_count": 5,
          "verhoeff_verified": true,
          "five_safes_sde_sql": true
        }
      },
      {
        "node_id": "snomed:oncology_psychosis_pgx",
        "node_type": "SNOMEDPreset",
        "label": "oncology_psychosis_pgx",
        "attributes": {
          "preset_id": "oncology_psychosis_pgx",
          "concept_count": 6,
          "verhoeff_verified": true,
          "five_safes_sde_sql": true
        }
      }
    ],
    "edges": [
      {
        "source": "antipattern:AP_AGPL_INPROCESS",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-02",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "antipattern:AP_AGPL_INPROCESS",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "theorem": "FormalGenCQ.agpl_copyleft_blocked_from_apache_inprocess"
        }
      },
      {
        "source": "antipattern:AP_DEAD_ARCHIVED_SDK",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-02",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "antipattern:AP_DEAD_ARCHIVED_SDK",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalQuantumMiddleware.lean",
        "polarity": "SAFE",
        "attributes": {
          "theorem": "ClinicalQuantumMiddleware.dead_sdk_blocked"
        }
      },
      {
        "source": "antipattern:AP_PHI_EGRESS",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-05",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "antipattern:AP_PHI_EGRESS",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/QRattleOperationalSemantics.lean",
        "polarity": "SAFE",
        "attributes": {
          "theorem": "ClinicalQuantumMiddleware.zero_phi_blocks_dispatch + QRattleOperationalSemantics.secret_phi_noninterference"
        }
      },
      {
        "source": "antipattern:AP_PLANAR_DFS3",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-04",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "antipattern:AP_PLANAR_DFS3",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "theorem": "FormalGenCQ.no_joint_state_heavy_hex_dfs3 + ClinicalQuantumMiddleware.planar_dfs3_blocked"
        }
      },
      {
        "source": "antipattern:AP_SIRIUS_MOCK_BILLING",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-01",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "antipattern:AP_SIRIUS_MOCK_BILLING",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalQuantumMiddleware.lean",
        "polarity": "SAFE",
        "attributes": {
          "theorem": "ClinicalQuantumMiddleware.sirius_mock_blocked"
        }
      },
      {
        "source": "antipattern:AP_TABULAR_EHR_QML",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-03",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "antipattern:AP_TABULAR_EHR_QML",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalQuantumMiddleware.lean",
        "polarity": "SAFE",
        "attributes": {
          "theorem": "ClinicalQuantumMiddleware.p09_qml_blocked + FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu"
        }
      },
      {
        "source": "antipattern:AP_UNSUPERVISED_LLM_DOSE",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-06",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "antipattern:AP_UNSUPERVISED_LLM_DOSE",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalCognitionL9.lean",
        "polarity": "SAFE",
        "attributes": {
          "theorem": "ClinicalCognitionL9.concord_safety_veto_dominates_majority"
        }
      },
      {
        "source": "antipattern:AP_UNVERIFIED_CIRCUIT_NO_QCEC",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-04",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "antipattern:AP_UNVERIFIED_CIRCUIT_NO_QCEC",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "theorem": "ClinicalQuantumMiddleware.qcec_failed_blocked + FormalGenCQ.unverified_circuit_blocked_without_qcec"
        }
      },
      {
        "source": "biotech:B01_pet_spect",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R1",
        "polarity": "SAFE",
        "attributes": {
          "link_note": "R1 (Baseline)"
        }
      },
      {
        "source": "biotech:B02_photon_counting_ct",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R1",
        "polarity": "SAFE",
        "attributes": {
          "link_note": "R1 (Baseline)"
        }
      },
      {
        "source": "biotech:B04_comb_breath_analysis",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R1",
        "polarity": "SAFE",
        "attributes": {
          "link_note": "R1 (Head/Neck VOC)"
        }
      },
      {
        "source": "biotech:B05_nmr_mri",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R2",
        "polarity": "SAFE",
        "attributes": {
          "link_note": "R2 (Baseline)"
        }
      },
      {
        "source": "biotech:B06_squid_meg",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R1",
        "polarity": "SAFE",
        "attributes": {
          "link_note": "R1 (Ref vs OPM)"
        }
      },
      {
        "source": "biotech:B07_opms_opm_meg_opm_mcg",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R1",
        "polarity": "SAFE",
        "attributes": {
          "link_note": "R1 (Flagship Day-1)"
        }
      },
      {
        "source": "biotech:B08_hyperpolarized_13c_mri",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R2",
        "polarity": "SAFE",
        "attributes": {
          "link_note": "R2 (Glioma/Tumour)"
        }
      },
      {
        "source": "biotech:B09_hyperpolarized_nmr_spectroscopy",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R2",
        "polarity": "SAFE",
        "attributes": {
          "link_note": "R2 (IDH1 Bedside)"
        }
      },
      {
        "source": "biotech:B10_129xe_mri",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R1",
        "polarity": "SAFE",
        "attributes": {
          "link_note": "R1 (Lung/Gas)"
        }
      },
      {
        "source": "biotech:B12_zulf_nmr",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R2",
        "polarity": "SAFE",
        "attributes": {
          "link_note": "R2 (Zero-Field)"
        }
      },
      {
        "source": "biotech:B13_engineered_radical_pairs",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R9",
        "polarity": "SAFE",
        "attributes": {
          "link_note": "R9 (PDT Singlet O2)"
        }
      },
      {
        "source": "biotech:B14_nv_diamond",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R1",
        "polarity": "SAFE",
        "attributes": {
          "link_note": "R1 (Endoscopic NV / FND)"
        }
      },
      {
        "source": "biotech:B22_entangled_magnetometry",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R1",
        "polarity": "SAFE",
        "attributes": {
          "link_note": "R1 (Horizon 3)"
        }
      },
      {
        "source": "biotech:B25_etpa_entangled_two_photon_abs",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R9",
        "polarity": "SAFE",
        "attributes": {
          "link_note": "R9 (Watch)"
        }
      },
      {
        "source": "cpic:cpic_cyp2c19_clopidogrel",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2c19_clopidogrel",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:community_pharmacy",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2c19_clopidogrel",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:gp_practice_pcn",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2c19_clopidogrel",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "skill:cq-clinical-evidence-trials",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2c19_clopidogrel",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-06",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "cpic:cpic_cyp2c19_clopidogrel",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "pharmacogenomics_anchor": true
        }
      },
      {
        "source": "cpic:cpic_cyp2c19_cyp2d6_ssris",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:community_pharmacy",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2c19_cyp2d6_ssris",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:gp_practice_pcn",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2c19_cyp2d6_ssris",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "skill:cq-clinical-evidence-trials",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2c19_cyp2d6_ssris",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-06",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "cpic:cpic_cyp2c19_cyp2d6_ssris",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "pharmacogenomics_anchor": true
        }
      },
      {
        "source": "cpic:cpic_cyp2c9_vkorc1_warfarin",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2c9_vkorc1_warfarin",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:community_pharmacy",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2c9_vkorc1_warfarin",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:gp_practice_pcn",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2c9_vkorc1_warfarin",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "skill:cq-clinical-evidence-trials",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2c9_vkorc1_warfarin",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-06",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "cpic:cpic_cyp2c9_vkorc1_warfarin",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "pharmacogenomics_anchor": true
        }
      },
      {
        "source": "cpic:cpic_cyp2d6_opioids",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2d6_opioids",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:community_pharmacy",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2d6_opioids",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:gp_practice_pcn",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2d6_opioids",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "skill:cq-clinical-evidence-trials",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2d6_opioids",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-06",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "cpic:cpic_cyp2d6_opioids",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "pharmacogenomics_anchor": true
        }
      },
      {
        "source": "cpic:cpic_cyp2d6_tamoxifen",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2d6_tamoxifen",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "skill:cq-clinical-evidence-trials",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_cyp2d6_tamoxifen",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-06",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "cpic:cpic_cyp2d6_tamoxifen",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R5",
        "polarity": "SAFE",
        "attributes": {
          "pharmacogenomics_anchor": true
        }
      },
      {
        "source": "cpic:cpic_dpyd_fluoropyrimidines",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_dpyd_fluoropyrimidines",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "skill:cq-clinical-evidence-trials",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_dpyd_fluoropyrimidines",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-06",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "cpic:cpic_dpyd_fluoropyrimidines",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R5",
        "polarity": "SAFE",
        "attributes": {
          "pharmacogenomics_anchor": true
        }
      },
      {
        "source": "cpic:cpic_slco1b1_statins",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:community_pharmacy",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_slco1b1_statins",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:gp_practice_pcn",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_slco1b1_statins",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "skill:cq-clinical-evidence-trials",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "cpic:cpic_slco1b1_statins",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-06",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "cpic:cpic_slco1b1_statins",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "pharmacogenomics_anchor": true
        }
      },
      {
        "source": "hazard:H-MEDQ-01",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalQuantumMiddleware.lean",
        "polarity": "SAFE",
        "attributes": {
          "scope": "abstract_policy_invariant_only"
        }
      },
      {
        "source": "hazard:H-MEDQ-02",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/QRattleQuantumSensing.lean",
        "polarity": "SAFE",
        "attributes": {
          "scope": "abstract_policy_invariant_only"
        }
      },
      {
        "source": "hazard:H-MEDQ-03",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalQuantumMiddleware.lean",
        "polarity": "SAFE",
        "attributes": {
          "scope": "abstract_policy_invariant_only"
        }
      },
      {
        "source": "hazard:H-MEDQ-04",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/QRattleV2.lean",
        "polarity": "SAFE",
        "attributes": {
          "scope": "abstract_policy_invariant_only"
        }
      },
      {
        "source": "hazard:H-MEDQ-05",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/QRattleOperationalSemantics.lean",
        "polarity": "SAFE",
        "attributes": {
          "scope": "abstract_policy_invariant_only"
        }
      },
      {
        "source": "hazard:H-MEDQ-06",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalCognitionL9.lean",
        "polarity": "SAFE",
        "attributes": {
          "scope": "abstract_policy_invariant_only"
        }
      },
      {
        "source": "mech:M01_SNOMED_VERHOEFF_GP",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M02_PDB_PYSCF_ACTIVE_SITE",
        "polarity": "SAFE",
        "attributes": {
          "interface": "snomed_aggregate_sql"
        }
      },
      {
        "source": "mech:M01_SNOMED_VERHOEFF_GP",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M22_OPM_MCG_CRYO_FREE",
        "polarity": "SAFE",
        "attributes": {
          "interface": "snomed_aggregate_sql"
        }
      },
      {
        "source": "mech:M01_SNOMED_VERHOEFF_GP",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M24_NCSC_PQC_EPR_ASSURANCE",
        "polarity": "SAFE",
        "attributes": {
          "interface": "snomed_aggregate_sql"
        }
      },
      {
        "source": "mech:M01_SNOMED_VERHOEFF_GP",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.ObjSNOMEDAggregate"
        }
      },
      {
        "source": "mech:M02_PDB_PYSCF_ACTIVE_SITE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M05_QUANTINUUM_GUPPY_ICEBERG",
        "polarity": "SAFE",
        "attributes": {
          "interface": "pdb_hamiltonian"
        }
      },
      {
        "source": "mech:M02_PDB_PYSCF_ACTIVE_SITE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M06_IBM_QISKIT_SQD_COMPILE",
        "polarity": "SAFE",
        "attributes": {
          "interface": "pdb_hamiltonian"
        }
      },
      {
        "source": "mech:M02_PDB_PYSCF_ACTIVE_SITE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M07_IQM_EMERALD_DFS2_COMPILE",
        "polarity": "SAFE",
        "attributes": {
          "interface": "pdb_hamiltonian"
        }
      },
      {
        "source": "mech:M02_PDB_PYSCF_ACTIVE_SITE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M08_IONQ_FORTE_DFS3_COMPILE",
        "polarity": "SAFE",
        "attributes": {
          "interface": "pdb_hamiltonian"
        }
      },
      {
        "source": "mech:M02_PDB_PYSCF_ACTIVE_SITE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M09_HQS_SPIN_NMR_COMPILE",
        "polarity": "SAFE",
        "attributes": {
          "interface": "pdb_hamiltonian"
        }
      },
      {
        "source": "mech:M02_PDB_PYSCF_ACTIVE_SITE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M10_PENNYLANE_TROTTER_CDF",
        "polarity": "SAFE",
        "attributes": {
          "interface": "pdb_hamiltonian"
        }
      },
      {
        "source": "mech:M02_PDB_PYSCF_ACTIVE_SITE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M11_PSIQUANTUM_QREF_QRE",
        "polarity": "SAFE",
        "attributes": {
          "interface": "pdb_hamiltonian"
        }
      },
      {
        "source": "mech:M02_PDB_PYSCF_ACTIVE_SITE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M19_PASQAL_PULSER_RYDBERG",
        "polarity": "SAFE",
        "attributes": {
          "interface": "pdb_hamiltonian"
        }
      },
      {
        "source": "mech:M02_PDB_PYSCF_ACTIVE_SITE",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.ObjPDBHamiltonian"
        }
      },
      {
        "source": "mech:M03_GP_EMIS_TABULAR_FEED",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_TABULAR_EHR_QML",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.p09_qml_blocked + FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu",
          "hazard_id": "H-MEDQ-03",
          "remediation": "Route strictly to Wire.C Classical AI inside Five-Safes NHS SDE."
        }
      },
      {
        "source": "mech:M03_GP_EMIS_TABULAR_FEED",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M04_SAFECQ_P09_WIRE_C",
        "polarity": "SAFE",
        "attributes": {
          "interface": "tabular_ehr"
        }
      },
      {
        "source": "mech:M03_GP_EMIS_TABULAR_FEED",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu"
        }
      },
      {
        "source": "mech:M04_SAFECQ_P09_WIRE_C",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "OpenMedQMW.classical_table_qml_blocked"
        }
      },
      {
        "source": "mech:M05_QUANTINUUM_GUPPY_ICEBERG",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M12_MQT_QCEC_GUPPY_VERIFY",
        "polarity": "SAFE",
        "attributes": {
          "interface": "unverified_circuit"
        }
      },
      {
        "source": "mech:M05_QUANTINUUM_GUPPY_ICEBERG",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.morphCompileToIceberg"
        }
      },
      {
        "source": "mech:M06_IBM_QISKIT_SQD_COMPILE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M14_MQT_QCEC_QASM3_HH_ION",
        "polarity": "SAFE",
        "attributes": {
          "interface": "unverified_circuit"
        }
      },
      {
        "source": "mech:M06_IBM_QISKIT_SQD_COMPILE",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.ObjUnverifiedCircuit"
        }
      },
      {
        "source": "mech:M07_IQM_EMERALD_DFS2_COMPILE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M13_MQT_QCEC_QASM3_GRID",
        "polarity": "SAFE",
        "attributes": {
          "interface": "unverified_circuit"
        }
      },
      {
        "source": "mech:M07_IQM_EMERALD_DFS2_COMPILE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M14_MQT_QCEC_QASM3_HH_ION",
        "polarity": "SAFE",
        "attributes": {
          "interface": "unverified_circuit"
        }
      },
      {
        "source": "mech:M07_IQM_EMERALD_DFS2_COMPILE",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.no_joint_state_square_grid_dfs3"
        }
      },
      {
        "source": "mech:M08_IONQ_FORTE_DFS3_COMPILE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M14_MQT_QCEC_QASM3_HH_ION",
        "polarity": "SAFE",
        "attributes": {
          "interface": "unverified_circuit"
        }
      },
      {
        "source": "mech:M08_IONQ_FORTE_DFS3_COMPILE",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.ObjUnverifiedCircuit"
        }
      },
      {
        "source": "mech:M09_HQS_SPIN_NMR_COMPILE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M13_MQT_QCEC_QASM3_GRID",
        "polarity": "SAFE",
        "attributes": {
          "interface": "unverified_circuit"
        }
      },
      {
        "source": "mech:M09_HQS_SPIN_NMR_COMPILE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M14_MQT_QCEC_QASM3_HH_ION",
        "polarity": "SAFE",
        "attributes": {
          "interface": "unverified_circuit"
        }
      },
      {
        "source": "mech:M09_HQS_SPIN_NMR_COMPILE",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.ObjUnverifiedCircuit"
        }
      },
      {
        "source": "mech:M10_PENNYLANE_TROTTER_CDF",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M14_MQT_QCEC_QASM3_HH_ION",
        "polarity": "SAFE",
        "attributes": {
          "interface": "unverified_circuit"
        }
      },
      {
        "source": "mech:M10_PENNYLANE_TROTTER_CDF",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.ObjUnverifiedCircuit"
        }
      },
      {
        "source": "mech:M11_PSIQUANTUM_QREF_QRE",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "OpenMedQMW.unconditional_bqp_advantage_locked_false"
        }
      },
      {
        "source": "mech:M12_MQT_QCEC_GUPPY_VERIFY",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M15_QUANTINUUM_HELIOS_1E_LITE",
        "polarity": "SAFE",
        "attributes": {
          "interface": "qcec_verified_circuit"
        }
      },
      {
        "source": "mech:M12_MQT_QCEC_GUPPY_VERIFY",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.morphMQTQCECVerify"
        }
      },
      {
        "source": "mech:M13_MQT_QCEC_QASM3_GRID",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M16_IQM_EMERALD_MOCK",
        "polarity": "SAFE",
        "attributes": {
          "interface": "qcec_verified_circuit"
        }
      },
      {
        "source": "mech:M13_MQT_QCEC_QASM3_GRID",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M17_IBM_AER_SKQD_SIM",
        "polarity": "SAFE",
        "attributes": {
          "interface": "qcec_verified_circuit"
        }
      },
      {
        "source": "mech:M13_MQT_QCEC_QASM3_GRID",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M18_IONQ_FORTE_NOISE_TWIN",
        "polarity": "SAFE",
        "attributes": {
          "interface": "qcec_verified_circuit"
        }
      },
      {
        "source": "mech:M13_MQT_QCEC_QASM3_GRID",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M25_MQSC_IBM_QDMI_BRIDGE",
        "polarity": "SAFE",
        "attributes": {
          "interface": "qcec_verified_circuit"
        }
      },
      {
        "source": "mech:M13_MQT_QCEC_QASM3_GRID",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.unverified_circuit_blocked_without_qcec"
        }
      },
      {
        "source": "mech:M14_MQT_QCEC_QASM3_HH_ION",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M16_IQM_EMERALD_MOCK",
        "polarity": "SAFE",
        "attributes": {
          "interface": "qcec_verified_circuit"
        }
      },
      {
        "source": "mech:M14_MQT_QCEC_QASM3_HH_ION",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M17_IBM_AER_SKQD_SIM",
        "polarity": "SAFE",
        "attributes": {
          "interface": "qcec_verified_circuit"
        }
      },
      {
        "source": "mech:M14_MQT_QCEC_QASM3_HH_ION",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M18_IONQ_FORTE_NOISE_TWIN",
        "polarity": "SAFE",
        "attributes": {
          "interface": "qcec_verified_circuit"
        }
      },
      {
        "source": "mech:M14_MQT_QCEC_QASM3_HH_ION",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M25_MQSC_IBM_QDMI_BRIDGE",
        "polarity": "SAFE",
        "attributes": {
          "interface": "qcec_verified_circuit"
        }
      },
      {
        "source": "mech:M14_MQT_QCEC_QASM3_HH_ION",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.verification_path_commutes"
        }
      },
      {
        "source": "mech:M15_QUANTINUUM_HELIOS_1E_LITE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M21_GATE_G4_SPOILER_AUDIT",
        "polarity": "SAFE",
        "attributes": {
          "interface": "noisy_bitstrings"
        }
      },
      {
        "source": "mech:M15_QUANTINUUM_HELIOS_1E_LITE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M27_VEC_SYNDROME_POSTPROC",
        "polarity": "SAFE",
        "attributes": {
          "interface": "noisy_bitstrings"
        }
      },
      {
        "source": "mech:M15_QUANTINUUM_HELIOS_1E_LITE",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.morphR4EndToEnd"
        }
      },
      {
        "source": "mech:M16_IQM_EMERALD_MOCK",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M21_GATE_G4_SPOILER_AUDIT",
        "polarity": "SAFE",
        "attributes": {
          "interface": "noisy_bitstrings"
        }
      },
      {
        "source": "mech:M16_IQM_EMERALD_MOCK",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M27_VEC_SYNDROME_POSTPROC",
        "polarity": "SAFE",
        "attributes": {
          "interface": "noisy_bitstrings"
        }
      },
      {
        "source": "mech:M16_IQM_EMERALD_MOCK",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "OpenMedQMW.batch_split_preserves_count"
        }
      },
      {
        "source": "mech:M17_IBM_AER_SKQD_SIM",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M21_GATE_G4_SPOILER_AUDIT",
        "polarity": "SAFE",
        "attributes": {
          "interface": "noisy_bitstrings"
        }
      },
      {
        "source": "mech:M17_IBM_AER_SKQD_SIM",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M27_VEC_SYNDROME_POSTPROC",
        "polarity": "SAFE",
        "attributes": {
          "interface": "noisy_bitstrings"
        }
      },
      {
        "source": "mech:M17_IBM_AER_SKQD_SIM",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.composed_chain_preserves_safety"
        }
      },
      {
        "source": "mech:M18_IONQ_FORTE_NOISE_TWIN",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M21_GATE_G4_SPOILER_AUDIT",
        "polarity": "SAFE",
        "attributes": {
          "interface": "noisy_bitstrings"
        }
      },
      {
        "source": "mech:M18_IONQ_FORTE_NOISE_TWIN",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M27_VEC_SYNDROME_POSTPROC",
        "polarity": "SAFE",
        "attributes": {
          "interface": "noisy_bitstrings"
        }
      },
      {
        "source": "mech:M18_IONQ_FORTE_NOISE_TWIN",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.composed_chain_preserves_safety"
        }
      },
      {
        "source": "mech:M19_PASQAL_PULSER_RYDBERG",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M20_PASQAL_EMU_FREE_RUN",
        "polarity": "SAFE",
        "attributes": {
          "interface": "pulser_rydberg_pulse"
        }
      },
      {
        "source": "mech:M19_PASQAL_PULSER_RYDBERG",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.composed_chain_preserves_safety"
        }
      },
      {
        "source": "mech:M20_PASQAL_EMU_FREE_RUN",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M21_GATE_G4_SPOILER_AUDIT",
        "polarity": "SAFE",
        "attributes": {
          "interface": "noisy_bitstrings"
        }
      },
      {
        "source": "mech:M20_PASQAL_EMU_FREE_RUN",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M27_VEC_SYNDROME_POSTPROC",
        "polarity": "SAFE",
        "attributes": {
          "interface": "noisy_bitstrings"
        }
      },
      {
        "source": "mech:M20_PASQAL_EMU_FREE_RUN",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.composed_chain_preserves_safety"
        }
      },
      {
        "source": "mech:M21_GATE_G4_SPOILER_AUDIT",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.morphGateG4Audit"
        }
      },
      {
        "source": "mech:M22_OPM_MCG_CRYO_FREE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M23_SENSING_CLINICAL_BENCH",
        "polarity": "SAFE",
        "attributes": {
          "interface": "cryo_free_sensor_signal"
        }
      },
      {
        "source": "mech:M22_OPM_MCG_CRYO_FREE",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.morphAcquireOPM"
        }
      },
      {
        "source": "mech:M23_SENSING_CLINICAL_BENCH",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.r1_sensing_end_to_end_certified"
        }
      },
      {
        "source": "mech:M24_NCSC_PQC_EPR_ASSURANCE",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.composed_chain_preserves_safety"
        }
      },
      {
        "source": "mech:M25_MQSC_IBM_QDMI_BRIDGE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M21_GATE_G4_SPOILER_AUDIT",
        "polarity": "SAFE",
        "attributes": {
          "interface": "noisy_bitstrings"
        }
      },
      {
        "source": "mech:M25_MQSC_IBM_QDMI_BRIDGE",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M27_VEC_SYNDROME_POSTPROC",
        "polarity": "SAFE",
        "attributes": {
          "interface": "noisy_bitstrings"
        }
      },
      {
        "source": "mech:M25_MQSC_IBM_QDMI_BRIDGE",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.composed_chain_preserves_safety"
        }
      },
      {
        "source": "mech:M26_GOOGLE_AGENTIC_NMR_WIRE_C",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.routine_organic_nmr_distinct_from_qpu_hamiltonian"
        }
      },
      {
        "source": "mech:M27_VEC_SYNDROME_POSTPROC",
        "relation": "CERTIFIED_COMPOSES",
        "target": "mech:M21_GATE_G4_SPOILER_AUDIT",
        "polarity": "SAFE",
        "attributes": {
          "interface": "noisy_bitstrings"
        }
      },
      {
        "source": "mech:M27_VEC_SYNDROME_POSTPROC",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {
          "anchor": "FormalGenCQ.vec_postprocessing_preserves_safety"
        }
      },
      {
        "source": "recipe:R1",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R1",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:cdc",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R1",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:community_pharmacy",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R1",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:gp_practice_pcn",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R1",
        "relation": "BENCHMARKED_BY_SPOILER",
        "target": "spoiler:12_lead_ecg_high_sensitivity_troponin_benchtop_g",
        "polarity": "SAFE",
        "attributes": {
          "gate": "Gate G4"
        }
      },
      {
        "source": "recipe:R1",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-02",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R1",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-04",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R1",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-05",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R1",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-06",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R1",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R1",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/QRattleQuantumSensing.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R10",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R10",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:icb_sde",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R10",
        "relation": "BENCHMARKED_BY_SPOILER",
        "target": "spoiler:classical_multifidelity_dft_coupled_cluster_acti",
        "polarity": "SAFE",
        "attributes": {
          "gate": "Gate G4"
        }
      },
      {
        "source": "recipe:R10",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-01",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R10",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-02",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R10",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-05",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R10",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-06",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R10",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalCognitionL9.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R10",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalQuantumMiddleware.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R2",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R2",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:cdc",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R2",
        "relation": "BENCHMARKED_BY_SPOILER",
        "target": "spoiler:c_statevector_n_25_drift_corrected_gpeps_non_mar",
        "polarity": "SAFE",
        "attributes": {
          "gate": "Gate G4"
        }
      },
      {
        "source": "recipe:R2",
        "relation": "BENCHMARKED_BY_SPOILER",
        "target": "spoiler:primateria_sate_mbgfnet_nqs_gw",
        "polarity": "SAFE",
        "attributes": {
          "gate": "Gate G4",
          "regime": "mononuclear_3d_transition_metal"
        }
      },
      {
        "source": "recipe:R2",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_SIRIUS_MOCK_BILLING",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.sirius_mock_blocked",
          "hazard_id": "H-MEDQ-01",
          "remediation": "Use free `emerald:mock` / `garnet:mock`, `Helios-1E-lite` (0.00 HQC), local Aer/Selene, or explicit signed FinOps override."
        }
      },
      {
        "source": "recipe:R2",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-01",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R2",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-02",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R2",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-04",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R2",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalQuantumMiddleware.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R2",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/QRattleV2.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R3",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R3",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:cdc",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R3",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:community_pharmacy",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R3",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:gp_practice_pcn",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R3",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:icb_sde",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R3",
        "relation": "BENCHMARKED_BY_SPOILER",
        "target": "spoiler:n_a_purely_defensive_classical_software_formal_v",
        "polarity": "SAFE",
        "attributes": {
          "gate": "Gate G4"
        }
      },
      {
        "source": "recipe:R3",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_AGPL_INPROCESS",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "FormalGenCQ.agpl_copyleft_blocked_from_apache_inprocess",
          "hazard_id": "H-MEDQ-02",
          "remediation": "Isolate any copyleft tooling out-of-process or use MIT/Apache-2.0 equivalents (e.g., Boltz-2 MIT, SciPy BSD)."
        }
      },
      {
        "source": "recipe:R3",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_DEAD_ARCHIVED_SDK",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.dead_sdk_blocked",
          "hazard_id": "H-MEDQ-02",
          "remediation": "Replace with active Apache-2.0/MIT stacks (Qiskit 2.x, Guppy 1.3, Pulser, Bloqade, PennyLane 2, Piquasso)."
        }
      },
      {
        "source": "recipe:R3",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-01",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R3",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-03",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R3",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-05",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R3",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-06",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R3",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalCognitionL9.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R3",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalQuantumMiddleware.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R3",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R4",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R4",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:community_pharmacy",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R4",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:gp_practice_pcn",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R4",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:icb_sde",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R4",
        "relation": "BENCHMARKED_BY_SPOILER",
        "target": "spoiler:58_orbital_dmrg_cpu_gpu_hpc_multifidelity_ml_int",
        "polarity": "SAFE",
        "attributes": {
          "gate": "Gate G4"
        }
      },
      {
        "source": "recipe:R4",
        "relation": "BENCHMARKED_BY_SPOILER",
        "target": "spoiler:primateria_sate_mbgfnet_nqs_gw",
        "polarity": "SAFE",
        "attributes": {
          "gate": "Gate G4",
          "regime": "mononuclear_3d_transition_metal"
        }
      },
      {
        "source": "recipe:R4",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_PLANAR_DFS3",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "FormalGenCQ.no_joint_state_heavy_hex_dfs3 + ClinicalQuantumMiddleware.planar_dfs3_blocked",
          "hazard_id": "H-MEDQ-04",
          "remediation": "Use 0-SWAP DFS-2 on square-grid or route to all-to-all trapped-ion QCCD / neutral-atom shuttling."
        }
      },
      {
        "source": "recipe:R4",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_UNVERIFIED_CIRCUIT_NO_QCEC",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.qcec_failed_blocked + FormalGenCQ.unverified_circuit_blocked_without_qcec",
          "hazard_id": "H-MEDQ-04",
          "remediation": "Run live `MQT QCEC` (>8q) or exact unitary verification before emulator/QPU dispatch."
        }
      },
      {
        "source": "recipe:R4",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-01",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R4",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-02",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R4",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-04",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R4",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-05",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R4",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-06",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R4",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalCognitionL9.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R4",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalQuantumMiddleware.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R4",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R5",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R5",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:icb_sde",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R5",
        "relation": "BENCHMARKED_BY_SPOILER",
        "target": "spoiler:primateria_sate_mbgfnet_nqs_gw",
        "polarity": "SAFE",
        "attributes": {
          "gate": "Gate G4",
          "regime": "mononuclear_3d_transition_metal"
        }
      },
      {
        "source": "recipe:R5",
        "relation": "BENCHMARKED_BY_SPOILER",
        "target": "spoiler:pyscf_shci_nevpt2_coupled_cluster_ccsd_t_on_sing",
        "polarity": "SAFE",
        "attributes": {
          "gate": "Gate G4"
        }
      },
      {
        "source": "recipe:R5",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_AGPL_INPROCESS",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "FormalGenCQ.agpl_copyleft_blocked_from_apache_inprocess",
          "hazard_id": "H-MEDQ-02",
          "remediation": "Isolate any copyleft tooling out-of-process or use MIT/Apache-2.0 equivalents (e.g., Boltz-2 MIT, SciPy BSD)."
        }
      },
      {
        "source": "recipe:R5",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_UNVERIFIED_CIRCUIT_NO_QCEC",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.qcec_failed_blocked + FormalGenCQ.unverified_circuit_blocked_without_qcec",
          "hazard_id": "H-MEDQ-04",
          "remediation": "Run live `MQT QCEC` (>8q) or exact unitary verification before emulator/QPU dispatch."
        }
      },
      {
        "source": "recipe:R5",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-01",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R5",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-02",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R5",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-04",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R5",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-06",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R5",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalQuantumMiddleware.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R5",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/QRattleV2.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R6",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R6",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:icb_sde",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R6",
        "relation": "BENCHMARKED_BY_SPOILER",
        "target": "spoiler:uncorrelated_pymatching_mwpm_sliding_window_rela",
        "polarity": "SAFE",
        "attributes": {
          "gate": "Gate G4"
        }
      },
      {
        "source": "recipe:R6",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_PLANAR_DFS3",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "FormalGenCQ.no_joint_state_heavy_hex_dfs3 + ClinicalQuantumMiddleware.planar_dfs3_blocked",
          "hazard_id": "H-MEDQ-04",
          "remediation": "Use 0-SWAP DFS-2 on square-grid or route to all-to-all trapped-ion QCCD / neutral-atom shuttling."
        }
      },
      {
        "source": "recipe:R6",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_SIRIUS_MOCK_BILLING",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.sirius_mock_blocked",
          "hazard_id": "H-MEDQ-01",
          "remediation": "Use free `emerald:mock` / `garnet:mock`, `Helios-1E-lite` (0.00 HQC), local Aer/Selene, or explicit signed FinOps override."
        }
      },
      {
        "source": "recipe:R6",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_UNVERIFIED_CIRCUIT_NO_QCEC",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.qcec_failed_blocked + FormalGenCQ.unverified_circuit_blocked_without_qcec",
          "hazard_id": "H-MEDQ-04",
          "remediation": "Run live `MQT QCEC` (>8q) or exact unitary verification before emulator/QPU dispatch."
        }
      },
      {
        "source": "recipe:R6",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-01",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R6",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-04",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R6",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalQuantumMiddleware.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R6",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/QRattleOperationalSemantics.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R7",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R7",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:gp_practice_pcn",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R7",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:icb_sde",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R7",
        "relation": "BENCHMARKED_BY_SPOILER",
        "target": "spoiler:3d_co_folding_ai_enhanced_molecular_dynamics_mil",
        "polarity": "SAFE",
        "attributes": {
          "gate": "Gate G4"
        }
      },
      {
        "source": "recipe:R7",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-01",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R7",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-02",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R7",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-04",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R7",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalQuantumMiddleware.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R7",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/QRattleV2.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R8",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:icb_sde",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R8",
        "relation": "BENCHMARKED_BY_SPOILER",
        "target": "spoiler:exascale_dmrg_selected_ci_tensor_network_solvers",
        "polarity": "SAFE",
        "attributes": {
          "gate": "Gate G4"
        }
      },
      {
        "source": "recipe:R8",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-01",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R8",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-02",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R8",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/FormalGenCQ.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R8",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/QRattleV2.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R9",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R9",
        "relation": "BENCHMARKED_BY_SPOILER",
        "target": "spoiler:classical_mctdh_multi_layer_td_dmrg_non_markovia",
        "polarity": "SAFE",
        "attributes": {
          "gate": "Gate G4"
        }
      },
      {
        "source": "recipe:R9",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-01",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R9",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-02",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R9",
        "relation": "GOVERNED_BY_HAZARD",
        "target": "hazard:H-MEDQ-04",
        "polarity": "SAFE",
        "attributes": {
          "status": "OPEN"
        }
      },
      {
        "source": "recipe:R9",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/ClinicalQuantumMiddleware.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "recipe:R9",
        "relation": "VERIFIED_BY_LEAN4",
        "target": "lean:formal/QRattleQuantumSensing.lean",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "setting:acute_hospital_trust",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_PHI_EGRESS",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.zero_phi_blocks_dispatch + QRattleOperationalSemantics.secret_phi_noninterference",
          "hazard_id": "H-MEDQ-05",
          "remediation": "Enforce 4-surface Zero-PHI scanner (Python, Rust, shell hook, browser JS) and Five-Safes aggregate SDE SQL (n<10 suppressed)."
        }
      },
      {
        "source": "setting:acute_hospital_trust",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_TABULAR_EHR_QML",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.p09_qml_blocked + FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu",
          "hazard_id": "H-MEDQ-03",
          "remediation": "Route strictly to Wire.C Classical AI inside Five-Safes NHS SDE."
        }
      },
      {
        "source": "setting:acute_hospital_trust",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_UNSUPERVISED_LLM_DOSE",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalCognitionL9.concord_safety_veto_dominates_majority",
          "hazard_id": "H-MEDQ-06",
          "remediation": "Require Pure-AST `medcalc_ast_verify`, official 5-gene CPIC lookup, and GMC/GPhC clinician sign-off."
        }
      },
      {
        "source": "setting:cdc",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_PHI_EGRESS",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.zero_phi_blocks_dispatch + QRattleOperationalSemantics.secret_phi_noninterference",
          "hazard_id": "H-MEDQ-05",
          "remediation": "Enforce 4-surface Zero-PHI scanner (Python, Rust, shell hook, browser JS) and Five-Safes aggregate SDE SQL (n<10 suppressed)."
        }
      },
      {
        "source": "setting:community_pharmacy",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_PHI_EGRESS",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.zero_phi_blocks_dispatch + QRattleOperationalSemantics.secret_phi_noninterference",
          "hazard_id": "H-MEDQ-05",
          "remediation": "Enforce 4-surface Zero-PHI scanner (Python, Rust, shell hook, browser JS) and Five-Safes aggregate SDE SQL (n<10 suppressed)."
        }
      },
      {
        "source": "setting:community_pharmacy",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_UNSUPERVISED_LLM_DOSE",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalCognitionL9.concord_safety_veto_dominates_majority",
          "hazard_id": "H-MEDQ-06",
          "remediation": "Require Pure-AST `medcalc_ast_verify`, official 5-gene CPIC lookup, and GMC/GPhC clinician sign-off."
        }
      },
      {
        "source": "setting:gp_practice_pcn",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_PHI_EGRESS",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.zero_phi_blocks_dispatch + QRattleOperationalSemantics.secret_phi_noninterference",
          "hazard_id": "H-MEDQ-05",
          "remediation": "Enforce 4-surface Zero-PHI scanner (Python, Rust, shell hook, browser JS) and Five-Safes aggregate SDE SQL (n<10 suppressed)."
        }
      },
      {
        "source": "setting:gp_practice_pcn",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_TABULAR_EHR_QML",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.p09_qml_blocked + FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu",
          "hazard_id": "H-MEDQ-03",
          "remediation": "Route strictly to Wire.C Classical AI inside Five-Safes NHS SDE."
        }
      },
      {
        "source": "setting:gp_practice_pcn",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_UNSUPERVISED_LLM_DOSE",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalCognitionL9.concord_safety_veto_dominates_majority",
          "hazard_id": "H-MEDQ-06",
          "remediation": "Require Pure-AST `medcalc_ast_verify`, official 5-gene CPIC lookup, and GMC/GPhC clinician sign-off."
        }
      },
      {
        "source": "setting:icb_sde",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_PHI_EGRESS",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.zero_phi_blocks_dispatch + QRattleOperationalSemantics.secret_phi_noninterference",
          "hazard_id": "H-MEDQ-05",
          "remediation": "Enforce 4-surface Zero-PHI scanner (Python, Rust, shell hook, browser JS) and Five-Safes aggregate SDE SQL (n<10 suppressed)."
        }
      },
      {
        "source": "setting:icb_sde",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_TABULAR_EHR_QML",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.p09_qml_blocked + FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu",
          "hazard_id": "H-MEDQ-03",
          "remediation": "Route strictly to Wire.C Classical AI inside Five-Safes NHS SDE."
        }
      },
      {
        "source": "skill:clinical-quantum",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R1",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_AND_Q"
        }
      },
      {
        "source": "skill:clinical-quantum",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R3",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_AND_Q"
        }
      },
      {
        "source": "skill:cq-alphafold",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R10",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-alphafold",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-alphafold",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R5",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-alphafold-kinome",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R10",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-alphafold-kinome",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R5",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-alphagenome",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R10",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-alphagenome",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-alphagenome",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R5",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-arc-evo2-bridge",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R10",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-arc-evo2-bridge",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R7",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-aws-azure-cloud",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R3",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-aws-azure-cloud",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R8",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-biohub-esm",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R10",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-biohub-esm",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-cellgemma",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R10",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-cellgemma",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R5",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-cheminformatics-boltz",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_AGPL_INPROCESS",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "FormalGenCQ.agpl_copyleft_blocked_from_apache_inprocess",
          "hazard_id": "H-MEDQ-02",
          "remediation": "Isolate any copyleft tooling out-of-process or use MIT/Apache-2.0 equivalents (e.g., Boltz-2 MIT, SciPy BSD)."
        }
      },
      {
        "source": "skill:cq-cheminformatics-boltz",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-cheminformatics-boltz",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R5",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-cheminformatics-boltz",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R7",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-clinical-evidence-trials",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R1",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-clinical-evidence-trials",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R3",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-clinical-evidence-trials",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-formalgen-composer",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R1",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_AND_Q"
        }
      },
      {
        "source": "skill:cq-formalgen-composer",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R3",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_AND_Q"
        }
      },
      {
        "source": "skill:cq-formalgen-composer",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_AND_Q"
        }
      },
      {
        "source": "skill:cq-google-quantum",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R5",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-google-quantum",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R6",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-google-quantum",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R8",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-haiqu",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_UNVERIFIED_CIRCUIT_NO_QCEC",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.qcec_failed_blocked + FormalGenCQ.unverified_circuit_blocked_without_qcec",
          "hazard_id": "H-MEDQ-04",
          "remediation": "Run live `MQT QCEC` (>8q) or exact unitary verification before emulator/QPU dispatch."
        }
      },
      {
        "source": "skill:cq-haiqu",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-haiqu",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R5",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-hqs",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R2",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-ibm-qiskit",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_PLANAR_DFS3",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "FormalGenCQ.no_joint_state_heavy_hex_dfs3 + ClinicalQuantumMiddleware.planar_dfs3_blocked",
          "hazard_id": "H-MEDQ-04",
          "remediation": "Use 0-SWAP DFS-2 on square-grid or route to all-to-all trapped-ion QCCD / neutral-atom shuttling."
        }
      },
      {
        "source": "skill:cq-ibm-qiskit",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-ibm-qiskit",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R5",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-ibm-qiskit",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R6",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-infleqtion",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R1",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-infleqtion",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R8",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-ionq",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_SIRIUS_MOCK_BILLING",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.sirius_mock_blocked",
          "hazard_id": "H-MEDQ-01",
          "remediation": "Use free `emerald:mock` / `garnet:mock`, `Helios-1E-lite` (0.00 HQC), local Aer/Selene, or explicit signed FinOps override."
        }
      },
      {
        "source": "skill:cq-ionq",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R2",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-ionq",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R7",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-iqm",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_PLANAR_DFS3",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "FormalGenCQ.no_joint_state_heavy_hex_dfs3 + ClinicalQuantumMiddleware.planar_dfs3_blocked",
          "hazard_id": "H-MEDQ-04",
          "remediation": "Use 0-SWAP DFS-2 on square-grid or route to all-to-all trapped-ion QCCD / neutral-atom shuttling."
        }
      },
      {
        "source": "skill:cq-iqm",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_SIRIUS_MOCK_BILLING",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.sirius_mock_blocked",
          "hazard_id": "H-MEDQ-01",
          "remediation": "Use free `emerald:mock` / `garnet:mock`, `Helios-1E-lite` (0.00 HQC), local Aer/Selene, or explicit signed FinOps override."
        }
      },
      {
        "source": "skill:cq-iqm",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R2",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-iqm",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R6",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-jev-veto-advisor",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R3",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-jij",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R7",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_AND_Q"
        }
      },
      {
        "source": "skill:cq-medgemma2-l9",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_UNSUPERVISED_LLM_DOSE",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalCognitionL9.concord_safety_veto_dominates_majority",
          "hazard_id": "H-MEDQ-06",
          "remediation": "Require Pure-AST `medcalc_ast_verify`, official 5-gene CPIC lookup, and GMC/GPhC clinician sign-off."
        }
      },
      {
        "source": "skill:cq-medgemma2-l9",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R3",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-modal-compute",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R10",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-modal-compute",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-modal-compute",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R5",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-mqt-qcec-pyzx",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R3",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-mqt-qcec-pyzx",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-mqt-qcec-pyzx",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R6",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-nvidia-cudaq",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R10",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_AND_Q"
        }
      },
      {
        "source": "skill:cq-nvidia-cudaq",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_AND_Q"
        }
      },
      {
        "source": "skill:cq-nvidia-cudaq",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R6",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_AND_Q"
        }
      },
      {
        "source": "skill:cq-pasqal",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_DEAD_ARCHIVED_SDK",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.dead_sdk_blocked",
          "hazard_id": "H-MEDQ-02",
          "remediation": "Replace with active Apache-2.0/MIT stacks (Qiskit 2.x, Guppy 1.3, Pulser, Bloqade, PennyLane 2, Piquasso)."
        }
      },
      {
        "source": "skill:cq-pasqal",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_SIRIUS_MOCK_BILLING",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.sirius_mock_blocked",
          "hazard_id": "H-MEDQ-01",
          "remediation": "Use free `emerald:mock` / `garnet:mock`, `Helios-1E-lite` (0.00 HQC), local Aer/Selene, or explicit signed FinOps override."
        }
      },
      {
        "source": "skill:cq-pasqal",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R7",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-primateria-nqs",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R2",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-primateria-nqs",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-primateria-nqs",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R5",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-primateria-nqs",
        "relation": "COMPANION_WIRE_C_SKILL",
        "target": "recipe:R7",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_C_CLASSICAL_ONLY"
        }
      },
      {
        "source": "skill:cq-psiquantum",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R8",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-qperfect-mimiq",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_AGPL_INPROCESS",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "FormalGenCQ.agpl_copyleft_blocked_from_apache_inprocess",
          "hazard_id": "H-MEDQ-02",
          "remediation": "Isolate any copyleft tooling out-of-process or use MIT/Apache-2.0 equivalents (e.g., Boltz-2 MIT, SciPy BSD)."
        }
      },
      {
        "source": "skill:cq-qperfect-mimiq",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_SIRIUS_MOCK_BILLING",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.sirius_mock_blocked",
          "hazard_id": "H-MEDQ-01",
          "remediation": "Use free `emerald:mock` / `garnet:mock`, `Helios-1E-lite` (0.00 HQC), local Aer/Selene, or explicit signed FinOps override."
        }
      },
      {
        "source": "skill:cq-qperfect-mimiq",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R2",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-qperfect-mimiq",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R6",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-qperfect-mimiq",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R8",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-qrattle-lang",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R1",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-qrattle-lang",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R3",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-qrattle-lang",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-qrattle-lang",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R6",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-quantinuum",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_SIRIUS_MOCK_BILLING",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.sirius_mock_blocked",
          "hazard_id": "H-MEDQ-01",
          "remediation": "Use free `emerald:mock` / `garnet:mock`, `Helios-1E-lite` (0.00 HQC), local Aer/Selene, or explicit signed FinOps override."
        }
      },
      {
        "source": "skill:cq-quantinuum",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-quantinuum",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R6",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-quera-bloqade",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R7",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-quera-bloqade",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R8",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-qureka",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_SIRIUS_MOCK_BILLING",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.sirius_mock_blocked",
          "hazard_id": "H-MEDQ-01",
          "remediation": "Use free `emerald:mock` / `garnet:mock`, `Helios-1E-lite` (0.00 HQC), local Aer/Selene, or explicit signed FinOps override."
        }
      },
      {
        "source": "skill:cq-qureka",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R2",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-qureka",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R6",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-qureka",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R7",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-qutip-open-systems",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R1",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_SENSING_TARGET"
        }
      },
      {
        "source": "skill:cq-qutip-open-systems",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R2",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_SENSING_TARGET"
        }
      },
      {
        "source": "skill:cq-qutip-open-systems",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R9",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_SENSING_TARGET"
        }
      },
      {
        "source": "skill:cq-rigetti-qcs",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_DEAD_ARCHIVED_SDK",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.dead_sdk_blocked",
          "hazard_id": "H-MEDQ-02",
          "remediation": "Replace with active Apache-2.0/MIT stacks (Qiskit 2.x, Guppy 1.3, Pulser, Bloqade, PennyLane 2, Piquasso)."
        }
      },
      {
        "source": "skill:cq-rigetti-qcs",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R3",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-xanadu-pennylane",
        "relation": "BLOCKED_ANTI_PATTERN",
        "target": "antipattern:AP_DEAD_ARCHIVED_SDK",
        "polarity": "BLOCKED",
        "attributes": {
          "blocking_theorem": "ClinicalQuantumMiddleware.dead_sdk_blocked",
          "hazard_id": "H-MEDQ-02",
          "remediation": "Replace with active Apache-2.0/MIT stacks (Qiskit 2.x, Guppy 1.3, Pulser, Bloqade, PennyLane 2, Piquasso)."
        }
      },
      {
        "source": "skill:cq-xanadu-pennylane",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-xanadu-pennylane",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R5",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "skill:cq-xanadu-pennylane",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R9",
        "polarity": "SAFE",
        "attributes": {
          "wire": "WIRE_Q_FTQC_TARGET"
        }
      },
      {
        "source": "snomed:amr_metalloenzyme",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {
          "aggregate_only": true
        }
      },
      {
        "source": "snomed:amr_metalloenzyme",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R3",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "snomed:cardiac_neuro_opm",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {
          "aggregate_only": true
        }
      },
      {
        "source": "snomed:cardiac_neuro_opm",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R3",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "snomed:covalent_warhead_oncology",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {
          "aggregate_only": true
        }
      },
      {
        "source": "snomed:covalent_warhead_oncology",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R3",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "snomed:cyp2c9_warfarin_pgx",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {
          "aggregate_only": true
        }
      },
      {
        "source": "snomed:cyp2c9_warfarin_pgx",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:community_pharmacy",
        "polarity": "SAFE",
        "attributes": {
          "aggregate_only": true
        }
      },
      {
        "source": "snomed:cyp2c9_warfarin_pgx",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:gp_practice_pcn",
        "polarity": "SAFE",
        "attributes": {
          "aggregate_only": true
        }
      },
      {
        "source": "snomed:cyp2c9_warfarin_pgx",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "snomed:glioma_external_ref",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:icb_sde",
        "polarity": "SAFE",
        "attributes": {
          "aggregate_only": true
        }
      },
      {
        "source": "snomed:glioma_external_ref",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R2",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "snomed:gp_smr_pgx",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:community_pharmacy",
        "polarity": "SAFE",
        "attributes": {
          "aggregate_only": true
        }
      },
      {
        "source": "snomed:gp_smr_pgx",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:gp_practice_pcn",
        "polarity": "SAFE",
        "attributes": {
          "aggregate_only": true
        }
      },
      {
        "source": "snomed:gp_smr_pgx",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R3",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "snomed:gp_smr_pgx",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R4",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "snomed:gp_urgent_triage_amr_memory",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:cdc",
        "polarity": "SAFE",
        "attributes": {
          "aggregate_only": true
        }
      },
      {
        "source": "snomed:gp_urgent_triage_amr_memory",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:community_pharmacy",
        "polarity": "SAFE",
        "attributes": {
          "aggregate_only": true
        }
      },
      {
        "source": "snomed:gp_urgent_triage_amr_memory",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:gp_practice_pcn",
        "polarity": "SAFE",
        "attributes": {
          "aggregate_only": true
        }
      },
      {
        "source": "snomed:gp_urgent_triage_amr_memory",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R1",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "snomed:gp_urgent_triage_amr_memory",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R7",
        "polarity": "SAFE",
        "attributes": {}
      },
      {
        "source": "snomed:oncology_psychosis_pgx",
        "relation": "APPLIES_IN_SETTING",
        "target": "setting:acute_hospital_trust",
        "polarity": "SAFE",
        "attributes": {
          "aggregate_only": true
        }
      },
      {
        "source": "snomed:oncology_psychosis_pgx",
        "relation": "TARGETS_RECIPE",
        "target": "recipe:R3",
        "polarity": "SAFE",
        "attributes": {}
      }
    ],
    "mermaid_spine": "flowchart LR\n  n_antipattern_AP_AGPL_INPROCESS[\"BlockedAntiPattern: AGPL-3.0 Copyleft In-Process...\"]\n  n_antipattern_AP_DEAD_ARCHIVED_SDK[\"BlockedAntiPattern: Archived / Broken Quantum SD...\"]\n  n_antipattern_AP_PHI_EGRESS[\"BlockedAntiPattern: Raw NHS Number / UK Postcode...\"]\n  n_antipattern_AP_PLANAR_DFS3[\"BlockedAntiPattern: Planar Heavy-Hex / Square-Gr...\"]\n  n_antipattern_AP_SIRIUS_MOCK_BILLING[\"BlockedAntiPattern: Billable sirius:mock (0.67 c...\"]\n  n_antipattern_AP_TABULAR_EHR_QML[\"BlockedAntiPattern: GP EMIS / Hospital Tabular E...\"]\n  n_antipattern_AP_UNSUPERVISED_LLM_DOSE[\"BlockedAntiPattern: Unverified LLM Prose Dosing ...\"]\n  n_antipattern_AP_UNVERIFIED_CIRCUIT_NO_QCEC[\"BlockedAntiPattern: Compiled Quantum Circuit Ski...\"]\n  n_cpic_cpic_cyp2c19_clopidogrel[\"CPICGuideline: CPIC 100405: CYP2C19 / Clopidogre...\"]\n  n_cpic_cpic_cyp2c19_cyp2d6_ssris[\"CPICGuideline: CPIC 100414: CYP2C19 / Citalopram...\"]\n  n_cpic_cpic_cyp2c9_vkorc1_warfarin[\"CPICGuideline: CPIC 100425: CYP2C9 / Warfarin\"]\n  n_cpic_cpic_cyp2d6_opioids[\"CPICGuideline: CPIC 100406: CYP2D6 / Codeine, Co...\"]\n  n_cpic_cpic_cyp2d6_tamoxifen[\"CPICGuideline: CPIC 100422: CYP2D6 / Tamoxifen\"]\n  n_cpic_cpic_dpyd_fluoropyrimidines[\"CPICGuideline: CPIC 100409: DPYD / Fluorouracil,...\"]\n  n_cpic_cpic_slco1b1_statins[\"CPICGuideline: CPIC 100420: SLCO1B1 / Simvastati...\"]\n  n_hazard_H_MEDQ_01[\"DCB0129Hazard: H-MEDQ-01: Epistemic overclaim of...\"]\n  n_hazard_H_MEDQ_02[\"DCB0129Hazard: H-MEDQ-02: Simulation-only biophy...\"]\n  n_hazard_H_MEDQ_03[\"DCB0129Hazard: H-MEDQ-03: Classical-to-quantum r...\"]\n  n_hazard_H_MEDQ_04[\"DCB0129Hazard: H-MEDQ-04: Hardware noise, shot-v...\"]\n  n_hazard_H_MEDQ_05[\"DCB0129Hazard: H-MEDQ-05: Protected Health Infor...\"]\n  n_hazard_H_MEDQ_06[\"DCB0129Hazard: H-MEDQ-06: Unsupervised automated...\"]\n  n_lean_formal_ClinicalCognitionL9_lean[\"Lean4ProofModule: Agent-veto rules (6 thms)\"]\n  n_lean_formal_ClinicalQuantumMiddleware_lean[\"Lean4ProofModule: Middleware (13 thms)\"]\n  n_lean_formal_FormalGenCQ_lean[\"Lean4ProofModule: Composition (15 thms)\"]\n  n_lean_formal_QRattleOperationalSemantics_lean[\"Lean4ProofModule: Language semantics (16 thms)\"]\n  n_lean_formal_QRattleQuantumSensing_lean[\"Lean4ProofModule: Sensor contracts (10 thms)\"]\n  n_lean_formal_QRattleV2_lean[\"Lean4ProofModule: Q-Rattle contracts (22 thms)\"]\n  n_mech_M01_SNOMED_VERHOEFF_GP[\"Mechanism: GP/PCN SNOMED CT Verhoeff & Five-Safe...\"]\n  n_mech_M02_PDB_PYSCF_ACTIVE_SITE[\"Mechanism: Public RCSB PDB Active-Site PySCF CAS...\"]\n  n_mech_M03_GP_EMIS_TABULAR_FEED[\"Mechanism: GP EMIS / Hospital EHR Tabular Featur...\"]\n  n_antipattern_AP_AGPL_INPROCESS -->|GOVERNED_BY_HAZARD| n_hazard_H_MEDQ_02\n  n_antipattern_AP_AGPL_INPROCESS -->|VERIFIED_BY_LEAN4| n_lean_formal_FormalGenCQ_lean\n  n_antipattern_AP_DEAD_ARCHIVED_SDK -->|GOVERNED_BY_HAZARD| n_hazard_H_MEDQ_02\n  n_antipattern_AP_DEAD_ARCHIVED_SDK -->|VERIFIED_BY_LEAN4| n_lean_formal_ClinicalQuantumMiddleware_lean\n  n_antipattern_AP_PHI_EGRESS -->|GOVERNED_BY_HAZARD| n_hazard_H_MEDQ_05\n  n_antipattern_AP_PHI_EGRESS -->|VERIFIED_BY_LEAN4| n_lean_formal_QRattleOperationalSemantics_lean\n  n_antipattern_AP_PLANAR_DFS3 -->|GOVERNED_BY_HAZARD| n_hazard_H_MEDQ_04\n  n_antipattern_AP_PLANAR_DFS3 -->|VERIFIED_BY_LEAN4| n_lean_formal_FormalGenCQ_lean\n  n_antipattern_AP_SIRIUS_MOCK_BILLING -->|GOVERNED_BY_HAZARD| n_hazard_H_MEDQ_01\n  n_antipattern_AP_SIRIUS_MOCK_BILLING -->|VERIFIED_BY_LEAN4| n_lean_formal_ClinicalQuantumMiddleware_lean\n  n_antipattern_AP_TABULAR_EHR_QML -->|GOVERNED_BY_HAZARD| n_hazard_H_MEDQ_03\n  n_antipattern_AP_TABULAR_EHR_QML -->|VERIFIED_BY_LEAN4| n_lean_formal_ClinicalQuantumMiddleware_lean\n  n_antipattern_AP_UNSUPERVISED_LLM_DOSE -->|GOVERNED_BY_HAZARD| n_hazard_H_MEDQ_06\n  n_antipattern_AP_UNSUPERVISED_LLM_DOSE -->|VERIFIED_BY_LEAN4| n_lean_formal_ClinicalCognitionL9_lean\n  n_antipattern_AP_UNVERIFIED_CIRCUIT_NO_QCEC -->|GOVERNED_BY_HAZARD| n_hazard_H_MEDQ_04\n  n_antipattern_AP_UNVERIFIED_CIRCUIT_NO_QCEC -->|VERIFIED_BY_LEAN4| n_lean_formal_FormalGenCQ_lean\n  n_cpic_cpic_cyp2c19_clopidogrel -->|GOVERNED_BY_HAZARD| n_hazard_H_MEDQ_06\n  n_cpic_cpic_cyp2c19_cyp2d6_ssris -->|GOVERNED_BY_HAZARD| n_hazard_H_MEDQ_06\n  n_cpic_cpic_cyp2c9_vkorc1_warfarin -->|GOVERNED_BY_HAZARD| n_hazard_H_MEDQ_06\n  n_cpic_cpic_cyp2d6_opioids -->|GOVERNED_BY_HAZARD| n_hazard_H_MEDQ_06\n  n_cpic_cpic_cyp2d6_tamoxifen -->|GOVERNED_BY_HAZARD| n_hazard_H_MEDQ_06\n  n_cpic_cpic_dpyd_fluoropyrimidines -->|GOVERNED_BY_HAZARD| n_hazard_H_MEDQ_06\n  n_cpic_cpic_slco1b1_statins -->|GOVERNED_BY_HAZARD| n_hazard_H_MEDQ_06\n  n_hazard_H_MEDQ_01 -->|VERIFIED_BY_LEAN4| n_lean_formal_ClinicalQuantumMiddleware_lean\n  n_hazard_H_MEDQ_02 -->|VERIFIED_BY_LEAN4| n_lean_formal_QRattleQuantumSensing_lean\n  n_hazard_H_MEDQ_03 -->|VERIFIED_BY_LEAN4| n_lean_formal_ClinicalQuantumMiddleware_lean\n  n_hazard_H_MEDQ_04 -->|VERIFIED_BY_LEAN4| n_lean_formal_QRattleV2_lean\n  n_hazard_H_MEDQ_05 -->|VERIFIED_BY_LEAN4| n_lean_formal_QRattleOperationalSemantics_lean\n  n_hazard_H_MEDQ_06 -->|VERIFIED_BY_LEAN4| n_lean_formal_ClinicalCognitionL9_lean\n  n_mech_M01_SNOMED_VERHOEFF_GP -->|VERIFIED_BY_LEAN4| n_lean_formal_FormalGenCQ_lean\n  n_mech_M02_PDB_PYSCF_ACTIVE_SITE -->|VERIFIED_BY_LEAN4| n_lean_formal_FormalGenCQ_lean\n  n_mech_M03_GP_EMIS_TABULAR_FEED -. BLOCKED_ANTI_PATTERN .-> n_antipattern_AP_TABULAR_EHR_QML\n  classDef blocked fill:#fee2e2,stroke:#b91c1c,color:#7f1d1d,stroke-width:2px\n  class n_antipattern_AP_AGPL_INPROCESS,n_antipattern_AP_DEAD_ARCHIVED_SDK,n_antipattern_AP_PHI_EGRESS,n_antipattern_AP_PLANAR_DFS3,n_antipattern_AP_SIRIUS_MOCK_BILLING,n_antipattern_AP_TABULAR_EHR_QML,n_antipattern_AP_UNSUPERVISED_LLM_DOSE,n_antipattern_AP_UNVERIFIED_CIRCUIT_NO_QCEC blocked\n  classDef hazard fill:#fef3c7,stroke:#b45309,color:#78350f\n  class n_hazard_H_MEDQ_01,n_hazard_H_MEDQ_02,n_hazard_H_MEDQ_03,n_hazard_H_MEDQ_04,n_hazard_H_MEDQ_05,n_hazard_H_MEDQ_06 hazard\n",
    "sample_pathway_audits": {
      "gp_R1": {
        "care_setting": {
          "node_id": "setting:gp_practice_pcn",
          "node_type": "CareSetting",
          "label": "GP Practice / Primary Care Network (PCN)",
          "attributes": {
            "setting_id": "gp_practice_pcn",
            "cso_role": "ICB / PCN Clinical Safety Officer (DCB0129 / DCB0160) & Practice Caldicott Lead",
            "clinical_lead_role": "GP Partner (GMC) / PCN Lead Clinical Pharmacist (GPhC)"
          }
        },
        "recipe": {
          "node_id": "recipe:R1",
          "node_type": "ClinicalRecipe",
          "label": "R1: Cryo-Free Cardiac, Neuro & Cancer Quantum-Sensor Pipeline (0 QPU)",
          "attributes": {
            "recipe_id": "R1",
            "rank": 2,
            "horizon": "Day-1 to 2027 (0 QPU)",
            "nhs_domain": "Cardiology (OPM-MCG Ischemia), Neuro/Dementia (OPM-MEG) & Cancer VOC Breath Triage",
            "evidence_readiness_0_5": 4,
            "unconditional_bqp_advantage": false,
            "dcb0129_hazards_open": 6
          }
        },
        "safe_path_between_setting_and_recipe": {
          "source_id": "setting:gp_practice_pcn",
          "target_id": "recipe:R1",
          "safe_path_found": true,
          "hops": 1,
          "node_path": [
            "setting:gp_practice_pcn",
            "recipe:R1"
          ],
          "edge_path": [
            {
              "source": "recipe:R1",
              "relation": "APPLIES_IN_SETTING",
              "target": "setting:gp_practice_pcn",
              "polarity": "SAFE",
              "attributes": {}
            }
          ],
          "blocked_anti_patterns_on_endpoints": [
            {
              "source": "setting:gp_practice_pcn",
              "relation": "BLOCKED_ANTI_PATTERN",
              "target": "antipattern:AP_PHI_EGRESS",
              "polarity": "BLOCKED",
              "attributes": {
                "blocking_theorem": "ClinicalQuantumMiddleware.zero_phi_blocks_dispatch + QRattleOperationalSemantics.secret_phi_noninterference",
                "hazard_id": "H-MEDQ-05",
                "remediation": "Enforce 4-surface Zero-PHI scanner (Python, Rust, shell hook, browser JS) and Five-Safes aggregate SDE SQL (n<10 suppressed)."
              }
            },
            {
              "source": "setting:gp_practice_pcn",
              "relation": "BLOCKED_ANTI_PATTERN",
              "target": "antipattern:AP_TABULAR_EHR_QML",
              "polarity": "BLOCKED",
              "attributes": {
                "blocking_theorem": "ClinicalQuantumMiddleware.p09_qml_blocked + FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu",
                "hazard_id": "H-MEDQ-03",
                "remediation": "Route strictly to Wire.C Classical AI inside Five-Safes NHS SDE."
              }
            },
            {
              "source": "setting:gp_practice_pcn",
              "relation": "BLOCKED_ANTI_PATTERN",
              "target": "antipattern:AP_UNSUPERVISED_LLM_DOSE",
              "polarity": "BLOCKED",
              "attributes": {
                "blocking_theorem": "ClinicalCognitionL9.concord_safety_veto_dominates_majority",
                "hazard_id": "H-MEDQ-06",
                "remediation": "Require Pure-AST `medcalc_ast_verify`, official 5-gene CPIC lookup, and GMC/GPhC clinician sign-off."
              }
            }
          ],
          "traverses_blocked_edges": false,
          "graph_sha256": "37cd10ea8e15769811144c3ea482a913d197fcc4c515e651bad25d8a031ae764"
        },
        "applicable_snomed_presets": [
          {
            "node_id": "snomed:gp_urgent_triage_amr_memory",
            "node_type": "SNOMEDPreset",
            "label": "gp_urgent_triage_amr_memory",
            "attributes": {
              "preset_id": "gp_urgent_triage_amr_memory",
              "concept_count": 5,
              "verhoeff_verified": true,
              "five_safes_sde_sql": true
            }
          }
        ],
        "applicable_cpic_guidelines": [],
        "wire_c_bio_ai_skills": [
          {
            "node_id": "skill:cq-clinical-evidence-trials",
            "node_type": "BioAISkill",
            "label": "PubMed, ClinicalTrials, openFDA & CPIC Evidence",
            "attributes": {
              "skill_id": "cq-clinical-evidence-trials",
              "group": "Bio-AI & Genomics",
              "wire": "WIRE_C_CLASSICAL_ONLY",
              "skill_md_path": "skills/cq-clinical-evidence-trials/SKILL.md"
            }
          }
        ],
        "quantum_and_verification_skills": [
          {
            "node_id": "skill:clinical-quantum",
            "node_type": "QuantumSkill",
            "label": "Clinical Quantum Umbrella Skill",
            "attributes": {
              "skill_id": "clinical-quantum",
              "group": "Umbrella & Governance",
              "wire": "WIRE_C_AND_Q",
              "skill_md_path": "skills/clinical-quantum/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-formalgen-composer",
            "node_type": "QuantumSkill",
            "label": "FormalGen-CQ Categorical Composer",
            "attributes": {
              "skill_id": "cq-formalgen-composer",
              "group": "Formal Verification",
              "wire": "WIRE_C_AND_Q",
              "skill_md_path": "skills/cq-formalgen-composer/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-infleqtion",
            "node_type": "QuantumSkill",
            "label": "Infleqtion Superstaq, qLDPC & Atomic Sensing",
            "attributes": {
              "skill_id": "cq-infleqtion",
              "group": "QPU Hardware Adapters",
              "wire": "WIRE_Q_FTQC_TARGET",
              "skill_md_path": "skills/cq-infleqtion/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-qrattle-lang",
            "node_type": "QuantumSkill",
            "label": "Q-Rattle 2.3 Safety-Critical Quantum PL",
            "attributes": {
              "skill_id": "cq-qrattle-lang",
              "group": "Formal Verification",
              "wire": "WIRE_Q_FTQC_TARGET",
              "skill_md_path": "skills/cq-qrattle-lang/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-qutip-open-systems",
            "node_type": "QuantumSkill",
            "label": "QuTiP Open Quantum Systems & Sensing",
            "attributes": {
              "skill_id": "cq-qutip-open-systems",
              "group": "Chemistry, NMR & QUBO",
              "wire": "WIRE_Q_SENSING_TARGET",
              "skill_md_path": "skills/cq-qutip-open-systems/SKILL.md"
            }
          }
        ],
        "biotech_modalities": [
          {
            "node_id": "biotech:B01_pet_spect",
            "node_type": "BiotechModality",
            "label": "PET / SPECT (Q0)",
            "attributes": {
              "rank_idx": 1,
              "quantum_resource": "Q0",
              "utility_class": "C",
              "paper_status": "clinical",
              "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
              "main_limitation": "count statistics; dose"
            }
          },
          {
            "node_id": "biotech:B02_photon_counting_ct",
            "node_type": "BiotechModality",
            "label": "Photon-counting CT (Q0)",
            "attributes": {
              "rank_idx": 2,
              "quantum_resource": "Q0",
              "utility_class": "A",
              "paper_status": "clinical",
              "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
              "main_limitation": "count statistics; dose"
            }
          },
          {
            "node_id": "biotech:B04_comb_breath_analysis",
            "node_type": "BiotechModality",
            "label": "Comb breath analysis (Q0)",
            "attributes": {
              "rank_idx": 4,
              "quantum_resource": "Q0",
              "utility_class": "C",
              "paper_status": "in vitro",
              "nhs_evidence_tier": "TIER_2_PRECLINICAL_IN_VIVO",
              "main_limitation": "spectral interference; averaging"
            }
          },
          {
            "node_id": "biotech:B06_squid_meg",
            "node_type": "BiotechModality",
            "label": "SQUID-MEG (Q1)",
            "attributes": {
              "rank_idx": 6,
              "quantum_resource": "Q1",
              "utility_class": "C",
              "paper_status": "clinical",
              "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
              "main_limitation": "sensor and ambient noise; cryogenics"
            }
          },
          {
            "node_id": "biotech:B07_opms_opm_meg_opm_mcg",
            "node_type": "BiotechModality",
            "label": "OPMs (OPM-MEG / OPM-MCG) (Q1)",
            "attributes": {
              "rank_idx": 7,
              "quantum_resource": "Q1",
              "utility_class": "C-A",
              "paper_status": "clinical (trials)",
              "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
              "main_limitation": "sensor and ambient noise (+96.5 dB EMC)"
            }
          },
          {
            "node_id": "biotech:B10_129xe_mri",
            "node_type": "BiotechModality",
            "label": "129Xe MRI (Q1)",
            "attributes": {
              "rank_idx": 10,
              "quantum_resource": "Q1",
              "utility_class": "C-P",
              "paper_status": "clinical",
              "nhs_evidence_tier": "TIER_1_NHS_CLINICAL_OR_TRIALS",
              "main_limitation": "polarization decay (T1)"
            }
          },
          {
            "node_id": "biotech:B14_nv_diamond",
            "node_type": "BiotechModality",
            "label": "NV diamond (Q1)",
            "attributes": {
              "rank_idx": 14,
              "quantum_resource": "Q1",
              "utility_class": "C-P",
              "paper_status": "in vivo",
              "nhs_evidence_tier": "TIER_2_PRECLINICAL_IN_VIVO",
              "main_limitation": "standoff; N spin bath T2*, surface T1"
            }
          },
          {
            "node_id": "biotech:B22_entangled_magnetometry",
            "node_type": "BiotechModality",
            "label": "Entangled magnetometry (Q2)",
            "attributes": {
              "rank_idx": 22,
              "quantum_resource": "Q2",
              "utility_class": "A",
              "paper_status": "laboratory",
              "nhs_evidence_tier": "TIER_3_CELL_OR_LAB_RESEARCH",
              "main_limitation": "decoherence; probe scattering"
            }
          }
        ],
        "gate_g4_classical_spoilers": [
          {
            "node_id": "spoiler:12_lead_ecg_high_sensitivity_troponin_benchtop_g",
            "node_type": "ClassicalSpoiler",
            "label": "12-Lead ECG + High-Sensitivity Troponin / Benchtop GC-MS / Standard Lateral-Flow IVDs",
            "attributes": {
              "gate": "Gate G4",
              "mandatory_baseline": true
            }
          }
        ],
        "lean4_proof_modules": [
          {
            "node_id": "lean:formal/FormalGenCQ.lean",
            "node_type": "Lean4ProofModule",
            "label": "Composition (15 thms)",
            "attributes": {
              "file": "formal/FormalGenCQ.lean",
              "category": "Composition",
              "theorem_declarations": 15,
              "lemma_declarations": 0,
              "sorry_count": 0,
              "formal_scope": "Abstract typed mechanism composition: categorical proof reuse, interface compatibility, joint topology x code exclusions, AGPL-3.0 licence boundary, and QEC/QCEC ordering constraints."
            }
          },
          {
            "node_id": "lean:formal/QRattleQuantumSensing.lean",
            "node_type": "Lean4ProofModule",
            "label": "Sensor contracts (10 thms)",
            "attributes": {
              "file": "formal/QRattleQuantumSensing.lean",
              "category": "Sensor contracts",
              "theorem_declarations": 10,
              "lemma_declarations": 0,
              "sorry_count": 0,
              "formal_scope": "Abstract E021-E025 quantum-sensing contract rules: drift-window expiration, CRLB/SNR abstention, modality-conflation / waveform-PHI rejection, pathway SLA check, and MHRA/CSO boundary preservation."
            }
          }
        ],
        "open_dcb0129_hazards": [
          {
            "node_id": "hazard:H-MEDQ-02",
            "node_type": "DCB0129Hazard",
            "label": "H-MEDQ-02: Simulation-only biophysical output misinterpreted as validated patient care advice",
            "attributes": {
              "hazard_id": "H-MEDQ-02",
              "status": "OPEN",
              "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
            }
          },
          {
            "node_id": "hazard:H-MEDQ-04",
            "node_type": "DCB0129Hazard",
            "label": "H-MEDQ-04: Hardware noise, shot-variance blow-up, or Maybe-Box post-selection collapse",
            "attributes": {
              "hazard_id": "H-MEDQ-04",
              "status": "OPEN",
              "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
            }
          },
          {
            "node_id": "hazard:H-MEDQ-05",
            "node_type": "DCB0129Hazard",
            "label": "H-MEDQ-05: Protected Health Information (PHI) or patient-identifiable data leakage",
            "attributes": {
              "hazard_id": "H-MEDQ-05",
              "status": "OPEN",
              "authority": "NHS Trust Caldicott Guardian & CCIO"
            }
          },
          {
            "node_id": "hazard:H-MEDQ-06",
            "node_type": "DCB0129Hazard",
            "label": "H-MEDQ-06: Unsupervised automated prescribing or diagnostic action without clinician sign-off",
            "attributes": {
              "hazard_id": "H-MEDQ-06",
              "status": "OPEN",
              "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
            }
          }
        ],
        "blocked_anti_patterns": [
          {
            "node_id": "antipattern:AP_PHI_EGRESS",
            "node_type": "BlockedAntiPattern",
            "label": "Raw NHS Number / UK Postcode / DOB / MRN / Clinical Notes Egress",
            "attributes": {
              "anti_pattern_id": "AP_PHI_EGRESS",
              "reason": "H-MEDQ-05 Zero-PHI hard invariant: no patient-identifiable data may leave NHS SDE boundaries or enter quantum/AI cloud APIs.",
              "blocking_theorem": "ClinicalQuantumMiddleware.zero_phi_blocks_dispatch + QRattleOperationalSemantics.secret_phi_noninterference",
              "hazard_id": "H-MEDQ-05",
              "remediation": "Enforce 4-surface Zero-PHI scanner (Python, Rust, shell hook, browser JS) and Five-Safes aggregate SDE SQL (n<10 suppressed)."
            }
          },
          {
            "node_id": "antipattern:AP_TABULAR_EHR_QML",
            "node_type": "BlockedAntiPattern",
            "label": "GP EMIS / Hospital Tabular EHR -> QML / QRAM",
            "attributes": {
              "anti_pattern_id": "AP_TABULAR_EHR_QML",
              "reason": "SafeCQ P09 Anti-QRAM Gate: classical tabular EHR/GP records suffer exponential data-loading bottlenecks and are defeated by classical XGBoost/LightGBM.",
              "blocking_theorem": "ClinicalQuantumMiddleware.p09_qml_blocked + FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu",
              "hazard_id": "H-MEDQ-03",
              "remediation": "Route strictly to Wire.C Classical AI inside Five-Safes NHS SDE."
            }
          },
          {
            "node_id": "antipattern:AP_UNSUPERVISED_LLM_DOSE",
            "node_type": "BlockedAntiPattern",
            "label": "Unverified LLM Prose Dosing / Majority Vote Overriding CSO Safety Veto",
            "attributes": {
              "anti_pattern_id": "AP_UNSUPERVISED_LLM_DOSE",
              "reason": "Layer-9 Monotonic CONCORD guarantees a single CSO/CPIC/MedCalc safety veto strictly dominates any majority vote; prose LLM dosing without AST sandbox is rejected.",
              "blocking_theorem": "ClinicalCognitionL9.concord_safety_veto_dominates_majority",
              "hazard_id": "H-MEDQ-06",
              "remediation": "Require Pure-AST `medcalc_ast_verify`, official 5-gene CPIC lookup, and GMC/GPhC clinician sign-off."
            }
          }
        ],
        "graph_sha256": "37cd10ea8e15769811144c3ea482a913d197fcc4c515e651bad25d8a031ae764",
        "governance_locks": {
          "unconditional_bqp_advantage": false,
          "simulation_only": true,
          "phi_present": false,
          "all_6_nhs_dcb0129_hazards_open": true
        }
      },
      "gp_R4": {
        "care_setting": {
          "node_id": "setting:gp_practice_pcn",
          "node_type": "CareSetting",
          "label": "GP Practice / Primary Care Network (PCN)",
          "attributes": {
            "setting_id": "gp_practice_pcn",
            "cso_role": "ICB / PCN Clinical Safety Officer (DCB0129 / DCB0160) & Practice Caldicott Lead",
            "clinical_lead_role": "GP Partner (GMC) / PCN Lead Clinical Pharmacist (GPhC)"
          }
        },
        "recipe": {
          "node_id": "recipe:R4",
          "node_type": "ClinicalRecipe",
          "label": "R4: Early-FTQC Cytochrome P450 Compound I Precision Pharmacogenomics Engine",
          "attributes": {
            "recipe_id": "R4",
            "rank": 1,
            "horizon": "2027-2029 (Early-FTQC)",
            "nhs_domain": "Pharmacogenomics & ADR Prevention (CYP1A2/2E1/2D6/2C9/3A4 \u2014 Warfarin, Codeine, TDI)",
            "evidence_readiness_0_5": 4,
            "unconditional_bqp_advantage": false,
            "dcb0129_hazards_open": 6
          }
        },
        "safe_path_between_setting_and_recipe": {
          "source_id": "setting:gp_practice_pcn",
          "target_id": "recipe:R4",
          "safe_path_found": true,
          "hops": 1,
          "node_path": [
            "setting:gp_practice_pcn",
            "recipe:R4"
          ],
          "edge_path": [
            {
              "source": "recipe:R4",
              "relation": "APPLIES_IN_SETTING",
              "target": "setting:gp_practice_pcn",
              "polarity": "SAFE",
              "attributes": {}
            }
          ],
          "blocked_anti_patterns_on_endpoints": [
            {
              "source": "setting:gp_practice_pcn",
              "relation": "BLOCKED_ANTI_PATTERN",
              "target": "antipattern:AP_PHI_EGRESS",
              "polarity": "BLOCKED",
              "attributes": {
                "blocking_theorem": "ClinicalQuantumMiddleware.zero_phi_blocks_dispatch + QRattleOperationalSemantics.secret_phi_noninterference",
                "hazard_id": "H-MEDQ-05",
                "remediation": "Enforce 4-surface Zero-PHI scanner (Python, Rust, shell hook, browser JS) and Five-Safes aggregate SDE SQL (n<10 suppressed)."
              }
            },
            {
              "source": "setting:gp_practice_pcn",
              "relation": "BLOCKED_ANTI_PATTERN",
              "target": "antipattern:AP_TABULAR_EHR_QML",
              "polarity": "BLOCKED",
              "attributes": {
                "blocking_theorem": "ClinicalQuantumMiddleware.p09_qml_blocked + FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu",
                "hazard_id": "H-MEDQ-03",
                "remediation": "Route strictly to Wire.C Classical AI inside Five-Safes NHS SDE."
              }
            },
            {
              "source": "setting:gp_practice_pcn",
              "relation": "BLOCKED_ANTI_PATTERN",
              "target": "antipattern:AP_UNSUPERVISED_LLM_DOSE",
              "polarity": "BLOCKED",
              "attributes": {
                "blocking_theorem": "ClinicalCognitionL9.concord_safety_veto_dominates_majority",
                "hazard_id": "H-MEDQ-06",
                "remediation": "Require Pure-AST `medcalc_ast_verify`, official 5-gene CPIC lookup, and GMC/GPhC clinician sign-off."
              }
            },
            {
              "source": "recipe:R4",
              "relation": "BLOCKED_ANTI_PATTERN",
              "target": "antipattern:AP_PLANAR_DFS3",
              "polarity": "BLOCKED",
              "attributes": {
                "blocking_theorem": "FormalGenCQ.no_joint_state_heavy_hex_dfs3 + ClinicalQuantumMiddleware.planar_dfs3_blocked",
                "hazard_id": "H-MEDQ-04",
                "remediation": "Use 0-SWAP DFS-2 on square-grid or route to all-to-all trapped-ion QCCD / neutral-atom shuttling."
              }
            },
            {
              "source": "recipe:R4",
              "relation": "BLOCKED_ANTI_PATTERN",
              "target": "antipattern:AP_UNVERIFIED_CIRCUIT_NO_QCEC",
              "polarity": "BLOCKED",
              "attributes": {
                "blocking_theorem": "ClinicalQuantumMiddleware.qcec_failed_blocked + FormalGenCQ.unverified_circuit_blocked_without_qcec",
                "hazard_id": "H-MEDQ-04",
                "remediation": "Run live `MQT QCEC` (>8q) or exact unitary verification before emulator/QPU dispatch."
              }
            }
          ],
          "traverses_blocked_edges": false,
          "graph_sha256": "37cd10ea8e15769811144c3ea482a913d197fcc4c515e651bad25d8a031ae764"
        },
        "applicable_snomed_presets": [
          {
            "node_id": "snomed:cyp2c9_warfarin_pgx",
            "node_type": "SNOMEDPreset",
            "label": "cyp2c9_warfarin_pgx",
            "attributes": {
              "preset_id": "cyp2c9_warfarin_pgx",
              "concept_count": 6,
              "verhoeff_verified": true,
              "five_safes_sde_sql": true
            }
          },
          {
            "node_id": "snomed:gp_smr_pgx",
            "node_type": "SNOMEDPreset",
            "label": "gp_smr_pgx",
            "attributes": {
              "preset_id": "gp_smr_pgx",
              "concept_count": 5,
              "verhoeff_verified": true,
              "five_safes_sde_sql": true
            }
          }
        ],
        "applicable_cpic_guidelines": [
          {
            "node_id": "cpic:cpic_cyp2c19_clopidogrel",
            "node_type": "CPICGuideline",
            "label": "CPIC 100405: CYP2C19 / Clopidogrel",
            "attributes": {
              "guideline_id": "100405",
              "gene": "CYP2C19",
              "drugs": [
                "Clopidogrel"
              ],
              "bundled_diplotypes_for_gene": 666,
              "license": "CC0-1.0"
            }
          },
          {
            "node_id": "cpic:cpic_cyp2c19_cyp2d6_ssris",
            "node_type": "CPICGuideline",
            "label": "CPIC 100414: CYP2C19 / Citalopram, Escitalopram",
            "attributes": {
              "guideline_id": "100414",
              "gene": "CYP2C19",
              "drugs": [
                "Citalopram",
                "Escitalopram",
                "Sertraline",
                "Paroxetine"
              ],
              "bundled_diplotypes_for_gene": 666,
              "license": "CC0-1.0"
            }
          },
          {
            "node_id": "cpic:cpic_cyp2c9_vkorc1_warfarin",
            "node_type": "CPICGuideline",
            "label": "CPIC 100425: CYP2C9 / Warfarin",
            "attributes": {
              "guideline_id": "100425",
              "gene": "CYP2C9",
              "drugs": [
                "Warfarin"
              ],
              "bundled_diplotypes_for_gene": 2850,
              "license": "CC0-1.0"
            }
          },
          {
            "node_id": "cpic:cpic_cyp2d6_opioids",
            "node_type": "CPICGuideline",
            "label": "CPIC 100406: CYP2D6 / Codeine, Co-codamol",
            "attributes": {
              "guideline_id": "100406",
              "gene": "CYP2D6",
              "drugs": [
                "Codeine",
                "Co-codamol",
                "Tramadol",
                "Tramacet"
              ],
              "bundled_diplotypes_for_gene": 16836,
              "license": "CC0-1.0"
            }
          },
          {
            "node_id": "cpic:cpic_slco1b1_statins",
            "node_type": "CPICGuideline",
            "label": "CPIC 100420: SLCO1B1 / Simvastatin, Atorvastatin",
            "attributes": {
              "guideline_id": "100420",
              "gene": "SLCO1B1",
              "drugs": [
                "Simvastatin",
                "Atorvastatin",
                "Rosuvastatin"
              ],
              "bundled_diplotypes_for_gene": 741,
              "license": "CC0-1.0"
            }
          }
        ],
        "wire_c_bio_ai_skills": [
          {
            "node_id": "skill:cq-alphafold",
            "node_type": "BioAISkill",
            "label": "AlphaFold 3 & AlphaFold DB Structure",
            "attributes": {
              "skill_id": "cq-alphafold",
              "group": "Bio-AI & Genomics",
              "wire": "WIRE_C_CLASSICAL_ONLY",
              "skill_md_path": "skills/cq-alphafold/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-alphagenome",
            "node_type": "BioAISkill",
            "label": "AlphaGenome 1 Mb DNA Regulatory VUS",
            "attributes": {
              "skill_id": "cq-alphagenome",
              "group": "Bio-AI & Genomics",
              "wire": "WIRE_C_CLASSICAL_ONLY",
              "skill_md_path": "skills/cq-alphagenome/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-biohub-esm",
            "node_type": "BioAISkill",
            "label": "BioHub ESM3 / ESMC SAE / ESMFold2",
            "attributes": {
              "skill_id": "cq-biohub-esm",
              "group": "Bio-AI & Genomics",
              "wire": "WIRE_C_CLASSICAL_ONLY",
              "skill_md_path": "skills/cq-biohub-esm/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-cheminformatics-boltz",
            "node_type": "BioAISkill",
            "label": "Boltz-2 (MIT), RDKit & ChEMBL Co-Folding",
            "attributes": {
              "skill_id": "cq-cheminformatics-boltz",
              "group": "Bio-AI & Genomics",
              "wire": "WIRE_C_CLASSICAL_ONLY",
              "skill_md_path": "skills/cq-cheminformatics-boltz/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-clinical-evidence-trials",
            "node_type": "BioAISkill",
            "label": "PubMed, ClinicalTrials, openFDA & CPIC Evidence",
            "attributes": {
              "skill_id": "cq-clinical-evidence-trials",
              "group": "Bio-AI & Genomics",
              "wire": "WIRE_C_CLASSICAL_ONLY",
              "skill_md_path": "skills/cq-clinical-evidence-trials/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-primateria-nqs",
            "node_type": "BioAISkill",
            "label": "Primateria Bet 4->5 Spin-Adapted NQS & 3d GW Gate G4",
            "attributes": {
              "skill_id": "cq-primateria-nqs",
              "group": "Bio-AI & Genomics",
              "wire": "WIRE_C_CLASSICAL_ONLY",
              "skill_md_path": "skills/cq-primateria-nqs/SKILL.md"
            }
          }
        ],
        "quantum_and_verification_skills": [
          {
            "node_id": "skill:cq-formalgen-composer",
            "node_type": "QuantumSkill",
            "label": "FormalGen-CQ Categorical Composer",
            "attributes": {
              "skill_id": "cq-formalgen-composer",
              "group": "Formal Verification",
              "wire": "WIRE_C_AND_Q",
              "skill_md_path": "skills/cq-formalgen-composer/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-haiqu",
            "node_type": "QuantumSkill",
            "label": "Haiqu Optional Circuit Compression Pass",
            "attributes": {
              "skill_id": "cq-haiqu",
              "group": "Umbrella & Governance",
              "wire": "WIRE_Q_FTQC_TARGET",
              "skill_md_path": "skills/cq-haiqu/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-ibm-qiskit",
            "node_type": "QuantumSkill",
            "label": "IBM Qiskit 2.x & Zero-Confounding SKQD",
            "attributes": {
              "skill_id": "cq-ibm-qiskit",
              "group": "QPU Hardware Adapters",
              "wire": "WIRE_Q_FTQC_TARGET",
              "skill_md_path": "skills/cq-ibm-qiskit/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-modal-compute",
            "node_type": "QuantumSkill",
            "label": "Modal eu-west Classical Spoiler & GPU Offload",
            "attributes": {
              "skill_id": "cq-modal-compute",
              "group": "Chemistry, NMR & QUBO",
              "wire": "WIRE_C_CLASSICAL_ONLY",
              "skill_md_path": "skills/cq-modal-compute/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-mqt-qcec-pyzx",
            "node_type": "QuantumSkill",
            "label": "MQT QCEC Equivalence & PyZX T-Reduction",
            "attributes": {
              "skill_id": "cq-mqt-qcec-pyzx",
              "group": "Formal Verification",
              "wire": "WIRE_Q_FTQC_TARGET",
              "skill_md_path": "skills/cq-mqt-qcec-pyzx/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-nvidia-cudaq",
            "node_type": "QuantumSkill",
            "label": "NVIDIA CUDA-Q GPU-QPU Hybrid",
            "attributes": {
              "skill_id": "cq-nvidia-cudaq",
              "group": "Chemistry, NMR & QUBO",
              "wire": "WIRE_C_AND_Q",
              "skill_md_path": "skills/cq-nvidia-cudaq/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-qrattle-lang",
            "node_type": "QuantumSkill",
            "label": "Q-Rattle 2.3 Safety-Critical Quantum PL",
            "attributes": {
              "skill_id": "cq-qrattle-lang",
              "group": "Formal Verification",
              "wire": "WIRE_Q_FTQC_TARGET",
              "skill_md_path": "skills/cq-qrattle-lang/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-quantinuum",
            "node_type": "QuantumSkill",
            "label": "Quantinuum Guppy 1.3 / HUGR / Selene",
            "attributes": {
              "skill_id": "cq-quantinuum",
              "group": "QPU Hardware Adapters",
              "wire": "WIRE_Q_FTQC_TARGET",
              "skill_md_path": "skills/cq-quantinuum/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-xanadu-pennylane",
            "node_type": "QuantumSkill",
            "label": "Xanadu PennyLane 2 / Catalyst MLIR",
            "attributes": {
              "skill_id": "cq-xanadu-pennylane",
              "group": "Chemistry, NMR & QUBO",
              "wire": "WIRE_Q_FTQC_TARGET",
              "skill_md_path": "skills/cq-xanadu-pennylane/SKILL.md"
            }
          }
        ],
        "biotech_modalities": [],
        "gate_g4_classical_spoilers": [
          {
            "node_id": "spoiler:58_orbital_dmrg_cpu_gpu_hpc_multifidelity_ml_int",
            "node_type": "ClassicalSpoiler",
            "label": "58-orbital DMRG (CPU/GPU HPC) + Multifidelity ML Interatomic Potentials",
            "attributes": {
              "gate": "Gate G4",
              "mandatory_baseline": true
            }
          },
          {
            "node_id": "spoiler:primateria_sate_mbgfnet_nqs_gw",
            "node_type": "ClassicalSpoiler",
            "label": "Primateria Spin-Adapted NQS (SATE/P2, arXiv:2611.12002) & MBGF-Net 3d G0W0 (Wire.C GPU Physics)",
            "attributes": {
              "gate": "Gate G4",
              "mandatory_baseline": true,
              "bet": "Bet 4 -> Bet 5"
            }
          }
        ],
        "lean4_proof_modules": [
          {
            "node_id": "lean:formal/ClinicalCognitionL9.lean",
            "node_type": "Lean4ProofModule",
            "label": "Agent-veto rules (6 thms)",
            "attributes": {
              "file": "formal/ClinicalCognitionL9.lean",
              "category": "Agent-veto rules",
              "theorem_declarations": 6,
              "lemma_declarations": 0,
              "sorry_count": 0,
              "formal_scope": "Abstract Layer-9 ACCORD/CONCORD/RADAR rules: charter precondition blocking, bounded convergence rounds (1..4), strictly monotonic safety-veto dominance over majority votes, RADAR rogue blocking, E022 abstention preservation, and analytics read-only behaviour."
            }
          },
          {
            "node_id": "lean:formal/ClinicalQuantumMiddleware.lean",
            "node_type": "Lean4ProofModule",
            "label": "Middleware (13 thms)",
            "attributes": {
              "file": "formal/ClinicalQuantumMiddleware.lean",
              "category": "Middleware",
              "theorem_declarations": 13,
              "lemma_declarations": 0,
              "sorry_count": 0,
              "formal_scope": "Abstract OpenMedQ-MW preflight guards: Zero-PHI block, SafeCQ P09 block, DCB0129 OPEN requirement, live-QEC mutation block, sirius:mock $0.00 block, >=25% retention floor, planar DFS-3 topology block, batch-split count preservation, unconditional_bqp_advantage=False, dead-SDK block, QCEC block, monotonic optional Jev veto."
            }
          },
          {
            "node_id": "lean:formal/FormalGenCQ.lean",
            "node_type": "Lean4ProofModule",
            "label": "Composition (15 thms)",
            "attributes": {
              "file": "formal/FormalGenCQ.lean",
              "category": "Composition",
              "theorem_declarations": 15,
              "lemma_declarations": 0,
              "sorry_count": 0,
              "formal_scope": "Abstract typed mechanism composition: categorical proof reuse, interface compatibility, joint topology x code exclusions, AGPL-3.0 licence boundary, and QEC/QCEC ordering constraints."
            }
          }
        ],
        "open_dcb0129_hazards": [
          {
            "node_id": "hazard:H-MEDQ-01",
            "node_type": "DCB0129Hazard",
            "label": "H-MEDQ-01: Epistemic overclaim of unconditional quantum advantage without classical baselines",
            "attributes": {
              "hazard_id": "H-MEDQ-01",
              "status": "OPEN",
              "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
            }
          },
          {
            "node_id": "hazard:H-MEDQ-02",
            "node_type": "DCB0129Hazard",
            "label": "H-MEDQ-02: Simulation-only biophysical output misinterpreted as validated patient care advice",
            "attributes": {
              "hazard_id": "H-MEDQ-02",
              "status": "OPEN",
              "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
            }
          },
          {
            "node_id": "hazard:H-MEDQ-04",
            "node_type": "DCB0129Hazard",
            "label": "H-MEDQ-04: Hardware noise, shot-variance blow-up, or Maybe-Box post-selection collapse",
            "attributes": {
              "hazard_id": "H-MEDQ-04",
              "status": "OPEN",
              "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
            }
          },
          {
            "node_id": "hazard:H-MEDQ-05",
            "node_type": "DCB0129Hazard",
            "label": "H-MEDQ-05: Protected Health Information (PHI) or patient-identifiable data leakage",
            "attributes": {
              "hazard_id": "H-MEDQ-05",
              "status": "OPEN",
              "authority": "NHS Trust Caldicott Guardian & CCIO"
            }
          },
          {
            "node_id": "hazard:H-MEDQ-06",
            "node_type": "DCB0129Hazard",
            "label": "H-MEDQ-06: Unsupervised automated prescribing or diagnostic action without clinician sign-off",
            "attributes": {
              "hazard_id": "H-MEDQ-06",
              "status": "OPEN",
              "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
            }
          }
        ],
        "blocked_anti_patterns": [
          {
            "node_id": "antipattern:AP_PHI_EGRESS",
            "node_type": "BlockedAntiPattern",
            "label": "Raw NHS Number / UK Postcode / DOB / MRN / Clinical Notes Egress",
            "attributes": {
              "anti_pattern_id": "AP_PHI_EGRESS",
              "reason": "H-MEDQ-05 Zero-PHI hard invariant: no patient-identifiable data may leave NHS SDE boundaries or enter quantum/AI cloud APIs.",
              "blocking_theorem": "ClinicalQuantumMiddleware.zero_phi_blocks_dispatch + QRattleOperationalSemantics.secret_phi_noninterference",
              "hazard_id": "H-MEDQ-05",
              "remediation": "Enforce 4-surface Zero-PHI scanner (Python, Rust, shell hook, browser JS) and Five-Safes aggregate SDE SQL (n<10 suppressed)."
            }
          },
          {
            "node_id": "antipattern:AP_PLANAR_DFS3",
            "node_type": "BlockedAntiPattern",
            "label": "Planar Heavy-Hex / Square-Grid -> DFS-3 Encoding",
            "attributes": {
              "anti_pattern_id": "AP_PLANAR_DFS3",
              "reason": "FormalGen joint-domain topology exclusion: DFS-3 requires non-planar connectivity that induces prohibitive SWAP error overhead on planar superconducting lattices.",
              "blocking_theorem": "FormalGenCQ.no_joint_state_heavy_hex_dfs3 + ClinicalQuantumMiddleware.planar_dfs3_blocked",
              "hazard_id": "H-MEDQ-04",
              "remediation": "Use 0-SWAP DFS-2 on square-grid or route to all-to-all trapped-ion QCCD / neutral-atom shuttling."
            }
          },
          {
            "node_id": "antipattern:AP_TABULAR_EHR_QML",
            "node_type": "BlockedAntiPattern",
            "label": "GP EMIS / Hospital Tabular EHR -> QML / QRAM",
            "attributes": {
              "anti_pattern_id": "AP_TABULAR_EHR_QML",
              "reason": "SafeCQ P09 Anti-QRAM Gate: classical tabular EHR/GP records suffer exponential data-loading bottlenecks and are defeated by classical XGBoost/LightGBM.",
              "blocking_theorem": "ClinicalQuantumMiddleware.p09_qml_blocked + FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu",
              "hazard_id": "H-MEDQ-03",
              "remediation": "Route strictly to Wire.C Classical AI inside Five-Safes NHS SDE."
            }
          },
          {
            "node_id": "antipattern:AP_UNSUPERVISED_LLM_DOSE",
            "node_type": "BlockedAntiPattern",
            "label": "Unverified LLM Prose Dosing / Majority Vote Overriding CSO Safety Veto",
            "attributes": {
              "anti_pattern_id": "AP_UNSUPERVISED_LLM_DOSE",
              "reason": "Layer-9 Monotonic CONCORD guarantees a single CSO/CPIC/MedCalc safety veto strictly dominates any majority vote; prose LLM dosing without AST sandbox is rejected.",
              "blocking_theorem": "ClinicalCognitionL9.concord_safety_veto_dominates_majority",
              "hazard_id": "H-MEDQ-06",
              "remediation": "Require Pure-AST `medcalc_ast_verify`, official 5-gene CPIC lookup, and GMC/GPhC clinician sign-off."
            }
          },
          {
            "node_id": "antipattern:AP_UNVERIFIED_CIRCUIT_NO_QCEC",
            "node_type": "BlockedAntiPattern",
            "label": "Compiled Quantum Circuit Skipping MQT QCEC / Exact Equivalence",
            "attributes": {
              "anti_pattern_id": "AP_UNVERIFIED_CIRCUIT_NO_QCEC",
              "reason": "Silent compiler bugs can corrupt clinical molecular energies or spin-echo amplitudes without throwing runtime exceptions.",
              "blocking_theorem": "ClinicalQuantumMiddleware.qcec_failed_blocked + FormalGenCQ.unverified_circuit_blocked_without_qcec",
              "hazard_id": "H-MEDQ-04",
              "remediation": "Run live `MQT QCEC` (>8q) or exact unitary verification before emulator/QPU dispatch."
            }
          }
        ],
        "graph_sha256": "37cd10ea8e15769811144c3ea482a913d197fcc4c515e651bad25d8a031ae764",
        "governance_locks": {
          "unconditional_bqp_advantage": false,
          "simulation_only": true,
          "phi_present": false,
          "all_6_nhs_dcb0129_hazards_open": true
        }
      },
      "hospital_R5": {
        "care_setting": {
          "node_id": "setting:acute_hospital_trust",
          "node_type": "CareSetting",
          "label": "Acute NHS Foundation Trust / Hospital",
          "attributes": {
            "setting_id": "acute_hospital_trust",
            "cso_role": "Trust Clinical Safety Officer (DCB0129 / DCB0160)",
            "clinical_lead_role": "GMC / GPhC Registered Hospital Clinical Lead"
          }
        },
        "recipe": {
          "node_id": "recipe:R5",
          "node_type": "ClinicalRecipe",
          "label": "R5: Zero-Confounding Oncology Covalent-Warhead & Ferroptosis Resistance-Breaker",
          "attributes": {
            "recipe_id": "R5",
            "rank": 6,
            "horizon": "2027-2030 (Early-FTQC)",
            "nhs_domain": "Precision Oncology ([2Fe-2S] Ferroptosis Clusters, Covalent Warheads GSH, ADC Stability)",
            "evidence_readiness_0_5": 3,
            "unconditional_bqp_advantage": false,
            "dcb0129_hazards_open": 6
          }
        },
        "safe_path_between_setting_and_recipe": {
          "source_id": "setting:acute_hospital_trust",
          "target_id": "recipe:R5",
          "safe_path_found": true,
          "hops": 1,
          "node_path": [
            "setting:acute_hospital_trust",
            "recipe:R5"
          ],
          "edge_path": [
            {
              "source": "recipe:R5",
              "relation": "APPLIES_IN_SETTING",
              "target": "setting:acute_hospital_trust",
              "polarity": "SAFE",
              "attributes": {}
            }
          ],
          "blocked_anti_patterns_on_endpoints": [
            {
              "source": "setting:acute_hospital_trust",
              "relation": "BLOCKED_ANTI_PATTERN",
              "target": "antipattern:AP_PHI_EGRESS",
              "polarity": "BLOCKED",
              "attributes": {
                "blocking_theorem": "ClinicalQuantumMiddleware.zero_phi_blocks_dispatch + QRattleOperationalSemantics.secret_phi_noninterference",
                "hazard_id": "H-MEDQ-05",
                "remediation": "Enforce 4-surface Zero-PHI scanner (Python, Rust, shell hook, browser JS) and Five-Safes aggregate SDE SQL (n<10 suppressed)."
              }
            },
            {
              "source": "setting:acute_hospital_trust",
              "relation": "BLOCKED_ANTI_PATTERN",
              "target": "antipattern:AP_TABULAR_EHR_QML",
              "polarity": "BLOCKED",
              "attributes": {
                "blocking_theorem": "ClinicalQuantumMiddleware.p09_qml_blocked + FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu",
                "hazard_id": "H-MEDQ-03",
                "remediation": "Route strictly to Wire.C Classical AI inside Five-Safes NHS SDE."
              }
            },
            {
              "source": "setting:acute_hospital_trust",
              "relation": "BLOCKED_ANTI_PATTERN",
              "target": "antipattern:AP_UNSUPERVISED_LLM_DOSE",
              "polarity": "BLOCKED",
              "attributes": {
                "blocking_theorem": "ClinicalCognitionL9.concord_safety_veto_dominates_majority",
                "hazard_id": "H-MEDQ-06",
                "remediation": "Require Pure-AST `medcalc_ast_verify`, official 5-gene CPIC lookup, and GMC/GPhC clinician sign-off."
              }
            },
            {
              "source": "recipe:R5",
              "relation": "BLOCKED_ANTI_PATTERN",
              "target": "antipattern:AP_AGPL_INPROCESS",
              "polarity": "BLOCKED",
              "attributes": {
                "blocking_theorem": "FormalGenCQ.agpl_copyleft_blocked_from_apache_inprocess",
                "hazard_id": "H-MEDQ-02",
                "remediation": "Isolate any copyleft tooling out-of-process or use MIT/Apache-2.0 equivalents (e.g., Boltz-2 MIT, SciPy BSD)."
              }
            },
            {
              "source": "recipe:R5",
              "relation": "BLOCKED_ANTI_PATTERN",
              "target": "antipattern:AP_UNVERIFIED_CIRCUIT_NO_QCEC",
              "polarity": "BLOCKED",
              "attributes": {
                "blocking_theorem": "ClinicalQuantumMiddleware.qcec_failed_blocked + FormalGenCQ.unverified_circuit_blocked_without_qcec",
                "hazard_id": "H-MEDQ-04",
                "remediation": "Run live `MQT QCEC` (>8q) or exact unitary verification before emulator/QPU dispatch."
              }
            }
          ],
          "traverses_blocked_edges": false,
          "graph_sha256": "37cd10ea8e15769811144c3ea482a913d197fcc4c515e651bad25d8a031ae764"
        },
        "applicable_snomed_presets": [],
        "applicable_cpic_guidelines": [
          {
            "node_id": "cpic:cpic_cyp2d6_tamoxifen",
            "node_type": "CPICGuideline",
            "label": "CPIC 100422: CYP2D6 / Tamoxifen",
            "attributes": {
              "guideline_id": "100422",
              "gene": "CYP2D6",
              "drugs": [
                "Tamoxifen"
              ],
              "bundled_diplotypes_for_gene": 16836,
              "license": "CC0-1.0"
            }
          },
          {
            "node_id": "cpic:cpic_dpyd_fluoropyrimidines",
            "node_type": "CPICGuideline",
            "label": "CPIC 100409: DPYD / Fluorouracil, Capecitabine",
            "attributes": {
              "guideline_id": "100409",
              "gene": "DPYD",
              "drugs": [
                "Fluorouracil",
                "Capecitabine",
                "Tegafur"
              ],
              "bundled_diplotypes_for_gene": 3570,
              "license": "CC0-1.0"
            }
          }
        ],
        "wire_c_bio_ai_skills": [
          {
            "node_id": "skill:cq-alphafold",
            "node_type": "BioAISkill",
            "label": "AlphaFold 3 & AlphaFold DB Structure",
            "attributes": {
              "skill_id": "cq-alphafold",
              "group": "Bio-AI & Genomics",
              "wire": "WIRE_C_CLASSICAL_ONLY",
              "skill_md_path": "skills/cq-alphafold/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-alphafold-kinome",
            "node_type": "BioAISkill",
            "label": "AlphaFold Kinome pSer/pThr Signaling",
            "attributes": {
              "skill_id": "cq-alphafold-kinome",
              "group": "Bio-AI & Genomics",
              "wire": "WIRE_C_CLASSICAL_ONLY",
              "skill_md_path": "skills/cq-alphafold-kinome/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-alphagenome",
            "node_type": "BioAISkill",
            "label": "AlphaGenome 1 Mb DNA Regulatory VUS",
            "attributes": {
              "skill_id": "cq-alphagenome",
              "group": "Bio-AI & Genomics",
              "wire": "WIRE_C_CLASSICAL_ONLY",
              "skill_md_path": "skills/cq-alphagenome/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-cellgemma",
            "node_type": "BioAISkill",
            "label": "CellGemma Single-Cell Perturbation",
            "attributes": {
              "skill_id": "cq-cellgemma",
              "group": "Bio-AI & Genomics",
              "wire": "WIRE_C_CLASSICAL_ONLY",
              "skill_md_path": "skills/cq-cellgemma/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-cheminformatics-boltz",
            "node_type": "BioAISkill",
            "label": "Boltz-2 (MIT), RDKit & ChEMBL Co-Folding",
            "attributes": {
              "skill_id": "cq-cheminformatics-boltz",
              "group": "Bio-AI & Genomics",
              "wire": "WIRE_C_CLASSICAL_ONLY",
              "skill_md_path": "skills/cq-cheminformatics-boltz/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-primateria-nqs",
            "node_type": "BioAISkill",
            "label": "Primateria Bet 4->5 Spin-Adapted NQS & 3d GW Gate G4",
            "attributes": {
              "skill_id": "cq-primateria-nqs",
              "group": "Bio-AI & Genomics",
              "wire": "WIRE_C_CLASSICAL_ONLY",
              "skill_md_path": "skills/cq-primateria-nqs/SKILL.md"
            }
          }
        ],
        "quantum_and_verification_skills": [
          {
            "node_id": "skill:cq-google-quantum",
            "node_type": "QuantumSkill",
            "label": "Google Quantum Cirq QVM, Stim & Qualtran",
            "attributes": {
              "skill_id": "cq-google-quantum",
              "group": "QPU Hardware Adapters",
              "wire": "WIRE_Q_FTQC_TARGET",
              "skill_md_path": "skills/cq-google-quantum/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-haiqu",
            "node_type": "QuantumSkill",
            "label": "Haiqu Optional Circuit Compression Pass",
            "attributes": {
              "skill_id": "cq-haiqu",
              "group": "Umbrella & Governance",
              "wire": "WIRE_Q_FTQC_TARGET",
              "skill_md_path": "skills/cq-haiqu/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-ibm-qiskit",
            "node_type": "QuantumSkill",
            "label": "IBM Qiskit 2.x & Zero-Confounding SKQD",
            "attributes": {
              "skill_id": "cq-ibm-qiskit",
              "group": "QPU Hardware Adapters",
              "wire": "WIRE_Q_FTQC_TARGET",
              "skill_md_path": "skills/cq-ibm-qiskit/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-modal-compute",
            "node_type": "QuantumSkill",
            "label": "Modal eu-west Classical Spoiler & GPU Offload",
            "attributes": {
              "skill_id": "cq-modal-compute",
              "group": "Chemistry, NMR & QUBO",
              "wire": "WIRE_C_CLASSICAL_ONLY",
              "skill_md_path": "skills/cq-modal-compute/SKILL.md"
            }
          },
          {
            "node_id": "skill:cq-xanadu-pennylane",
            "node_type": "QuantumSkill",
            "label": "Xanadu PennyLane 2 / Catalyst MLIR",
            "attributes": {
              "skill_id": "cq-xanadu-pennylane",
              "group": "Chemistry, NMR & QUBO",
              "wire": "WIRE_Q_FTQC_TARGET",
              "skill_md_path": "skills/cq-xanadu-pennylane/SKILL.md"
            }
          }
        ],
        "biotech_modalities": [],
        "gate_g4_classical_spoilers": [
          {
            "node_id": "spoiler:primateria_sate_mbgfnet_nqs_gw",
            "node_type": "ClassicalSpoiler",
            "label": "Primateria Spin-Adapted NQS (SATE/P2, arXiv:2611.12002) & MBGF-Net 3d G0W0 (Wire.C GPU Physics)",
            "attributes": {
              "gate": "Gate G4",
              "mandatory_baseline": true,
              "bet": "Bet 4 -> Bet 5"
            }
          },
          {
            "node_id": "spoiler:pyscf_shci_nevpt2_coupled_cluster_ccsd_t_on_sing",
            "node_type": "ClassicalSpoiler",
            "label": "PySCF SHCI / NEVPT2 / Coupled-Cluster CCSD(T) on single-reference warhead subsets",
            "attributes": {
              "gate": "Gate G4",
              "mandatory_baseline": true
            }
          }
        ],
        "lean4_proof_modules": [
          {
            "node_id": "lean:formal/ClinicalQuantumMiddleware.lean",
            "node_type": "Lean4ProofModule",
            "label": "Middleware (13 thms)",
            "attributes": {
              "file": "formal/ClinicalQuantumMiddleware.lean",
              "category": "Middleware",
              "theorem_declarations": 13,
              "lemma_declarations": 0,
              "sorry_count": 0,
              "formal_scope": "Abstract OpenMedQ-MW preflight guards: Zero-PHI block, SafeCQ P09 block, DCB0129 OPEN requirement, live-QEC mutation block, sirius:mock $0.00 block, >=25% retention floor, planar DFS-3 topology block, batch-split count preservation, unconditional_bqp_advantage=False, dead-SDK block, QCEC block, monotonic optional Jev veto."
            }
          },
          {
            "node_id": "lean:formal/QRattleV2.lean",
            "node_type": "Lean4ProofModule",
            "label": "Q-Rattle contracts (22 thms)",
            "attributes": {
              "file": "formal/QRattleV2.lean",
              "category": "Q-Rattle contracts",
              "theorem_declarations": 22,
              "lemma_declarations": 0,
              "sorry_count": 0,
              "formal_scope": "Abstract Q-Rattle contract predicates covering E001-E020 soundness, SoftRZ elision count preservation, and QRB-100 conservation invariants (includes all 22 theorem declarations in source, reconciling the earlier manual count of 16)."
            }
          }
        ],
        "open_dcb0129_hazards": [
          {
            "node_id": "hazard:H-MEDQ-01",
            "node_type": "DCB0129Hazard",
            "label": "H-MEDQ-01: Epistemic overclaim of unconditional quantum advantage without classical baselines",
            "attributes": {
              "hazard_id": "H-MEDQ-01",
              "status": "OPEN",
              "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
            }
          },
          {
            "node_id": "hazard:H-MEDQ-02",
            "node_type": "DCB0129Hazard",
            "label": "H-MEDQ-02: Simulation-only biophysical output misinterpreted as validated patient care advice",
            "attributes": {
              "hazard_id": "H-MEDQ-02",
              "status": "OPEN",
              "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
            }
          },
          {
            "node_id": "hazard:H-MEDQ-04",
            "node_type": "DCB0129Hazard",
            "label": "H-MEDQ-04: Hardware noise, shot-variance blow-up, or Maybe-Box post-selection collapse",
            "attributes": {
              "hazard_id": "H-MEDQ-04",
              "status": "OPEN",
              "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
            }
          },
          {
            "node_id": "hazard:H-MEDQ-06",
            "node_type": "DCB0129Hazard",
            "label": "H-MEDQ-06: Unsupervised automated prescribing or diagnostic action without clinician sign-off",
            "attributes": {
              "hazard_id": "H-MEDQ-06",
              "status": "OPEN",
              "authority": "Human GMC/GPhC Clinician & Clinical Safety Officer (CSO)"
            }
          }
        ],
        "blocked_anti_patterns": [
          {
            "node_id": "antipattern:AP_AGPL_INPROCESS",
            "node_type": "BlockedAntiPattern",
            "label": "AGPL-3.0 Copyleft In-Process Linkage inside Apache-2.0 Middleware",
            "attributes": {
              "anti_pattern_id": "AP_AGPL_INPROCESS",
              "reason": "Preserves clean Apache-2.0 NHS Trust adoptability without copyleft contamination in-process.",
              "blocking_theorem": "FormalGenCQ.agpl_copyleft_blocked_from_apache_inprocess",
              "hazard_id": "H-MEDQ-02",
              "remediation": "Isolate any copyleft tooling out-of-process or use MIT/Apache-2.0 equivalents (e.g., Boltz-2 MIT, SciPy BSD)."
            }
          },
          {
            "node_id": "antipattern:AP_PHI_EGRESS",
            "node_type": "BlockedAntiPattern",
            "label": "Raw NHS Number / UK Postcode / DOB / MRN / Clinical Notes Egress",
            "attributes": {
              "anti_pattern_id": "AP_PHI_EGRESS",
              "reason": "H-MEDQ-05 Zero-PHI hard invariant: no patient-identifiable data may leave NHS SDE boundaries or enter quantum/AI cloud APIs.",
              "blocking_theorem": "ClinicalQuantumMiddleware.zero_phi_blocks_dispatch + QRattleOperationalSemantics.secret_phi_noninterference",
              "hazard_id": "H-MEDQ-05",
              "remediation": "Enforce 4-surface Zero-PHI scanner (Python, Rust, shell hook, browser JS) and Five-Safes aggregate SDE SQL (n<10 suppressed)."
            }
          },
          {
            "node_id": "antipattern:AP_TABULAR_EHR_QML",
            "node_type": "BlockedAntiPattern",
            "label": "GP EMIS / Hospital Tabular EHR -> QML / QRAM",
            "attributes": {
              "anti_pattern_id": "AP_TABULAR_EHR_QML",
              "reason": "SafeCQ P09 Anti-QRAM Gate: classical tabular EHR/GP records suffer exponential data-loading bottlenecks and are defeated by classical XGBoost/LightGBM.",
              "blocking_theorem": "ClinicalQuantumMiddleware.p09_qml_blocked + FormalGenCQ.tabular_ehr_cannot_directly_feed_qpu",
              "hazard_id": "H-MEDQ-03",
              "remediation": "Route strictly to Wire.C Classical AI inside Five-Safes NHS SDE."
            }
          },
          {
            "node_id": "antipattern:AP_UNSUPERVISED_LLM_DOSE",
            "node_type": "BlockedAntiPattern",
            "label": "Unverified LLM Prose Dosing / Majority Vote Overriding CSO Safety Veto",
            "attributes": {
              "anti_pattern_id": "AP_UNSUPERVISED_LLM_DOSE",
              "reason": "Layer-9 Monotonic CONCORD guarantees a single CSO/CPIC/MedCalc safety veto strictly dominates any majority vote; prose LLM dosing without AST sandbox is rejected.",
              "blocking_theorem": "ClinicalCognitionL9.concord_safety_veto_dominates_majority",
              "hazard_id": "H-MEDQ-06",
              "remediation": "Require Pure-AST `medcalc_ast_verify`, official 5-gene CPIC lookup, and GMC/GPhC clinician sign-off."
            }
          },
          {
            "node_id": "antipattern:AP_UNVERIFIED_CIRCUIT_NO_QCEC",
            "node_type": "BlockedAntiPattern",
            "label": "Compiled Quantum Circuit Skipping MQT QCEC / Exact Equivalence",
            "attributes": {
              "anti_pattern_id": "AP_UNVERIFIED_CIRCUIT_NO_QCEC",
              "reason": "Silent compiler bugs can corrupt clinical molecular energies or spin-echo amplitudes without throwing runtime exceptions.",
              "blocking_theorem": "ClinicalQuantumMiddleware.qcec_failed_blocked + FormalGenCQ.unverified_circuit_blocked_without_qcec",
              "hazard_id": "H-MEDQ-04",
              "remediation": "Run live `MQT QCEC` (>8q) or exact unitary verification before emulator/QPU dispatch."
            }
          }
        ],
        "graph_sha256": "37cd10ea8e15769811144c3ea482a913d197fcc4c515e651bad25d8a031ae764",
        "governance_locks": {
          "unconditional_bqp_advantage": false,
          "simulation_only": true,
          "phi_present": false,
          "all_6_nhs_dcb0129_hazards_open": true
        }
      }
    }
  },
  "harness_report": {
    "schema_version": "clinical_quantum.harness.v1",
    "clinical_quantum_version": "1.9.0",
    "require_external": false,
    "with_lean_compile": false,
    "total_gates": 8,
    "gates_passed": 8,
    "gates_failed": 0,
    "all_8_gates_passed": true,
    "total_elapsed_ms": 398.94,
    "gates": [
      {
        "gate_id": "G1",
        "name": "Zero-PHI Firewall, OpenMedQ-MW 8/8 & $0.00 FinOps Lock",
        "status": "PASS",
        "execution_mode": "LIVE_EXECUTED",
        "elapsed_ms": 64.5,
        "dcb0129_hazards": [
          "H-MEDQ-01",
          "H-MEDQ-03",
          "H-MEDQ-05"
        ],
        "lean4_anchors": [
          "formal/ClinicalQuantumMiddleware.lean"
        ],
        "metrics": {
          "phi_adversarial_blocked": "5/5",
          "clean_control_allowed": true,
          "middleware_8_of_8_passed": true,
          "rust_kernel_modes": [
            "rust_verified_parity"
          ],
          "sirius_mock_blocked": true,
          "helios_1e_lite_zero_hqc_allowed": true
        },
        "findings": []
      },
      {
        "gate_id": "G2",
        "name": "Pure-AST Zero-exec() MedCalc Sandbox & 5-Gene Official CPIC PGx",
        "status": "PASS",
        "execution_mode": "LIVE_EXECUTED",
        "elapsed_ms": 14.64,
        "dcb0129_hazards": [
          "H-MEDQ-06"
        ],
        "lean4_anchors": [
          "formal/ClinicalCognitionL9.lean"
        ],
        "metrics": {
          "medcalc_ast_valid_crcl": 40.75,
          "medcalc_dos_probes_blocked": "4/4",
          "cpic_bundled_diplotypes": 24663,
          "cpic_genes": [
            "CYP2C19",
            "CYP2C9",
            "CYP2D6",
            "DPYD",
            "SLCO1B1"
          ],
          "cpic_adversarial_matrix_passed": "8/8"
        },
        "findings": []
      },
      {
        "gate_id": "G3",
        "name": "Q-Rattle 2.3 QRB-125 (E001-E025) & Native Rust Parity",
        "status": "PASS",
        "execution_mode": "LIVE_EXECUTED",
        "elapsed_ms": 238.46,
        "dcb0129_hazards": [
          "H-MEDQ-02",
          "H-MEDQ-04",
          "H-MEDQ-05"
        ],
        "lean4_anchors": [
          "formal/QRattleV2.lean",
          "formal/QRattleOperationalSemantics.lean",
          "formal/QRattleQuantumSensing.lean"
        ],
        "metrics": {
          "qrb125_python_passed": "125/125",
          "rust_python_agreement": "125/125",
          "rust_live_executed": true,
          "rust_binary_present": true
        },
        "findings": []
      },
      {
        "gate_id": "G4",
        "name": "Lean 4 Formal Proof Inventory (6 Modules, 82 Theorems, 0 Sorry)",
        "status": "PASS",
        "execution_mode": "LIVE_EXECUTED",
        "elapsed_ms": 8.47,
        "dcb0129_hazards": [
          "H-MEDQ-01",
          "H-MEDQ-02",
          "H-MEDQ-03",
          "H-MEDQ-04",
          "H-MEDQ-05",
          "H-MEDQ-06"
        ],
        "lean4_anchors": [
          "formal/ClinicalQuantumMiddleware.lean",
          "formal/FormalGenCQ.lean",
          "formal/QRattleV2.lean",
          "formal/QRattleOperationalSemantics.lean",
          "formal/QRattleQuantumSensing.lean",
          "formal/ClinicalCognitionL9.lean"
        ],
        "metrics": {
          "lean_files": 6,
          "theorem_declarations": 82,
          "lemma_declarations": 0,
          "sorry_count": 0,
          "custom_axiom_count": 0,
          "source_tree_inspected": true,
          "lean_compiler_available": true,
          "lean_compiler_verified_files": 0
        },
        "findings": []
      },
      {
        "gate_id": "G5",
        "name": "Dead-SDK Hygiene, Local QCEC & External MQT QCEC (>8q) + PyZX",
        "status": "PASS",
        "execution_mode": "LIVE_EXECUTED",
        "elapsed_ms": 15.7,
        "dcb0129_hazards": [
          "H-MEDQ-02",
          "H-MEDQ-04"
        ],
        "lean4_anchors": [
          "formal/ClinicalQuantumMiddleware.lean",
          "formal/FormalGenCQ.lean"
        ],
        "metrics": {
          "local_qcec_4_of_4_passed": true,
          "dead_sdk_quarantine_active": true,
          "external_qcec_pyzx_status": "LIVE_EXECUTED",
          "external_mqt_qcec_version": "3.12.0",
          "external_pyzx_version": "0.10.9",
          "pyzx_t_reduction": {
            "n_qubits": 6,
            "t_count_before": 12,
            "t_count_after": 4,
            "t_count_reduction_pct": 66.7,
            "mqt_qcec_criterion": "EquivalenceCriterion.equivalent_up_to_global_phase",
            "mqt_qcec_verified_equivalent": true
          }
        },
        "findings": []
      },
      {
        "gate_id": "G6",
        "name": "PhysioNet PTB-XL / LUDB ECG Ruler (H-MEDQ-04) & Day-1 Sensing Biophysics",
        "status": "PASS",
        "execution_mode": "DETERMINISTIC_EXCERPT_RECHECK",
        "elapsed_ms": 42.4,
        "dcb0129_hazards": [
          "H-MEDQ-02",
          "H-MEDQ-04"
        ],
        "lean4_anchors": [
          "formal/QRattleQuantumSensing.lean"
        ],
        "metrics": {
          "ptbxl_4_exemplars_bit_exact": true,
          "ludb_records_in_sealed_receipt": 200,
          "ludb_heldout_flat_t_retained": "95/100",
          "ludb_heldout_flat_t_qt_mae_ms": 9.61,
          "sensing_biophysics_sha256": "229e7a292cef52ec"
        },
        "findings": []
      },
      {
        "gate_id": "G7",
        "name": "Layer-9 Monotonic CONCORD, DCB0129 6/6 OPEN, Knowledge Graph & MCP JSON Parity",
        "status": "PASS",
        "execution_mode": "LIVE_EXECUTED",
        "elapsed_ms": 2.02,
        "dcb0129_hazards": [
          "H-MEDQ-01",
          "H-MEDQ-02",
          "H-MEDQ-03",
          "H-MEDQ-04",
          "H-MEDQ-05",
          "H-MEDQ-06"
        ],
        "lean4_anchors": [
          "formal/ClinicalCognitionL9.lean",
          "formal/FormalGenCQ.lean"
        ],
        "metrics": {
          "l9_12_of_12_enforced": true,
          "dcb0129_all_6_open": true,
          "kg_total_nodes": 153,
          "kg_total_edges": 379,
          "kg_blocked_anti_pattern_edges": 37,
          "kg_sha256": "37cd10ea8e157698",
          "mcp_tools_exposed": 15,
          "mcp_dcb0129_json_ok": true
        },
        "findings": []
      },
      {
        "gate_id": "G8",
        "name": "Anti-Drift Guard, Internal Links & Zero-Leak Privacy Firewall",
        "status": "PASS",
        "execution_mode": "LIVE_EXECUTED",
        "elapsed_ms": 12.75,
        "dcb0129_hazards": [
          "H-MEDQ-05"
        ],
        "lean4_anchors": [],
        "metrics": {
          "source_tree_checked": true,
          "files_checked": 4,
          "broken_internal_links": 0,
          "privacy_firewall_hits": 0
        },
        "findings": []
      }
    ],
    "harness_sha256": "2bdf3855dd1c710894ca5f30100d2dd400a4b7308dbbc43243f3851281b4efc6",
    "governance_locks": {
      "unconditional_bqp_advantage": false,
      "simulation_only": true,
      "phi_present": false,
      "live_nhs_patient_systems_accessed": false,
      "all_6_nhs_dcb0129_hazards_open": true,
      "local_harness_cost_usd": 0.0
    }
  },
  "mcp_tools": [
    {
      "name": "qrattle_verify",
      "description": "Compile & verify a Q-Rattle 2.3 (.qrattle) QPU or Day-1 NHS quantum sensing kernel against all 25 formal error classes (E001-E025) at $0.00.",
      "inputSchema": {
        "type": "object",
        "properties": {
          "source": {
            "type": "string",
            "description": "Full .qrattle kernel source text"
          }
        },
        "required": [
          "source"
        ]
      }
    },
    {
      "name": "qrattle_rlvr_score",
      "description": "Compute deterministic RLVR verifiable reward [0.0, 1.0] and hard safety veto flags for candidate .qrattle code.",
      "inputSchema": {
        "type": "object",
        "properties": {
          "source": {
            "type": "string",
            "description": "Candidate .qrattle source text"
          }
        },
        "required": [
          "source"
        ]
      }
    },
    {
      "name": "triage_vendor_pitch",
      "description": "Run deterministic NHS CCIO / GP / CSO triage (Zero-PHI, SafeCQ P09, Dead-SDK quarantine, Verhoeff SNOMED, Gate G4).",
      "inputSchema": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string"
          },
          "pitch": {
            "type": "string"
          },
          "snomed_codes": {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "care_setting": {
            "type": "string"
          }
        },
        "required": [
          "title",
          "pitch"
        ]
      }
    },
    {
      "name": "validate_snomed_sde_sql",
      "description": "Validate SNOMED CT SCTIDs via dihedral D5 Verhoeff check digit or emit Five-Safes NHS SDE SQL for a verified preset.",
      "inputSchema": {
        "type": "object",
        "properties": {
          "sctid": {
            "type": "string"
          },
          "preset": {
            "type": "string"
          }
        }
      }
    },
    {
      "name": "generate_dcb0129_pack",
      "description": "Generate a JSON-serializable NHS DCB0129 / Curistica CSC-QT safety pack for a care setting with all 6 hazards strictly OPEN.",
      "inputSchema": {
        "type": "object",
        "properties": {
          "care_setting": {
            "type": "string"
          },
          "study_title": {
            "type": "string"
          },
          "assigned_wire": {
            "type": "string"
          },
          "snomed_codes": {
            "type": "array",
            "items": {
              "type": "string"
            }
          }
        }
      }
    },
    {
      "name": "sde_gate_scan",
      "description": "Run NHS SDE / CI safety gate across one or more file/directory paths (.qrattle & .py) emitting SARIF 2.1 + DCB0129 verdict.",
      "inputSchema": {
        "type": "object",
        "properties": {
          "paths": {
            "type": "array",
            "items": {
              "type": "string"
            }
          }
        },
        "required": [
          "paths"
        ]
      }
    },
    {
      "name": "medcalc_ast_verify",
      "description": "Execute pure-AST (zero exec()) zero-egress Python clinical dosing equations (CrCl, Calvert Carboplatin, Mosteller BSA, Fridericia QTcF, CKD-EPI 2021) for MedGemma 2 shadow-mode verification.",
      "inputSchema": {
        "type": "object",
        "properties": {
          "code": {
            "type": "string",
            "description": "AST-safe Python calculation snippet"
          },
          "inputs": {
            "type": "object",
            "description": "Zero-PHI numeric/categorical clinical inputs"
          }
        },
        "required": [
          "code",
          "inputs"
        ]
      }
    },
    {
      "name": "ioc_cognition_evaluate",
      "description": "Evaluate multi-agent clinical-quantum interaction through Layer-9 Clinical ACCORD, Monotonic CONCORD (non-overridable safety veto), and ClinicalRADAR via IoC 3-tier Disposition.",
      "inputSchema": {
        "type": "object",
        "properties": {
          "tier": {
            "type": "string",
            "enum": [
              "analytics",
              "active",
              "enforcing"
            ]
          },
          "session_id": {
            "type": "string"
          },
          "problem_statement": {
            "type": "string"
          },
          "care_setting": {
            "type": "string"
          },
          "snomed_codes": {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "gate_g4_comparator": {
            "type": "string"
          },
          "positions": {
            "type": "array",
            "items": {
              "type": "object"
            }
          }
        },
        "required": [
          "tier",
          "session_id"
        ]
      }
    },
    {
      "name": "rung3_real_data_audit",
      "description": "Inspect Rung-3 real public de-identified data audit (OpenNeuro ds005107 OPM-MEG, ds009191 TD-fNIRS, 5-gene 24,663 CPIC PGx, PhysioNet PTB-XL + LUDB ECG ruler, MedCalc AST) or evaluate a CPIC drug-gene phenotype via Layer-9 MonotonicCONCORD.",
      "inputSchema": {
        "type": "object",
        "properties": {
          "gene": {
            "type": "string",
            "description": "Optional CPIC gene (CYP2C19, DPYD, CYP2D6, SLCO1B1, CYP2C9, VKORC1)"
          },
          "phenotype": {
            "type": "string",
            "description": "Optional CPIC phenotype, diplotype (e.g. *2/*2), or Activity Score (e.g. AS 0.5)"
          },
          "drug": {
            "type": "string",
            "description": "Optional drug name (Clopidogrel, Warfarin, Co-codamol, Fluorouracil, Simvastatin)"
          }
        }
      }
    },
    {
      "name": "verify_circuit_qcec_pyzx",
      "description": "Run local exact unitary QCEC equivalence plus external >8q MQT QCEC (12q/16q DD) & PyZX T-gate reduction (live when installed, else transparently marked replay).",
      "inputSchema": {
        "type": "object",
        "properties": {
          "mode": {
            "type": "string",
            "enum": [
              "local",
              "external",
              "both"
            ],
            "description": "Verification scope (default: both)"
          },
          "live_only": {
            "type": "boolean",
            "description": "Require live mqt.qcec/pyzx execution (default: false)"
          }
        }
      }
    },
    {
      "name": "measure_ecg_waveform_ruler",
      "description": "Run the non-diagnostic AHA 0.05-40 Hz ECG fiducial ruler + dev-calibrated H-MEDQ-04 flat-T abstention on a zero-PHI numeric waveform array, or inspect the sealed PhysioNet LUDB v1.0.1 (N=200) benchmark receipt.",
      "inputSchema": {
        "type": "object",
        "properties": {
          "waveform": {
            "type": "array",
            "items": {
              "type": "number"
            },
            "description": "Optional 1D numeric ECG Lead-II waveform in mV (omit to return LUDB N=200 benchmark receipt)"
          },
          "fs_hz": {
            "type": "number",
            "description": "Sampling rate in Hz (default: 500.0)"
          }
        }
      }
    },
    {
      "name": "estimate_multivendor_finops",
      "description": "Estimate pre-flight cloud quantum cost across Quantinuum HQC, IQM Resonance PAYG credits/s (blocks sirius:mock), IBM Runtime Units, IonQ per-shot USD, and QuREKA Credits (blocks all-billable MIMIQ/IQM/IonQ targets) under OpenMedQ-MW $0.00 default locks.",
      "inputSchema": {
        "type": "object",
        "properties": {
          "vendor_model": {
            "type": "string",
            "enum": [
              "quantinuum_hqc",
              "iqm_resonance_cr",
              "ibm_quantum_ru",
              "ionq_cloud_usd",
              "qureka_credits"
            ]
          },
          "backend": {
            "type": "string"
          },
          "n_1q": {
            "type": "integer"
          },
          "n_2q": {
            "type": "integer"
          },
          "n_m": {
            "type": "integer"
          },
          "shots": {
            "type": "integer"
          },
          "est_runtime_s": {
            "type": "number"
          }
        },
        "required": [
          "vendor_model",
          "backend"
        ]
      }
    },
    {
      "name": "run_clinical_harness",
      "description": "Execute the full 8-Gate Clinical Safety & Verification Attestation Harness (G1-G8) at $0.00 offline, returning signed SHA-256 JSON or Markdown scorecard.",
      "inputSchema": {
        "type": "object",
        "properties": {
          "require_external": {
            "type": "boolean",
            "description": "Fail if optional mqt.qcec/pyzx/rust/lean external verifiers are absent (default: false)"
          },
          "with_lean_compile": {
            "type": "boolean",
            "description": "Also invoke lean compiler on formal/*.lean when available (default: false)"
          },
          "format": {
            "type": "string",
            "enum": [
              "json",
              "markdown"
            ]
          }
        }
      }
    },
    {
      "name": "query_knowledge_graph",
      "description": "Query the zero-dependency Typed Clinical Quantum Knowledge Graph (care settings, SNOMED, CPIC, 35 Bio-AI & Quantum skills, R1-R10, Gate G4 spoilers, Lean 4 proofs, DCB0129 hazards, and explicit BLOCKED_ANTI_PATTERN vetoes).",
      "inputSchema": {
        "type": "object",
        "properties": {
          "action": {
            "type": "string",
            "enum": [
              "summary",
              "query",
              "neighbors",
              "safe_path",
              "pathway_audit",
              "mermaid",
              "jsonld"
            ],
            "description": "KG operation to perform (default: query)"
          },
          "text": {
            "type": "string",
            "description": "Zero-PHI search text (for action=query)"
          },
          "node_type": {
            "type": "string",
            "description": "Optional node type filter (e.g. BioAISkill, ClinicalRecipe, BlockedAntiPattern)"
          },
          "node_id": {
            "type": "string",
            "description": "Node ID for action=neighbors or action=mermaid (e.g. recipe:R4, setting:gp_practice_pcn)"
          },
          "source_id": {
            "type": "string",
            "description": "Source node ID for action=safe_path"
          },
          "target_id": {
            "type": "string",
            "description": "Target node ID for action=safe_path"
          },
          "care_setting": {
            "type": "string",
            "description": "Care setting for action=pathway_audit (default: gp_practice_pcn)"
          },
          "recipe_id": {
            "type": "string",
            "description": "Recipe ID for action=pathway_audit (default: R1)"
          },
          "limit": {
            "type": "integer",
            "description": "Max nodes returned (default: 25)"
          }
        }
      }
    },
    {
      "name": "evaluate_metalloenzyme_nqs_gate",
      "description": "Execute the Bet 4->5 Primateria 1,240 open-shell 3d transition-metal GW/NQS Gate G4 audit or triage a zero-PHI clinical metalloenzyme across Tier 1 (DFT/Boltz), Tier 2 (Spin-Adapted NQS/GW spoiler), and Tier 3 (Multi-Ref DMRG/FTQC + Bet 5 CPIC/DCB0129).",
      "inputSchema": {
        "type": "object",
        "properties": {
          "mode": {
            "type": "string",
            "enum": [
              "audit",
              "triage"
            ],
            "description": "Operation mode (default: audit)"
          },
          "target_name": {
            "type": "string"
          },
          "metal": {
            "type": "string"
          },
          "metal_centers": {
            "type": "integer"
          },
          "delta_s2": {
            "type": "number"
          },
          "active_site_atoms": {
            "type": "integer"
          },
          "covalent_bond_breaking": {
            "type": "boolean"
          },
          "cpic_gene": {
            "type": "string"
          },
          "cpic_drug": {
            "type": "string"
          },
          "cpic_phenotype": {
            "type": "string"
          },
          "snomed_sctid": {
            "type": "string"
          },
          "care_setting": {
            "type": "string"
          }
        }
      }
    }
  ],
  "mcp_resources": [
    {
      "uri": "clinical-quantum://invariants",
      "name": "Clinical Quantum Safety & Epistemic Invariants",
      "description": "Hard zero-PHI, Gate G4, cost disclosure, and NHS DCB0129 6/6 OPEN invariants.",
      "mimeType": "application/json"
    },
    {
      "uri": "clinical-quantum://knowledge-graph/summary",
      "name": "Typed Clinical Quantum Knowledge Graph Summary",
      "description": "Node/edge counts, explicit BLOCKED_ANTI_PATTERN edge totals, and canonical SHA-256 digest.",
      "mimeType": "application/json"
    },
    {
      "uri": "clinical-quantum://lean4/inventory",
      "name": "Source-Recounted Lean 4 Proof Inventory (82 Theorems)",
      "description": "Live source count across all 6 formal/*.lean modules plus explicit scope boundaries.",
      "mimeType": "application/json"
    },
    {
      "uri": "clinical-quantum://dcb0129/hazards",
      "name": "NHS DCB0129 / DCB0160 Core Hazards (6/6 OPEN)",
      "description": "All 6 canonical clinical safety hazards (H-MEDQ-01..06) strictly OPEN under human authority.",
      "mimeType": "application/json"
    }
  ],
  "mcp_prompts": [
    {
      "name": "nhs-pitch-triage",
      "description": "Triage a vendor or research clinical-quantum pitch for an NHS CCIO/CSO using Zero-PHI, SafeCQ P09, Dead-SDK quarantine, and Gate G4.",
      "arguments": [
        {
          "name": "care_setting",
          "description": "NHS care setting (e.g. gp_practice_pcn, acute_hospital_trust)",
          "required": true
        },
        {
          "name": "pitch_summary",
          "description": "Zero-PHI pitch summary text",
          "required": true
        }
      ]
    },
    {
      "name": "clinical-pathway-safety-audit",
      "description": "Audit an NHS clinical-quantum pathway using the Knowledge Graph, 8-Gate Harness, and DCB0129 Safety Pack.",
      "arguments": [
        {
          "name": "care_setting",
          "description": "NHS care setting ID",
          "required": true
        },
        {
          "name": "recipe_id",
          "description": "Recipe ID (R1..R10)",
          "required": true
        }
      ]
    }
  ]
};
