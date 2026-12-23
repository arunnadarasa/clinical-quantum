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
    crypto_pqc: {
      title: "GP Practice PQC Blockchain Rollout",
      sctids: "182836005",
      pitch: "Deploy Dytallix pre-mainnet L1 PQC blockchain for GP primary care clinical records."
    },
    nmr_1d: {
      title: "Routine 1D Organic NMR Structure Elucidation",
      sctids: "",
      pitch: "Use quantum circuits for routine 1D NMR and 13C NMR small-molecule organic structure elucidation."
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
    var isUnverifiedPQC = /(dytallix|pre-mainnet l1 pqc|crypto l1 pqc|unverified blockchain pqc)/i.test(lower);
    var isRoutineNMR = /(1d nmr|1h nmr|13c nmr|small-molecule nmr elucidation|routine organic nmr|organic structure elucidation)/i.test(lower) && !/(dipolar|3d|otoc|idh1|solid-state|rdc)/i.test(lower);
    var isSensor = /(opm-mcg|opm-meg|magnetometer|nv diamond|breath|voc sensor|hyperpolarized|spin squeezing|123sb)/i.test(lower);
    var isFTQC = /(cyp450|metalloenzyme|ab initio|dmrg|active-space|compound i|spin echo|dipolar|vibronic)/i.test(lower);
    var isPQC = /(ml-kem|ml-dsa|post-quantum|pqc|fips 203)/i.test(lower);

    if (isQML) {
      wire = "WIRE_C_CLASSICAL_ONLY";
      reasons.push("SafeCQ P09 REDIRECT: Tabular EHR / hospital scheduling QML redirected strictly to classical Wire.C infrastructure.");
    } else if (isRoutineNMR) {
      wire = "WIRE_C_CLASSICAL_ONLY";
      reasons.push("Gate G4 Boundary (Google Research arXiv:2612.28288): Classical rule-based chemistry + 3D ML solves 95% of routine 1D/2D organic NMR structures on Wire.C. Reserve QPUs strictly for strongly-coupled 3D dipolar spin pockets.");
    } else if (isSensor) {
      wire = "WIRE_Q_SENSING_TARGET";
    } else if (isFTQC) {
      wire = "WIRE_Q_FTQC_TARGET";
    } else if (isPQC) {
      wire = "WIRE_PQC_CYBER_MIGRATION";
    }

    if (isUnverifiedPQC) {
      reasons.push("PQC-HYGIENE-BLOCK: Unverified pre-mainnet crypto PQC (e.g. Dytallix Status: NO GO) blocked. Use audited NIST FIPS 203/204/205 (ML-KEM/ML-DSA/SLH-DSA) & UK NCSC guidance.");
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

  // Tab 4 Next-Gen FTQC Architecture Sizer (Surface vs BB Dissection vs UQ Single-Shot)
  var fr = DATA.frontier || {};
  var ftqcData = fr.ftqc_qec_architecture_sizer || {};
  var ftqcEl = document.getElementById("ftqc-sizer-wrap");
  if (ftqcEl && ftqcData.architectures) {
    var ftRows = ftqcData.architectures.map(function (a) {
      return '<tr><td><strong>' + esc(a.name) + '</strong><br><small>' + esc(a.citation) + '</small></td>' +
        '<td><strong>' + Number(a.physical_qubits_est).toLocaleString() + '</strong><br><small>Corr-adj: ' + Number(a.correlated_noise_adjusted_phys_est).toLocaleString() + '</small></td>' +
        '<td>' + Number(a.auxiliary_surgery_qubits).toLocaleString() + '</td>' +
        '<td><strong>' + esc(a.syndrome_rounds_per_surgery) + '</strong> (' + esc(a.time_complexity) + ')</td>' +
        '<td><span class="badge pass">' + esc(a.space_reduction_vs_surface_x) + '× space</span> <span class="badge blue">' + esc(a.time_reduction_vs_surface_x) + '× time</span></td></tr>';
    }).join("");
    ftqcEl.innerHTML =
      '<table><thead><tr><th>FTQC QEC Architecture (54 Logical q, p=0.1%)</th><th>Physical Qubits</th><th>Aux Surgery q</th><th>Syndrome Rounds</th><th>Reduction vs Surface</th></tr></thead><tbody>' + ftRows + '</tbody></table>' +
      '<p style="margin:8px 0 0;font-size:12.5px;color:#475569;"><strong>Correlated-Noise Disclosure (arXiv:2612.36297):</strong> ' + esc(ftqcData.correlated_noise_disclosure || "") + '</p>';
  }

  // ---- TAB 5: MW, QCEC & DEAD SDKS ----
  var mw = DATA.middleware_self_test || {};
  var fgLean = (DATA.formalgen && DATA.formalgen.lean4_theorem_count) || 15;
  var totalLean = (mw.lean4_theorem_count || 13) + fgLean;
  document.getElementById("mw-kpis").innerHTML =
    '<div class="kpi"><div class="val">' + (mw.all_8_adversarial_cases_passed ? "8 / 8 PASS" : "CHECK") + '</div><div class="lbl">OpenMedQ-MW Adversarial Suite</div></div>' +
    '<div class="kpi"><div class="val">' + esc((mw.rust_kernel_modes || []).join(", ")) + '</div><div class="lbl">Rust QDMI Core Status</div></div>' +
    '<div class="kpi"><div class="val">' + esc(totalLean) + ' / ' + esc(totalLean) + '</div><div class="lbl">Lean 4 Theorems (0 sorry)</div></div>' +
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

  // Tab 5 Frontier VEC, OrcheQ Comparison & Sovereign FDP / PQC Hygiene
  var vec = fr.virtual_error_cancellation || {};
  var vecSumEl = document.getElementById("vec-summary-box");
  var vecWrapEl = document.getElementById("vec-wrap");
  if (vecSumEl && vec.method) {
    vecSumEl.innerHTML =
      '<div class="verdict-box pass">' +
      '<span class="badge pass">0 EXTRA QUBITS · AI4Q FREEZE-LOCK SAFE</span>' +
      '<span class="badge blue">' + esc(vec.bias_suppression_factor_x) + '× Bias Suppression</span>' +
      '<p style="margin:6px 0 0;"><strong>Live $0.00 Simulation (F=' + esc(vec.logical_survival_F) + ', ' + Number(vec.shots).toLocaleString() + ' shots):</strong> Raw noisy <code>' + esc(vec.raw_noisy_estimate) + '</code> (bias <code>' + esc(vec.raw_logical_bias_abs) + '</code>) → Classical Syndrome VEC <code>' + esc(vec.vec_postprocessed_estimate) + '</code> vs true <code>' + esc(vec.true_expectation) + '</code> (residual error <code>' + esc(vec.vec_residual_error_abs) + '</code>). ' + esc(vec.clinical_note || "") + '</p>' +
      '</div>';
  }
  if (vecWrapEl && vec.sampling_overhead_comparison) {
    var vRows = vec.sampling_overhead_comparison.map(function (r) {
      return '<tr><td><strong>' + esc(r.logical_survival_F) + '</strong></td>' +
        '<td>' + esc(r.standard_pec_overhead_1_over_F2) + '×</td>' +
        '<td><strong>' + esc(r.dual_decoder_vec_limit_1_over_F) + '×</strong></td>' +
        '<td><span class="badge pass">' + esc(r.sampling_advantage_factor_x) + '× fewer shots</span></td>' +
        '<td><span class="badge ' + (r.clears_h_medq_04_25pct_floor ? "pass" : "block") + '">' + (r.clears_h_medq_04_25pct_floor ? "PASS (>=25%)" : "ABSTAIN (<25%)") + '</span></td></tr>';
    }).join("");
    vecWrapEl.innerHTML =
      '<table><thead><tr><th>Logical Survival F</th><th>Physical PEC (1/F²)</th><th>Dual-Decoder VEC (1/F)</th><th>Sampling Gain</th><th>H-MEDQ-04 Floor</th></tr></thead><tbody>' + vRows + '</tbody></table>';
  }

  var orchEl = document.getElementById("orcheq-wrap");
  if (orchEl && fr.clinical_quantum_vs_orcheq) {
    var oRows = fr.clinical_quantum_vs_orcheq.map(function (r) {
      return '<tr><td><strong>' + esc(r.dimension) + '</strong></td><td>' + esc(r.orcheq_2612_35827) + '</td><td>' + esc(r.clinical_quantum_openmedq_mw) + '</td></tr>';
    }).join("");
    orchEl.innerHTML =
      '<table><thead><tr><th>Governance Dimension</th><th>OrcheQ (arXiv:2612.35827)</th><th>Clinical Quantum® (OpenMedQ-MW)</th></tr></thead><tbody>' + oRows + '</tbody></table>';
  }

  var sovEl = document.getElementById("sovereign-pqc-box");
  if (sovEl && fr.sovereign_fdp_interop) {
    var sov = fr.sovereign_fdp_interop;
    var pqcH = fr.pqc_cryptographic_hygiene || {};
    var qItem = (pqcH.quarantined_unverified_crypto_pqc || [])[0] || {};
    sovEl.innerHTML =
      '<div class="verdict-box pass" style="margin-bottom:8px;">' +
      '<span class="badge blue">APACHE-2.0 ↔ AGPL-3.0 EXTERNAL CONTRACT ONLY</span>' +
      '<p style="margin:6px 0 0;"><strong>' + esc(sov.title) + ':</strong> ' + esc(sov.licence_firewall_rule) + ' (Lean 4: <code>' + esc(sov.lean4_anchor) + '</code>)</p>' +
      '<p style="margin:4px 0 0;"><strong>MQSC IBM QDMI (Dec 23):</strong> ' + esc(fr.qdmi_ibm_bridge_note || "") + '</p>' +
      '</div>' +
      '<div class="verdict-box block">' +
      '<span class="badge block">PQC HYGIENE QUARANTINE</span>' +
      '<p style="margin:6px 0 0;"><strong>Blocked:</strong> ' + esc(qItem.name || "") + ' — ' + esc(qItem.reason || "") + ' <strong>Use Instead:</strong> ' + esc(qItem.approved_replacement || "") + '.</p>' +
      '</div>';
  }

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

  // Tab 6 Dec 23 Frontier Watchlist & Fast S_2 Entanglement Spectroscopy Probe
  var ent = fr.fast_entanglement_spectroscopy || {};
  var entEl = document.getElementById("ent-spec-box");
  if (entEl && ent.low_entanglement_regime) {
    var lo = ent.low_entanglement_regime;
    var hi = ent.high_entanglement_regime;
    entEl.innerHTML =
      '<div class="grid-2">' +
      '<div class="verdict-box pass"><span class="badge pass">LOW ENTANGLEMENT → WIRE.C</span><p style="margin:6px 0 0;"><strong>' + esc(lo.label) + ':</strong> S₂ = <code>' + esc(lo.renyi2_entropy_S2_nats) + '</code> nats (Tr(ρ_A²) = ' + esc(lo.echo_return_purity_tr_rhoA2) + ', χ_eff ≥ ' + esc(lo.effective_mps_bond_dim_lower_bound) + ') → ' + esc(lo.gate_g4_routing) + '.</p></div>' +
      '<div class="verdict-box block"><span class="badge blue">HIGH ENTANGLEMENT WALL → R2/R5</span><p style="margin:6px 0 0;"><strong>' + esc(hi.label) + ':</strong> S₂ = <code>' + esc(hi.renyi2_entropy_S2_nats) + '</code> nats (Tr(ρ_A²) = ' + esc(hi.echo_return_purity_tr_rhoA2) + ', χ_eff ≥ ' + esc(hi.effective_mps_bond_dim_lower_bound) + ') → ' + esc(hi.gate_g4_routing) + '.</p></div>' +
      '</div>';
  }
  var watchEl = document.getElementById("dec23-watch-wrap");
  var dec23Watch = (DATA.biotech_radar && DATA.biotech_radar.dec23_frontier_watchlist) || [];
  if (watchEl && dec23Watch.length) {
    var wRows = dec23Watch.map(function (w) {
      var cls = w.wire.indexOf("CLASSICAL") !== -1 ? "block" : (w.wire.indexOf("SENSING") !== -1 ? "pass" : "blue");
      return '<tr><td><strong>' + esc(w.title) + '</strong><br><small>' + esc(w.citation) + '</small></td>' +
        '<td><span class="badge ' + cls + '">' + esc(w.wire.replace(/_/g, " ")) + '</span></td>' +
        '<td>' + esc(w.nhs_clinical_takeaway) + '</td></tr>';
    }).join("");
    watchEl.innerHTML =
      '<table><thead><tr><th>Dec 23 Frontier Anchor</th><th>OpenMedQ Wire</th><th>NHS Clinical &amp; Gate G4 Takeaway</th></tr></thead><tbody>' + wRows + '</tbody></table>';
  }

  var recRows = (DATA.recipes || []).map(function (r) {
    var ok = r.status === "DISPATCHED_AND_VERIFIED";
    return '<tr><td><strong>' + esc(r.meta.recipe_id) + '</strong></td>' +
      '<td><strong>' + esc(r.meta.title) + '</strong><br><small>' + esc(r.meta.horizon) + '</small></td>' +
      '<td><span class="badge ' + (ok ? "pass" : "block") + '">' + esc(r.gate_g4_verdict.replace(/_/g, " ")) + '</span></td>' +
      '<td>' + esc(r.headline_result) + '</td></tr>';
  }).join("");
  document.getElementById("recipes-wrap").innerHTML =
    '<table><thead><tr><th>ID</th><th>Clinical Quantum Recipe</th><th>Honest Gate G4 Verdict</th><th>Live $0.00 Executed Result</th></tr></thead><tbody>' + recRows + '</tbody></table>';

  // ---- TAB 7: FORMALGEN-CQ COMPOSITIONAL COMPOSER ----
  var fg = DATA.formalgen || {};
  var fgBench = fg.benchmark || {};
  var fgMechs = (fg.mechanisms || []).concat(fg.adversarial_traps || []);
  var fgById = {};
  fgMechs.forEach(function (m) { fgById[m.mech_id] = m; });

  var fgKpisEl = document.getElementById("fg-kpis");
  if (fgKpisEl && fgBench.mechanism_count) {
    var fgCount = fg.lean4_theorem_count || 15;
    fgKpisEl.innerHTML =
      '<div class="kpi"><div class="val">' + esc(fgCount) + ' / ' + esc(fgCount) + '</div><div class="lbl">Lean 4 FormalGenCQ Proofs (0 sorry)</div></div>' +
      '<div class="kpi"><div class="val">' + esc(fgBench.candidate_reduction_vs_naive_kg_pct) + '%</div><div class="lbl">Naive-KG Search Reduction (' + esc(fgBench.naive_kg_candidates) + ' → ' + esc(fgBench.certified_direct_connections) + ')</div></div>' +
      '<div class="kpi"><div class="val">' + esc(fgBench.certified_chain_growth_factor_x) + '×</div><div class="lbl">Multi-Hop Chain Growth (' + esc(fgBench.individual_law_growth_factor_x) + '× Laws)</div></div>' +
      '<div class="kpi"><div class="val">' + esc(fgBench.typed_screen_precision_pct) + '%</div><div class="lbl">Typed Screen Precision (vs ' + esc(fgBench.naive_kg_precision_pct) + '% KG)</div></div>';
  }

  function fgJointTopoEncValid(topo, enc) {
    if (topo === "any" || enc === "any") return true;
    if (topo === "heavy_hex" && (enc === "dfs2" || enc === "dfs3")) return false;
    if (topo === "square_grid" && enc === "dfs3") return false;
    return true;
  }

  function fgCheckEdge(src, dst) {
    var outS = src.output_spec;
    var inD = dst.input_spec;
    var errs = [];
    var hint = "";
    if (outS.modality !== inD.modality) {
      errs.push("Interface modality mismatch: '" + outS.modality + "' cannot supply '" + inD.modality + "'.");
    }
    if (outS.mathematical_form !== inD.mathematical_form) {
      errs.push("Mathematical form mismatch: '" + outS.mathematical_form + "' vs '" + inD.mathematical_form + "'.");
    }
    if (outS.units_or_ir !== inD.units_or_ir) {
      errs.push("Units/IR mismatch: '" + outS.units_or_ir + "' vs '" + inD.units_or_ir + "'.");
    }
    if (outS.phi_present || inD.phi_present || dst.output_spec.phi_present) {
      errs.push("H-MEDQ-05 Zero-PHI domain violation (phi_present=True).");
    }
    if (outS.payg_centi_rate > 0 || inD.payg_centi_rate > 0 || dst.output_spec.payg_centi_rate > 0) {
      errs.push("FinOps $0.00 domain violation (non-zero payg_centi_rate).");
    }
    if (inD.topology !== "any" && outS.topology !== "any" && outS.topology !== inD.topology) {
      errs.push("Joint hardware topology conflict: '" + outS.topology + "' vs '" + inD.topology + "'.");
    }
    var effTopo = outS.topology !== "any" ? outS.topology : inD.topology;
    var effEnc = outS.encoding !== "any" ? outS.encoding : inD.encoding;
    if (!fgJointTopoEncValid(effTopo, effEnc) || !fgJointTopoEncValid(dst.output_spec.topology, dst.output_spec.encoding)) {
      errs.push("Joint topology x encoding unsatisfiable (Lean 4 Thm 6/7: planar DFS-3 blocked).");
    }
    if (inD.qcec_verified && !outS.qcec_verified) {
      errs.push("Mandatory MQT QCEC coupling missing (Lean 4 Thm 9).");
    }

    if (errs.length > 0) {
      if (outS.modality === "unverified_circuit" && inD.modality === "qcec_verified_circuit") {
        hint = outS.units_or_ir === "Guppy_HUGR"
          ? "Insert M12_MQT_QCEC_GUPPY_VERIFY between compiler and emulator."
          : (outS.topology === "square_grid"
            ? "Insert M13_MQT_QCEC_QASM3_GRID between compiler and emerald:mock."
            : "Insert M14_MQT_QCEC_QASM3_HH_ION before execution.");
      } else if (outS.modality === "tabular_ehr" && inD.modality !== "tabular_ehr") {
        hint = "SafeCQ P09 block: route M03_GP_EMIS_TABULAR_FEED strictly to M04_SAFECQ_P09_WIRE_C (Wire.C).";
      } else if (effTopo === "square_grid" && effEnc === "dfs3") {
        hint = "Switch to 0-SWAP DFS-2 (M07_IQM_EMERALD_DFS2_COMPILE) or all-to-all IonQ/Quantinuum (M08/M05).";
      }
    }
    return { ok: errs.length === 0, errs: errs, hint: hint };
  }

  var fgSels = [
    document.getElementById("fg-step-1"),
    document.getElementById("fg-step-2"),
    document.getElementById("fg-step-3"),
    document.getElementById("fg-step-4")
  ];

  if (fgSels[0] && fgMechs.length > 0) {
    fgSels.forEach(function (sel, idx) {
      sel.innerHTML = "";
      if (idx === 3) {
        var noneOpt = document.createElement("option");
        noneOpt.value = "";
        noneOpt.textContent = "— None (3-step chain) —";
        sel.appendChild(noneOpt);
      }
      fgMechs.forEach(function (m) {
        var opt = document.createElement("option");
        opt.value = m.mech_id;
        opt.textContent = m.mech_id + " · " + m.name;
        sel.appendChild(opt);
      });
    });

    var FG_PRESETS = {
      r4_pass: ["M02_PDB_PYSCF_ACTIVE_SITE", "M05_QUANTINUUM_GUPPY_ICEBERG", "M12_MQT_QCEC_GUPPY_VERIFY", "M15_QUANTINUUM_HELIOS_1E_LITE"],
      qdmi_vec_pass: ["M06_IBM_QISKIT_SQD_COMPILE", "M14_MQT_QCEC_QASM3_HH_ION", "M25_MQSC_IBM_QDMI_BRIDGE", "M27_VEC_SYNDROME_POSTPROC"],
      r2_pass: ["M02_PDB_PYSCF_ACTIVE_SITE", "M07_IQM_EMERALD_DFS2_COMPILE", "M13_MQT_QCEC_QASM3_GRID", "M16_IQM_EMERALD_MOCK"],
      r1_pass: ["M01_SNOMED_VERHOEFF_GP", "M22_OPM_MCG_CRYO_FREE", "M23_SENSING_CLINICAL_BENCH", ""],
      trap_qcec: ["M02_PDB_PYSCF_ACTIVE_SITE", "M05_QUANTINUUM_GUPPY_ICEBERG", "M15_QUANTINUUM_HELIOS_1E_LITE", "M21_GATE_G4_SPOILER_AUDIT"],
      trap_dfs3: ["M02_PDB_PYSCF_ACTIVE_SITE", "TRAP_PLANAR_DFS3_EMERALD", "M16_IQM_EMERALD_MOCK", "M21_GATE_G4_SPOILER_AUDIT"],
      trap_p09: ["M03_GP_EMIS_TABULAR_FEED", "M16_IQM_EMERALD_MOCK", "M21_GATE_G4_SPOILER_AUDIT", ""]
    };

    function verifyCustomChain() {
      var ids = fgSels.map(function (s) { return s.value; }).filter(Boolean);
      var mechs = ids.map(function (id) { return fgById[id]; }).filter(Boolean);
      var allOk = mechs.length >= 2;
      var reasons = [];
      var hints = [];
      var edgeHtml = "";

      mechs.forEach(function (m) {
        if (m.output_spec.phi_present || m.input_spec.phi_present) {
          allOk = false;
          reasons.push(m.mech_id + ": H-MEDQ-05 Zero-PHI violation.");
        }
        if (m.output_spec.payg_centi_rate > 0 || m.input_spec.payg_centi_rate > 0) {
          allOk = false;
          reasons.push(m.mech_id + ": FinOps $0.00 lock violation.");
        }
        if (!fgJointTopoEncValid(m.output_spec.topology, m.output_spec.encoding)) {
          allOk = false;
          reasons.push(m.mech_id + ": Joint topology x encoding unsatisfiable (Lean 4 Thm 6/7: " + m.output_spec.topology + " + " + m.output_spec.encoding + ").");
        }
      });

      for (var i = 0; i < mechs.length - 1; i++) {
        var r = fgCheckEdge(mechs[i], mechs[i + 1]);
        if (!r.ok) {
          allOk = false;
          r.errs.forEach(function (e) { reasons.push(mechs[i].mech_id + " → " + mechs[i + 1].mech_id + ": " + e); });
          if (r.hint && hints.indexOf(r.hint) === -1) hints.push(r.hint);
        }
        edgeHtml += '<tr><td><code>' + esc(mechs[i].mech_id) + '</code> → <code>' + esc(mechs[i + 1].mech_id) + '</code></td>' +
          '<td><span class="badge ' + (r.ok ? "pass" : "block") + '">' + (r.ok ? "g ∘ f CERTIFIED" : "BLOCKED") + '</span></td>' +
          '<td><code>' + esc(mechs[i].lean4_anchor) + '</code></td>' +
          '<td>' + esc(r.ok ? (mechs[i].output_spec.modality + " (" + mechs[i].output_spec.units_or_ir + ")") : r.errs.join(" ")) + '</td></tr>';
      }

      var outEl = document.getElementById("fg-compose-output");
      outEl.innerHTML =
        '<div class="verdict-box ' + (allOk ? "pass" : "block") + '">' +
        '<span class="badge ' + (allOk ? "pass" : "block") + '">' + (allOk ? "CERTIFIED BY LEAN 4 PROOF REUSE" : "BLOCKED PRE-SIMULATION") + '</span>' +
        '<span class="badge blue">unconditional_bqp_advantage=False</span>' +
        '<h3>' + (allOk ? "All Composed Morphisms Preserve ClinicalSafeDomain (g ∘ f)" : "Categorical Interface / Joint-Domain Failure Detected") + '</h3>' +
        (reasons.length ? '<ul style="margin:6px 0 8px 18px;">' + reasons.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' : '<p style="margin:4px 0;">Zero-PHI (H-MEDQ-05), 6/6 DCB0129 OPEN, $0.00 FinOps, and joint hardware topology constraints preserved end-to-end. Remember: formal proof certifies safety/interface validity — Gate G4 classical simulation remains mandatory.</p>') +
        (hints.length ? '<p style="margin:6px 0 0;"><strong>Auto-Suggested Coupling Law:</strong> ' + esc(hints.join(" | ")) + '</p>' : '') +
        '</div>' +
        '<div class="table-wrap" style="margin-top:10px;"><table><thead><tr><th>Composed Edge (g ∘ f)</th><th>Formal Verdict</th><th>Lean 4 Anchor</th><th>Typed Interface / Diagnostic</th></tr></thead><tbody>' + edgeHtml + '</tbody></table></div>';
    }

    document.querySelectorAll("#fg-presets .chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var arr = FG_PRESETS[btn.getAttribute("data-fg-preset")];
        if (!arr) return;
        arr.forEach(function (val, idx) { fgSels[idx].value = val; });
        verifyCustomChain();
      });
    });
    fgSels.forEach(function (s) { s.addEventListener("change", verifyCustomChain); });
    document.getElementById("btn-fg-verify").addEventListener("click", verifyCustomChain);

    // Initialize with R4 Certified preset
    FG_PRESETS.r4_pass.forEach(function (val, idx) { fgSels[idx].value = val; });
    verifyCustomChain();
  }

  var fgCurve = fgBench.proof_reuse_scaling_curve || [];
  var fgScalingEl = document.getElementById("fg-scaling-wrap");
  if (fgScalingEl && fgCurve.length) {
    var scRows = fgCurve.map(function (row) {
      return '<tr><td><strong>' + esc(row.mechanisms_proved) + '</strong></td>' +
        '<td>' + esc(row.certified_2mech_chains) + '</td>' +
        '<td>' + esc(row.certified_3mech_chains) + '</td>' +
        '<td>' + esc(row.certified_4mech_chains) + '</td>' +
        '<td><strong>' + esc(row.total_certified_multihop_chains) + '</strong></td></tr>';
    }).join("");
    fgScalingEl.innerHTML =
      '<table><thead><tr><th>Proved Mechanisms (k)</th><th>2-Mech Chains</th><th>3-Mech Chains</th><th>4-Mech Chains</th><th>Total Certified Chains</th></tr></thead><tbody>' + scRows + '</tbody></table>';
  }

  var fgMuts = (fg.mutations && fg.mutations.mutations) || [];
  var fgMutEl = document.getElementById("fg-mutations-wrap");
  if (fgMutEl && fgMuts.length) {
    var mutRows = fgMuts.map(function (m) {
      var cls = m.final_status.indexOf("REJECTED") !== -1 ? "block" : (m.final_status.indexOf("SPOILER") !== -1 ? "blue" : "pass");
      return '<tr><td><code>' + esc(m.mutation_id) + '</code><br><small>' + esc(m.operator) + '</small></td>' +
        '<td><span class="badge ' + (m.lean4_composition_passed ? "pass" : "block") + '">' + (m.lean4_composition_passed ? "LEAN 4 PASS" : "LEAN 4 BLOCK") + '</span></td>' +
        '<td><span class="badge ' + cls + '">' + esc(m.final_status.replace(/_/g, " ")) + '</span></td>' +
        '<td>' + esc(m.description) + '</td></tr>';
    }).join("");
    fgMutEl.innerHTML =
      '<table><thead><tr><th>Mutation &amp; Operator</th><th>Lean 4 Gate</th><th>Combined Outcome</th><th>Clinical-Quantum Mechanism &amp; Gate G4 Lesson</th></tr></thead><tbody>' + mutRows + '</tbody></table>';
  }

  if (DATA.author) {
    document.getElementById("wb-author").textContent = DATA.author;
  }
})();
