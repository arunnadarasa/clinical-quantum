//! Standalone Zero-Dependency Native Rust `qrattlec` Compiler & Microsecond Batch Benchmarker.
//!
//! Usage:
//!   qrattlec <file.qrattle>       — Check one .qrattle kernel (JSON output; exit 0 pass / 1 reject)
//!   qrattlec --bench-dir <dir>    — Preload all *.qrattle files into RAM, run pure in-process
//!                                   compilation timed via Instant (zero spawn overhead), emit JSON.

use clinical_quantum_core::qrattle::{check_qrattle_source, QRattleRustCheckResult};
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
    format!(
        "{{\"file\":\"{}\",\"kernel_name\":\"{}\",\"compiled\":{},\"uses_mbundo\":{},\"folded_resets\":{},\"error_codes\":[{}]}}",
        esc(file_name),
        esc(&r.kernel_name),
        r.compiled,
        r.uses_mbundo,
        r.folded_resets,
        codes.join(",")
    )
}

fn main() {
    let args: Vec<String> = env::args().collect();
    if args.len() < 2 {
        eprintln!("Usage: qrattlec <file.qrattle> | qrattlec --bench-dir <dir>");
        std::process::exit(2);
    }

    if args[1] == "--bench-dir" {
        if args.len() < 3 {
            eprintln!("--bench-dir requires a directory path");
            std::process::exit(2);
        }
        let dir = PathBuf::from(&args[2]);
        let mut paths: Vec<PathBuf> = fs::read_dir(&dir)
            .expect("Failed to read bench directory")
            .filter_map(|e| e.ok().map(|x| x.path()))
            .filter(|p| p.extension().and_then(|s| s.to_str()) == Some("qrattle"))
            .collect();
        paths.sort();

        // Preload sources into RAM so timing measures pure compiler execution, not disk I/O
        let loaded: Vec<(String, String)> = paths
            .iter()
            .map(|p| {
                let fname = p.file_name().unwrap().to_string_lossy().to_string();
                let src = fs::read_to_string(p).expect("Failed to read .qrattle file");
                (fname, src)
            })
            .collect();

        // Warm-up pass
        for (_, src) in &loaded {
            let _ = check_qrattle_source(src);
        }

        // Timed batch pass (5 iterations for stable microsecond measurement)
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
            "{{\"compiler\":\"qrattlec-rust-std\",\"version\":\"0.2.0\",\"task_count\":{},\"batch_us\":{:.2},\"mean_us_per_kernel\":{:.2},\"results\":[{}]}}",
            loaded.len(),
            batch_us,
            mean_us,
            items.join(",")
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
        "{{\"compiler\":\"qrattlec-rust-std\",\"elapsed_us\":{:.2},\"result\":{}}}",
        us,
        result_to_json(&fname, &res)
    );
    if !res.compiled {
        std::process::exit(1);
    }
}
