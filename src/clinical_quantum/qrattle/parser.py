"""Q-Rattle 2.0 Lexer & Parser (`clinical_quantum.qrattle.parser`).

Parses Rust-inspired dependently & linearly typed `*.qrattle` clinical-quantum kernels with:
  - Flag & parameterized attributes:
      `#[sure_box]`, `#[exp_only]`, `#[zero_phi]`, `#[dcb0129_open]`, `#[vec_postproc]`,
      `#[pillar("E1"|"E2"|"E3"|"E4")]`, `#[pdb("7P0O")]`, `#[snomed("414545008")]`,
      `#[care_setting("gp_practice_pcn")]`, `#[topology("square_grid")]`,
      `#[code("dfs2")]`, `#[backend("emerald:mock")]`, `#[freeze_lock("sha256...")]`,
      `#[assert_gate_g4("1D_MPS")]`, `#[budget(max_hqc=0, max_iqm_cr=0, max_usd=0)]`
  - Signature: `pub fn <name><const N: usize = 12>() -> ClinicalMeasurement<N>`
  - `requires { ... }` and `ensures { ... }` contract blocks
  - Optional `pipeline { M02_... |> M12_... |> M21_... }` FormalGen-CQ composition block
  - Body statements including linear registers (`alloc_qreg`, `alloc_ancilla`), `MBUndo`
    (`entangle_ancilla`, `uncompute_mbundo`), dynamic Pauli-frame ops (`reset_qubit`,
    `pauli_frame_update`), `measure_key`, `sure_measure_ff`, and explicit illegal constructs
    (`clone_qubit`, `maybe_postselect`, `load_secret_phi`, `load_classical_ehr_table`,
    `uncompute_naive_drop`) parsed cleanly so `typecheck.py` emits exact diagnostics.
"""
from __future__ import annotations

from dataclasses import dataclass
import re
from typing import Any


@dataclass(frozen=True)
class ContractClause:
    lhs: str
    op: str  # "==", "!=", ">=", "<=", ">", "<"
    rhs: Any  # bool | int | str
    line: int


@dataclass(frozen=True)
class Stmt:
    kind: str
    target: str | None
    args: tuple[Any, ...]
    line: int
    raw: str


@dataclass(frozen=True)
class QRattleKernelAST:
    name: str
    const_n: int
    attributes: dict[str, Any]
    snomed_codes: tuple[str, ...]
    budget: dict[str, int]
    requires: tuple[ContractClause, ...]
    ensures: tuple[ContractClause, ...]
    pipeline_chain: tuple[str, ...]
    statements: tuple[Stmt, ...]
    source_text: str


def _parse_literal(tok: str) -> Any:
    t = tok.strip()
    if t == "true":
        return True
    if t == "false":
        return False
    if (t.startswith('"') and t.endswith('"')) or (t.startswith("'") and t.endswith("'")):
        return t[1:-1]
    try:
        return int(t)
    except ValueError:
        return t


def _parse_contract_block(block: str, base_line: int) -> tuple[ContractClause, ...]:
    clauses: list[ContractClause] = []
    for idx, raw_line in enumerate(block.splitlines()):
        stripped_line = raw_line.split("//")[0].strip()
        if not stripped_line:
            continue
        for sub in stripped_line.split(";"):
            line = sub.strip().rstrip(",").strip()
            if not line:
                continue
            m = re.match(r"^([A-Za-z_][A-Za-z0-9_]*)\s*(==|!=|>=|<=|>|<)\s*(.+)$", line)
            if not m:
                raise SyntaxError(f"Q-Rattle contract syntax error at line {base_line + idx}: {line}")
            clauses.append(
                ContractClause(
                    lhs=m.group(1),
                    op=m.group(2),
                    rhs=_parse_literal(m.group(3)),
                    line=base_line + idx,
                )
            )
    return tuple(clauses)


def _split_args(arg_str: str) -> tuple[Any, ...]:
    s = arg_str.strip()
    if not s:
        return ()
    parts: list[str] = []
    cur: list[str] = []
    in_str = False
    for ch in s:
        if ch == '"':
            in_str = not in_str
            cur.append(ch)
        elif ch == "," and not in_str:
            parts.append("".join(cur).strip())
            cur = []
        else:
            cur.append(ch)
    if cur:
        parts.append("".join(cur).strip())
    return tuple(_parse_literal(p) for p in parts if p)


def _parse_kv_params(param_str: str) -> dict[str, int]:
    out: dict[str, int] = {}
    for item in param_str.split(","):
        item = item.strip()
        if not item:
            continue
        m = re.match(r"^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(-?\d+)$", item)
        if not m:
            raise SyntaxError(f"Q-Rattle attribute key=int syntax error: {item}")
        out[m.group(1)] = int(m.group(2))
    return out


def parse_qrattle_source(source: str) -> QRattleKernelAST:
    """Parse a Q-Rattle 2.0 `*.qrattle` clinical-quantum kernel into a typed AST."""
    lines = source.splitlines()
    attributes: dict[str, Any] = {}
    snomed_codes: list[str] = []
    budget: dict[str, int] = {"max_hqc": 0, "max_iqm_cr": 0, "max_usd": 0}

    fn_line_idx = -1
    for i, raw in enumerate(lines):
        stripped = raw.strip()
        if not stripped or stripped.startswith("//"):
            continue
        # Parameterized key=val attribute e.g. #[budget(max_hqc=0, max_iqm_cr=0)]
        bm_attr = re.match(r"^#\[budget\(([^)]*)\)\]$", stripped)
        if bm_attr:
            budget.update(_parse_kv_params(bm_attr.group(1)))
            attributes["budget"] = dict(budget)
            continue
        # Standard flag or string attribute e.g. #[zero_phi] or #[snomed("386952008")]
        am = re.match(r'^#\[([A-Za-z_][A-Za-z0-9_]*)(?:\("([^"]*)"\))?\]$', stripped)
        if am:
            key, val = am.group(1), am.group(2)
            if key == "snomed" and val is not None:
                for tok in val.split(","):
                    if tok.strip():
                        snomed_codes.append(tok.strip())
                attributes["snomed"] = tuple(snomed_codes)
            else:
                attributes[key] = val if val is not None else "true"
            continue
        if stripped.startswith("pub fn ") or stripped.startswith("fn "):
            fn_line_idx = i
            break
    if fn_line_idx < 0:
        raise SyntaxError("Q-Rattle parse error: missing `pub fn` declaration")

    sig_line = lines[fn_line_idx].split("//")[0].strip()
    sm = re.match(
        r"^(?:pub\s+)?fn\s+([A-Za-z_][A-Za-z0-9_]*)<const\s+N:\s*usize\s*=\s*(\d+)>\s*\([^)]*\)\s*->\s*ClinicalMeasurement<N>",
        sig_line,
    )
    if not sm:
        raise SyntaxError(f"Q-Rattle signature error at line {fn_line_idx + 1}: {sig_line}")
    fn_name = sm.group(1)
    const_n = int(sm.group(2))

    rest_text = "\n".join(lines[fn_line_idx + 1 :])

    def _extract_named_block(text: str, kw: str) -> tuple[str, str]:
        m = re.search(rf"\b{kw}\s*\{{(.*?)\}}", text, flags=re.DOTALL)
        if not m:
            return ("", text)
        return (m.group(1), text[: m.start()] + text[m.end() :])

    req_blk, remaining = _extract_named_block(rest_text, "requires")
    ens_blk, remaining = _extract_named_block(remaining, "ensures")
    pipe_blk, remaining = _extract_named_block(remaining, "pipeline")

    req_clauses = _parse_contract_block(req_blk, fn_line_idx + 2) if req_blk.strip() else ()
    ens_clauses = _parse_contract_block(ens_blk, fn_line_idx + 2) if ens_blk.strip() else ()
    pipeline_chain: tuple[str, ...] = ()
    if pipe_blk.strip():
        clean_pipe = " ".join(l.split("//")[0].strip() for l in pipe_blk.splitlines())
        pipeline_chain = tuple(p.strip().rstrip(";") for p in clean_pipe.split("|>") if p.strip())

    bm = re.search(r"\{(.*)\}\s*$", remaining, flags=re.DOTALL)
    if not bm:
        raise SyntaxError(f"Q-Rattle parse error: missing function body for {fn_name}")
    body_text = bm.group(1)

    stmts: list[Stmt] = []
    for idx, raw_s in enumerate(body_text.splitlines(), start=1):
        s = raw_s.split("//")[0].strip()
        if not s:
            continue
        s_clean = s.rstrip(";").strip()
        rm = re.match(r"^return\s+([A-Za-z_][A-Za-z0-9_]*)$", s_clean)
        if rm:
            stmts.append(Stmt("return", None, (rm.group(1),), idx, s_clean))
            continue
        lm = re.match(
            r"^let\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*([A-Za-z_][A-Za-z0-9_]*)(?:::<([^>]+)>)?\(([^)]*)\)$",
            s_clean,
        )
        if lm:
            var, op, tparam, args_s = lm.group(1), lm.group(2), lm.group(3), lm.group(4)
            args = _split_args(args_s)
            if tparam is not None:
                args = (const_n if tparam.strip() == "N" else int(tparam.strip()),) + args
            stmts.append(Stmt(op, var, args, idx, s_clean))
            continue
        cm = re.match(r"^([A-Za-z_][A-Za-z0-9_]*)\(([^)]*)\)$", s_clean)
        if cm:
            stmts.append(Stmt(cm.group(1), None, _split_args(cm.group(2)), idx, s_clean))
            continue
        raise SyntaxError(f"Q-Rattle statement syntax error inside {fn_name} (body line {idx}): {s_clean}")

    return QRattleKernelAST(
        name=fn_name,
        const_n=const_n,
        attributes=attributes,
        snomed_codes=tuple(snomed_codes),
        budget=budget,
        requires=req_clauses,
        ensures=ens_clauses,
        pipeline_chain=pipeline_chain,
        statements=tuple(stmts),
        source_text=source,
    )
