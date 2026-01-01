# Discord Home Channel and Permissions

Use this when Discord shows as configured but message sends fail with home-channel or access errors.

Symptom A
No home channel set for discord to determine where to send the message.

Cause
Gateway can see the Discord platform adapter but has no default destination channel configured.

Fix
Set a numeric channel ID, not a #channel name.

Command block
hermes config set DISCORD_HOME_CHANNEL <numeric_channel_id>
hermes gateway restart
hermes gateway status

Validation
Use a direct channel probe with numeric ID:
send_message target: discord:<numeric_channel_id>

Symptom B
Discord API error (403), code 50001, message Missing Access.

Cause
Bot is authenticated but does not have permissions for the channel or server.

Fix
Ensure the bot is in the server containing the target channel.
Ensure channel permissions include View Channel, Send Messages, and Read Message History.
If channel is private, add the bot explicitly.
If role overrides exist, remove deny overrides or raise bot role precedence.

Important command/UI distinction
`/sethome` is a slash command typed inside a Hermes messaging conversation.
`hermes /set-home` in a shell is invalid because slash commands are not CLI subcommands.

Wording pitfall to avoid with users
Avoid saying only "run this on host" when the user is already in their machine shell. Prefer explicit phrasing like "run this in your Mac terminal where `hermes` is installed" to reduce confusion.

Reliable targeting rules
Prefer numeric channel IDs for config and probes.
`discord:#channel-name` may fail to resolve depending on resolver visibility and permissions.
`target='discord'` depends on home-channel resolution in the current caller runtime. If it still reports no home channel after confirmed config+gateway restart, treat it as caller/session staleness and continue with explicit targets.

Symptom C
Home channel is set in config and gateway logs, but tool call `send_message(target='discord')` still says no home channel set.

Cause
Split resolver state between runtimes or stale session context for the caller/tool process.

Fix
Validate config has both keys if needed for compatibility:
`DISCORD_HOME_CHANNEL: <id>` and `discord.home_channel: <id>`.
Restart gateway, then prefer explicit routing for operations:
`discord:<channel_id>` or `discord:#channel`.
Use `send_message(action='list')` to verify routable targets in the active caller runtime.
