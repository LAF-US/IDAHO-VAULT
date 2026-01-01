"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.n = buildBytePlusProvider;exports.t = buildBytePlusCodingProvider;var _providerCatalogSharedBLp5nwNN = require("./provider-catalog-shared-BLp5nwNN.js");
var _openclawPluginCa6Sljk = require("./openclaw.plugin-Ca6Sljk7.js");
//#region extensions/byteplus/provider-catalog.ts
function buildBytePlusProvider() {
  return (0, _providerCatalogSharedBLp5nwNN.n)({
    providerId: "byteplus",
    catalog: _openclawPluginCa6Sljk.t.providers.byteplus
  });
}
function buildBytePlusCodingProvider() {
  return (0, _providerCatalogSharedBLp5nwNN.n)({
    providerId: "byteplus-plan",
    catalog: _openclawPluginCa6Sljk.t.providers["byteplus-plan"]
  });
}
//#endregion /* v9-9c3b920a75f92bde */
