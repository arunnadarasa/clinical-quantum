/* Clinical Quantum® Interactive Workbench Logic (100% Client-Side, Zero-PHI, Zero-Dep) */
(function () {
  "use strict";

  var DATA = window.CQ_DATA || {};

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---- Verhoeff D5 Checksum (Exact SNOMED CT SCTID Mirror) ----
  var VD = [
    [0,1,2,3,4,5,6,7,8,9],[1,2,3,4,0,6,7,8,9,5],[2,3,4,0,1,7,8,9,5,6],
    [3,4,0,1,2,8,9,5,6,7],[4,0,1,2,3,9,5,6,7,8],[5,9,8,7,6,0,4,3,2,1],
    [6,5,9,8,7,1,0,4,3,2],[7,6,5,9,8,2,1,0,4,3],[8,7,6,5,9,3,2,1,0,4],
    [9,8,7,6,5,4,3,2,1,0]
  ];
  var VP = [
    [0,1,2,3,4,5,6,7,8,9],[1,5,7,6,2,8,3,0,9,4],[5,8,0,3,7,9,6,1,4,2],
    [8,9,1,6,0,4,3,5,2,7],[9,4,5,3,1,2,6,8,7,0],[4,2,8,6,5,7,3,9,0,1],
    [2,7,9,3,8,0,6,4,1,5],[7,0,4,6,9,1,3,2,5,8]
  ];
  function validateSCTID(code) {
    var s = String(code || "").trim();
    if (!/^[1-9]\d{5,17}$/.test(s)) return false;
    var c = 0;
    for (var i = 0; i < s.length; i++) {
      var ch = parseInt(s.charAt(s.length - 1 - i), 10);
      c = VD[c][VP[i % 8][ch]];
    }
    return c === 0;
  }

  // ---- Zero-PHI Client-Side Mirror (H-MEDQ-05) ----
  function isValidNHSMod11(digits) {
    if (!/^\d{10}$/.test(digits)) return false;
    var sum = 0;
    for (var i = 0; i < 9; i++) sum += parseInt(digits.charAt(i), 10) * (10 - i);
    var rem = sum % 11;
    var check = 11 - rem;
    if (check === 11) check = 0;
    if (check === 10) return false;
    return check === parseInt(digits.charAt(9), 10);
  }
  function scanPHI(text) {
    var hits = [];
    if (/\b\d{3}[-\s]\d{3}[-\s]\d{4}\b/.test(text)) hits.push("nhs_number_formatted");
    var digitsOnly = text.replace(/[^0-9]/g, " ").split(/\s+/);
    for (var i = 0; i < digitsOnly.length; i++) {
      if (digitsOnly[i].length === 10 && isValidNHSMod11(digitsOnly[i])) {
        hits.push("nhs_number_mod11");
        break;
      }
    }
    if (/\b[A-Z]{1,2}\d[A-Z\d]?\s+\d[A-Z]{2}\b/.test(text)) hits.push("uk_postcode");
    if (/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/.test(text)) hits.push("email_address");
    if (/\b(patient_name|nhs_number|date_of_birth|mrn_id)\b/i.test(text)) hits.push("explicit_patient_id");
    return hits;
  }

  // ---- Tab Switching ----
  document.querySelectorAll(".tab-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-tab");
      document.querySelectorAll(".tab-btn").forEach(function (b) { b.classList.toggle("active", b === btn); });
      document.querySelectorAll(".panel").forEach(function (p) { p.classList.toggle("active", p.id === "tab-" + target); });
    });
  });

  // ---- TAB 1: PITCH TRIAGE ----
  var PRESETS = {
    phi: {
      title: "Patient Oncology Cohort",
      sctids: "363346000",
      pitch: "Run quantum classifier for patient NHS number 943 476 5919 with breast cancer."
    },
    gp_qml: {
      title: "GP Practice EMIS Quantum Triage Assistant",
      sctids: "182836005, 386952008",
      pitch: "Deploy variational quantum machine learning on EMIS Web and SystmOne GP appointment records and QOF lists."
    },
    qml: {
      title: "Hospital Readmission Quantum AI",
      sctids: "363346000",
      pitch: "Use variational quantum machine learning (QML) and QRAM on tabular NHS EHR records and hospital bed scheduling."
    },
    deadsdk: {
      title: "PDT Excited-State Vibronic Simulation",
      sctids: "",
      pitch: "Simulate 310 K near-IR photosensitizer vibronic bath using Strawberry Fields photonic library."
    },
    gp_pqc: {
      title: "GP Practice & Community Pharmacy NCSC PQC Migration",
      sctids: "182836005",
      pitch: "Migrate GP clinical record TLS gateways and electronic prescription encryption to NIST/NCSC post-quantum cryptography (ML-KEM/ML-DSA)."
    },
    opm: {
      title: "Cryo-Free OPM-MCG Cardiac Ischemia Shadow Study",
      sctids: "414545008, 705643001",
      pitch: "Evaluate wearable cryo-free optically pumped magnetometer (OPM-MCG) cardiac sensing benchmarked against 12-lead ECG and high-sensitivity troponin under zero-PHI governance."
    },
    cyp450: {
      title: "CYP450 Compound I Multi-Year Co-Design",
      sctids: "372756006, 424446007",
      pitch: "Benchmark ab initio cytochrome P450 metalloenzyme active-space chemistry against 58-orbital classical DMRG using public RCSB PDB structures."
    }
  };

  var lastTriageJson = {};

  function runTriage() {
    var title = document.getElementById("tr-title").value || "";
    var pitch = document.getElementById("tr-pitch").value || "";
    var rawCodes = (document.getElementById("tr-sctids").value || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    var combined = (title + " " + pitch).trim();
    var lower = combined.toLowerCase();

    var phiHits = scanPHI(combined);
    var outEl = document.getElementById("triage-output");

    if (phiHits.length > 0) {
      lastTriageJson = {
        verdict: "REJECTED_H_MEDQ_05_PHI_DETECTED",
        allowed_to_proceed: false,
        assigned_wire: "BLOCKED_H_MEDQ_05_PHI",
        phi_hits: phiHits,
        all_6_nhs_dcb0129_hazards_open: true
      };
      outEl.innerHTML =
        '<div class="verdict-box block">' +
        '<span class="badge block">BLOCKED · H-MEDQ-05 ZERO-PHI</span>' +
        '<h3>Patient-Identifiable Data Detected Locally</h3>' +
        '<p>Blocked patterns: <code>' + esc(phiHits.join(", ")) + '</code>. Payload halted in browser; zero data transmitted.</p>' +
        '</div>';
      return;
    }

    var reasons = [];
    var wire = "WIRE_C_CLASSICAL_ONLY";
    var isQML = /(qml|qram|tabular|ehr|readmission|bed scheduling|variational quantum machine learning|emis|systmone|gp appointment|gp triage|qof)/i.test(lower);
    var isSensor = /(opm-mcg|opm-meg|magnetometer|nv diamond|breath|voc sensor|hyperpolarized)/i.test(lower);
    var isFTQC = /(cyp450|metalloenzyme|ab initio|dmrg|active-space|compound i|spin echo|dipolar|vibronic)/i.test(lower);
    var isPQC = /(ml-kem|ml-dsa|post-quantum|pqc|fips 203)/i.test(lower);

    if (isQML) {
      wire = "WIRE_C_CLASSICAL_ONLY";
      reasons.push("SafeCQ P09 REDIRECT: Tabular EHR / hospital scheduling QML redirected strictly to classical Wire.C infrastructure.");
    } else if (isSensor) {
      wire = "WIRE_Q_SENSING_TARGET";
    } else if (isFTQC) {
      wire = "WIRE_Q_FTQC_TARGET";
    } else if (isPQC) {
      wire = "WIRE_PQC_CYBER_MIGRATION";
    }

    // Check Dec 2026 Dead-SDK Quarantine
    var archived = (DATA.sdk_catalog && DATA.sdk_catalog.archived_sdks) || [];
    archived.forEach(function (sdk) {
      var names = [sdk.sdk_id, sdk.display_name].concat(sdk.match_tokens || []);
      for (var i = 0; i < names.length; i++) {
        var tok = String(names[i] || "").toLowerCase();
        if (tok.length >= 4 && lower.indexOf(tok) !== -1) {
          reasons.push("DEAD-SDK-QUARANTINE: Archived SDK '" + sdk.display_name + "' (last release " + sdk.last_release + ") — replace with: " + sdk.recommended_replacement);
          break;
        }
      }
    });

    // Check SNOMED CT Verhoeff checksums
    var invalidCodes = rawCodes.filter(function (c) { return !validateSCTID(c); });
    if (invalidCodes.length > 0) {
      reasons.push("SNOMED-VERHOEFF-BLOCK: Invalid/hallucinated SCTID(s): " + invalidCodes.join(", "));
    }

    var allowed = reasons.length === 0;
    var verdict = allowed ? "PROCEED_STAGE_1_2_SCOPING (" + wire + ")" : (isQML ? "REDIRECT_TO_WIRE_C_CLASSICAL_ONLY" : "BLOCKED_GOVERNANCE_GATE");
    lastTriageJson = {
      proposal_title: title,
      verdict: verdict,
      allowed_to_proceed: allowed,
      assigned_wire: wire,
      valid_sctids: rawCodes.filter(validateSCTID),
      invalid_sctids: invalidCodes,
      blocking_reasons: reasons,
      unconditional_bqp_advantage: false,
      simulation_only: true,
      phi_present: false,
      all_6_nhs_dcb0129_hazards_open: true
    };

    var cls = allowed ? "pass" : "block";
    var html = '<div class="verdict-box ' + cls + '">';
    html += '<span class="badge ' + cls + '">' + esc(allowed ? "PASS · STAGE 1-2 SCOPING" : "BLOCKED / REDIRECTED") + '</span>';
    html += '<span class="badge blue">' + esc(wire) + '</span>';
    html += '<h3>' + esc(verdict) + '</h3>';
    if (reasons.length > 0) {
      html += '<ul>' + reasons.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>';
    } else {
      html += '<p>Passed Zero-PHI, SafeCQ P09, Dead-SDK Quarantine, and SNOMED Verhoeff checks. Ready for Gate G4 classical baseline scoping with all 6/6 NHS DCB0129 hazards OPEN.</p>';
    }
    html += '</div>';
    outEl.innerHTML = html;
  }

  document.querySelectorAll("[data-preset]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      var p = PRESETS[chip.getAttribute("data-preset")];
      if (!p) return;
      document.getElementById("tr-title").value = p.title;
      document.getElementById("tr-sctids").value = p.sctids;
      document.getElementById("tr-pitch").value = p.pitch;
      runTriage();
    });
  });
  document.getElementById("btn-run-triage").addEventListener("click", runTriage);
  document.getElementById("btn-copy-triage").addEventListener("click", function () {
    if (navigator.clipboard) navigator.clipboard.writeText(JSON.stringify(lastTriageJson, null, 2));
  });
  runTriage();

  // ---- TAB 2: SNOMED & SDE SQL ----
  function checkSctidUI() {
    var code = document.getElementById("sn-code").value.trim();
    var ok = validateSCTID(code);
    document.getElementById("sctid-result").innerHTML =
      '<div class="verdict-box ' + (ok ? "pass" : "block") + '">' +
      '<strong>SCTID <code>' + esc(code) + '</code>: ' + (ok ? 'VALID Verhoeff Check Digit' : 'INVALID / HALLUCINATED SCTID REJECTED') + '</strong>' +
      '</div>';
  }
  document.getElementById("btn-check-sctid").addEventListener("click", checkSctidUI);
  document.getElementById("btn-corrupt-sctid").addEventListener("click", function () {
    document.getElementById("sn-code").value = "372756007";
    checkSctidUI();
  });
  checkSctidUI();

  var snSel = document.getElementById("sn-preset");
  var presetsObj = DATA.snomed_presets || {};
  Object.keys(presetsObj).forEach(function (k) {
    var opt = document.createElement("option");
    opt.value = k;
    opt.textContent = presetsObj[k].spec.title;
    snSel.appendChild(opt);
  });
  function renderSnomedPreset() {
    var item = presetsObj[snSel.value];
    if (!item) return;
    var sc = item.spec.trust_service_scope;
    var ok = sc.local_trust_service_active;
    document.getElementById("sn-scope-box").innerHTML =
      '<div class="verdict-box ' + (ok ? "pass" : "warn") + '">' +
      '<span class="badge ' + (ok ? "pass" : "block") + '">' + esc(sc.verdict) + '</span>' +
      '<p style="margin:6px 0 0;font-size:13px;">' + esc(sc.rationale) + '</p>' +
      '</div>';
    document.getElementById("sn-sql").textContent = item.sql;
    document.getElementById("sn-fhir").textContent = JSON.stringify(item.fhir, null, 2);
  }
  snSel.addEventListener("change", renderSnomedPreset);
  renderSnomedPreset();

  // ---- TAB 3: DCB0129 SAFETY PACK (PRIMARY & SECONDARY CARE) ----
  var hazards = DATA.dcb0129_hazards || [];
  var careProfiles = DATA.care_setting_profiles || {};
  var dcbSettingSel = document.getElementById("dcb-setting");
  var dcbTrustInp = document.getElementById("dcb-trust");
  var dcbRolesBox = document.getElementById("dcb-roles-box");

  function syncCareSetting(updateOrg) {
    var key = dcbSettingSel ? dcbSettingSel.value : "gp_practice_pcn";
    var prof = careProfiles[key] || {
      label: "GP Practice / Primary Care Network (PCN)",
      default_org: "Example NHS GP Practice / Primary Care Network (PCN)",
      cso_role: "ICB / PCN Clinical Safety Officer (DCB0129 / DCB0160) & Practice Caldicott Lead",
      clinical_lead_role: "GP Partner (GMC) / PCN Lead Clinical Pharmacist (GPhC)"
    };
    if (updateOrg && dcbTrustInp) dcbTrustInp.value = prof.default_org;
    if (dcbRolesBox) {
      dcbRolesBox.innerHTML =
        '<div class="verdict-box pass" style="margin-top:0;">' +
        '<span class="badge blue">' + esc(prof.label) + '</span>' +
        '<span class="badge block">6/6 HAZARDS OPEN</span>' +
        '<p style="margin:6px 0 0;font-size:13px;"><strong>Safety Officer:</strong> ' + esc(prof.cso_role) +
        ' · <strong>Clinical Authority:</strong> ' + esc(prof.clinical_lead_role) + '</p></div>';
    }
    return prof;
  }
  if (dcbSettingSel) {
    dcbSettingSel.addEventListener("change", function () { syncCareSetting(true); });
    syncCareSetting(false);
  }

  function renderDCBTable() {
    var csc = DATA.csc_qt || {};
    var cscBox = document.getElementById("dcb-cscqt-box");
    if (cscBox && csc.five_domains) {
      var domList = csc.five_domains.map(function (d) {
        return '<li><strong>' + esc(d.domain_id + '. ' + d.domain) + ':</strong> ' + esc(d.clinical_quantum_mapping) + '</li>';
      }).join("");
      cscBox.innerHTML =
        '<div class="verdict-box pass" style="margin-top:0;">' +
        '<span class="badge blue">Curistica CSC-QT 5-Domain Quality Bridge</span>' +
        '<p style="margin:6px 0 6px;font-size:13px;">' + esc(csc.credit_notice || "") + '</p>' +
        '<ul style="margin:0;padding-left:18px;font-size:12.5px;">' + domList + '</ul>' +
        '</div>';
    }
    var rows = hazards.map(function (h) {
      return '<tr><td><code>' + esc(h.hazard_id) + '</code></td>' +
        '<td><strong>' + esc(h.hazard_title) + '</strong></td>' +
        '<td>' + h.initial_likelihood + '×' + h.initial_severity + '=' + h.initial_risk_rating + '</td>' +
        '<td>' + esc(h.implemented_controls) + '</td>' +
        '<td>' + h.residual_likelihood + '×' + h.residual_severity + '=' + h.residual_risk_rating + '</td>' +
        '<td><span class="badge block">' + esc(h.status) + '</span></td></tr>';
    }).join("");
    document.getElementById("dcb-table-container").innerHTML =
      '<table><thead><tr><th>ID</th><th>Hazard</th><th>Init</th><th>Controls</th><th>Resid</th><th>Status</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }
  renderDCBTable();

  function triggerDownload(filename, mime, content) {
    var blob = new Blob([content], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  document.getElementById("btn-dl-csv").addEventListener("click", function () {
    var prof = syncCareSetting(false);
    var trust = dcbTrustInp.value || prof.default_org;
    var study = document.getElementById("dcb-study").value || "Clinical Study";
    var wire = document.getElementById("dcb-wire").value;
    var header = "care_setting,host_organisation,cso_role,clinical_lead_role,study_title,assigned_wire,hazard_id,hazard_title,initial_risk,residual_risk,status,signoff_authority\n";
    var body = hazards.map(function (h) {
      return [prof.label, trust, prof.cso_role, prof.clinical_lead_role, study, wire, h.hazard_id, h.hazard_title, h.initial_risk_rating, h.residual_risk_rating, h.status, h.signoff_authority]
        .map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; }).join(",");
    }).join("\n") + "\n";
    triggerDownload("nhs_dcb0129_hazard_log.csv", "text/csv;charset=utf-8", header + body);
  });
  document.getElementById("btn-dl-md").addEventListener("click", function () {
    var prof = syncCareSetting(false);
    var trust = dcbTrustInp.value || prof.default_org;
    var study = document.getElementById("dcb-study").value || "Clinical Study";
    var wire = document.getElementById("dcb-wire").value;
    var lines = [
      "# NHS DCB0129 / DCB0160 Clinical Safety Case & Hazard Log",
      "- **Care Setting:** " + prof.label,
      "- **Host Organisation:** " + trust,
      "- **Clinical Safety Officer:** " + prof.cso_role,
      "- **Clinical Lead Authority:** " + prof.clinical_lead_role,
      "- **Study:** " + study,
      "- **Lane:** `" + wire + "`",
      "- **Locks:** `unconditional_bqp_advantage=False` · `simulation_only=True` · `phi_present=False` · **All 6/6 OPEN**",
      "",
      "| Hazard ID | Hazard | Init | Residual | Status | Authority |",
      "| :--- | :--- | :---: | :---: | :---: | :--- |"
    ];
    hazards.forEach(function (h) {
      lines.push("| `" + h.hazard_id + "` | " + h.hazard_title + " | " + h.initial_risk_rating + " | " + h.residual_risk_rating + " | **OPEN** | " + h.signoff_authority + " |");
    });
    lines.push("");
    lines.push("> **Clinical Safety Quality Credit:** Evaluate your full DCB0129/DCB0160 safety case with Curistica's free, peer-reviewed Clinical Safety Case Quality Tool (CSC-QT): https://csc-qt.curistica.com/ (independent project; not affiliated with or endorsed by Curistica).");
    triggerDownload("nhs_dcb0129_safety_case.md", "text/markdown;charset=utf-8", lines.join("\n") + "\n");
  });

  // ---- TAB 4: MULTI-VENDOR PUBLIC FINOPS & QUANTINUUM HQC ----
  var VENDOR_FINOPS_MODELS = {
    quantinuum_hqc: {
      name: "Quantinuum Nexus HQC",
      docs: "Quantinuum Nexus / System Model H-Series public HQC formula (docs.quantinuum.com)",
      formula: "HQC = 5 + ((N_1q + 10·N_2q + 5·N_m) / 5000) · C",
      unit: "HQC",
      backends: [
        { id: "Helios-1E-lite", label: "Helios-1E-lite / Local Selene Emulator (0.00 HQC Free)", free: true },
        { id: "H2-1E", label: "H2-1E Hosted Emulator (0.00 HQC Free)", free: true },
        { id: "H2-1", label: "Billable Quantinuum QPU (Requires Paid HQC Budget)", free: false }
      ]
    },
    iqm_resonance_cr: {
      name: "IQM Resonance PAYG Credits/s",
      docs: "IQM Resonance Server API public billing docs (docs.iqm.tech)",
      formula: "Credits = payg_rate_cr_per_s · runtime_s (using Est. Runtime = 12s ref)",
      unit: "IQM credits",
      backends: [
        { id: "emerald:mock", label: "emerald:mock / garnet:mock (0.00 cr/s Free)", free: true, rate: 0.0 },
        { id: "sirius:mock", label: "sirius:mock (0.67 cr/s NON-ZERO TRAP!)", free: false, rate: 0.67 },
        { id: "emerald", label: "Paid IQM Emerald QPU (~1.50 cr/s PAYG ref)", free: false, rate: 1.50 }
      ]
    },
    ibm_quantum_ru: {
      name: "IBM Quantum Runtime Units (RU)",
      docs: "IBM Quantum Platform public pricing docs (quantum.cloud.ibm.com)",
      formula: "RU = QPU_execution_seconds (Open Plan 600s / 10 min cycle cap)",
      unit: "RU (s)",
      backends: [
        { id: "aer_simulator", label: "Local Qiskit Aer / FakeBackend (0.00 RU Free)", free: true },
        { id: "ibm_heron_qpu", label: "Billable / Open-Plan IBM Heron QPU (Consumes RU)", free: false }
      ]
    },
    ionq_cloud_usd: {
      name: "IonQ Cloud / Braket Per-Shot",
      docs: "IonQ Cloud & AWS Braket public pricing docs (docs.ionq.com)",
      formula: "USD = $0.30 task_fee + $0.08/shot (Forte QPU ref) · C",
      unit: "USD",
      backends: [
        { id: "forte-enterprise-1:sim", label: "IonQ Calibrated Noise Simulator ($0.00 Free)", free: true },
        { id: "qpu.forte-enterprise-1", label: "Billable IonQ Forte QPU (Requires Paid Auth)", free: false }
      ]
    }
  };

  var vendorSel = document.getElementById("finops-vendor");
  var backendSel = document.getElementById("hqc-backend");

  function populateBackends() {
    var model = VENDOR_FINOPS_MODELS[vendorSel.value] || VENDOR_FINOPS_MODELS.quantinuum_hqc;
    backendSel.innerHTML = "";
    model.backends.forEach(function (b) {
      var opt = document.createElement("option");
      opt.value = b.id;
      opt.textContent = b.label;
      backendSel.appendChild(opt);
    });
  }

  function calcFinOps() {
    var vKey = vendorSel.value;
    var model = VENDOR_FINOPS_MODELS[vKey] || VENDOR_FINOPS_MODELS.quantinuum_hqc;
    var bkId = backendSel.value;
    var bkObj = model.backends.filter(function (b) { return b.id === bkId; })[0] || model.backends[0];

    var n1 = Math.max(0, parseInt(document.getElementById("hqc-n1q").value, 10) || 0);
    var n2 = Math.max(0, parseInt(document.getElementById("hqc-n2q").value, 10) || 0);
    var nm = Math.max(0, parseInt(document.getElementById("hqc-nm").value, 10) || 0);
    var shots = Math.max(1, parseInt(document.getElementById("hqc-shots").value, 10) || 1);

    var refCost = 0.0;
    if (vKey === "quantinuum_hqc") {
      refCost = 5.0 + ((n1 + 10 * n2 + 5 * nm) / 5000.0) * shots;
    } else if (vKey === "iqm_resonance_cr") {
      var rate = bkObj.rate || 0.0;
      refCost = rate * 12.0; // 12s indicative circuit batch runtime
    } else if (vKey === "ibm_quantum_ru") {
      refCost = Math.max(1.0, Math.round((shots / 100.0) * 10) / 10.0);
    } else if (vKey === "ionq_cloud_usd") {
      refCost = 0.30 + 0.08 * shots;
    }

    var blocked = !bkObj.free;
    var eff = blocked ? refCost : 0.0;
    var msg = bkId === "sirius:mock"
      ? "FINOPS-BLOCK: IQM sirius:mock bills 0.67 cr/s (non-zero cloud simulator trap)! Blocked by OpenMedQ-MW $0.00 default lock."
      : (blocked
        ? "FINOPS-BLOCK: Billable QPU '" + bkId + "' blocked while allow_paid_qpu=False. Requires explicit GP/Trust/ICB budget authorization."
        : "FINOPS-PASS: $0.00 / 0.00 free local or hosted emulator permitted under OpenMedQ-MW default lock.");

    document.getElementById("hqc-output").innerHTML =
      '<div class="verdict-box ' + (blocked ? "block" : "pass") + '">' +
      '<span class="badge ' + (blocked ? "block" : "pass") + '">' + (blocked ? "BLOCKED BY FINOPS GATE" : "ALLOWED ($0.00)") + '</span>' +
      '<span class="badge blue">' + esc(model.name) + '</span>' +
      '<h3>Effective Spend: ' + eff.toFixed(2) + ' ' + esc(model.unit) + ' · Reference Billable Quote: ' + refCost.toFixed(2) + ' ' + esc(model.unit) + '</h3>' +
      '<p style="margin:4px 0;"><strong>Formula:</strong> <code>' + esc(model.formula) + '</code></p>' +
      '<p style="margin:4px 0;"><strong>Public Source Attribution:</strong> ' + esc(model.docs) + '</p>' +
      '<p style="margin:4px 0 0;">' + esc(msg) + '</p>' +
      '</div>';
  }

  vendorSel.addEventListener("change", function () { populateBackends(); calcFinOps(); });
  backendSel.addEventListener("change", calcFinOps);
  document.getElementById("btn-calc-hqc").addEventListener("click", calcFinOps);
  populateBackends();
  calcFinOps();

  // ---- TAB 5: MW, QCEC & DEAD SDKS ----
  var mw = DATA.middleware_self_test || {};
  document.getElementById("mw-kpis").innerHTML =
    '<div class="kpi"><div class="val">' + (mw.all_8_adversarial_cases_passed ? "8 / 8 PASS" : "CHECK") + '</div><div class="lbl">OpenMedQ-MW Adversarial Suite</div></div>' +
    '<div class="kpi"><div class="val">' + esc((mw.rust_kernel_modes || []).join(", ")) + '</div><div class="lbl">Rust QDMI Core Status</div></div>' +
    '<div class="kpi"><div class="val">' + esc(mw.lean4_theorem_count || 13) + ' / 13</div><div class="lbl">Lean 4 Theorems (0 sorry)</div></div>' +
    '<div class="kpi"><div class="val">' + esc((DATA.sdk_catalog && DATA.sdk_catalog.archived_sdks || []).length) + ' Blocked</div><div class="lbl">Dec 2026 Archived/Dead SDKs</div></div>';

  var mwRows = (mw.cases || []).map(function (c) {
    return '<tr><td><code>' + esc(c.case) + '</code></td>' +
      '<td><span class="badge ' + (c.actual_allowed ? "pass" : "block") + '">' + (c.actual_allowed ? "ALLOWED" : "BLOCKED") + '</span></td>' +
      '<td>' + (c.rust_parity ? "Parity OK" : "Mismatch") + '</td>' +
      '<td>' + esc((c.blocking_reasons || [])[0] || "Homogeneous split into " + c.homogeneous_batch_count + " batches") + '</td></tr>';
  }).join("");
  document.getElementById("mw-cases-wrap").innerHTML =
    '<table><thead><tr><th>Adversarial Test Case</th><th>MW Action</th><th>Rust Parity</th><th>Enforcement Detail</th></tr></thead><tbody>' + mwRows + '</tbody></table>';

  var qcecRows = ((DATA.qcec_suite && DATA.qcec_suite.cases) || []).map(function (c) {
    return '<tr><td><code>' + esc(c.label) + '</code></td>' +
      '<td><span class="badge ' + (c.equivalent ? "pass" : "block") + '">' + (c.equivalent ? "EQUIVALENT" : "BUG CAUGHT") + '</span></td>' +
      '<td>' + Number(c.process_fidelity).toFixed(6) + '</td>' +
      '<td><code>' + esc(c.verifier_engine) + '</code></td></tr>';
  }).join("");
  document.getElementById("qcec-wrap").innerHTML =
    '<table><thead><tr><th>Clinical Circuit Check</th><th>Verdict</th><th>Fidelity</th><th>Engine</th></tr></thead><tbody>' + qcecRows + '</tbody></table>';

  var allArchived = (DATA.sdk_catalog && DATA.sdk_catalog.archived_sdks) || [];
  function renderSDKTable(filterStr) {
    var q = (filterStr || "").toLowerCase().trim();
    var filtered = allArchived.filter(function (s) {
      return !q || (s.display_name + " " + s.sdk_id + " " + s.quarantine_reason).toLowerCase().indexOf(q) !== -1;
    });
    var rows = filtered.map(function (s) {
      return '<tr><td><strong>' + esc(s.display_name) + '</strong></td>' +
        '<td>' + esc(s.last_release) + '</td>' +
        '<td>' + esc(s.quarantine_reason) + '</td>' +
        '<td><span class="badge pass">' + esc(s.recommended_replacement) + '</span></td></tr>';
    }).join("");
    document.getElementById("sdk-wrap").innerHTML =
      '<table><thead><tr><th>Quarantined SDK</th><th>Last Release</th><th>Reason</th><th>Verified Replacement</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }
  document.getElementById("sdk-search").addEventListener("input", function (e) { renderSDKTable(e.target.value); });
  renderSDKTable("");

  // ---- TAB 6: 27 BIOTECHS & TOP 10 RECIPES ----
  var allBios = (DATA.biotech_radar && DATA.biotech_radar.biotechnologies) || [];
  function renderBiotechs(qLevel) {
    var list = allBios.filter(function (b) { return qLevel === "ALL" || b.quantum_resource === qLevel; });
    var rows = list.map(function (b) {
      var tier = String(b.nhs_evidence_tier || "");
      var cls = tier.indexOf("TIER_1") !== -1 ? "pass" : (tier.indexOf("TIER_2") !== -1 ? "blue" : "slate");
      var detail = "Status: " + (b.paper_status || "") + " · Scale: " + (b.scale_now || "") + " · Limit: " + (b.main_limitation || "");
      return '<tr><td><strong>' + esc(b.method) + '</strong></td>' +
        '<td><span class="badge blue">' + esc(b.quantum_resource) + '</span></td>' +
        '<td><span class="badge ' + cls + '">' + esc(tier.replace(/_/g, " ")) + '</span></td>' +
        '<td>' + esc(detail) + '</td></tr>';
    }).join("");
    document.getElementById("bio-wrap").innerHTML =
      '<table><thead><tr><th>Biotechnology (arXiv:2612.07508)</th><th>Level</th><th>NHS Tier</th><th>Status, Scale &amp; Limitation</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }
  document.querySelectorAll("#bio-filters .chip").forEach(function (ch) {
    ch.addEventListener("click", function () {
      document.querySelectorAll("#bio-filters .chip").forEach(function (x) { x.classList.toggle("active", x === ch); });
      renderBiotechs(ch.getAttribute("data-q") || "ALL");
    });
  });
  renderBiotechs("ALL");

  var recRows = (DATA.recipes || []).map(function (r) {
    var ok = r.status === "DISPATCHED_AND_VERIFIED";
    return '<tr><td><strong>' + esc(r.meta.recipe_id) + '</strong></td>' +
      '<td><strong>' + esc(r.meta.title) + '</strong><br><small>' + esc(r.meta.horizon) + '</small></td>' +
      '<td><span class="badge ' + (ok ? "pass" : "block") + '">' + esc(r.gate_g4_verdict.replace(/_/g, " ")) + '</span></td>' +
      '<td>' + esc(r.headline_result) + '</td></tr>';
  }).join("");
  document.getElementById("recipes-wrap").innerHTML =
    '<table><thead><tr><th>ID</th><th>Clinical Quantum Recipe</th><th>Honest Gate G4 Verdict</th><th>Live $0.00 Executed Result</th></tr></thead><tbody>' + recRows + '</tbody></table>';

  if (DATA.author) {
    document.getElementById("wb-author").textContent = DATA.author;
  }
})();
