"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.t = resolveRuntimeTextTransforms;var _pluginTextTransformsJHXsIkoa = require("./plugin-text-transforms-jHXsIkoa.js");
var _activeRuntimeRegistryWEpAEHY = require("./active-runtime-registry-wEpAEHY2.js");
//#region src/plugins/text-transforms.runtime.ts
function resolveRuntimeTextTransforms() {
  const registry = (0, _activeRuntimeRegistryWEpAEHY.t)();
  return (0, _pluginTextTransformsJHXsIkoa.n)(...(Array.isArray(registry?.textTransforms) ? registry.textTransforms.map((entry) => entry.transforms) : []));
}
//#endregion /* v9-8ec80c5a83cb0da6 */
