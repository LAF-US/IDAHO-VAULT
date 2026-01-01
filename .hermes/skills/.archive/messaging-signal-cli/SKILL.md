---
name: signal-cli
description: Set up, configure, and use signal-cli (Signal messenger CLI) for sending/receiving messages, daemon management, account registration, and troubleshooting on macOS/Linux.
category: messaging
---

# signal-cli

CLI tool for the Signal messaging platform. Load this skill whenever the user asks to set up, use, or debug signal-cli.

## Installation (macOS)
signal-cli is typically installed via Homebrew or manual binary:
- Homebrew (recommended): `brew install --cask signal-cli`
  - Installs wrapper script to `/usr/local/bin/signal-cli` that points to the versioned binary in `/usr/local/share/signal-cli-<version>/bin/`
- Verify installation: `signal-cli --version`

## Initial Setup for Hermes Gateway
For Hermes gateway use, prefer linking signal-cli as a linked device to an existing Signal phone account. This matches the Hermes Signal adapter docs and avoids SMS register or verify friction.

Operator communication contract for this workflow:
Before asking the user to run any command, first state exactly which path is active (QR link path or captcha+SMS register path), why that path is needed, and the single next input required from the user.
Do not alternate between QR and captcha flows mid-session unless the current path is proven blocked by a concrete error.
When requesting user action, avoid dumping long command blocks first; provide one short action, then continue execution from tool calls.

Step 1 (preferred): link a device named HermesAgent.
```bash
signal-cli link -n "HermesAgent"
```
Open Signal on your phone, go to Settings, Linked Devices, Link New Device, and scan or open the generated link.

Step 2: confirm the account exists locally.
```bash
signal-cli --output=json listAccounts
```
Your E.164 number should appear in the returned list.

Step 3: start HTTP daemon for Hermes.
```bash
signal-cli --account +15551234567 daemon --http 127.0.0.1:8080
```

Step 4: verify daemon health.
```bash
curl http://127.0.0.1:8080/api/v1/check
```

Register and verify can still be used for standalone account registration flows, but linked-device mode is the default workflow for Hermes integration.

## Start Background Daemon (Message Polling)
Run the daemon to receive messages in the background:
```bash
signal-cli -u +15551234567 daemon --longpoll
```
- On macOS, use `nohup` or `launchctl` to persist the daemon across sessions
- Check running processes: `ps aux | grep signal-cli | grep -v grep`

## Common Commands
- Receive pending messages: `signal-cli -u +15551234567 receive`
- Send a message: `signal-cli -u +15551234567 send -m "Hello" +15559876543`
- List contacts: `signal-cli -u +15551234567 contacts`
- List groups: `signal-cli -u +15551234567 listGroups`
- Update profile: `signal-cli -u +15551234567 updateProfile --name "My Name"`

## Pitfalls
1. **Daemon exits immediately with "User ... is not registered"**: link first using `signal-cli link -n "HermesAgent"`, then verify account appears in `signal-cli --output=json listAccounts`.
2. **Flag confusion**: Current signal-cli accepts `-a`, `-u`, and `--account` aliases. Use one consistently with an E.164 number; do not assume `-a` is invalid.
3. **macOS wrapper script**: The `/usr/local/bin/signal-cli` wrapper may point to an outdated version if manually changed. Confirm with `cat /usr/local/bin/signal-cli`.
4. **Verification timeouts**: Signal server delays may cause register commands to time out. Retry after 2-3 minutes if using register flow.
5. **Terminal timeouts during link**: `signal-cli link` may print the link URI and then keep waiting, which can hit tool timeout. Treat timeout-after-URI as expected, not fatal.
6. **`Link request error: Connection closed!`**: Usually a transient provisioning handshake failure. Immediately rerun `signal-cli -v link -n "HermesAgent"` once and scan that fresh link; do not loop repeated regenerations while the user is trying to scan.
7. **Keep one live link session**: Start one link command and leave it active while user scans. Repeatedly generating new links invalidates older QR/URI values and confuses pairing.
8. **Hermes adapter health dependency**: Hermes Signal gateway needs `SIGNAL_HTTP_URL` reachable at runtime. If `127.0.0.1:8080` is closed, gateway will continuously fail reconnect attempts.
9. **If repeated link closes persist, switch flows**: After one or two failed `link` attempts with `Connection closed!`, use register+verify with CAPTCHA instead of looping link retries. See `references/link-connection-closed-macos.md`.
10. **Version/runtime mismatch on manual upgrades**: signal-cli 0.14.3 may fail with `UnsupportedClassVersionError` when Java runtime is too old for class file 69. On older macOS setups this can block easy upgrades; keep progress on installed version and fallback flows.
11. **Docker REST fallback may fail on macOS ownership constraints**: `bbernhard/signal-cli-rest-api` can fail startup due to mounted volume chown/permission behavior. Treat Docker as optional fallback only.
12. **REST verify request body quirk**: some builds reject verify with `UnsupportedOperationException` when body is `{}`. Send `{"pin":null}` when no registration PIN exists.
13. **State split between REST runtime and host runtime**: REST can show account registered in container data while host `signal-cli` still appears unregistered. If so, copy container `data/` into host signal-cli store, then run local daemon on `127.0.0.1:8080` for Hermes.


## Session References
See `references/hermes-gateway-local-linking-flow.md` for a concrete macOS local-runtime troubleshooting and recovery flow for Hermes gateway + signal-cli.

See `references/signal-flow-selection-and-user-communication.md` for the path-selection and user-communication contract that prevents flow thrash during setup.

## Troubleshooting
Check installed version with `signal-cli --version`.
Account data is stored in `~/.config/signal-cli/` or platform-specific data dirs.
Verify linked or registered accounts with `signal-cli --output=json listAccounts`.
Check daemon health endpoint expected by Hermes with `curl http://127.0.0.1:8080/api/v1/check`.
Enable debug logging by starting commands with `--log-level DEBUG`.
Ensure only one active daemon per account to avoid conflicts.

### Registration requests SMS but verify fails with status 499
If `signal-cli register` succeeds and SMS arrives, but `signal-cli verify <code>` fails with `DeprecatedVersionException` and `StatusCode: 499`, treat this as a client version compatibility failure rather than bad SMS code.

In that state, repeating verify with new SMS codes usually does not fix the root cause. Move to an updated runtime path such as REST wrapper fallback, or upgrade signal-cli and Java together before retrying verify.

### Docker REST fallback behavior on macOS
`bbernhard/signal-cli-rest-api` can work as fallback when local verify is blocked, but mount path choice matters.

If startup fails with chown or permission errors on mounted user paths, prefer a writable temporary mount path and re-test until `/v1/health` responds. After container is healthy, use REST endpoints such as `/v1/qrcodelink/raw` for fresh link URI generation and continue account setup from that runtime.

See `references/signal-verify-499-and-docker-fallback.md` for the full session pattern and exact commands.

See `references/qr-linking-visibility-and-flow-control.md` for a stable single-QR execution pattern, scannable PNG generation, and when to stop QR retries and switch flows.

See `references/rest-register-verify-volume-sync.md` for the deterministic fallback when QR stalls: REST register/verify + account-store sync + local daemon recovery.
