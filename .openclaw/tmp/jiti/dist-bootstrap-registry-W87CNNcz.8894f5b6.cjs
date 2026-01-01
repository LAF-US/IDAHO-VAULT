"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.n = getBootstrapChannelSecrets;exports.r = listBundledChannelIds;exports.t = getBootstrapChannelPlugin;var _stringCoerceDyL154ka = require("./string-coerce-DyL154ka.js");
var _channelCatalogRegistryDtJ_ZeqX = require("./channel-catalog-registry-DtJ_ZeqX.js");
var _bundled0oTAwz0N = require("./bundled-0oTAwz0N.js");
//#region src/channels/plugins/bundled-ids.ts
function listBundledChannelIdsForRoot(_packageRoot, env = process.env) {
  return (0, _channelCatalogRegistryDtJ_ZeqX.t)({
    origin: "bundled",
    env
  }).map((entry) => entry.channel.id).filter((channelId) => Boolean(channelId)).toSorted((left, right) => left.localeCompare(right));
}
function listBundledChannelIds(env = process.env) {
  return listBundledChannelIdsForRoot((0, _bundled0oTAwz0N.h)(env).cacheKey, env);
}
//#endregion
//#region src/channels/plugins/bootstrap-registry.ts
function resolveBootstrapChannelId(id) {
  return (0, _stringCoerceDyL154ka.c)(id) ?? "";
}
function mergePluginSection(runtimeValue, setupValue) {
  if (runtimeValue && setupValue && typeof runtimeValue === "object" && typeof setupValue === "object") {
    const merged = { ...runtimeValue };
    for (const [key, value] of Object.entries(setupValue)) if (value !== void 0) merged[key] = value;
    return { ...merged };
  }
  return setupValue ?? runtimeValue;
}
function mergeBootstrapPlugin(runtimePlugin, setupPlugin) {
  return {
    ...runtimePlugin,
    ...setupPlugin,
    meta: mergePluginSection(runtimePlugin.meta, setupPlugin.meta),
    capabilities: mergePluginSection(runtimePlugin.capabilities, setupPlugin.capabilities),
    commands: mergePluginSection(runtimePlugin.commands, setupPlugin.commands),
    doctor: mergePluginSection(runtimePlugin.doctor, setupPlugin.doctor),
    reload: mergePluginSection(runtimePlugin.reload, setupPlugin.reload),
    config: mergePluginSection(runtimePlugin.config, setupPlugin.config),
    setup: mergePluginSection(runtimePlugin.setup, setupPlugin.setup),
    messaging: mergePluginSection(runtimePlugin.messaging, setupPlugin.messaging),
    actions: mergePluginSection(runtimePlugin.actions, setupPlugin.actions),
    secrets: mergePluginSection(runtimePlugin.secrets, setupPlugin.secrets)
  };
}
function getBootstrapChannelPlugin(id) {
  const resolvedId = resolveBootstrapChannelId(id);
  if (!resolvedId) return;
  let runtimePlugin;
  let setupPlugin;
  try {
    runtimePlugin = (0, _bundled0oTAwz0N.r)(resolvedId);
    setupPlugin = (0, _bundled0oTAwz0N.a)(resolvedId);
  } catch {
    return;
  }
  return runtimePlugin && setupPlugin ? mergeBootstrapPlugin(runtimePlugin, setupPlugin) : setupPlugin ?? runtimePlugin;
}
function getBootstrapChannelSecrets(id) {
  const resolvedId = resolveBootstrapChannelId(id);
  if (!resolvedId) return;
  try {
    return mergePluginSection((0, _bundled0oTAwz0N.i)(resolvedId), (0, _bundled0oTAwz0N.o)(resolvedId));
  } catch {
    return;
  }
}
//#endregion /* v9-e44855605362d3e6 */
