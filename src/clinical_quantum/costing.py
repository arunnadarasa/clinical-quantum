"""Upfront Multi-Vendor Public FinOps Costing, Quantinuum HQC Attribution & Budget Governance.

Implements transparent pre-flight cost estimation across four publicly documented cloud quantum
pricing models prior to any emulator or QPU submission:

  1. **Quantinuum Nexus / System Model H-Series HQC Formula** (publicly documented at
     ``https://docs.quantinuum.com/``):

         HQC = 5 + ((N_1q + 10 * N_2q + 5 * N_m) / 5000) * C

     where ``N_1q`` = physical 1-qubit gates, ``N_2q`` = physical 2-qubit gates, ``N_m`` =
     measurement/init/reset operations (all including conditional blocks), and ``C`` = shots.
  2. **IQM Resonance Pay-As-You-Go Credits/s** (publicly documented at ``https://docs.iqm.tech/``):
     ``Credits = payg_rate_cr_per_s * runtime_s`` (free ``emerald:mock`` / ``garnet:mock`` = 0.00 cr/s;
     ``sirius:mock`` = 0.67 cr/s non-zero simulator billing trap blocked by OpenMedQ-MW).
  3. **IBM Quantum Runtime Units (RUs)** (publicly documented at ``https://quantum.cloud.ibm.com/``):
     ``RU = qpu_execution_seconds`` (Open Plan 600 s / 10 min cycle cap; local Aer = 0.00 RU).
  4. **IonQ Cloud / Per-Shot Reference** (publicly documented at ``https://docs.ionq.com/``):
     ``USD = task_fee + per_shot_usd * shots`` (calibrated cloud simulator twins = $0.00).

Also supports native live circuit-count introspection from ``pytket.Circuit``,
``qiskit.QuantumCircuit``, and compiled ``guppylang`` 1.3 ``HUGR`` packages, plus optional
neutral-atom SSM / qLDPC architectural sizing without fabricating cross-vendor currency conversions.
"""
from __future__ import annotations

import math
from dataclasses import asdict, dataclass, field
from typing import Any


HOSTED_ZERO_HQC_BACKENDS: frozenset[str] = frozenset(
    {
        "local_exact",
        "local_selene_sim",
        "qiskit_dry_run",
        "cudaq_local_sim",
        "cq_sqale_dry_run",
        "AerUnitary",
        "H2-1E",
        "H2-1LE",
        "H2-Emulator",
        "Helios-1E",
        "Helios-1E-lite",
        "Selene",
        "SelenePlus",
    }
)


@dataclass(frozen=True)
class CircuitOperationCounts:
    """Physical operation counts for a single circuit, explicitly including conditional blocks."""

    label: str
    n_1q: int
    n_2q: int
    n_m: int
    conditional_blocks: int = 0
    conditional_n_1q: int = 0
    conditional_n_2q: int = 0
    conditional_n_m: int = 0
    source_sdk: str = "manual"
    n_qubits: int = 0

    def __post_init__(self) -> None:
        for fld in (
            "n_1q",
            "n_2q",
            "n_m",
            "conditional_blocks",
            "conditional_n_1q",
            "conditional_n_2q",
            "conditional_n_m",
            "n_qubits",
        ):
            if getattr(self, fld) < 0:
                raise ValueError(f"{fld} must be non-negative, got {getattr(self, fld)}")

    @property
    def total_n_1q(self) -> int:
        return self.n_1q + self.conditional_n_1q

    @property
    def total_n_2q(self) -> int:
        return self.n_2q + self.conditional_n_2q

    @property
    def total_n_m(self) -> int:
        return self.n_m + self.conditional_n_m

    def to_dict(self) -> dict[str, Any]:
        d = asdict(self)
        d["total_n_1q"] = self.total_n_1q
        d["total_n_2q"] = self.total_n_2q
        d["total_n_m"] = self.total_n_m
        return d


@dataclass(frozen=True)
class HQCCostEstimate:
    """Exact pre-flight Hardware Quantum Credit (HQC) quote for one circuit execution."""

    label: str
    shots: int
    total_n_1q: int
    total_n_2q: int
    total_n_m: int
    conditional_blocks: int
    base_fee_hqc: float
    variable_hqc: float
    total_hqc: float
    conditional_hqc_share: float
    marginal_hqc_per_1000_shots: float
    source_sdk: str = "manual"
    formula: str = "HQC = 5 + ((N_1q + 10*N_2q + 5*N_m) / 5000) * C"
    formula_attribution: str = "Quantinuum Nexus / System Model H-Series public HQC specification (https://docs.quantinuum.com/)"

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass(frozen=True)
class NeutralAtomResourceSummary:
    """Vendor-neutral neutral-atom resource summary (Neutral-Atom SSM / qLDPC HGPCode & BBCode)."""

    label: str
    logical_qubits: int
    estimated_t_gates: int
    sqale_100q_hgp58_blocks_needed: int
    bb72_blocks_needed: int
    ssm_folded_physical_atoms_est: int
    surface_code_physical_qubits_est: int
    qubit_reduction_vs_surface_x: float
    dry_run_default: bool = True
    disclosure: str = (
        "Neutral-atom SSM/qLDPC estimate is architectural planning only (not an HQC quote; "
        "Superstaq cloud submissions strictly enforce method='dry-run' by default)."
    )

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass(frozen=True)
class BatchHQCCostEstimate:
    """Aggregated upfront HQC estimate across a multi-circuit clinical experiment (e.g., LKW / QED)."""

    study_name: str
    circuit_estimates: list[HQCCostEstimate]
    total_shots: int
    total_hqc_if_billable_qpu: float
    effective_hqc_for_backend: float
    backend_name: str
    is_zero_hqc_hosted_or_local: bool

    def to_dict(self) -> dict[str, Any]:
        return {
            "study_name": self.study_name,
            "backend_name": self.backend_name,
            "is_zero_hqc_hosted_or_local": self.is_zero_hqc_hosted_or_local,
            "n_circuits": len(self.circuit_estimates),
            "total_shots": self.total_shots,
            "total_hqc_if_billable_qpu": self.total_hqc_if_billable_qpu,
            "effective_hqc_for_backend": self.effective_hqc_for_backend,
            "circuit_estimates": [c.to_dict() for c in self.circuit_estimates],
        }


@dataclass(frozen=True)
class BudgetAuthorization:
    """Pre-flight organizational access authorization record."""

    authorized: bool
    organization: str
    backend_name: str
    requested_effective_hqc: float
    reference_billable_qpu_hqc: float
    remaining_study_budget_hqc: float
    reasons: list[str] = field(default_factory=list)

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass
class TrustBudgetPolicy:
    """Organizational HQC access policy for NHS Trusts, CCIO pilots, and academic partners."""

    organization: str = "NHS Clinical Quantum Pilot (Default Safe Policy)"
    max_hqc_per_job: float = 0.0
    max_hqc_per_study: float = 0.0
    allow_billable_hardware: bool = False
    spent_hqc: float = 0.0
    zero_hqc_backends: frozenset[str] = HOSTED_ZERO_HQC_BACKENDS

    def authorize_submission(self, batch: BatchHQCCostEstimate) -> BudgetAuthorization:
        """Check budget & access policy strictly BEFORE submitting to emulator or hardware."""
        reasons: list[str] = []
        eff = batch.effective_hqc_for_backend

        if not batch.is_zero_hqc_hosted_or_local and not self.allow_billable_hardware:
            reasons.append(
                f"Backend '{batch.backend_name}' is billable QPU hardware and allow_billable_hardware=False."
            )
        if eff > self.max_hqc_per_job + 1e-12:
            reasons.append(
                f"Effective job cost ({eff:.4f} HQC) exceeds max_hqc_per_job ({self.max_hqc_per_job:.4f} HQC)."
            )
        if self.spent_hqc + eff > self.max_hqc_per_study + 1e-12:
            reasons.append(
                f"Cumulative study spend ({self.spent_hqc + eff:.4f} HQC) exceeds max_hqc_per_study ({self.max_hqc_per_study:.4f} HQC)."
            )

        ok = len(reasons) == 0
        rem = max(0.0, self.max_hqc_per_study - (self.spent_hqc + (eff if ok else 0.0)))
        return BudgetAuthorization(
            authorized=ok,
            organization=self.organization,
            backend_name=batch.backend_name,
            requested_effective_hqc=round(eff, 6),
            reference_billable_qpu_hqc=round(batch.total_hqc_if_billable_qpu, 6),
            remaining_study_budget_hqc=round(rem, 6),
            reasons=reasons,
        )


class CircuitCountExtractor:
    """Native live gate- and conditional-block extractor for pytket, Qiskit, and guppylang HUGR."""

    _PYTKET_IGNORE_OPS: frozenset[str] = frozenset(
        {"Barrier", "Phase", "Noop", "ClassicalTransform", "SetBits", "CopyBits", "RangePredicate", "WASM"}
    )
    _PYTKET_MEAS_OPS: frozenset[str] = frozenset({"Measure", "Reset", "Collapse"})
    _QISKIT_IGNORE_OPS: frozenset[str] = frozenset(
        {"barrier", "delay", "store", "snapshot", "global_phase", "save_statevector", "save_density_matrix"}
    )
    _QISKIT_MEAS_OPS: frozenset[str] = frozenset({"measure", "reset", "initialize"})
    _QISKIT_CONTROL_FLOW_OPS: frozenset[str] = frozenset({"if_else", "switch_case", "while_loop", "for_loop"})
    _HUGR_MEAS_INIT_OPS: frozenset[str] = frozenset(
        {"QAlloc", "TryQAlloc", "Reset", "Measure", "MeasureFree", "MeasureLeaked", "LazyMeasure", "LazyMeasureReset"}
    )
    _HUGR_IGNORE_OPS: frozenset[str] = frozenset({"QFree", "Read", "Discard", "TryQAlloc"})

    @classmethod
    def from_pytket(
        cls,
        circuit: Any,
        *,
        label: str | None = None,
        include_qubit_initializations: bool = True,
    ) -> CircuitOperationCounts:
        """Extract exact N_1q, N_2q, N_m, and conditional ops from a live ``pytket.Circuit``."""
        if not hasattr(circuit, "get_commands") or not hasattr(circuit, "n_qubits"):
            raise TypeError(f"Expected pytket.Circuit, got {type(circuit).__name__}")

        n_qubits = int(circuit.n_qubits)
        n_1q = 0
        n_2q = 0
        n_m = n_qubits if include_qubit_initializations else 0
        cond_blocks = 0
        cond_1q = 0
        cond_2q = 0
        cond_m = 0

        for cmd in circuit.get_commands():
            op = cmd.op
            op_type_name = getattr(op.type, "name", str(op.type))
            is_cond = False
            while op_type_name == "Conditional":
                is_cond = True
                op = op.op
                op_type_name = getattr(op.type, "name", str(op.type))

            n_q = len(cmd.qubits)
            if op_type_name in cls._PYTKET_IGNORE_OPS or n_q == 0:
                continue

            if is_cond:
                cond_blocks += 1

            if op_type_name in cls._PYTKET_MEAS_OPS:
                if is_cond:
                    cond_m += n_q
                else:
                    n_m += n_q
            elif n_q == 1:
                if is_cond:
                    cond_1q += 1
                else:
                    n_1q += 1
            elif n_q == 2:
                if is_cond:
                    cond_2q += 1
                else:
                    n_2q += 1
            else:
                # Conservative 3+ qubit decomposition (e.g. Toffoli/CCX -> 6 CX + 9 1q)
                decomp_2q = 6 * (n_q - 2)
                decomp_1q = 9 * (n_q - 2)
                if is_cond:
                    cond_2q += decomp_2q
                    cond_1q += decomp_1q
                else:
                    n_2q += decomp_2q
                    n_1q += decomp_1q

        lbl = label or getattr(circuit, "name", None) or f"pytket_{n_qubits}q"
        return CircuitOperationCounts(
            label=str(lbl),
            n_1q=n_1q,
            n_2q=n_2q,
            n_m=n_m,
            conditional_blocks=cond_blocks,
            conditional_n_1q=cond_1q,
            conditional_n_2q=cond_2q,
            conditional_n_m=cond_m,
            source_sdk="pytket",
            n_qubits=n_qubits,
        )

    @classmethod
    def from_qiskit(
        cls,
        circuit: Any,
        *,
        label: str | None = None,
        include_qubit_initializations: bool = True,
    ) -> CircuitOperationCounts:
        """Extract exact N_1q, N_2q, N_m, and conditional blocks from a live ``qiskit.QuantumCircuit``."""
        if not hasattr(circuit, "data") or not hasattr(circuit, "num_qubits"):
            raise TypeError(f"Expected qiskit.QuantumCircuit, got {type(circuit).__name__}")

        n_qubits = int(circuit.num_qubits)
        acc = {
            "n_1q": 0,
            "n_2q": 0,
            "n_m": n_qubits if include_qubit_initializations else 0,
            "cond_blocks": 0,
            "cond_1q": 0,
            "cond_2q": 0,
            "cond_m": 0,
        }

        def _walk(qc_obj: Any, in_cond: bool) -> None:
            for inst in qc_obj.data:
                op = inst.operation
                name = str(getattr(op, "name", "")).lower()
                if name in cls._QISKIT_IGNORE_OPS:
                    continue

                blocks = getattr(op, "blocks", None)
                if name in cls._QISKIT_CONTROL_FLOW_OPS or (blocks and len(blocks) > 0):
                    for blk in blocks or ():
                        acc["cond_blocks"] += 1
                        _walk(blk, in_cond=True)
                    continue

                legacy_cond = getattr(op, "condition", None) is not None
                eff_cond = in_cond or legacy_cond
                if legacy_cond and not in_cond:
                    acc["cond_blocks"] += 1

                nq = int(getattr(op, "num_qubits", len(inst.qubits)))
                if nq == 0:
                    continue

                if name in cls._QISKIT_MEAS_OPS:
                    acc["cond_m" if eff_cond else "n_m"] += nq
                elif nq == 1:
                    acc["cond_1q" if eff_cond else "n_1q"] += 1
                elif nq == 2:
                    acc["cond_2q" if eff_cond else "n_2q"] += 1
                else:
                    acc["cond_2q" if eff_cond else "n_2q"] += 6 * (nq - 2)
                    acc["cond_1q" if eff_cond else "n_1q"] += 9 * (nq - 2)

        _walk(circuit, in_cond=False)
        lbl = label or getattr(circuit, "name", None) or f"qiskit_{n_qubits}q"
        return CircuitOperationCounts(
            label=str(lbl),
            n_1q=acc["n_1q"],
            n_2q=acc["n_2q"],
            n_m=acc["n_m"],
            conditional_blocks=acc["cond_blocks"],
            conditional_n_1q=acc["cond_1q"],
            conditional_n_2q=acc["cond_2q"],
            conditional_n_m=acc["cond_m"],
            source_sdk="qiskit",
            n_qubits=n_qubits,
        )

    @classmethod
    def from_guppy_hugr(
        cls,
        guppy_or_hugr: Any,
        *,
        label: str | None = None,
    ) -> CircuitOperationCounts:
        """Extract exact N_1q, N_2q, N_m, and conditional CFG/Case ops from a ``guppylang`` or ``HUGR`` object.

        Note: HUGR explicitly includes ``QAlloc`` nodes for every qubit initialization, so
        ``N_m`` naturally counts initializations, measurements, and resets with zero double-counting.
        """
        pkg_or_mod = guppy_or_hugr
        auto_name = None
        if hasattr(guppy_or_hugr, "compile") and callable(guppy_or_hugr.compile) and not hasattr(guppy_or_hugr, "modules"):
            auto_name = getattr(guppy_or_hugr, "name", None) or getattr(guppy_or_hugr, "__name__", None)
            pkg_or_mod = guppy_or_hugr.compile()

        if hasattr(pkg_or_mod, "modules"):
            modules = list(pkg_or_mod.modules)
        elif hasattr(pkg_or_mod, "nodes"):
            modules = [pkg_or_mod]
        else:
            raise TypeError(f"Expected guppy function, hugr.Package, or hugr.Hugr, got {type(guppy_or_hugr).__name__}")

        n_1q = 0
        n_2q = 0
        n_m = 0
        cond_1q = 0
        cond_2q = 0
        cond_m = 0
        qalloc_total = 0
        active_cond_block_ids: set[tuple[int, int]] = set()
        fn_name: str | None = auto_name

        for mi, mod in enumerate(modules):
            # Identify entry DataflowBlock of each CFG so branch blocks (non-entry) are flagged conditional.
            cfg_entry_block: dict[int, int] = {}
            cfg_df_blocks: dict[int, list[int]] = {}
            for node, ndata in mod.nodes():
                op_cls = type(ndata.op).__name__
                if op_cls == "FuncDefn" and fn_name is None:
                    fn_name = getattr(ndata.op, "f_name", None)
                if op_cls == "DataflowBlock":
                    parent = mod[node].parent
                    if parent is not None and type(mod[parent].op).__name__ == "CFG":
                        cfg_df_blocks.setdefault(parent.idx, []).append(node.idx)
            for cfg_id, blk_ids in cfg_df_blocks.items():
                if len(blk_ids) > 1:
                    cfg_entry_block[cfg_id] = min(blk_ids)

            def _conditional_block_id(nd: Any) -> int | None:
                cur = mod[nd].parent
                while cur is not None:
                    c_op = type(mod[cur].op).__name__
                    if c_op == "Case":
                        return int(cur.idx)
                    if c_op == "DataflowBlock":
                        par = mod[cur].parent
                        if par is not None and par.idx in cfg_entry_block and cur.idx != cfg_entry_block[par.idx]:
                            return int(cur.idx)
                    cur = mod[cur].parent
                return None

            for node, ndata in mod.nodes():
                op = ndata.op
                if type(op).__name__ != "ExtOp":
                    continue
                op_def = op.op_def() if hasattr(op, "op_def") else getattr(op, "_op_def", None)
                if op_def is None:
                    continue
                op_name = str(getattr(op_def, "name", ""))

                # Count qubit arity directly from the HUGR polymorphic function signature
                in_q = 0
                out_q = 0
                try:
                    sig_body = op_def.signature.poly_func.body
                    in_q = sum(1 for t in sig_body.input if "Qubit" in repr(t))
                    out_q = sum(1 for t in sig_body.output if "Qubit" in repr(t))
                except Exception:
                    pass

                cond_blk = _conditional_block_id(node)
                is_cond = cond_blk is not None

                if op_name in cls._HUGR_MEAS_INIT_OPS:
                    if op_name in ("QAlloc", "TryQAlloc"):
                        qalloc_total += 1
                    if is_cond and cond_blk is not None:
                        active_cond_block_ids.add((mi, cond_blk))
                        cond_m += 1
                    else:
                        n_m += 1
                    continue

                if op_name in cls._HUGR_IGNORE_OPS or (in_q == 0 and out_q == 0):
                    continue

                if in_q == 1 and out_q == 1:
                    if is_cond and cond_blk is not None:
                        active_cond_block_ids.add((mi, cond_blk))
                        cond_1q += 1
                    else:
                        n_1q += 1
                elif in_q == 2 and out_q == 2:
                    if is_cond and cond_blk is not None:
                        active_cond_block_ids.add((mi, cond_blk))
                        cond_2q += 1
                    else:
                        n_2q += 1
                elif in_q >= 3 and out_q >= 3:
                    if is_cond and cond_blk is not None:
                        active_cond_block_ids.add((mi, cond_blk))
                        cond_2q += 6 * (in_q - 2)
                        cond_1q += 9 * (in_q - 2)
                    else:
                        n_2q += 6 * (in_q - 2)
                        n_1q += 9 * (in_q - 2)

        lbl = label or fn_name or f"guppy_hugr_{qalloc_total}q"
        return CircuitOperationCounts(
            label=str(lbl),
            n_1q=n_1q,
            n_2q=n_2q,
            n_m=n_m,
            conditional_blocks=len(active_cond_block_ids),
            conditional_n_1q=cond_1q,
            conditional_n_2q=cond_2q,
            conditional_n_m=cond_m,
            source_sdk="guppylang_hugr",
            n_qubits=qalloc_total,
        )

    @classmethod
    def extract(
        cls,
        circuit: Any,
        *,
        label: str | None = None,
        include_qubit_initializations: bool = True,
    ) -> CircuitOperationCounts:
        """Auto-detect ``pytket.Circuit``, ``qiskit.QuantumCircuit``, or ``guppylang``/``HUGR``."""
        if isinstance(circuit, CircuitOperationCounts):
            return circuit
        mod_name = type(circuit).__module__
        if "pytket" in mod_name or (hasattr(circuit, "get_commands") and hasattr(circuit, "n_qubits")):
            return cls.from_pytket(circuit, label=label, include_qubit_initializations=include_qubit_initializations)
        if "qiskit" in mod_name or (hasattr(circuit, "data") and hasattr(circuit, "num_qubits")):
            return cls.from_qiskit(circuit, label=label, include_qubit_initializations=include_qubit_initializations)
        if "hugr" in mod_name or "guppy" in mod_name or hasattr(circuit, "modules") or hasattr(circuit, "compile"):
            return cls.from_guppy_hugr(circuit, label=label)
        raise TypeError(
            f"Unsupported circuit object {type(circuit).__name__} ({mod_name}); "
            "expected pytket.Circuit, qiskit.QuantumCircuit, guppylang function, or hugr.Package."
        )


class HQCCostEstimator:
    """Exact pre-flight HQC calculator for single circuits, live SDK circuits, and multi-circuit studies."""

    BASE_FEE_HQC: float = 5.0
    WEIGHT_1Q: float = 1.0
    WEIGHT_2Q: float = 10.0
    WEIGHT_M: float = 5.0
    DENOMINATOR: float = 5000.0

    @classmethod
    def counts_from_circuit(
        cls,
        circuit: Any,
        *,
        label: str | None = None,
        include_qubit_initializations: bool = True,
    ) -> CircuitOperationCounts:
        """Extract physical gate and conditional-block counts directly from pytket, Qiskit, or guppylang/HUGR."""
        return CircuitCountExtractor.extract(
            circuit,
            label=label,
            include_qubit_initializations=include_qubit_initializations,
        )

    @classmethod
    def estimate_circuit(cls, counts: CircuitOperationCounts, shots: int) -> HQCCostEstimate:
        """Calculate HQC = 5 + ((N_1q + 10*N_2q + 5*N_m) / 5000) * C including conditional blocks."""
        if shots <= 0:
            raise ValueError(f"shots must be positive, got {shots}")

        weighted_ops = (
            cls.WEIGHT_1Q * counts.total_n_1q
            + cls.WEIGHT_2Q * counts.total_n_2q
            + cls.WEIGHT_M * counts.total_n_m
        )
        cond_ops = (
            cls.WEIGHT_1Q * counts.conditional_n_1q
            + cls.WEIGHT_2Q * counts.conditional_n_2q
            + cls.WEIGHT_M * counts.conditional_n_m
        )
        variable_hqc = (weighted_ops / cls.DENOMINATOR) * float(shots)
        cond_hqc = (cond_ops / cls.DENOMINATOR) * float(shots)
        total_hqc = cls.BASE_FEE_HQC + variable_hqc
        marginal_1k = (weighted_ops / cls.DENOMINATOR) * 1000.0

        return HQCCostEstimate(
            label=counts.label,
            shots=int(shots),
            total_n_1q=counts.total_n_1q,
            total_n_2q=counts.total_n_2q,
            total_n_m=counts.total_n_m,
            conditional_blocks=counts.conditional_blocks,
            base_fee_hqc=cls.BASE_FEE_HQC,
            variable_hqc=round(variable_hqc, 6),
            total_hqc=round(total_hqc, 6),
            conditional_hqc_share=round(cond_hqc, 6),
            marginal_hqc_per_1000_shots=round(marginal_1k, 6),
            source_sdk=counts.source_sdk,
        )

    @classmethod
    def estimate_from_circuit(
        cls,
        circuit: Any,
        shots: int,
        *,
        label: str | None = None,
        include_qubit_initializations: bool = True,
    ) -> HQCCostEstimate:
        """One-call live HQC quote directly from a ``pytket``, ``qiskit``, or ``guppylang``/``HUGR`` circuit."""
        counts = cls.counts_from_circuit(
            circuit,
            label=label,
            include_qubit_initializations=include_qubit_initializations,
        )
        return cls.estimate_circuit(counts, shots=shots)

    @classmethod
    def estimate_neutral_atom_summary(
        cls,
        counts: CircuitOperationCounts,
        *,
        logical_qubits_override: int | None = None,
    ) -> NeutralAtomResourceSummary:
        """Compute an optional Neutral-Atom-style neutral-atom SSM / qLDPC architectural summary."""
        n_l = max(1, int(logical_qubits_override or counts.n_qubits or 6))
        # Approximate T-gate budget from continuous 1q rotations (~15 T/non-Clifford approx) + 2q baseline
        est_t = max(100, counts.total_n_1q * 15 + counts.total_n_2q * 4)
        # HGPCode [[58,16,3]] = 16 logical qubits per 100-atom UK NQCC Sqale block; BBCode [[72,12,6]] = 12 logical
        hgp_blocks = int(math.ceil(n_l / 16.0))
        bb72_blocks = int(math.ceil(n_l / 12.0))
        # Calibrated to OpenMedQ Stage 5 ProQure ratios (SSM ~1.52x fewer qubits than Surface Code)
        sc_phys = int(round(n_l * 746.07))
        ssm_phys = int(round(n_l * 492.40))
        return NeutralAtomResourceSummary(
            label=counts.label,
            logical_qubits=n_l,
            estimated_t_gates=est_t,
            sqale_100q_hgp58_blocks_needed=hgp_blocks,
            bb72_blocks_needed=bb72_blocks,
            ssm_folded_physical_atoms_est=ssm_phys,
            surface_code_physical_qubits_est=sc_phys,
            qubit_reduction_vs_surface_x=round(sc_phys / max(1, ssm_phys), 2),
        )

    @classmethod
    def estimate_batch(
        cls,
        study_name: str,
        circuits_and_shots: list[tuple[CircuitOperationCounts, int]],
        backend_name: str = "Helios-1E-lite",
        zero_hqc_backends: frozenset[str] = HOSTED_ZERO_HQC_BACKENDS,
    ) -> BatchHQCCostEstimate:
        """Compute upfront batch HQC for an entire clinical workflow (e.g., LKW + QED)."""
        ests = [cls.estimate_circuit(c, s) for c, s in circuits_and_shots]
        total_shots = sum(e.shots for e in ests)
        total_qpu_hqc = round(sum(e.total_hqc for e in ests), 6)
        is_free = backend_name in zero_hqc_backends
        return BatchHQCCostEstimate(
            study_name=study_name,
            circuit_estimates=ests,
            total_shots=total_shots,
            total_hqc_if_billable_qpu=total_qpu_hqc,
            effective_hqc_for_backend=0.0 if is_free else total_qpu_hqc,
            backend_name=backend_name,
            is_zero_hqc_hosted_or_local=is_free,
        )


@dataclass(frozen=True)
class MultiVendorFinOpsQuote:
    """Transparent public-documentation FinOps quote across major quantum cloud pricing models."""

    vendor_model: str
    backend: str
    formula_display: str
    public_docs_source: str
    unit: str
    reference_billable_cost: float
    effective_cost_under_mw_lock: float
    allowed_under_zero_cost_lock: bool
    finops_verdict: str

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


class MultiVendorFinOpsEstimator:
    """Multi-vendor public pre-flight cost calculator honoring OpenMedQ-MW $0.00 default locks."""

    @classmethod
    def estimate(
        cls,
        *,
        vendor_model: str,
        backend: str,
        n_1q: int = 112,
        n_2q: int = 48,
        n_m: int = 18,
        shots: int = 1000,
        est_runtime_s: float = 12.0,
        allow_paid_qpu: bool = False,
    ) -> MultiVendorFinOpsQuote:
        vm = vendor_model.strip().lower()
        bk = backend.strip()
        bk_low = bk.lower()

        if vm == "quantinuum_hqc":
            q = HQCCostEstimator.estimate_circuit(
                CircuitOperationCounts(label="preflight", n_1q=n_1q, n_2q=n_2q, n_m=n_m),
                shots=shots,
            )
            is_free = bk in HOSTED_ZERO_HQC_BACKENDS or bk_low in ("local_selene_sim", "helios-1e-lite", "h2-1e")
            allowed = is_free or allow_paid_qpu
            return MultiVendorFinOpsQuote(
                vendor_model="quantinuum_hqc",
                backend=bk,
                formula_display="HQC = 5 + ((N_1q + 10*N_2q + 5*N_m) / 5000) * C",
                public_docs_source="Quantinuum Nexus public HQC docs (https://docs.quantinuum.com/)",
                unit="HQC",
                reference_billable_cost=round(q.total_hqc, 2),
                effective_cost_under_mw_lock=0.0 if is_free else round(q.total_hqc, 2),
                allowed_under_zero_cost_lock=allowed,
                finops_verdict=(
                    "FINOPS-PASS: 0.00 HQC hosted/local Quantinuum emulator permitted."
                    if is_free
                    else (
                        "FINOPS-AUTHORIZED: Billable Quantinuum QPU explicitly authorized."
                        if allow_paid_qpu
                        else f"FINOPS-BLOCK: Billable Quantinuum QPU '{bk}' ({q.total_hqc:.2f} HQC) blocked under 0.00 HQC lock."
                    )
                ),
            )

        if vm == "iqm_resonance_cr":
            if bk_low in ("emerald:mock", "garnet:mock", "local_sim"):
                rate = 0.0
            elif bk_low == "sirius:mock":
                rate = 0.67
            else:
                rate = 1.50  # Indicative paid QPU PAYG rate
            ref_cr = round(rate * max(0.0, float(est_runtime_s)), 2)
            is_free = rate == 0.0
            allowed = is_free or allow_paid_qpu
            return MultiVendorFinOpsQuote(
                vendor_model="iqm_resonance_cr",
                backend=bk,
                formula_display="Credits = payg_rate_cr_per_s * runtime_s",
                public_docs_source="IQM Resonance public Server API & billing docs (https://docs.iqm.tech/)",
                unit="IQM credits",
                reference_billable_cost=ref_cr,
                effective_cost_under_mw_lock=0.0 if is_free else ref_cr,
                allowed_under_zero_cost_lock=allowed,
                finops_verdict=(
                    f"FINOPS-PASS: 0.00 cr free IQM mock '{bk}' permitted."
                    if is_free
                    else (
                        f"FINOPS-BLOCK: '{bk}' bills {rate:.2f} cr/s ({ref_cr:.2f} cr trap) — blocked under 0.00 cr default lock."
                        if not allow_paid_qpu
                        else f"FINOPS-AUTHORIZED: IQM '{bk}' ({ref_cr:.2f} cr) explicitly authorized."
                    )
                ),
            )

        if vm == "ibm_quantum_ru":
            is_free = bk_low in ("aer_simulator", "fake_heron_local", "local_sim")
            ref_ru = round(max(0.0, float(est_runtime_s)), 2)
            allowed = is_free or allow_paid_qpu
            return MultiVendorFinOpsQuote(
                vendor_model="ibm_quantum_ru",
                backend=bk,
                formula_display="Runtime Units (RU) = QPU_execution_seconds (Open Plan 600s/cycle)",
                public_docs_source="IBM Quantum Platform public pricing docs (https://quantum.cloud.ibm.com/)",
                unit="RU (s)",
                reference_billable_cost=ref_ru,
                effective_cost_under_mw_lock=0.0 if is_free else ref_ru,
                allowed_under_zero_cost_lock=allowed,
                finops_verdict=(
                    "FINOPS-PASS: 0.00 RU local Aer / FakeBackend permitted."
                    if is_free
                    else (
                        f"FINOPS-BLOCK: IBM QPU '{bk}' consumes ~{ref_ru:.1f} s RU; blocked under 0.00 RU default lock."
                        if not allow_paid_qpu
                        else f"FINOPS-AUTHORIZED: IBM QPU '{bk}' ({ref_ru:.1f} s RU) explicitly authorized."
                    )
                ),
            )

        if vm == "ionq_cloud_usd":
            is_free = bk_low in ("simulator", "forte-enterprise-1:sim", "aria-1:sim", "local_sim")
            # Public AWS Braket / IonQ indicative per-shot structure ($0.30 task + $0.08/shot Forte ref)
            ref_usd = round(0.30 + 0.08 * int(shots), 2)
            allowed = is_free or allow_paid_qpu
            return MultiVendorFinOpsQuote(
                vendor_model="ionq_cloud_usd",
                backend=bk,
                formula_display="USD = task_fee ($0.30) + per_shot_usd ($0.08 ref) * shots",
                public_docs_source="IonQ Cloud & AWS Braket public pricing docs (https://docs.ionq.com/)",
                unit="USD",
                reference_billable_cost=ref_usd,
                effective_cost_under_mw_lock=0.0 if is_free else ref_usd,
                allowed_under_zero_cost_lock=allowed,
                finops_verdict=(
                    f"FINOPS-PASS: $0.00 IonQ calibrated noise simulator '{bk}' permitted."
                    if is_free
                    else (
                        f"FINOPS-BLOCK: Billable IonQ QPU '{bk}' (~${ref_usd:.2f} USD) blocked under $0.00 default lock."
                        if not allow_paid_qpu
                        else f"FINOPS-AUTHORIZED: IonQ QPU '{bk}' (~${ref_usd:.2f} USD) explicitly authorized."
                    )
                ),
            )

        if vm == "qureka_credits":
            is_free = bk_low in ("local_aer_sim", "local_sim", "default.qubit", "lightning.qubit")
            if is_free:
                ref_cr = 0.0
                formula = "Local $0.00 simulator (Aer / default.qubit / local CUDA-Q)"
            elif bk_low == "iqm.garnet":
                ref_cr = round(45.05 + 0.22 * int(shots), 2)
                formula = "QuREKA Credits = 45.05/job + 0.22 * shots (IQM Garnet, upfront)"
            elif bk_low == "iqm.emerald":
                ref_cr = round(45.05 + 0.25 * int(shots), 2)
                formula = "QuREKA Credits = 45.05/job + 0.25 * shots (IQM Emerald, upfront)"
            elif bk_low == "sdt.qubesim-mimiq":
                billed_min = max(1, min(180, int(math.ceil(max(0.01, float(est_runtime_s)) / 60.0))))
                ref_cr = round(20.63 * billed_min, 2)
                formula = f"QuREKA Credits = 20.63/min * {billed_min} billed min (MIMIQ emulator IS billable!)"
            elif bk_low in ("ionq.forte-1", "ionq.forte-enterprise-1"):
                # VENDOR_DYNAMIC (exact r_1q/r_2q live in QuREKA Cost Calculator; non-zero gatexshot proxy)
                debias_note = " [Debiasing AUTO-ON >=500 shots: higher min charge]" if int(shots) >= 500 else ""
                ref_cr = round(max(1.0, ((int(n_1q) * 0.00022 + int(n_2q) * 0.000975) * int(shots))), 2)
                formula = f"VENDOR_DYNAMIC: (N_1q*r_1q + N_2q*r_2q)*shots (3+q=6*(N-2) 2q){debias_note}"
            else:
                # sdt.kreo-sc20 or other paid QuREKA cloud target
                ref_cr = round(45.05 + 0.22 * int(shots), 2)
                formula = "QuREKA FIXED cloud target (check live GET /api/devices creditPolicy)"
            allowed = is_free or allow_paid_qpu
            return MultiVendorFinOpsQuote(
                vendor_model="qureka_credits",
                backend=bk,
                formula_display=formula,
                public_docs_source="QuREKA / QubeStack public billing docs (https://docs.qureka.io/en/credits/ & ionq-billing/)",
                unit="QuREKA credits",
                reference_billable_cost=ref_cr,
                effective_cost_under_mw_lock=0.0 if is_free else ref_cr,
                allowed_under_zero_cost_lock=allowed,
                finops_verdict=(
                    f"FINOPS-PASS: 0.00 QuREKA credits local simulator '{bk}' permitted."
                    if is_free
                    else (
                        f"FINOPS-BLOCK: QuREKA cloud target '{bk}' (~{ref_cr:.2f} QuREKA credits; FAILED/CANCELLED non-refundable) blocked under 0.00 default lock."
                        if not allow_paid_qpu
                        else f"FINOPS-AUTHORIZED: QuREKA '{bk}' (~{ref_cr:.2f} QuREKA credits) explicitly authorized."
                    )
                ),
            )

        raise ValueError(
            f"Unsupported vendor_model {vendor_model!r}. Choose from: "
            "quantinuum_hqc, iqm_resonance_cr, ibm_quantum_ru, ionq_cloud_usd, qureka_credits."
        )
