"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.a = resolveStaticAllowlistModelKey;exports.i = normalizeStaticProviderModelId;exports.n = modelKey;exports.o = normalizeProviderModelIdWithManifest;exports.r = normalizeConfiguredProviderCatalogModelId;exports.t = formatLiteralProviderPrefixedModelRef;var _stringCoerceDyL154ka = require("./string-coerce-DyL154ka.js");
var _providerIdZTW9Rdln = require("./provider-id-zTW9Rdln.js");
var _providerModelIdNormalizeBPUSCSQX = require("./provider-model-id-normalize-BPUSCSQX.js");
var _pluginMetadataSnapshotC_V3F5M = require("./plugin-metadata-snapshot-C-_V3F5M.js");
var _pluginRegistryCgH_ZSlH = require("./plugin-registry-CgH_ZSlH.js");
var _runtimeStateDRIYGASz = require("./runtime-state-DRIYGASz.js");
//#region src/plugins/manifest-model-id-normalization.ts
function collectManifestModelIdNormalizationPolicies(plugins) {
  const policies = /* @__PURE__ */new Map();
  for (const plugin of plugins) for (const [provider, policy] of Object.entries(plugin.modelIdNormalization?.providers ?? {})) policies.set((0, _stringCoerceDyL154ka.a)(provider), policy);
  return policies;
}
let cachedPolicies;
function resolveMetadataSnapshotForPolicies(params = {}) {
  const env = params.env ?? process.env;
  const workspaceDir = params.workspaceDir ?? (0, _runtimeStateDRIYGASz.n)();
  const current = (0, _pluginRegistryCgH_ZSlH.v)({
    config: params.config,
    env,
    workspaceDir
  });
  if (current) return {
    snapshot: current,
    cacheable: true
  };
  return {
    snapshot: (0, _pluginMetadataSnapshotC_V3F5M.i)({
      config: params.config ?? {},
      env,
      workspaceDir
    }),
    cacheable: false
  };
}
function loadManifestModelIdNormalizationPolicies(params = {}) {
  if (params.plugins) return collectManifestModelIdNormalizationPolicies(params.plugins);
  const { snapshot, cacheable } = resolveMetadataSnapshotForPolicies(params);
  const configFingerprint = snapshot.configFingerprint;
  if (cacheable && configFingerprint && cachedPolicies?.configFingerprint === configFingerprint) return cachedPolicies.policies;
  const policies = collectManifestModelIdNormalizationPolicies(snapshot.plugins);
  if (cacheable && configFingerprint) cachedPolicies = {
    configFingerprint,
    policies
  };
  return policies;
}
function resolveManifestModelIdNormalizationPolicy(provider, params = {}) {
  const providerId = (0, _stringCoerceDyL154ka.a)(provider);
  return loadManifestModelIdNormalizationPolicies(params).get(providerId);
}
function hasProviderPrefix(modelId) {
  return modelId.includes("/");
}
function formatPrefixedModelId(prefix, modelId) {
  return `${prefix.replace(/\/+$/u, "")}/${modelId.replace(/^\/+/u, "")}`;
}
function normalizeProviderModelIdWithManifest(params) {
  const policy = resolveManifestModelIdNormalizationPolicy(params.provider, params);
  if (!policy) return;
  let modelId = params.context.modelId.trim();
  if (!modelId) return modelId;
  for (const prefix of policy.stripPrefixes ?? []) {
    const normalizedPrefix = (0, _stringCoerceDyL154ka.a)(prefix);
    if (normalizedPrefix && (0, _stringCoerceDyL154ka.a)(modelId).startsWith(normalizedPrefix)) {
      modelId = modelId.slice(prefix.length);
      break;
    }
  }
  modelId = policy.aliases?.[(0, _stringCoerceDyL154ka.a)(modelId)] ?? modelId;
  if (!hasProviderPrefix(modelId)) {
    for (const rule of policy.prefixWhenBareAfterAliasStartsWith ?? []) if ((0, _stringCoerceDyL154ka.a)(modelId).startsWith(rule.modelPrefix.toLowerCase())) return formatPrefixedModelId(rule.prefix, modelId);
    if (policy.prefixWhenBare) return formatPrefixedModelId(policy.prefixWhenBare, modelId);
  }
  return modelId;
}
//#endregion
//#region src/agents/model-ref-shared.ts
function modelKey(provider, model) {
  const providerId = provider.trim();
  const modelId = model.trim();
  if (!providerId) return modelId;
  if (!modelId) return providerId;
  return (0, _stringCoerceDyL154ka.a)(modelId).startsWith(`${(0, _stringCoerceDyL154ka.a)(providerId)}/`) ? modelId : `${providerId}/${modelId}`;
}
function normalizeStaticProviderModelId(provider, model, options = {}) {
  const normalizedProvider = (0, _providerIdZTW9Rdln.r)(provider);
  if (options.allowManifestNormalization === false) return normalizeBuiltInProviderModelId(normalizedProvider, model);
  return normalizeBuiltInProviderModelId(normalizedProvider, normalizeProviderModelIdWithManifest({
    provider: normalizedProvider,
    plugins: options.manifestPlugins,
    context: {
      provider: normalizedProvider,
      modelId: model
    }
  }) ?? model);
}
function normalizeBuiltInProviderModelId(provider, model) {
  if (provider === "google" || provider === "google-gemini-cli" || provider === "google-vertex") return (0, _providerModelIdNormalizeBPUSCSQX.n)(model);
  return model;
}
function normalizeConfiguredProviderCatalogModelId(provider, model, options = {}) {
  const providerModel = normalizeStaticProviderModelId(provider, model, options);
  const googlePrefix = "google/";
  if (!providerModel.startsWith(googlePrefix)) {
    const slash = providerModel.indexOf("/");
    if (slash <= 0 || slash >= providerModel.length - 1) return providerModel;
    const prefix = providerModel.slice(0, slash + 1);
    const suffix = providerModel.slice(slash + 1);
    if (!suffix.startsWith(googlePrefix)) return providerModel;
    const normalizedSuffix = (0, _providerModelIdNormalizeBPUSCSQX.n)(suffix);
    return normalizedSuffix === suffix ? providerModel : `${prefix}${normalizedSuffix}`;
  }
  const modelId = providerModel.slice(7);
  const normalizedModelId = (0, _providerModelIdNormalizeBPUSCSQX.n)(modelId);
  return normalizedModelId === modelId ? providerModel : `${googlePrefix}${normalizedModelId}`;
}
function parseStaticModelRef(raw, defaultProvider) {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const slash = trimmed.indexOf("/");
  const providerRaw = slash === -1 ? defaultProvider : trimmed.slice(0, slash).trim();
  const modelRaw = slash === -1 ? trimmed : trimmed.slice(slash + 1).trim();
  if (!providerRaw || !modelRaw) return null;
  const provider = (0, _providerIdZTW9Rdln.r)(providerRaw);
  return {
    provider,
    model: normalizeStaticProviderModelId(provider, modelRaw)
  };
}
function resolveStaticAllowlistModelKey(raw, defaultProvider) {
  const parsed = parseStaticModelRef(raw, defaultProvider);
  if (!parsed) return null;
  return modelKey(parsed.provider, parsed.model);
}
function formatLiteralProviderPrefixedModelRef(provider, modelRef) {
  const providerId = (0, _providerIdZTW9Rdln.r)(provider);
  const trimmedRef = modelRef.trim();
  if (!providerId || !trimmedRef) return trimmedRef;
  const normalizedRef = (0, _stringCoerceDyL154ka.a)(trimmedRef);
  const literalPrefix = `${providerId}/${providerId}/`;
  if (normalizedRef.startsWith(literalPrefix)) return trimmedRef;
  return normalizedRef.startsWith(`${providerId}/`) ? `${providerId}/${trimmedRef}` : trimmedRef;
}
//#endregion /* v9-debe89df74f60016 */
