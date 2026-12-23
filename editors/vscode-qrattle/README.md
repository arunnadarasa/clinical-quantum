# Q-Rattle 2.3 VS Code & Google Antigravity Extension (`editors/vscode-qrattle/`)

Zero-dependency (`0` `node_modules`, pure Node.js stdlib + TextMate JSON grammar) IDE extension wrapping **`clinical-quantum lsp`** (`qrattle-lsp`) for `.qrattle` clinical-quantum & Day-1 NHS quantum sensing kernels.

## Features
- **TextMate Syntax Highlighting** (`syntaxes/qrattle.tmLanguage.json`): highlights clinical contracts (`#[zero_phi]`, `#[sensor_contract]`, `#[dcb0129_open]`, `#[snomed("...")]`), linear quantum/sensing ops, and flags illegal constructs (`clone_qubit`, `load_secret_phi`, `claim_q2_on_q1_sensor`) visually.
- **Live Red Squiggles (`E001`–`E025`)**: instant compile-time diagnostics via LSP 3.17 stdio JSON-RPC 2.0.
- **Hover Documentation, Quick-Fixes & Canonical Formatting**: hover any error/attribute, apply one-click quick-fixes (e.g. swapping `sirius:mock` → `emerald:mock`), and format canonically on save.

## Build & Install `.vsix` Offline (Air-Gapped, `$0.00`, No `npm` Required)

```bash
# 1. Install the Clinical Quantum Python CLI (provides `clinical-quantum lsp`)
pip install -e .

# 2. Build the standalone .vsix archive with zero npm/vsce dependencies
python3 scripts/build_qrattle_vsix.py --out dist/clinical-quantum-qrattle-1.0.0.vsix

# 3. Install into VS Code or Google Antigravity
code --install-extension dist/clinical-quantum-qrattle-1.0.0.vsix
```
