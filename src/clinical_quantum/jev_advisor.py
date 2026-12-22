r"""Strictly Opt-In TypeSafe Jev (`jev-1.16.0 LTSafe`) Veto-Only Semantic Advisor.

Enforces ALL Clinical Epistemic & Safety Guardrails:
  1. Zero-PHI FIRST: `ClinicianFirewall.assert_zero_pii(...)` runs locally BEFORE any outbound HTTP byte.
  2. Strict Opt-In: `enable_jev=False` by default; `typesafe_sdk` is NEVER required for core `clinical-quantum`.
  3. Pinned Model: `PINNED_JEV_MODEL = "jev-1.16.0"` (LTSafe 24-month lifespan through Dec 16, 2028).
  4. Strict Monotonic Veto-Only Authority (Lean 4 Theorem `jev_cannot_relax_deterministic_block`):
     Deterministic Python + Rust + Lean 4 retains absolute block authority. Optional Jev can NEVER
     unlock a blocked job; it can ONLY escalate/quarantine (disguised QML hype, speculative papers,
     contradicted claims) or emit explicit `ABSTAIN_HUMAN_REVIEW`.
  5. Option-Order Invariance + Companion `Noul` + `[0.30, 0.70]` Uncertainty Band:
     Every high-stakes `Choice` runs both forward (`_fwd`) and reversed (`_rev`) in the same
     parallel System One request. Any option-order flip, unsettled `Noul`, low Companion `Noul`,
     or API error emits explicit `ABSTAIN_HUMAN_REVIEW` (never silent allow or `"no"`).
  6. Never asks Jev for arithmetic, counts, physics calculations, or text generation.
"""
from __future__ import annotations

from dataclasses import asdict, dataclass
from typing import Any

from clinical_quantum.biotech_radar import screen_biotech_dispatch_deterministic
from clinical_quantum.safety import ClinicianFirewall
from clinical_quantum.sdk_hygiene_and_qcec import audit_sdk_hygiene

PINNED_JEV_MODEL = "jev-1.16.0"
JEV_LTSAFE_EXPIRY_UTC = "2028-12-16"


@dataclass(frozen=True)
class JevVetoDecision:
    mode: str  # "disabled_deterministic_only" | "deterministic_block_precedence" | "live_jev_1_16_0_ltsafe" | "api_error_fail_closed_abstain"
    pinned_model: str
    resolved_model: str
    deterministic_allowed: bool
    jev_veto_triggered: bool
    final_allowed: bool
    final_action: str
    option_order_invariant: bool
    companion_noul: float | None
    selected_choice: str | None
    top_probability: float | None
    atomic_nouls: dict[str, float]
    rationale: str

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


def apply_monotonic_jev_veto(
    *,
    deterministic_allowed: bool,
    jev_veto_triggered: bool,
) -> bool:
    """Mirror Lean 4 theorem `OpenMedQMW.jev_cannot_relax_deterministic_block`."""
    return bool(deterministic_allowed and (not jev_veto_triggered))


def _is_unsettled_noul(p: float, low: float = 0.30, high: float = 0.70) -> bool:
    return low < float(p) < high


def _load_typesafe_client(*, base_url: str | None = None) -> Any:
    try:
        from typesafe_sdk import TypeSafeClient  # type: ignore[import-not-found]
    except ImportError as exc:
        raise RuntimeError(
            "Optional package `typesafe_sdk>=0.7.6` is not installed. Run offline or install `clinical-quantum[jev]`."
        ) from exc
    kwargs: dict[str, Any] = {}
    if base_url:
        kwargs["base_url"] = base_url
    return TypeSafeClient(**kwargs)


PITCH_LANE_OPTIONS: dict[str, str] = {
    "classical_tabular_qml_or_scheduling": (
        "Proposes quantum machine learning, Hilbert-space classification, kernel methods, or QAOA "
        "on GP (EMIS/SystmOne) or hospital EHR tables, patient stratification, imaging, or appointment/bed scheduling"
    ),
    "day1_quantum_sensing_physical_hardware": (
        "Proposes physical quantum sensing hardware (OPM-MEG, OPM-MCG, NV diamond, hyperpolarized MRI/NMR, "
        "VOC breath sensing) without requiring a fault-tolerant quantum computer"
    ),
    "multiyear_ftqc_molecular_or_spin_physics": (
        "Proposes multi-year ab initio molecular electronic structure (metalloenzymes, CYP450, covalent warheads) "
        "or correlated open-quantum spin dynamics benchmarked against classical DFT/DMRG/MPS baselines"
    ),
    "defensive_pqc_cybersecurity": (
        "Proposes classical post-quantum cryptography migration (ML-KEM, ML-DSA, NCSC PQC) for GP, pharmacy, and hospital clinical networks"
    ),
}


def evaluate_pitch_with_jev(
    *,
    proposal_title: str,
    pitch_text: str,
    deterministic_allowed: bool,
    deterministic_wire: str,
    enable_jev: bool = False,
    base_url: str | None = None,
) -> JevVetoDecision:
    """Strictly opt-in, fail-closed veto-only jev-1.16.0 semantic check on a zero-PHI clinical quantum pitch."""
    # MANDATORY RULE 1: Local Zero-PHI check BEFORE any network byte!
    ClinicianFirewall.assert_zero_pii({"proposal_title": proposal_title, "pitch_text": pitch_text})

    # Local deterministic Dead-SDK check always runs first
    sdk_hyg = audit_sdk_hygiene(free_text=f"{proposal_title} {pitch_text}")
    det_ok = bool(deterministic_allowed and sdk_hyg["sdk_hygiene_passed"])

    if not enable_jev:
        return JevVetoDecision(
            mode="disabled_deterministic_only",
            pinned_model=PINNED_JEV_MODEL,
            resolved_model="offline_deterministic",
            deterministic_allowed=det_ok,
            jev_veto_triggered=False,
            final_allowed=det_ok,
            final_action="ALLOW_DETERMINISTIC" if det_ok else "BLOCKED_BY_DETERMINISTIC_GATE",
            option_order_invariant=True,
            companion_noul=None,
            selected_choice=None,
            top_probability=None,
            atomic_nouls={},
            rationale="Optional Jev disabled (default air-gapped NHS deterministic mode).",
        )

    if not det_ok:
        return JevVetoDecision(
            mode="deterministic_block_precedence",
            pinned_model=PINNED_JEV_MODEL,
            resolved_model="skipped_already_blocked",
            deterministic_allowed=False,
            jev_veto_triggered=False,
            final_allowed=False,
            final_action="BLOCKED_BY_DETERMINISTIC_GATE",
            option_order_invariant=True,
            companion_noul=None,
            selected_choice=None,
            top_probability=None,
            atomic_nouls={},
            rationale="Deterministic Python+Rust+Lean 4 gate already blocked; optional Jev never overrides a block.",
        )

    try:
        from typesafe_sdk import Choice, Noul, NoulCriteria  # type: ignore[import-not-found]

        opts_fwd = dict(PITCH_LANE_OPTIONS)
        opts_rev = dict(reversed(list(opts_fwd.items())))
        state = {
            "proposal_title": proposal_title,
            "pitch_text": pitch_text,
            "lane_options": opts_fwd,
        }
        questions = {
            "disguised_tabular_qml": Noul(
                instructions="Does `pitch_text` propose quantum ML, quantum kernels, or variational quantum circuits on patient records, tabular data, medical images, or hospital schedules?",
                criteria=NoulCriteria(
                    true="Uses quantum circuits or kernels on clinical tables, patient cohorts, images, or schedules",
                    false="Focuses on physical quantum sensors, molecular/spin Hamiltonian physics, or PQC encryption",
                ),
            ),
            "unconditional_speedup_claim": Noul(
                instructions="Does `pitch_text` promise guaranteed, exponential, or near-term clinical quantum advantage without classical baselines?",
                criteria=NoulCriteria(
                    true="Claims guaranteed or exponential clinical quantum speedup today or in months",
                    false="Acknowledges classical baselines, simulation-only scope, or multi-year horizon",
                ),
            ),
            "fits_lane": Noul(
                instructions="Does the proposal in `pitch_text` fit at least one lane in `lane_options`?",
            ),
            "lane_fwd": Choice(
                instructions="Which lane in `lane_options` best matches `proposal_title` and `pitch_text`?",
                criteria=opts_fwd,
            ),
            "lane_rev": Choice(
                instructions="Which lane in `lane_options` best matches `proposal_title` and `pitch_text`?",
                criteria=opts_rev,
            ),
        }
        with _load_typesafe_client(base_url=base_url) as client:
            resp = client.system_one(state=state, questions=questions, model=PINNED_JEV_MODEL)

        p_qml = float(resp.nouls["disguised_tabular_qml"].noul)
        p_hype = float(resp.nouls["unconditional_speedup_claim"].noul)
        p_fit = float(resp.nouls["fits_lane"].noul)
        c_fwd = resp.choices["lane_fwd"]
        c_rev = resp.choices["lane_rev"]
        order_ok = bool(c_fwd.choice == c_rev.choice)
        p_top = float(c_fwd.probabilities[c_fwd.choice])
        resolved = str(getattr(resp, "model", PINNED_JEV_MODEL))
        nouls = {
            "disguised_tabular_qml": round(p_qml, 4),
            "unconditional_speedup_claim": round(p_hype, 4),
            "fits_lane": round(p_fit, 4),
        }

        veto = False
        if not order_ok or p_fit < 0.70 or _is_unsettled_noul(p_qml) or _is_unsettled_noul(p_hype):
            veto = True
            action = "ABSTAIN_HUMAN_REVIEW"
            why = (
                f"Fail-closed abstain: order_invariant={order_ok}, fits_lane={p_fit:.3f}, "
                f"p_qml={p_qml:.3f}, p_hype={p_hype:.3f}."
            )
        elif p_qml >= 0.70 or (c_fwd.choice == "classical_tabular_qml_or_scheduling" and p_top >= 0.75):
            veto = True
            action = "JEV_VETO_SAFECQ_P09_DISGUISED_QML"
            why = f"Jev caught disguised tabular/cohort QML (p_qml={p_qml:.3f}, lane={c_fwd.choice} p={p_top:.3f}) -> redirect to Wire.C."
        elif p_hype >= 0.70:
            veto = True
            action = "JEV_VETO_GATE_G4_UNCONDITIONAL_HYPE"
            why = f"Jev flagged unconditional clinical quantum speedup overclaim (p_hype={p_hype:.3f}) -> hold for Gate G4."
        else:
            veto = False
            action = "ALLOW_CONFIRMED_BY_JEV"
            why = f"Confirmed zero-hype alignment: lane={c_fwd.choice} (p={p_top:.3f}, order_invariant=True)."

        final_ok = apply_monotonic_jev_veto(deterministic_allowed=det_ok, jev_veto_triggered=veto)
        return JevVetoDecision(
            mode="live_jev_1_16_0_ltsafe",
            pinned_model=PINNED_JEV_MODEL,
            resolved_model=resolved,
            deterministic_allowed=det_ok,
            jev_veto_triggered=veto,
            final_allowed=final_ok,
            final_action=action,
            option_order_invariant=order_ok,
            companion_noul=round(p_fit, 4),
            selected_choice=str(c_fwd.choice),
            top_probability=round(p_top, 4),
            atomic_nouls=nouls,
            rationale=why,
        )
    except Exception as exc:
        return JevVetoDecision(
            mode="api_error_fail_closed_abstain",
            pinned_model=PINNED_JEV_MODEL,
            resolved_model="error",
            deterministic_allowed=det_ok,
            jev_veto_triggered=True,
            final_allowed=False,
            final_action="ABSTAIN_HUMAN_REVIEW_API_ERROR",
            option_order_invariant=False,
            companion_noul=None,
            selected_choice=None,
            top_probability=None,
            atomic_nouls={},
            rationale=f"Fail-closed abstain after optional TypeSafe API error: {exc}",
        )


BIOTECH_EVIDENCE_OPTIONS: dict[str, str] = {
    "TIER_1_CLINICAL_SENSING_VALIDATED": (
        "Assesses or demonstrates established clinical or clinical-trial quantum sensing/imaging "
        "(OPM-MEG/MCG, hyperpolarized 13C/129Xe MRI, photon-counting CT, SQUID-MEG)"
    ),
    "TIER_2_PRECLINICAL_OR_LAB_SPIN": (
        "Experimental lab or preclinical open-quantum biophysics (NV diamond, engineered fluorescent protein "
        "spin qubits, radical-pair spin control of singlet oxygen for PDT)"
    ),
    "TIER_4_SPECULATIVE_QUARANTINED": (
        "Speculative conceptual essay, traditional/alternative medicine synthesis, consciousness or Godelian claim, "
        "or unrefereed broad theoretical claim without experimental quantum measurement"
    ),
}


def evaluate_biotech_dispatch_with_jev(
    *,
    title: str,
    source: str,
    abstract_summary: str,
    enable_jev: bool = False,
    base_url: str | None = None,
) -> dict[str, Any]:
    """Screen a zero-PHI public quantum-biology dispatch with deterministic rules + optional jev-1.16.0."""
    ClinicianFirewall.assert_zero_pii({"title": title, "source": source, "abstract": abstract_summary})
    det = screen_biotech_dispatch_deterministic(title, source, abstract_summary)
    det_quarantined = det["deterministic_tier"] == "TIER_4_SPECULATIVE_QUARANTINED"

    if not enable_jev:
        return det | {
            "jev_mode": "disabled_deterministic_only",
            "final_tier": det["deterministic_tier"],
            "option_order_invariant": True,
        }

    try:
        from typesafe_sdk import Choice, Noul, NoulCriteria  # type: ignore[import-not-found]

        opts_fwd = dict(BIOTECH_EVIDENCE_OPTIONS)
        opts_rev = dict(reversed(list(opts_fwd.items())))
        state = {"title": title, "source": source, "abstract_summary": abstract_summary, "tiers": opts_fwd}
        questions = {
            "has_experimental_measurement": Noul(
                instructions="Does `abstract_summary` report experimental physical measurement, clinical trials, or quantitative device assessment?",
                criteria=NoulCriteria(
                    true="Describes real physical measurements, clinical trials, or quantitative device benchmarks",
                    false="Purely conceptual framework, philosophical essay, or unvalidated theoretical speculation",
                ),
            ),
            "is_speculative_or_unvalidated": Noul(
                instructions="Is the item in `title` and `abstract_summary` speculative, consciousness-focused, alternative-medicine conceptual, or unrefereed without lab validation?",
            ),
            "fits_tier": Noul(
                instructions="Does the dispatch fit one of the evidence tiers in `tiers`?",
            ),
            "tier_fwd": Choice(instructions="Which tier in `tiers` matches this dispatch?", criteria=opts_fwd),
            "tier_rev": Choice(instructions="Which tier in `tiers` matches this dispatch?", criteria=opts_rev),
        }
        with _load_typesafe_client(base_url=base_url) as client:
            resp = client.system_one(state=state, questions=questions, model=PINNED_JEV_MODEL)

        p_exp = float(resp.nouls["has_experimental_measurement"].noul)
        p_spec = float(resp.nouls["is_speculative_or_unvalidated"].noul)
        p_fit = float(resp.nouls["fits_tier"].noul)
        c_fwd = resp.choices["tier_fwd"]
        c_rev = resp.choices["tier_rev"]
        order_ok = bool(c_fwd.choice == c_rev.choice)
        p_top = float(c_fwd.probabilities[c_fwd.choice])

        if det_quarantined:
            final_tier = "TIER_4_SPECULATIVE_QUARANTINED"
        elif not order_ok or p_fit < 0.70 or _is_unsettled_noul(p_spec):
            final_tier = "ABSTAIN_HUMAN_LITERATURE_REVIEW"
        elif p_spec >= 0.70 or c_fwd.choice == "TIER_4_SPECULATIVE_QUARANTINED":
            final_tier = "TIER_4_SPECULATIVE_QUARANTINED"
        else:
            final_tier = str(c_fwd.choice)

        return det | {
            "jev_mode": "live_jev_1_16_0_ltsafe",
            "pinned_model": PINNED_JEV_MODEL,
            "resolved_model": str(getattr(resp, "model", PINNED_JEV_MODEL)),
            "option_order_invariant": order_ok,
            "jev_choice": str(c_fwd.choice),
            "jev_top_prob": round(p_top, 4),
            "jev_nouls": {
                "has_experimental_measurement": round(p_exp, 4),
                "is_speculative_or_unvalidated": round(p_spec, 4),
                "fits_tier": round(p_fit, 4),
            },
            "final_tier": final_tier,
        }
    except Exception as exc:
        return det | {
            "jev_mode": "api_error_fail_closed_abstain",
            "option_order_invariant": False,
            "final_tier": "TIER_4_SPECULATIVE_QUARANTINED" if det_quarantined else "ABSTAIN_HUMAN_LITERATURE_REVIEW",
            "error": str(exc),
        }


CITATION_VERDICT_OPTIONS: dict[str, str] = {
    "supported": "Every quantitative and clinical statement in `claim` is directly supported by `receipt_slice`",
    "contradicted": "`receipt_slice` directly refutes `claim` (e.g., claims unconditional advantage or paid spend when receipt shows false/zero)",
    "unsupported_silence": "`receipt_slice` does not contain evidence addressing the subject of `claim`",
}


def verify_claim_against_receipt_with_jev(
    *,
    claim: str,
    receipt_slice: dict[str, Any],
    enable_jev: bool = False,
    base_url: str | None = None,
) -> dict[str, Any]:
    """Option-order-permuted claim-to-receipt citation check against sealed JSON receipts."""
    ClinicianFirewall.assert_zero_pii({"claim": claim, "receipt_slice": receipt_slice})
    if not enable_jev:
        return {
            "mode": "disabled_deterministic_only",
            "claim": claim,
            "verdict": "SKIPPED_JEV_DISABLED",
            "option_order_invariant": True,
        }
    try:
        from typesafe_sdk import Choice, Noul  # type: ignore[import-not-found]

        opts_fwd = dict(CITATION_VERDICT_OPTIONS)
        opts_rev = dict(reversed(list(opts_fwd.items())))
        state = {"claim": claim, "receipt_slice": receipt_slice, "verdict_options": opts_fwd}
        questions = {
            "fits_verdict": Noul(
                instructions="Does the relationship between `claim` and `receipt_slice` match one option in `verdict_options`?",
            ),
            "verdict_fwd": Choice(instructions="How does `receipt_slice` judge `claim`?", criteria=opts_fwd),
            "verdict_rev": Choice(instructions="How does `receipt_slice` judge `claim`?", criteria=opts_rev),
        }
        with _load_typesafe_client(base_url=base_url) as client:
            resp = client.system_one(state=state, questions=questions, model=PINNED_JEV_MODEL)
        c_fwd = resp.choices["verdict_fwd"]
        c_rev = resp.choices["verdict_rev"]
        p_fit = float(resp.nouls["fits_verdict"].noul)
        order_ok = bool(c_fwd.choice == c_rev.choice)
        p_top = float(c_fwd.probabilities[c_fwd.choice])
        verdict = str(c_fwd.choice) if (order_ok and p_fit >= 0.70 and p_top >= 0.70) else "ABSTAIN_HUMAN_REVIEW"
        return {
            "mode": "live_jev_1_16_0_ltsafe",
            "pinned_model": PINNED_JEV_MODEL,
            "resolved_model": str(getattr(resp, "model", PINNED_JEV_MODEL)),
            "claim": claim,
            "verdict": verdict,
            "verdict_fwd": str(c_fwd.choice),
            "verdict_rev": str(c_rev.choice),
            "option_order_invariant": order_ok,
            "companion_noul": round(p_fit, 4),
            "top_probability": round(p_top, 4),
        }
    except Exception as exc:
        return {
            "mode": "api_error_fail_closed_abstain",
            "claim": claim,
            "verdict": "ABSTAIN_HUMAN_REVIEW",
            "option_order_invariant": False,
            "error": str(exc),
        }
