"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.n = parseNonNegativeByteSize;exports.r = parseByteSize;exports.t = void 0;var _stringCoerceDyL154ka = require("./string-coerce-DyL154ka.js");
var _schemasDel5uzR = require("./schemas-Del5uzR8.js");
var _compatBCpUj7Jq = require("./compat-bCpUj7Jq.js");
var _zodSchemaInstallsD7BhBdmh = require("./zod-schema.installs-D7BhBdmh.js");
var _zodSchemaCoreD7Y_eqdd = require("./zod-schema.core-D7Y_eqdd.js");
var _zodSchemaSensitive3GVmnUbm = require("./zod-schema.sensitive-3GVmnUbm.js");
var _parseDurationCD4d_yk = require("./parse-duration-CD4d_yk2.js");
var _zodSchemaAgentRuntimeBq5CXVVg = require("./zod-schema.agent-runtime-Bq5CXVVg.js");
var _zodSchemaChannelsBJfpHgPH = require("./zod-schema.channels-BJfpHgPH.js");
var _nodePath = _interopRequireDefault(require("node:path"));function _interopRequireDefault(e) {return e && e.__esModule ? e : { default: e };}
//#region src/cli/parse-bytes.ts
const UNIT_MULTIPLIERS = {
  b: 1,
  kb: 1024,
  k: 1024,
  mb: 1024 ** 2,
  m: 1024 ** 2,
  gb: 1024 ** 3,
  g: 1024 ** 3,
  tb: 1024 ** 4,
  t: 1024 ** 4
};
function invalidByteSize(raw, reason) {
  const value = raw.trim() ? `"${raw}"` : "empty value";
  const prefix = reason ? `Invalid byte size (${reason}): ${value}.` : `Invalid byte size: ${value}.`;
  return /* @__PURE__ */new Error(`${prefix} Use values like 512kb, 10mb, 1gb, or 500.`);
}
function parseByteSize(raw, opts) {
  const trimmed = (0, _stringCoerceDyL154ka.a)((0, _stringCoerceDyL154ka.c)(raw) ?? "");
  if (!trimmed) throw invalidByteSize(raw, "empty");
  const m = /^(\d+(?:\.\d+)?)([a-z]+)?$/.exec(trimmed);
  if (!m) throw invalidByteSize(raw);
  const value = Number(m[1]);
  if (!Number.isFinite(value) || value < 0) throw invalidByteSize(raw);
  const unit = (0, _stringCoerceDyL154ka.a)(m[2] ?? opts?.defaultUnit ?? "b");
  const multiplier = UNIT_MULTIPLIERS[unit];
  if (!multiplier) throw invalidByteSize(raw, `unknown unit "${unit}"`);
  const bytes = Math.round(value * multiplier);
  if (!Number.isFinite(bytes)) throw invalidByteSize(raw);
  return bytes;
}
//#endregion
//#region src/config/control-ui-css.ts
const CSS_WIDTH_KEYWORDS = new Set([
"none",
"min-content",
"max-content"]
);
const CSS_WIDTH_FUNCTIONS = new Set([
"calc",
"clamp",
"fit-content",
"max",
"min"]
);
const CSS_WIDTH_UNITS = new Set([
"ch",
"em",
"rem",
"vh",
"vmax",
"vmin",
"vw",
"px"]
);
const CSS_WIDTH_ALLOWED_CHARS = /^[0-9A-Za-z.%+\-*/(),\s]+$/;
const CSS_WIDTH_IDENTIFIER_RE = /[A-Za-z][A-Za-z0-9-]*/g;
const CSS_WIDTH_SIMPLE_RE = /^(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|ch|vw|vh|vmin|vmax|%)$/i;
const CSS_WIDTH_MAX_LENGTH = 96;
function hasBalancedParentheses(value) {
  let depth = 0;
  for (const char of value) if (char === "(") depth++;else
  if (char === ")") {
    depth--;
    if (depth < 0) return false;
  }
  return depth === 0;
}
function hasAllowedIdentifiers(value) {
  for (const match of value.matchAll(CSS_WIDTH_IDENTIFIER_RE)) {
    const identifier = match[0].toLowerCase();
    if (!CSS_WIDTH_FUNCTIONS.has(identifier) && !CSS_WIDTH_KEYWORDS.has(identifier) && !CSS_WIDTH_UNITS.has(identifier)) return false;
  }
  return true;
}
function normalizeControlUiChatMessageMaxWidth(value) {
  return value.trim().replace(/\s+/g, " ");
}
function isValidControlUiChatMessageMaxWidth(value) {
  const normalized = normalizeControlUiChatMessageMaxWidth(value);
  if (normalized.length === 0 || normalized.length > CSS_WIDTH_MAX_LENGTH) return false;
  if (CSS_WIDTH_KEYWORDS.has(normalized.toLowerCase())) return true;
  if (CSS_WIDTH_SIMPLE_RE.test(normalized)) return true;
  if (!CSS_WIDTH_ALLOWED_CHARS.test(normalized)) return false;
  if (!hasBalancedParentheses(normalized) || !hasAllowedIdentifiers(normalized)) return false;
  return /^(?:calc|clamp|fit-content|max|min)\(.+\)$/i.test(normalized);
}
//#endregion
//#region src/config/byte-size.ts
/**
* Parse an optional byte-size value from config.
* Accepts non-negative numbers or strings like "2mb".
*/
function parseNonNegativeByteSize(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    const int = Math.floor(value);
    return int >= 0 ? int : null;
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return null;
    try {
      const bytes = parseByteSize(trimmed, { defaultUnit: "b" });
      return bytes >= 0 ? bytes : null;
    } catch {
      return null;
    }
  }
  return null;
}
function isValidNonNegativeByteSizeString(value) {
  return parseNonNegativeByteSize(value) !== null;
}
//#endregion
//#region src/config/zod-schema.agent-defaults.ts
const SilentReplyPolicySchema = (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("allow"), (0, _schemasDel5uzR.dn)("disallow")]);
const NonNegativeByteSizeSchema = (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.wn)().int().nonnegative(), (0, _schemasDel5uzR.Rn)().refine(isValidNonNegativeByteSizeString, "Expected byte size string like 2mb")]);
const OptionalBootstrapFileNameSchema = (0, _schemasDel5uzR.yt)([
"SOUL.md",
"USER.md",
"HEARTBEAT.md",
"IDENTITY.md"]
);
const SilentReplyPolicyConfigSchema = (0, _schemasDel5uzR.Tn)({
  group: SilentReplyPolicySchema.optional(),
  internal: SilentReplyPolicySchema.optional()
}).strict();
const AgentDefaultsSchema = (0, _schemasDel5uzR.Tn)({
  /** Global default provider params applied to all models before per-model and per-agent overrides. */
  params: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Zn)()).optional(),
  agentRuntime: _zodSchemaAgentRuntimeBq5CXVVg.a,
  embeddedHarness: _zodSchemaAgentRuntimeBq5CXVVg.n,
  model: _zodSchemaAgentRuntimeBq5CXVVg.f.optional(),
  imageModel: _zodSchemaAgentRuntimeBq5CXVVg.p.optional(),
  imageGenerationModel: _zodSchemaAgentRuntimeBq5CXVVg.p.optional(),
  videoGenerationModel: _zodSchemaAgentRuntimeBq5CXVVg.p.optional(),
  musicGenerationModel: _zodSchemaAgentRuntimeBq5CXVVg.p.optional(),
  mediaGenerationAutoProviderFallback: (0, _schemasDel5uzR.At)().optional(),
  pdfModel: _zodSchemaAgentRuntimeBq5CXVVg.p.optional(),
  pdfMaxBytesMb: (0, _schemasDel5uzR.wn)().positive().optional(),
  pdfMaxPages: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  models: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Tn)({
    alias: (0, _schemasDel5uzR.Rn)().optional(),
    /** Provider-specific API parameters (e.g., GLM-4.7 thinking mode). */
    params: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Zn)()).optional(),
    agentRuntime: _zodSchemaAgentRuntimeBq5CXVVg.a,
    /** Enable streaming for this model (default: true, false for Ollama to avoid SDK issue #1205). */
    streaming: (0, _schemasDel5uzR.At)().optional()
  }).strict()).optional(),
  workspace: (0, _schemasDel5uzR.Rn)().optional(),
  skills: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  silentReply: SilentReplyPolicyConfigSchema.optional(),
  repoRoot: (0, _schemasDel5uzR.Rn)().optional(),
  systemPromptOverride: (0, _schemasDel5uzR.Rn)().optional(),
  promptOverlays: (0, _schemasDel5uzR.Tn)({ gpt5: (0, _schemasDel5uzR.Tn)({ personality: (0, _schemasDel5uzR.Xn)([
      (0, _schemasDel5uzR.dn)("friendly"),
      (0, _schemasDel5uzR.dn)("on"),
      (0, _schemasDel5uzR.dn)("off")]
      ).optional() }).strict().optional() }).strict().optional(),
  skipBootstrap: (0, _schemasDel5uzR.At)().optional(),
  skipOptionalBootstrapFiles: (0, _schemasDel5uzR.Et)(OptionalBootstrapFileNameSchema).optional(),
  contextInjection: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("always"),
  (0, _schemasDel5uzR.dn)("continuation-skip"),
  (0, _schemasDel5uzR.dn)("never")]
  ).optional(),
  bootstrapMaxChars: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  bootstrapTotalMaxChars: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  experimental: (0, _schemasDel5uzR.Tn)({ localModelLean: (0, _schemasDel5uzR.At)().optional() }).strict().optional(),
  bootstrapPromptTruncationWarning: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("off"),
  (0, _schemasDel5uzR.dn)("once"),
  (0, _schemasDel5uzR.dn)("always")]
  ).optional(),
  userTimezone: (0, _schemasDel5uzR.Rn)().optional(),
  startupContext: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    applyOn: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("new"), (0, _schemasDel5uzR.dn)("reset")])).optional(),
    dailyMemoryDays: (0, _schemasDel5uzR.wn)().int().min(1).max(14).optional(),
    maxFileBytes: (0, _schemasDel5uzR.wn)().int().min(1).max(64 * 1024).optional(),
    maxFileChars: (0, _schemasDel5uzR.wn)().int().min(1).max(1e4).optional(),
    maxTotalChars: (0, _schemasDel5uzR.wn)().int().min(1).max(5e4).optional()
  }).strict().optional(),
  contextLimits: _zodSchemaAgentRuntimeBq5CXVVg.t,
  timeFormat: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("auto"),
  (0, _schemasDel5uzR.dn)("12"),
  (0, _schemasDel5uzR.dn)("24")]
  ).optional(),
  envelopeTimezone: (0, _schemasDel5uzR.Rn)().optional(),
  envelopeTimestamp: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("on"), (0, _schemasDel5uzR.dn)("off")]).optional(),
  envelopeElapsed: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("on"), (0, _schemasDel5uzR.dn)("off")]).optional(),
  contextTokens: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  cliBackends: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), _zodSchemaCoreD7Y_eqdd.r).optional(),
  memorySearch: _zodSchemaAgentRuntimeBq5CXVVg.l,
  contextPruning: (0, _schemasDel5uzR.Tn)({
    mode: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("off"), (0, _schemasDel5uzR.dn)("cache-ttl")]).optional(),
    ttl: (0, _schemasDel5uzR.Rn)().optional(),
    keepLastAssistants: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
    softTrimRatio: (0, _schemasDel5uzR.wn)().min(0).max(1).optional(),
    hardClearRatio: (0, _schemasDel5uzR.wn)().min(0).max(1).optional(),
    minPrunableToolChars: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
    tools: (0, _schemasDel5uzR.Tn)({
      allow: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
      deny: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional()
    }).strict().optional(),
    softTrim: (0, _schemasDel5uzR.Tn)({
      maxChars: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
      headChars: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
      tailChars: (0, _schemasDel5uzR.wn)().int().nonnegative().optional()
    }).strict().optional(),
    hardClear: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      placeholder: (0, _schemasDel5uzR.Rn)().optional()
    }).strict().optional()
  }).strict().optional(),
  compaction: (0, _schemasDel5uzR.Tn)({
    mode: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("default"), (0, _schemasDel5uzR.dn)("safeguard")]).optional(),
    provider: (0, _schemasDel5uzR.Rn)().optional(),
    reserveTokens: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
    keepRecentTokens: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    reserveTokensFloor: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
    maxHistoryShare: (0, _schemasDel5uzR.wn)().min(.1).max(.9).optional(),
    customInstructions: (0, _schemasDel5uzR.Rn)().optional(),
    identifierPolicy: (0, _schemasDel5uzR.Xn)([
    (0, _schemasDel5uzR.dn)("strict"),
    (0, _schemasDel5uzR.dn)("off"),
    (0, _schemasDel5uzR.dn)("custom")]
    ).optional(),
    identifierInstructions: (0, _schemasDel5uzR.Rn)().optional(),
    recentTurnsPreserve: (0, _schemasDel5uzR.wn)().int().min(0).max(12).optional(),
    qualityGuard: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      maxRetries: (0, _schemasDel5uzR.wn)().int().nonnegative().optional()
    }).strict().optional(),
    midTurnPrecheck: (0, _schemasDel5uzR.Tn)({ enabled: (0, _schemasDel5uzR.At)().optional() }).strict().optional(),
    postIndexSync: (0, _schemasDel5uzR.yt)([
    "off",
    "async",
    "await"]
    ).optional(),
    postCompactionSections: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
    model: (0, _schemasDel5uzR.Rn)().optional(),
    timeoutSeconds: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    memoryFlush: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      model: (0, _schemasDel5uzR.Rn)().optional(),
      softThresholdTokens: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
      forceFlushTranscriptBytes: NonNegativeByteSizeSchema.optional(),
      prompt: (0, _schemasDel5uzR.Rn)().optional(),
      systemPrompt: (0, _schemasDel5uzR.Rn)().optional()
    }).strict().optional(),
    truncateAfterCompaction: (0, _schemasDel5uzR.At)().optional(),
    maxActiveTranscriptBytes: NonNegativeByteSizeSchema.optional(),
    notifyUser: (0, _schemasDel5uzR.At)().optional()
  }).strict().optional(),
  runRetries: _zodSchemaAgentRuntimeBq5CXVVg.i.optional(),
  embeddedPi: (0, _schemasDel5uzR.Tn)({
    projectSettingsPolicy: (0, _schemasDel5uzR.Xn)([
    (0, _schemasDel5uzR.dn)("trusted"),
    (0, _schemasDel5uzR.dn)("sanitize"),
    (0, _schemasDel5uzR.dn)("ignore")]
    ).optional(),
    executionContract: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("default"), (0, _schemasDel5uzR.dn)("strict-agentic")]).optional()
  }).strict().optional(),
  thinkingDefault: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("off"),
  (0, _schemasDel5uzR.dn)("minimal"),
  (0, _schemasDel5uzR.dn)("low"),
  (0, _schemasDel5uzR.dn)("medium"),
  (0, _schemasDel5uzR.dn)("high"),
  (0, _schemasDel5uzR.dn)("xhigh"),
  (0, _schemasDel5uzR.dn)("adaptive"),
  (0, _schemasDel5uzR.dn)("max")]
  ).optional(),
  verboseDefault: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("off"),
  (0, _schemasDel5uzR.dn)("on"),
  (0, _schemasDel5uzR.dn)("full")]
  ).optional(),
  toolProgressDetail: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("explain"), (0, _schemasDel5uzR.dn)("raw")]).optional(),
  reasoningDefault: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("off"),
  (0, _schemasDel5uzR.dn)("on"),
  (0, _schemasDel5uzR.dn)("stream")]
  ).optional(),
  elevatedDefault: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("off"),
  (0, _schemasDel5uzR.dn)("on"),
  (0, _schemasDel5uzR.dn)("ask"),
  (0, _schemasDel5uzR.dn)("full")]
  ).optional(),
  blockStreamingDefault: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("off"), (0, _schemasDel5uzR.dn)("on")]).optional(),
  blockStreamingBreak: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("text_end"), (0, _schemasDel5uzR.dn)("message_end")]).optional(),
  blockStreamingChunk: _zodSchemaCoreD7Y_eqdd.t.optional(),
  blockStreamingCoalesce: _zodSchemaCoreD7Y_eqdd.n.optional(),
  humanDelay: _zodSchemaCoreD7Y_eqdd.d.optional(),
  timeoutSeconds: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  mediaMaxMb: (0, _schemasDel5uzR.wn)().positive().optional(),
  imageMaxDimensionPx: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  typingIntervalSeconds: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  typingMode: _zodSchemaCoreD7Y_eqdd.P.optional(),
  heartbeat: _zodSchemaAgentRuntimeBq5CXVVg.c,
  maxConcurrent: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  subagents: (0, _schemasDel5uzR.Tn)({
    delegationMode: (0, _schemasDel5uzR.yt)(["suggest", "prefer"]).optional(),
    allowAgents: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
    maxConcurrent: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    maxSpawnDepth: (0, _schemasDel5uzR.wn)().int().min(1).max(5).optional().describe("Maximum nesting depth for sub-agent spawning. 1 = no nesting (default), 2 = sub-agents can spawn sub-sub-agents."),
    maxChildrenPerAgent: (0, _schemasDel5uzR.wn)().int().min(1).max(20).optional().describe("Maximum number of active children a single agent session can spawn (default: 5)."),
    archiveAfterMinutes: (0, _schemasDel5uzR.wn)().int().min(0).optional(),
    model: _zodSchemaAgentRuntimeBq5CXVVg.f.optional(),
    thinking: (0, _schemasDel5uzR.Rn)().optional(),
    runTimeoutSeconds: (0, _schemasDel5uzR.wn)().int().min(0).optional(),
    announceTimeoutMs: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    requireAgentId: (0, _schemasDel5uzR.At)().optional()
  }).strict().optional(),
  sandbox: _zodSchemaAgentRuntimeBq5CXVVg.o
}).strict().optional();
//#endregion
//#region src/config/zod-schema.agents.ts
const AgentsSchema = (0, _schemasDel5uzR.Tn)({
  defaults: (0, _schemasDel5uzR.un)(() => AgentDefaultsSchema).optional(),
  list: (0, _schemasDel5uzR.Et)(_zodSchemaAgentRuntimeBq5CXVVg.r).optional()
}).strict().optional();
const BindingMatchSchema = (0, _schemasDel5uzR.Tn)({
  channel: (0, _schemasDel5uzR.Rn)(),
  accountId: (0, _schemasDel5uzR.Rn)().optional(),
  peer: (0, _schemasDel5uzR.Tn)({
    kind: (0, _schemasDel5uzR.Xn)([
    (0, _schemasDel5uzR.dn)("direct"),
    (0, _schemasDel5uzR.dn)("group"),
    (0, _schemasDel5uzR.dn)("channel"),
    (0, _schemasDel5uzR.dn)("dm")]
    ),
    id: (0, _schemasDel5uzR.Rn)()
  }).strict().optional(),
  guildId: (0, _schemasDel5uzR.Rn)().optional(),
  teamId: (0, _schemasDel5uzR.Rn)().optional(),
  roles: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional()
}).strict();
const BindingSessionSchema = (0, _schemasDel5uzR.Tn)({ dmScope: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("main"),
  (0, _schemasDel5uzR.dn)("per-peer"),
  (0, _schemasDel5uzR.dn)("per-channel-peer"),
  (0, _schemasDel5uzR.dn)("per-account-channel-peer")]
  ).optional() }).strict();
const BindingsSchema = (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Tn)({
  type: (0, _schemasDel5uzR.dn)("route").optional(),
  agentId: (0, _schemasDel5uzR.Rn)(),
  comment: (0, _schemasDel5uzR.Rn)().optional(),
  match: BindingMatchSchema,
  session: BindingSessionSchema.optional()
}).strict(), (0, _schemasDel5uzR.Tn)({
  type: (0, _schemasDel5uzR.dn)("acp"),
  agentId: (0, _schemasDel5uzR.Rn)(),
  comment: (0, _schemasDel5uzR.Rn)().optional(),
  match: BindingMatchSchema,
  acp: (0, _schemasDel5uzR.Tn)({
    mode: (0, _schemasDel5uzR.yt)(["persistent", "oneshot"]).optional(),
    label: (0, _schemasDel5uzR.Rn)().optional(),
    cwd: (0, _schemasDel5uzR.Rn)().optional(),
    backend: (0, _schemasDel5uzR.Rn)().optional()
  }).strict().optional()
}).strict().superRefine((value, ctx) => {
  if (!((0, _stringCoerceDyL154ka.c)(value.match.peer?.id) ?? "")) {
    ctx.addIssue({
      code: _compatBCpUj7Jq.n.custom,
      path: ["match", "peer"],
      message: "ACP bindings require match.peer.id to target a concrete conversation."
    });
    return;
  }
})])).optional();
const BroadcastSchema = (0, _schemasDel5uzR.Tn)({ strategy: (0, _schemasDel5uzR.yt)(["parallel", "sequential"]).optional() }).catchall((0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)())).optional();
const AudioSchema = (0, _schemasDel5uzR.Tn)({ transcription: _zodSchemaCoreD7Y_eqdd.k }).strict().optional();
//#endregion
//#region src/config/zod-schema.channels-config.ts
const ChannelModelByChannelSchema = (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Rn)())).optional();
const ChannelBotLoopProtectionSchema = (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  maxEventsPerWindow: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  windowSeconds: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  cooldownSeconds: (0, _schemasDel5uzR.wn)().int().positive().optional()
}).strict();
function addLegacyChannelAcpBindingIssues(value, ctx, path = []) {
  if (!value || typeof value !== "object") return;
  if (Array.isArray(value)) {
    value.forEach((entry, index) => addLegacyChannelAcpBindingIssues(entry, ctx, [...path, index]));
    return;
  }
  const record = value;
  const bindings = record.bindings;
  if (bindings && typeof bindings === "object" && !Array.isArray(bindings)) {
    const acp = bindings.acp;
    if (acp && typeof acp === "object") ctx.addIssue({
      code: _compatBCpUj7Jq.n.custom,
      path: [
      ...path,
      "bindings",
      "acp"],

      message: "Legacy channel-local ACP bindings were removed; use top-level bindings[] entries."
    });
  }
  for (const [key, entry] of Object.entries(record)) addLegacyChannelAcpBindingIssues(entry, ctx, [...path, key]);
}
const ChannelsSchema = (0, _schemasDel5uzR.Tn)({
  defaults: (0, _schemasDel5uzR.Tn)({
    groupPolicy: _zodSchemaCoreD7Y_eqdd.l.optional(),
    contextVisibility: _zodSchemaCoreD7Y_eqdd.i.optional(),
    heartbeat: _zodSchemaChannelsBJfpHgPH.n,
    botLoopProtection: ChannelBotLoopProtectionSchema.optional()
  }).strict().optional(),
  modelByChannel: ChannelModelByChannelSchema
}).passthrough().superRefine((value, ctx) => {
  addLegacyChannelAcpBindingIssues(value, ctx);
}).optional();
//#endregion
//#region src/config/zod-schema.hooks.ts
function isSafeRelativeModulePath(raw) {
  const value = raw.trim();
  if (!value) return false;
  if (_nodePath.default.isAbsolute(value)) return false;
  if (value.startsWith("~")) return false;
  if (value.includes(":")) return false;
  if (value.split(/[\\/]+/g).some((part) => part === "..")) return false;
  return true;
}
const SafeRelativeModulePathSchema = (0, _schemasDel5uzR.Rn)().refine(isSafeRelativeModulePath, "module must be a safe relative path (no absolute paths)");
const HookMappingSchema = (0, _schemasDel5uzR.Tn)({
  id: (0, _schemasDel5uzR.Rn)().optional(),
  match: (0, _schemasDel5uzR.Tn)({
    path: (0, _schemasDel5uzR.Rn)().optional(),
    source: (0, _schemasDel5uzR.Rn)().optional()
  }).optional(),
  action: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("wake"), (0, _schemasDel5uzR.dn)("agent")]).optional(),
  wakeMode: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("now"), (0, _schemasDel5uzR.dn)("next-heartbeat")]).optional(),
  name: (0, _schemasDel5uzR.Rn)().optional(),
  agentId: (0, _schemasDel5uzR.Rn)().optional(),
  sessionKey: (0, _schemasDel5uzR.Rn)().optional().register(_zodSchemaSensitive3GVmnUbm.t),
  messageTemplate: (0, _schemasDel5uzR.Rn)().optional(),
  textTemplate: (0, _schemasDel5uzR.Rn)().optional(),
  deliver: (0, _schemasDel5uzR.At)().optional(),
  allowUnsafeExternalContent: (0, _schemasDel5uzR.At)().optional(),
  channel: (0, _schemasDel5uzR.Rn)().trim().min(1).optional(),
  to: (0, _schemasDel5uzR.Rn)().optional(),
  model: (0, _schemasDel5uzR.Rn)().optional(),
  thinking: (0, _schemasDel5uzR.Rn)().optional(),
  timeoutSeconds: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  transform: (0, _schemasDel5uzR.Tn)({
    module: SafeRelativeModulePathSchema,
    export: (0, _schemasDel5uzR.Rn)().optional()
  }).strict().optional()
}).strict().optional();
const InternalHookHandlerSchema = (0, _schemasDel5uzR.Tn)({
  event: (0, _schemasDel5uzR.Rn)(),
  module: SafeRelativeModulePathSchema,
  export: (0, _schemasDel5uzR.Rn)().optional()
}).strict();
const HookConfigSchema = (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  env: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Rn)()).optional()
}).passthrough();
const HookInstallRecordSchema = (0, _schemasDel5uzR.Tn)({
  ..._zodSchemaInstallsD7BhBdmh.t,
  hooks: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional()
}).strict();
const InternalHooksSchema = (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  handlers: (0, _schemasDel5uzR.Et)(InternalHookHandlerSchema).optional(),
  entries: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), HookConfigSchema).optional(),
  load: (0, _schemasDel5uzR.Tn)({ extraDirs: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional() }).strict().optional(),
  installs: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), HookInstallRecordSchema).optional()
}).strict().optional();
const HooksGmailSchema = (0, _schemasDel5uzR.Tn)({
  account: (0, _schemasDel5uzR.Rn)().optional(),
  label: (0, _schemasDel5uzR.Rn)().optional(),
  topic: (0, _schemasDel5uzR.Rn)().optional(),
  subscription: (0, _schemasDel5uzR.Rn)().optional(),
  pushToken: (0, _schemasDel5uzR.Rn)().optional().register(_zodSchemaSensitive3GVmnUbm.t),
  hookUrl: (0, _schemasDel5uzR.Rn)().optional(),
  includeBody: (0, _schemasDel5uzR.At)().optional(),
  maxBytes: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  renewEveryMinutes: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  allowUnsafeExternalContent: (0, _schemasDel5uzR.At)().optional(),
  serve: (0, _schemasDel5uzR.Tn)({
    bind: (0, _schemasDel5uzR.Rn)().optional(),
    port: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    path: (0, _schemasDel5uzR.Rn)().optional()
  }).strict().optional(),
  tailscale: (0, _schemasDel5uzR.Tn)({
    mode: (0, _schemasDel5uzR.Xn)([
    (0, _schemasDel5uzR.dn)("off"),
    (0, _schemasDel5uzR.dn)("serve"),
    (0, _schemasDel5uzR.dn)("funnel")]
    ).optional(),
    path: (0, _schemasDel5uzR.Rn)().optional(),
    target: (0, _schemasDel5uzR.Rn)().optional()
  }).strict().optional(),
  model: (0, _schemasDel5uzR.Rn)().optional(),
  thinking: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("off"),
  (0, _schemasDel5uzR.dn)("minimal"),
  (0, _schemasDel5uzR.dn)("low"),
  (0, _schemasDel5uzR.dn)("medium"),
  (0, _schemasDel5uzR.dn)("high")]
  ).optional()
}).strict().optional();
//#endregion
//#region src/config/zod-schema.proxy.ts
function isHttpOrHttpsProxyUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
const ProxyLoopbackModeSchema = (0, _schemasDel5uzR.yt)([
"gateway-only",
"proxy",
"block"]
);
const ProxyTlsConfigSchema = (0, _schemasDel5uzR.Tn)({ caFile: (0, _schemasDel5uzR.Rn)().min(1).optional() }).strict().optional();
const ProxyConfigSchema = (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  proxyUrl: (0, _schemasDel5uzR.Qn)().refine(isHttpOrHttpsProxyUrl, { message: "proxyUrl must use http:// or https://" }).register(_zodSchemaSensitive3GVmnUbm.t).optional(),
  tls: ProxyTlsConfigSchema,
  loopbackMode: ProxyLoopbackModeSchema.optional()
}).strict().optional();
//#endregion
//#region src/config/zod-schema.session.ts
const SessionResetConfigSchema = (0, _schemasDel5uzR.Tn)({
  mode: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("daily"), (0, _schemasDel5uzR.dn)("idle")]).optional(),
  atHour: (0, _schemasDel5uzR.wn)().int().min(0).max(23).optional(),
  idleMinutes: (0, _schemasDel5uzR.wn)().int().positive().optional()
}).strict();
const SessionSendPolicySchema = (0, _zodSchemaCoreD7Y_eqdd.z)();
const SessionSchema = (0, _schemasDel5uzR.Tn)({
  scope: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("per-sender"), (0, _schemasDel5uzR.dn)("global")]).optional(),
  dmScope: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("main"),
  (0, _schemasDel5uzR.dn)("per-peer"),
  (0, _schemasDel5uzR.dn)("per-channel-peer"),
  (0, _schemasDel5uzR.dn)("per-account-channel-peer")]
  ).optional(),
  identityLinks: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)())).optional(),
  resetTriggers: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  idleMinutes: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  reset: SessionResetConfigSchema.optional(),
  resetByType: (0, _schemasDel5uzR.Tn)({
    direct: SessionResetConfigSchema.optional(),
    /** @deprecated Use `direct` instead. Kept for backward compatibility. */
    dm: SessionResetConfigSchema.optional(),
    group: SessionResetConfigSchema.optional(),
    thread: SessionResetConfigSchema.optional()
  }).strict().optional(),
  resetByChannel: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), SessionResetConfigSchema).optional(),
  store: (0, _schemasDel5uzR.Rn)().optional(),
  typingIntervalSeconds: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  typingMode: _zodSchemaCoreD7Y_eqdd.P.optional(),
  mainKey: (0, _schemasDel5uzR.Rn)().optional(),
  sendPolicy: SessionSendPolicySchema.optional(),
  writeLock: (0, _schemasDel5uzR.Tn)({
    acquireTimeoutMs: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    staleMs: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    maxHoldMs: (0, _schemasDel5uzR.wn)().int().positive().optional()
  }).strict().optional(),
  agentToAgent: (0, _schemasDel5uzR.Tn)({ maxPingPongTurns: (0, _schemasDel5uzR.wn)().int().min(0).max(20).optional() }).strict().optional(),
  threadBindings: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    idleHours: (0, _schemasDel5uzR.wn)().nonnegative().optional(),
    maxAgeHours: (0, _schemasDel5uzR.wn)().nonnegative().optional(),
    spawnSessions: (0, _schemasDel5uzR.At)().optional(),
    defaultSpawnContext: (0, _schemasDel5uzR.yt)(["isolated", "fork"]).optional()
  }).strict().optional(),
  maintenance: (0, _schemasDel5uzR.Tn)({
    mode: (0, _schemasDel5uzR.yt)(["enforce", "warn"]).optional(),
    pruneAfter: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.wn)()]).optional(),
    /** @deprecated Use pruneAfter instead. */
    pruneDays: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    maxEntries: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    rotateBytes: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.wn)()]).optional(),
    resetArchiveRetention: (0, _schemasDel5uzR.Xn)([
    (0, _schemasDel5uzR.Rn)(),
    (0, _schemasDel5uzR.wn)(),
    (0, _schemasDel5uzR.dn)(false)]
    ).optional(),
    maxDiskBytes: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.wn)()]).optional(),
    highWaterBytes: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.wn)()]).optional()
  }).strict().superRefine((val, ctx) => {
    if (val.pruneAfter !== void 0) try {
      (0, _parseDurationCD4d_yk.t)((0, _stringCoerceDyL154ka.d)(val.pruneAfter) ?? "", { defaultUnit: "d" });
    } catch {
      ctx.addIssue({
        code: _compatBCpUj7Jq.n.custom,
        path: ["pruneAfter"],
        message: "invalid duration (use ms, s, m, h, d)"
      });
    }
    if (val.resetArchiveRetention !== void 0 && val.resetArchiveRetention !== false) try {
      (0, _parseDurationCD4d_yk.t)((0, _stringCoerceDyL154ka.d)(val.resetArchiveRetention) ?? "", { defaultUnit: "d" });
    } catch {
      ctx.addIssue({
        code: _compatBCpUj7Jq.n.custom,
        path: ["resetArchiveRetention"],
        message: "invalid duration (use ms, s, m, h, d)"
      });
    }
    if (val.maxDiskBytes !== void 0) try {
      parseByteSize((0, _stringCoerceDyL154ka.d)(val.maxDiskBytes) ?? "", { defaultUnit: "b" });
    } catch {
      ctx.addIssue({
        code: _compatBCpUj7Jq.n.custom,
        path: ["maxDiskBytes"],
        message: "invalid size (use b, kb, mb, gb, tb)"
      });
    }
    if (val.highWaterBytes !== void 0) try {
      parseByteSize((0, _stringCoerceDyL154ka.d)(val.highWaterBytes) ?? "", { defaultUnit: "b" });
    } catch {
      ctx.addIssue({
        code: _compatBCpUj7Jq.n.custom,
        path: ["highWaterBytes"],
        message: "invalid size (use b, kb, mb, gb, tb)"
      });
    }
  }).optional()
}).strict().optional();
const MessagesSchema = (0, _schemasDel5uzR.Tn)({
  messagePrefix: (0, _schemasDel5uzR.Rn)().optional(),
  visibleReplies: _zodSchemaCoreD7Y_eqdd.F.optional(),
  responsePrefix: (0, _schemasDel5uzR.Rn)().optional(),
  groupChat: _zodSchemaCoreD7Y_eqdd.c,
  queue: _zodSchemaCoreD7Y_eqdd.y,
  inbound: _zodSchemaCoreD7Y_eqdd.p,
  ackReaction: (0, _schemasDel5uzR.Rn)().optional(),
  ackReactionScope: (0, _schemasDel5uzR.yt)([
  "group-mentions",
  "group-all",
  "direct",
  "all",
  "off",
  "none"]
  ).optional(),
  removeAckAfterReply: (0, _schemasDel5uzR.At)().optional(),
  statusReactions: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    emojis: (0, _schemasDel5uzR.Tn)({
      thinking: (0, _schemasDel5uzR.Rn)().optional(),
      tool: (0, _schemasDel5uzR.Rn)().optional(),
      coding: (0, _schemasDel5uzR.Rn)().optional(),
      web: (0, _schemasDel5uzR.Rn)().optional(),
      deploy: (0, _schemasDel5uzR.Rn)().optional(),
      build: (0, _schemasDel5uzR.Rn)().optional(),
      concierge: (0, _schemasDel5uzR.Rn)().optional(),
      done: (0, _schemasDel5uzR.Rn)().optional(),
      error: (0, _schemasDel5uzR.Rn)().optional(),
      stallSoft: (0, _schemasDel5uzR.Rn)().optional(),
      stallHard: (0, _schemasDel5uzR.Rn)().optional(),
      compacting: (0, _schemasDel5uzR.Rn)().optional()
    }).strict().optional(),
    timing: (0, _schemasDel5uzR.Tn)({
      debounceMs: (0, _schemasDel5uzR.wn)().int().min(0).optional(),
      stallSoftMs: (0, _schemasDel5uzR.wn)().int().min(0).optional(),
      stallHardMs: (0, _schemasDel5uzR.wn)().int().min(0).optional(),
      doneHoldMs: (0, _schemasDel5uzR.wn)().int().min(0).optional(),
      errorHoldMs: (0, _schemasDel5uzR.wn)().int().min(0).optional()
    }).strict().optional()
  }).strict().optional(),
  suppressToolErrors: (0, _schemasDel5uzR.At)().optional(),
  tts: _zodSchemaCoreD7Y_eqdd.j
}).strict().optional();
const CommandsSchema = (0, _schemasDel5uzR.Tn)({
  native: _zodSchemaCoreD7Y_eqdd._.optional().default("auto"),
  nativeSkills: _zodSchemaCoreD7Y_eqdd._.optional().default("auto"),
  text: (0, _schemasDel5uzR.At)().optional(),
  bash: (0, _schemasDel5uzR.At)().optional(),
  bashForegroundMs: (0, _schemasDel5uzR.wn)().int().min(0).max(3e4).optional(),
  config: (0, _schemasDel5uzR.At)().optional(),
  mcp: (0, _schemasDel5uzR.At)().optional(),
  plugins: (0, _schemasDel5uzR.At)().optional(),
  debug: (0, _schemasDel5uzR.At)().optional(),
  restart: (0, _schemasDel5uzR.At)().optional().default(true),
  useAccessGroups: (0, _schemasDel5uzR.At)().optional(),
  ownerAllowFrom: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.wn)()])).optional(),
  ownerDisplay: (0, _schemasDel5uzR.yt)(["raw", "hash"]).optional().default("raw"),
  ownerDisplaySecret: (0, _schemasDel5uzR.Rn)().optional().register(_zodSchemaSensitive3GVmnUbm.t),
  allowFrom: _zodSchemaAgentRuntimeBq5CXVVg.s.optional()
}).strict().optional().default(() => ({
  native: "auto",
  nativeSkills: "auto",
  restart: true,
  ownerDisplay: "raw"
}));
//#endregion
//#region src/config/zod-schema.ts
const BrowserSnapshotDefaultsSchema = (0, _schemasDel5uzR.Tn)({ mode: (0, _schemasDel5uzR.dn)("efficient").optional() }).strict().optional();
const NodeHostSchema = (0, _schemasDel5uzR.Tn)({ browserProxy: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    allowProfiles: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional()
  }).strict().optional() }).strict().optional();
const GatewayRemoteConfigSchema = (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  url: (0, _schemasDel5uzR.Rn)().optional(),
  transport: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("ssh"), (0, _schemasDel5uzR.dn)("direct")]).optional(),
  remotePort: (0, _schemasDel5uzR.wn)().int().min(1).max(65535).optional(),
  token: _zodSchemaCoreD7Y_eqdd.C.optional().register(_zodSchemaSensitive3GVmnUbm.t),
  password: _zodSchemaCoreD7Y_eqdd.C.optional().register(_zodSchemaSensitive3GVmnUbm.t),
  tlsFingerprint: (0, _schemasDel5uzR.Rn)().optional(),
  sshTarget: (0, _schemasDel5uzR.Rn)().optional(),
  sshIdentity: (0, _schemasDel5uzR.Rn)().optional()
}).strict().optional();
const LegacyCanvasHostSchema = (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  root: (0, _schemasDel5uzR.Rn)().optional(),
  port: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  liveReload: (0, _schemasDel5uzR.At)().optional()
}).strict().optional();
const SecuritySchema = (0, _schemasDel5uzR.Tn)({ audit: (0, _schemasDel5uzR.Tn)({ suppressions: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Tn)({
      checkId: (0, _schemasDel5uzR.Rn)().min(1),
      titleIncludes: (0, _schemasDel5uzR.Rn)().min(1).optional(),
      detailIncludes: (0, _schemasDel5uzR.Rn)().min(1).optional(),
      reason: (0, _schemasDel5uzR.Rn)().min(1).optional()
    }).strict()).optional() }).strict().optional() }).strict().optional();
const AccessGroupsSchema = (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)().min(1), (0, _schemasDel5uzR.Bt)("type", [(0, _schemasDel5uzR.Tn)({
  type: (0, _schemasDel5uzR.dn)("discord.channelAudience"),
  guildId: (0, _schemasDel5uzR.Rn)().min(1),
  channelId: (0, _schemasDel5uzR.Rn)().min(1),
  membership: (0, _schemasDel5uzR.dn)("canViewChannel").optional()
}).strict(), (0, _schemasDel5uzR.Tn)({
  type: (0, _schemasDel5uzR.dn)("message.senders"),
  members: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)().min(1), (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)().min(1)))
}).strict()])).optional();
const MemoryQmdPathSchema = (0, _schemasDel5uzR.Tn)({
  path: (0, _schemasDel5uzR.Rn)(),
  name: (0, _schemasDel5uzR.Rn)().optional(),
  pattern: (0, _schemasDel5uzR.Rn)().optional()
}).strict();
const MemoryQmdSessionSchema = (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  exportDir: (0, _schemasDel5uzR.Rn)().optional(),
  retentionDays: (0, _schemasDel5uzR.wn)().int().nonnegative().optional()
}).strict();
const MemoryQmdUpdateSchema = (0, _schemasDel5uzR.Tn)({
  interval: (0, _schemasDel5uzR.Rn)().optional(),
  debounceMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
  onBoot: (0, _schemasDel5uzR.At)().optional(),
  startup: (0, _schemasDel5uzR.yt)([
  "off",
  "idle",
  "immediate"]
  ).optional(),
  startupDelayMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
  waitForBootSync: (0, _schemasDel5uzR.At)().optional(),
  embedInterval: (0, _schemasDel5uzR.Rn)().optional(),
  commandTimeoutMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
  updateTimeoutMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
  embedTimeoutMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional()
}).strict();
const MemoryQmdLimitsSchema = (0, _schemasDel5uzR.Tn)({
  maxResults: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  maxSnippetChars: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  maxInjectedChars: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  timeoutMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional()
}).strict();
const MemoryQmdMcporterSchema = (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  serverName: (0, _schemasDel5uzR.Rn)().optional(),
  startDaemon: (0, _schemasDel5uzR.At)().optional()
}).strict();
const LoggingLevelSchema = (0, _schemasDel5uzR.Xn)([
(0, _schemasDel5uzR.dn)("silent"),
(0, _schemasDel5uzR.dn)("fatal"),
(0, _schemasDel5uzR.dn)("error"),
(0, _schemasDel5uzR.dn)("warn"),
(0, _schemasDel5uzR.dn)("info"),
(0, _schemasDel5uzR.dn)("debug"),
(0, _schemasDel5uzR.dn)("trace")]
);
const MemoryQmdSchema = (0, _schemasDel5uzR.Tn)({
  command: (0, _schemasDel5uzR.Rn)().optional(),
  mcporter: MemoryQmdMcporterSchema.optional(),
  searchMode: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("query"),
  (0, _schemasDel5uzR.dn)("search"),
  (0, _schemasDel5uzR.dn)("vsearch")]
  ).optional(),
  searchTool: (0, _schemasDel5uzR.Rn)().trim().min(1).optional(),
  includeDefaultMemory: (0, _schemasDel5uzR.At)().optional(),
  paths: (0, _schemasDel5uzR.Et)(MemoryQmdPathSchema).optional(),
  sessions: MemoryQmdSessionSchema.optional(),
  update: MemoryQmdUpdateSchema.optional(),
  limits: MemoryQmdLimitsSchema.optional(),
  scope: SessionSendPolicySchema.optional()
}).strict();
const MemorySchema = (0, _schemasDel5uzR.Tn)({
  backend: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("builtin"), (0, _schemasDel5uzR.dn)("qmd")]).optional(),
  citations: (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.dn)("auto"),
  (0, _schemasDel5uzR.dn)("on"),
  (0, _schemasDel5uzR.dn)("off")]
  ).optional(),
  qmd: MemoryQmdSchema.optional()
}).strict().optional();
const HttpUrlSchema = (0, _schemasDel5uzR.Rn)().url().refine((value) => {
  const protocol = new URL(value).protocol;
  return protocol === "http:" || protocol === "https:";
}, "Expected http:// or https:// URL");
const ResponsesEndpointUrlFetchShape = {
  allowUrl: (0, _schemasDel5uzR.At)().optional(),
  urlAllowlist: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  allowedMimes: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  maxBytes: (0, _schemasDel5uzR.wn)().int().positive().optional(),
  maxRedirects: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
  timeoutMs: (0, _schemasDel5uzR.wn)().int().positive().optional()
};
const SkillEntrySchema = (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  apiKey: _zodSchemaCoreD7Y_eqdd.C.optional().register(_zodSchemaSensitive3GVmnUbm.t),
  env: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Rn)()).optional(),
  config: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Zn)()).optional()
}).strict();
const PluginEntrySchema = (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  hooks: (0, _schemasDel5uzR.Tn)({
    allowPromptInjection: (0, _schemasDel5uzR.At)().optional(),
    allowConversationAccess: (0, _schemasDel5uzR.At)().optional(),
    timeoutMs: (0, _schemasDel5uzR.wn)().int().positive().max(6e5).optional(),
    timeouts: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.wn)().int().positive().max(6e5)).optional()
  }).strict().optional(),
  subagent: (0, _schemasDel5uzR.Tn)({
    allowModelOverride: (0, _schemasDel5uzR.At)().optional(),
    allowedModels: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional()
  }).strict().optional(),
  llm: (0, _schemasDel5uzR.Tn)({
    allowModelOverride: (0, _schemasDel5uzR.At)().optional(),
    allowedModels: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
    allowAgentIdOverride: (0, _schemasDel5uzR.At)().optional()
  }).strict().optional(),
  config: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Zn)()).optional()
}).strict();
const TalkProviderEntrySchema = (0, _schemasDel5uzR.Tn)({ apiKey: _zodSchemaCoreD7Y_eqdd.C.optional().register(_zodSchemaSensitive3GVmnUbm.t) }).catchall((0, _schemasDel5uzR.Zn)());
const TalkRealtimeSchema = (0, _schemasDel5uzR.Tn)({
  provider: (0, _schemasDel5uzR.Rn)().optional(),
  providers: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), TalkProviderEntrySchema).optional(),
  model: (0, _schemasDel5uzR.Rn)().optional(),
  voice: (0, _schemasDel5uzR.Rn)().optional(),
  instructions: (0, _schemasDel5uzR.Rn)().optional(),
  mode: (0, _schemasDel5uzR.yt)([
  "realtime",
  "stt-tts",
  "transcription"]
  ).optional(),
  transport: (0, _schemasDel5uzR.yt)([
  "webrtc",
  "provider-websocket",
  "gateway-relay",
  "managed-room"]
  ).optional(),
  brain: (0, _schemasDel5uzR.yt)([
  "agent-consult",
  "direct-tools",
  "none"]
  ).optional(),
  consultRouting: (0, _schemasDel5uzR.yt)(["provider-direct", "force-agent-consult"]).optional()
}).strict().superRefine((realtime, ctx) => {
  const provider = (0, _stringCoerceDyL154ka.a)(realtime.provider ?? "");
  const providers = realtime.providers ? Object.keys(realtime.providers) : [];
  if (provider && providers.length > 0 && !(provider in realtime.providers)) ctx.addIssue({
    code: _compatBCpUj7Jq.n.custom,
    path: ["provider"],
    message: `talk.realtime.provider must match a key in talk.realtime.providers (missing "${provider}")`
  });
  if (!provider && providers.length > 1) ctx.addIssue({
    code: _compatBCpUj7Jq.n.custom,
    path: ["provider"],
    message: "talk.realtime.provider is required when talk.realtime.providers defines multiple providers"
  });
});
const TalkSchema = (0, _schemasDel5uzR.Tn)({
  provider: (0, _schemasDel5uzR.Rn)().optional(),
  providers: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), TalkProviderEntrySchema).optional(),
  realtime: TalkRealtimeSchema.optional(),
  consultThinkingLevel: (0, _schemasDel5uzR.yt)([
  "off",
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh",
  "adaptive",
  "max"]
  ).optional(),
  consultFastMode: (0, _schemasDel5uzR.At)().optional(),
  speechLocale: (0, _schemasDel5uzR.Rn)().optional(),
  interruptOnSpeech: (0, _schemasDel5uzR.At)().optional(),
  silenceTimeoutMs: (0, _schemasDel5uzR.wn)().int().positive().optional()
}).strict().superRefine((talk, ctx) => {
  const provider = (0, _stringCoerceDyL154ka.a)(talk.provider ?? "");
  const providers = talk.providers ? Object.keys(talk.providers) : [];
  if (provider && providers.length > 0 && !(provider in talk.providers)) ctx.addIssue({
    code: _compatBCpUj7Jq.n.custom,
    path: ["provider"],
    message: `talk.provider must match a key in talk.providers (missing "${provider}")`
  });
  if (!provider && providers.length > 1) ctx.addIssue({
    code: _compatBCpUj7Jq.n.custom,
    path: ["provider"],
    message: "talk.provider is required when talk.providers defines multiple providers"
  });
});
const McpServerSchema = (0, _schemasDel5uzR.Tn)({
  command: (0, _schemasDel5uzR.Rn)().optional(),
  args: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
  env: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.Rn)(),
  (0, _schemasDel5uzR.wn)(),
  (0, _schemasDel5uzR.At)()]
  )).optional(),
  cwd: (0, _schemasDel5uzR.Rn)().optional(),
  workingDirectory: (0, _schemasDel5uzR.Rn)().optional(),
  url: HttpUrlSchema.optional(),
  transport: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("sse"), (0, _schemasDel5uzR.dn)("streamable-http")]).optional(),
  headers: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Xn)([
  (0, _schemasDel5uzR.Rn)().register(_zodSchemaSensitive3GVmnUbm.t),
  (0, _schemasDel5uzR.wn)(),
  (0, _schemasDel5uzR.At)()]
  ).register(_zodSchemaSensitive3GVmnUbm.t)).optional(),
  codex: (0, _schemasDel5uzR.Tn)({
    agents: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)().trim().regex(/^[a-z0-9][a-z0-9_-]{0,63}$/i)).min(1).optional(),
    defaultToolsApprovalMode: (0, _schemasDel5uzR.yt)([
    "auto",
    "prompt",
    "approve"]
    ).optional(),
    default_tools_approval_mode: (0, _schemasDel5uzR.yt)([
    "auto",
    "prompt",
    "approve"]
    ).optional()
  }).strict().optional()
}).catchall((0, _schemasDel5uzR.Zn)());
const McpConfigSchema = (0, _schemasDel5uzR.Tn)({
  servers: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), McpServerSchema).optional(),
  sessionIdleTtlMs: (0, _schemasDel5uzR.wn)().finite().min(0).optional()
}).strict().optional();
const CrestodianSchema = (0, _schemasDel5uzR.Tn)({ rescue: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("auto"), (0, _schemasDel5uzR.At)()]).optional(),
    ownerDmOnly: (0, _schemasDel5uzR.At)().optional(),
    pendingTtlMinutes: (0, _schemasDel5uzR.wn)().int().positive().optional()
  }).strict().optional() }).strict().optional();
const CommitmentsSchema = (0, _schemasDel5uzR.Tn)({
  enabled: (0, _schemasDel5uzR.At)().optional(),
  maxPerDay: (0, _schemasDel5uzR.wn)().int().positive().optional()
}).strict().optional();
const OpenClawSchema = exports.t = (0, _schemasDel5uzR.Tn)({
  $schema: (0, _schemasDel5uzR.Rn)().optional(),
  meta: (0, _schemasDel5uzR.Tn)({
    lastTouchedVersion: (0, _schemasDel5uzR.Rn)().optional(),
    lastTouchedAt: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.wn)().transform((n, ctx) => {
      const d = new Date(n);
      if (Number.isNaN(d.getTime())) {
        ctx.addIssue({
          code: _compatBCpUj7Jq.n.custom,
          message: "Invalid timestamp"
        });
        return _schemasDel5uzR.Si;
      }
      return d.toISOString();
    })]).optional()
  }).strict().optional(),
  env: (0, _schemasDel5uzR.Tn)({
    shellEnv: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      timeoutMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional()
    }).strict().optional(),
    vars: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Rn)()).optional()
  }).catchall((0, _schemasDel5uzR.Rn)()).optional(),
  wizard: (0, _schemasDel5uzR.Tn)({
    lastRunAt: (0, _schemasDel5uzR.Rn)().optional(),
    lastRunVersion: (0, _schemasDel5uzR.Rn)().optional(),
    lastRunCommit: (0, _schemasDel5uzR.Rn)().optional(),
    lastRunCommand: (0, _schemasDel5uzR.Rn)().optional(),
    lastRunMode: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("local"), (0, _schemasDel5uzR.dn)("remote")]).optional()
  }).strict().optional(),
  diagnostics: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    flags: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
    stuckSessionWarnMs: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    stuckSessionAbortMs: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    memoryPressureSnapshot: (0, _schemasDel5uzR.At)().optional(),
    otel: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      endpoint: (0, _schemasDel5uzR.Rn)().optional(),
      tracesEndpoint: (0, _schemasDel5uzR.Rn)().optional(),
      metricsEndpoint: (0, _schemasDel5uzR.Rn)().optional(),
      logsEndpoint: (0, _schemasDel5uzR.Rn)().optional(),
      protocol: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("http/protobuf"), (0, _schemasDel5uzR.dn)("grpc")]).optional(),
      headers: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Rn)()).optional(),
      serviceName: (0, _schemasDel5uzR.Rn)().optional(),
      traces: (0, _schemasDel5uzR.At)().optional(),
      metrics: (0, _schemasDel5uzR.At)().optional(),
      logs: (0, _schemasDel5uzR.At)().optional(),
      sampleRate: (0, _schemasDel5uzR.wn)().min(0).max(1).optional(),
      flushIntervalMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
      captureContent: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.At)(), (0, _schemasDel5uzR.Tn)({
        enabled: (0, _schemasDel5uzR.At)().optional(),
        inputMessages: (0, _schemasDel5uzR.At)().optional(),
        outputMessages: (0, _schemasDel5uzR.At)().optional(),
        toolInputs: (0, _schemasDel5uzR.At)().optional(),
        toolOutputs: (0, _schemasDel5uzR.At)().optional(),
        systemPrompt: (0, _schemasDel5uzR.At)().optional()
      }).strict()]).optional()
    }).strict().optional(),
    cacheTrace: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      filePath: (0, _schemasDel5uzR.Rn)().optional(),
      includeMessages: (0, _schemasDel5uzR.At)().optional(),
      includePrompt: (0, _schemasDel5uzR.At)().optional(),
      includeSystem: (0, _schemasDel5uzR.At)().optional()
    }).strict().optional()
  }).strict().optional(),
  logging: (0, _schemasDel5uzR.Tn)({
    level: LoggingLevelSchema.optional(),
    file: (0, _schemasDel5uzR.Rn)().optional(),
    maxFileBytes: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    consoleLevel: LoggingLevelSchema.optional(),
    consoleStyle: (0, _schemasDel5uzR.Xn)([
    (0, _schemasDel5uzR.dn)("pretty"),
    (0, _schemasDel5uzR.dn)("compact"),
    (0, _schemasDel5uzR.dn)("json")]
    ).optional(),
    redactSensitive: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("off"), (0, _schemasDel5uzR.dn)("tools")]).optional(),
    redactPatterns: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional()
  }).strict().optional(),
  cli: (0, _schemasDel5uzR.Tn)({ banner: (0, _schemasDel5uzR.Tn)({ taglineMode: (0, _schemasDel5uzR.Xn)([
      (0, _schemasDel5uzR.dn)("random"),
      (0, _schemasDel5uzR.dn)("default"),
      (0, _schemasDel5uzR.dn)("off")]
      ).optional() }).strict().optional() }).strict().optional(),
  crestodian: CrestodianSchema,
  update: (0, _schemasDel5uzR.Tn)({
    channel: (0, _schemasDel5uzR.Xn)([
    (0, _schemasDel5uzR.dn)("stable"),
    (0, _schemasDel5uzR.dn)("beta"),
    (0, _schemasDel5uzR.dn)("dev")]
    ).optional(),
    checkOnStart: (0, _schemasDel5uzR.At)().optional(),
    auto: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      stableDelayHours: (0, _schemasDel5uzR.wn)().nonnegative().max(168).optional(),
      stableJitterHours: (0, _schemasDel5uzR.wn)().nonnegative().max(168).optional(),
      betaCheckIntervalHours: (0, _schemasDel5uzR.wn)().positive().max(24).optional()
    }).strict().optional()
  }).strict().optional(),
  browser: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    evaluateEnabled: (0, _schemasDel5uzR.At)().optional(),
    cdpUrl: (0, _schemasDel5uzR.Rn)().optional(),
    remoteCdpTimeoutMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
    remoteCdpHandshakeTimeoutMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
    localLaunchTimeoutMs: (0, _schemasDel5uzR.wn)().int().positive().max(12e4).optional(),
    localCdpReadyTimeoutMs: (0, _schemasDel5uzR.wn)().int().positive().max(12e4).optional(),
    actionTimeoutMs: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    color: (0, _schemasDel5uzR.Rn)().optional(),
    executablePath: (0, _schemasDel5uzR.Rn)().optional(),
    headless: (0, _schemasDel5uzR.At)().optional(),
    noSandbox: (0, _schemasDel5uzR.At)().optional(),
    attachOnly: (0, _schemasDel5uzR.At)().optional(),
    cdpPortRangeStart: (0, _schemasDel5uzR.wn)().int().min(1).max(65535).optional(),
    defaultProfile: (0, _schemasDel5uzR.Rn)().optional(),
    snapshotDefaults: BrowserSnapshotDefaultsSchema,
    ssrfPolicy: (0, _schemasDel5uzR.Tn)({
      dangerouslyAllowPrivateNetwork: (0, _schemasDel5uzR.At)().optional(),
      allowedHostnames: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
      hostnameAllowlist: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional()
    }).strict().optional(),
    profiles: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)().regex(/^[a-z0-9-]+$/, "Profile names must be alphanumeric with hyphens only"), (0, _schemasDel5uzR.Tn)({
      cdpPort: (0, _schemasDel5uzR.wn)().int().min(1).max(65535).optional(),
      cdpUrl: (0, _schemasDel5uzR.Rn)().optional(),
      userDataDir: (0, _schemasDel5uzR.Rn)().optional(),
      mcpCommand: (0, _schemasDel5uzR.Rn)().optional(),
      mcpArgs: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
      driver: (0, _schemasDel5uzR.Xn)([
      (0, _schemasDel5uzR.dn)("openclaw"),
      (0, _schemasDel5uzR.dn)("clawd"),
      (0, _schemasDel5uzR.dn)("existing-session")]
      ).optional(),
      headless: (0, _schemasDel5uzR.At)().optional(),
      executablePath: (0, _schemasDel5uzR.Rn)().optional(),
      attachOnly: (0, _schemasDel5uzR.At)().optional(),
      color: _zodSchemaCoreD7Y_eqdd.u
    }).strict().refine((value) => value.driver === "existing-session" || value.cdpPort || value.cdpUrl, { message: "Profile must set cdpPort or cdpUrl" }).refine((value) => value.driver === "existing-session" || !value.userDataDir, { message: "Profile userDataDir is only supported with driver=\"existing-session\"" })).optional(),
    extraArgs: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
    tabCleanup: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      idleMinutes: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
      maxTabsPerSession: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
      sweepMinutes: (0, _schemasDel5uzR.wn)().int().positive().optional()
    }).strict().optional()
  }).strict().optional(),
  ui: (0, _schemasDel5uzR.Tn)({
    seamColor: _zodSchemaCoreD7Y_eqdd.u.optional(),
    assistant: (0, _schemasDel5uzR.Tn)({
      name: (0, _schemasDel5uzR.Rn)().max(50).optional(),
      avatar: (0, _schemasDel5uzR.Rn)().max(2e6).optional()
    }).strict().optional()
  }).strict().optional(),
  secrets: _zodSchemaCoreD7Y_eqdd.E,
  auth: (0, _schemasDel5uzR.Tn)({
    profiles: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Tn)({
      provider: (0, _schemasDel5uzR.Rn)(),
      mode: (0, _schemasDel5uzR.Xn)([
      (0, _schemasDel5uzR.dn)("api_key"),
      (0, _schemasDel5uzR.dn)("aws-sdk"),
      (0, _schemasDel5uzR.dn)("oauth"),
      (0, _schemasDel5uzR.dn)("token")]
      ),
      email: (0, _schemasDel5uzR.Rn)().optional(),
      displayName: (0, _schemasDel5uzR.Rn)().optional()
    }).strict()).optional(),
    order: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)())).optional(),
    cooldowns: (0, _schemasDel5uzR.Tn)({
      billingBackoffHours: (0, _schemasDel5uzR.wn)().positive().optional(),
      billingBackoffHoursByProvider: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.wn)().positive()).optional(),
      billingMaxHours: (0, _schemasDel5uzR.wn)().positive().optional(),
      authPermanentBackoffMinutes: (0, _schemasDel5uzR.wn)().positive().optional(),
      authPermanentMaxMinutes: (0, _schemasDel5uzR.wn)().positive().optional(),
      failureWindowHours: (0, _schemasDel5uzR.wn)().positive().optional(),
      overloadedProfileRotations: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
      overloadedBackoffMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
      rateLimitedProfileRotations: (0, _schemasDel5uzR.wn)().int().nonnegative().optional()
    }).strict().optional()
  }).strict().optional(),
  accessGroups: AccessGroupsSchema,
  acp: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    dispatch: (0, _schemasDel5uzR.Tn)({ enabled: (0, _schemasDel5uzR.At)().optional() }).strict().optional(),
    backend: (0, _schemasDel5uzR.Rn)().optional(),
    fallbacks: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
    defaultAgent: (0, _schemasDel5uzR.Rn)().optional(),
    allowedAgents: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
    maxConcurrentSessions: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    stream: (0, _schemasDel5uzR.Tn)({
      coalesceIdleMs: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
      maxChunkChars: (0, _schemasDel5uzR.wn)().int().positive().optional(),
      repeatSuppression: (0, _schemasDel5uzR.At)().optional(),
      deliveryMode: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("live"), (0, _schemasDel5uzR.dn)("final_only")]).optional(),
      hiddenBoundarySeparator: (0, _schemasDel5uzR.Xn)([
      (0, _schemasDel5uzR.dn)("none"),
      (0, _schemasDel5uzR.dn)("space"),
      (0, _schemasDel5uzR.dn)("newline"),
      (0, _schemasDel5uzR.dn)("paragraph")]
      ).optional(),
      maxOutputChars: (0, _schemasDel5uzR.wn)().int().positive().optional(),
      maxSessionUpdateChars: (0, _schemasDel5uzR.wn)().int().positive().optional(),
      tagVisibility: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.At)()).optional()
    }).strict().optional(),
    runtime: (0, _schemasDel5uzR.Tn)({
      ttlMinutes: (0, _schemasDel5uzR.wn)().int().positive().optional(),
      installCommand: (0, _schemasDel5uzR.Rn)().optional()
    }).strict().optional()
  }).strict().optional(),
  models: _zodSchemaCoreD7Y_eqdd.g,
  nodeHost: NodeHostSchema,
  agents: AgentsSchema,
  tools: _zodSchemaAgentRuntimeBq5CXVVg.d,
  security: SecuritySchema,
  bindings: BindingsSchema,
  broadcast: BroadcastSchema,
  audio: AudioSchema,
  media: (0, _schemasDel5uzR.Tn)({
    preserveFilenames: (0, _schemasDel5uzR.At)().optional(),
    ttlHours: (0, _schemasDel5uzR.wn)().int().min(1).max(168).optional()
  }).strict().optional(),
  messages: MessagesSchema,
  commands: CommandsSchema,
  approvals: _zodSchemaChannelsBJfpHgPH.r,
  session: SessionSchema,
  cron: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    store: (0, _schemasDel5uzR.Rn)().optional(),
    maxConcurrentRuns: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    retry: (0, _schemasDel5uzR.Tn)({
      maxAttempts: (0, _schemasDel5uzR.wn)().int().min(0).max(10).optional(),
      backoffMs: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.wn)().int().nonnegative()).min(1).max(10).optional(),
      retryOn: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.yt)([
      "rate_limit",
      "overloaded",
      "network",
      "timeout",
      "server_error"]
      )).min(1).optional()
    }).strict().optional(),
    webhook: HttpUrlSchema.optional(),
    webhookToken: _zodSchemaCoreD7Y_eqdd.C.optional().register(_zodSchemaSensitive3GVmnUbm.t),
    sessionRetention: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.dn)(false)]).optional(),
    runLog: (0, _schemasDel5uzR.Tn)({
      maxBytes: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.wn)()]).optional(),
      keepLines: (0, _schemasDel5uzR.wn)().int().positive().optional()
    }).strict().optional(),
    failureAlert: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      after: (0, _schemasDel5uzR.wn)().int().min(1).optional(),
      cooldownMs: (0, _schemasDel5uzR.wn)().int().min(0).optional(),
      includeSkipped: (0, _schemasDel5uzR.At)().optional(),
      mode: (0, _schemasDel5uzR.yt)(["announce", "webhook"]).optional(),
      accountId: (0, _schemasDel5uzR.Rn)().optional()
    }).strict().optional(),
    failureDestination: (0, _schemasDel5uzR.Tn)({
      channel: (0, _schemasDel5uzR.Rn)().optional(),
      to: (0, _schemasDel5uzR.Rn)().optional(),
      accountId: (0, _schemasDel5uzR.Rn)().optional(),
      mode: (0, _schemasDel5uzR.yt)(["announce", "webhook"]).optional()
    }).strict().optional()
  }).strict().superRefine((val, ctx) => {
    if (val.sessionRetention !== void 0 && val.sessionRetention !== false) try {
      (0, _parseDurationCD4d_yk.t)((0, _stringCoerceDyL154ka.d)(val.sessionRetention) ?? "", { defaultUnit: "h" });
    } catch {
      ctx.addIssue({
        code: _compatBCpUj7Jq.n.custom,
        path: ["sessionRetention"],
        message: "invalid duration (use ms, s, m, h, d)"
      });
    }
    if (val.runLog?.maxBytes !== void 0) try {
      parseByteSize((0, _stringCoerceDyL154ka.d)(val.runLog.maxBytes) ?? "", { defaultUnit: "b" });
    } catch {
      ctx.addIssue({
        code: _compatBCpUj7Jq.n.custom,
        path: ["runLog", "maxBytes"],
        message: "invalid size (use b, kb, mb, gb, tb)"
      });
    }
  }).optional(),
  commitments: CommitmentsSchema,
  hooks: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    path: (0, _schemasDel5uzR.Rn)().optional(),
    token: (0, _schemasDel5uzR.Rn)().optional().register(_zodSchemaSensitive3GVmnUbm.t),
    defaultSessionKey: (0, _schemasDel5uzR.Rn)().optional(),
    allowRequestSessionKey: (0, _schemasDel5uzR.At)().optional(),
    allowedSessionKeyPrefixes: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
    allowedAgentIds: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
    maxBodyBytes: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    presets: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
    transformsDir: (0, _schemasDel5uzR.Rn)().optional(),
    mappings: (0, _schemasDel5uzR.Et)(HookMappingSchema).optional(),
    gmail: HooksGmailSchema,
    internal: InternalHooksSchema
  }).strict().optional(),
  web: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    heartbeatSeconds: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    reconnect: (0, _schemasDel5uzR.Tn)({
      initialMs: (0, _schemasDel5uzR.wn)().positive().optional(),
      maxMs: (0, _schemasDel5uzR.wn)().positive().optional(),
      factor: (0, _schemasDel5uzR.wn)().positive().optional(),
      jitter: (0, _schemasDel5uzR.wn)().min(0).max(1).optional(),
      maxAttempts: (0, _schemasDel5uzR.wn)().int().min(0).optional()
    }).strict().optional(),
    whatsapp: (0, _schemasDel5uzR.Tn)({
      keepAliveIntervalMs: (0, _schemasDel5uzR.wn)().int().positive().optional(),
      connectTimeoutMs: (0, _schemasDel5uzR.wn)().int().positive().optional(),
      defaultQueryTimeoutMs: (0, _schemasDel5uzR.wn)().int().positive().optional()
    }).strict().optional()
  }).strict().optional(),
  channels: ChannelsSchema,
  discovery: (0, _schemasDel5uzR.Tn)({
    wideArea: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      domain: (0, _schemasDel5uzR.Rn)().optional()
    }).strict().optional(),
    mdns: (0, _schemasDel5uzR.Tn)({ mode: (0, _schemasDel5uzR.yt)([
      "off",
      "minimal",
      "full"]
      ).optional() }).strict().optional()
  }).strict().optional(),
  talk: TalkSchema.optional(),
  gateway: (0, _schemasDel5uzR.Tn)({
    port: (0, _schemasDel5uzR.wn)().int().positive().optional(),
    mode: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.dn)("local"), (0, _schemasDel5uzR.dn)("remote")]).optional(),
    bind: (0, _schemasDel5uzR.Xn)([
    (0, _schemasDel5uzR.dn)("auto"),
    (0, _schemasDel5uzR.dn)("lan"),
    (0, _schemasDel5uzR.dn)("loopback"),
    (0, _schemasDel5uzR.dn)("custom"),
    (0, _schemasDel5uzR.dn)("tailnet")]
    ).optional(),
    customBindHost: (0, _schemasDel5uzR.Rn)().optional(),
    controlUi: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      basePath: (0, _schemasDel5uzR.Rn)().optional(),
      root: (0, _schemasDel5uzR.Rn)().optional(),
      embedSandbox: (0, _schemasDel5uzR.Xn)([
      (0, _schemasDel5uzR.dn)("strict"),
      (0, _schemasDel5uzR.dn)("scripts"),
      (0, _schemasDel5uzR.dn)("trusted")]
      ).optional(),
      allowExternalEmbedUrls: (0, _schemasDel5uzR.At)().optional(),
      chatMessageMaxWidth: (0, _schemasDel5uzR.Rn)().transform((value) => normalizeControlUiChatMessageMaxWidth(value)).refine((value) => isValidControlUiChatMessageMaxWidth(value), { message: "Expected a CSS width value such as 960px, 82%, min(1280px, 82%), or calc(100% - 2rem)" }).optional(),
      allowedOrigins: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
      dangerouslyAllowHostHeaderOriginFallback: (0, _schemasDel5uzR.At)().optional(),
      allowInsecureAuth: (0, _schemasDel5uzR.At)().optional(),
      dangerouslyDisableDeviceAuth: (0, _schemasDel5uzR.At)().optional()
    }).strict().optional(),
    auth: (0, _schemasDel5uzR.Tn)({
      mode: (0, _schemasDel5uzR.Xn)([
      (0, _schemasDel5uzR.dn)("none"),
      (0, _schemasDel5uzR.dn)("token"),
      (0, _schemasDel5uzR.dn)("password"),
      (0, _schemasDel5uzR.dn)("trusted-proxy")]
      ).optional(),
      token: _zodSchemaCoreD7Y_eqdd.C.optional().register(_zodSchemaSensitive3GVmnUbm.t),
      password: _zodSchemaCoreD7Y_eqdd.C.optional().register(_zodSchemaSensitive3GVmnUbm.t),
      allowTailscale: (0, _schemasDel5uzR.At)().optional(),
      rateLimit: (0, _schemasDel5uzR.Tn)({
        maxAttempts: (0, _schemasDel5uzR.wn)().optional(),
        windowMs: (0, _schemasDel5uzR.wn)().optional(),
        lockoutMs: (0, _schemasDel5uzR.wn)().optional(),
        exemptLoopback: (0, _schemasDel5uzR.At)().optional()
      }).strict().optional(),
      trustedProxy: (0, _schemasDel5uzR.Tn)({
        userHeader: (0, _schemasDel5uzR.Rn)().min(1, "userHeader is required for trusted-proxy mode"),
        requiredHeaders: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
        allowUsers: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
        allowLoopback: (0, _schemasDel5uzR.At)().optional()
      }).strict().optional()
    }).strict().optional(),
    trustedProxies: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
    allowRealIpFallback: (0, _schemasDel5uzR.At)().optional(),
    tools: (0, _schemasDel5uzR.Tn)({
      deny: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
      allow: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional()
    }).strict().optional(),
    webchat: (0, _schemasDel5uzR.Tn)({ chatHistoryMaxChars: (0, _schemasDel5uzR.wn)().int().positive().max(5e5).optional() }).strict().optional(),
    handshakeTimeoutMs: (0, _schemasDel5uzR.wn)().int().min(1).optional(),
    channelHealthCheckMinutes: (0, _schemasDel5uzR.wn)().int().min(0).optional(),
    channelStaleEventThresholdMinutes: (0, _schemasDel5uzR.wn)().int().min(1).optional(),
    channelMaxRestartsPerHour: (0, _schemasDel5uzR.wn)().int().min(1).optional(),
    tailscale: (0, _schemasDel5uzR.Tn)({
      mode: (0, _schemasDel5uzR.Xn)([
      (0, _schemasDel5uzR.dn)("off"),
      (0, _schemasDel5uzR.dn)("serve"),
      (0, _schemasDel5uzR.dn)("funnel")]
      ).optional(),
      resetOnExit: (0, _schemasDel5uzR.At)().optional(),
      preserveFunnel: (0, _schemasDel5uzR.At)().optional()
    }).strict().optional(),
    remote: GatewayRemoteConfigSchema,
    reload: (0, _schemasDel5uzR.Tn)({
      mode: (0, _schemasDel5uzR.Xn)([
      (0, _schemasDel5uzR.dn)("off"),
      (0, _schemasDel5uzR.dn)("restart"),
      (0, _schemasDel5uzR.dn)("hot"),
      (0, _schemasDel5uzR.dn)("hybrid")]
      ).optional(),
      debounceMs: (0, _schemasDel5uzR.wn)().int().min(0).optional(),
      deferralTimeoutMs: (0, _schemasDel5uzR.wn)().int().min(0).optional()
    }).strict().optional(),
    tls: (0, _schemasDel5uzR.Tn)({
      enabled: (0, _schemasDel5uzR.At)().optional(),
      autoGenerate: (0, _schemasDel5uzR.At)().optional(),
      certPath: (0, _schemasDel5uzR.Rn)().optional(),
      keyPath: (0, _schemasDel5uzR.Rn)().optional(),
      caPath: (0, _schemasDel5uzR.Rn)().optional()
    }).optional(),
    http: (0, _schemasDel5uzR.Tn)({
      endpoints: (0, _schemasDel5uzR.Tn)({
        chatCompletions: (0, _schemasDel5uzR.Tn)({
          enabled: (0, _schemasDel5uzR.At)().optional(),
          maxBodyBytes: (0, _schemasDel5uzR.wn)().int().positive().optional(),
          maxImageParts: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
          maxTotalImageBytes: (0, _schemasDel5uzR.wn)().int().positive().optional(),
          images: (0, _schemasDel5uzR.Tn)({ ...ResponsesEndpointUrlFetchShape }).strict().optional()
        }).strict().optional(),
        responses: (0, _schemasDel5uzR.Tn)({
          enabled: (0, _schemasDel5uzR.At)().optional(),
          maxBodyBytes: (0, _schemasDel5uzR.wn)().int().positive().optional(),
          maxUrlParts: (0, _schemasDel5uzR.wn)().int().nonnegative().optional(),
          files: (0, _schemasDel5uzR.Tn)({
            ...ResponsesEndpointUrlFetchShape,
            maxChars: (0, _schemasDel5uzR.wn)().int().positive().optional(),
            pdf: (0, _schemasDel5uzR.Tn)({
              maxPages: (0, _schemasDel5uzR.wn)().int().positive().optional(),
              maxPixels: (0, _schemasDel5uzR.wn)().int().positive().optional(),
              minTextChars: (0, _schemasDel5uzR.wn)().int().nonnegative().optional()
            }).strict().optional()
          }).strict().optional(),
          images: (0, _schemasDel5uzR.Tn)({ ...ResponsesEndpointUrlFetchShape }).strict().optional()
        }).strict().optional()
      }).strict().optional(),
      securityHeaders: (0, _schemasDel5uzR.Tn)({ strictTransportSecurity: (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.dn)(false)]).optional() }).strict().optional()
    }).strict().optional(),
    push: (0, _schemasDel5uzR.Tn)({ apns: (0, _schemasDel5uzR.Tn)({ relay: (0, _schemasDel5uzR.Tn)({
          baseUrl: (0, _schemasDel5uzR.Rn)().optional(),
          timeoutMs: (0, _schemasDel5uzR.wn)().int().positive().optional()
        }).strict().optional() }).strict().optional() }).strict().optional(),
    nodes: (0, _schemasDel5uzR.Tn)({
      browser: (0, _schemasDel5uzR.Tn)({
        mode: (0, _schemasDel5uzR.Xn)([
        (0, _schemasDel5uzR.dn)("auto"),
        (0, _schemasDel5uzR.dn)("manual"),
        (0, _schemasDel5uzR.dn)("off")]
        ).optional(),
        node: (0, _schemasDel5uzR.Rn)().optional()
      }).strict().optional(),
      pairing: (0, _schemasDel5uzR.Tn)({ autoApproveCidrs: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional() }).strict().optional(),
      allowCommands: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
      denyCommands: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional()
    }).strict().optional()
  }).strict().superRefine((gateway, ctx) => {
    const effectiveHealthCheckMinutes = gateway.channelHealthCheckMinutes ?? 5;
    if (gateway.channelStaleEventThresholdMinutes != null && effectiveHealthCheckMinutes !== 0 && gateway.channelStaleEventThresholdMinutes < effectiveHealthCheckMinutes) ctx.addIssue({
      code: _compatBCpUj7Jq.n.custom,
      path: ["channelStaleEventThresholdMinutes"],
      message: "channelStaleEventThresholdMinutes should be >= channelHealthCheckMinutes to avoid delayed stale detection"
    });
  }).optional(),
  memory: MemorySchema,
  mcp: McpConfigSchema,
  skills: (0, _schemasDel5uzR.Tn)({
    allowBundled: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
    load: (0, _schemasDel5uzR.Tn)({
      extraDirs: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
      allowSymlinkTargets: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
      watch: (0, _schemasDel5uzR.At)().optional(),
      watchDebounceMs: (0, _schemasDel5uzR.wn)().int().min(0).optional()
    }).strict().optional(),
    install: (0, _schemasDel5uzR.Tn)({
      preferBrew: (0, _schemasDel5uzR.At)().optional(),
      nodeManager: (0, _schemasDel5uzR.Xn)([
      (0, _schemasDel5uzR.dn)("npm"),
      (0, _schemasDel5uzR.dn)("pnpm"),
      (0, _schemasDel5uzR.dn)("yarn"),
      (0, _schemasDel5uzR.dn)("bun")]
      ).optional(),
      allowUploadedArchives: (0, _schemasDel5uzR.At)().optional()
    }).strict().optional(),
    limits: (0, _schemasDel5uzR.Tn)({
      maxCandidatesPerRoot: (0, _schemasDel5uzR.wn)().int().min(1).optional(),
      maxSkillsLoadedPerSource: (0, _schemasDel5uzR.wn)().int().min(1).optional(),
      maxSkillsInPrompt: (0, _schemasDel5uzR.wn)().int().min(0).optional(),
      maxSkillsPromptChars: (0, _schemasDel5uzR.wn)().int().min(0).optional(),
      maxSkillFileBytes: (0, _schemasDel5uzR.wn)().int().min(0).optional()
    }).strict().optional(),
    entries: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), SkillEntrySchema).optional()
  }).strict().optional(),
  plugins: (0, _schemasDel5uzR.Tn)({
    enabled: (0, _schemasDel5uzR.At)().optional(),
    allow: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
    deny: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional(),
    load: (0, _schemasDel5uzR.Tn)({ paths: (0, _schemasDel5uzR.Et)((0, _schemasDel5uzR.Rn)()).optional() }).strict().optional(),
    slots: (0, _schemasDel5uzR.Tn)({
      memory: (0, _schemasDel5uzR.Rn)().optional(),
      contextEngine: (0, _schemasDel5uzR.Rn)().optional()
    }).strict().optional(),
    entries: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), PluginEntrySchema).optional(),
    bundledDiscovery: (0, _schemasDel5uzR.yt)(["compat", "allowlist"]).optional()
  }).strict().optional(),
  canvasHost: LegacyCanvasHostSchema,
  surfaces: (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Tn)({ silentReply: SilentReplyPolicyConfigSchema.optional() }).strict()).optional(),
  proxy: ProxyConfigSchema
}).strict().superRefine((cfg, ctx) => {
  const agents = cfg.agents?.list ?? [];
  if (agents.length === 0) return;
  const agentIds = new Set(agents.map((agent) => agent.id));
  const broadcast = cfg.broadcast;
  if (!broadcast) return;
  for (const [peerId, ids] of Object.entries(broadcast)) {
    if (peerId === "strategy") continue;
    if (!Array.isArray(ids)) continue;
    for (let idx = 0; idx < ids.length; idx += 1) {
      const agentId = ids[idx];
      if (!agentIds.has(agentId)) ctx.addIssue({
        code: _compatBCpUj7Jq.n.custom,
        path: [
        "broadcast",
        peerId,
        idx],

        message: `Unknown agent id "${agentId}" (not in agents.list).`
      });
    }
  }
});
//#endregion /* v9-cbcd69426a23432a */
