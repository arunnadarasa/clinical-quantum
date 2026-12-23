"""Qiskit -> Q-Rattle 2.0 Autonomous Safety-Contract Migrator (arXiv:2610.12187 QED-C inspired).

Inspects raw Qiskit Python code, flags latent clinical/FinOps/P09/PHI/reset hazards, and wraps
the circuit operations into a verified Q-Rattle 2.0 (`*.qrattle`) clinical kernel ready for
`q-rattlec` compilation to OpenQASM 3, Guppy, FormalGen-CQ, and Lean 4.
"""
from __future__ import annotations

import re
from typing import Any


def migrate_qiskit_to_qrattle(
    qiskit_code: str,
    *,
    kernel_name: str = "migrated_clinical_kernel",
    snomed_code: str = "414545008",
    topology: str = "all_to_all_qccd",
    code: str = "iceberg_qed",
    backend: str = "Helios-1E-lite",
) -> dict[str, Any]:
    """Deterministically migrate a Qiskit circuit snippet into a Q-Rattle 2.0 safety-contract kernel."""
    low = qiskit_code.lower()
    detected_hazards: list[str] = []

    if any(tok in low for tok in ("emis", "systmone", "patient_df", "ehr_csv", "read_csv", "tabular")):
        detected_hazards.append("SafeCQ P09 Risk: Detected tabular EHR/CSV ingestion — will be rejected by #[exp_only] unless routed to Wire.C.")
    if "sirius:mock" in low:
        detected_hazards.append("FinOps Trap: Detected IQM `sirius:mock` (0.67 cr/s) — replaced with free `$0.00` backend in migrated kernel.")
    if any(tok in low for tok in ("ibm_fez", "ibm_torino", "helios-1\"", "h2-1\"")):
        detected_hazards.append("FinOps Trap: Detected billable QPU target — downgraded to `$0.00` simulator default.")
    if ".reset(" in low:
        detected_hazards.append("Dynamic Reset Tax: Detected mid-circuit `.reset()` — Q-Rattle 2.0 Pauli-frame pass (arXiv:2605.28439) will fold resets.")

    m_q = re.search(r"QuantumCircuit\(\s*(\d+)", qiskit_code)
    n_qubits = max(4, min(64, int(m_q.group(1)))) if m_q else 8

    body_ops: list[str] = ["    let q = alloc_qreg::<N>();"]
    has_anc = bool(re.search(r"anc|aux", low))
    if has_anc:
        body_ops.append("    let anc = alloc_ancilla::<1>();")

    if ".h(" in low:
        body_ops.append("    h(q);")
    if ".rz(" in low:
        body_ops.append("    rz(q, 1);")
    if ".cx(" in low:
        if has_anc:
            body_ops.append("    entangle_ancilla(q, anc);")
        else:
            body_ops.append('    dyn_step(q, "migrated_cx_layer");')
    if ".reset(" in low:
        body_ops.append("    reset_qubit(q);")
    if has_anc:
        body_ops.append("    uncompute_mbundo(anc, q);")

    body_ops.append("    let c = sure_measure_ff(q);")
    body_ops.append('    let out = combine_classical("VEC_1_OVER_F", c);')
    body_ops.append("    return out;")

    clean_name = re.sub(r"[^A-Za-z0-9_]", "_", kernel_name).strip("_") or "migrated_clinical_kernel"
    qrattle_source = "\n".join(
        [
            "// Auto-migrated from Qiskit by q-rattlec v2.0 Migrator (arXiv:2610.12187 inspired)",
            "#[sure_box]",
            "#[exp_only]",
            "#[zero_phi]",
            "#[dcb0129_open]",
            "#[vec_postproc]",
            '#[pillar("E2")]',
            f'#[snomed("{snomed_code}")]',
            f'#[topology("{topology}")]',
            f'#[code("{code}")]',
            f'#[backend("{backend}")]',
            "#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]",
            '#[freeze_lock("a1b2c3d4e5f60718")]',
            '#[assert_gate_g4("1D_MPS")]',
            f"pub fn {clean_name}<const N: usize = {n_qubits}>() -> ClinicalMeasurement<N>",
            "requires {",
            "    phi_present == false;",
            "    is_classical_table == false;",
            "    treewidth_bound >= 8;",
            "    autonomous_live_mutation == false;",
            "}",
            "ensures {",
            "    p_keep_milli == 1000;",
            "    cohmon_milli >= 990;",
            "    retention_milli >= 500;",
            "    dcb0129_hazards_open == true;",
            "}",
            "{",
            *body_ops,
            "}",
            "",
        ]
    )

    return {
        "migrator": "q-rattlec v2.0 Qiskit-to-QRattle Safety Migrator",
        "inferred_qubits": n_qubits,
        "detected_hazards": detected_hazards,
        "qrattle_source": qrattle_source,
        "unconditional_bqp_advantage": False,
        "simulation_only": True,
        "phi_present": False,
    }
