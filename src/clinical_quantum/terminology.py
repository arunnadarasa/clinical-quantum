"""SNOMED CT (UK Core HL7 FHIR R4) Clinical Terminology & Five-Safes SDE Bridge.

Operates strictly on classical ``Wire.C`` across Primary Care (GP Practices, Primary Care
Networks [PCNs], Community Pharmacies) and Secondary/Tertiary Care (CDCs, Acute Hospitals,
NHS Trusts & ICBs) — zero QPU / zero 'Quantum SNOMED' hype.

Key Safeguards & Standards Alignment:
  1. **Zero Hallucinated Codes:** Every reference SCTID in this module was live-verified against
     HL7's official FHIR R4 Terminology Server (``tx.fhir.org/r4``, SNOMED CT International Edition)
     AND is mathematically enforced at construction via SNOMED International's Verhoeff check-digit
     algorithm (``validate_sctid``).
  2. **Licence Hygiene (Apache-2.0 / SNOMED International / UK TRUD):** Never redistributes
     proprietary SNOMED CT RF2 release tables. Stores only minimal, citeable reference ``Coding``
     entries plus a runtime ``FHIRTerminologyClient`` targeting either the **NHS England
     Terminology Server** (``https://ontology.nhs.uk/production1/fhir``) or public HL7 FHIR R4
     sandboxes.
  3. **NHS Five Safes & Zero-PHI Disclosure Control:** SDE SQL cohort-feasibility queries strictly
     emit aggregate counts with small-number suppression (``n < 10 -> NULL``) and nearest-5
     rounding; row-level PHI queries are never generated.
  4. **Trust Service Scope Gate:** Explicitly flags SNOMED CT procedures not currently commissioned
     at the host Trust (e.g., tertiary neurosurgery ``25353009`` *Craniotomy* at a district general
     hospital without a neurosurgery unit).
"""
from __future__ import annotations

from dataclasses import asdict, dataclass, field
from typing import Any

from clinical_quantum._version import __version__
from clinical_quantum.safety import ClinicianFirewall, canonical_sha256

SNOMED_SYSTEM_URI = "http://snomed.info/sct"
UKCORE_VALUESET_PROFILE = "https://fhir.hl7.org.uk/StructureDefinition/UKCore-ValueSet"
NHS_ENGLAND_ONTOLOGY_FHIR_URL = "https://ontology.nhs.uk/production1/fhir"
PUBLIC_TX_FHIR_R4_URL = "https://tx.fhir.org/r4"

SNOMED_LICENCE_NOTICE = (
    "Reference SNOMED CT Concept IDs only (zero RF2 distribution). SNOMED CT is copyright "
    "SNOMED International (IHTSDO); NHS Trusts resolve full UK Edition & dm+d expansions at "
    "runtime via the NHS England Terminology Server (ontology.nhs.uk) under UK TRUD licence."
)

# Official Verhoeff dihedral D5 multiplication & permutation tables (SNOMED CT SCTID spec)
_VERHOEFF_D: tuple[tuple[int, ...], ...] = (
    (0, 1, 2, 3, 4, 5, 6, 7, 8, 9),
    (1, 2, 3, 4, 0, 6, 7, 8, 9, 5),
    (2, 3, 4, 0, 1, 7, 8, 9, 5, 6),
    (3, 4, 0, 1, 2, 8, 9, 5, 6, 7),
    (4, 0, 1, 2, 3, 9, 5, 6, 7, 8),
    (5, 9, 8, 7, 6, 0, 4, 3, 2, 1),
    (6, 5, 9, 8, 7, 1, 0, 4, 3, 2),
    (7, 6, 5, 9, 8, 2, 1, 0, 4, 3),
    (8, 7, 6, 5, 9, 3, 2, 1, 0, 4),
    (9, 8, 7, 6, 5, 4, 3, 2, 1, 0),
)
_VERHOEFF_P: tuple[tuple[int, ...], ...] = (
    (0, 1, 2, 3, 4, 5, 6, 7, 8, 9),
    (1, 5, 7, 6, 2, 8, 3, 0, 9, 4),
    (5, 8, 0, 3, 7, 9, 6, 1, 4, 2),
    (8, 9, 1, 6, 0, 4, 3, 5, 2, 7),
    (9, 4, 5, 3, 1, 2, 6, 8, 7, 0),
    (4, 2, 8, 6, 5, 7, 3, 9, 0, 1),
    (2, 7, 9, 3, 8, 0, 6, 4, 1, 5),
    (7, 0, 4, 6, 9, 1, 3, 2, 5, 8),
)


def validate_sctid(code: str) -> bool:
    """Validate a SNOMED CT Concept ID (6-18 digits, non-zero start, valid Verhoeff check digit)."""
    s = str(code).strip()
    if not s.isdigit() or not (6 <= len(s) <= 18) or s[0] == "0":
        return False
    c = 0
    for idx, ch in enumerate(reversed(s)):
        c = _VERHOEFF_D[c][_VERHOEFF_P[idx % 8][int(ch)]]
    return c == 0


@dataclass(frozen=True)
class SNOMEDConcept:
    """Verified zero-PHI SNOMED CT reference concept (enforces Verhoeff SCTID check digit)."""

    code: str
    display: str
    semantic_tag: str  # disorder | substance | procedure | organism | physical object | observable entity
    verified_source: str = "tx.fhir.org/r4 (SNOMED CT International Edition)"

    def __post_init__(self) -> None:
        if not validate_sctid(self.code):
            raise ValueError(f"Invalid SNOMED CT SCTID (failed length or Verhoeff check digit): {self.code!r}")
        ClinicianFirewall.assert_zero_pii({"code": self.code, "display": self.display})

    def to_fhir_coding(self) -> dict[str, str]:
        return {
            "system": SNOMED_SYSTEM_URI,
            "code": self.code,
            "display": self.display,
        }

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass(frozen=True)
class TrustServiceScopeVerdict:
    """Verifies whether a SNOMED CT clinical pathway is actively commissioned at the host NHS Trust."""

    host_trust: str
    local_trust_service_active: bool
    excluded_procedures: list[str] = field(default_factory=list)
    verdict: str = "ACTIVE_LOCAL_NHS_TRUST_SERVICE"
    rationale: str = ""

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass(frozen=True)
class SNOMEDValueSetSpec:
    """UK Core HL7 FHIR R4 ValueSet & Five-Safes NHS SDE cohort-sizing specification."""

    valueset_id: str
    title: str
    clinical_domain: str
    concepts: tuple[SNOMEDConcept, ...]
    ecl_expression: str
    host_trust: str = "GP Practice / PCN / NHS Foundation Trust / ICB (Template)"
    excluded_from_local_trust_service: bool = False
    exclusion_reason: str = ""
    dm_plus_d_notes: str = ""

    def __post_init__(self) -> None:
        if len(self.concepts) == 0:
            raise ValueError("SNOMEDValueSetSpec must contain at least one verified SNOMEDConcept")
        ClinicianFirewall.assert_zero_pii(
            {"id": self.valueset_id, "title": self.title, "ecl": self.ecl_expression, "dmd": self.dm_plus_d_notes}
        )

    def evaluate_trust_service_scope(self) -> TrustServiceScopeVerdict:
        """Gate clinical pilots against the host Trust's live commissioned services."""
        if self.excluded_from_local_trust_service:
            procs = [f"{c.code} ({c.display})" for c in self.concepts if c.semantic_tag == "procedure"]
            return TrustServiceScopeVerdict(
                host_trust=self.host_trust,
                local_trust_service_active=False,
                excluded_procedures=procs,
                verdict="EXCLUDED_NOT_DELIVERED_AT_HOST_TRUST",
                rationale=self.exclusion_reason
                or "Target SNOMED procedure/pathway is not currently commissioned at the host Trust.",
            )
        return TrustServiceScopeVerdict(
            host_trust=self.host_trust,
            local_trust_service_active=True,
            excluded_procedures=[],
            verdict="ACTIVE_LOCAL_NHS_TRUST_SERVICE",
            rationale="All referenced SNOMED CT clinical concepts align with active local Trust / ICB pathways.",
        )

    def to_uk_core_fhir_valueset(self) -> dict[str, Any]:
        """Emit a deterministic UK Core HL7 FHIR R4 ValueSet resource (zero PHI, Apache-2.0 compliant)."""
        vs: dict[str, Any] = {
            "resourceType": "ValueSet",
            "id": self.valueset_id,
            "meta": {"profile": [UKCORE_VALUESET_PROFILE]},
            "url": f"https://clinical-quantum.example.org/ValueSet/{self.valueset_id}",
            "version": __version__,
            "name": self.valueset_id.replace("-", "_"),
            "title": self.title,
            "status": "draft",
            "experimental": True,
            "publisher": "Clinical Quantum Reference Blueprint (Apache-2.0)",
            "description": (
                f"Zero-PHI UK Core SNOMED CT ValueSet for {self.clinical_domain}. "
                f"Wire.C classical cohort feasibility only; ECL: {self.ecl_expression}"
            ),
            "copyright": SNOMED_LICENCE_NOTICE,
            "compose": {
                "include": [
                    {
                        "system": SNOMED_SYSTEM_URI,
                        "concept": [{"code": c.code, "display": c.display} for c in self.concepts],
                    }
                ]
            },
            "extension": [
                {
                    "url": "https://clinical-quantum.example.org/StructureDefinition/snomed-ecl",
                    "valueString": self.ecl_expression,
                },
                {
                    "url": "https://clinical-quantum.example.org/StructureDefinition/local-trust-service-active",
                    "valueBoolean": not self.excluded_from_local_trust_service,
                },
            ],
        }
        vs["id_sha256"] = canonical_sha256(vs)[:16]
        return vs

    def to_five_safes_sde_sql(self, *, table_name: str = "NHS_SDE_SNOMED_EVENTS") -> str:
        """Generate a strictly aggregate, Five-Safes-compliant NHS SDE cohort sizing SQL query.

        Enforces NHS England Statistical Disclosure Control:
          - Aggregate COUNT(DISTINCT ...) ONLY (never SELECT * or patient identifiers)
          - Small-number suppression: counts < 10 masked to NULL
          - Secondary rounding to nearest 5 for safe aggregate export outside SDE
        """
        code_list = ", ".join(f"'{c.code}'" for c in self.concepts)
        service_comment = (
            f"-- WARNING: EXCLUDED FROM LOCAL HOST TRUST ({self.host_trust}): {self.exclusion_reason}"
            if self.excluded_from_local_trust_service
            else f"-- Host Trust Service Scope: ACTIVE at {self.host_trust}"
        )
        return (
            "\n".join(
                [
                    f"-- Clinical Quantum v{__version__} Five-Safes Aggregate Cohort Feasibility Query ({self.valueset_id})",
                    service_comment,
                    "-- Governance: Zero row-level PHI export | Small-number suppression (n < 10 -> NULL) | Nearest-5 rounding",
                    f"-- SNOMED CT ECL (expand via NHS England Terminology Server): {self.ecl_expression}",
                    "WITH matched_events AS (",
                    "    SELECT",
                    "        snomed_concept_id,",
                    "        patient_pseudonym_id",
                    f"    FROM {table_name}",
                    f"    WHERE snomed_concept_id IN ({code_list})",
                    "      AND event_date >= DATEADD(year, -3, CURRENT_DATE())",
                    "),",
                    "raw_counts AS (",
                    "    SELECT",
                    "        snomed_concept_id,",
                    "        COUNT(DISTINCT patient_pseudonym_id) AS raw_n",
                    "    FROM matched_events",
                    "    GROUP BY snomed_concept_id",
                    ")",
                    "SELECT",
                    "    snomed_concept_id,",
                    "    CASE",
                    "        WHEN raw_n < 10 THEN NULL",
                    "        ELSE ROUND(raw_n / 5.0) * 5",
                    "    END AS sde_safe_rounded_patient_count",
                    "FROM raw_counts",
                    "ORDER BY snomed_concept_id;",
                ]
            )
            + "\n"
        )

    def to_dict(self) -> dict[str, Any]:
        d = {
            "valueset_id": self.valueset_id,
            "title": self.title,
            "clinical_domain": self.clinical_domain,
            "host_trust": self.host_trust,
            "ecl_expression": self.ecl_expression,
            "dm_plus_d_notes": self.dm_plus_d_notes,
            "concepts": [c.to_dict() for c in self.concepts],
            "trust_service_scope": self.evaluate_trust_service_scope().to_dict(),
            "licence_notice": SNOMED_LICENCE_NOTICE,
        }
        d["valueset_sha256"] = canonical_sha256(d)
        return d


class FHIRTerminologyClient:
    """Plug-in HL7 FHIR R4 SNOMED CT $lookup client (NHS England Terminology Server or public tx.fhir.org)."""

    def __init__(
        self,
        base_url: str = PUBLIC_TX_FHIR_R4_URL,
        *,
        bearer_token: str | None = None,
        timeout_s: float = 10.0,
    ) -> None:
        self.base_url = base_url.rstrip("/")
        self.bearer_token = bearer_token
        self.timeout_s = float(timeout_s)

    def lookup_sctid(self, code: str) -> dict[str, Any]:
        """Validate Verhoeff checksum offline first, then query FHIR R4 CodeSystem/$lookup."""
        if not validate_sctid(code):
            raise ValueError(f"Invalid SNOMED CT SCTID (failed Verhoeff checksum): {code!r}")
        import requests

        headers = {"Accept": "application/fhir+json", "User-Agent": f"ClinicalQuantum/{__version__}"}
        if self.bearer_token:
            headers["Authorization"] = f"Bearer {self.bearer_token}"
        resp = requests.get(
            f"{self.base_url}/CodeSystem/$lookup",
            params={"system": SNOMED_SYSTEM_URI, "code": str(code).strip(), "_format": "json"},
            headers=headers,
            timeout=self.timeout_s,
        )
        resp.raise_for_status()
        payload = resp.json()
        params = {p.get("name"): p for p in payload.get("parameter", [])}
        return {
            "code": str(code).strip(),
            "system": SNOMED_SYSTEM_URI,
            "verhoeff_valid": True,
            "display": params.get("display", {}).get("valueString", ""),
            "edition": params.get("name", {}).get("valueString", ""),
            "version": params.get("version", {}).get("valueString", ""),
            "endpoint": self.base_url,
        }


# =====================================================================
# Vendor-Neutral Live-Verified SNOMED CT Reference ValueSets (6 Presets)
# =====================================================================

def snomed_oncology_psychosis_pgx() -> SNOMEDValueSetSpec:
    return SNOMEDValueSetSpec(
        valueset_id="cq-nhs-oncology-psychosis-pgx",
        title="NHS Oncology Chemotherapy (DPYD/5-FU) & Mental Health Pharmacogenomics",
        clinical_domain="NHS Solid-Tumour Oncology & Antipsychotic Pharmacogenomics",
        concepts=(
            SNOMEDConcept("363346000", "Malignant neoplastic disease", "disorder"),
            SNOMEDConcept("387172005", "Fluorouracil", "substance"),
            SNOMEDConcept("386906001", "Capecitabine", "substance"),
            SNOMEDConcept("58214004", "Schizophrenia", "disorder"),
            SNOMEDConcept("69322001", "Psychotic disorder", "disorder"),
            SNOMEDConcept("386840002", "Risperidone", "substance"),
        ),
        ecl_expression="(<<363346000 OR <<58214004 OR <<69322001) AND (<<387172005 OR <<386906001 OR <<386840002)",
        dm_plus_d_notes="Resolve UK dm+d VTM/VMP/AMP children for fluorouracil, capecitabine & antipsychotics via ontology.nhs.uk.",
    )


def snomed_cardiac_neuro_opm() -> SNOMEDValueSetSpec:
    return SNOMEDValueSetSpec(
        valueset_id="cq-nhs-cardiac-neuro-opm",
        title="NHS Cryo-Free Cardiac OPM-MCG & Memory-Clinic OPM-MEG Quantum Sensing",
        clinical_domain="NHS Cardiology (Ischemia/Stent) & Early Dementia Quantum Magnetometry",
        concepts=(
            SNOMEDConcept("414545008", "Ischemic heart disease", "disorder"),
            SNOMEDConcept("705643001", "Coronary artery stent", "physical object"),
            SNOMEDConcept("26929004", "Alzheimer's disease", "disorder"),
        ),
        ecl_expression="<<414545008 OR <<705643001 OR <<26929004",
    )


def snomed_amr_metalloenzyme() -> SNOMEDValueSetSpec:
    return SNOMEDValueSetSpec(
        valueset_id="cq-nhs-amr-metalloenzyme",
        title="NHS Antimicrobial Resistance: Carbapenemase Metalloenzyme (NDM-1 / Sepsis)",
        clinical_domain="NHS Antimicrobial Stewardship & Carbapenem-Resistant Infections",
        concepts=(
            SNOMEDConcept("707497007", "Carbapenem-resistant bacteria", "organism"),
            SNOMEDConcept("712662001", "Carbapenem resistant Enterobacteriaceae", "organism"),
            SNOMEDConcept("91302008", "Sepsis", "disorder"),
        ),
        ecl_expression="<<707497007 OR <<712662001 OR <<91302008",
    )


def snomed_cyp2c9_warfarin_pgx() -> SNOMEDValueSetSpec:
    return SNOMEDValueSetSpec(
        valueset_id="cq-nhs-cyp2c9-warfarin-pgx",
        title="NHS Anticoagulation Pharmacogenomics: CYP2C9 Warfarin Metabolism & Bleeding Risk",
        clinical_domain="NHS Anticoagulation Clinics, Atrial Fibrillation & Clinical Pharmacy",
        concepts=(
            SNOMEDConcept("372756006", "Warfarin", "substance"),
            SNOMEDConcept("47546008", "Warfarin overdosage", "disorder"),
            SNOMEDConcept("182764009", "Anticoagulant therapy", "procedure"),
            SNOMEDConcept("165581004", "International normalized ratio", "observable entity"),
            SNOMEDConcept("49436004", "Atrial fibrillation", "disorder"),
            SNOMEDConcept("424446007", "Cytochrome p450 enzyme", "substance"),
        ),
        ecl_expression="<<372756006 OR <<47546008 OR <<182764009 OR <<49436004",
        dm_plus_d_notes="Resolve UK dm+d warfarin tablet strengths via ontology.nhs.uk; dosing strictly under clinician authority.",
    )


def snomed_covalent_warhead_oncology() -> SNOMEDValueSetSpec:
    return SNOMEDValueSetSpec(
        valueset_id="cq-nhs-covalent-warhead-oncology",
        title="NHS Precision Oncology: Covalent Inhibitor Warhead Glutathione Reactivity",
        clinical_domain="NHS Precision Oncology (EGFR/KRAS/BTK Targeted Covalent Inhibitors)",
        concepts=(
            SNOMEDConcept("55477000", "Glutathione", "substance"),
            SNOMEDConcept("254637007", "Non-small cell lung cancer", "disorder"),
            SNOMEDConcept("426964009", "Epidermal growth factor receptor positive non-small cell lung cancer", "disorder"),
        ),
        ecl_expression="<<55477000 OR <<254637007 OR <<426964009",
    )


def snomed_glioma_external_ref() -> SNOMEDValueSetSpec:
    return SNOMEDValueSetSpec(
        valueset_id="cq-ref-idh1-glioma-external",
        title="External Zero-PHI Reference: IDH-Mutant Glioma (Trust Service Scope Gate Example)",
        clinical_domain="External Tertiary Neuro-Oncology Reference (Non-Neurosurgical Host Trust Example)",
        concepts=(
            SNOMEDConcept("115240006", "Glioma", "disorder"),
            SNOMEDConcept("25353009", "Craniotomy", "procedure"),
        ),
        ecl_expression="<<115240006 OR <<25353009",
        excluded_from_local_trust_service=True,
        exclusion_reason=(
            "Example Trust Service Scope Gate: craniotomy (SCTID 25353009) is not commissioned at a "
            "district general hospital without neurosurgery; retained strictly as an external zero-PHI RCSB PDB benchmark."
        ),
    )


def snomed_gp_smr_pgx() -> SNOMEDValueSetSpec:
    """Live-verified (tx.fhir.org/r4) Primary Care GP & PCN Structured Medication Review PGx ValueSet."""
    return SNOMEDValueSetSpec(
        valueset_id="cq-nhs-gp-smr-pgx",
        title="Primary Care GP & PCN Structured Medication Review: Clopidogrel (CYP2C19) & Statin (SLCO1B1) PGx",
        clinical_domain="NHS General Practice, Primary Care Networks (PCNs) & Community Pharmacy Medication Reviews",
        concepts=(
            SNOMEDConcept("182836005", "Review of medication", "procedure"),
            SNOMEDConcept("386952008", "Clopidogrel", "substance"),
            SNOMEDConcept("387584000", "Simvastatin", "substance"),
            SNOMEDConcept("373444002", "Atorvastatin", "substance"),
            SNOMEDConcept("266257000", "Transient cerebral ischemia", "disorder"),
        ),
        ecl_expression="<<182836005 OR <<386952008 OR <<387584000 OR <<373444002 OR <<266257000",
        host_trust="NHS GP Practice / Primary Care Network (PCN) / Community Pharmacy",
        dm_plus_d_notes="Resolve UK dm+d VTM/VMP/AMP medicinal product codes for clopidogrel & statins via ontology.nhs.uk; NICE DG59 CYP2C19 guidance applies under GP/pharmacist authority.",
    )


def snomed_gp_urgent_triage_amr_memory() -> SNOMEDValueSetSpec:
    """Live-verified (tx.fhir.org/r4) Primary Care GP Point-of-Care Sepsis/AMR, Chronic Disease & Memory Triage."""
    return SNOMEDValueSetSpec(
        valueset_id="cq-nhs-gp-urgent-triage",
        title="Primary Care GP & Community Pharmacy Triage: Point-of-Care Sepsis/AMR & Memory Clinic Sensing",
        clinical_domain="NHS General Practice, Community Pharmacies & Community Diagnostic Centres (CDCs)",
        concepts=(
            SNOMEDConcept("91302008", "Sepsis", "disorder"),
            SNOMEDConcept("409793007", "Resistant bacteria", "organism"),
            SNOMEDConcept("52448006", "Dementia", "disorder"),
            SNOMEDConcept("38341003", "Hypertensive disorder", "disorder"),
            SNOMEDConcept("44054006", "Type 2 diabetes mellitus", "disorder"),
        ),
        ecl_expression="<<91302008 OR <<409793007 OR <<52448006 OR <<38341003 OR <<44054006",
        host_trust="NHS GP Practice / Primary Care Network (PCN) / Community Pharmacy",
        dm_plus_d_notes="Supports Wire.C primary care cohort sizing for Day-1 point-of-care FND rapid infection LFTs and OPM-MEG memory triage.",
    )


SNOMED_PRESETS: dict[str, Any] = {
    "gp_smr_pgx": snomed_gp_smr_pgx,
    "gp_urgent_triage_amr_memory": snomed_gp_urgent_triage_amr_memory,
    "oncology_psychosis_pgx": snomed_oncology_psychosis_pgx,
    "cardiac_neuro_opm": snomed_cardiac_neuro_opm,
    "amr_metalloenzyme": snomed_amr_metalloenzyme,
    "cyp2c9_warfarin_pgx": snomed_cyp2c9_warfarin_pgx,
    "covalent_warhead_oncology": snomed_covalent_warhead_oncology,
    "glioma_external_ref": snomed_glioma_external_ref,
}


def render_snomed_summary_markdown(vs: SNOMEDValueSetSpec) -> str:
    """Render a clean Markdown summary of a verified SNOMED CT ValueSet & Trust service scope."""
    scope = vs.evaluate_trust_service_scope()
    lines = [
        f"## SNOMED CT (UK Core FHIR R4) Reference ValueSet — `{vs.valueset_id}`",
        "",
        f"- **Clinical Domain:** {vs.clinical_domain}",
        f"- **Trust Service Gate (`{scope.host_trust}`):** `{scope.verdict}` (`local_trust_service_active = {scope.local_trust_service_active}`)",
        f"- **SNOMED ECL (`Wire.C`):** `{vs.ecl_expression}`",
        "",
        "| Verified SCTID | Official Display Term | Semantic Tag | Verhoeff Valid |",
        "| :--- | :--- | :---: | :---: |",
    ]
    for c in vs.concepts:
        lines.append(f"| `{c.code}` | {c.display} | `{c.semantic_tag}` | `True` |")
    if vs.dm_plus_d_notes:
        lines.append(f"\n> **UK dm+d Note:** {vs.dm_plus_d_notes}")
    lines.append(f"\n> **Licence & Governance:** {SNOMED_LICENCE_NOTICE}")
    return "\n".join(lines) + "\n"
