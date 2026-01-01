"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.default = void 0;var _providerCatalog0bGkrp = require("../../provider-catalog-0bGkrp95.js");
//#region extensions/moonshot/provider-discovery.ts
const moonshotProviderDiscovery = exports.default = {
  id: "moonshot",
  label: "Moonshot",
  docsPath: "/providers/moonshot",
  auth: [],
  staticCatalog: {
    order: "simple",
    run: async () => ({ provider: (0, _providerCatalog0bGkrp.a)() })
  }
};
//#endregion /* v9-bb05e8e0607a0ac3 */
