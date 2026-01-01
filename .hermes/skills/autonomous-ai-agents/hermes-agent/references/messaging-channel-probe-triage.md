# Messaging Channel Probe Triage

Use this when the user asks to configure or validate additional messaging channels and behavior appears inconsistent.

Observed in session:
Telegram and WhatsApp returned successful sends and user replies.
Discord send on bare `target='discord'` failed with: `No home channel set for discord to determine where to send the message...`
Slack send on bare `target='slack'` failed with: `Platform 'slack' is not configured...`

Interpretation map:
Error: `No home channel set for discord`
Meaning: Discord integration is present but default destination routing is incomplete.
Action on host Hermes runtime:
`hermes config set DISCORD_HOME_CHANNEL <channel_id>`
`hermes gateway restart`
Then probe again.

Error: `Platform 'slack' is not configured`
Meaning: Slack adapter credentials/config are missing.
Action on host Hermes runtime:
`hermes gateway setup` and complete Slack integration values.
`hermes gateway restart`
Then probe again.

Stability classification rule:
If message delivery succeeds but user reports API call warnings, classify as degraded-not-down.
Run a short verification burst across channels to measure reliability after provider/backend changes.
Do not declare channel healthy on outbound sends alone; require inbound confirmation from the user.

Probe recipe:
Call `send_message(action='list')` first.
Send per-channel probes with timestamped text.
Require explicit inbound replies per channel and verify in gateway logs (not only conversation summaries).

Inbound-first validation examples:
Telegram/WhatsApp: confirm `gateway.log` has `inbound message: platform=<platform> ... msg='<token>'`.
Discord: if user says they replied but no inbound log appears, send a fresh one-time token and re-check logs before concluding.

Noisy "Still working... iteration X/Y" mitigation:
Cause: gateway progress notifications while a turn is stuck or repeatedly retrying.
Mitigation:
`hermes config set agent.gateway_notify_interval 0`
`hermes config set agent.gateway_timeout_warning 0`
Optionally reduce long-running loops:
`hermes config set agent.max_turns 24`
Then perform a clean stop/start cycle (not only restart if drain is stuck):
`hermes gateway stop`
`hermes gateway start`
Verify with `hermes gateway status`.

Provider-switch verification (OpenRouter -> local Ollama):
After changing model/provider, verify active runtime actually switched.
1) Check config values (`model.provider`, `model.default`, `model.base_url`).
2) Restart gateway cleanly.
3) Confirm new requests in logs no longer show prior provider errors (for example OpenRouter credit errors).
If old-provider errors continue, treat as stale process/session and repeat stop/start before testing reliability.

Environment caveat discovered:
Tool runtime can be split-brain.
Messaging tools may work while terminal runtime lacks `hermes` binary.
In that case, avoid claiming local CLI state; request host-side diagnostics and let user run local `hermes` commands.
