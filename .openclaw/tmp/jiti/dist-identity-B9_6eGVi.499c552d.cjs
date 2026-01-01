"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.n = resolveAuthProfileMetadata;exports.t = buildAuthProfileId;var _stringCoerceDyL154ka = require("./string-coerce-DyL154ka.js");
//#region src/agents/auth-profiles/identity.ts
function resolveStoredMetadata(store, profileId) {
  const profile = store?.profiles[profileId];
  if (!profile) return {};
  return {
    displayName: "displayName" in profile ? (0, _stringCoerceDyL154ka.c)(profile.displayName) : void 0,
    email: "email" in profile ? (0, _stringCoerceDyL154ka.c)(profile.email) : void 0
  };
}
function buildAuthProfileId(params) {
  return `${(0, _stringCoerceDyL154ka.c)(params.profilePrefix) ?? params.providerId}:${(0, _stringCoerceDyL154ka.c)(params.profileName) ?? "default"}`;
}
function resolveAuthProfileMetadata(params) {
  const configured = params.cfg?.auth?.profiles?.[params.profileId];
  const stored = resolveStoredMetadata(params.store, params.profileId);
  return {
    displayName: (0, _stringCoerceDyL154ka.c)(configured?.displayName) ?? stored.displayName,
    email: (0, _stringCoerceDyL154ka.c)(configured?.email) ?? stored.email
  };
}
//#endregion /* v9-74aee73a6068cfb1 */
