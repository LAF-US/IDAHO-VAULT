"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.a = tryLoadActivatedBundledPluginPublicSurfaceModuleSync;exports.i = resetFacadeRuntimeStateForTest;exports.n = loadActivatedBundledPluginPublicSurfaceModuleSync;exports.r = loadBundledPluginPublicSurfaceModuleSync;exports.t = createLazyFacadeValue;var _bundledDirCcqVVqEn = require("./bundled-dir-CcqVVqEn.js");
var _pluginModuleLoaderCacheD0U0PNnl = require("./plugin-module-loader-cache-D0U0PNnl.js");
var _sdkAliasBqTLUqwL = require("./sdk-alias-BqTLUqwL.js");
var _facadeResolutionSharedDp7n2TN = require("./facade-resolution-shared-Dp7n2TN8.js");
var _facadeLoaderCog8gw3V = require("./facade-loader-Cog8gw3V.js");
var _nodeModule = require("node:module");
var _nodeUrl = require("node:url");
var _nodePath = _interopRequireDefault(require("node:path"));function _interopRequireDefault(e) {return e && e.__esModule ? e : { default: e };}
//#region src/plugin-sdk/facade-runtime.ts
function createLazyFacadeValue(loadFacadeModule, key) {
  return (...args) => {
    const value = loadFacadeModule()[key];
    if (typeof value !== "function") return value;
    return value(...args);
  };
}
const OPENCLAW_PACKAGE_ROOT = (0, _sdkAliasBqTLUqwL.l)({
  modulePath: (0, _nodeUrl.fileURLToPath)("file:///Users/logan/.nvm/versions/node/v24.15.0/lib/node_modules/openclaw/dist/facade-runtime-D0XwEzEs.js"),
  moduleUrl: "file:///Users/logan/.nvm/versions/node/v24.15.0/lib/node_modules/openclaw/dist/facade-runtime-D0XwEzEs.js"
}) ?? (0, _nodeUrl.fileURLToPath)(new URL("../..", "file:///Users/logan/.nvm/versions/node/v24.15.0/lib/node_modules/openclaw/dist/facade-runtime-D0XwEzEs.js"));
const CURRENT_MODULE_PATH = (0, _nodeUrl.fileURLToPath)("file:///Users/logan/.nvm/versions/node/v24.15.0/lib/node_modules/openclaw/dist/facade-runtime-D0XwEzEs.js");
const OPENCLAW_SOURCE_EXTENSIONS_ROOT = _nodePath.default.resolve(OPENCLAW_PACKAGE_ROOT, "extensions");
function createFacadeResolutionKey(params) {
  const bundledPluginsDir = (0, _bundledDirCcqVVqEn.n)(params.env ?? process.env);
  return (0, _facadeResolutionSharedDp7n2TN.t)({
    ...params,
    bundledPluginsDir,
    ...(params.env ? { env: params.env } : {})
  });
}
function resolveRegistryPluginModuleLocation(params) {
  return loadFacadeActivationCheckRuntime().resolveRegistryPluginModuleLocation({
    ...params,
    resolutionKey: createFacadeResolutionKey(params)
  });
}
function resolveFacadeModuleLocationUncached(params) {
  const env = params.env ?? process.env;
  if (!(0, _bundledDirCcqVVqEn.t)(env)) {
    const bundledPluginsDir = (0, _bundledDirCcqVVqEn.n)(env);
    const bundledLocation = (0, _facadeResolutionSharedDp7n2TN.n)({
      ...params,
      currentModulePath: CURRENT_MODULE_PATH,
      packageRoot: OPENCLAW_PACKAGE_ROOT,
      bundledPluginsDir
    });
    if (bundledLocation) return bundledLocation;
  }
  return resolveRegistryPluginModuleLocation(params);
}
function resolveFacadeModuleLocation(params) {
  return resolveFacadeModuleLocationUncached(params);
}
const nodeRequire = (0, _nodeModule.createRequire)("file:///Users/logan/.nvm/versions/node/v24.15.0/lib/node_modules/openclaw/dist/facade-runtime-D0XwEzEs.js");
const FACADE_ACTIVATION_CHECK_RUNTIME_CANDIDATES = ["./facade-activation-check.runtime.js", "./facade-activation-check.runtime.ts"];
let facadeActivationCheckRuntimeModule;
const facadeActivationCheckRuntimeLoaders = /* @__PURE__ */new Map();
function getFacadeActivationCheckRuntimeSourceLoader(modulePath) {
  return (0, _pluginModuleLoaderCacheD0U0PNnl.r)({
    cache: facadeActivationCheckRuntimeLoaders,
    modulePath,
    importerUrl: "file:///Users/logan/.nvm/versions/node/v24.15.0/lib/node_modules/openclaw/dist/facade-runtime-D0XwEzEs.js",
    loaderFilename: "file:///Users/logan/.nvm/versions/node/v24.15.0/lib/node_modules/openclaw/dist/facade-runtime-D0XwEzEs.js",
    aliasMap: {}
  });
}
function loadFacadeActivationCheckRuntimeFromCandidates(loadCandidate) {
  for (const candidate of FACADE_ACTIVATION_CHECK_RUNTIME_CANDIDATES) try {
    return loadCandidate(candidate);
  } catch {}
}
function loadFacadeActivationCheckRuntime() {
  if (facadeActivationCheckRuntimeModule) return facadeActivationCheckRuntimeModule;
  facadeActivationCheckRuntimeModule = loadFacadeActivationCheckRuntimeFromCandidates((candidate) => nodeRequire(candidate));
  if (facadeActivationCheckRuntimeModule) return facadeActivationCheckRuntimeModule;
  facadeActivationCheckRuntimeModule = loadFacadeActivationCheckRuntimeFromCandidates((candidate) => getFacadeActivationCheckRuntimeSourceLoader(candidate)(candidate));
  if (facadeActivationCheckRuntimeModule) return facadeActivationCheckRuntimeModule;
  throw new Error("Unable to load facade activation check runtime");
}
function loadFacadeModuleAtLocationSync(params) {
  return (0, _facadeLoaderCog8gw3V.i)(params);
}
function buildFacadeActivationCheckParams(params, location = resolveFacadeModuleLocation(params)) {
  return {
    ...params,
    location,
    sourceExtensionsRoot: OPENCLAW_SOURCE_EXTENSIONS_ROOT,
    resolutionKey: createFacadeResolutionKey(params)
  };
}
function loadBundledPluginPublicSurfaceModuleSync(params) {
  const location = resolveFacadeModuleLocation(params);
  const trackedPluginId = () => loadFacadeActivationCheckRuntime().resolveTrackedFacadePluginId(buildFacadeActivationCheckParams(params, location));
  if (!location) return (0, _facadeLoaderCog8gw3V.r)({
    ...params,
    trackedPluginId
  });
  return loadFacadeModuleAtLocationSync({
    location,
    trackedPluginId,
    runtimeDeps: {
      pluginId: params.dirName,
      ...(params.env ? { env: params.env } : {})
    }
  });
}
function loadActivatedBundledPluginPublicSurfaceModuleSync(params) {
  loadFacadeActivationCheckRuntime().resolveActivatedBundledPluginPublicSurfaceAccessOrThrow(buildFacadeActivationCheckParams(params));
  return loadBundledPluginPublicSurfaceModuleSync(params);
}
function tryLoadActivatedBundledPluginPublicSurfaceModuleSync(params) {
  if (!loadFacadeActivationCheckRuntime().resolveBundledPluginPublicSurfaceAccess(buildFacadeActivationCheckParams(params)).allowed) return null;
  return loadBundledPluginPublicSurfaceModuleSync(params);
}
function resetFacadeRuntimeStateForTest() {
  (0, _facadeLoaderCog8gw3V.a)();
  facadeActivationCheckRuntimeModule = void 0;
  facadeActivationCheckRuntimeLoaders.clear();
}
//#endregion /* v9-62d50d0c9b55d0dd */
