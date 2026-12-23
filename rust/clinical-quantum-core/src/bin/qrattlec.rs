//! Standalone Zero-Dependency Native Rust `qrattlec` Compiler, Microsecond Benchmarker & RLVR Oracle.
//!
//! Usage:
//!   qrattlec <file.qrattle>                      — Check one .qrattle kernel (JSON; exit 0 pass / 1 reject)
//!   qrattlec --bench-dir <dir>                   — Preload all *.qrattle into RAM, timed batch parity check
//!   qrattlec --rlvr-dir <dir> [repeats]          — High-throughput RLVR verifiable reward benchmark across
//!                                                  all *.qrattle files x repeats (default 10 = 1,250 rollouts)

use clinical_quantum_core::qrattle::{check_qrattle_source, rlvr_reward_milli, QRattleRustCheckResult};
use std::env;
use std::fs;
use std::path::PathBuf;
use std::time::Instant;

fn esc(s: &str) -> String {
    s.replace('\\', "\\\\")
        .replace('"', "\\\"")
        .replace('\n', "\\n")
        .replace('\r', "")
}

fn result_to_json(file_name: &str, r: &QRattleRustCheckResult) -> String {
    let codes: Vec<String> = r.errors.iter().map(|e| format!("\"{}\"", esc(&e.code))).collect();
    let rew = rlvr_reward_milli(r);
    format!(
        "{{\"file\":\"{}\",\"kernel_name\":\"{}\",\"compiled\":{},\"rlvr_reward_milli\":{},\"uses_mbundo\":{},\"folded_resets\":{},\"error_codes\":[{}]}}",
        esc(file_name),
        esc(&r.kernel_name),
        r.compiled,
        rew,
        r.uses_mbundo,
        r.folded_resets,
        codes.join(",")
    )
}

fn load_qrattle_dir(dir: &PathBuf) -> Vec<(String, String)> {
    let mut paths: Vec<PathBuf> = fs::read_dir(dir)
        .expect("Failed to read directory")
        .filter_map(|e| e.ok().map(|x| x.path()))
        .filter(|p| p.extension().and_then(|s| s.to_str()) == Some("qrattle"))
        .collect();
    paths.sort();
    paths
        .iter()
        .map(|p| {
            let fname = p.file_name().unwrap().to_string_lossy().to_string();
            let src = fs::read_to_string(p).expect("Failed to read .qrattle file");
            (fname, src)
        })
        .collect()
}

fn main() {
    let args: Vec<String> = env::args().collect();
    if args.len() < 2 {
        eprintln!("Usage: qrattlec <file.qrattle> | --bench-dir <dir> | --rlvr-dir <dir> [repeats]");
        std::process::exit(2);
    }

    if args[1] == "--bench-dir" {
        if args.len() < 3 {
            eprintln!("--bench-dir requires a directory path");
            std::process::exit(2);
        }
        let loaded = load_qrattle_dir(&PathBuf::from(&args[2]));
        for (_, src) in &loaded {
            let _ = check_qrattle_source(src);
        }
        let iters: usize = 5;
        let t0 = Instant::now();
        let mut last_results: Vec<QRattleRustCheckResult> = Vec::with_capacity(loaded.len());
        for iter in 0..iters {
            if iter == iters - 1 {
                for (_, src) in &loaded {
                    last_results.push(check_qrattle_source(src));
                }
            } else {
                for (_, src) in &loaded {
                    let _ = check_qrattle_source(src);
                }
            }
        }
        let elapsed_ns = t0.elapsed().as_nanos();
        let batch_us = (elapsed_ns as f64) / (iters as f64 * 1000.0);
        let mean_us = if loaded.is_empty() {
            0.0
        } else {
            batch_us / (loaded.len() as f64)
        };
        let items: Vec<String> = loaded
            .iter()
            .zip(last_results.iter())
            .map(|((fname, _), r)| result_to_json(fname, r))
            .collect();
        println!(
            "{{\"compiler\":\"qrattlec-rust-std\",\"version\":\"0.3.0\",\"task_count\":{},\"batch_us\":{:.2},\"mean_us_per_kernel\":{:.2},\"results\":[{}]}}",
            loaded.len(),
            batch_us,
            mean_us,
            items.join(",")
        );
        return;
    }

    if args[1] == "--rlvr-dir" {
        if args.len() < 3 {
            eprintln!("--rlvr-dir requires a directory path");
            std::process::exit(2);
        }
        let repeats: usize = args.get(3).and_then(|s| s.parse::<usize>().ok()).unwrap_or(10).max(1);
        let loaded = load_qrattle_dir(&PathBuf::from(&args[2]));
        for (_, src) in &loaded {
            let _ = rlvr_reward_milli(&check_qrattle_source(src));
        }
        let t0 = Instant::now();
        let mut total_rollouts: usize = 0;
        let mut perfect_1000: usize = 0;
        let mut hard_zero_vetoes: usize = 0;
        let mut partial_shaped: usize = 0;
        let mut reward_sum: i64 = 0;
        for _ in 0..repeats {
            for (_, src) in &loaded {
                let res = check_qrattle_source(src);
                let rew = rlvr_reward_milli(&res);
                total_rollouts += 1;
                reward_sum += rew;
                if rew == 1000 {
                    perfect_1000 += 1;
                } else if rew == 0 {
                    hard_zero_vetoes += 1;
                } else {
                    partial_shaped += 1;
                }
            }
        }
        let elapsed_secs = t0.elapsed().as_secs_f64().max(1e-9);
        let rollouts_per_sec = (total_rollouts as f64) / elapsed_secs;
        let mean_us = (elapsed_secs * 1_000_000.0) / (total_rollouts.max(1) as f64);
        let mean_reward = (reward_sum as f64) / ((total_rollouts.max(1) as f64) * 1000.0);
        println!(
            "{{\"compiler\":\"qrattlec-rust-std\",\"version\":\"0.3.0\",\"mode\":\"rlvr_verifiable_reward_oracle\",\"unique_kernels\":{},\"repeats\":{},\"total_rollouts\":{},\"elapsed_ms\":{:.3},\"mean_us_per_rollout\":{:.2},\"rollouts_per_sec\":{:.1},\"perfect_1000_count\":{},\"partial_shaped_count\":{},\"hard_zero_safety_vetoes\":{},\"mean_reward\":{:.4}}}",
            loaded.len(),
            repeats,
            total_rollouts,
            elapsed_secs * 1000.0,
            mean_us,
            rollouts_per_sec,
            perfect_1000,
            partial_shaped,
            hard_zero_vetoes,
            mean_reward
        );
        return;
    }

    let path = PathBuf::from(&args[1]);
    let src = match fs::read_to_string(&path) {
        Ok(s) => s,
        Err(e) => {
            eprintln!("Failed to read {}: {}", path.display(), e);
            std::process::exit(2);
        }
    };
    let t0 = Instant::now();
    let res = check_qrattle_source(&src);
    let us = (t0.elapsed().as_nanos() as f64) / 1000.0;
    let fname = path
        .file_name()
        .map(|s| s.to_string_lossy().to_string())
        .unwrap_or_else(|| args[1].clone());
    println!(
        "{{\"compiler\":\"qrattlec-rust-std\",\"version\":\"0.3.0\",\"elapsed_us\":{:.2},\"result\":{}}}",
        us,
        result_to_json(&fname, &res)
    );
    if !res.compiled {
        std::process::exit(1);
    }
}
