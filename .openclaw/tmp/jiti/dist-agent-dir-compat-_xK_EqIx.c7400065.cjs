"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.t = resolveOpenClawAgentDir;var _utilsSBTEdeml = require("./utils-sBTEdeml.js");
var _agentScopeConfigCMp71_ = require("./agent-scope-config-CMp71_27.js");
//#region src/plugin-sdk/agent-dir-compat.ts
/**
* @deprecated Prefer resolveAgentDir(cfg, agentId) or resolveDefaultAgentDir(cfg).
* Kept for third-party plugin SDK compatibility.
*/
function resolveOpenClawAgentDir(env = process.env) {
  const override = env.OPENCLAW_AGENT_DIR?.trim() || env.PI_CODING_AGENT_DIR?.trim();
  return override ? (0, _utilsSBTEdeml.p)(override, env) : (0, _agentScopeConfigCMp71_.s)({}, env);
}
//#endregion /* v9-06f14f49dc19851f */
