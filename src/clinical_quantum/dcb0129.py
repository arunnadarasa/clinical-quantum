r"""NHS DCB0129 / DCB0160 Clinical Safety Case & Hazard Log Exporter.

Generates deterministic, zero-PHI, SHA-256 sealed NHS DCB0129 Hazard Logs (CSV, JSON, Markdown,
and 1-page sans-serif LaTeX Clinical Safety Case Summaries) ready for GP Practices, Primary Care
Networks (PCNs), Community Pharmacies, Community Diagnostic Centres (CDCs), Acute Hospitals /
NHS Foundation Trusts, and Integrated Care Boards (ICBs).

Hard Safety Invariants:
  - ``unconditional_bqp_advantage = False``
  - ``simulation_only = True``
  - ``phi_present = False`` (enforced via ``ClinicianFirewall.assert_zero_pii``)
  - All 6/6 core clinical safety hazards (``H-MEDQ-01..06``) remain strictly **OPEN**
    under human GMC/GPhC clinician and NHS Trust CSO sign-off authority.
"""
from __future__ import annotations

import csv
import io
from dataclasses import asdict, dataclass
from typing import Any

from clinical_quantum._version import __version__
from clinical_quantum.safety import ClinicianFirewall, NHS_DCB0129_HAZARDS, canonical_sha256

CANONICAL_AUTHOR_MD = (
    "**Arun Nadarasa** — Innovation Fellow (Cohort 5), Mid and South Essex NHS Foundation Trust · "
    "NHS Clinical Entrepreneur (Cohort 8) · QuESP (Quantum Entrepreneurial Skills Programme) Cohort 1 · "
    "International Social Prescribing Pharmacy Association (ISPPA), London, UK"
)

CANONICAL_AUTHOR_LINE = (
    r"\textbf{Arun Nadarasa} --- Innovation Fellow (Cohort 5), Mid and South Essex NHS Foundation Trust "
    r"$\cdot$ NHS Clinical Entrepreneur (Cohort 8) $\cdot$ QuESP Cohort 1 $\cdot$ "
    r"International Social Prescribing Pharmacy Association (ISPPA), London, UK"
)


def tex_escape(s: str) -> str:
    """Escape LaTeX special characters cleanly."""
    return (
        str(s)
        .replace("\\", r"\textbackslash{}")
        .replace("&", r"\&")
        .replace("%", r"\%")
        .replace("$", r"\$")
        .replace("#", r"\#")
        .replace("_", r"\_")
        .replace("^", r"\^{}")
        .replace("~", r"\textasciitilde{}")
        .replace("£", r"\pounds ")
        .replace("·", r" $\cdot$ ")
        .replace("—", "---")
        .replace("–", "--")
    )


CSC_QT_URL = "https://csc-qt.curistica.com/"
CSC_QT_CREDIT_NOTICE = (
    "Clinical Safety Case quality alignment inspired by Curistica's free, peer-reviewed "
    "Clinical Safety Case Quality Tool (CSC-QT: https://csc-qt.curistica.com/, 36 indicators "
    "across 5 DCB0129/DCB0160 domains). Clinical Quantum® is an independent open-source project "
    "and is not affiliated with or endorsed by Curistica."
)

CSC_QT_FIVE_DOMAINS: tuple[dict[str, str], ...] = (
    {
        "domain_id": "D1",
        "domain": "Scope & Context",
        "clinical_quantum_mapping": "Care-setting profile (GP Practice/PCN, Pharmacy, CDC, Hospital, ICB), WireRouter lane, SNOMED CT ValueSet & Trust Service Scope Gate.",
    },
    {
        "domain_id": "D2",
        "domain": "Hazard Identification & Structure",
        "clinical_quantum_mapping": "6 core structured hazards (H-MEDQ-01..06) covering epistemic hype, simulation misuse, P09 QML routing, noise/abstention, PHI leaks & unsupervised clinical action.",
    },
    {
        "domain_id": "D3",
        "domain": "Risk Assessment",
        "clinical_quantum_mapping": "Explicit initial & residual Likelihood x Severity matrices (all 6/6 strictly OPEN pending local CSO risk scoring).",
    },
    {
        "domain_id": "D4",
        "domain": "Controls & Evidence",
        "clinical_quantum_mapping": "Executable Python + Rust + 82 Lean 4 theorem declarations across 6 files (13 Middleware, 15 Composition, 22 Q-Rattle, 16 OpSem, 10 Sensing, 6 L9), Gate G4 classical spoilers, MQT QCEC circuit equivalence, Dead-SDK quarantine & SHA-256 receipts.",
    },
    {
        "domain_id": "D5",
        "domain": "Safety Argument",
        "clinical_quantum_mapping": "Hard locks (unconditional_bqp_advantage=False, simulation_only=True, phi_present=False, H-MEDQ-04 >= 25% retention) under mandatory GMC/GPhC/CSO sign-off.",
    },
)


CARE_SETTING_PROFILES: dict[str, dict[str, str]] = {
    "gp_practice_pcn": {
        "label": "GP Practice / Primary Care Network (PCN)",
        "default_org": "Example NHS GP Practice / Primary Care Network (PCN)",
        "cso_role": "ICB / PCN Clinical Safety Officer (DCB0129 / DCB0160) & Practice Caldicott Lead",
        "clinical_lead_role": "GP Partner (GMC) / PCN Lead Clinical Pharmacist (GPhC)",
    },
    "community_pharmacy": {
        "label": "Community Pharmacy / Clinical Pharmacy Service",
        "default_org": "Example NHS Community Pharmacy / PCN Pharmacy Hub",
        "cso_role": "Superintendent Pharmacist & ICB Clinical Safety Officer (DCB0129 / DCB0160)",
        "clinical_lead_role": "GPhC Responsible Pharmacist / Independent Prescriber",
    },
    "cdc": {
        "label": "Community Diagnostic Centre (CDC)",
        "default_org": "Example NHS Community Diagnostic Centre (CDC)",
        "cso_role": "Host Trust / ICB Clinical Safety Officer (DCB0129 / DCB0160)",
        "clinical_lead_role": "GMC Clinical Diagnostic Lead / Senior Clinical Scientist",
    },
    "acute_hospital_trust": {
        "label": "Acute NHS Foundation Trust / Hospital",
        "default_org": "Example NHS Foundation Trust / Hospital",
        "cso_role": "Trust Clinical Safety Officer (DCB0129 / DCB0160)",
        "clinical_lead_role": "GMC / GPhC Registered Hospital Clinical Lead",
    },
    "icb_sde": {
        "label": "Integrated Care Board (ICB) / NHS Secure Data Environment (SDE)",
        "default_org": "Example NHS Integrated Care Board (ICB) / SDE",
        "cso_role": "ICB Chief Clinical Information Officer (CCIO) & Clinical Safety Officer",
        "clinical_lead_role": "ICB Caldicott Guardian & GMC/GPhC Digital Lead",
    },
}


_HAZARD_ENRICHMENT: dict[str, dict[str, Any]] = {
    "H-MEDQ-01": {
        "clinical_cause": "Vendor or algorithm claims unconditional quantum speedup without benchmarking strong classical baselines (Gate G4).",
        "potential_harm": "Misallocation of NHS digital/clinical resources or premature reliance on unproven computational models.",
        "initial_likelihood": 4,
        "initial_severity": 3,
        "implemented_controls": "Mandatory Gate G4 classical spoiler comparison (1D MPS/DMRG, Truncated Power, Pauli-DAOE, DFT/GPU) + unconditional_bqp_advantage=False hard lock.",
        "residual_likelihood": 2,
        "residual_severity": 2,
    },
    "H-MEDQ-02": {
        "clinical_cause": "In-silico molecular, NMR, or quantum-sensor simulation outputs treated as validated patient-facing diagnostic or prescribing advice.",
        "potential_harm": "Inappropriate clinical dosing, delayed standard-of-care pathway, or diagnostic error.",
        "initial_likelihood": 3,
        "initial_severity": 5,
        "implemented_controls": "Hard simulation_only=True lock on all dossiers, rubric Problem & Value capped at 4/5 until wet-lab/HRA-IRAS validation, human GMC/GPhC gate.",
        "residual_likelihood": 1,
        "residual_severity": 4,
    },
    "H-MEDQ-03": {
        "clinical_cause": "Tabular GP (EMIS/SystmOne) or hospital EHR, FHIR, CT/PET imaging, or appointment/bed scheduling routed to noisy QML/QRAM instead of classical Wire.C infrastructure.",
        "potential_harm": "Degraded predictive accuracy vs classical GPU/MILP baselines and wasted primary or secondary care digital engineering time.",
        "initial_likelihood": 4,
        "initial_severity": 3,
        "implemented_controls": "Deterministic SafeCQ P09 Anti-QRAM WireRouter + Compendium-24 (0/24 tabular EHR QML) auto-redirection to Wire.C.",
        "residual_likelihood": 1,
        "residual_severity": 2,
    },
    "H-MEDQ-04": {
        "clinical_cause": "Two-qubit gate noise, non-Clifford shot-variance blow-up (||b||_1 > 2), or post-selection survival collapse (p_keep < 0.25).",
        "potential_harm": "Silent corruption of physical energy/barrier or spectroscopic estimates presented to clinicians.",
        "initial_likelihood": 4,
        "initial_severity": 4,
        "implemented_controls": "ClinicalCommitGate automated vetoes (LKW ||b||_1 <= 2.0, 4t visibility >= 0.05, Maybe-Box p_keep >= 0.25) + upfront FinOps budget caps.",
        "residual_likelihood": 2,
        "residual_severity": 2,
    },
    "H-MEDQ-05": {
        "clinical_cause": "Patient-identifiable data (NHS numbers, postcodes, names, raw EPR rows) accidentally pasted into external vendor/cloud compute pipelines.",
        "potential_harm": "UK GDPR / Data Protection Act 2018 breach, loss of patient trust, and ICO/Caldicott incident.",
        "initial_likelihood": 3,
        "initial_severity": 5,
        "implemented_controls": "Zero-PHI ClinicianFirewall hard rejection + Five-Safes SDE aggregate-only SQL (n < 10 suppressed, nearest-5 rounded) + public RCSB PDB inputs only.",
        "residual_likelihood": 1,
        "residual_severity": 4,
    },
    "H-MEDQ-06": {
        "clinical_cause": "Downstream workflow attempts autonomous prescribing, biopsy staging, or triage escalation without clinician verification.",
        "potential_harm": "Direct patient harm from unverified automated clinical intervention.",
        "initial_likelihood": 3,
        "initial_severity": 5,
        "implemented_controls": "Human-in-the-loop authority strictly enforced; zero EHR write-back interfaces; all 6/6 DCB0129 hazards remain OPEN pending local CSO sign-off.",
        "residual_likelihood": 1,
        "residual_severity": 4,
    },
}


@dataclass(frozen=True)
class DCB0129HazardRecord:
    """Single structured row in an NHS DCB0129 Hazard Log."""

    hazard_id: str
    hazard_title: str
    clinical_cause: str
    potential_harm: str
    initial_likelihood: int
    initial_severity: int
    initial_risk_rating: int
    implemented_controls: str
    residual_likelihood: int
    residual_severity: int
    residual_risk_rating: int
    status: str
    signoff_authority: str

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass(frozen=True)
class DCB0129SafetyPack:
    """SHA-256 sealed NHS DCB0129 Clinical Safety Case Summary & Hazard Log."""

    document_id: str
    host_trust: str
    study_title: str
    assigned_wire: str
    clinical_safety_officer_role: str
    clinical_lead_role: str
    snomed_codes: tuple[str, ...]
    hazards: tuple[DCB0129HazardRecord, ...]
    all_6_hazards_open: bool
    simulation_only: bool
    unconditional_bqp_advantage: bool
    phi_present: bool
    safety_pack_sha256: str

    def to_dict(self) -> dict[str, Any]:
        return {
            "schema_version": "clinical_quantum_nhs_dcb0129_v1",
            "clinical_quantum_version": __version__,
            "document_id": self.document_id,
            "host_trust": self.host_trust,
            "study_title": self.study_title,
            "assigned_wire": self.assigned_wire,
            "clinical_safety_officer_role": self.clinical_safety_officer_role,
            "clinical_lead_role": self.clinical_lead_role,
            "snomed_codes": list(self.snomed_codes),
            "epistemic_and_safety_locks": {
                "all_6_hazards_open": self.all_6_hazards_open,
                "simulation_only": self.simulation_only,
                "unconditional_bqp_advantage": self.unconditional_bqp_advantage,
                "phi_present": self.phi_present,
            },
            "hazards": [h.to_dict() for h in self.hazards],
            "csc_qt_quality_bridge": {
                "tool_url": CSC_QT_URL,
                "credit_notice": CSC_QT_CREDIT_NOTICE,
                "five_domains": list(CSC_QT_FIVE_DOMAINS),
            },
            "safety_pack_sha256": self.safety_pack_sha256,
        }

    def to_csv(self) -> str:
        """Export an NHS DCB0129 Hazard Log spreadsheet CSV (UTF-8, zero PHI)."""
        buf = io.StringIO()
        fieldnames = [
            "document_id",
            "host_trust",
            "study_title",
            "assigned_wire",
            "hazard_id",
            "hazard_title",
            "clinical_cause",
            "potential_harm",
            "initial_likelihood",
            "initial_severity",
            "initial_risk_rating",
            "implemented_controls",
            "residual_likelihood",
            "residual_severity",
            "residual_risk_rating",
            "status",
            "signoff_authority",
        ]
        writer = csv.DictWriter(buf, fieldnames=fieldnames, lineterminator="\n")
        writer.writeheader()
        for h in self.hazards:
            row = h.to_dict()
            row["document_id"] = self.document_id
            row["host_trust"] = self.host_trust
            row["study_title"] = self.study_title
            row["assigned_wire"] = self.assigned_wire
            writer.writerow(row)
        return buf.getvalue()

    def to_markdown(self) -> str:
        """Render a human-readable NHS DCB0129 Clinical Safety Case & Hazard Log in Markdown."""
        snomed_str = ", ".join(f"`{c}`" for c in self.snomed_codes) if self.snomed_codes else "None specified (Wire.C scoping)"
        lines = [
            f"# NHS DCB0129 / DCB0160 Clinical Safety Case & Hazard Log (`{self.document_id}`)",
            "",
            f"- **Host NHS Trust / ICB:** {self.host_trust}",
            f"- **Candidate Study / Pilot:** {self.study_title}",
            f"- **Assigned Architectural Lane:** `{self.assigned_wire}`",
            f"- **Verified SNOMED CT Scope (`Wire.C`):** {snomed_str}",
            f"- **Clinical Safety Authority:** {self.clinical_safety_officer_role} · {self.clinical_lead_role}",
            "- **Hard Safety Locks:** `all_6_hazards_open = True` · `simulation_only = True` · `unconditional_bqp_advantage = False` · `phi_present = False`",
            f"- **Audit Digest (`SHA-256`):** `{self.safety_pack_sha256}`",
            f"- **Reference Framework Author:** {CANONICAL_AUTHOR_MD}",
            "",
            "| Hazard ID | Hazard Description | Initial (L×S) | Implemented Technical & Governance Controls | Residual (L×S) | Status | Sign-Off Authority |",
            "| :--- | :--- | :---: | :--- | :---: | :---: | :--- |",
        ]
        for h in self.hazards:
            lines.append(
                f"| `{h.hazard_id}` | {h.hazard_title} | {h.initial_likelihood}×{h.initial_severity}={h.initial_risk_rating} | "
                f"{h.implemented_controls} | {h.residual_likelihood}×{h.residual_severity}={h.residual_risk_rating} | **{h.status}** | {h.signoff_authority} |"
            )
        lines.extend(
            [
                "",
                "## Curistica CSC-QT 5-Domain Quality Self-Assessment Bridge",
                f"Before submitting a full DCB0129 / DCB0160 Clinical Safety Case Report, evaluate documentation quality using Curistica's free peer-reviewed **Clinical Safety Case Quality Tool (CSC-QT)**: {CSC_QT_URL}",
                "",
                "| CSC-QT Domain | Clinical Quantum® Artifact Mapping |",
                "| :--- | :--- |",
            ]
        )
        for dom in CSC_QT_FIVE_DOMAINS:
            lines.append(f"| **{dom['domain_id']}. {dom['domain']}** | {dom['clinical_quantum_mapping']} |")
        lines.extend(
            [
                "",
                f"> **Clinical Safety Quality Credit:** {CSC_QT_CREDIT_NOTICE}",
                "> **Mandatory NHS DCB0129 Notice:** This automated export supports pre-pilot safety scoping only. "
                "All 6 hazards remain strictly **OPEN** until reviewed, locally risk-scored, and formally signed off by the "
                "host NHS organisation's appointed Clinical Safety Officer (CSO) and Caldicott Guardian.",
            ]
        )
        return "\n".join(lines) + "\n"

    def to_latex(self) -> str:
        """Render a clean 1-page sans-serif executive NHS DCB0129 Clinical Safety Summary."""
        rows = []
        for h in self.hazards:
            rows.append(
                f"\\texttt{{{tex_escape(h.hazard_id)}}} & "
                f"{tex_escape(h.hazard_title)} & "
                f"{h.initial_likelihood}$\\times${h.initial_severity}={h.initial_risk_rating} & "
                f"{tex_escape(h.implemented_controls)} & "
                f"{h.residual_likelihood}$\\times${h.residual_severity}={h.residual_risk_rating} & "
                f"\\textbf{{\\color{{crimson}}{tex_escape(h.status)}}} \\\\"
            )
        rows_tex = "\n\\midrule\n".join(rows)
        snomed_tex = ", ".join(self.snomed_codes) if self.snomed_codes else "None specified (Wire.C scoping)"
        return rf"""\documentclass[8.4pt,a4paper]{{article}}
\usepackage[margin=1.15cm,top=1.20cm,bottom=1.25cm,headheight=13pt,headsep=7pt,footskip=16pt]{{geometry}}
\usepackage[T1]{{fontenc}}
\usepackage{{lmodern}}
\renewcommand{{\familydefault}}{{\sfdefault}}
\usepackage{{microtype}}
\usepackage{{amsmath,amssymb}}
\usepackage{{booktabs}}
\usepackage{{tabularx}}
\usepackage[table]{{xcolor}}
\usepackage[most]{{tcolorbox}}
\usepackage{{fancyhdr}}
\usepackage{{lastpage}}

\definecolor{{navy}}{{HTML}}{{0F172A}}
\definecolor{{nhsblue}}{{HTML}}{{005EB8}}
\definecolor{{teal}}{{HTML}}{{0F766E}}
\definecolor{{crimson}}{{HTML}}{{9F1239}}
\definecolor{{slate}}{{HTML}}{{334155}}
\definecolor{{muted}}{{HTML}}{{64748B}}
\definecolor{{bgsoft}}{{HTML}}{{F8FAFC}}
\definecolor{{tblhead}}{{HTML}}{{EFF6FF}}
\definecolor{{borderc}}{{HTML}}{{CBD5E1}}

\pagestyle{{fancy}}
\fancyhf{{}}
\renewcommand{{\headrulewidth}}{{0.4pt}}
\renewcommand{{\headrule}}{{\hbox to\headwidth{{\color{{borderc}}\leaders\hrule height \headrulewidth\hfill}}}}
\renewcommand{{\footrulewidth}}{{0.4pt}}
\renewcommand{{\footrule}}{{\hbox to\headwidth{{\color{{borderc}}\leaders\hrule height \footrulewidth\hfill}}}}
\fancyhead[L]{{\scriptsize\color{{nhsblue}}\textbf{{NHS DCB0129 / DCB0160 CLINICAL SAFETY CASE SUMMARY}}}}
\fancyhead[R]{{\scriptsize\color{{crimson}}\textbf{{ALL 6/6 HAZARDS STRICTLY OPEN}}}}
\fancyfoot[L]{{\scriptsize\color{{muted}}Clinical Quantum v{tex_escape(__version__)} $\cdot$ {tex_escape(self.document_id)} $\cdot$ SHA-256: \texttt{{{tex_escape(self.safety_pack_sha256[:16])}}}}}
\fancyfoot[R]{{\scriptsize\color{{slate}}Page \thepage\ of \pageref{{LastPage}}}}

\newcolumntype{{Y}}{{>{{\raggedright\arraybackslash}}X}}
\renewcommand{{\arraystretch}}{{1.25}}
\setlength{{\tabcolsep}}{{4pt}}
\setlength{{\parindent}}{{0pt}}

\begin{{document}}
\begin{{tcolorbox}}[enhanced,colback=navy,colframe=navy,arc=3pt,left=10pt,right=10pt,top=8pt,bottom=8pt,borderline south={{2.5pt}}{{0pt}}{{nhsblue}}]
{{\color{{white}}\fontsize{{12.5}}{{14.5}}\selectfont\bfseries NHS DCB0129 Clinical Safety Case \& Hazard Log}}\\[3pt]
{{\color{{borderc}}\fontsize{{8.4}}{{10.2}}\selectfont Host Organisation: \textbf{{\color{{white}}{tex_escape(self.host_trust)}}} $\cdot$ Study: {tex_escape(self.study_title)}}}\\[3pt]
{{\color{{borderc}}\fontsize{{7.4}}{{9.2}}\selectfont {CANONICAL_AUTHOR_LINE}}}
\end{{tcolorbox}}
\vspace{{5pt}}

\begin{{tcolorbox}}[enhanced,colback=bgsoft,colframe=borderc,arc=2pt,left=8pt,right=8pt,top=5pt,bottom=5pt,borderline west={{3pt}}{{0pt}}{{teal}}]
\footnotesize
\textbf{{Architectural Lane:}} \texttt{{{tex_escape(self.assigned_wire)}}} \quad|\quad
\textbf{{SNOMED CT Scope:}} \texttt{{{tex_escape(snomed_tex)}}} \quad|\quad
\textbf{{CSO Role:}} {tex_escape(self.clinical_safety_officer_role)}\\[2pt]
\textbf{{Epistemic \& Safety Locks:}} \texttt{{unconditional\_bqp\_advantage=False}} $\cdot$ \texttt{{simulation\_only=True}} $\cdot$ \texttt{{phi\_present=False}} $\cdot$ \textbf{{All 6/6 DCB0129 Hazards OPEN}}.
\end{{tcolorbox}}
\vspace{{6pt}}

\small\textbf{{\color{{navy}}Mandatory Pre-Pilot Hazard Log (H-MEDQ-01 to H-MEDQ-06)}}\\[4pt]
\scriptsize
\begin{{tabularx}}{{\textwidth}}{{@{{}}l Y c Y c c@{{}}}}
\toprule
\rowcolor{{tblhead}}
\textbf{{ID}} & \textbf{{Clinical Safety Hazard}} & \textbf{{Init}} & \textbf{{Technical \& Governance Controls}} & \textbf{{Resid}} & \textbf{{Status}} \\
\midrule
{rows_tex}
\bottomrule
\end{{tabularx}}

\vspace{{8pt}}
\begin{{tcolorbox}}[enhanced,colback=bgsoft,colframe=borderc,arc=2pt,left=8pt,right=8pt,top=6pt,bottom=6pt,borderline west={{3pt}}{{0pt}}{{crimson}}]
\footnotesize
\textbf{{\color{{crimson}}Local NHS Clinical Safety Officer (CSO) \& Caldicott Sign-Off Block (Required Prior to Any Live Clinical Deployment)}}\\[3pt]
This pre-pilot hazard log is generated automatically for governance scoping under \texttt{{simulation\_only=True}} and \texttt{{phi\_present=False}}. No hazard may be transitioned from \textbf{{OPEN}} to \textbf{{MITIGATED/CLOSED}} without formal local risk assessment, Clinical Safety Case Report (CSCR) review, and formal sign-off by the host Trust CSO, Caldicott Guardian, and GMC/GPhC Clinical Lead.\\[6pt]
\textbf{{Trust CSO Signature / Date:}} \rule{{4.4cm}}{{0.4pt}} \qquad
\textbf{{Caldicott / CCIO Signature / Date:}} \rule{{4.4cm}}{{0.4pt}}
\end{{tcolorbox}}
\end{{document}}
"""


def build_dcb0129_safety_pack(
    *,
    host_trust: str | None = None,
    care_setting: str = "acute_hospital_trust",
    study_title: str = "Clinical Quantum Feasibility Scoping Study",
    assigned_wire: str = "WIRE_C_CLASSICAL_ONLY",
    clinical_safety_officer_role: str | None = None,
    clinical_lead_role: str | None = None,
    snomed_codes: tuple[str, ...] | list[str] = (),
    document_id: str = "CQ-DCB0129-HL-V1",
) -> DCB0129SafetyPack:
    """Build a deterministic, zero-PHI, SHA-256 sealed NHS DCB0129 Clinical Safety Pack across GP, Pharmacy & Hospital settings."""
    profile = CARE_SETTING_PROFILES.get(care_setting, CARE_SETTING_PROFILES["acute_hospital_trust"])
    org_name = host_trust if host_trust is not None else profile["default_org"]
    cso_role = clinical_safety_officer_role if clinical_safety_officer_role is not None else profile["cso_role"]
    lead_role = clinical_lead_role if clinical_lead_role is not None else profile["clinical_lead_role"]
    clean_codes = tuple(str(c).strip() for c in snomed_codes if str(c).strip())
    ClinicianFirewall.assert_zero_pii(
        {
            "document_id": document_id,
            "host_trust": org_name,
            "study_title": study_title,
            "assigned_wire": assigned_wire,
            "cso": cso_role,
            "lead": lead_role,
            "snomed_codes": clean_codes,
        }
    )

    records: list[DCB0129HazardRecord] = []
    for base in NHS_DCB0129_HAZARDS:
        hid = base["id"]
        enr = _HAZARD_ENRICHMENT[hid]
        init_l = int(enr["initial_likelihood"])
        init_s = int(enr["initial_severity"])
        res_l = int(enr["residual_likelihood"])
        res_s = int(enr["residual_severity"])
        records.append(
            DCB0129HazardRecord(
                hazard_id=hid,
                hazard_title=base["title"],
                clinical_cause=str(enr["clinical_cause"]),
                potential_harm=str(enr["potential_harm"]),
                initial_likelihood=init_l,
                initial_severity=init_s,
                initial_risk_rating=init_l * init_s,
                implemented_controls=str(enr["implemented_controls"]),
                residual_likelihood=res_l,
                residual_severity=res_s,
                residual_risk_rating=res_l * res_s,
                status="OPEN",
                signoff_authority=base["authority"],
            )
        )

    payload_for_hash = {
        "document_id": document_id,
        "host_trust": org_name,
        "study_title": study_title,
        "assigned_wire": assigned_wire,
        "clinical_safety_officer_role": cso_role,
        "clinical_lead_role": lead_role,
        "snomed_codes": list(clean_codes),
        "hazards": [r.to_dict() for r in records],
    }
    return DCB0129SafetyPack(
        document_id=document_id,
        host_trust=org_name,
        study_title=study_title,
        assigned_wire=assigned_wire,
        clinical_safety_officer_role=cso_role,
        clinical_lead_role=lead_role,
        snomed_codes=clean_codes,
        hazards=tuple(records),
        all_6_hazards_open=True,
        simulation_only=True,
        unconditional_bqp_advantage=False,
        phi_present=False,
        safety_pack_sha256=canonical_sha256(payload_for_hash),
    )
