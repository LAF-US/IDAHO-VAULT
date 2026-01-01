"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.t = extensionUsesSkippedScannerPath;require("./path-safety-CBe_wA_B.js");
//#region src/security/scan-paths.ts
function extensionUsesSkippedScannerPath(entry) {
  return entry.split(/[\\/]+/).filter(Boolean).some((segment) => segment === "node_modules" || segment.startsWith(".") && segment !== "." && segment !== "..");
}
//#endregion /* v9-975a347781090f94 */
