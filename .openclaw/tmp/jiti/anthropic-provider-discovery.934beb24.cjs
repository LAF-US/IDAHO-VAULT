"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.default = void 0;var _cliAuthSeamCIW1ksPk = require("../../cli-auth-seam-CIW1ksPk.js");
//#region extensions/anthropic/provider-discovery.ts
const CLAUDE_CLI_BACKEND_ID = "claude-cli";
function resolveClaudeCliSyntheticAuth() {
  const credential = (0, _cliAuthSeamCIW1ksPk.t)();
  if (!credential) return;
  return credential.type === "oauth" ? {
    apiKey: credential.access,
    source: "Claude CLI native auth",
    mode: "oauth",
    expiresAt: credential.expires
  } : {
    apiKey: credential.token,
    source: "Claude CLI native auth",
    mode: "token",
    expiresAt: credential.expires
  };
}
const anthropicProviderDiscovery = exports.default = {
  id: CLAUDE_CLI_BACKEND_ID,
  label: "Claude CLI",
  docsPath: "/providers/models",
  auth: [],
  resolveSyntheticAuth: ({ provider }) => provider === CLAUDE_CLI_BACKEND_ID ? resolveClaudeCliSyntheticAuth() : void 0
};
//#endregion /* v9-f3c3ba6a4f8c0ecc */
