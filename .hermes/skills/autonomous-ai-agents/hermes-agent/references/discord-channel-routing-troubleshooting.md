# Discord Channel Routing Troubleshooting

Use this when Discord is configured in Hermes but messages fail to route to the intended channel.

## Symptom map

Symptom: send_message(target='discord') returns "No home channel set for discord".
Interpretation: Hermes has no `DISCORD_HOME_CHANNEL` value in the active profile config.

Symptom: send_message(target='discord:<id>') returns `403 Missing Access` with code `50001`.
Interpretation: The bot token is valid and the channel ID format is valid, but the bot identity cannot access that channel.

Symptom: send_message(target='discord:<id>') returns `404 Unknown Channel` with code `10003`.
Interpretation: The provided ID is not a channel visible to the bot. This often means a server/guild ID was used instead of a channel ID.

Symptom: Discord invite shows "Integration requires code grant".
Interpretation: The application has "Require OAuth2 Code Grant" enabled in the Bot settings, which blocks standard bot invite links.

## Fast fix sequence

Run on the host where Hermes is installed:

```bash
hermes config set DISCORD_HOME_CHANNEL <numeric_channel_id>
hermes gateway restart
hermes gateway status
```

Important detail: `DISCORD_HOME_CHANNEL` must be a numeric channel ID, not a name like `#ledger`.

## Discord-side permissions checklist

Confirm the bot is invited to the correct server.

If the target channel is private, explicitly add the bot to that channel.

Ensure the bot or its role is allowed `View Channel`, `Send Messages`, and `Read Message History` in channel overrides.

If invite fails with the code grant error, disable "Require OAuth2 Code Grant" in Discord Developer Portal under the Bot tab, then retry invite.

## Command surface gotcha

`/sethome` is a gateway slash command used inside a messaging chat with Hermes.

`hermes /set-home` is not a valid CLI command and will fail with argparse invalid choice.
