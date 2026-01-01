"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.n = listChatChannels;exports.r = buildChatChannelMetaById;exports.t = getChatChannelMeta;var _stringCoerceDyL154ka = require("./string-coerce-DyL154ka.js");
var _idsBE_yccbC = require("./ids-BE_yccbC.js");
var _channelMetaCOEgfCjE = require("./channel-meta-COEgfCjE.js");
//#region src/channels/chat-meta-shared.ts
const CHAT_CHANNEL_ID_SET = new Set(_idsBE_yccbC.n);
function toChatChannelMeta(params) {
  const label = (0, _stringCoerceDyL154ka.c)(params.channel.label);
  if (!label) throw new Error(`Missing label for bundled chat channel "${params.id}"`);
  return (0, _channelMetaCOEgfCjE.t)({
    id: params.id,
    channel: params.channel,
    label,
    selectionLabel: (0, _stringCoerceDyL154ka.c)(params.channel.selectionLabel) || label,
    docsPath: (0, _stringCoerceDyL154ka.c)(params.channel.docsPath) || `/channels/${params.id}`,
    docsLabel: (0, _stringCoerceDyL154ka.c)(params.channel.docsLabel),
    blurb: (0, _stringCoerceDyL154ka.c)(params.channel.blurb) || "",
    detailLabel: (0, _stringCoerceDyL154ka.c)(params.channel.detailLabel),
    systemImage: (0, _stringCoerceDyL154ka.c)(params.channel.systemImage),
    arrayFieldMode: "non-empty",
    selectionDocsPrefixMode: "defined"
  });
}
function buildChatChannelMetaById() {
  const entries = /* @__PURE__ */new Map();
  for (const entry of (0, _idsBE_yccbC.i)()) {
    const rawId = (0, _stringCoerceDyL154ka.c)(entry.id);
    if (!rawId || !CHAT_CHANNEL_ID_SET.has(rawId)) continue;
    const id = rawId;
    entries.set(id, toChatChannelMeta({
      id,
      channel: entry.channel
    }));
  }
  return Object.freeze(Object.fromEntries(entries));
}
//#endregion
//#region src/channels/chat-meta.ts
const CHAT_CHANNEL_META = buildChatChannelMetaById();
function listChatChannels() {
  return _idsBE_yccbC.n.map((id) => CHAT_CHANNEL_META[id]);
}
function getChatChannelMeta(id) {
  return CHAT_CHANNEL_META[id];
}
//#endregion /* v9-a696737a2f7a24bb */
