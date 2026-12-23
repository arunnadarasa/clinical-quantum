"use strict";
/**
 * Zero-dependency VS Code / Google Antigravity LSP 3.17 stdio client for Q-Rattle 2.3 (`qrattle-lsp`).
 *
 * Uses Node.js built-in `child_process` ONLY (0 npm packages, 0 node_modules) to connect native
 * red squiggles (E001–E025 diagnostics), hover documentation, quick-fix CodeActions, and canonical
 * formatting directly to `clinical-quantum lsp`.
 */

const vscode = require("vscode");
const { spawn } = require("child_process");

class ZeroDepQRattleLspClient {
  constructor(outputChannel) {
    this.output = outputChannel;
    this.proc = null;
    this.nextId = 1;
    this.pending = new Map();
    this.buffer = Buffer.alloc(0);
    this.diagnostics = vscode.languages.createDiagnosticCollection("qrattle");
  }

  start() {
    const cfg = vscode.workspace.getConfiguration("qrattle");
    const cmd = cfg.get("serverCommand", "clinical-quantum");
    const args = cfg.get("serverArgs", ["lsp"]);

    this.proc = spawn(cmd, args, { stdio: ["pipe", "pipe", "pipe"] });
    this.proc.on("error", () => {
      this.output.appendLine("[qrattle-lsp] Falling back to `python3 -m clinical_quantum.cli lsp`");
      this.proc = spawn("python3", ["-m", "clinical_quantum.cli", "lsp"], { stdio: ["pipe", "pipe", "pipe"] });
      this._wirePipes();
      this._sendInitialize();
    });
    this._wirePipes();
    this._sendInitialize();
  }

  _wirePipes() {
    if (!this.proc) return;
    this.proc.stdout.on("data", (chunk) => this._onData(chunk));
    this.proc.stderr.on("data", (chunk) => this.output.append(chunk.toString("utf8")));
  }

  _sendInitialize() {
    this.request("initialize", { processId: process.pid, rootUri: null, capabilities: {} }).catch(() => {});
  }

  _sendRaw(payload) {
    if (!this.proc || !this.proc.stdin.writable) return;
    const body = Buffer.from(JSON.stringify(payload), "utf8");
    const header = Buffer.from(`Content-Length: ${body.length}\r\n\r\n`, "ascii");
    this.proc.stdin.write(Buffer.concat([header, body]));
  }

  notify(method, params) {
    this._sendRaw({ jsonrpc: "2.0", method, params });
  }

  request(method, params) {
    return new Promise((resolve, reject) => {
      const id = this.nextId++;
      this.pending.set(id, { resolve, reject });
      this._sendRaw({ jsonrpc: "2.0", id, method, params });
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error(`qrattle-lsp timeout for ${method}`));
        }
      }, 5000);
    });
  }

  _onData(chunk) {
    this.buffer = Buffer.concat([this.buffer, chunk]);
    while (true) {
      const sepIdx = this.buffer.indexOf("\r\n\r\n");
      if (sepIdx === -1) break;
      const headerStr = this.buffer.slice(0, sepIdx).toString("ascii");
      const m = /Content-Length:\s*(\d+)/i.exec(headerStr);
      if (!m) break;
      const len = parseInt(m[1], 10);
      const total = sepIdx + 4 + len;
      if (this.buffer.length < total) break;
      const bodyStr = this.buffer.slice(sepIdx + 4, total).toString("utf8");
      this.buffer = this.buffer.slice(total);
      try {
        this._handleMessage(JSON.parse(bodyStr));
      } catch (err) {
        this.output.appendLine(`[qrattle-lsp] Parse error: ${err.message}`);
      }
    }
  }

  _handleMessage(msg) {
    if (msg.id !== undefined && this.pending.has(msg.id)) {
      const { resolve } = this.pending.get(msg.id);
      this.pending.delete(msg.id);
      resolve(msg.result);
      return;
    }
    if (msg.method === "textDocument/publishDiagnostics" && msg.params) {
      const uri = vscode.Uri.parse(msg.params.uri);
      const diags = (msg.params.diagnostics || []).map((d) => {
        const s = d.range.start;
        const e = d.range.end;
        const range = new vscode.Range(s.line, s.character, e.line, e.character);
        const sev = d.severity === 2 ? vscode.DiagnosticSeverity.Warning : vscode.DiagnosticSeverity.Error;
        const vd = new vscode.Diagnostic(range, d.message, sev);
        vd.code = d.code;
        vd.source = d.source || "q-rattlec";
        return vd;
      });
      this.diagnostics.set(uri, diags);
    }
  }

  dispose() {
    this.diagnostics.dispose();
    if (this.proc) {
      try {
        this.notify("shutdown", null);
        this.notify("exit", null);
        this.proc.kill();
      } catch (_) {}
    }
  }
}

function activate(context) {
  const out = vscode.window.createOutputChannel("Q-Rattle LSP (Clinical Quantum)");
  const client = new ZeroDepQRattleLspClient(out);
  client.start();

  const syncDoc = (doc) => {
    if (doc.languageId !== "qrattle") return;
    client.notify("textDocument/didOpen", {
      textDocument: { uri: doc.uri.toString(), languageId: "qrattle", version: doc.version, text: doc.getText() },
    });
  };

  vscode.workspace.textDocuments.forEach(syncDoc);
  context.subscriptions.push(
    out,
    client,
    vscode.workspace.onDidOpenTextDocument(syncDoc),
    vscode.workspace.onDidChangeTextDocument((ev) => {
      if (ev.document.languageId !== "qrattle") return;
      client.notify("textDocument/didChange", {
        textDocument: { uri: ev.document.uri.toString(), version: ev.document.version },
        contentChanges: [{ text: ev.document.getText() }],
      });
    }),
    vscode.languages.registerHoverProvider("qrattle", {
      async provideHover(doc, pos) {
        const res = await client.request("textDocument/hover", {
          textDocument: { uri: doc.uri.toString() },
          position: { line: pos.line, character: pos.character },
        }).catch(() => null);
        if (!res || !res.contents) return null;
        const md = typeof res.contents === "string" ? res.contents : res.contents.value || "";
        return md ? new vscode.Hover(new vscode.MarkdownString(md)) : null;
      },
    }),
    vscode.languages.registerCodeActionsProvider("qrattle", {
      async provideCodeActions(doc) {
        const res = await client.request("textDocument/codeAction", {
          textDocument: { uri: doc.uri.toString() },
        }).catch(() => []);
        if (!Array.isArray(res)) return [];
        return res.map((act) => {
          const ca = new vscode.CodeAction(act.title || "Q-Rattle Quick-Fix", vscode.CodeActionKind.QuickFix);
          if (act.edit && act.edit.changes) {
            const wsEdit = new vscode.WorkspaceEdit();
            for (const [uriStr, edits] of Object.entries(act.edit.changes)) {
              for (const ed of edits) {
                const r = new vscode.Range(
                  ed.range.start.line, ed.range.start.character,
                  ed.range.end.line, ed.range.end.character
                );
                wsEdit.replace(vscode.Uri.parse(uriStr), r, ed.newText);
              }
            }
            ca.edit = wsEdit;
          }
          return ca;
        });
      },
    }),
    vscode.languages.registerDocumentFormattingEditProvider("qrattle", {
      async provideDocumentFormattingEdits(doc) {
        const res = await client.request("textDocument/formatting", {
          textDocument: { uri: doc.uri.toString() },
        }).catch(() => []);
        if (!Array.isArray(res)) return [];
        return res.map((ed) => {
          const r = new vscode.Range(
            ed.range.start.line, ed.range.start.character,
            ed.range.end.line, ed.range.end.character
          );
          return vscode.TextEdit.replace(r, ed.newText);
        });
      },
    })
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
