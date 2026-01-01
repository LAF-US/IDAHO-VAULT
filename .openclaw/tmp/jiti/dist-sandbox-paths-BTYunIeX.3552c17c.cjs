"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.a = resolveSandboxPath;exports.i = resolveSandboxInputPath;exports.n = assertSandboxPath;exports.o = resolveSandboxedMediaSource;exports.r = resolveAllowedManagedMediaPath;exports.t = assertMediaNotDataUrl;require("./fs-safe-defaults-B7hUN42l.js");
var _pathBlG8lhgR = require("./path-BlG8lhgR.js");
var _fsSafeCV86zY9G = require("./fs-safe-CV86zY9G.js");
var _secureTempDirAidxCRgA = require("./secure-temp-dir-aidxCRgA.js");
var _archiveDBeZ8ywX = require("./archive-DBeZ8ywX.js");
var _utilsSBTEdeml = require("./utils-sBTEdeml.js");
require("./path-guards-CBe_wA_B.js");
var _tmpOpenclawDirC60hWKdY = require("./tmp-openclaw-dir-C60hWKdY.js");
require("./local-file-access-CBe_wA_B.js");
var _mediaSourceUrlB2V2UVFP = require("./media-source-url-B2V2UVFP.js");
var _nodeUrl = require("node:url");
var _nodePath = _interopRequireDefault(require("node:path"));
var _nodeOs = _interopRequireDefault(require("node:os"));function _interopRequireDefault(e) {return e && e.__esModule ? e : { default: e };}
//#region src/agents/sandbox-paths.ts
const UNICODE_SPACES = /[\u00A0\u2000-\u200A\u202F\u205F\u3000]/g;
const DATA_URL_RE = /^data:/i;
const SANDBOX_CONTAINER_WORKDIR = "/workspace";
const MANAGED_MEDIA_SUBDIRS = new Set(["outbound"]);
function normalizeUnicodeSpaces(str) {
  return str.replace(UNICODE_SPACES, " ");
}
function normalizeAtPrefix(filePath) {
  return filePath.startsWith("@") ? filePath.slice(1) : filePath;
}
function expandPath(filePath) {
  const normalized = normalizeUnicodeSpaces(normalizeAtPrefix(filePath));
  if (normalized === "~") return _nodeOs.default.homedir();
  if (normalized.startsWith("~/")) return _nodeOs.default.homedir() + normalized.slice(1);
  return normalized;
}
/** True when the path is absolute for the current platform or a Windows drive path (e.g. C:\\...), even if path.isAbsolute is false under POSIX rules. */
function hostPathLooksAbsolute(expanded) {
  return _nodePath.default.isAbsolute(expanded) || (0, _archiveDBeZ8ywX.h)(expanded);
}
function resolveToCwd(filePath, cwd) {
  const expanded = expandPath(filePath);
  if ((0, _archiveDBeZ8ywX.h)(expanded)) return _nodePath.default.win32.normalize(expanded);
  if (_nodePath.default.isAbsolute(expanded)) return expanded;
  return _nodePath.default.resolve(cwd, expanded);
}
function resolveSandboxInputPath(filePath, cwd) {
  return resolveToCwd(filePath, cwd);
}
function resolveSandboxPath(params) {
  const resolved = resolveSandboxInputPath(params.filePath, params.cwd);
  const rootResolved = _nodePath.default.resolve(params.root);
  const relative = _nodePath.default.relative(rootResolved, resolved);
  if (!relative || relative === "") return {
    resolved,
    relative: ""
  };
  if (relative === ".." || relative.startsWith("../") || relative.startsWith("..\\") || _nodePath.default.isAbsolute(relative) || (0, _archiveDBeZ8ywX.h)(relative)) throw new Error(`Path escapes sandbox root (${shortPath(rootResolved)}): ${params.filePath}`);
  return {
    resolved,
    relative
  };
}
async function assertSandboxPath(params) {
  const resolved = resolveSandboxPath(params);
  const policy = {
    allowFinalSymlinkForUnlink: params.allowFinalSymlinkForUnlink,
    allowFinalHardlinkForUnlink: params.allowFinalHardlinkForUnlink
  };
  await (0, _secureTempDirAidxCRgA.l)({
    absolutePath: resolved.resolved,
    rootPath: params.root,
    boundaryLabel: "sandbox root",
    policy
  });
  return resolved;
}
function assertMediaNotDataUrl(media) {
  const raw = media.trim();
  if (DATA_URL_RE.test(raw)) throw new Error("data: URLs are not supported for media. Use buffer instead.");
}
function isManagedMediaPathUnderRoot(candidate) {
  const expanded = expandPath(candidate);
  if (!hostPathLooksAbsolute(expanded)) return false;
  const mediaRoot = _nodePath.default.join((0, _utilsSBTEdeml.d)(), "media");
  const resolvedMediaRoot = _nodePath.default.resolve(mediaRoot);
  const resolvedExpanded = _nodePath.default.resolve(expanded);
  if (resolvedExpanded === resolvedMediaRoot || !(0, _pathBlG8lhgR.i)(resolvedMediaRoot, resolvedExpanded)) return false;
  const firstSegment = _nodePath.default.relative(resolvedMediaRoot, resolvedExpanded).split(_nodePath.default.sep)[0] ?? "";
  return MANAGED_MEDIA_SUBDIRS.has(firstSegment) || firstSegment.startsWith("tool-");
}
async function resolveAllowedManagedMediaPath(candidate) {
  const expanded = expandPath(candidate);
  if (!isManagedMediaPathUnderRoot(expanded)) return;
  const resolved = _nodePath.default.resolve(expanded);
  await assertNoManagedMediaAliasEscape({
    filePath: resolved,
    managedMediaRoot: _nodePath.default.resolve((0, _utilsSBTEdeml.d)(), "media")
  });
  return resolved;
}
async function resolveSandboxedMediaSource(params) {
  const raw = params.media.trim();
  if (!raw) return raw;
  if ((0, _mediaSourceUrlB2V2UVFP.t)(raw)) return raw;
  let candidate = raw;
  if (/^file:\/\//i.test(candidate)) {
    const workspaceMappedFromUrl = mapContainerWorkspaceFileUrl({
      fileUrl: candidate,
      sandboxRoot: params.sandboxRoot
    });
    if (workspaceMappedFromUrl) candidate = workspaceMappedFromUrl;else
    try {
      candidate = (0, _fsSafeCV86zY9G.w)(candidate);
    } catch (err) {
      throw new Error(`Invalid file:// URL for sandboxed media: ${err.message}`, { cause: err });
    }
  }
  const containerWorkspaceMapped = mapContainerWorkspacePath({
    candidate,
    sandboxRoot: params.sandboxRoot
  });
  if (containerWorkspaceMapped) candidate = containerWorkspaceMapped;
  (0, _fsSafeCV86zY9G.b)(candidate, "Sandbox media path");
  const tmpMediaPath = await resolveAllowedTmpMediaPath({
    candidate,
    sandboxRoot: params.sandboxRoot
  });
  if (tmpMediaPath) return tmpMediaPath;
  const managedMediaPath = await resolveAllowedManagedMediaPath(candidate);
  if (managedMediaPath) return managedMediaPath;
  return (await assertSandboxPath({
    filePath: candidate,
    cwd: params.sandboxRoot,
    root: params.sandboxRoot
  })).resolved;
}
async function assertNoManagedMediaAliasEscape(params) {
  await (0, _secureTempDirAidxCRgA.l)({
    absolutePath: params.filePath,
    rootPath: params.managedMediaRoot,
    boundaryLabel: "managed media root"
  });
}
function mapContainerWorkspaceFileUrl(params) {
  let parsed;
  try {
    parsed = new _nodeUrl.URL(params.fileUrl);
  } catch {
    return;
  }
  if (parsed.protocol !== "file:") return;
  const host = parsed.hostname.trim().toLowerCase();
  if (host && host !== "localhost") return;
  if ((0, _fsSafeCV86zY9G.S)(parsed.pathname)) return;
  let normalizedPathname;
  try {
    normalizedPathname = decodeURIComponent(parsed.pathname).replace(/\\/g, "/");
  } catch {
    return;
  }
  if (normalizedPathname !== SANDBOX_CONTAINER_WORKDIR && !normalizedPathname.startsWith(`${SANDBOX_CONTAINER_WORKDIR}/`)) return;
  return mapContainerWorkspacePath({
    candidate: normalizedPathname,
    sandboxRoot: params.sandboxRoot
  });
}
function mapContainerWorkspacePath(params) {
  const normalized = params.candidate.replace(/\\/g, "/");
  if (normalized === SANDBOX_CONTAINER_WORKDIR) return _nodePath.default.resolve(params.sandboxRoot);
  const prefix = `${SANDBOX_CONTAINER_WORKDIR}/`;
  if (!normalized.startsWith(prefix)) return;
  const rel = normalized.slice(prefix.length);
  if (!rel) return _nodePath.default.resolve(params.sandboxRoot);
  return _nodePath.default.resolve(params.sandboxRoot, ...rel.split("/").filter(Boolean));
}
async function resolveAllowedTmpMediaPath(params) {
  if (!hostPathLooksAbsolute(expandPath(params.candidate))) return;
  const resolved = _nodePath.default.resolve(resolveSandboxInputPath(params.candidate, params.sandboxRoot));
  const openClawTmpDir = _nodePath.default.resolve((0, _tmpOpenclawDirC60hWKdY.n)());
  if (!(0, _pathBlG8lhgR.i)(openClawTmpDir, resolved)) return;
  await assertNoTmpAliasEscape({
    filePath: resolved,
    tmpRoot: openClawTmpDir
  });
  return resolved;
}
async function assertNoTmpAliasEscape(params) {
  await (0, _secureTempDirAidxCRgA.l)({
    absolutePath: params.filePath,
    rootPath: params.tmpRoot,
    boundaryLabel: "tmp root"
  });
}
function shortPath(value) {
  if (value.startsWith(_nodeOs.default.homedir())) return `~${value.slice(_nodeOs.default.homedir().length)}`;
  return value;
}
//#endregion /* v9-fe1c155b42383661 */
