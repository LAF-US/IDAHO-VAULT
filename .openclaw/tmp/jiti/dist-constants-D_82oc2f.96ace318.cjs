"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.t = exports.s = exports.r = exports.o = exports.n = exports.l = exports.i = exports.c = exports.a = void 0;var _subsystemDSPWLoK = require("./subsystem-DSPWLoK5.js");
//#region src/agents/auth-profiles/constants.ts
/** @deprecated Anthropic provider-owned CLI profile id; do not use from third-party plugins. */
const CLAUDE_CLI_PROFILE_ID = exports.n = "anthropic:claude-cli";
/** @deprecated OpenAI Codex provider-owned CLI profile id; do not use from third-party plugins. */
const CODEX_CLI_PROFILE_ID = exports.r = "openai-codex:codex-cli";
const OPENAI_CODEX_DEFAULT_PROFILE_ID = exports.c = "openai-codex:default";
/** @deprecated MiniMax provider-owned CLI profile id; do not use from third-party plugins. */
const MINIMAX_CLI_PROFILE_ID = exports.a = "minimax-portal:minimax-cli";
const AUTH_STORE_LOCK_OPTIONS = exports.t = {
  retries: {
    retries: 10,
    factor: 2,
    minTimeout: 100,
    maxTimeout: 1e4,
    randomize: true
  },
  stale: 3e4
};
const OAUTH_REFRESH_LOCK_OPTIONS = exports.s = {
  retries: {
    retries: 20,
    factor: 2,
    minTimeout: 100,
    maxTimeout: 1e4,
    randomize: true
  },
  stale: 18e4
};
const OAUTH_REFRESH_CALL_TIMEOUT_MS = exports.o = 12e4;
const EXTERNAL_CLI_SYNC_TTL_MS = exports.i = 900 * 1e3;
const log = exports.l = (0, _subsystemDSPWLoK.t)("agents/auth-profiles");
//#endregion /* v9-57f628dcb14a9a27 */
