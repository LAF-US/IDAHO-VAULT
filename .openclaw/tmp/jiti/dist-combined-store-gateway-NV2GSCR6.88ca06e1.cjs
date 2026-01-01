"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.a = resolveSessionStoreKey;exports.i = resolveSessionStoreAgentId;exports.n = canonicalizeSessionKeyForAgent;exports.o = resolveStoredSessionKeyForAgentStore;exports.r = canonicalizeSpawnedByForAgent;exports.s = resolveStoredSessionOwnerAgentId;exports.t = loadCombinedSessionStoreForGateway;var _stringCoerceDyL154ka = require("./string-coerce-DyL154ka.js");
require("./agent-scope-CtLXGcWm.js");
var _sessionKeyUtilsCe_xWkNq = require("./session-key-utils-Ce_xWkNq.js");
var _sessionKeyBte0mmcq = require("./session-key-Bte0mmcq.js");
var _agentScopeConfigCMp71_ = require("./agent-scope-config-CMp71_27.js");
var _mainSessionD3q_5w0B = require("./main-session-D3q_5w0B.js");
var _pathsBg3PO6Gj = require("./paths-Bg3PO6Gj.js");
var _storeLoadZ4thf6ld = require("./store-load-z4thf6ld.js");
var _targetsB5o7Ubgb = require("./targets-B5o7Ubgb.js");
//#region src/gateway/session-store-key.ts
function canonicalizeSessionKeyForAgent(agentId, key) {
  const lowered = (0, _stringCoerceDyL154ka.a)(key);
  if (lowered === "global" || lowered === "unknown") return lowered;
  const normalized = (0, _sessionKeyUtilsCe_xWkNq.o)(key);
  if (normalized.startsWith("agent:")) return normalized;
  return `agent:${(0, _sessionKeyBte0mmcq.l)(agentId)}:${normalized}`;
}
function resolveDefaultStoreAgentId(cfg) {
  return (0, _sessionKeyBte0mmcq.l)((0, _agentScopeConfigCMp71_.c)(cfg));
}
function shouldRemapLegacyDefaultMainAlias(cfg, parsed, options) {
  if ((0, _sessionKeyBte0mmcq.l)(parsed.agentId) !== "main" || (0, _agentScopeConfigCMp71_.n)(cfg).includes("main")) return false;
  const defaultAgentId = resolveDefaultStoreAgentId(cfg);
  if (options?.storeAgentId && (0, _sessionKeyBte0mmcq.l)(options.storeAgentId) !== defaultAgentId) return false;
  const rest = (0, _stringCoerceDyL154ka.a)(parsed.rest);
  const mainKey = (0, _sessionKeyBte0mmcq.u)(cfg.session?.mainKey);
  return rest === "main" || rest === mainKey;
}
function resolveParsedSessionStoreKey(cfg, raw, parsed, options) {
  if (!shouldRemapLegacyDefaultMainAlias(cfg, parsed, options)) return {
    agentId: (0, _sessionKeyBte0mmcq.l)(parsed.agentId),
    sessionKey: (0, _sessionKeyUtilsCe_xWkNq.o)(raw)
  };
  const agentId = resolveDefaultStoreAgentId(cfg);
  return {
    agentId,
    sessionKey: `agent:${agentId}:${(0, _stringCoerceDyL154ka.a)(parsed.rest)}`
  };
}
function resolveSessionStoreKey(params) {
  const raw = (0, _stringCoerceDyL154ka.c)(params.sessionKey) ?? "";
  if (!raw) return raw;
  const rawLower = (0, _stringCoerceDyL154ka.a)(raw);
  if (rawLower === "global" || rawLower === "unknown") return rawLower;
  const parsed = (0, _sessionKeyUtilsCe_xWkNq.c)(raw);
  if (parsed) {
    const resolved = resolveParsedSessionStoreKey(params.cfg, raw, parsed, { storeAgentId: params.storeAgentId });
    const canonical = (0, _mainSessionD3q_5w0B.t)({
      cfg: params.cfg,
      agentId: resolved.agentId,
      sessionKey: resolved.sessionKey
    });
    if (canonical !== resolved.sessionKey) return canonical;
    return resolved.sessionKey;
  }
  const lowered = (0, _stringCoerceDyL154ka.a)(raw);
  const rawMainKey = (0, _sessionKeyBte0mmcq.u)(params.cfg.session?.mainKey);
  if (lowered === "main" || lowered === rawMainKey) return (0, _mainSessionD3q_5w0B.i)(params.cfg);
  return canonicalizeSessionKeyForAgent(resolveDefaultStoreAgentId(params.cfg), raw);
}
function resolveSessionStoreAgentId(cfg, canonicalKey) {
  if (canonicalKey === "global" || canonicalKey === "unknown") return resolveDefaultStoreAgentId(cfg);
  const parsed = (0, _sessionKeyUtilsCe_xWkNq.c)(canonicalKey);
  if (parsed?.agentId) return (0, _sessionKeyBte0mmcq.l)(parsed.agentId);
  return resolveDefaultStoreAgentId(cfg);
}
function resolveStoredSessionKeyForAgentStore(params) {
  const raw = (0, _stringCoerceDyL154ka.c)(params.sessionKey) ?? "";
  if (!raw) return raw;
  const lowered = (0, _stringCoerceDyL154ka.a)(raw);
  if (lowered === "global" || lowered === "unknown") return lowered;
  const key = (0, _sessionKeyUtilsCe_xWkNq.c)(raw) ? raw : canonicalizeSessionKeyForAgent(params.agentId, raw);
  return resolveSessionStoreKey({
    cfg: params.cfg,
    sessionKey: key,
    storeAgentId: params.agentId
  });
}
function resolveStoredSessionOwnerAgentId(params) {
  const canonicalKey = resolveStoredSessionKeyForAgentStore(params);
  if (canonicalKey === "global" || canonicalKey === "unknown") return null;
  return resolveSessionStoreAgentId(params.cfg, canonicalKey);
}
function canonicalizeSpawnedByForAgent(cfg, agentId, spawnedBy) {
  const raw = (0, _stringCoerceDyL154ka.c)(spawnedBy) ?? "";
  if (!raw) return;
  const lower = (0, _stringCoerceDyL154ka.a)(raw);
  if (lower === "global" || lower === "unknown") return lower;
  let result;
  const normalized = (0, _sessionKeyUtilsCe_xWkNq.o)(raw);
  if (normalized.startsWith("agent:")) result = normalized;else
  result = `agent:${(0, _sessionKeyBte0mmcq.l)(agentId)}:${normalized}`;
  const parsed = (0, _sessionKeyUtilsCe_xWkNq.c)(result);
  return (0, _mainSessionD3q_5w0B.t)({
    cfg,
    agentId: parsed?.agentId ? (0, _sessionKeyBte0mmcq.l)(parsed.agentId) : agentId,
    sessionKey: result
  });
}
//#endregion
//#region src/config/sessions/combined-store-gateway.ts
function isStorePathTemplate(store) {
  return typeof store === "string" && store.includes("{agentId}");
}
function mergeSessionEntryIntoCombined(params) {
  const { cfg, combined, entry, agentId, canonicalKey } = params;
  const existing = combined[canonicalKey];
  if (existing && (existing.updatedAt ?? 0) > (entry.updatedAt ?? 0)) {
    const spawnedBy = canonicalizeSpawnedByForAgent(cfg, agentId, existing.spawnedBy ?? entry.spawnedBy);
    combined[canonicalKey] = {
      ...entry,
      ...existing,
      spawnedBy
    };
    return;
  }
  const spawnedBy = canonicalizeSpawnedByForAgent(cfg, agentId, entry.spawnedBy ?? existing?.spawnedBy);
  if (!existing && entry.spawnedBy === spawnedBy) combined[canonicalKey] = entry;else
  combined[canonicalKey] = {
    ...existing,
    ...entry,
    spawnedBy
  };
}
function loadCombinedSessionStoreForGateway(cfg, opts = {}) {
  const storeConfig = cfg.session?.store;
  if (storeConfig && !isStorePathTemplate(storeConfig)) {
    const storePath = (0, _pathsBg3PO6Gj.u)(storeConfig);
    const defaultAgentId = (0, _sessionKeyBte0mmcq.l)((0, _agentScopeConfigCMp71_.c)(cfg));
    const store = (0, _storeLoadZ4thf6ld.t)(storePath, { clone: false });
    const combined = {};
    for (const [key, entry] of Object.entries(store)) mergeSessionEntryIntoCombined({
      cfg,
      combined,
      entry,
      agentId: defaultAgentId,
      canonicalKey: resolveStoredSessionKeyForAgentStore({
        cfg,
        agentId: defaultAgentId,
        sessionKey: key
      })
    });
    return {
      storePath,
      store: combined
    };
  }
  const requestedAgentId = typeof opts.agentId === "string" && opts.agentId.trim() ? (0, _sessionKeyBte0mmcq.l)(opts.agentId) : void 0;
  const targets = requestedAgentId ? (0, _targetsB5o7Ubgb.n)(cfg, requestedAgentId) : opts.configuredAgentsOnly === true ? (0, _targetsB5o7Ubgb.a)(cfg, { allAgents: true }) : (0, _targetsB5o7Ubgb.i)(cfg);
  const combined = {};
  for (const target of targets) {
    const agentId = target.agentId;
    const storePath = target.storePath;
    const store = (0, _storeLoadZ4thf6ld.t)(storePath, { clone: false });
    for (const [key, entry] of Object.entries(store)) mergeSessionEntryIntoCombined({
      cfg,
      combined,
      entry,
      agentId,
      canonicalKey: resolveStoredSessionKeyForAgentStore({
        cfg,
        agentId,
        sessionKey: key
      })
    });
  }
  return {
    storePath: targets.length === 1 ? targets[0].storePath : typeof storeConfig === "string" && storeConfig.trim() ? storeConfig.trim() : "(multiple)",
    store: combined
  };
}
//#endregion /* v9-90aa4ab20552a5bf */
