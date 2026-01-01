"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.n = stripShippedPluginInstallConfigRecords;exports.t = extractShippedPluginInstallConfigRecords;var _schemasDel5uzR = require("./schemas-Del5uzR8.js");
var _zodSchemaInstallsD7BhBdmh = require("./zod-schema.installs-D7BhBdmh.js");
//#region src/config/plugin-install-config-migration.ts
const PluginInstallRecordsSchema = (0, _schemasDel5uzR.Nn)((0, _schemasDel5uzR.Rn)(), (0, _schemasDel5uzR.Tn)(_zodSchemaInstallsD7BhBdmh.n).passthrough());
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function pruneEmptyPluginsObject(plugins) {
  const { installs: _installs, ...rest } = plugins;
  return Object.keys(rest).length === 0 ? void 0 : rest;
}
function extractShippedPluginInstallConfigRecords(config) {
  if (!isRecord(config) || !isRecord(config.plugins)) return {};
  const parsed = PluginInstallRecordsSchema.safeParse(config.plugins.installs);
  return parsed.success ? structuredClone(parsed.data) : {};
}
function stripShippedPluginInstallConfigRecords(config) {
  if (!isRecord(config) || !isRecord(config.plugins) || !("installs" in config.plugins)) return config;
  const plugins = pruneEmptyPluginsObject(config.plugins);
  const { plugins: _plugins, ...rest } = config;
  return plugins === void 0 ? rest : {
    ...rest,
    plugins
  };
}
//#endregion /* v9-a2a39b999b72e36d */
