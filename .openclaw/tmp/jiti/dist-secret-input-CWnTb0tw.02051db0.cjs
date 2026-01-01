"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.n = buildSecretInputArraySchema;exports.r = buildSecretInputSchema;exports.t = buildOptionalSecretInputSchema;var _typesSecretsDwPik3M = require("./types.secrets-DwPik3M8.js");
var _schemasDel5uzR = require("./schemas-Del5uzR8.js");
var _refContractD_h_G00C = require("./ref-contract-D_h_G00C.js");
var _zodSchemaSensitive3GVmnUbm = require("./zod-schema.sensitive-3GVmnUbm.js");
//#region src/plugin-sdk/secret-input-schema.ts
function buildSecretInputSchema() {
  return secretInputSchema;
}
const providerSchema = (0, _schemasDel5uzR.Rn)().regex(_refContractD_h_G00C.r, "Secret reference provider must match /^[a-z][a-z0-9_-]{0,63}$/ (example: \"default\").");
const secretInputSchema = (0, _schemasDel5uzR.Xn)([(0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Bt)("source", [
(0, _schemasDel5uzR.Tn)({
  source: (0, _schemasDel5uzR.dn)("env"),
  provider: providerSchema,
  id: (0, _schemasDel5uzR.Rn)().regex(_typesSecretsDwPik3M.n, "Env secret reference id must match /^[A-Z][A-Z0-9_]{0,127}$/ (example: \"OPENAI_API_KEY\").")
}),
(0, _schemasDel5uzR.Tn)({
  source: (0, _schemasDel5uzR.dn)("file"),
  provider: providerSchema,
  id: (0, _schemasDel5uzR.Rn)().refine(_refContractD_h_G00C.s, "File secret reference id must be an absolute JSON pointer (example: \"/providers/openai/apiKey\"), or \"value\" for singleValue mode.")
}),
(0, _schemasDel5uzR.Tn)({
  source: (0, _schemasDel5uzR.dn)("exec"),
  provider: providerSchema,
  id: (0, _schemasDel5uzR.Rn)().refine(_refContractD_h_G00C.o, (0, _refContractD_h_G00C.a)())
})]
)]).register(_zodSchemaSensitive3GVmnUbm.t);
//#endregion
//#region src/plugin-sdk/secret-input.ts
/** Optional version of the shared secret-input schema. */
function buildOptionalSecretInputSchema() {
  return buildSecretInputSchema().optional();
}
/** Array version of the shared secret-input schema. */
function buildSecretInputArraySchema() {
  return (0, _schemasDel5uzR.Et)(buildSecretInputSchema());
}
//#endregion /* v9-707886d3a01ecc24 */
