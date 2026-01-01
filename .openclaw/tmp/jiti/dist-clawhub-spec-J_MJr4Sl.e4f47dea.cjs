"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.t = parseClawHubPluginSpec;var _stringCoerceDyL154ka = require("./string-coerce-DyL154ka.js");
//#region src/infra/clawhub-spec.ts
function parseClawHubPluginSpec(raw) {
  const trimmed = raw.trim();
  if (!(0, _stringCoerceDyL154ka.a)(trimmed).startsWith("clawhub:")) return null;
  const spec = trimmed.slice(8).trim();
  if (!spec) return null;
  const atIndex = spec.lastIndexOf("@");
  if (atIndex <= 0) return { name: spec };
  if (atIndex >= spec.length - 1) return null;
  const name = spec.slice(0, atIndex).trim();
  const version = spec.slice(atIndex + 1).trim();
  if (!name || !version) return null;
  return {
    name,
    version
  };
}
//#endregion /* v9-c915c31e24b119f3 */
