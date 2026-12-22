//! Minimal zero-dependency CLI bridge for `clinical-quantum-core` invoked by Python parity tests.
use clinical_quantum_core::{
    check_finops_gate, check_qrattle_and_dcb0129_contract, check_topology_guard,
    scan_zero_phi_violations, split_homogeneous_batches,
};
use std::env;

fn esc(s: &str) -> String {
    s.replace('\\', "\\\\").replace('"', "\\\"")
}

fn main() {
    let args: Vec<String> = env::args().collect();
    if args.len() < 2 {
        eprintln!("Usage: clinical-quantum-core-cli <self-check|preflight ...>");
        std::process::exit(2);
    }
    match args[1].as_str() {
        "self-check" => {
            let phi_bad = !scan_zero_phi_violations("Patient 943 476 5919").is_empty();
            let phi_ok = scan_zero_phi_violations("RCSB 3INM CYP450 Compound I").is_empty();
            let (sirius_ok, _) = check_finops_gate("IQM", "sirius:mock", 67, false, 0, 0);
            let (emerald_ok, _) = check_finops_gate("IQM", "emerald:mock", 0, false, 0, 0);
            let (dfs3_sq, _) = check_topology_guard("square_grid", "DFS-3");
            let (dfs2_sq, _) = check_topology_guard("square_grid", "DFS-2");
            let (dfs3_ion, _) = check_topology_guard("all_to_all", "DFS-3");
            let batches = split_homogeneous_batches(&[
                ("c1".into(), "schema_a".into()),
                ("c2".into(), "schema_b".into()),
                ("c3".into(), "schema_a".into()),
            ]);
            let (qr_ok, _) = check_qrattle_and_dcb0129_contract(false, false, true, 500, false);
            let (qr_mut_ok, _) = check_qrattle_and_dcb0129_contract(false, false, true, 500, true);
            let all_pass = phi_bad
                && phi_ok
                && !sirius_ok
                && emerald_ok
                && !dfs3_sq
                && dfs2_sq
                && dfs3_ion
                && batches.len() == 2
                && qr_ok
                && !qr_mut_ok;
            println!(
                "{{\"crate\":\"clinical-quantum-core\",\"version\":\"0.1.0\",\"all_checks_passed\":{},\"homogeneous_batches\":{},\"phi_blocked\":{},\"sirius_mock_blocked\":{},\"dfs3_planar_blocked\":{},\"mutating_qec_blocked\":{}}}",
                all_pass,
                batches.len(),
                phi_bad,
                !sirius_ok,
                !dfs3_sq,
                !qr_mut_ok
            );
            if !all_pass {
                std::process::exit(1);
            }
        }
        "preflight" => {
            // Args: vendor backend payg_centi allow_paid topology encoding phi_present is_tbl dcb_open ret_milli live_mut text
            if args.len() < 14 {
                eprintln!("preflight requires 12 parameters");
                std::process::exit(2);
            }
            let vendor = &args[2];
            let backend = &args[3];
            let payg: u32 = args[4].parse().unwrap_or(999);
            let allow_paid = args[5] == "1";
            let topology = &args[6];
            let encoding = &args[7];
            let phi_flag = args[8] == "1";
            let is_tbl = args[9] == "1";
            let dcb_open = args[10] == "1";
            let ret_milli: u32 = args[11].parse().unwrap_or(0);
            let live_mut = args[12] == "1";
            let text = &args[13];

            let phi_v = scan_zero_phi_violations(text);
            let (fin_ok, fin_r) = check_finops_gate(vendor, backend, payg, allow_paid, 0, 0);
            let (top_ok, top_msg) = check_topology_guard(topology, encoding);
            let (qr_ok, qr_r) = check_qrattle_and_dcb0129_contract(
                phi_flag || !phi_v.is_empty(),
                is_tbl,
                dcb_open,
                ret_milli,
                live_mut,
            );
            let allowed = phi_v.is_empty() && fin_ok && top_ok && qr_ok;
            let mut all_r: Vec<String> = Vec::new();
            all_r.extend(phi_v);
            all_r.extend(fin_r);
            if !top_ok {
                all_r.push(top_msg);
            }
            all_r.extend(qr_r);
            let reasons_json: Vec<String> = all_r.iter().map(|s| format!("\"{}\"", esc(s))).collect();
            println!(
                "{{\"allowed\":{},\"finops_ok\":{},\"topology_ok\":{},\"qrattle_ok\":{},\"reasons\":[{}]}}",
                allowed,
                fin_ok,
                top_ok,
                qr_ok,
                reasons_json.join(",")
            );
        }
        other => {
            eprintln!("Unknown subcommand: {}", other);
            std::process::exit(2);
        }
    }
}
