# Discord home-channel alias staleness (local runtime)

Use this when all of the following are true.
Host config confirms DISCORD_HOME_CHANNEL is set.
Gateway restart succeeds.
Gateway logs show home-channel sends to discord:<channel_id>.
Direct sends like `discord:#ledger` or `discord:<channel_id>` succeed.
But `send_message(target='discord')` still returns "No home channel set".

Interpretation
This is often resolver/runtime staleness in the current tool session, not a host config failure.

Verification steps
Run `hermes config path` and inspect `~/.hermes/config.yaml` for both:
`DISCORD_HOME_CHANNEL: <id>`
`discord.home_channel: <id>` (optional, but safe to set)

Run `hermes gateway restart` then `hermes gateway status`.
Check `~/.hermes/logs/gateway.log` for lines indicating sends to `home channel discord:<id>`.
Probe explicit targets with `send_message`:
`discord:#channel`
`discord:<channel_id>`

Operational fallback
Treat explicit targets as canonical for the current session.
Continue with `discord:<channel_id>` or `discord:#channel`.
Do not block progress on bare-platform alias behavior.

User-facing phrasing
Avoid saying the user failed setup when explicit targets and logs confirm success.
Say: host config is correct; this session alias is stale; explicit targets work now.
