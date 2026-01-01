"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.t = normalizeAnyChannelId;var _stringCoerceDyL154ka = require("./string-coerce-DyL154ka.js");
var _registryLookupCxRGF57q = require("./registry-lookup-CxRGF57q.js");
//#region src/channels/registry-normalize.ts
function normalizeAnyChannelId(raw) {
  const key = (0, _stringCoerceDyL154ka.s)(raw);
  if (!key) return null;
  return (0, _registryLookupCxRGF57q.t)(key)?.plugin.id ?? null;
}
//#endregion /* v9-8f07a6d6fc1457a2 */
