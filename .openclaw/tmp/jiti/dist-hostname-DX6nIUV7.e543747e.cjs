"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.t = normalizeHostname;var _stringCoerceDyL154ka = require("./string-coerce-DyL154ka.js");
//#region src/infra/net/hostname.ts
function normalizeHostname(hostname) {
  const normalized = (0, _stringCoerceDyL154ka.a)(hostname).replace(/\.$/, "");
  if (normalized.startsWith("[") && normalized.endsWith("]")) return normalized.slice(1, -1);
  return normalized;
}
//#endregion /* v9-aeb2ea154fd2395a */
