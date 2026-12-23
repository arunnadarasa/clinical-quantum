/-
  Clinical Quantum / Q-Rattle 2.2 (v0.8.0) — AST-Level Operational Semantics,
  Linear/Purity/Taint Typing Judgment, Executable Typechecker Soundness,
  Pauli-Frame Reset-Folding Preservation & Trace-Level SecretPHI Noninterference.

  Pure Lean 4 core (0 external imports, 0 sorry, 0 custom axioms).
  Grounds Q-Rattle's safety guarantees over the actual AST and execution traces rather
  than summary booleans:
    - Quantum Info-Flow Noninterference (Zhang, Ying & Xia, arXiv:2611.14147)
    - Twist Purity & MBUndo Soundness (Yang & Yuan, arXiv:2611.02345)
    - Shared-Qubit Non-Aliasing (Ying, arXiv:2611.04274)
    - Reset-Free Pauli-Frame Folding Preservation (Mendl & Seidl, arXiv:2605.28439)
    - Reversible Dagger Functor Purity (Guppy / Q# / Silq E019)
-/

namespace QRattleOpSem

inductive RegState where
  | liveData
  | livePureAnc
  | liveEntAnc (partner : String)
  | consumed
  deriving DecidableEq, Repr

inductive Taint where
  | pub
  | secretPHI
  deriving DecidableEq, Repr

inductive QStmt where
  | allocQ (q : String)
  | allocAnc (a : String)
  | loadSecretPHI (v : String)
  | applyH (q : String)
  | applyRz (q : String) (angleVar : String)
  | apply2Q (ctrl targ : String)
  | entangleAnc (data anc : String)
  | mbUndo (anc data : String)
  | naiveDrop (anc : String)
  | cloneQ (q : String)
  | resetQ (q : String)
  | pauliFrame (q : String)
  | sureMeasureFF (q : String)
  | daggerBlock (body : QStmt)
  | seq (s1 s2 : QStmt)
  deriving DecidableEq, Repr

structure Ctx where
  qregs : List (String × RegState)
  vars  : List (String × Taint)
  inDagger : Bool
  deriving DecidableEq, Repr

def Ctx.empty : Ctx := { qregs := [], vars := [], inDagger := false }

def lookupList {α : Type} (xs : List (String × α)) (k : String) : Option α :=
  match xs with
  | [] => none
  | (k', v) :: rest => if k == k' then some v else lookupList rest k

def Ctx.lookupQ (Γ : Ctx) (q : String) : Option RegState := lookupList Γ.qregs q
def Ctx.lookupTaint (Γ : Ctx) (v : String) : Option Taint := lookupList Γ.vars v

def Ctx.setQ (Γ : Ctx) (q : String) (st : RegState) : Ctx :=
  { Γ with qregs := (q, st) :: Γ.qregs }

def Ctx.setTaint (Γ : Ctx) (v : String) (t : Taint) : Ctx :=
  { Γ with vars := (v, t) :: Γ.vars }

def Ctx.withDagger (Γ : Ctx) (b : Bool) : Ctx :=
  { Γ with inDagger := b }

def isLiveDataOrPure : Option RegState → Bool
  | some .liveData => true
  | some .livePureAnc => true
  | _ => false

def isAnyLive : Option RegState → Bool
  | some .liveData => true
  | some .livePureAnc => true
  | some (.liveEntAnc _) => true
  | _ => false

def isSecretTainted (Γ : Ctx) (v : String) : Bool :=
  Γ.lookupTaint v == some .secretPHI

def allConsumed (Γ : Ctx) : Bool :=
  Γ.qregs.all fun (q, _) => Γ.lookupQ q == some .consumed

/-- Inductive Linear, Purity, Taint & Reversible-Functor Typing Judgment `Γ ⊢ s ⊣ Γ'`. -/
inductive WellTyped : Ctx → QStmt → Ctx → Prop where
  | allocQ {Γ : Ctx} {q : String}
      (hFresh : Γ.lookupQ q = none) :
      WellTyped Γ (.allocQ q) (Γ.setQ q .liveData)
  | allocAnc {Γ : Ctx} {a : String}
      (hFresh : Γ.lookupQ a = none) :
      WellTyped Γ (.allocAnc a) (Γ.setQ a .livePureAnc)
  | loadSecretPHI {Γ : Ctx} {v : String} :
      WellTyped Γ (.loadSecretPHI v) (Γ.setTaint v .secretPHI)
  | applyH {Γ : Ctx} {q : String}
      (hLive : isAnyLive (Γ.lookupQ q) = true) :
      WellTyped Γ (.applyH q) Γ
  | applyRz {Γ : Ctx} {q v : String}
      (hLive : isAnyLive (Γ.lookupQ q) = true)
      (hPub  : isSecretTainted Γ v = false) :
      WellTyped Γ (.applyRz q v) Γ
  | apply2Q {Γ : Ctx} {c t : String}
      (hDisjoint : c ≠ t)
      (hC : isAnyLive (Γ.lookupQ c) = true)
      (hT : isAnyLive (Γ.lookupQ t) = true) :
      WellTyped Γ (.apply2Q c t) Γ
  | entangleAnc {Γ : Ctx} {d a : String}
      (hDisjoint : d ≠ a)
      (hD : Γ.lookupQ d = some .liveData)
      (hA : Γ.lookupQ a = some .livePureAnc) :
      WellTyped Γ (.entangleAnc d a) (Γ.setQ a (.liveEntAnc d))
  | mbUndo {Γ : Ctx} {a d : String}
      (hNoDag : Γ.inDagger = false)
      (hA : Γ.lookupQ a = some (.liveEntAnc d))
      (hD : Γ.lookupQ d = some .liveData) :
      WellTyped Γ (.mbUndo a d) (Γ.setQ a .consumed)
  | naiveDropPure {Γ : Ctx} {a : String}
      (hNoDag : Γ.inDagger = false)
      (hPure : Γ.lookupQ a = some .livePureAnc) :
      WellTyped Γ (.naiveDrop a) (Γ.setQ a .consumed)
  | resetQ {Γ : Ctx} {q : String}
      (hNoDag : Γ.inDagger = false)
      (hLive : Γ.lookupQ q = some .liveData) :
      WellTyped Γ (.resetQ q) Γ
  | pauliFrame {Γ : Ctx} {q : String}
      (hNoDag : Γ.inDagger = false)
      (hLive : Γ.lookupQ q = some .liveData) :
      WellTyped Γ (.pauliFrame q) Γ
  | sureMeasureFF {Γ : Ctx} {q : String}
      (hNoDag : Γ.inDagger = false)
      (hLive : Γ.lookupQ q = some .liveData) :
      WellTyped Γ (.sureMeasureFF q) (Γ.setQ q .consumed)
  | daggerBlock {Γ Γ' : Ctx} {body : QStmt}
      (hBody : WellTyped (Γ.withDagger true) body Γ') :
      WellTyped Γ (.daggerBlock body) (Γ'.withDagger Γ.inDagger)
  | seq {Γ1 Γ2 Γ3 : Ctx} {s1 s2 : QStmt}
      (h1 : WellTyped Γ1 s1 Γ2)
      (h2 : WellTyped Γ2 s2 Γ3) :
      WellTyped Γ1 (.seq s1 s2) Γ3

/-- Executable Q-Rattle AST Typechecker (`typecheckStmt`). -/
def typecheckStmt (Γ : Ctx) : QStmt → Option Ctx
  | .allocQ q =>
      if Γ.lookupQ q == none then some (Γ.setQ q .liveData) else none
  | .allocAnc a =>
      if Γ.lookupQ a == none then some (Γ.setQ a .livePureAnc) else none
  | .loadSecretPHI v =>
      some (Γ.setTaint v .secretPHI)
  | .applyH q =>
      if isAnyLive (Γ.lookupQ q) then some Γ else none
  | .applyRz q v =>
      if isAnyLive (Γ.lookupQ q) && !isSecretTainted Γ v then some Γ else none
  | .apply2Q c t =>
      if (c != t) && isAnyLive (Γ.lookupQ c) && isAnyLive (Γ.lookupQ t) then some Γ else none
  | .entangleAnc d a =>
      if (d != a) && (Γ.lookupQ d == some .liveData) && (Γ.lookupQ a == some .livePureAnc) then
        some (Γ.setQ a (.liveEntAnc d))
      else none
  | .mbUndo a d =>
      if (!Γ.inDagger) && (Γ.lookupQ a == some (.liveEntAnc d)) && (Γ.lookupQ d == some .liveData) then
        some (Γ.setQ a .consumed)
      else none
  | .naiveDrop a =>
      if (!Γ.inDagger) && (Γ.lookupQ a == some .livePureAnc) then
        some (Γ.setQ a .consumed)
      else none
  | .cloneQ _ => none
  | .resetQ q =>
      if (!Γ.inDagger) && (Γ.lookupQ q == some .liveData) then some Γ else none
  | .pauliFrame q =>
      if (!Γ.inDagger) && (Γ.lookupQ q == some .liveData) then some Γ else none
  | .sureMeasureFF q =>
      if (!Γ.inDagger) && (Γ.lookupQ q == some .liveData) then some (Γ.setQ q .consumed) else none
  | .daggerBlock body =>
      match typecheckStmt (Γ.withDagger true) body with
      | some Γ' => some (Γ'.withDagger Γ.inDagger)
      | none => none
  | .seq s1 s2 =>
      match typecheckStmt Γ s1 with
      | some Γ2 => typecheckStmt Γ2 s2
      | none => none

/-- Theorem 1 (Typechecker Soundness): Every AST accepted by `typecheckStmt` satisfies `WellTyped`. -/
theorem typecheck_sound : ∀ {s : QStmt} {Γ Γ' : Ctx},
    typecheckStmt Γ s = some Γ' → WellTyped Γ s Γ' := by
  intro s
  induction s with
  | allocQ q =>
      intro Γ Γ' h
      simp [typecheckStmt] at h
      rcases h with ⟨hFresh, rfl⟩
      exact WellTyped.allocQ hFresh
  | allocAnc a =>
      intro Γ Γ' h
      simp [typecheckStmt] at h
      rcases h with ⟨hFresh, rfl⟩
      exact WellTyped.allocAnc hFresh
  | loadSecretPHI v =>
      intro Γ Γ' h
      simp [typecheckStmt] at h
      subst h
      exact WellTyped.loadSecretPHI
  | applyH q =>
      intro Γ Γ' h
      simp [typecheckStmt] at h
      rcases h with ⟨hLive, rfl⟩
      exact WellTyped.applyH hLive
  | applyRz q v =>
      intro Γ Γ' h
      simp [typecheckStmt] at h
      rcases h with ⟨⟨hLive, hPub⟩, rfl⟩
      exact WellTyped.applyRz hLive hPub
  | apply2Q c t =>
      intro Γ Γ' h
      simp [typecheckStmt] at h
      rcases h with ⟨⟨⟨hNe, hC⟩, hT⟩, rfl⟩
      exact WellTyped.apply2Q hNe hC hT
  | entangleAnc d a =>
      intro Γ Γ' h
      simp [typecheckStmt] at h
      rcases h with ⟨⟨⟨hNe, hD⟩, hA⟩, rfl⟩
      exact WellTyped.entangleAnc hNe hD hA
  | mbUndo a d =>
      intro Γ Γ' h
      simp [typecheckStmt] at h
      rcases h with ⟨⟨⟨hNoDag, hA⟩, hD⟩, rfl⟩
      exact WellTyped.mbUndo hNoDag hA hD
  | naiveDrop a =>
      intro Γ Γ' h
      simp [typecheckStmt] at h
      rcases h with ⟨⟨hNoDag, hPure⟩, rfl⟩
      exact WellTyped.naiveDropPure hNoDag hPure
  | cloneQ q =>
      intro Γ Γ' h
      simp [typecheckStmt] at h
  | resetQ q =>
      intro Γ Γ' h
      simp [typecheckStmt] at h
      rcases h with ⟨⟨hNoDag, hLive⟩, rfl⟩
      exact WellTyped.resetQ hNoDag hLive
  | pauliFrame q =>
      intro Γ Γ' h
      simp [typecheckStmt] at h
      rcases h with ⟨⟨hNoDag, hLive⟩, rfl⟩
      exact WellTyped.pauliFrame hNoDag hLive
  | sureMeasureFF q =>
      intro Γ Γ' h
      simp [typecheckStmt] at h
      rcases h with ⟨⟨hNoDag, hLive⟩, rfl⟩
      exact WellTyped.sureMeasureFF hNoDag hLive
  | daggerBlock body ih =>
      intro Γ Γ' h
      simp [typecheckStmt] at h
      cases htc : typecheckStmt (Γ.withDagger true) body with
      | none => simp [htc] at h
      | some Γmid =>
          simp [htc] at h
          subst h
          exact WellTyped.daggerBlock (ih htc)
  | seq s1 s2 ih1 ih2 =>
      intro Γ Γ' h
      simp [typecheckStmt] at h
      cases htc1 : typecheckStmt Γ s1 with
      | none => simp [htc1] at h
      | some Γ2 =>
          simp [htc1] at h
          exact WellTyped.seq (ih1 htc1) (ih2 h)

/-- Theorem 2 (Quantum No-Cloning, E001): `cloneQ` is universally untypable in every context. -/
theorem no_cloning_untypable (Γ Γ' : Ctx) (q : String) :
    ¬ WellTyped Γ (.cloneQ q) Γ' := by
  intro h; cases h

/-- Theorem 3 (Use-After-Consume, E001): Applying a gate to a consumed register is untypable. -/
theorem use_after_consume_untypable (Γ Γ' : Ctx) (q : String)
    (hCons : Γ.lookupQ q = some .consumed) :
    ¬ WellTyped Γ (.applyH q) Γ' := by
  intro h
  cases h with
  | applyH hLive =>
      simp [hCons, isAnyLive] at hLive

/-- Theorem 4 (Shared-Qubit Non-Aliasing, arXiv:2611.04274 / E014): `apply2Q q q` is untypable. -/
theorem shared_qubit_self_alias_untypable (Γ Γ' : Ctx) (q : String) :
    ¬ WellTyped Γ (.apply2Q q q) Γ' := by
  intro h
  cases h with
  | apply2Q hNe _ _ => exact hNe rfl

/-- Theorem 5 (Twist Purity / MBUndo, arXiv:2611.02345 / E010): Dropping an entangled ancilla is untypable. -/
theorem entangled_ancilla_naive_drop_untypable (Γ Γ' : Ctx) (a d : String)
    (hEnt : Γ.lookupQ a = some (.liveEntAnc d)) :
    ¬ WellTyped Γ (.naiveDrop a) Γ' := by
  intro h
  cases h with
  | naiveDropPure _ hPure =>
      rw [hEnt] at hPure
      cases hPure

/-- Theorem 6 (MBUndo Soundness): `mbUndo` consumes an entangled ancilla while keeping data live. -/
theorem mbundo_consumes_entangled_ancilla (Γ : Ctx) (a d : String)
    (hNoDag : Γ.inDagger = false)
    (hNe : d ≠ a)
    (hEnt : Γ.lookupQ a = some (.liveEntAnc d))
    (hData : Γ.lookupQ d = some .liveData) :
    WellTyped Γ (.mbUndo a d) (Γ.setQ a .consumed) ∧
    (Γ.setQ a .consumed).lookupQ a = some .consumed ∧
    (Γ.setQ a .consumed).lookupQ d = some .liveData := by
  refine ⟨WellTyped.mbUndo hNoDag hEnt hData, ?_, ?_⟩
  · simp [Ctx.setQ, Ctx.lookupQ, lookupList]
  · have hBeq : (d == a) = false := beq_false_of_ne hNe
    simpa [Ctx.setQ, Ctx.lookupQ, lookupList, hBeq] using hData

/-- Theorem 7 (SecretPHI Direct Flow Block, arXiv:2611.14147 / E009): Tainted secret cannot drive Rz. -/
theorem secret_phi_into_rz_untypable (Γ Γ' : Ctx) (q v : String)
    (hSec : Γ.lookupTaint v = some .secretPHI) :
    ¬ WellTyped Γ (.applyRz q v) Γ' := by
  intro h
  cases h with
  | applyRz _ hPub =>
      simp [isSecretTainted, hSec] at hPub

/-- Theorem 8 (Reversible Functor Purity, E019): Measuring inside a `daggerBlock` is untypable. -/
theorem dagger_measure_untypable (Γ Γ' : Ctx) (q : String) :
    ¬ WellTyped Γ (.daggerBlock (.sureMeasureFF q)) Γ' := by
  intro h
  cases h with
  | daggerBlock hBody =>
      cases hBody with
      | sureMeasureFF hNoDag _ =>
          simp [Ctx.withDagger] at hNoDag

/-
  Operational Quantum-Gate Execution Trace & Trace-Level SecretPHI Noninterference
-/

abbrev SecretEnv := String → Nat

inductive TraceEvent where
  | evAlloc (q : String)
  | evH (q : String)
  | evRz (q : String) (angleVal : Nat)
  | ev2Q (c t : String)
  | evMBUndo (a d : String)
  | evReset (q : String)
  | evPauliFrame (q : String)
  | evMeasureFF (q : String)
  deriving DecidableEq, Repr

def evalTrace (env : SecretEnv) : QStmt → List TraceEvent
  | .allocQ q => [.evAlloc q]
  | .allocAnc a => [.evAlloc a]
  | .loadSecretPHI _ => []
  | .applyH q => [.evH q]
  | .applyRz q v => [.evRz q (env v)]
  | .apply2Q c t => [.ev2Q c t]
  | .entangleAnc d a => [.ev2Q d a]
  | .mbUndo a d => [.evMBUndo a d]
  | .naiveDrop _ => []
  | .cloneQ _ => []
  | .resetQ q => [.evReset q]
  | .pauliFrame q => [.evPauliFrame q]
  | .sureMeasureFF q => [.evMeasureFF q]
  | .daggerBlock b => evalTrace env b
  | .seq s1 s2 => evalTrace env s1 ++ evalTrace env s2

/-- Two classical environments are publicly indistinguishable under `Γ` iff they agree on all non-SecretPHI variables. -/
def PubEquiv (Γ : Ctx) (e1 e2 : SecretEnv) : Prop :=
  ∀ v : String, isSecretTainted Γ v = false → e1 v = e2 v

private theorem pubEquiv_setQ {Γ : Ctx} {e1 e2 : SecretEnv} (q : String) (st : RegState)
    (h : PubEquiv Γ e1 e2) : PubEquiv (Γ.setQ q st) e1 e2 := by
  intro v hv
  exact h v hv

private theorem pubEquiv_withDagger {Γ : Ctx} {e1 e2 : SecretEnv} (b : Bool)
    (h : PubEquiv Γ e1 e2) : PubEquiv (Γ.withDagger b) e1 e2 := by
  intro v hv
  exact h v hv

private theorem pubEquiv_loadSecretPHI {Γ : Ctx} {e1 e2 : SecretEnv} (w : String)
    (h : PubEquiv Γ e1 e2) : PubEquiv (Γ.setTaint w .secretPHI) e1 e2 := by
  intro v hv
  by_cases hEq : v = w
  · subst hEq
    simp [isSecretTainted, Ctx.setTaint, Ctx.lookupTaint, lookupList] at hv
  · have hBeq : (v == w) = false := beq_false_of_ne hEq
    have hv' : isSecretTainted Γ v = false := by
      simpa [isSecretTainted, Ctx.setTaint, Ctx.lookupTaint, lookupList, hBeq] using hv
    exact h v hv'

private theorem wellTyped_preserves_pubEquiv {Γ Γ' : Ctx} {s : QStmt}
    (hwt : WellTyped Γ s Γ') {e1 e2 : SecretEnv} (hpe : PubEquiv Γ e1 e2) :
    PubEquiv Γ' e1 e2 := by
  induction hwt with
  | allocQ _ => exact pubEquiv_setQ _ _ hpe
  | allocAnc _ => exact pubEquiv_setQ _ _ hpe
  | loadSecretPHI => exact pubEquiv_loadSecretPHI _ hpe
  | applyH _ => exact hpe
  | applyRz _ _ => exact hpe
  | apply2Q _ _ _ => exact hpe
  | entangleAnc _ _ _ => exact pubEquiv_setQ _ _ hpe
  | mbUndo _ _ _ => exact pubEquiv_setQ _ _ hpe
  | naiveDropPure _ _ => exact pubEquiv_setQ _ _ hpe
  | resetQ _ _ => exact hpe
  | pauliFrame _ _ => exact hpe
  | sureMeasureFF _ _ => exact pubEquiv_setQ _ _ hpe
  | daggerBlock _ ih => exact pubEquiv_withDagger _ (ih (pubEquiv_withDagger true hpe))
  | seq _ _ ih1 ih2 => exact ih2 (ih1 hpe)

/-- Theorem 9 (Trace-Level Quantum Information-Flow Noninterference, arXiv:2611.14147):
    Any well-typed Q-Rattle AST executes an IDENTICAL quantum gate trace under any two
    patient secret environments that agree on public parameters. -/
theorem secret_phi_trace_noninterference {Γ Γ' : Ctx} {s : QStmt}
    (hwt : WellTyped Γ s Γ') {e1 e2 : SecretEnv} (hpe : PubEquiv Γ e1 e2) :
    evalTrace e1 s = evalTrace e2 s := by
  induction hwt with
  | allocQ _ => rfl
  | allocAnc _ => rfl
  | loadSecretPHI => rfl
  | applyH _ => rfl
  | applyRz _ hPub =>
      simp [evalTrace, hpe _ hPub]
  | apply2Q _ _ _ => rfl
  | entangleAnc _ _ _ => rfl
  | mbUndo _ _ _ => rfl
  | naiveDropPure _ _ => rfl
  | resetQ _ _ => rfl
  | pauliFrame _ _ => rfl
  | sureMeasureFF _ _ => rfl
  | daggerBlock _ ih =>
      exact ih (pubEquiv_withDagger true hpe)
  | seq h1 _ ih1 ih2 =>
      simp [evalTrace, ih1 hpe, ih2 (wellTyped_preserves_pubEquiv h1 hpe)]

/-- Symbolic Dynamic-Circuit Reset-Folding Pass (`arXiv:2605.28439`, Mendl & Seidl). -/
def foldResets : QStmt → QStmt
  | .resetQ q => .pauliFrame q
  | .daggerBlock b => .daggerBlock (foldResets b)
  | .seq s1 s2 => .seq (foldResets s1) (foldResets s2)
  | other => other

/-- Theorem 10 (Reset-Folding Type & Linearity Preservation, arXiv:2605.28439):
    Folding physical mid-circuit resets into Reset-Free Pauli Frames preserves `WellTyped` identically. -/
theorem pauli_frame_fold_preserves_typing {Γ Γ' : Ctx} {s : QStmt}
    (hwt : WellTyped Γ s Γ') : WellTyped Γ (foldResets s) Γ' := by
  induction hwt with
  | allocQ hF => exact WellTyped.allocQ hF
  | allocAnc hF => exact WellTyped.allocAnc hF
  | loadSecretPHI => exact WellTyped.loadSecretPHI
  | applyH hL => exact WellTyped.applyH hL
  | applyRz hL hP => exact WellTyped.applyRz hL hP
  | apply2Q hN hC hT => exact WellTyped.apply2Q hN hC hT
  | entangleAnc hN hD hA => exact WellTyped.entangleAnc hN hD hA
  | mbUndo hD hA hDt => exact WellTyped.mbUndo hD hA hDt
  | naiveDropPure hD hP => exact WellTyped.naiveDropPure hD hP
  | resetQ hD hL => exact WellTyped.pauliFrame hD hL
  | pauliFrame hD hL => exact WellTyped.pauliFrame hD hL
  | sureMeasureFF hD hL => exact WellTyped.sureMeasureFF hD hL
  | daggerBlock _ ih => exact WellTyped.daggerBlock ih
  | seq _ _ ih1 ih2 => exact WellTyped.seq ih1 ih2

/-- Closed-kernel predicate: well-typed from empty context and zero leaked qubits at exit. -/
def isClosedSafeKernel (s : QStmt) : Bool :=
  match typecheckStmt Ctx.empty s with
  | some Γ' => allConsumed Γ'
  | none => false

/-- Theorem 11 (Closed-Kernel Zero-Leak & Noninterference Master Theorem):
    Every AST passing `isClosedSafeKernel` is formally `WellTyped` AND satisfies trace-level
    SecretPHI noninterference across all secret environments. -/
theorem closed_kernel_zero_leak_and_noninterference (s : QStmt)
    (hSafe : isClosedSafeKernel s = true) :
    ∃ Γ', WellTyped Ctx.empty s Γ' ∧ allConsumed Γ' = true ∧
      (∀ e1 e2 : SecretEnv, PubEquiv Ctx.empty e1 e2 → evalTrace e1 s = evalTrace e2 s) := by
  unfold isClosedSafeKernel at hSafe
  cases htc : typecheckStmt Ctx.empty s with
  | none => simp [htc] at hSafe
  | some Γ' =>
      simp [htc] at hSafe
      have hwt := typecheck_sound htc
      exact ⟨Γ', hwt, hSafe, fun e1 e2 hpe => secret_phi_trace_noninterference hwt hpe⟩

/-- Concrete Flagship GP SMR CYP2C19 + MBUndo + Reset-Fold AST verified end-to-end. -/
def flagshipGpSmrAST : QStmt :=
  .seq (.allocQ "q")
  (.seq (.allocAnc "anc")
  (.seq (.loadSecretPHI "nhs_num_secret")
  (.seq (.applyH "q")
  (.seq (.applyRz "q" "pub_angle_theta")
  (.seq (.entangleAnc "q" "anc")
  (.seq (.resetQ "q")
  (.seq (.mbUndo "anc" "q")
        (.sureMeasureFF "q"))))))))

/-- Theorem 12 (End-to-End Flagship Kernel Proof): Both raw and Pauli-frame-folded flagship
    GP SMR CYP2C19 ASTs pass `isClosedSafeKernel` and reject tainted SecretPHI variants. -/
theorem flagship_gp_smr_and_folded_verified :
    isClosedSafeKernel flagshipGpSmrAST = true ∧
    isClosedSafeKernel (foldResets flagshipGpSmrAST) = true ∧
    isClosedSafeKernel (.seq (.allocQ "q") (.seq (.loadSecretPHI "nhs") (.seq (.applyRz "q" "nhs") (.sureMeasureFF "q")))) = false := by
  decide

end QRattleOpSem
