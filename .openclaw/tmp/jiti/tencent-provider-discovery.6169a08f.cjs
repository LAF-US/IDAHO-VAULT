"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.default = void 0;var _providerCatalogBJVFoaeo = require("../../provider-catalog-BJVFoaeo.js");
//#region extensions/tencent/provider-discovery.ts
const tencentProviderDiscovery = exports.default = {
  id: "tencent-tokenhub",
  label: "Tencent TokenHub",
  docsPath: "/providers/models",
  auth: [],
  staticCatalog: {
    order: "simple",
    run: async () => ({ provider: (0, _providerCatalogBJVFoaeo.t)() })
  }
};
//#endregion /* v9-6b36d0b589db466b */
