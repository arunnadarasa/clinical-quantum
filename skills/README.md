# Clinical Quantum® Open Agent Skills Pack (`skills/`)

This directory provides **35 zero-PII, Apache-2.0 Agent Skills** (`SKILL.md`) following the open [`agentskills.io`](https://agentskills.io/specification) & [`agent-plugins.org`](https://agent-plugins.org/) standards — compatible with **Google Antigravity**, **OpenClaw** (`https://docs.openclaw.ai/`), **Hermes Agent by Nous Research** (`https://hermes-agent.nousresearch.com/`), **OpenCode** (`https://opencode.ai/docs/skills/`), **Claude Code**, **OpenAI Codex**, and **Grok Build** ([`docs.grok.com/build`](https://docs.grok.com/build), *(formerly Cursor)*). Every skill enforces:

1. **Zero-PHI Firewall (`H-MEDQ-05`):** Never pass patient-identifiable data into external quantum APIs or agent prompts.
2. **Default `$0.00` Simulator-First FinOps Lock:** Block paid QPUs and non-zero cloud simulators (`sirius:mock` 0.67 cr/s) unless explicitly authorized.
3. **Gate G4 Classical-First Rigour:** Benchmark classical baselines (`SciPy HiGHS MILP`, `1D MPS/DMRG`, `SHCI`, non-Markovian `TWA`) before claiming quantum utility.
4. **NHS DCB0129 / DCB0160 Safety & Curistica CSC-QT Alignment:** All `6/6` clinical hazards remain strictly **OPEN** under human clinician/CSO authority (`unconditional_bqp_advantage = False`, `simulation_only = True`).

## Install Into Your Coding Agent

```bash
# Google Antigravity
mkdir -p ~/.gemini/config/skills && cp -R skills/* ~/.gemini/config/skills/

# OpenClaw (SOUL.md, AGENTS.md & <workspace>/skills/ also auto-load directly from repo root!)
mkdir -p ~/.openclaw/skills && cp -R skills/* ~/.openclaw/skills/

# Hermes Agent by Nous Research (install SOUL.md identity + skills with /clinical-quantum slash commands!)
mkdir -p ~/.hermes/skills && cp SOUL.md ~/.hermes/SOUL.md && cp -R skills/* ~/.hermes/skills/
# Then invoke directly in Hermes CLI or messaging platforms:
#   /clinical-quantum triage a GP EMIS QML pitch
#   /cq-quantinuum quote pre-flight HQC at 0.00 HQC

# OpenCode (also reads AGENTS.md at repo root & ~/.agents/skills/ or .opencode/skills/)
mkdir -p ~/.config/opencode/skills && cp -R skills/* ~/.config/opencode/skills/

# Grok Build Terminal UI (1-step plugin load via root plugin.json; run /hooks-trust for repo hooks)
grok --plugin-dir .

# Universal ~/.agents/skills/ (ONLY directory read by BOTH Grok Build Agents Window & Terminal UI,
# plus Claude Code / OpenAI Codex / OpenCode / OpenClaw; TUI also reads ~/.grok/skills/)
mkdir -p ~/.agents/skills && cp -R skills/* ~/.agents/skills/
```

## Grok Build Dual-Surface Discovery & Fail-Closed Safety Hooks

- **Agents Window vs. Terminal UI (`grok`):** Per [`docs.grok.com/build/agents-window/skills`](https://docs.grok.com/build/agents-window/skills), Agents Window scans `.agents/skills/` & `.cursor/skills/` while Terminal UI scans `./.grok/skills/` & `~/.grok/skills/` — making **`~/.agents/skills/`** the single shared user-level path read by both surfaces. Both surfaces also read root [`AGENTS.md`](../AGENTS.md).
- **1-Step Agent Plugin (`plugin.json` + `.cursor-plugin/plugin.json`):** Conforms to the open [`agent-plugins.org`](https://agent-plugins.org/) v1.1.0 schema at the repo root plus Grok Build's `.cursor-plugin/plugin.json` (packaging logo, all 35 skills, and fail-closed hooks).
- **Fail-Closed Zero-PHI & `$0.00` FinOps Hook (`scripts/clinical_quantum_hook.py`):** Configured in [`.cursor/hooks.json`](../.cursor/hooks.json) and [`hooks/hooks.json`](../hooks/hooks.json) with `"failClosed": true` (read by both Agents Window and Terminal UI with zero duplicate execution; grant project trust in Terminal UI via `/hooks-trust`). Deterministically blocks Mod-11 NHS numbers, UK postcodes, personal emails, explicit PHI fields (`H-MEDQ-05`), and paid QPU / billable mock commands (`sirius:mock`, paid IQM/Quantinuum/IBM/IonQ/Pasqal/Superstaq targets). To authorize an approved paid QPU run, explicitly export `CLINICAL_QUANTUM_ALLOW_PAID_QPU=1` (Zero-PHI can never be bypassed).
- **Grok Bot Zero-PHI Warning (`H-MEDQ-05`):** [Grok Bot](https://docs.grok.com/grok-bot/overview) runs routines on shared cloud computers connected to Slack, Microsoft Teams, and X. **Never** send patient-identifiable data, NHS numbers, or raw clinical exports into Grok Bot or any external cloud bot — keep all external cloud routines strictly Zero-PHI.

## Root Agent Identity Files

- **[`../SOUL.md`](../SOUL.md):** Calm, referee-calibrated clinician-scientist ethos, Zero-PHI reverence, Gate G4 honesty, and Primary-to-Tertiary NHS realism (auto-loaded by OpenClaw; copy to `~/.hermes/SOUL.md` for Hermes Agent).
- **[`../PERSONA.md`](../PERSONA.md):** Dual-mode operating persona switching cleanly between Primary/Secondary Care Clinical Safety Partner and Quantum Systems Architect.
- **[`../AGENTS.md`](../AGENTS.md):** Deterministic repo verification, Privacy Firewall, and zero-dependency mobile-first engineering rules.

## Included Skills (35)

| Skill | Category | Primary Stack & Clinical Safety Focus |
| :--- | :--- | :--- |
| [`clinical-quantum`](clinical-quantum/SKILL.md) | **Umbrella** | 8-Stage Primary-to-Tertiary Lifecycle (GP/PCN/Pharmacy/Hospital), `OpenMedQ-MW`, SNOMED Verhoeff, DCB0129 + Curistica CSC-QT |
| [`cq-alphagenome`](cq-alphagenome/SKILL.md) | **Bio-AI · Genomics** | Google DeepMind **AlphaGenome** (`1 Mb` DNA regulatory splicing/expression/chromatin VUS scoring), Zero-PHI VCF lock, non-commercial API terms & UKAS/NHS GLH boundaries |
| [`cq-alphafold`](cq-alphafold/SKILL.md) | **Bio-AI · Structural** | **AlphaFold 3** complex co-folding + **AlphaFold DB** (`$0.00` pLDDT/PAE), explicit non-commercial weights gate (vs Boltz-2 MIT) & `Wire.C → Wire.Q` metalloenzyme handoff |
| [`cq-alphafold-kinome`](cq-alphafold-kinome/SKILL.md) | **Bio-AI · Signaling** | **AlphaFold Kinome (AFK)** 3D `pSer`/`pThr` kinase–substrate profiling (`ETD@10` + `P(k,s)`), strict `pTyr`/mutant abstention & `CC BY-NC 4.0` research scope |
| [`cq-cellgemma`](cq-cellgemma/SKILL.md) | **Bio-AI · Single-Cell** | Google DeepMind **CellGemma (`google/cellgemma-e4b`, Apache-2.0)** residual perturbation prediction, matched `ExpressionDecoder` heads (`tahoe`/`k562`/`parse`/`tisch`), `24–48 h` CAR-T washout & surfaceome safety checks |
| [`cq-biohub-esm`](cq-biohub-esm/SKILL.md) | **Bio-AI · Protein LMs** | Chan Zuckerberg **BioHub** (`ESM3`, `ESMC` + `16,384` interpretable SAE features, `ESMFold2` & free zero-key **ESM Atlas** MCP server `biohub.ai/mcp`) |
| [`cq-arc-evo2-bridge`](cq-arc-evo2-bridge/SKILL.md) | **Bio-AI · Functional Genomics** | Arc Institute open-source **Evo 2** (`7B`/`20B`/`40B` StripedHyena 2 DNA model), **Bridge RNA / IS110** recombinase design & **ScreenPro2** CRISPR screen analysis |
| [`cq-cheminformatics-boltz`](cq-cheminformatics-boltz/SKILL.md) | **Bio-AI · Drug Discovery** | Open-weights **Boltz-2 (`MIT`)** co-folding, **RDKit** ADMET/PAINS/CNS MPO, strict **ChEMBL**/**PubChem** bioactivity curation & `PySCF` active-site handoff to `Gate G4` (`DMRG`/`SHCI`) |
| [`cq-primateria-nqs`](cq-primateria-nqs/SKILL.md) | **Bio-AI · Neural Physics (Bet 4→5)** | **Primateria** spin-adapted neural wavefunctions (`SATE` `arXiv:2611.12002`, `P2`, `WavefunctionBench`) & `1,240` `CC-BY-4.0` open-shell 3d `G0W0` complexes as a `Wire.C` Gate G4 classical spoiler bridged to NHS metalloenzymes (`CYP2C19`, `CYP2C9`, `CISD1`, `NDM-1`, `IDH1`) & Bet 5 `CPIC`/`DCB0129` |
| [`cq-clinical-evidence-trials`](cq-clinical-evidence-trials/SKILL.md) | **Bio-AI · Clinical Evidence** | Zero-PHI **PubMed**/**Europe PMC**/**OpenAlex** citation checks, **ClinicalTrials.gov APIv2**, **openFDA** pharmacovigilance, `100.0%` (`24,663`-diplotype 5-gene) official **CPIC** PGx & **PhysioNet** dataset hygiene |
| [`cq-medgemma2-l9`](cq-medgemma2-l9/SKILL.md) | **L9 Cognition & MedGemma 2** | Zero-code Layer-9 `ClinicalACCORD`, `MonotonicCONCORD` (non-overridable safety veto), `ClinicalRADAR`, *Gemini 4 in Medicine* 4-rung/Critic safeguards, AST `MedCalc` sandbox & Adapter-Routed `MedGemma 2` HAI-DEF RLVR |
| [`cq-qrattle-lang`](cq-qrattle-lang/SKILL.md) | **Safety-Critical Quantum PL** | **Q-Rattle 2.0 (`q-rattlec`)**: 15-pass compiler (`SecretPHI` taint `2611.14147`, Twist/`MBUndo` `2611.02345`, Pauli-frame folding `2605.28439`, FTQC/FinOps/SNOMED, Qiskit migration & `QRattleV2.lean`) |
| [`cq-formalgen-composer`](cq-formalgen-composer/SKILL.md) | **Compositional Proofs** | **FormalGen-CQ** (`arXiv:2611.41809v1`): typed Lean 4 morphisms (`formal/FormalGenCQ.lean`), `g ∘ f` proof reuse, naive-KG vs typed screening & Gate G4 mutations |
| [`cq-mqt-qcec-pyzx`](cq-mqt-qcec-pyzx/SKILL.md) | **Formal Verification** | `MQT QCEC` equivalence checking, `PyZX` `T`-count reduction & Rust `QDMI` C-ABI safety parity |
| [`cq-haiqu`](cq-haiqu/SKILL.md) | **Optional Compression Pass** | Pluggable 2D state compression & OBP strictly behind `OpenMedQ-MW` NHS Zero-PHI & QCEC gates |
| [`cq-jev-veto-advisor`](cq-jev-veto-advisor/SKILL.md) | **Opt-In Semantic Veto** | Strictly opt-in `jev-1.16.0 LTSafe` monotonic veto-only triage & citation audits (Lean 4 Thm 13) |
| [`cq-quantinuum`](cq-quantinuum/SKILL.md) | **Trapped-Ion QCCD** | Guppy/HUGR, Selene, `0.00 HQC` emulators (`Helios-1E-lite`/`H2-1E`), explicit `docs.quantinuum.com` HQC formula |
| [`cq-ibm-qiskit`](cq-ibm-qiskit/SKILL.md) | **Superconducting Heavy-Hex** | Qiskit 2.x, SamplerV2/EstimatorV2, Aer/FakeBackend `0.00 RU`, zero-confounding identical-recovery SKQD |
| [`cq-iqm`](cq-iqm/SKILL.md) | **Superconducting Grid/Star** | `emerald:mock`/`garnet:mock` (`0.00 cr`), hard block on `sirius:mock` (`0.67 cr/s`), `HAZ-IQM-BATCH-001` split |
| [`cq-ionq`](cq-ionq/SKILL.md) | **Trapped-Ion All-to-All** | Calibrated noise twins (`$0.00`), GPI/GPI2/ZZ compilation, OpenQASM 3 no-dynamic-branching guard |
| [`cq-pasqal`](cq-pasqal/SKILL.md) | **Analog Neutral Atom** | Pulser, local `emu-sv`/`emu-mps` + `EMU_FREE` (`$0.00`), mandatory `SciPy HiGHS MILP` Gate G4 check |
| [`cq-infleqtion`](cq-infleqtion/SKILL.md) | **Digital Neutral Atom** | Superstaq (`method="dry-run"` `$0.00` lock), `cq_sqale_simulator`, `qLDPC` (`BBCode`/`HGPCode`), `Supermarq` & atomic sensing split |
| [`cq-quera-bloqade`](cq-quera-bloqade/SKILL.md) | **Neutral-Atom Shuttling** | QuEra Bloqade local `$0.00` analog/digital emulation, transversal QEC & Gate G4 MILP spoiler |
| [`cq-google-quantum`](cq-google-quantum/SKILL.md) | **Planar SC + Formal FTQC** | Cirq QVM, `qsimcirq`, Stim + PyMatching, Qualtran, Lean 4 formal safety proofs, SafeCQ P09 TFQ guard |
| [`cq-rigetti-qcs`](cq-rigetti-qcs/SKILL.md) | **Superconducting QCS** | Modern Ankaa QCS via `pytket`/OpenQASM + explicit Dec 2026 Dead-SDK quarantine of legacy `pyQuil`/`Forest` |
| [`cq-nvidia-cudaq`](cq-nvidia-cudaq/SKILL.md) | **GPU-QPU HPC Hybrid** | NVIDIA CUDA-Q (`cuStateVec`/`cuTensorNet` classical spoilers & freeze-locked neural QEC decoding) |
| [`cq-aws-azure-cloud`](cq-aws-azure-cloud/SKILL.md) | **Multi-Cloud Brokers** | Amazon Braket & Microsoft Azure Quantum (`$0.00` Q# FTQC Resource Estimator + FinOps locks) |
| [`cq-qureka`](cq-qureka/SKILL.md) | **Multi-QPU Cloud (QubeStack)** | QuREKA 1.6.0 (`qubestack-qiskit`/`pennylane`/`cudaq` + OpenQASM 2.0 OpenAPI) across IonQ/IQM/MIMIQ/Kreo-SC20 with strict `$0.00` local-first lock (all cloud targets incl. MIMIQ bill credits) |
| [`cq-qperfect-mimiq`](cq-qperfect-mimiq/SKILL.md) | **Statevector / MPS & Loss Sim** | QPerfect MIMIQ (`mimiqcircuits` Apache-2.0, `$0.00` local Rust SIMD `mimiq-exaqt`, `mimiq-qiskit`, Cloud V2, qubit loss & Choi equivalence; blocks unlicensed PyPI mocks `mimiq-tensorweaver`/`tensorkeeper` & `AGPL-3.0` `MimiqArtifacts` in-process) |
| [`cq-modal-compute`](cq-modal-compute/SKILL.md) | **Serverless Cloud Offload** | Modal `1.7.1+` air-gapped `eu-west` CPU spoilers (`PySCF`/`DMRG`/`quimb`/`NetKet`/`Selene`), `MedGemma 2 E4B` `A100-80GB` frozen-vision LoRA, `TorchVersion` JSON RPC hygiene & `timeout=` FinOps locks |
| [`cq-xanadu-pennylane`](cq-xanadu-pennylane/SKILL.md) | **Universal MLIR / Chemistry** | PennyLane 2 / Lightning / Catalyst MLIR / QMProt / TrotterCDF / SafeCQ P09 QML firewall |
| [`cq-psiquantum`](cq-psiquantum/SKILL.md) | **Photonic FBQC QRE** | Construct / PsiQDK Active-Volume QRE, Bartiq `QREF 0.11` symbolic sizing, simulator-only guard |
| [`cq-hqs`](cq-hqs/SKILL.md) | **Spin Dynamics & NMR** | HQStage, `struqture-py`, `qoqo`, benchtop & high-field clinical NMR spectroscopy |
| [`cq-qutip-open-systems`](cq-qutip-open-systems/SKILL.md) | **Open Systems & Sensing** | `QuTiP` + `Dynamiqs` Lindblad `T1`/`T2` dynamics for OPM-MEG/MCG, NV-diamond, hyperpolarized NMR & PDT |
| [`cq-jij`](cq-jij/SKILL.md) | **Ising / QUBO Optimization** | JijModeling / OpenJij formulation with mandatory `SciPy HiGHS MILP` Gate G4 classical spoiler check |
