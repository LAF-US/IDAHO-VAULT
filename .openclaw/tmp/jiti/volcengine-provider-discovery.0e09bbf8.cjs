"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.default = void 0;var _providerCatalogWn341Uo = require("../../provider-catalog-wn341Uo6.js");
//#region extensions/volcengine/provider-discovery.ts
const volcengineProviderDiscovery = exports.default = [{
  id: "volcengine",
  label: "Volcengine",
  docsPath: "/providers/models",
  auth: [],
  staticCatalog: {
    order: "simple",
    run: async () => ({ provider: (0, _providerCatalogWn341Uo.n)() })
  }
}, {
  id: "volcengine-plan",
  label: "Volcengine Plan",
  docsPath: "/providers/models",
  auth: [],
  staticCatalog: {
    order: "simple",
    run: async () => ({ provider: (0, _providerCatalogWn341Uo.t)() })
  }
}];
//#endregion /* v9-a4423ec31f0d5633 */
