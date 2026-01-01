"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.n = resolveWebSearchProviderCredential;exports.r = resolveCitationRedirectUrl;exports.t = createPluginBackedWebSearchProvider;var _typesSecretsDwPik3M = require("./types.secrets-DwPik3M8.js");
require("./enable-DL58ncJE.js");
var _normalizeSecretInputCsdRhsMj = require("./normalize-secret-input-CsdRhsMj.js");
require("./common-E9YpX7pB.js");
require("./external-content-BWPoz0BU.js");
require("./web-shared-CYJpPo1M.js");
require("./web-search-provider-common-Dg4Eh9ob.js");
var _webGuardedFetchCK8ghWAC = require("./web-guarded-fetch-CK8ghWAC.js");
//#region src/agents/tools/web-search-citation-redirect.ts
const REDIRECT_TIMEOUT_MS = 5e3;
/**
* Resolve a citation redirect URL to its final destination using a HEAD request.
* Returns the original URL if resolution fails or times out.
*/
async function resolveCitationRedirectUrl(url) {
  try {
    return await (0, _webGuardedFetchCK8ghWAC.r)({
      url,
      init: { method: "HEAD" },
      timeoutMs: REDIRECT_TIMEOUT_MS
    }, async ({ finalUrl }) => finalUrl || url);
  } catch {
    return url;
  }
}
//#endregion
//#region src/agents/tools/web-search-provider-credentials.ts
function resolveWebSearchProviderCredential(params) {
  const fromConfig = (0, _normalizeSecretInputCsdRhsMj.n)((0, _typesSecretsDwPik3M.d)(params.credentialValue));
  if (fromConfig) return fromConfig;
  const credentialRef = (0, _typesSecretsDwPik3M.m)({ value: params.credentialValue }).ref;
  if (credentialRef) {
    if (credentialRef.source !== "env") return;
    const fromEnvRef = (0, _normalizeSecretInputCsdRhsMj.n)(process.env[credentialRef.id]);
    if (fromEnvRef) return fromEnvRef;
    return;
  }
  for (const envVar of params.envVars) {
    const fromEnv = (0, _normalizeSecretInputCsdRhsMj.n)(process.env[envVar]);
    if (fromEnv) return fromEnv;
  }
}
//#endregion
//#region src/plugin-sdk/provider-web-search.ts
/**
* @deprecated Implement provider-owned `createTool(...)` directly on the
* returned WebSearchProviderPlugin instead of routing through core.
*/
function createPluginBackedWebSearchProvider(provider) {
  return {
    ...provider,
    createTool: () => {
      throw new Error(`createPluginBackedWebSearchProvider(${provider.id}) is no longer supported. Define provider-owned createTool(...) directly in the extension's WebSearchProviderPlugin.`);
    }
  };
}
//#endregion /* v9-77dbbf364f5becb2 */
