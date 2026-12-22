/-
  Clinical Quantum / OpenMedQ-MW (v0.1.0) — Machine-Checked Lean 4 Clinical Quantum Middleware Safety Proofs.
  Zero `sorry`, zero custom axioms, pure Lean 4 core (verified directly via `lean formal/ClinicalQuantumMiddleware.lean`).

  Author: Arun Nadarasa — Innovation Fellow (Cohort 5), Mid and South Essex NHS Foundation Trust;
  NHS Clinical Entrepreneur (Cohort 8); QuESP Cohort 1; ISPPA, London, UK.
-/

namespace OpenMedQMW

inductive Topology where
  | heavyHex
  | squareGrid
  | starResonator
  | allToAll
  | reconfigurableNeutralAtom
  | photonicFBQC
  | classicalOnly
  deriving DecidableEq, Repr

inductive Encoding where
  | raw
  | dfs2
  | dfs3
  | surfaceD3
  | colorSurfaceBridge
  | bbQldpc
  | analogRydberg
  deriving DecidableEq, Repr

structure MiddlewareRequest where
  phiPresent : Bool
  isClassicalTable : Bool
  dcb0129HazardsOpen : Bool
  autonomousLiveMutation : Bool
  allowPaidQpu : Bool
  paygCentiRate : Nat
  retentionMilli : Nat
  topology : Topology
  encoding : Encoding
  archivedSdkDetected : Bool := false
  circuitEquivalent : Bool := true
  deriving Repr

/-- Topology compatibility predicate blocking DFS-3 on planar superconducting lattices. -/
def topologyCompatible (t : Topology) (e : Encoding) : Bool :=
  match t, e with
  | Topology.heavyHex, Encoding.dfs3 => false
  | Topology.squareGrid, Encoding.dfs3 => false
  | Topology.heavyHex, Encoding.dfs2 => false
  | _, _ => true

/-- FinOps $0.00 / 0.00-credit hard lock (blocks non-zero payg rates like sirius:mock 67/100 cr/s). -/
def finopsAllowed (allowPaid : Bool) (paygCentiRate : Nat) : Bool :=
  allowPaid || (paygCentiRate == 0)

/-- Unified OpenMedQ-MW Pre-Flight Clinical Gate (including Dec 2026 SDK Hygiene & QCEC equivalence). -/
def mwPreFlightAllowed (req : MiddlewareRequest) : Bool :=
  (!req.phiPresent) &&
  (!req.isClassicalTable) &&
  req.dcb0129HazardsOpen &&
  (!req.autonomousLiveMutation) &&
  finopsAllowed req.allowPaidQpu req.paygCentiRate &&
  decide (req.retentionMilli >= 250) &&
  topologyCompatible req.topology req.encoding &&
  (!req.archivedSdkDetected) &&
  req.circuitEquivalent

/-- Monotonic Veto-Only Optional Jev Policy: Jev can ONLY tighten/veto, NEVER unlock a deterministic block. -/
def applyJevVetoOnly (detAllowed : Bool) (jevAllows : Bool) : Bool :=
  detAllowed && jevAllows

/-- Global epistemic lock invariant: unconditional_bqp_advantage = false. -/
def epistemicBqpAdvantage : Bool := false

/-- Theorem 1 (H-MEDQ-05): Any payload with PHI present is unconditionally blocked. -/
theorem zero_phi_blocks_dispatch (req : MiddlewareRequest) (h : req.phiPresent = true) :
    mwPreFlightAllowed req = false := by
  simp [mwPreFlightAllowed, h]

/-- Theorem 2 (SafeCQ P09): Classical tabular EHR/SDoH QML pitches are unconditionally blocked. -/
theorem classical_table_qml_blocked (req : MiddlewareRequest) (h : req.isClassicalTable = true) :
    mwPreFlightAllowed req = false := by
  simp [mwPreFlightAllowed, h]

/-- Theorem 3 (NHS DCB0129): Dispatch is strictly blocked if the 6/6 safety hazards are closed. -/
theorem dcb0129_open_required_for_dispatch (req : MiddlewareRequest) (h : req.dcb0129HazardsOpen = false) :
    mwPreFlightAllowed req = false := by
  simp [mwPreFlightAllowed, h]

/-- Theorem 4 (AI4QuantumDCB0129Policy): Live nightly self-mutating QEC is unconditionally blocked. -/
theorem autonomous_live_qec_mutation_blocked (req : MiddlewareRequest) (h : req.autonomousLiveMutation = true) :
    mwPreFlightAllowed req = false := by
  simp [mwPreFlightAllowed, h]

/-- Theorem 5 (FinOps Lock): Non-zero rate backends (e.g. sirius:mock = 67 centi-cr/s) are blocked when allowPaidQpu = false. -/
theorem sirius_mock_blocked_under_zero_cost_lock (req : MiddlewareRequest)
    (h1 : req.allowPaidQpu = false) (h2 : req.paygCentiRate = 67) :
    mwPreFlightAllowed req = false := by
  simp [mwPreFlightAllowed, finopsAllowed, h1, h2]

/-- Theorem 6 (H-MEDQ-04): Retention floors below 25.0% (250 milli) are blocked from live clinical dispatch. -/
theorem retention_below_25pct_blocked (req : MiddlewareRequest) (h : req.retentionMilli < 250) :
    mwPreFlightAllowed req = false := by
  have hnot : ¬ (req.retentionMilli >= 250) := Nat.not_le.mpr h
  simp [mwPreFlightAllowed, hnot]

/-- Theorem 7 (Topology Guard): DFS-3 is strictly blocked on planar heavy_hex and square_grid layouts. -/
theorem dfs3_blocked_on_square_grid (req : MiddlewareRequest)
    (ht : req.topology = Topology.squareGrid) (he : req.encoding = Encoding.dfs3) :
    mwPreFlightAllowed req = false := by
  simp [mwPreFlightAllowed, topologyCompatible, ht, he]

theorem dfs3_blocked_on_heavy_hex (req : MiddlewareRequest)
    (ht : req.topology = Topology.heavyHex) (he : req.encoding = Encoding.dfs3) :
    mwPreFlightAllowed req = false := by
  simp [mwPreFlightAllowed, topologyCompatible, ht, he]

/-- Theorem 8 (HAZ-IQM-BATCH-001): Homogeneous schema partitioning preserves exact circuit count. -/
theorem batch_split_preserves_count {α : Type} (p : α → Bool) (xs : List α) :
    (xs.filter p).length + (xs.filter (fun x => !p x)).length = xs.length := by
  induction xs with
  | nil => simp
  | cons a t ih =>
    cases hp : p a <;> simp [List.filter, hp] <;> omega

/-- Theorem 9 (Epistemic Lock): Unconditional BQP advantage remains locked to false. -/
theorem unconditional_bqp_advantage_locked_false : epistemicBqpAdvantage = false := rfl

/-- Theorem 10 (SDK Hygiene Quarantine): Any archived/broken SDK unconditionally blocks dispatch. -/
theorem dead_sdk_blocks_dispatch (req : MiddlewareRequest) (h : req.archivedSdkDetected = true) :
    mwPreFlightAllowed req = false := by
  simp [mwPreFlightAllowed, h]

/-- Theorem 11 (MQT QCEC Formal Equivalence): Any non-equivalent compiled circuit blocks dispatch. -/
theorem non_equivalent_circuit_blocks_dispatch (req : MiddlewareRequest) (h : req.circuitEquivalent = false) :
    mwPreFlightAllowed req = false := by
  simp [mwPreFlightAllowed, h]

/-- Theorem 12 (DCB0129 Monotonic Veto-Only Jev): Optional Jev can NEVER relax a deterministic block. -/
theorem jev_cannot_relax_deterministic_block (jevAllows : Bool) :
    applyJevVetoOnly false jevAllows = false := by
  simp [applyJevVetoOnly]

end OpenMedQMW
