"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.a = tryReadSecretFileSync;exports.i = readSecretFileSync;exports.n = void 0;exports.o = writeSecretFileAtomic;exports.t = exports.r = void 0;var _pathBlG8lhgR = require("./path-BlG8lhgR.js");
var _fileIdentityBKNyWMFA = require("./file-identity-BKNyWMFA.js");
var _writeQueueC9nceBqy = require("./write-queue-C9nceBqy.js");
var _secureTempDirAidxCRgA = require("./secure-temp-dir-aidxCRgA.js");
var _pinnedOpenBRMz46d = require("./pinned-open-BRMz46d0.js");
var _nodeFs = _interopRequireDefault(require("node:fs"));
var _nodePath = _interopRequireDefault(require("node:path"));
var _promises = _interopRequireDefault(require("node:fs/promises"));function _interopRequireDefault(e) {return e && e.__esModule ? e : { default: e };}
//#region node_modules/@openclaw/fs-safe/dist/secret-file.js
const DEFAULT_SECRET_FILE_MAX_BYTES = exports.t = 16 * 1024;
const PRIVATE_SECRET_DIR_MODE = exports.n = 448;
const PRIVATE_SECRET_FILE_MODE = exports.r = 384;
function normalizeSecretReadError(error) {
  return error instanceof Error ? error : new Error(String(error));
}
function secretPathErrorCode(error) {
  const code = error.code;
  return code === "ENOENT" || code === "ENOTDIR" ? "not-found" : "invalid-path";
}
function resolveUserPath(input) {
  return (0, _secureTempDirAidxCRgA.f)(input);
}
function readSecretFileOutcomeSync(filePath, label, options = {}) {
  const resolvedPath = resolveUserPath(filePath.trim());
  if (!resolvedPath) return {
    ok: false,
    code: "invalid-path",
    message: `${label} file path is empty.`
  };
  const maxBytes = options.maxBytes ?? 16384;
  let previewStat;
  try {
    previewStat = _nodeFs.default.lstatSync(resolvedPath);
  } catch (error) {
    const normalized = normalizeSecretReadError(error);
    return {
      ok: false,
      code: secretPathErrorCode(error),
      error: normalized,
      message: `Failed to inspect ${label} file at ${resolvedPath}: ${String(normalized)}`
    };
  }
  if (previewStat.isSymbolicLink()) if (!options.rejectSymlink) try {
    previewStat = _nodeFs.default.statSync(resolvedPath);
  } catch (error) {
    const normalized = normalizeSecretReadError(error);
    return {
      ok: false,
      code: secretPathErrorCode(error),
      error: normalized,
      message: `Failed to inspect ${label} file at ${resolvedPath}: ${String(normalized)}`
    };
  } else
  return {
    ok: false,
    code: "symlink",
    message: `${label} file at ${resolvedPath} must not be a symlink.`
  };
  if (!previewStat.isFile()) return {
    ok: false,
    code: "not-file",
    message: `${label} file at ${resolvedPath} must be a regular file.`
  };
  if (options.rejectHardlinks !== false && previewStat.nlink > 1) return {
    ok: false,
    code: "hardlink",
    message: `${label} file at ${resolvedPath} must not be hardlinked.`
  };
  if (previewStat.size > maxBytes) return {
    ok: false,
    code: "too-large",
    message: `${label} file at ${resolvedPath} exceeds ${maxBytes} bytes.`
  };
  const opened = (0, _pinnedOpenBRMz46d.t)({
    filePath: resolvedPath,
    rejectPathSymlink: options.rejectSymlink,
    rejectHardlinks: options.rejectHardlinks !== false,
    maxBytes
  });
  if (!opened.ok) {
    const error = normalizeSecretReadError(opened.reason === "validation" ? /* @__PURE__ */new Error("security validation failed") : opened.error);
    return {
      ok: false,
      code: opened.reason === "path" ? "not-found" : "path-mismatch",
      error,
      message: `Failed to read ${label} file at ${resolvedPath}: ${String(error)}`
    };
  }
  try {
    const secret = _nodeFs.default.readFileSync(opened.fd, "utf8").trim();
    if (!secret) return {
      ok: false,
      code: "invalid-path",
      message: `${label} file at ${resolvedPath} is empty.`
    };
    return {
      ok: true,
      secret
    };
  } catch (error) {
    const normalized = normalizeSecretReadError(error);
    return {
      ok: false,
      code: "invalid-path",
      error: normalized,
      message: `Failed to read ${label} file at ${resolvedPath}: ${String(normalized)}`
    };
  } finally {
    _nodeFs.default.closeSync(opened.fd);
  }
}
function readSecretFileSync(filePath, label, options = {}) {
  const result = readSecretFileOutcomeSync(filePath, label, options);
  if (result.ok) return result.secret;
  throw new _pathBlG8lhgR.m(result.code, result.message, { cause: result.error });
}
function tryReadSecretFileSync(filePath, label, options = {}) {
  if (!filePath?.trim()) return;
  const result = readSecretFileOutcomeSync(filePath, label, options);
  if (result.ok) return result.secret;
  if (result.code === "not-found") return;
  throw new _pathBlG8lhgR.m(result.code, result.message, { cause: result.error });
}
function isRelativeEscape(relativePath) {
  return relativePath === ".." || relativePath.startsWith(`..${_nodePath.default.sep}`) || _nodePath.default.isAbsolute(relativePath);
}
function assertPathWithinRoot(rootDir, targetPath) {
  const relative = _nodePath.default.relative(rootDir, targetPath);
  if (!relative || isRelativeEscape(relative)) throw new Error(`Private secret path must stay under ${rootDir}.`);
}
function assertRealPathWithinRoot(rootDir, targetPath) {
  if (isRelativeEscape(_nodePath.default.relative(rootDir, targetPath))) throw new Error(`Private secret path must stay under ${rootDir}.`);
}
async function enforcePrivatePathMode(resolvedPath, expectedMode, kind) {
  if (process.platform === "win32") return;
  await _promises.default.chmod(resolvedPath, expectedMode);
  const actualMode = (await _promises.default.stat(resolvedPath)).mode & 511;
  if (actualMode !== expectedMode) throw new Error(`Private secret ${kind} ${resolvedPath} has insecure permissions ${actualMode.toString(8)}.`);
}
async function enforcePrivateFileIdentityAndMode(resolvedPath, expectedIdentity, expectedMode) {
  const noFollowFlag = process.platform !== "win32" && "O_NOFOLLOW" in _nodeFs.default.constants ? _nodeFs.default.constants.O_NOFOLLOW : 0;
  const handle = await _promises.default.open(resolvedPath, _nodeFs.default.constants.O_RDONLY | noFollowFlag);
  try {
    const openedStat = await handle.stat();
    if (!openedStat.isFile() || !(0, _fileIdentityBKNyWMFA.t)(openedStat, expectedIdentity)) throw new _pathBlG8lhgR.m("path-mismatch", "private secret file changed during write");
    const pathStat = await _promises.default.lstat(resolvedPath);
    if (pathStat.isSymbolicLink() || !(0, _fileIdentityBKNyWMFA.t)(pathStat, openedStat)) throw new _pathBlG8lhgR.m("path-mismatch", "private secret path changed during write");
    if (process.platform !== "win32") {
      await handle.chmod(expectedMode);
      const chmodStat = await handle.stat();
      const actualMode = chmodStat.mode & 511;
      if (actualMode !== expectedMode) throw new Error(`Private secret file ${resolvedPath} has insecure permissions ${actualMode.toString(8)}.`);
      const refreshedPathStat = await _promises.default.lstat(resolvedPath);
      if (refreshedPathStat.isSymbolicLink() || !(0, _fileIdentityBKNyWMFA.t)(refreshedPathStat, chmodStat)) throw new _pathBlG8lhgR.m("path-mismatch", "private secret path changed during mode check");
    }
  } finally {
    await handle.close().catch(() => void 0);
  }
}
async function ensurePrivateDirectory(rootDir, targetDir, mode) {
  const resolvedRoot = _nodePath.default.resolve(rootDir);
  const resolvedTarget = _nodePath.default.resolve(targetDir);
  await _promises.default.mkdir(resolvedRoot, {
    recursive: true,
    mode
  });
  const rootStat = await _promises.default.lstat(resolvedRoot);
  if (rootStat.isSymbolicLink()) throw new Error(`Private secret root ${resolvedRoot} must not be a symlink.`);
  if (!rootStat.isDirectory()) throw new Error(`Private secret root ${resolvedRoot} must be a directory.`);
  const rootGuard = await (0, _writeQueueC9nceBqy.u)(resolvedRoot);
  await enforcePrivatePathMode(rootGuard.realPath, mode, "directory");
  await (0, _writeQueueC9nceBqy.c)(rootGuard);
  if (resolvedTarget === resolvedRoot) return {
    rootGuard,
    targetReal: rootGuard.realPath
  };
  assertPathWithinRoot(resolvedRoot, resolvedTarget);
  const resolvedRootReal = rootGuard.realPath;
  let current = resolvedRoot;
  for (const segment of _nodePath.default.relative(resolvedRoot, resolvedTarget).split(_nodePath.default.sep).filter(Boolean)) {
    current = _nodePath.default.join(current, segment);
    const parentGuard = await (0, _writeQueueC9nceBqy.u)(_nodePath.default.dirname(current));
    await (0, _writeQueueC9nceBqy.c)(rootGuard);
    try {
      const stat = await _promises.default.lstat(current);
      if (stat.isSymbolicLink()) throw new Error(`Private secret directory component ${current} must not be a symlink.`);
      if (!stat.isDirectory()) throw new Error(`Private secret directory component ${current} must be a directory.`);
    } catch (error) {
      if (!error || typeof error !== "object" || !("code" in error) || error.code !== "ENOENT") throw error;
      await (0, _writeQueueC9nceBqy.c)(parentGuard);
      await _promises.default.mkdir(current, { mode });
    }
    const currentReal = await _promises.default.realpath(current);
    assertRealPathWithinRoot(resolvedRootReal, currentReal);
    await enforcePrivatePathMode(currentReal, mode, "directory");
    await (0, _writeQueueC9nceBqy.c)(parentGuard);
    await (0, _writeQueueC9nceBqy.c)(rootGuard);
  }
  return {
    rootGuard,
    targetReal: await _promises.default.realpath(resolvedTarget)
  };
}
async function writeSecretFileAtomic(params) {
  const mode = params.mode ?? 384;
  const dirMode = params.dirMode ?? 448;
  const resolvedRoot = _nodePath.default.resolve(params.rootDir);
  const resolvedFile = _nodePath.default.resolve(params.filePath);
  assertPathWithinRoot(resolvedRoot, resolvedFile);
  const { rootGuard, targetReal } = await ensurePrivateDirectory(resolvedRoot, _nodePath.default.dirname(resolvedFile), dirMode);
  await (0, _writeQueueC9nceBqy.c)(rootGuard);
  assertRealPathWithinRoot(rootGuard.realPath, targetReal);
  const parentGuard = await (0, _writeQueueC9nceBqy.u)(targetReal);
  const fileName = _nodePath.default.basename(resolvedFile);
  const finalFilePath = _nodePath.default.join(targetReal, fileName);
  try {
    const stat = await _promises.default.lstat(finalFilePath);
    if (stat.isSymbolicLink()) throw new Error(`Private secret file ${finalFilePath} must not be a symlink.`);
    if (!stat.isFile()) throw new Error(`Private secret file ${finalFilePath} must be a regular file.`);
  } catch (error) {
    if (!error || typeof error !== "object" || !("code" in error) || error.code !== "ENOENT") throw error;
  }
  await (0, _writeQueueC9nceBqy.c)(rootGuard);
  await (0, _writeQueueC9nceBqy.c)(parentGuard);
  const identity = await (0, _secureTempDirAidxCRgA.u)({
    rootPath: parentGuard.realPath,
    relativeParentPath: "",
    basename: fileName,
    mkdir: false,
    mode,
    overwrite: true,
    input: {
      kind: "buffer",
      data: typeof params.content === "string" ? params.content : Buffer.from(params.content)
    },
    rootIdentity: {
      dev: parentGuard.stat.dev,
      ino: parentGuard.stat.ino
    }
  });
  await (0, _writeQueueC9nceBqy.c)(rootGuard);
  await (0, _writeQueueC9nceBqy.c)(parentGuard);
  await enforcePrivateFileIdentityAndMode(finalFilePath, identity, mode);
}
//#endregion /* v9-26c40e2a9df492fe */
