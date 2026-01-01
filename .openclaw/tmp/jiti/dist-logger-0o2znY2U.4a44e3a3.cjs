"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.a = logWarn;exports.i = logSuccess;exports.n = logError;exports.r = logInfo;exports.t = logDebug;var _themeD58JpUfy = require("./theme-D58JpUfy.js");
var _runtimeYzlkhCoS = require("./runtime-yzlkhCoS.js");
var _globalStateBAD7XgmL = require("./global-state-BAD7XgmL.js");
var _loggerDg9dVaLI = require("./logger-Dg9dVaLI.js");
var _subsystemDSPWLoK = require("./subsystem-DSPWLoK5.js");
//#region src/logger.ts
const subsystemPrefixRe = /^([a-z][a-z0-9-]{1,20}):\s+(.*)$/i;
function splitSubsystem(message) {
  const match = message.match(subsystemPrefixRe);
  if (!match) return null;
  const [, subsystem, rest] = match;
  return {
    subsystem,
    rest
  };
}
function logWithSubsystem(params) {
  const parsed = params.runtime === _runtimeYzlkhCoS.n ? splitSubsystem(params.message) : null;
  if (parsed) {
    (0, _subsystemDSPWLoK.t)(parsed.subsystem)[params.subsystemMethod](parsed.rest);
    return;
  }
  params.runtime[params.runtimeMethod](params.runtimeFormatter(params.message));
  (0, _loggerDg9dVaLI.i)()[params.loggerMethod](params.message);
}
const info = _themeD58JpUfy.r.info;
const warn = _themeD58JpUfy.r.warn;
const success = _themeD58JpUfy.r.success;
const danger = _themeD58JpUfy.r.error;
function logInfo(message, runtime = _runtimeYzlkhCoS.n) {
  logWithSubsystem({
    message,
    runtime,
    runtimeMethod: "log",
    runtimeFormatter: info,
    loggerMethod: "info",
    subsystemMethod: "info"
  });
}
function logWarn(message, runtime = _runtimeYzlkhCoS.n) {
  logWithSubsystem({
    message,
    runtime,
    runtimeMethod: "log",
    runtimeFormatter: warn,
    loggerMethod: "warn",
    subsystemMethod: "warn"
  });
}
function logSuccess(message, runtime = _runtimeYzlkhCoS.n) {
  logWithSubsystem({
    message,
    runtime,
    runtimeMethod: "log",
    runtimeFormatter: success,
    loggerMethod: "info",
    subsystemMethod: "info"
  });
}
function logError(message, runtime = _runtimeYzlkhCoS.n) {
  logWithSubsystem({
    message,
    runtime,
    runtimeMethod: "error",
    runtimeFormatter: danger,
    loggerMethod: "error",
    subsystemMethod: "error"
  });
}
function logDebug(message) {
  (0, _loggerDg9dVaLI.i)().debug(message);
  if ((0, _globalStateBAD7XgmL.t)()) console.log(_themeD58JpUfy.r.muted(message));
}
//#endregion /* v9-81881cd52feb6934 */
