"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.u = exports.t = exports.s = exports.r = exports.p = exports.o = exports.n = exports.l = exports.i = exports.f = exports.d = exports.c = exports.a = void 0;var _stringCoerceDyL154ka = require("./string-coerce-DyL154ka.js");
var _prototypeKeysGIgii6VQ = require("./prototype-keys-gIgii6VQ.js");
var _schemasDel5uzR = require("./schemas-Del5uzR8.js");
var _compatBCpUj7Jq = require("./compat-bCpUj7Jq.js");
var _zodSchemaCoreD7Y_eqdd = require("./zod-schema.core-D7Y_eqdd.js");
var _zodSchemaSensitive3GVmnUbm = require("./zod-schema.sensitive-3GVmnUbm.js");
var _parseDurationCD4d_yk = require("./parse-duration-CD4d_yk2.js");
var _networkModeBsO8gR = require("./network-mode-BsO8g-R7.js");
//#region src/config/zod-schema.agent-model.ts
const AgentModelSchema = exports.f = (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Tn)({
  primary: (0, _schemasDel5uzR.Rn)().optional(),
  fallbacks: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional()
}).strict()]);
const AgentToolModelSchema = exports.p = (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Tn)({
  primary: (0, _schemasDel5uzR.Rn)().optional(),
  fallbacks: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  timeoutMs: (0, _schemasDel5uzR.wn)().int().positive().optional()
}).strict()]);
//#endregion
//#region src/config/zod-schema.agent-runtime.ts
function validateSandboxBindEntries(binds, ctx) {
  if (!binds) return;
  for (let i = 0; i < binds.length; i += 1) {
    const bind = (0, _stringCoerceDyL154ka.c)(binds[i]) ?? "";
    if (!bind) {
      ctx.addIssue({
        code: _compatBCpUj7Jq.n.custom,
        path: ["binds", i],
        message: "Sandbox security: bind mount entry must be a non-empty string."
      });
      continue;
    }
    const parsed = (0, _networkModeBsO8gR.c)(bind);
    const source = (parsed ? parsed.host : bind).trim();
    if (!(0, _networkModeBsO8gR.a)(source)) ctx.addIssue({
      code: _compatBCpUj7Jq.n.custom,
      path: ["binds", i],
      message: `Sandbox security: bind mount "${bind}" uses a non-absolute source path "${source}". Only absolute POSIX or Windows drive-letter paths are supported for sandbox binds.`
    });
  }
}
const AgentRunRetriesConfigSchema = exports.i = (0, _schemasDel5uzR.Tn)({
  base: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  perProfile: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
  min: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  max: (0, _schemasDel5uzR.wn)().int().positive().optional()
}).strict().refine((data) => {
  if (data.min !== void 0 && data.max !== void 0) return data.max >= data.min;
  return true;
}, {
  message: "max must be greater than or equal to min",
  path: ["max"]
});
const HeartbeatSchema = exports.c = (0, _schemasDel5uzR.Tn)({
  every: (0, _schemasDel5uzR.Rn)().optional(),
  activeHours: (0, _schemasDel5uzR.Tn)({
    start: (0, _schemasDel5uzR.Rn)().optional(),
    end: (0, _schemasDel5uzR.Rn)().optional(),
    timezone: (0, _schemasDel5uzR.Rn)().optional()
  }).strict().optional(),
  model: (0, _schemasDel5uzR.Rn)().optional(),
  session: (0, _schemasDel5uzR.Rn)().optional(),
  includeReasoning: (0, _schemasDel5uzR.At)().optional(),
  target: (0, _schemasDel5uzR.Rn)().optional(),
  directPolicy: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("allow"), (0, _schemasDel5uzR.dn)("block")]).optional(),
  to: (0, _schemasDel5uzR.Rn)().optional(),
  accountId: (0, _schemasDel5uzR.Rn)().optional(),
  prompt: (0, _schemasDel5uzR.Rn)().optional(),
  includeSystemPromptSection: (0, _schemasDel5uzR.At)().optional(),
  ackMaxChars: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
  suppressToolErrorWarnings: (0, _schemasDel5uzR.At)().optional(),
  timeoutSeconds: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  lightContext: (0, _schemasDel5uzR.At)().optional(),
  isolatedSession: (0, _schemasDel5uzR.At)().optional(),
  skipWhenBusy: (0, _schemasDel5uzR.At)().optional()
}).strict().superRefine((val, ctx) => {
  if (!val.every) return;
  try {
    (0, _parseDurationCD4d_yk.t)(val.every, { defaultUnit: "m" });
  } catch {
    ctx.addIssue({
      code: _compatBCpUj7Jq.n.custom,
      path: ["every"],
      message: "invalid duration (use ms, s, m, h)"
    });
  }
  const active = val.activeHours;
  if (!active) return;
  const timePattern = /^([01]\d|2[0-3]|24):([0-5]\d)$/;
  const validateTime = (raw, opts, path) => {
    if (!raw) return;
    if (!timePattern.test(raw)) {
      ctx.addIssue({
        code: _compatBCpUj7Jq.n.custom,
        path: ["activeHours", path],
        message: "invalid time (use \"HH:MM\" 24h format)"
      });
      return;
    }
    const [hourStr, minuteStr] = raw.split(":");
    const hour = Number(hourStr);
    const minute = Number(minuteStr);
    if (hour === 24 && minute !== 0) {
      ctx.addIssue({
        code: _compatBCpUj7Jq.n.custom,
        path: ["activeHours", path],
        message: "invalid time (24:00 is the only allowed 24:xx value)"
      });
      return;
    }
    if (hour === 24 && !opts.allow24) ctx.addIssue({
      code: _compatBCpUj7Jq.n.custom,
      path: ["activeHours", path],
      message: "invalid time (start cannot be 24:00)"
    });
  };
  validateTime(active.start, { allow24: false }, "start");
  validateTime(active.end, { allow24: true }, "end");
}).optional();
const SandboxDockerSchema = (0, _schemasDel5uzR.Tn)({
  image: (0, _schemasDel5uzR.Rn)().optional(),
  containerPrefix: (0, _schemasDel5uzR.Rn)().optional(),
  workdir: (0, _schemasDel5uzR.Rn)().optional(),
  readOnlyRoot: (0, _schemasDel5uzR.At)().optional(),
  tmpfs: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  network: (0, _schemasDel5uzR.Rn)().optional(),
  user: (0, _schemasDel5uzR.Rn)().optional(),
  capDrop: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  env: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Rn)()).optional(),
  setupCommand: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)())]).transform((value) => Array.isArray(value) ? value.join("\n") : value).optional(),
  pidsLimit: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  memory: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.wn)()]).optional(),
  memorySwap: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.wn)()]).optional(),
  cpus: (0, _schemasDel5uzR.wn)().positive().optional(),
  gpus: (0, _schemasDel5uzR.Rn)().min(1).optional(),
  ulimits: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.Rn)(),
  (0, _schemasDel5uzR.wn)(),
  (0, _schemasDel5uzR.Tn)({
    soft: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
    hard: (0, _schemasDel5uzR.wn)().int().nonnegative().optional()
  }).strict()]
  )).optional(),
  seccompProfile: (0, _schemasDel5uzR.Rn)().optional(),
  apparmorProfile: (0, _schemasDel5uzR.Rn)().optional(),
  dns: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  extraHosts: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  binds: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  dangerouslyAllowReservedContainerTargets: (0, _schemasDel5uzR.At)().optional(),
  dangerouslyAllowExternalBindSources: (0, _schemasDel5uzR.At)().optional(),
  dangerouslyAllowContainerNamespaceJoin: (0, _schemasDel5uzR.At)().optional()
}).strict().superRefine((data, ctx) => {
  validateSandboxBindEntries(data.binds, ctx);
  const blockedNetworkReason = (0, _networkModeBsO8gR.t)({
    network: data.network,
    allowContainerNamespaceJoin: data.dangerouslyAllowContainerNamespaceJoin === true
  });
  if (blockedNetworkReason === "host") ctx.addIssue({
    code: _compatBCpUj7Jq.n.custom,
    path: ["network"],
    message: "Sandbox security: network mode \"host\" is blocked. Use \"bridge\" or \"none\" instead."
  });
  if (blockedNetworkReason === "container_namespace_join") ctx.addIssue({
    code: _compatBCpUj7Jq.n.custom,
    path: ["network"],
    message: "Sandbox security: network mode \"container:*\" is blocked by default. Use a custom bridge network, or set dangerouslyAllowContainerNamespaceJoin=true only when you fully trust this runtime."
  });
  if ((0, _stringCoerceDyL154ka.a)(data.seccompProfile ?? "") === "unconfined") ctx.addIssue({
    code: _compatBCpUj7Jq.n.custom,
    path: ["seccompProfile"],
    message: "Sandbox security: seccomp profile \"unconfined\" is blocked. Use a custom seccomp profile file or omit this setting."
  });
  if ((0, _stringCoerceDyL154ka.a)(data.apparmorProfile ?? "") === "unconfined") ctx.addIssue({
    code: _compatBCpUj7Jq.n.custom,
    path: ["apparmorProfile"],
    message: "Sandbox security: apparmor profile \"unconfined\" is blocked. Use a named AppArmor profile or omit this setting."
  });
}).optional();
const SandboxBrowserSchema = (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  image: (0, _schemasDel5uzR.Rn)().optional(),
  containerPrefix: (0, _schemasDel5uzR.Rn)().optional(),
  network: (0, _schemasDel5uzR.Rn)().optional(),
  cdpPort: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  cdpSourceRange: (0, _schemasDel5uzR.Rn)().optional(),
  vncPort: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  noVncPort: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  headless: (0, _schemasDel5uzR.At)().optional(),
  enableNoVnc: (0, _schemasDel5uzR.At)().optional(),
  allowHostControl: (0, _schemasDel5uzR.At)().optional(),
  autoStart: (0, _schemasDel5uzR.At)().optional(),
  autoStartTimeoutMs: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  binds: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional()
}).superRefine((data, ctx) => {
  validateSandboxBindEntries(data.binds, ctx);
  if ((0, _stringCoerceDyL154ka.a)(data.network ?? "") === "host") ctx.addIssue({
    code: _compatBCpUj7Jq.n.custom,
    path: ["network"],
    message: "Sandbox security: browser network mode \"host\" is blocked. Use \"bridge\" or a custom bridge network instead."
  });
}).strict().optional();
const SandboxPruneSchema = (0, _schemasDel5uzR.Tn)({
  idleHours: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
  maxAgeDays: (0, _schemasDel5uzR.wn)().int().nonnegative().optional()
}).strict().optional();
const AgentContextLimitsSchema = exports.t = (0, _schemasDel5uzR.Tn)({
  memoryGetMaxChars: (0, _schemasDel5uzR.wn)().int().min(1).max(25e4).optional(),
  memoryGetDefaultLines: (0, _schemasDel5uzR.wn)().int().min(1).max(5e3).optional(),
  toolResultMaxChars: (0, _schemasDel5uzR.wn)().int().min(1).max(25e4).optional(),
  postCompactionMaxChars: (0, _schemasDel5uzR.wn)().int().min(1).max(5e4).optional()
}).strict().optional();
const AgentSkillsLimitsSchema = (0, _schemasDel5uzR.Tn)({ maxSkillsPromptChars: (0, _schemasDel5uzR.wn)().int().min(0).optional() }).strict().optional();
const ToolPolicySchema = exports.u = (0, _schemasDel5uzR.Tn)({
  allow: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  alsoAllow: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  deny: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional()
}).strict().superRefine((value, ctx) => {
  if (value.allow && value.allow.length > 0 && value.alsoAllow && value.alsoAllow.length > 0) ctx.addIssue({
    code: _compatBCpUj7Jq.n.custom,
    message: "tools policy cannot set both allow and alsoAllow in the same scope (merge alsoAllow into allow, or remove allow and use profile + alsoAllow)"
  });
}).optional();
const ToolPolicyBySenderSchema = (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), ToolPolicySchema).optional();
const TrimmedOptionalConfigStringSchema = (0, _schemasDel5uzR.Rn)().transform((value) => {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : void 0;
}).optional();
const CodexAllowedDomainsSchema = (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).transform((values) => {
  const deduped = [...new Set(values.map((value) => value.trim()).filter((value) => value.length > 0))];
  return deduped.length > 0 ? deduped : void 0;
}).optional();
const CodexUserLocationSchema = (0, _schemasDel5uzR.Tn)({
  country: TrimmedOptionalConfigStringSchema,
  region: TrimmedOptionalConfigStringSchema,
  city: TrimmedOptionalConfigStringSchema,
  timezone: TrimmedOptionalConfigStringSchema
}).strict().transform((value) => {
  return value.country || value.region || value.city || value.timezone ? value : void 0;
}).optional();
const LEGACY_WEB_SEARCH_PROVIDER_CONFIG_KEYS = new Set([
"brave",
"duckduckgo",
"exa",
"firecrawl",
"gemini",
"grok",
"kimi",
"minimax",
"ollama",
"perplexity",
"searxng",
"tavily"]
);
function isPlainRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
const BLOCKED_WEB_SEARCH_KEYS_ISSUE_FIELD = "__openclawBlockedWebSearchKeys";
const ToolsWebSchema = (0, _schemasDel5uzR.Tn)({
  search: (0, _schemasDel5uzR.An)((value) => {
    if (!isPlainRecord(value)) return value;
    const blockedKeys = Object.getOwnPropertyNames(value).filter((key) => (0, _prototypeKeysGIgii6VQ.t)(key));
    if (blockedKeys.length === 0) return value;
    return {
      ...value,
      [BLOCKED_WEB_SEARCH_KEYS_ISSUE_FIELD]: blockedKeys
    };
  }, (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    provider: (0, _schemasDel5uzR.Rn)().optional(),
    maxResults: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    timeoutSeconds: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    cacheTtlMinutes: (0, _schemasDel5uzR.wn)().nonnegative().optional(),
    apiKey: _zodSchemaCoreD7Y_eqdd.C.optional().register(_zodSchemaSensitive3GVmnUbm.t),
    openaiCodex: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      mode: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("cached"), (0, _schemasDel5uzR.dn)("live")]).optional(),
      allowedDomains: CodexAllowedDomainsSchema,
      contextSize: (0, _schemasDel5uzR.Xn)([
      (0, _schemasDel5uzR.dn)("low"),
      (0, _schemasDel5uzR.dn)("medium"),
      (0, _schemasDel5uzR.dn)("high")]
      ).optional(),
      userLocation: CodexUserLocationSchema
    }).strict().optional()
  }).catchall((0, _schemasDel5uzR.Zn)()).superRefine((value, ctx) => {
    const blockedKeys = value[BLOCKED_WEB_SEARCH_KEYS_ISSUE_FIELD];
    if (Array.isArray(blockedKeys)) for (const key of blockedKeys) {
      if (typeof key !== "string") continue;
      ctx.addIssue({
        code: _compatBCpUj7Jq.n.custom,
        path: [key],
        message: "tools.web.search must not contain blocked object keys"
      });
    }
    for (const [key, entry] of Object.entries(value)) {
      if (key === BLOCKED_WEB_SEARCH_KEYS_ISSUE_FIELD || (0, _prototypeKeysGIgii6VQ.t)(key)) continue;
      if (LEGACY_WEB_SEARCH_PROVIDER_CONFIG_KEYS.has(key) && isPlainRecord(entry)) ctx.addIssue({
        code: _compatBCpUj7Jq.n.custom,
        path: [key],
        message: "legacy web_search provider config must use plugins.entries.<plugin>.config.webSearch"
      });
    }
  })).optional(),
  fetch: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    provider: (0, _schemasDel5uzR.Rn)().optional(),
    maxChars: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    maxCharsCap: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    maxResponseBytes: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    timeoutSeconds: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    cacheTtlMinutes: (0, _schemasDel5uzR.wn)().nonnegative().optional(),
    maxRedirects: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
    userAgent: (0, _schemasDel5uzR.Rn)().optional(),
    readability: (0, _schemasDel5uzR.At)().optional(),
    useTrustedEnvProxy: (0, _schemasDel5uzR.At)().optional(),
    ssrfPolicy: (0, _schemasDel5uzR.Tn)({
      allowRfc2544BenchmarkRange: (0, _schemasDel5uzR.At)().optional(),
      allowIpv6UniqueLocalRange: (0, _schemasDel5uzR.At)().optional()
    }).strict().optional(),
    firecrawl: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      apiKey: _zodSchemaCoreD7Y_eqdd.C.optional().register(_zodSchemaSensitive3GVmnUbm.t),
      baseUrl: (0, _schemasDel5uzR.Rn)().optional(),
      onlyMainContent: (0, _schemasDel5uzR.At)().optional(),
      maxAgeMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
      timeoutSeconds: (0, _schemasDel5uzR.wn)().int().positive().optional()
    }).strict().optional()
  }).strict().optional(),
  x_search: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    model: (0, _schemasDel5uzR.Rn)().optional(),
    inlineCitations: (0, _schemasDel5uzR.At)().optional(),
    maxTurns: (0, _schemasDel5uzR.wn)().int().optional(),
    timeoutSeconds: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    cacheTtlMinutes: (0, _schemasDel5uzR.wn)().nonnegative().optional()
  }).strict().optional()
}).strict().optional();
const ToolProfileSchema = (0, _schemasDel5uzR.Xn)([
(0, _schemasDel5uzR.dn)("minimal"),
(0, _schemasDel5uzR.dn)("coding"),
(0, _schemasDel5uzR.dn)("messaging"),
(0, _schemasDel5uzR.dn)("full")]
).optional();
function addAllowAlsoAllowConflictIssue(value, ctx, message) {
  if (value.allow && value.allow.length > 0 && value.alsoAllow && value.alsoAllow.length > 0) ctx.addIssue({
    code: _compatBCpUj7Jq.n.custom,
    message
  });
}
const ToolPolicyWithProfileSchema = (0, _schemasDel5uzR.Tn)({
  allow: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  alsoAllow: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  deny: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  profile: ToolProfileSchema
}).strict().superRefine((value, ctx) => {
  addAllowAlsoAllowConflictIssue(value, ctx, "tools.byProvider policy cannot set both allow and alsoAllow in the same scope (merge alsoAllow into allow, or remove allow and use profile + alsoAllow)");
});
const ElevatedAllowFromSchema = exports.s = (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.wn)()]))).optional();
const ToolExecApplyPatchSchema = (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  workspaceOnly: (0, _schemasDel5uzR.At)().optional(),
  allowModels: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional()
}).strict().optional();
const ToolExecSafeBinProfileSchema = (0, _schemasDel5uzR.Tn)({
  minPositional: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
  maxPositional: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
  allowedValueFlags: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  deniedFlags: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional()
}).strict();
const ToolExecBaseShape = {
  host: (0, _schemasDel5uzR.yt)([
  "auto",
  "sandbox",
  "gateway",
  "node"]
  ).optional(),
  security: (0, _schemasDel5uzR.yt)([
  "deny",
  "allowlist",
  "full"]
  ).optional(),
  ask: (0, _schemasDel5uzR.yt)([
  "off",
  "on-miss",
  "always"]
  ).optional(),
  node: (0, _schemasDel5uzR.Rn)().optional(),
  pathPrepend: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  safeBins: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  strictInlineEval: (0, _schemasDel5uzR.At)().optional(),
  commandHighlighting: (0, _schemasDel5uzR.At)().optional(),
  safeBinTrustedDirs: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  safeBinProfiles: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), ToolExecSafeBinProfileSchema).optional(),
  backgroundMs: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  timeoutSec: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  cleanupMs: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  notifyOnExit: (0, _schemasDel5uzR.At)().optional(),
  notifyOnExitEmptySuccess: (0, _schemasDel5uzR.At)().optional(),
  applyPatch: ToolExecApplyPatchSchema
};
const AgentToolExecSchema = (0, _schemasDel5uzR.Tn)({
  ...ToolExecBaseShape,
  approvalRunningNoticeMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional()
}).strict().optional();
const ToolExecSchema = (0, _schemasDel5uzR.Tn)(ToolExecBaseShape).strict().optional();
const ToolFsSchema = (0, _schemasDel5uzR.Tn)({ workspaceOnly: (0, _schemasDel5uzR.At)().optional() }).strict().optional();
const ToolLoopDetectionDetectorSchema = (0, _schemasDel5uzR.Tn)({
  genericRepeat: (0, _schemasDel5uzR.At)().optional(),
  knownPollNoProgress: (0, _schemasDel5uzR.At)().optional(),
  pingPong: (0, _schemasDel5uzR.At)().optional()
}).strict().optional();
const ToolLoopPostCompactionGuardSchema = (0, _schemasDel5uzR.Tn)({ windowSize: (0, _schemasDel5uzR.wn)().int().positive().optional() }).strict().optional();
const ToolLoopDetectionSchema = (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  historySize: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  warningThreshold: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  unknownToolThreshold: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  criticalThreshold: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  globalCircuitBreakerThreshold: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  detectors: ToolLoopDetectionDetectorSchema,
  postCompactionGuard: ToolLoopPostCompactionGuardSchema
}).strict().superRefine((value, ctx) => {
  if (value.warningThreshold !== void 0 && value.criticalThreshold !== void 0 && value.warningThreshold >= value.criticalThreshold) ctx.addIssue({
    code: _compatBCpUj7Jq.n.custom,
    path: ["criticalThreshold"],
    message: "tools.loopDetection.warningThreshold must be lower than criticalThreshold."
  });
  if (value.criticalThreshold !== void 0 && value.globalCircuitBreakerThreshold !== void 0 && value.criticalThreshold >= value.globalCircuitBreakerThreshold) ctx.addIssue({
    code: _compatBCpUj7Jq.n.custom,
    path: ["globalCircuitBreakerThreshold"],
    message: "tools.loopDetection.criticalThreshold must be lower than globalCircuitBreakerThreshold."
  });
}).optional();
const ToolSearchSchema = (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.At)(), (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  mode: (0, _schemasDel5uzR.yt)(["code", "tools"]).optional(),
  codeTimeoutMs: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  searchDefaultLimit: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  maxSearchLimit: (0, _schemasDel5uzR.wn)().int().positive().optional()
}).strict()]).optional();
const CodeModeSchema = (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.At)(), (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  runtime: (0, _schemasDel5uzR.dn)("quickjs-wasi").optional(),
  mode: (0, _schemasDel5uzR.dn)("only").optional(),
  languages: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.yt)(["javascript", "typescript"])).optional(),
  timeoutMs: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  memoryLimitBytes: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  maxOutputBytes: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  maxSnapshotBytes: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  maxPendingToolCalls: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  snapshotTtlSeconds: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  searchDefaultLimit: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  maxSearchLimit: (0, _schemasDel5uzR.wn)().int().positive().optional()
}).strict()]).optional();
const SandboxSshSchema = (0, _schemasDel5uzR.Tn)({
  target: (0, _schemasDel5uzR.Rn)().min(1).optional(),
  command: (0, _schemasDel5uzR.Rn)().min(1).optional(),
  workspaceRoot: (0, _schemasDel5uzR.Rn)().min(1).optional(),
  strictHostKeyChecking: (0, _schemasDel5uzR.At)().optional(),
  updateHostKeys: (0, _schemasDel5uzR.At)().optional(),
  identityFile: (0, _schemasDel5uzR.Rn)().min(1).optional(),
  certificateFile: (0, _schemasDel5uzR.Rn)().min(1).optional(),
  knownHostsFile: (0, _schemasDel5uzR.Rn)().min(1).optional(),
  identityData: _zodSchemaCoreD7Y_eqdd.C.optional().register(_zodSchemaSensitive3GVmnUbm.t),
  certificateData: _zodSchemaCoreD7Y_eqdd.C.optional().register(_zodSchemaSensitive3GVmnUbm.t),
  knownHostsData: _zodSchemaCoreD7Y_eqdd.C.optional().register(_zodSchemaSensitive3GVmnUbm.t)
}).strict().optional();
const AgentSandboxSchema = exports.o = (0, _schemasDel5uzR.Tn)({
  mode: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("off"),
  (0, _schemasDel5uzR.dn)("non-main"),
  (0, _schemasDel5uzR.dn)("all")]
  ).optional(),
  backend: (0, _schemasDel5uzR.Rn)().min(1).optional(),
  workspaceAccess: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("none"),
  (0, _schemasDel5uzR.dn)("ro"),
  (0, _schemasDel5uzR.dn)("rw")]
  ).optional(),
  sessionToolsVisibility: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("spawned"), (0, _schemasDel5uzR.dn)("all")]).optional(),
  scope: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("session"),
  (0, _schemasDel5uzR.dn)("agent"),
  (0, _schemasDel5uzR.dn)("shared")]
  ).optional(),
  workspaceRoot: (0, _schemasDel5uzR.Rn)().optional(),
  docker: SandboxDockerSchema,
  ssh: SandboxSshSchema,
  browser: SandboxBrowserSchema,
  prune: SandboxPruneSchema
}).strict().superRefine((data, ctx) => {
  if ((0, _networkModeBsO8gR.t)({
    network: data.browser?.network,
    allowContainerNamespaceJoin: data.docker?.dangerouslyAllowContainerNamespaceJoin === true
  }) === "container_namespace_join") ctx.addIssue({
    code: _compatBCpUj7Jq.n.custom,
    path: ["browser", "network"],
    message: "Sandbox security: browser network mode \"container:*\" is blocked by default. Set sandbox.docker.dangerouslyAllowContainerNamespaceJoin=true only when you fully trust this runtime."
  });
}).optional();
const CommonToolPolicyFields = {
  profile: ToolProfileSchema,
  allow: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  alsoAllow: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  deny: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  byProvider: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), ToolPolicyWithProfileSchema).optional(),
  toolsBySender: ToolPolicyBySenderSchema
};
const MessageToolConfigSchema = (0, _schemasDel5uzR.Tn)({
  allowCrossContextSend: (0, _schemasDel5uzR.At)().optional(),
  crossContext: (0, _schemasDel5uzR.Tn)({
    allowWithinProvider: (0, _schemasDel5uzR.At)().optional(),
    allowAcrossProviders: (0, _schemasDel5uzR.At)().optional(),
    marker: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      prefix: (0, _schemasDel5uzR.Rn)().optional(),
      suffix: (0, _schemasDel5uzR.Rn)().optional()
    }).strict().optional()
  }).strict().optional(),
  actions: (0, _schemasDel5uzR.Tn)({ allow: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional() }).strict().optional(),
  broadcast: (0, _schemasDel5uzR.Tn)({ enabled: (0, _schemasDel5uzR.At)().optional() }).strict().optional()
}).strict().optional();
const AgentToolsSchema = (0, _schemasDel5uzR.Tn)({
  ...CommonToolPolicyFields,
  codeMode: CodeModeSchema,
  elevated: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    allowFrom: ElevatedAllowFromSchema
  }).strict().optional(),
  exec: AgentToolExecSchema,
  fs: ToolFsSchema,
  loopDetection: ToolLoopDetectionSchema,
  message: MessageToolConfigSchema,
  sandbox: (0, _schemasDel5uzR.Tn)({ tools: ToolPolicySchema }).strict().optional()
}).strict().superRefine((value, ctx) => {
  addAllowAlsoAllowConflictIssue(value, ctx, "agent tools cannot set both allow and alsoAllow in the same scope (merge alsoAllow into allow, or remove allow and use profile + alsoAllow)");
}).optional();
const MemorySearchSchema = exports.l = (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  sources: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("memory"), (0, _schemasDel5uzR.dn)("sessions")])).optional(),
  extraPaths: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  qmd: (0, _schemasDel5uzR.Tn)({ extraCollections: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Tn)({
      path: (0, _schemasDel5uzR.Rn)(),
      name: (0, _schemasDel5uzR.Rn)().optional(),
      pattern: (0, _schemasDel5uzR.Rn)().optional()
    }).strict()).optional() }).strict().optional(),
  multimodal: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    modalities: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Xn)([
    (0, _schemasDel5uzR.dn)("image"),
    (0, _schemasDel5uzR.dn)("audio"),
    (0, _schemasDel5uzR.dn)("all")]
    )).optional(),
    maxFileBytes: (0, _schemasDel5uzR.wn)().int().positive().optional()
  }).strict().optional(),
  experimental: (0, _schemasDel5uzR.Tn)({ sessionMemory: (0, _schemasDel5uzR.At)().optional() }).strict().optional(),
  provider: (0, _schemasDel5uzR.Rn)().optional(),
  remote: (0, _schemasDel5uzR.Tn)({
    baseUrl: (0, _schemasDel5uzR.Rn)().optional(),
    apiKey: _zodSchemaCoreD7Y_eqdd.C.optional().register(_zodSchemaSensitive3GVmnUbm.t),
    headers: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Rn)()).optional(),
    nonBatchConcurrency: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    batch: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      wait: (0, _schemasDel5uzR.At)().optional(),
      concurrency: (0, _schemasDel5uzR.wn)().int().positive().optional(),
      pollIntervalMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
      timeoutMinutes: (0, _schemasDel5uzR.wn)().int().positive().optional()
    }).strict().optional()
  }).strict().optional(),
  fallback: (0, _schemasDel5uzR.Rn)().optional(),
  model: (0, _schemasDel5uzR.Rn)().optional(),
  inputType: (0, _schemasDel5uzR.Rn)().min(1).optional(),
  queryInputType: (0, _schemasDel5uzR.Rn)().min(1).optional(),
  documentInputType: (0, _schemasDel5uzR.Rn)().min(1).optional(),
  outputDimensionality: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  local: (0, _schemasDel5uzR.Tn)({
    modelPath: (0, _schemasDel5uzR.Rn)().optional(),
    modelCacheDir: (0, _schemasDel5uzR.Rn)().optional(),
    contextSize: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.wn)().int().positive(), (0, _schemasDel5uzR.dn)("auto")]).optional()
  }).strict().optional(),
  store: (0, _schemasDel5uzR.Tn)({
    driver: (0, _schemasDel5uzR.dn)("sqlite").optional(),
    path: (0, _schemasDel5uzR.Rn)().optional(),
    fts: (0, _schemasDel5uzR.Tn)({ tokenizer: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("unicode61"), (0, _schemasDel5uzR.dn)("trigram")]).optional() }).strict().optional(),
    vector: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      extensionPath: (0, _schemasDel5uzR.Rn)().optional()
    }).strict().optional()
  }).strict().optional(),
  chunking: (0, _schemasDel5uzR.Tn)({
    tokens: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    overlap: (0, _schemasDel5uzR.wn)().int().nonnegative().optional()
  }).strict().optional(),
  sync: (0, _schemasDel5uzR.Tn)({
    onSessionStart: (0, _schemasDel5uzR.At)().optional(),
    onSearch: (0, _schemasDel5uzR.At)().optional(),
    watch: (0, _schemasDel5uzR.At)().optional(),
    watchDebounceMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
    intervalMinutes: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
    embeddingBatchTimeoutSeconds: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    sessions: (0, _schemasDel5uzR.Tn)({
      deltaBytes: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
      deltaMessages: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
      postCompactionForce: (0, _schemasDel5uzR.At)().optional()
    }).strict().optional()
  }).strict().optional(),
  query: (0, _schemasDel5uzR.Tn)({
    maxResults: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    minScore: (0, _schemasDel5uzR.wn)().min(0).max(1).optional(),
    hybrid: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      vectorWeight: (0, _schemasDel5uzR.wn)().min(0).max(1).optional(),
      textWeight: (0, _schemasDel5uzR.wn)().min(0).max(1).optional(),
      candidateMultiplier: (0, _schemasDel5uzR.wn)().int().positive().optional(),
      mmr: (0, _schemasDel5uzR.Tn)({
        enabled: (0, _schemasDel5uzR.At)().optional(),
        lambda: (0, _schemasDel5uzR.wn)().min(0).max(1).optional()
      }).strict().optional(),
      temporalDecay: (0, _schemasDel5uzR.Tn)({
        enabled: (0, _schemasDel5uzR.At)().optional(),
        halfLifeDays: (0, _schemasDel5uzR.wn)().int().positive().optional()
      }).strict().optional()
    }).strict().optional()
  }).strict().optional(),
  cache: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    maxEntries: (0, _schemasDel5uzR.wn)().int().positive().optional()
  }).strict().optional()
}).strict().optional();
const AgentRuntimeAcpSchema = (0, _schemasDel5uzR.Tn)({
  agent: (0, _schemasDel5uzR.Rn)().optional(),
  backend: (0, _schemasDel5uzR.Rn)().optional(),
  mode: (0, _schemasDel5uzR.yt)(["persistent", "oneshot"]).optional(),
  cwd: (0, _schemasDel5uzR.Rn)().optional()
}).strict().optional();
const AgentRuntimeSchema = (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Tn)({ type: (0, _schemasDel5uzR.dn)("embedded") }).strict(), (0, _schemasDel5uzR.Tn)({
  type: (0, _schemasDel5uzR.dn)("acp"),
  acp: AgentRuntimeAcpSchema
}).strict()]).optional();
const AgentEmbeddedHarnessSchema = exports.n = (0, _schemasDel5uzR.Tn)({ runtime: (0, _schemasDel5uzR.Rn)().optional() }).strict().optional();
const AgentRuntimePolicySchema = exports.a = (0, _schemasDel5uzR.Tn)({ id: (0, _schemasDel5uzR.Rn)().optional() }).strict().optional();
const AgentEntrySchema = exports.r = (0, _schemasDel5uzR.Tn)({
  id: (0, _schemasDel5uzR.Rn)(),
  default: (0, _schemasDel5uzR.At)().optional(),
  name: (0, _schemasDel5uzR.Rn)().optional(),
  description: (0, _schemasDel5uzR.Rn)().optional(),
  workspace: (0, _schemasDel5uzR.Rn)().optional(),
  agentDir: (0, _schemasDel5uzR.Rn)().optional(),
  systemPromptOverride: (0, _schemasDel5uzR.Rn)().optional(),
  agentRuntime: AgentRuntimePolicySchema,
  embeddedHarness: AgentEmbeddedHarnessSchema,
  model: AgentModelSchema.optional(),
  models: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Tn)({
    alias: (0, _schemasDel5uzR.Rn)().optional(),
    params: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Zn)()).optional(),
    agentRuntime: AgentRuntimePolicySchema,
    streaming: (0, _schemasDel5uzR.At)().optional()
  }).strict()).optional(),
  thinkingDefault: (0, _schemasDel5uzR.yt)([
  "off",
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh",
  "adaptive",
  "max"]
  ).optional(),
  verboseDefault: (0, _schemasDel5uzR.yt)([
  "off",
  "on",
  "full"]
  ).optional(),
  toolProgressDetail: (0, _schemasDel5uzR.yt)(["explain", "raw"]).optional(),
  reasoningDefault: (0, _schemasDel5uzR.yt)([
  "on",
  "off",
  "stream"]
  ).optional(),
  fastModeDefault: (0, _schemasDel5uzR.At)().optional(),
  contextInjection: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("always"),
  (0, _schemasDel5uzR.dn)("continuation-skip"),
  (0, _schemasDel5uzR.dn)("never")]
  ).optional(),
  bootstrapMaxChars: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  bootstrapTotalMaxChars: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  experimental: (0, _schemasDel5uzR.Tn)({ localModelLean: (0, _schemasDel5uzR.At)().optional() }).strict().optional(),
  skills: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  memorySearch: MemorySearchSchema,
  humanDelay: _zodSchemaCoreD7Y_eqdd.d.optional(),
  tts: _zodSchemaCoreD7Y_eqdd.j,
  skillsLimits: AgentSkillsLimitsSchema,
  contextLimits: AgentContextLimitsSchema,
  contextTokens: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  heartbeat: HeartbeatSchema,
  identity: _zodSchemaCoreD7Y_eqdd.f,
  groupChat: _zodSchemaCoreD7Y_eqdd.c,
  subagents: (0, _schemasDel5uzR.Tn)({
    delegationMode: (0, _schemasDel5uzR.yt)(["suggest", "prefer"]).optional(),
    allowAgents: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
    model: AgentModelSchema.optional(),
    thinking: (0, _schemasDel5uzR.Rn)().optional(),
    requireAgentId: (0, _schemasDel5uzR.At)().optional()
  }).strict().optional(),
  runRetries: AgentRunRetriesConfigSchema.optional(),
  embeddedPi: (0, _schemasDel5uzR.Tn)({ executionContract: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("default"), (0, _schemasDel5uzR.dn)("strict-agentic")]).optional() }).strict().optional(),
  sandbox: AgentSandboxSchema,
  params: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Zn)()).optional(),
  tools: AgentToolsSchema,
  runtime: AgentRuntimeSchema
}).strict();
const ToolsSchema = exports.d = (0, _schemasDel5uzR.Tn)({
  ...CommonToolPolicyFields,
  web: ToolsWebSchema,
  media: _zodSchemaCoreD7Y_eqdd.O,
  links: _zodSchemaCoreD7Y_eqdd.D,
  sessions: (0, _schemasDel5uzR.Tn)({ visibility: (0, _schemasDel5uzR.yt)([
    "self",
    "tree",
    "agent",
    "all"]
    ).optional() }).strict().optional(),
  loopDetection: ToolLoopDetectionSchema,
  toolSearch: ToolSearchSchema,
  codeMode: CodeModeSchema,
  message: MessageToolConfigSchema,
  agentToAgent: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    allow: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional()
  }).strict().optional(),
  elevated: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    allowFrom: ElevatedAllowFromSchema
  }).strict().optional(),
  exec: ToolExecSchema,
  fs: ToolFsSchema,
  subagents: (0, _schemasDel5uzR.Tn)({ tools: ToolPolicySchema }).strict().optional(),
  sandbox: (0, _schemasDel5uzR.Tn)({ tools: ToolPolicySchema }).strict().optional(),
  sessions_spawn: (0, _schemasDel5uzR.Tn)({ attachments: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      maxTotalBytes: (0, _schemasDel5uzR.wn)().optional(),
      maxFiles: (0, _schemasDel5uzR.wn)().optional(),
      maxFileBytes: (0, _schemasDel5uzR.wn)().optional(),
      retainOnSessionKeep: (0, _schemasDel5uzR.At)().optional()
    }).strict().optional() }).strict().optional(),
  experimental: (0, _schemasDel5uzR.Tn)({ planTool: (0, _schemasDel5uzR.At)().optional() }).strict().optional()
}).strict().superRefine((value, ctx) => {
  addAllowAlsoAllowConflictIssue(value, ctx, "tools cannot set both allow and alsoAllow in the same scope (merge alsoAllow into allow, or remove allow and use profile + alsoAllow)");
}).optional();
//#endregion /* v9-01279f68ba55d1c7 */
