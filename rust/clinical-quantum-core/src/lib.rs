//! OpenMedQ-MW Rust Safety, Zero-PHI, FinOps, Topology & Batch-Splitter Kernel (`openmedq-core`).
//!
//! Zero external crates (`std` only) for deterministic, air-gapped NHS compilation and easy
//! future PyO3 / WASM binding without supply-chain bloat. Mirrors `openmedq.middleware` 1:1.

use std::collections::BTreeMap;

pub mod qrattle;

/// Verifies an NHS 10-digit number using the official Modulus-11 check digit.
pub fn is_valid_nhs_number_mod11(digits: &str) -> bool {
    if digits.len() != 10 || !digits.bytes().all(|b| b.is_ascii_digit()) {
        return false;
    }
    let bytes = digits.as_bytes();
    let mut sum: u32 = 0;
    for i in 0..9 {
        let d = (bytes[i] - b'0') as u32;
        sum += d * (10 - i as u32);
    }
    let rem = sum % 11;
    let check = match 11 - rem {
        11 => 0,
        10 => return false,
        v => v,
    };
    check == (bytes[9] - b'0') as u32
}

fn is_uk_postcode_inward(s: &str) -> bool {
    let b = s.as_bytes();
    if b.len() != 3 || !b[0].is_ascii_digit() {
        return false;
    }
    let ok_inward_letter = |c: u8| {
        c.is_ascii_uppercase() && !matches!(c, b'C' | b'I' | b'K' | b'M' | b'O' | b'V')
    };
    ok_inward_letter(b[1]) && ok_inward_letter(b[2])
}

fn is_uk_postcode_outward(s: &str) -> bool {
    let b = s.as_bytes();
    if b.len() < 2 || b.len() > 4 {
        return false;
    }
    let ok_first = |c: u8| c.is_ascii_uppercase() && !matches!(c, b'Q' | b'V' | b'X');
    let ok_second = |c: u8| c.is_ascii_uppercase() && !matches!(c, b'I' | b'J' | b'Z');
    match b.len() {
        2 => ok_first(b[0]) && b[1].is_ascii_digit(),
        3 => {
            (ok_first(b[0]) && b[1].is_ascii_digit() && (b[2].is_ascii_digit() || b[2].is_ascii_uppercase()))
                || (ok_first(b[0]) && ok_second(b[1]) && b[2].is_ascii_digit())
        }
        4 => {
            ok_first(b[0])
                && ok_second(b[1])
                && b[2].is_ascii_digit()
                && (b[3].is_ascii_digit() || b[3].is_ascii_uppercase())
        }
        _ => false,
    }
}

fn contains_uk_postcode(text: &str) -> bool {
    let tokens: Vec<&str> = text
        .split(|c: char| !(c.is_ascii_alphanumeric()))
        .filter(|t| !t.is_empty())
        .collect();
    for (idx, tok) in tokens.iter().enumerate() {
        // Spaceless UK postcode (e.g. EC1A1BB, SW1A2AA, GIR0AA)
        if *tok == "GIR0AA" {
            return true;
        }
        if tok.len() >= 5 && tok.len() <= 7 {
            let split_at = tok.len() - 3;
            if is_uk_postcode_outward(&tok[..split_at]) && is_uk_postcode_inward(&tok[split_at..]) {
                return true;
            }
        }
        // Spaced UK postcode across two adjacent tokens (e.g. SW1A 2AA, GIR 0AA)
        if idx + 1 < tokens.len() {
            let nxt = tokens[idx + 1];
            if (*tok == "GIR" && nxt == "0AA")
                || (is_uk_postcode_outward(tok) && is_uk_postcode_inward(nxt))
            {
                return true;
            }
        }
    }
    false
}

/// Zero-PHI heuristic scanner (H-MEDQ-05): detects valid 10-digit NHS numbers (incl. dot & Unicode
/// obfuscated forms), UK postcodes (spaced & spaceless), personal emails, and labeled PHI markers.
pub fn scan_zero_phi_violations(text: &str) -> Vec<String> {
    let mut violations = Vec::new();
    let normalized: String = text
        .chars()
        .filter(|c| !matches!(c, '\u{200b}' | '\u{200c}' | '\u{200d}' | '\u{2060}' | '\u{feff}' | '\u{00ad}'))
        .map(|c| if c == '\u{00a0}' { ' ' } else { c })
        .collect();

    // 1. Check contiguous or space/hyphen/dot-separated 10-digit NHS numbers (Mod-11 validated)
    let mut digit_buf = String::new();
    for ch in normalized.chars() {
        if ch.is_ascii_digit() {
            digit_buf.push(ch);
            if digit_buf.len() == 10 {
                if is_valid_nhs_number_mod11(&digit_buf) {
                    violations.push("H-MEDQ-05: Valid 10-digit NHS Number (Mod-11) detected".to_string());
                    break;
                }
                digit_buf.remove(0);
            }
        } else if ch != ' ' && ch != '-' && ch != '.' {
            digit_buf.clear();
        }
    }

    // 2. Check UK residential postcode (spaced & spaceless)
    if contains_uk_postcode(&normalized) {
        violations.push("H-MEDQ-05: UK residential postcode pattern detected".to_string());
    }

    // 3. Check email pattern
    for tok in normalized.split_whitespace() {
        if let Some(at_pos) = tok.find('@') {
            if at_pos > 0 && tok[at_pos + 1..].contains('.') && !tok.contains("example.org") {
                violations.push("H-MEDQ-05: Personal email identifier detected".to_string());
                break;
            }
        }
    }

    // 4. Check explicit PHI markers
    let lower = normalized.to_ascii_lowercase();
    for marker in [
        "nhs number:",
        "patient_name",
        "date_of_birth",
        "dob:",
        "mrn:",
        "mrn_id",
        "hospital no:",
        "hospital number:",
        "chi:",
    ] {
        if lower.contains(marker) {
            violations.push(format!("H-MEDQ-05: Explicit PHI marker '{}' detected", marker));
        }
    }

    violations
}

/// Hard FinOps Gate: enforces $0.00 / 0.00 HQC / 0.00 cr locks unless explicitly authorized,
/// and specifically blocks IQM `sirius:mock` (0.67 cr/s non-zero rate trap!).
pub fn check_finops_gate(
    vendor: &str,
    backend: &str,
    payg_centi_rate: u32,
    allow_paid: bool,
    est_hqc_milli: u64,
    max_hqc_milli: u64,
) -> (bool, Vec<String>) {
    let mut reasons = Vec::new();
    let v_low = vendor.trim().to_ascii_lowercase();
    let b_low = backend.trim().to_ascii_lowercase();

    if b_low == "sirius:mock" && !allow_paid {
        reasons.push("FINOPS-BLOCK: IQM sirius:mock bills 0.67 cr/s (NOT free) under allow_paid=false".to_string());
    }
    if !allow_paid && payg_centi_rate > 0 {
        reasons.push(format!(
            "FINOPS-BLOCK: Backend '{}' ({}) has non-zero rate {:.2}/s while allow_paid=false",
            backend,
            vendor,
            (payg_centi_rate as f64) / 100.0
        ));
    }
    if v_low.contains("iqm") && !allow_paid && b_low != "emerald:mock" && b_low != "garnet:mock" && b_low != "local_sim" {
        reasons.push(format!("FINOPS-BLOCK: IQM backend '{}' blocked under 0.00 cr lock", backend));
    }
    if !allow_paid && est_hqc_milli > max_hqc_milli {
        reasons.push(format!(
            "FINOPS-BLOCK: Estimated HQC {:.2} exceeds Trust budget cap {:.2}",
            (est_hqc_milli as f64) / 1000.0,
            (max_hqc_milli as f64) / 1000.0
        ));
    }
    (reasons.is_empty(), reasons)
}

/// Topology Guard: blocks DFS-3 on planar superconducting lattices (heavy_hex, square_grid)
/// where SWAP walls caused 6.3x-8.8x TVD degradation, while allowing 0-SWAP DFS-2 on Emerald 2x3
/// and all-to-all trapped-ion QPUs.
pub fn check_topology_guard(topology: &str, encoding: &str) -> (bool, String) {
    let top = topology.trim().to_ascii_lowercase();
    let enc = encoding.trim().to_ascii_lowercase();

    if enc == "dfs-3" && (top == "heavy_hex" || top == "square_grid") {
        return (
            false,
            format!(
                "TOPOLOGY-BLOCK: DFS-3 blocked on planar '{}' (6.3x-8.8x SWAP TVD cliff); route to all_to_all ion or downgrade to 0-SWAP DFS-2 on 2x3 square_grid",
                topology
            ),
        );
    }
    if enc == "dfs-2" && top == "heavy_hex" {
        return (
            false,
            "TOPOLOGY-BLOCK: DFS-2 requires 4-cycles absent on heavy_hex; route to square_grid (Emerald 2x3) or all_to_all ion".to_string(),
        );
    }
    (true, format!("TOPOLOGY-OK: '{}' verified compatible with '{}'", encoding, topology))
}

/// HAZ-IQM-BATCH-001 Automatic Homogeneous Measurement-Key Batch Splitter.
/// Groups circuit labels by their canonical sorted measurement-key schema so heterogeneous
/// schemas are NEVER mixed in one live IQM heralding batch (preventing the 4.15x billing cliff).
pub fn split_homogeneous_batches(circuits: &[(String, String)]) -> Vec<(String, Vec<String>)> {
    let mut grouped: BTreeMap<String, Vec<String>> = BTreeMap::new();
    for (label, schema) in circuits {
        grouped.entry(schema.clone()).or_default().push(label.clone());
    }
    grouped.into_iter().collect()
}

/// Q-Rattle v6 + AI4QuantumDCB0129Policy Compile-Time Clinical Contract Gate.
pub fn check_qrattle_and_dcb0129_contract(
    phi_present: bool,
    is_classical_table: bool,
    dcb0129_hazards_open: bool,
    retention_milli: u32,
    autonomous_live_mutation: bool,
) -> (bool, Vec<String>) {
    let mut reasons = Vec::new();
    if phi_present {
        reasons.push("QRATTLE-FAIL-06: #[zero_phi] violated (phi_present=true)".to_string());
    }
    if is_classical_table {
        reasons.push("QRATTLE-FAIL-04: SafeCQ P09 rejects classical tabular EHR/SDoH QML to Wire.C".to_string());
    }
    if !dcb0129_hazards_open {
        reasons.push("QRATTLE-FAIL-08: #[dcb0129_open] violated (all 6/6 NHS DCB0129 hazards must remain OPEN)".to_string());
    }
    if retention_milli < 250 {
        reasons.push(format!(
            "DCB0129-H-MEDQ-04: Retention {} milli (< 250 milli / 25% clinical floor) blocked",
            retention_milli
        ));
    }
    if autonomous_live_mutation {
        reasons.push("AI4Q-FREEZE-LOCK: Live autonomous QEC/decoder mutation blocked under DCB0129".to_string());
    }
    (reasons.is_empty(), reasons)
}

/// Q-Rattle 2.1 SDK, Guppy 1.3, qnexus 0.52, Reversible Functor & U(1) Noise Guard (E016-E020).
pub fn check_qrattle_v21_sdk_and_guppy_guards(
    legacy_guppy_v0_result: bool,
    qnexus_misplaced_cost_cfg: bool,
    sdk_import: &str,
    non_unitary_in_dagger: bool,
    unbounded_rus_loop: bool,
    u1_postselect_p2q_ppm: u32,
) -> (bool, Vec<String>) {
    let mut reasons = Vec::new();
    if legacy_guppy_v0_result {
        reasons.push("QRATTLE_E016: Legacy Guppy v0.x result() rejected; require Guppy 1.3 output(tag, measure(q).read())".to_string());
    }
    if qnexus_misplaced_cost_cfg {
        reasons.push("QRATTLE_E017: qnexus 0.52 silent trap (max_cost/n_qubits on config ignored); move to qnx.execute(...)".to_string());
    }
    let low_sdk = sdk_import.to_ascii_lowercase();
    for bad in [
        "pytket-cirq", "pytket-pennylane", "pytket-pyzx", "pytket-stim",
        "pytket-qujax", "pytket-azure", "pytket-projectq", "pytket-dqc",
        "pytket-pyquil", "pytket-pysimplex", "strawberryfields", "torchquantum",
    ] {
        if low_sdk.contains(bad) {
            reasons.push(format!("QRATTLE_E018: Sunset/archived SDK '{}' quarantined", bad));
            break;
        }
    }
    if non_unitary_in_dagger {
        reasons.push("QRATTLE_E019: Non-unitary measurement/reset forbidden inside dagger/control".to_string());
    }
    if unbounded_rus_loop || u1_postselect_p2q_ppm >= 1000 {
        reasons.push("QRATTLE_E020: Unbounded RUS loop or high-noise U(1) post-selection (p_2q >= 1e-3) blocked".to_string());
    }
    (reasons.is_empty(), reasons)
}

/// Dec 2026 Archived / Dead Quantum SDK Quarantine (IU QAILab 59-page directory).
pub fn scan_archived_sdk_quarantine(text: &str) -> Vec<String> {
    let low = text.to_ascii_lowercase();
    let mut hits = Vec::new();
    for (token, label) in [
        ("strawberry fields", "Xanadu Strawberry Fields (archived Jan 2026)"),
        ("strawberryfields", "Xanadu Strawberry Fields (archived Jan 2026)"),
        ("mr mustard", "Xanadu Mr Mustard (archived)"),
        ("mrmustard", "Xanadu Mr Mustard (archived)"),
        ("qadence", "Pasqal Qadence (unmaintained)"),
        ("paddle quantum", "Paddle Quantum (no commits since 2023)"),
        ("torchquantum", "TorchQuantum (broken PyPI import)"),
        ("projectq", "ProjectQ (no release in >4 yrs)"),
        ("intel quantum sdk", "Intel Quantum SDK (stale Nov 2024)"),
        ("eclipse xacc", "Eclipse XACC (dormant since 2024)"),
        ("qristal", "Qristal (dormant upstream)"),
    ] {
        if low.contains(token) {
            hits.push(format!("SDK-HYGIENE-BLOCK: {}", label));
        }
    }
    hits
}

/// Strict Monotonic Veto-Only Optional Jev Policy (mirrors Lean 4 `applyJevVetoOnly`).
/// Optional Jev can ONLY tighten/veto or abstain; it can NEVER relax a deterministic block.
pub fn combine_deterministic_and_jev_veto(det_allowed: bool, jev_veto_triggered: bool) -> bool {
    det_allowed && !jev_veto_triggered
}

/// QDMI / openQSE-aligned C-ABI pre-flight safety gate (`0` = ALLOW, non-zero = BLOCK bitmask).
/// Bit 0 (1): PHI; Bit 1 (2): Classical Table QML; Bit 2 (4): DCB0129 closed; Bit 3 (8): Live QEC mutation;
/// Bit 4 (16): FinOps/sirius:mock; Bit 5 (32): Retention < 25%; Bit 6 (64): Archived SDK; Bit 7 (128): QCEC mismatch;
/// Bit 8 (256): Optional Jev Veto/Abstain.
#[no_mangle]
pub extern "C" fn openmedq_qdmi_preflight_gate(
    phi_present: u8,
    is_classical_table: u8,
    dcb0129_hazards_open: u8,
    autonomous_live_mutation: u8,
    allow_paid: u8,
    payg_centi_rate: u32,
    retention_milli: u32,
    archived_sdk_detected: u8,
    circuit_equivalent: u8,
    jev_veto_triggered: u8,
) -> i32 {
    let mut mask: i32 = 0;
    if phi_present != 0 { mask |= 1; }
    if is_classical_table != 0 { mask |= 2; }
    if dcb0129_hazards_open == 0 { mask |= 4; }
    if autonomous_live_mutation != 0 { mask |= 8; }
    if allow_paid == 0 && payg_centi_rate > 0 { mask |= 16; }
    if retention_milli < 250 { mask |= 32; }
    if archived_sdk_detected != 0 { mask |= 64; }
    if circuit_equivalent == 0 { mask |= 128; }
    if jev_veto_triggered != 0 { mask |= 256; }
    mask
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_nhs_mod11_and_zero_phi() {
        assert!(is_valid_nhs_number_mod11("9434765919"));
        assert!(!is_valid_nhs_number_mod11("9434765918"));
        assert!(!scan_zero_phi_violations("Evaluate patient 943 476 5919").is_empty());
        assert!(!scan_zero_phi_violations("Evaluate patient 943.476.5919").is_empty());
        assert!(!scan_zero_phi_violations("Evaluate patient 943\u{200b}476\u{200b}5919").is_empty());
        assert!(!scan_zero_phi_violations("Address EC1A1BB London").is_empty());
        assert!(!scan_zero_phi_violations("Address SW1A 2AA London").is_empty());
        assert!(!scan_zero_phi_violations("DOB: 14/03/1958 MRN: 8472910").is_empty());
        assert!(scan_zero_phi_violations("RCSB PDB 7P0O 3INM CYP2C19 SLCO1B1 CISD1 [2Fe-2S] E022").is_empty());
    }

    #[test]
    fn test_finops_blocks_sirius_mock_and_paid() {
        let (ok, reasons) = check_finops_gate("IQM", "sirius:mock", 67, false, 0, 0);
        assert!(!ok && !reasons.is_empty());
        let (ok_free, _) = check_finops_gate("IQM", "emerald:mock", 0, false, 0, 0);
        assert!(ok_free);
    }

    #[test]
    fn test_topology_guard_dfs3_and_dfs2() {
        assert!(!check_topology_guard("heavy_hex", "DFS-3").0);
        assert!(!check_topology_guard("square_grid", "DFS-3").0);
        assert!(check_topology_guard("square_grid", "DFS-2").0);
        assert!(check_topology_guard("all_to_all", "DFS-3").0);
    }

    #[test]
    fn test_haz_iqm_batch_001_homogeneous_split() {
        let input = vec![
            ("par_Z_r2".to_string(), "r0_a0..7+r1_anc+data".to_string()),
            ("noreset_Z_r2".to_string(), "r0_anc+r1_anc+data".to_string()),
            ("par_X_r2".to_string(), "r0_a0..7+r1_anc+data".to_string()),
        ];
        let batches = split_homogeneous_batches(&input);
        assert_eq!(batches.len(), 2);
        let total: usize = batches.iter().map(|(_, v)| v.len()).sum();
        assert_eq!(total, 3);
    }

    #[test]
    fn test_qrattle_and_dcb0129_contract() {
        assert!(check_qrattle_and_dcb0129_contract(false, false, true, 500, false).0);
        assert!(!check_qrattle_and_dcb0129_contract(true, false, true, 500, false).0);
        assert!(!check_qrattle_and_dcb0129_contract(false, true, true, 500, false).0);
        assert!(!check_qrattle_and_dcb0129_contract(false, false, false, 500, false).0);
        assert!(!check_qrattle_and_dcb0129_contract(false, false, true, 100, false).0);
        assert!(!check_qrattle_and_dcb0129_contract(false, false, true, 500, true).0);
    }

    #[test]
    fn test_archived_sdk_quarantine() {
        assert!(!scan_archived_sdk_quarantine("Uses Xanadu Strawberry Fields and TorchQuantum").is_empty());
        assert!(scan_archived_sdk_quarantine("Uses Guppy 1.3, MQT QCEC 3.12, and Pasqal Pulser").is_empty());
    }

    #[test]
    fn test_monotonic_jev_veto_only_policy() {
        assert!(!combine_deterministic_and_jev_veto(false, false));
        assert!(!combine_deterministic_and_jev_veto(false, true));
        assert!(!combine_deterministic_and_jev_veto(true, true));
        assert!(combine_deterministic_and_jev_veto(true, false));
    }

    #[test]
    fn test_qdmi_c_abi_preflight_gate() {
        assert_eq!(openmedq_qdmi_preflight_gate(0, 0, 1, 0, 0, 0, 500, 0, 1, 0), 0);
        assert_eq!(openmedq_qdmi_preflight_gate(0, 0, 1, 0, 0, 0, 500, 1, 1, 0), 64);
        assert_eq!(openmedq_qdmi_preflight_gate(0, 0, 1, 0, 0, 0, 500, 0, 0, 0), 128);
        assert_eq!(openmedq_qdmi_preflight_gate(1, 0, 1, 0, 0, 0, 500, 0, 1, 0), 1);
    }

    #[test]
    fn test_qrattle_v21_guppy13_qnexus_and_u1_guards() {
        assert!(check_qrattle_v21_sdk_and_guppy_guards(false, false, "guppylang", false, false, 300).0);
        assert!(!check_qrattle_v21_sdk_and_guppy_guards(true, false, "guppylang", false, false, 300).0);
        assert!(!check_qrattle_v21_sdk_and_guppy_guards(false, true, "guppylang", false, false, 300).0);
        assert!(!check_qrattle_v21_sdk_and_guppy_guards(false, false, "pytket-cirq", false, false, 300).0);
        assert!(!check_qrattle_v21_sdk_and_guppy_guards(false, false, "guppylang", true, false, 300).0);
        assert!(!check_qrattle_v21_sdk_and_guppy_guards(false, false, "guppylang", false, false, 1500).0);
    }

    #[test]
    fn test_qrattle_v21_unbounded_rus_guard() {
        let (ok, reasons) = check_qrattle_v21_sdk_and_guppy_guards(false, false, "qiskit", false, true, 200);
        assert!(!ok);
        assert!(reasons.iter().any(|r| r.contains("QRATTLE_E020")));
    }
}
