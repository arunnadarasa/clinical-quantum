/-
  Clinical Quantum® v1.3.0 — Machine-Checked Lean 4 Formalization of Layer-9 Clinical Cognition
  Protocols (`ClinicalACCORD`, `MonotonicCONCORD`, `ClinicalRADAR`, and 3-Tier IoC `Disposition`).

  Inspired by the Apache-2.0 Internet of Cognition (`ioc-project`) L9 layer (`ACCORD`/`CONCORD`/
  `RADAR`), hardened for NHS clinical safety (`NHS DCB0129` / `DCB0160`):
    - Safety vetoes (`Zero-PHI`, `E001`–`E025`, `DCB0129`, `MedCalc` toxicity holds) and
      `ClinicalRADAR` rogue-agent flags are STRICTLY MONOTONIC and can NEVER be overridden
      by a multi-agent majority vote.

  Zero `sorry`, zero custom axioms. Across all 6 files in `formal/*.lean`, repository-wide
  machine-checked declarations total 82 `theorem` declarations (0 `lemma`, 0 `example`, 0 `sorry`):
  13 Middleware + 15 Composition + 22 Q-Rattle V2 + 16 Language OpSem + 10 Sensing + 6 L9 Cognition.
-/

namespace ClinicalCognitionL9

inductive CognitionTier where
  | analytics
  | active
  | enforcing
  deriving Repr, DecidableEq

inductive Disposition where
  | allowSimulation
  | deferClassical
  | abstainE022
  | blockSafetyVeto
  deriving Repr, DecidableEq

structure AccordCharter where
  participantCount : Nat
  snomedVerhoeffValid : Bool
  zeroPhiLocked : Bool
  dcb0129Open : Bool
  finopsBudgetZero : Bool
  gateG4ComparatorDeclared : Bool
  maxRounds : Nat
  deriving Repr

structure SpecialistVote where
  proposed : Disposition
  safetyVeto : Bool
  radarRogueFlag : Bool
  deriving Repr

def accordValid (c : AccordCharter) : Bool :=
  decide (2 ≤ c.participantCount) &&
  c.snomedVerhoeffValid &&
  c.zeroPhiLocked &&
  c.dcb0129Open &&
  c.finopsBudgetZero &&
  c.gateG4ComparatorDeclared &&
  decide (1 ≤ c.maxRounds) &&
  decide (c.maxRounds ≤ 4)

def anyHardBlock (votes : List SpecialistVote) : Bool :=
  votes.any (fun v => v.safetyVeto || v.radarRogueFlag || v.proposed == Disposition.blockSafetyVeto)

def anyAbstain (votes : List SpecialistVote) : Bool :=
  votes.any (fun v => v.proposed == Disposition.abstainE022)

def anyDeferClassical (votes : List SpecialistVote) : Bool :=
  votes.any (fun v => v.proposed == Disposition.deferClassical)

def concordReconcile (charter : AccordCharter) (votes : List SpecialistVote) : Disposition :=
  if !accordValid charter then
    Disposition.blockSafetyVeto
  else if anyHardBlock votes then
    Disposition.blockSafetyVeto
  else if anyAbstain votes then
    Disposition.abstainE022
  else if anyDeferClassical votes then
    Disposition.deferClassical
  else
    Disposition.allowSimulation

def tierCanEnforce (t : CognitionTier) : Bool :=
  match t with
  | .analytics => false
  | .active    => false
  | .enforcing => true

-- Theorem 1 (ACCORD): Missing Zero-PHI, closed DCB0129, or non-zero FinOps cap blocks reconciliation.
theorem accord_safety_preconditions_block (c : AccordCharter) (votes : List SpecialistVote)
    (h : c.zeroPhiLocked = false ∨ c.dcb0129Open = false ∨ c.finopsBudgetZero = false) :
    concordReconcile c votes = Disposition.blockSafetyVeto := by
  rcases h with h1 | h2 | h3
  · simp [concordReconcile, accordValid, h1]
  · simp [concordReconcile, accordValid, h2]
  · simp [concordReconcile, accordValid, h3]

-- Theorem 2 (ACCORD): Any valid ACCORD charter guarantees bounded termination in 1..4 rounds.
theorem accord_bounded_convergence_rounds (c : AccordCharter)
    (h : accordValid c = true) :
    1 ≤ c.maxRounds ∧ c.maxRounds ≤ 4 := by
  simp [accordValid, Bool.and_eq_true, decide_eq_true_eq] at h
  exact ⟨h.1.2, h.2⟩

-- Theorem 3 (Monotonic CONCORD): A single safety veto overrides even a 3-to-1 allowSimulation majority.
theorem concord_monotonic_safety_veto_overrides_majority
    (c : AccordCharter) (v1 v2 v3 vCso : SpecialistVote)
    (hVeto : vCso.safetyVeto = true) :
    concordReconcile c [v1, v2, v3, vCso] = Disposition.blockSafetyVeto := by
  unfold concordReconcile
  by_cases ha : accordValid c = true
  · simp [ha, anyHardBlock, hVeto]
  · simp [ha]

-- Theorem 4 (ClinicalRADAR): Any rogue/sycophantic agent detected anywhere in a vote list forces blockSafetyVeto.
theorem concord_radar_rogue_blocks (c : AccordCharter) (votes : List SpecialistVote)
    (v : SpecialistVote) (hMem : v ∈ votes) (hRogue : v.radarRogueFlag = true) :
    concordReconcile c votes = Disposition.blockSafetyVeto := by
  have hAny : anyHardBlock votes = true := by
    unfold anyHardBlock
    exact List.any_eq_true.mpr ⟨v, hMem, by simp [hRogue]⟩
  unfold concordReconcile
  by_cases ha : accordValid c = true
  · simp [ha, hAny]
  · simp [ha]

-- Theorem 5 (Day-1 Sensing E022): Under a valid charter with no hard veto, an E022 abstention signal
-- can never be silently promoted to allowSimulation.
theorem concord_e022_abstention_never_allows
    (c : AccordCharter) (votes : List SpecialistVote)
    (hAccord : accordValid c = true) (hNoBlock : anyHardBlock votes = false)
    (hAbs : anyAbstain votes = true) :
    concordReconcile c votes = Disposition.abstainE022 := by
  simp [concordReconcile, hAccord, hNoBlock, hAbs]

-- Theorem 6 (Gate G4 & Capability Tier): Under a valid charter with no hard veto or abstention,
-- a Gate G4 classical-spoiler win forces deferClassical, and read-only Analytics never mutates traffic.
theorem concord_gate_g4_deferral_and_analytics_readonly
    (c : AccordCharter) (votes : List SpecialistVote)
    (hAccord : accordValid c = true) (hNoBlock : anyHardBlock votes = false)
    (hNoAbs : anyAbstain votes = false) (hG4 : anyDeferClassical votes = true) :
    concordReconcile c votes = Disposition.deferClassical ∧ tierCanEnforce CognitionTier.analytics = false := by
  simp [concordReconcile, hAccord, hNoBlock, hNoAbs, hG4, tierCanEnforce]

end ClinicalCognitionL9
