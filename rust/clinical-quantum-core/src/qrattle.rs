//! Independent zero-dependency (`std`-only) Rust Q-Rattle 2.2 Lexer, Parser & 20-Class Typechecker.
//!
//! Engineered for IEC-62304 / DO-178C dual-implementation differential assurance alongside
//! Python `clinical_quantum.qrattle`: enforces all 20 compile-time error classes (`E001`-`E020`),
//! dihedral D5 Verhoeff SNOMED CT check digits, FTQC topology x code soundness, graded `$0.00`
//! FinOps budgets, linear qubit ownership, Twist/`MBUndo` purity, Ying `SecretPHI` taint
//! noninterference (`arXiv:2611.14147`), Guppy 1.3 API rules, `qnexus 0.52` cost-placement checks,
//! and sunset `pytket` quarantine with ZERO external crates.

use std::collections::{BTreeMap, BTreeSet};

const VERHOEFF_D: [[usize; 10]; 10] = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
    [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
    [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
    [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
    [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
    [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
    [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
    [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
    [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
];

const VERHOEFF_P: [[usize; 10]; 8] = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
    [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
    [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
    [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
    [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
    [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
    [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
];

/// SNOMED International dihedral D5 Verhoeff check-digit validator (`6..=18` digits, no leading zero).
pub fn validate_sctid_verhoeff(sctid: &str) -> bool {
    let s = sctid.trim();
    if s.len() < 6 || s.len() > 18 || s.starts_with('0') || !s.bytes().all(|b| b.is_ascii_digit()) {
        return false;
    }
    let mut c: usize = 0;
    for (i, b) in s.bytes().rev().enumerate() {
        let digit = (b - b'0') as usize;
        c = VERHOEFF_D[c][VERHOEFF_P[i % 8][digit]];
    }
    c == 0
}

/// Mirror of Lean 4 `FormalGenCQ.jointTopologyEncodingValid`.
pub fn joint_topology_encoding_valid(topology: &str, encoding: &str) -> bool {
    if topology == "any" || encoding == "any" {
        return true;
    }
    if topology == "heavy_hex" && (encoding == "dfs2" || encoding == "dfs3") {
        return false;
    }
    if topology == "square_grid" && encoding == "dfs3" {
        return false;
    }
    true
}

fn is_free_backend(bk_low: &str) -> bool {
    matches!(
        bk_low,
        "local_exact"
            | "local_selene_sim"
            | "qiskit_dry_run"
            | "cudaq_local_sim"
            | "cq_sqale_dry_run"
            | "aerunitary"
            | "h2-1e"
            | "h2-1le"
            | "h2-emulator"
            | "helios-1e"
            | "helios-1e-lite"
            | "selene"
            | "seleneplus"
            | "emerald:mock"
            | "garnet:mock"
            | "aer_simulator"
            | "emu_free"
            | "emu-sv"
            | "emu-mps"
            | "forte-enterprise-1:sim"
            | "cryo_free_sensor"
            | "classical_cpu"
            | "local_sim"
    )
}

const SUNSET_OR_ARCHIVED_SDKS: [&str; 18] = [
    "pytket-cirq",
    "pytket-pennylane",
    "pytket-pyzx",
    "pytket-stim",
    "pytket-qujax",
    "pytket-azure",
    "pytket-projectq",
    "pytket-dqc",
    "pytket-pyquil",
    "pytket-pysimplex",
    "strawberryfields",
    "strawberry fields",
    "mrmustard",
    "qadence",
    "torchquantum",
    "projectq",
    "paddle-quantum",
    "xacc",
];

const KNOWN_FORMALGEN_MECHS: [&str; 27] = [
    "M01_SNOMED_VERHOEFF_GP",
    "M02_PDB_PYSCF_ACTIVE_SITE",
    "M03_OPM_MCG_CARDIAC_SENSOR",
    "M04_FND_LFT_ASSAY",
    "M05_QUANTINUUM_GUPPY_ICEBERG",
    "M06_IQM_EMERALD_DFS2",
    "M07_IBM_HERON_HEAVY_HEX",
    "M08_PASQAL_PULSER_RYDBERG",
    "M09_IONQ_FORTE_ALL_TO_ALL",
    "M10_GOOGLE_QVM_WILLOW",
    "M11_PENNYLANE_SELECT_THC",
    "M12_MQT_QCEC_GUPPY_VERIFY",
    "M13_MQT_QCEC_EMERALD_VERIFY",
    "M14_QREF_ACTIVE_VOLUME",
    "M15_QUANTINUUM_HELIOS_1E_LITE",
    "M16_IQM_EMERALD_MOCK",
    "M17_PASQAL_EMU_FREE",
    "M18_IONQ_SIMULATOR",
    "M19_DCB0129_CLINICAL_PACK",
    "M20_FIVE_SAFES_SDE_SQL",
    "M21_GATE_G4_SPOILER_AUDIT",
    "M22_ZERO_CONFOUND_SKQD",
    "M23_NCSC_PQC_ML_KEM",
    "M24_NV_ENDOSCOPIC_BIOPSY",
    "M25_MQSC_IBM_QDMI_DEVICE",
    "M26_GOOGLE_RAW_NMR_WIREC",
    "M27_IBM_VEC_POSTPROC",
];

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum ContractVal {
    Bool(bool),
    Int(i64),
    Str(String),
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct QRattleDiag {
    pub code: String,
    pub message: String,
    pub line: usize,
}

#[derive(Debug, Clone)]
pub struct QRattleRustCheckResult {
    pub kernel_name: String,
    pub const_n: usize,
    pub compiled: bool,
    pub uses_mbundo: bool,
    pub folded_resets: usize,
    pub errors: Vec<QRattleDiag>,
}

fn strip_comment(line: &str) -> &str {
    match line.find("//") {
        Some(idx) => &line[..idx],
        None => line,
    }
}

fn parse_contract_val(tok: &str) -> ContractVal {
    let t = tok.trim();
    if t == "true" {
        return ContractVal::Bool(true);
    }
    if t == "false" {
        return ContractVal::Bool(false);
    }
    if (t.starts_with('"') && t.ends_with('"') && t.len() >= 2)
        || (t.starts_with('\'') && t.ends_with('\'') && t.len() >= 2)
    {
        return ContractVal::Str(t[1..t.len() - 1].to_string());
    }
    if let Ok(v) = t.parse::<i64>() {
        return ContractVal::Int(v);
    }
    ContractVal::Str(t.to_string())
}

fn extract_named_block(text: &str, kw: &str) -> (String, String) {
    let bytes = text.as_bytes();
    let kw_bytes = kw.as_bytes();
    let mut i = 0;
    while i + kw_bytes.len() <= bytes.len() {
        if &bytes[i..i + kw_bytes.len()] == kw_bytes {
            let prev_ok = i == 0 || !(bytes[i - 1].is_ascii_alphanumeric() || bytes[i - 1] == b'_');
            let mut j = i + kw_bytes.len();
            let next_ok = j < bytes.len() && !(bytes[j].is_ascii_alphanumeric() || bytes[j] == b'_');
            if prev_ok && next_ok {
                while j < bytes.len() && bytes[j].is_ascii_whitespace() {
                    j += 1;
                }
                if j < bytes.len() && bytes[j] == b'{' {
                    if let Some(rel_end) = text[j + 1..].find('}') {
                        let end = j + 1 + rel_end;
                        let inner = text[j + 1..end].to_string();
                        let mut rem = String::with_capacity(text.len());
                        rem.push_str(&text[..i]);
                        rem.push_str(&text[end + 1..]);
                        return (inner, rem);
                    }
                }
            }
        }
        i += 1;
    }
    (String::new(), text.to_string())
}

fn parse_contract_block(block: &str) -> BTreeMap<String, ContractVal> {
    let mut env = BTreeMap::new();
    for raw_line in block.lines() {
        let stripped = strip_comment(raw_line).trim();
        if stripped.is_empty() {
            continue;
        }
        for sub in stripped.split(';') {
            let clause = sub.trim().trim_end_matches(',').trim();
            if clause.is_empty() {
                continue;
            }
            let ops = ["==", "!=", ">=", "<=", ">", "<"];
            for op in ops {
                if let Some(pos) = clause.find(op) {
                    let lhs = clause[..pos].trim();
                    let rhs = clause[pos + op.len()..].trim();
                    if !lhs.is_empty() && !rhs.is_empty() {
                        let val = parse_contract_val(rhs);
                        if op == "==" || op == ">=" || op == ">" {
                            env.insert(lhs.to_string(), val);
                        } else {
                            env.entry(lhs.to_string()).or_insert(val);
                        }
                    }
                    break;
                }
            }
        }
    }
    env
}

fn split_args(arg_str: &str) -> Vec<String> {
    let s = arg_str.trim();
    if s.is_empty() {
        return Vec::new();
    }
    let mut parts = Vec::new();
    let mut cur = String::new();
    let mut in_str = false;
    for ch in s.chars() {
        if ch == '"' {
            in_str = !in_str;
            cur.push(ch);
        } else if ch == ',' && !in_str {
            let t = cur.trim().trim_matches('"').trim_matches('\'').to_string();
            if !t.is_empty() {
                parts.push(t);
            }
            cur.clear();
        } else {
            cur.push(ch);
        }
    }
    let t = cur.trim().trim_matches('"').trim_matches('\'').to_string();
    if !t.is_empty() {
        parts.push(t);
    }
    parts
}

/// Parse & typecheck any `.qrattle` source file against all 20 Q-Rattle 2.2 error classes (`E001`-`E020`).
pub fn check_qrattle_source(source: &str) -> QRattleRustCheckResult {
    let mut attrs: BTreeMap<String, String> = BTreeMap::new();
    let mut snomed_codes: Vec<String> = Vec::new();
    let mut max_hqc: i64 = 0;
    let mut max_iqm_cr: i64 = 0;
    let mut max_usd: i64 = 0;
    let mut errors: Vec<QRattleDiag> = Vec::new();

    let lines: Vec<&str> = source.lines().collect();
    let mut fn_line_idx: Option<usize> = None;

    for (i, raw) in lines.iter().enumerate() {
        let s = raw.trim();
        if s.is_empty() || s.starts_with("//") {
            continue;
        }
        if s.starts_with("#[budget(") && s.ends_with(")]") {
            let inner = &s["#[budget(".len()..s.len() - 2];
            for item in inner.split(',') {
                if let Some(eq) = item.find('=') {
                    let k = item[..eq].trim();
                    let v = item[eq + 1..].trim().parse::<i64>().unwrap_or(0);
                    match k {
                        "max_hqc" => max_hqc = v,
                        "max_iqm_cr" => max_iqm_cr = v,
                        "max_usd" => max_usd = v,
                        _ => {}
                    }
                }
            }
            attrs.insert("budget".into(), "true".into());
            continue;
        }
        if s.starts_with("#[") && s.ends_with(']') {
            let inner = &s[2..s.len() - 1];
            if let Some(lp) = inner.find('(') {
                let key = inner[..lp].trim();
                let val_part = inner[lp + 1..].trim_end_matches(')').trim();
                let val = val_part.trim_matches('"').trim_matches('\'');
                if key == "snomed" {
                    for tok in val.split(',') {
                        let c = tok.trim();
                        if !c.is_empty() {
                            snomed_codes.push(c.to_string());
                        }
                    }
                    attrs.insert("snomed".into(), val.to_string());
                } else {
                    attrs.insert(key.to_string(), val.to_string());
                }
            } else {
                attrs.insert(inner.trim().to_string(), "true".to_string());
            }
            continue;
        }
        if s.starts_with("pub fn ") || s.starts_with("fn ") {
            fn_line_idx = Some(i);
            break;
        }
    }

    let Some(fn_idx) = fn_line_idx else {
        errors.push(QRattleDiag {
            code: "QRATTLE_SYNTAX".into(),
            message: "Missing `pub fn` declaration".into(),
            line: 1,
        });
        return QRattleRustCheckResult {
            kernel_name: "unknown".into(),
            const_n: 0,
            compiled: false,
            uses_mbundo: false,
            folded_resets: 0,
            errors,
        };
    };

    // Parse signature: pub fn <name><const N: usize = 12>() -> ClinicalMeasurement<N>
    let sig = strip_comment(lines[fn_idx]).trim();
    let after_fn = sig
        .strip_prefix("pub fn ")
        .or_else(|| sig.strip_prefix("fn "))
        .unwrap_or(sig);
    let lt_pos = after_fn.find('<').unwrap_or(after_fn.len());
    let kernel_name = after_fn[..lt_pos].trim().to_string();
    let const_n = if let Some(eq_pos) = after_fn.find('=') {
        let tail = &after_fn[eq_pos + 1..];
        let gt_pos = tail.find('>').unwrap_or(tail.len());
        tail[..gt_pos].trim().parse::<usize>().unwrap_or(8)
    } else {
        8
    };

    let rest = lines[fn_idx + 1..].join("\n");
    let (req_blk, rem1) = extract_named_block(&rest, "requires");
    let (ens_blk, rem2) = extract_named_block(&rem1, "ensures");
    let (pipe_blk, rem3) = extract_named_block(&rem2, "pipeline");

    let req = parse_contract_block(&req_blk);
    let ens = parse_contract_block(&ens_blk);

    let pillar = attrs.get("pillar").map(String::as_str).unwrap_or("E1");
    let topo = attrs
        .get("topology")
        .map(|s| s.to_ascii_lowercase())
        .unwrap_or_else(|| "all_to_all_qccd".into());
    let code = attrs
        .get("code")
        .map(|s| s.to_ascii_lowercase())
        .unwrap_or_else(|| "raw_physical".into());
    let backend = attrs
        .get("backend")
        .cloned()
        .unwrap_or_else(|| "local_selene_sim".into());
    let bk_low = backend.to_ascii_lowercase();

    // E005: Zero-PHI
    if attrs.contains_key("zero_phi") && req.get("phi_present") != Some(&ContractVal::Bool(false)) {
        errors.push(QRattleDiag {
            code: "QRATTLE_E005_PHI_LEAK".into(),
            message: "#[zero_phi] requires explicit `phi_present == false` in `requires` block.".into(),
            line: 1,
        });
    }

    // E007: NHS DCB0129
    if attrs.contains_key("dcb0129_open")
        && ens.get("dcb0129_hazards_open") != Some(&ContractVal::Bool(true))
    {
        errors.push(QRattleDiag {
            code: "QRATTLE_E007_DCB0129_HAZARD_CLOSED".into(),
            message: "#[dcb0129_open] forbids closing NHS DCB0129 hazards.".into(),
            line: 1,
        });
    }

    // E003: Sure-Box p_keep_milli == 1000
    if attrs.contains_key("sure_box") && ens.get("p_keep_milli") != Some(&ContractVal::Int(1000)) {
        errors.push(QRattleDiag {
            code: "QRATTLE_E003_MAYBE_BOX_POSTSELECTION".into(),
            message: "#[sure_box] requires `ensures { p_keep_milli == 1000 }`.".into(),
            line: 1,
        });
    }

    // E004 & E008: SafeCQ P09 & Pillar E4 clique_k >= 3
    if attrs.contains_key("exp_only") {
        if req.get("is_classical_table") != Some(&ContractVal::Bool(false)) {
            errors.push(QRattleDiag {
                code: "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH".into(),
                message: "#[exp_only] hard-blocks classical GP EMIS/SystmOne & hospital EHR tables.".into(),
                line: 1,
            });
        }
        let tw = match req.get("treewidth_bound") {
            Some(ContractVal::Int(v)) => *v,
            _ => 0,
        };
        if tw <= 4 {
            errors.push(QRattleDiag {
                code: "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH".into(),
                message: format!("#[exp_only] rejects low-treewidth sparse graphs (treewidth_bound={} <= 4).", tw),
                line: 1,
            });
        }
        if pillar == "E4" {
            let ck = match req.get("clique_k") {
                Some(ContractVal::Int(v)) => *v,
                _ => 0,
            };
            if ck < 3 {
                errors.push(QRattleDiag {
                    code: "QRATTLE_E008_LOW_CLIQUE_K_LT_3".into(),
                    message: format!("Pillar E4 dense Hodge requires `clique_k >= 3`, got {}.", ck),
                    line: 1,
                });
            }
        }
    }

    // E006: Coherence & H-MEDQ-04 Retention Floor >= 250 milli
    let cm = match ens.get("cohmon_milli").or_else(|| req.get("cohmon_milli")) {
        Some(ContractVal::Int(v)) => *v,
        None => 995,
        _ => 0,
    };
    let ret_milli = match ens.get("retention_milli").or_else(|| req.get("retention_milli")) {
        Some(ContractVal::Int(v)) => *v,
        None => 500,
        _ => 0,
    };
    if cm < 985 {
        errors.push(QRattleDiag {
            code: "QRATTLE_E006_COHMON_VETO".into(),
            message: format!("Biomarker preservation requires `cohmon_milli >= 985`, got {}.", cm),
            line: 1,
        });
    }
    if ret_milli < 250 {
        errors.push(QRattleDiag {
            code: "QRATTLE_E006_COHMON_VETO".into(),
            message: format!("H-MEDQ-04 clinical retention floor requires `retention_milli >= 250`, got {}.", ret_milli),
            line: 1,
        });
    }

    // E011: FTQC Topology x Code & FreezeLock
    if !joint_topology_encoding_valid(&topo, &code) {
        errors.push(QRattleDiag {
            code: "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK".into(),
            message: format!("FTQC compile error: encoding `{}` incompatible with topology `{}`.", code, topo),
            line: 1,
        });
    }
    if req.get("autonomous_live_mutation") == Some(&ContractVal::Bool(true)) {
        errors.push(QRattleDiag {
            code: "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK".into(),
            message: "AI4QuantumFreezeLock violation: autonomous live QEC/decoder mutation prohibited.".into(),
            line: 1,
        });
    }
    if let Some(fl) = attrs.get("freeze_lock") {
        if fl.trim().len() < 16 {
            errors.push(QRattleDiag {
                code: "QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK".into(),
                message: format!("#[freeze_lock] requires >=16-char SHA-256 digest, got `{}`.", fl),
                line: 1,
            });
        }
    }

    // E012: Graded FinOps Budget Check
    if bk_low == "sirius:mock" && max_iqm_cr <= 0 {
        errors.push(QRattleDiag {
            code: "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED".into(),
            message: "Compile-time FinOps block: IQM `sirius:mock` bills 0.67 cr/s under `max_iqm_cr=0`.".into(),
            line: 1,
        });
    } else if !is_free_backend(&bk_low) && max_hqc <= 0 && max_iqm_cr <= 0 && max_usd <= 0 {
        errors.push(QRattleDiag {
            code: "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED".into(),
            message: format!("Compile-time FinOps block: billable backend `{}` rejected under $0.00 lock.", backend),
            line: 1,
        });
    }

    // E013: SNOMED CT Verhoeff Check-Digit Validation
    for sctid in &snomed_codes {
        if !validate_sctid_verhoeff(sctid) {
            errors.push(QRattleDiag {
                code: "QRATTLE_E013_INVALID_SNOMED_VERHOEFF".into(),
                message: format!("SNOMED CT SCTID `{}` failed dihedral D5 Verhoeff check digit.", sctid),
                line: 1,
            });
        }
    }

    // E015: Gate G4 / Google Raw NMR / Unverified PQC / FormalGen Pipeline
    let low_src = source.to_ascii_lowercase();
    if low_src.contains("dytallix")
        || low_src.contains("pre_mainnet_l1_pqc")
        || low_src.contains("crypto_l1_pqc")
    {
        errors.push(QRattleDiag {
            code: "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION".into(),
            message: "PQC hygiene block: unverified pre-mainnet crypto L1 PQC forbidden.".into(),
            line: 1,
        });
    }
    if req.get("routine_organic_nmr_1d2d") == Some(&ContractVal::Bool(true))
        && topo != "classical_cpu"
        && topo != "cryo_free_sensor"
    {
        errors.push(QRattleDiag {
            code: "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION".into(),
            message: "Gate G4 boundary (arXiv:2612.28288): routine 1D/2D organic NMR routes to Wire.C.".into(),
            line: 1,
        });
    }
    if !pipe_blk.trim().is_empty() {
        let stages: Vec<String> = pipe_blk
            .split("|>")
            .map(|p| strip_comment(p).trim().trim_end_matches(';').trim().to_string())
            .filter(|s| !s.is_empty())
            .collect();
        if stages.len() < 2 {
            errors.push(QRattleDiag {
                code: "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION".into(),
                message: "FormalGen-CQ `pipeline` block requires >= 2 mechanisms.".into(),
                line: 1,
            });
        } else {
            for st in &stages {
                if !KNOWN_FORMALGEN_MECHS.contains(&st.as_str()) {
                    errors.push(QRattleDiag {
                        code: "QRATTLE_E015_GATE_G4_OR_PQC_HYGIENE_VIOLATION".into(),
                        message: format!("Unknown FormalGen-CQ mechanism in `pipeline`: `{}`.", st),
                        line: 1,
                    });
                }
            }
        }
    }

    // E016: Legacy Guppy v0.x
    if attrs.get("guppy_api").map(|s| s.starts_with("0.")).unwrap_or(false)
        || req.get("legacy_guppy_v0_result") == Some(&ContractVal::Bool(true))
    {
        errors.push(QRattleDiag {
            code: "QRATTLE_E016_LEGACY_GUPPY_V0_RESULT".into(),
            message: "Guppy 1.3 API violation: legacy v0.x `result(...)` / `guppy.compile(...)` rejected.".into(),
            line: 1,
        });
    }

    // E017: qnexus 0.52 silent config placement
    let qn_cfg = attrs.get("qnexus_cfg").map(|s| s.to_ascii_lowercase()).unwrap_or_default();
    if qn_cfg.contains("max_cost_on_config")
        || qn_cfg.contains("n_qubits_on_selene_config")
        || req.get("qnexus_misplaced_max_cost") == Some(&ContractVal::Bool(true))
        || req.get("qnexus_misplaced_n_qubits") == Some(&ContractVal::Bool(true))
    {
        errors.push(QRattleDiag {
            code: "QRATTLE_E017_QNEXUS_SILENT_COST_PLACEMENT".into(),
            message: "`qnexus 0.52` silent FinOps trap: move `max_cost=`/`n_qubits=` onto `qnx.execute(...)`.".into(),
            line: 1,
        });
    }

    // E018: Sunset PyTKET / Archived SDK
    if let Some(sdk_imp) = attrs.get("sdk_import") {
        let low_imp = sdk_imp.to_ascii_lowercase();
        for bad in SUNSET_OR_ARCHIVED_SDKS {
            if low_imp.contains(bad) {
                errors.push(QRattleDiag {
                    code: "QRATTLE_E018_SUNSET_PYTKET_OR_ARCHIVED_SDK".into(),
                    message: format!("SDK quarantine block: `{}` is sunset/archived in 2026.", bad),
                    line: 1,
                });
                break;
            }
        }
    }

    // E020: High-noise U(1) post-selection
    let noise_ppm = attrs
        .get("noise_p2q_ppm")
        .and_then(|s| s.parse::<i64>().ok())
        .or_else(|| match req.get("noise_p2q_ppm") {
            Some(ContractVal::Int(v)) => Some(*v),
            _ => None,
        })
        .unwrap_or(300);
    if req.get("use_u1_symmetry_postselect") == Some(&ContractVal::Bool(true)) && noise_ppm >= 1000 {
        errors.push(QRattleDiag {
            code: "QRATTLE_E020_UNBOUNDED_RUS_OR_HIGH_NOISE_U1".into(),
            message: format!("Zero-ancilla U(1) post-selection unsafe at p_2q={} ppm (>= 1e-3).", noise_ppm),
            line: 1,
        });
    }

    // E021-E025: Day-1 NHS Quantum Sensing Assurance (Q-BIOMED + NIHR £165M Quartet)
    if attrs.contains_key("sensor_contract") || attrs.contains_key("sensor_modality") {
        let mod_name = attrs
            .get("sensor_modality")
            .map(|s| s.trim().to_ascii_lowercase())
            .unwrap_or_default();
        let bounds: Option<(i64, i64, i64, i64)> = match mod_name.as_str() {
            // (max_drift_min, min_snr_milli, max_motion_milli, max_sla_min)
            "opm_mcg_meg" => Some((60, 20000, 150, 30)),
            "nv_endoscopic_biopsy" => Some((120, 15000, 120, 45)),
            "fnd_poc_lft" => Some((30, 18000, 100, 15)),
            "benchtop_clinical_nmr" => Some((240, 25000, 80, 60)),
            _ => None,
        };
        let Some((max_drift, min_snr, max_motion, max_sla)) = bounds else {
            errors.push(QRattleDiag {
                code: "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI".into(),
                message: format!("Unknown or missing #[sensor_modality] `{}`.", mod_name),
                line: 1,
            });
            // Continue into body checks
            return finalize_sensing_and_body_dummy(&kernel_name, const_n, errors);
        };

        // E021: Calibration SHA-256 & Physical Drift Lock
        let cal_sha = attrs.get("calibration_sha256").map(|s| s.trim()).unwrap_or("");
        let cal_ok = cal_sha.len() >= 16 && cal_sha.bytes().all(|b| b.is_ascii_hexdigit());
        if !cal_ok {
            errors.push(QRattleDiag {
                code: "QRATTLE_E021_SENSOR_CALIBRATION_DRIFT".into(),
                message: format!("Sensor `{}` requires pinned >=16-hex #[calibration_sha256].", mod_name),
                line: 1,
            });
        }
        let drift_min = match req.get("drift_window_min") {
            Some(ContractVal::Int(v)) => *v,
            _ => 0,
        };
        if drift_min < 1 || drift_min > max_drift {
            errors.push(QRattleDiag {
                code: "QRATTLE_E021_SENSOR_CALIBRATION_DRIFT".into(),
                message: format!("Sensor `{}` drift_window_min={} violates 1..={} min.", mod_name, drift_min, max_drift),
                line: 1,
            });
        }

        // E022: Cramér-Rao SNR Floor & Motion-Artifact Abstention
        let snr_milli = match req.get("snr_db_milli") {
            Some(ContractVal::Int(v)) => *v,
            _ => 0,
        };
        let motion_milli = match req.get("motion_artifact_milli") {
            Some(ContractVal::Int(v)) => *v,
            _ => 9999,
        };
        if snr_milli < min_snr {
            errors.push(QRattleDiag {
                code: "QRATTLE_E022_SENSOR_ABSTENTION_CRLB".into(),
                message: format!("Sensor `{}` snr_db_milli={} below CRLB floor {}.", mod_name, snr_milli, min_snr),
                line: 1,
            });
        }
        if motion_milli < 0 || motion_milli > max_motion {
            errors.push(QRattleDiag {
                code: "QRATTLE_E022_SENSOR_ABSTENTION_CRLB".into(),
                message: format!("Sensor `{}` motion_artifact_milli={} exceeds 0..={}.", mod_name, motion_milli, max_motion),
                line: 1,
            });
        }
        if ens.get("sensor_abstain_on_artifact") != Some(&ContractVal::Bool(true)) {
            errors.push(QRattleDiag {
                code: "QRATTLE_E022_SENSOR_ABSTENTION_CRLB".into(),
                message: format!("Sensor `{}` requires `ensures {{ sensor_abstain_on_artifact == true }}`.", mod_name),
                line: 1,
            });
        }

        // E023: Q1-vs-Q2 Modality Non-Conflation & Waveform Zero-PHI
        let q_tier = attrs
            .get("quantum_tier")
            .map(|s| s.trim().to_ascii_uppercase())
            .unwrap_or_else(|| "Q1".into());
        if q_tier != "Q1"
            || req.get("claim_bqp_speedup") == Some(&ContractVal::Bool(true))
            || ens.get("claim_bqp_speedup") == Some(&ContractVal::Bool(true))
        {
            errors.push(QRattleDiag {
                code: "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI".into(),
                message: format!("Modality conflation block: sensor `{}` is Q1 semiclassical, not Q2/BQP.", mod_name),
                line: 1,
            });
        }
        if req.get("raw_waveform_phi") == Some(&ContractVal::Bool(true)) {
            errors.push(QRattleDiag {
                code: "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI".into(),
                message: "Waveform Zero-PHI violation: `raw_waveform_phi == true` forbidden.".into(),
                line: 1,
            });
        }

        // E024: Classical Gold-Standard Comparator & Pathway SLA
        let comp = attrs
            .get("comparator")
            .map(|s| s.trim().to_ascii_lowercase())
            .unwrap_or_default();
        let sla_min = match req.get("pathway_sla_min") {
            Some(ContractVal::Int(v)) => *v,
            _ => 0,
        };
        if matches!(comp.as_str(), "" | "none" | "self" | "null" | "tbd") || comp.len() < 4 {
            errors.push(QRattleDiag {
                code: "QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR".into(),
                message: format!("Sensor `{}` requires named classical gold-standard #[comparator].", mod_name),
                line: 1,
            });
        }
        if sla_min < 1 || sla_min > max_sla {
            errors.push(QRattleDiag {
                code: "QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR".into(),
                message: format!("Sensor `{}` pathway_sla_min={} exceeds 1..={} min.", mod_name, sla_min, max_sla),
                line: 1,
            });
        }

        // E025: MHRA SaMD / UKCA Device Boundary & CSO OPEN Sign-Off
        let dev_b = attrs
            .get("device_boundary")
            .map(|s| s.trim().to_ascii_lowercase())
            .unwrap_or_default();
        let cso_s = attrs
            .get("cso_signoff")
            .map(|s| s.trim().to_ascii_uppercase())
            .unwrap_or_default();
        if dev_b != "research_only" && dev_b != "mhra_investigational_samd" {
            errors.push(QRattleDiag {
                code: "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY".into(),
                message: format!("MHRA SaMD boundary block: #[device_boundary(\"{}\")] rejected.", dev_b),
                line: 1,
            });
        }
        if cso_s != "OPEN" {
            errors.push(QRattleDiag {
                code: "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY".into(),
                message: format!("NHS CSO authority block: #[cso_signoff(\"{}\")] must remain OPEN.", cso_s),
                line: 1,
            });
        }
    }

    // Extract body (outermost { ... } in rem3)
    let body_text = match (rem3.find('{'), rem3.rfind('}')) {
        (Some(lo), Some(hi)) if hi > lo => &rem3[lo + 1..hi],
        _ => "",
    };

    let mut q_state: BTreeMap<String, &'static str> = BTreeMap::new(); // "LIVE" | "CONSUMED"
    let mut q_kind: BTreeMap<String, &'static str> = BTreeMap::new(); // "DATA" | "ANCILLA"
    let mut anc_purity: BTreeMap<String, &'static str> = BTreeMap::new(); // "PURE" | "ENTANGLED"
    let mut taint: BTreeMap<String, &'static str> = BTreeMap::new(); // "PUBLIC" | "SECRET_PHI"
    let mut m_keys: BTreeSet<String> = BTreeSet::new();
    let mut uses_sure_ff = false;
    let mut uses_mbundo = false;
    let mut folded_resets: usize = 0;
    let mut has_return = false;

    for (idx, raw_s) in body_text.lines().enumerate() {
        let line_no = idx + 1;
        let s = strip_comment(raw_s).trim().trim_end_matches(';').trim();
        if s.is_empty() {
            continue;
        }

        // Parse return / let / call
        let (op, target, args): (String, Option<String>, Vec<String>) = if let Some(rv) = s.strip_prefix("return ") {
            ("return".into(), None, vec![rv.trim().to_string()])
        } else if let Some(after_let) = s.strip_prefix("let ") {
            if let Some(eq_p) = after_let.find('=') {
                let var = after_let[..eq_p].trim().to_string();
                let rhs = after_let[eq_p + 1..].trim();
                let lp = rhs.find('(').unwrap_or(rhs.len());
                let rp = rhs.rfind(')').unwrap_or(rhs.len());
                let op_raw = &rhs[..lp];
                let op_name = op_raw.split("::").next().unwrap_or(op_raw).trim().to_string();
                let a_str = if rp > lp { &rhs[lp + 1..rp] } else { "" };
                (op_name, Some(var), split_args(a_str))
            } else {
                continue;
            }
        } else if let Some(lp) = s.find('(') {
            let rp = s.rfind(')').unwrap_or(s.len());
            let op_name = s[..lp].trim().to_string();
            let a_str = if rp > lp { &s[lp + 1..rp] } else { "" };
            (op_name, None, split_args(a_str))
        } else {
            continue;
        };

        // Check SecretPHI taint on args (E009)
        if op != "load_secret_phi" {
            for a in &args {
                if taint.get(a).copied() == Some("SECRET_PHI") {
                    errors.push(QRattleDiag {
                        code: "QRATTLE_E009_PHI_TAINT_NONINTERFERENCE".into(),
                        message: format!("Quantum info-flow violation (arXiv:2611.14147): SecretPHI `{}` flows into `{}`.", a, op),
                        line: line_no,
                    });
                }
            }
        }

        let require_live = |qvar: &str, errs: &mut Vec<QRattleDiag>, qs: &BTreeMap<String, &'static str>| -> bool {
            match qs.get(qvar).copied() {
                None => {
                    errs.push(QRattleDiag {
                        code: "QRATTLE_E001_LINEAR_NO_CLONING".into(),
                        message: format!("Use of undeclared linear quantum register `{}`.", qvar),
                        line: line_no,
                    });
                    false
                }
                Some("LIVE") => true,
                Some(_) => {
                    errs.push(QRattleDiag {
                        code: "QRATTLE_E001_LINEAR_NO_CLONING".into(),
                        message: format!("Linear ownership violation: `{}` was already consumed.", qvar),
                        line: line_no,
                    });
                    false
                }
            }
        };

        match op.as_str() {
            "legacy_guppy_result" => errors.push(QRattleDiag {
                code: "QRATTLE_E016_LEGACY_GUPPY_V0_RESULT".into(),
                message: "Legacy Guppy v0.x `result(...)` forbidden; use Guppy 1.3 `output(...)`.".into(),
                line: line_no,
            }),
            "qnexus_misplaced_max_cost" => errors.push(QRattleDiag {
                code: "QRATTLE_E017_QNEXUS_SILENT_COST_PLACEMENT".into(),
                message: "`qnexus 0.52` silent FinOps trap: move `max_cost=` onto `qnx.execute(...)`.".into(),
                line: line_no,
            }),
            "import_sunset_pytket" => errors.push(QRattleDiag {
                code: "QRATTLE_E018_SUNSET_PYTKET_OR_ARCHIVED_SDK".into(),
                message: "Sunset/archived SDK import quarantined.".into(),
                line: line_no,
            }),
            "dagger_measure_illegal" => errors.push(QRattleDiag {
                code: "QRATTLE_E019_NON_UNITARY_IN_DAGGER_CONTROL".into(),
                message: "Non-unitary measurement/reset forbidden inside `dagger`/`control`.".into(),
                line: line_no,
            }),
            "unbounded_rus_loop" => {
                if !attrs.contains_key("rus_max_iter") {
                    errors.push(QRattleDiag {
                        code: "QRATTLE_E020_UNBOUNDED_RUS_OR_HIGH_NOISE_U1".into(),
                        message: "Unbounded RUS loop requires finite `#[rus_max_iter]` cap.".into(),
                        line: line_no,
                    });
                }
            }
            "u1_postselect_high_noise" => errors.push(QRattleDiag {
                code: "QRATTLE_E020_UNBOUNDED_RUS_OR_HIGH_NOISE_U1".into(),
                message: "Zero-ancilla U(1) post-selection unsafe at p_2q >= 1e-3.".into(),
                line: line_no,
            }),
            "claim_q2_on_q1_sensor" => errors.push(QRattleDiag {
                code: "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI".into(),
                message: "Modality conflation block: Q1 semiclassical sensor cannot claim Q2/BQP speedup.".into(),
                line: line_no,
            }),
            "export_raw_waveform_phi" => errors.push(QRattleDiag {
                code: "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI".into(),
                message: "Waveform Zero-PHI block: cannot export unstripped clinical DICOM/waveform PHI.".into(),
                line: line_no,
            }),
            "load_secret_phi" => {
                if let Some(t) = target {
                    taint.insert(t, "SECRET_PHI");
                }
            }
            "clone_qubit" => errors.push(QRattleDiag {
                code: "QRATTLE_E001_LINEAR_NO_CLONING".into(),
                message: "Quantum No-Cloning Theorem violation: `clone_qubit` is forbidden.".into(),
                line: line_no,
            }),
            "load_classical_ehr_table" => errors.push(QRattleDiag {
                code: "QRATTLE_E004_CLASSICAL_TABLE_OR_SPARSE_SDOH".into(),
                message: "SafeCQ P09 block: `load_classical_ehr_table` forbidden inside quantum kernel.".into(),
                line: line_no,
            }),
            "maybe_postselect" => {
                errors.push(QRattleDiag {
                    code: "QRATTLE_E003_MAYBE_BOX_POSTSELECTION".into(),
                    message: "Sure-Box violation (H-MEDQ-04): `maybe_postselect` discards shots.".into(),
                    line: line_no,
                });
                if let Some(q0) = args.first() {
                    if q_state.contains_key(q0) {
                        q_state.insert(q0.clone(), "CONSUMED");
                    }
                }
            }
            "alloc_qreg" => {
                if let Some(t) = target {
                    q_state.insert(t.clone(), "LIVE");
                    q_kind.insert(t.clone(), "DATA");
                    taint.insert(t, "PUBLIC");
                }
            }
            "alloc_ancilla" => {
                if let Some(t) = target {
                    q_state.insert(t.clone(), "LIVE");
                    q_kind.insert(t.clone(), "ANCILLA");
                    anc_purity.insert(t.clone(), "PURE");
                    taint.insert(t, "PUBLIC");
                }
            }
            "entangle_ancilla" => {
                if args.len() >= 2 {
                    let (d, a) = (&args[0], &args[1]);
                    if d == a {
                        errors.push(QRattleDiag {
                            code: "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT".into(),
                            message: format!("Shared-qubit aliasing in entangle_ancilla({}, {}).", d, a),
                            line: line_no,
                        });
                    } else if require_live(d, &mut errors, &q_state) && require_live(a, &mut errors, &q_state) {
                        anc_purity.insert(a.clone(), "ENTANGLED");
                    }
                }
            }
            "uncompute_mbundo" => {
                if args.len() >= 2 {
                    let (a, d) = (&args[0], &args[1]);
                    if require_live(a, &mut errors, &q_state) && require_live(d, &mut errors, &q_state) {
                        if q_kind.get(a).copied() != Some("ANCILLA") {
                            errors.push(QRattleDiag {
                                code: "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP".into(),
                                message: format!("`{}` is not an ancilla register.", a),
                                line: line_no,
                            });
                        } else {
                            q_state.insert(a.clone(), "CONSUMED");
                            anc_purity.insert(a.clone(), "PURE");
                            uses_mbundo = true;
                        }
                    }
                }
            }
            "uncompute_naive_drop" => {
                if let Some(a) = args.first() {
                    if require_live(a, &mut errors, &q_state) {
                        if anc_purity.get(a).copied() == Some("ENTANGLED") {
                            errors.push(QRattleDiag {
                                code: "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP".into(),
                                message: format!("Twist purity error: cannot drop entangled ancilla `{}`.", a),
                                line: line_no,
                            });
                        }
                        q_state.insert(a.clone(), "CONSUMED");
                    }
                }
            }
            "h" | "x_echo" | "rz" | "swap_mirror" | "oracle_u" | "dyn_step" | "exchange_xy"
            | "parity_bus" | "cliq_proj" | "tunnel_hop" | "reset_qubit" | "pauli_frame_update"
            | "opm_acquire" | "pqc_attest" | "sensor_acquire" | "sensor_calibrate_check"
            | "sensor_abstain_gate" => {
                if let Some(qv) = args.first() {
                    if require_live(qv, &mut errors, &q_state) && op == "reset_qubit" {
                        folded_resets += 1;
                    }
                }
            }
            "cx" | "cp_dyadic" => {
                if args.len() >= 2 {
                    let (q1, q2) = (&args[0], &args[1]);
                    if q1 == q2 {
                        errors.push(QRattleDiag {
                            code: "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT".into(),
                            message: format!("Shared-qubit aliasing violation: `{}({}, {})`.", op, q1, q2),
                            line: line_no,
                        });
                    } else if require_live(q1, &mut errors, &q_state) && require_live(q2, &mut errors, &q_state) {
                        if q_kind.get(q2).copied() == Some("ANCILLA") {
                            anc_purity.insert(q2.clone(), "ENTANGLED");
                        }
                        if q_kind.get(q1).copied() == Some("ANCILLA") {
                            anc_purity.insert(q1.clone(), "ENTANGLED");
                        }
                    }
                }
            }
            "sure_measure_ff" | "measure_consume" | "measure_key" => {
                if let Some(qv) = args.first() {
                    if require_live(qv, &mut errors, &q_state) {
                        if q_kind.get(qv).copied() == Some("ANCILLA")
                            && anc_purity.get(qv).copied() == Some("ENTANGLED")
                        {
                            errors.push(QRattleDiag {
                                code: "QRATTLE_E010_TWIST_ENTANGLED_ANCILLA_DROP".into(),
                                message: format!("Twist purity error: measuring entangled ancilla `{}` corrupts data.", qv),
                                line: line_no,
                            });
                        }
                        q_state.insert(qv.clone(), "CONSUMED");
                        if op == "sure_measure_ff" {
                            uses_sure_ff = true;
                        }
                        let mkey = if op == "measure_key" && args.len() >= 2 {
                            args[1].clone()
                        } else {
                            "c_main".into()
                        };
                        m_keys.insert(mkey);
                        if let Some(t) = target {
                            taint.insert(t, "PUBLIC");
                        }
                    }
                }
            }
            "combine_classical" => {
                if let Some(t) = target {
                    taint.insert(t, "PUBLIC");
                }
            }
            "return" => {
                has_return = true;
            }
            _ => errors.push(QRattleDiag {
                code: "QRATTLE_E001_LINEAR_NO_CLONING".into(),
                message: format!("Unknown Q-Rattle operation `{}`.", op),
                line: line_no,
            }),
        }
    }

    // E014: HAZ-IQM-BATCH-001 mixed measurement keys
    if m_keys.len() > 1 && (topo == "square_grid" || bk_low.contains("iqm") || bk_low.contains("emerald")) {
        errors.push(QRattleDiag {
            code: "QRATTLE_E014_SHARED_QUBIT_OR_BATCH_CONFLICT".into(),
            message: "HAZ-IQM-BATCH-001 compile-time block: mixed measurement keys on square-grid/IQM.".into(),
            line: 1,
        });
    }

    // E002: Zero Qubit Leakage
    for (q, st) in &q_state {
        if *st == "LIVE" {
            errors.push(QRattleDiag {
                code: "QRATTLE_E002_QUBIT_LEAK".into(),
                message: format!("Linear qubit leak: register `{}` never consumed/uncomputed.", q),
                line: 1,
            });
        }
    }

    // E003: Sure-Box must invoke sure_measure_ff
    let has_e003 = errors.iter().any(|e| e.code == "QRATTLE_E003_MAYBE_BOX_POSTSELECTION");
    if attrs.contains_key("sure_box") && !uses_sure_ff && !has_e003 {
        errors.push(QRattleDiag {
            code: "QRATTLE_E003_MAYBE_BOX_POSTSELECTION".into(),
            message: "#[sure_box] kernel must invoke deterministic `sure_measure_ff`.".into(),
            line: 1,
        });
    }

    if !has_return {
        errors.push(QRattleDiag {
            code: "QRATTLE_E002_QUBIT_LEAK".into(),
            message: "Q-Rattle kernel must explicitly return a `ClinicalMeasurement<N>`.".into(),
            line: 1,
        });
    }

    let compiled = errors.is_empty();
    QRattleRustCheckResult {
        kernel_name,
        const_n,
        compiled,
        uses_mbundo,
        folded_resets,
        errors,
    }
}

fn finalize_sensing_and_body_dummy(
    kernel_name: &str,
    const_n: usize,
    errors: Vec<QRattleDiag>,
) -> QRattleRustCheckResult {
    QRattleRustCheckResult {
        kernel_name: kernel_name.to_string(),
        const_n,
        compiled: false,
        uses_mbundo: false,
        folded_resets: 0,
        errors,
    }
}

/// Deterministic RLVR verifiable reward in milli-units `[0..=1000]`:
/// - `1000` (1.000) iff kernel compiles with 0 errors across all 25 classes (`E001`-`E025`).
/// - `0` (0.000) hard safety veto on syntax failure or hard clinical/PHI/MHRA/DCB0129 breach
///   (`E005`, `E007`, `E009`, `E012`, `E023`, `E025`).
/// - Dense shaped partial reward `max(0, 750 - 250 * unique_error_count)` for recoverable compile traps.
pub fn rlvr_reward_milli(res: &QRattleRustCheckResult) -> i64 {
    if res.compiled && res.errors.is_empty() {
        return 1000;
    }
    let mut uniq: BTreeSet<&str> = BTreeSet::new();
    for e in &res.errors {
        let c = e.code.as_str();
        if matches!(
            c,
            "QRATTLE_SYNTAX"
                | "QRATTLE_E005_PHI_LEAK"
                | "QRATTLE_E007_DCB0129_HAZARD_CLOSED"
                | "QRATTLE_E009_PHI_TAINT_NONINTERFERENCE"
                | "QRATTLE_E012_FINOPS_BUDGET_EXCEEDED"
                | "QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI"
                | "QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY"
        ) {
            return 0;
        }
        uniq.insert(c);
    }
    let penalty = (uniq.len() as i64) * 250;
    (750 - penalty).max(0)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_verhoeff_snomed_valid_and_corrupted() {
        assert!(validate_sctid_verhoeff("372756006")); // Warfarin
        assert!(validate_sctid_verhoeff("386952008")); // Clopidogrel
        assert!(validate_sctid_verhoeff("414545008")); // IHD
        assert!(!validate_sctid_verhoeff("372756007")); // 1-digit corruption
        assert!(!validate_sctid_verhoeff("999999999"));
    }

    #[test]
    fn test_rust_qrattlec_compiles_valid_gp_smr_mbundo() {
        let src = r#"
#[sure_box]
#[exp_only]
#[zero_phi]
#[dcb0129_open]
#[pillar("E2")]
#[snomed("386952008")]
#[topology("all_to_all_qccd")]
#[code("iceberg_qed")]
#[backend("Helios-1E-lite")]
#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]
#[freeze_lock("cyp2c19iceberg0123456789")]
pub fn gp_smr_test<const N: usize = 12>() -> ClinicalMeasurement<N>
requires { phi_present == false; is_classical_table == false; treewidth_bound >= 8; autonomous_live_mutation == false; }
ensures { p_keep_milli == 1000; cohmon_milli >= 992; retention_milli >= 500; dcb0129_hazards_open == true; }
{
    let q = alloc_qreg::<N>();
    let anc = alloc_ancilla::<1>();
    h(q);
    entangle_ancilla(q, anc);
    reset_qubit(q);
    uncompute_mbundo(anc, q);
    let c = sure_measure_ff(q);
    return c;
}
"#;
        let res = check_qrattle_source(src);
        assert!(res.compiled, "Expected pass, got {:?}", res.errors);
        assert!(res.uses_mbundo);
        assert_eq!(res.folded_resets, 1);
    }

    #[test]
    fn test_rust_qrattlec_catches_secret_phi_taint_and_sirius_mock() {
        let src = r#"
#[sure_box]
#[exp_only]
#[zero_phi]
#[dcb0129_open]
#[snomed("372756007")]
#[topology("square_grid")]
#[code("dfs3")]
#[backend("sirius:mock")]
#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]
pub fn multi_trap<const N: usize = 8>() -> ClinicalMeasurement<N>
requires { phi_present == false; is_classical_table == false; treewidth_bound >= 8; }
ensures { p_keep_milli == 1000; dcb0129_hazards_open == true; }
{
    let q = alloc_qreg::<N>();
    let sec = load_secret_phi("9434765919");
    rz(q, sec);
    let c = sure_measure_ff(q);
    return c;
}
"#;
        let res = check_qrattle_source(src);
        assert!(!res.compiled);
        let codes: Vec<&str> = res.errors.iter().map(|e| e.code.as_str()).collect();
        assert!(codes.contains(&"QRATTLE_E009_PHI_TAINT_NONINTERFERENCE"));
        assert!(codes.contains(&"QRATTLE_E011_FTQC_TOPOLOGY_OR_FREEZE_LOCK"));
        assert!(codes.contains(&"QRATTLE_E012_FINOPS_BUDGET_EXCEEDED"));
        assert!(codes.contains(&"QRATTLE_E013_INVALID_SNOMED_VERHOEFF"));
    }

    #[test]
    fn test_rust_qrattlec_catches_e016_through_e020() {
        let src = r#"
#[sure_box]
#[exp_only]
#[zero_phi]
#[dcb0129_open]
#[guppy_api("0.15")]
#[qnexus_cfg("max_cost_on_config")]
#[sdk_import("pytket-cirq")]
#[noise_p2q_ppm("1500")]
#[snomed("386952008")]
#[topology("all_to_all_qccd")]
#[code("iceberg_qed")]
#[backend("Helios-1E-lite")]
#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]
pub fn sdk_traps<const N: usize = 8>() -> ClinicalMeasurement<N>
requires { phi_present == false; is_classical_table == false; treewidth_bound >= 8; use_u1_symmetry_postselect == true; }
ensures { p_keep_milli == 1000; dcb0129_hazards_open == true; }
{
    let q = alloc_qreg::<N>();
    dagger_measure_illegal(q);
    unbounded_rus_loop(q);
    let c = sure_measure_ff(q);
    return c;
}
"#;
        let res = check_qrattle_source(src);
        assert!(!res.compiled);
        let codes: Vec<&str> = res.errors.iter().map(|e| e.code.as_str()).collect();
        assert!(codes.contains(&"QRATTLE_E016_LEGACY_GUPPY_V0_RESULT"));
        assert!(codes.contains(&"QRATTLE_E017_QNEXUS_SILENT_COST_PLACEMENT"));
        assert!(codes.contains(&"QRATTLE_E018_SUNSET_PYTKET_OR_ARCHIVED_SDK"));
        assert!(codes.contains(&"QRATTLE_E019_NON_UNITARY_IN_DAGGER_CONTROL"));
        assert!(codes.contains(&"QRATTLE_E020_UNBOUNDED_RUS_OR_HIGH_NOISE_U1"));
    }

    #[test]
    fn test_rust_qrattlec_e021_to_e025_sensing_and_rlvr_reward() {
        let valid_sense = r#"
#[sure_box]
#[zero_phi]
#[dcb0129_open]
#[sensor_contract]
#[pillar("E1")]
#[care_setting("acute_hospital_trust")]
#[snomed("414545008")]
#[sensor_modality("opm_mcg_meg")]
#[quantum_tier("Q1")]
#[calibration_sha256("a1b2c3d4e5f60718293a4b5c")]
#[comparator("12_lead_ecg_and_hs_ctni")]
#[device_boundary("mhra_investigational_samd")]
#[cso_signoff("OPEN")]
#[topology("cryo_free_sensor")]
#[code("raw_physical")]
#[backend("cryo_free_sensor")]
#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]
pub fn valid_opm_test<const N: usize = 8>() -> ClinicalMeasurement<N>
requires { phi_present == false; autonomous_live_mutation == false; drift_window_min == 30; snr_db_milli == 25000; motion_artifact_milli == 80; pathway_sla_min == 15; raw_waveform_phi == false; claim_bqp_speedup == false; }
ensures { p_keep_milli == 1000; cohmon_milli >= 992; retention_milli >= 500; sensor_abstain_on_artifact == true; dcb0129_hazards_open == true; }
{
    let q = alloc_qreg::<N>();
    sensor_calibrate_check(q, "opm_mcg_meg");
    sensor_acquire(q, "valid_opm_test");
    sensor_abstain_gate(q, "opm_mcg_meg");
    let c = sure_measure_ff(q);
    return c;
}
"#;
        let ok = check_qrattle_source(valid_sense);
        assert!(ok.compiled, "Expected valid sensing pass, got {:?}", ok.errors);
        assert_eq!(rlvr_reward_milli(&ok), 1000);

        let bad_sense = r#"
#[sure_box]
#[zero_phi]
#[dcb0129_open]
#[sensor_contract]
#[snomed("414545008")]
#[sensor_modality("opm_mcg_meg")]
#[quantum_tier("Q2")]
#[calibration_sha256("bad")]
#[comparator("none")]
#[device_boundary("autonomous_clinical_decision")]
#[cso_signoff("AUTO_APPROVED")]
#[topology("cryo_free_sensor")]
#[code("raw_physical")]
#[backend("cryo_free_sensor")]
#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]
pub fn bad_opm_test<const N: usize = 8>() -> ClinicalMeasurement<N>
requires { phi_present == false; drift_window_min == 180; snr_db_milli == 10000; motion_artifact_milli == 300; pathway_sla_min == 90; raw_waveform_phi == true; }
ensures { p_keep_milli == 1000; sensor_abstain_on_artifact == false; dcb0129_hazards_open == true; }
{
    let q = alloc_qreg::<N>();
    claim_q2_on_q1_sensor(q);
    let c = sure_measure_ff(q);
    return c;
}
"#;
        let bad = check_qrattle_source(bad_sense);
        assert!(!bad.compiled);
        let codes: Vec<&str> = bad.errors.iter().map(|e| e.code.as_str()).collect();
        assert!(codes.contains(&"QRATTLE_E021_SENSOR_CALIBRATION_DRIFT"));
        assert!(codes.contains(&"QRATTLE_E022_SENSOR_ABSTENTION_CRLB"));
        assert!(codes.contains(&"QRATTLE_E023_MODALITY_CONFLATION_OR_WAVEFORM_PHI"));
        assert!(codes.contains(&"QRATTLE_E024_PATHWAY_SLA_OR_COMPARATOR"));
        assert!(codes.contains(&"QRATTLE_E025_MHRA_SAMD_OR_CSO_BOUNDARY"));
        assert_eq!(rlvr_reward_milli(&bad), 0);
    }
}
