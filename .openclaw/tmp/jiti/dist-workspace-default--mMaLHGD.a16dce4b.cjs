"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.n = resolveDefaultAgentWorkspaceDir;exports.t = void 0;var _stringCoerceDyL154ka = require("./string-coerce-DyL154ka.js");
var _homeDirBOPFpGo = require("./home-dir-BOPFpGo8.js");
var _nodePath = _interopRequireDefault(require("node:path"));
var _nodeOs = _interopRequireDefault(require("node:os"));function _interopRequireDefault(e) {return e && e.__esModule ? e : { default: e };}
//#region src/agents/workspace-default.ts
function resolveDefaultAgentWorkspaceDir(env = process.env, homedir = _nodeOs.default.homedir) {
  const workspaceDir = env.OPENCLAW_WORKSPACE_DIR?.trim();
  if (workspaceDir) return _nodePath.default.resolve(workspaceDir);
  const home = (0, _homeDirBOPFpGo.o)(env, homedir);
  const profile = env.OPENCLAW_PROFILE?.trim();
  if (profile && (0, _stringCoerceDyL154ka.s)(profile) !== "default") return _nodePath.default.join(home, ".openclaw", `workspace-${profile}`);
  return _nodePath.default.join(home, ".openclaw", "workspace");
}
const DEFAULT_AGENT_WORKSPACE_DIR = exports.t = resolveDefaultAgentWorkspaceDir();
//#endregion /* v9-7985ba2c80e529b6 */
