---
name: signal-cli
section: Signal
---

# Signal Messenger CLI Client

CLI tool for the Signal messaging platform. Use this for setting up Signal CLI, account linking, daemon management, and troubleshooting.

## Installation (macOS)

signal-cli is typically installed via Homebrew or manual binary:
- **Homebrew (recommended)**: `brew install --cask signal-cli`
  - Installs wrapper script to `/usr/local/bin/signal-cli` that points to the versioned binary in `/usr/local/share/signal-cli-<version>/bin/`
- Verify installation: `signal-cli --version`

---

## Initial Setup for Hermes Gateway

For Hermes gateway use, prefer linking signal-cli as a **linked device** to an existing Signal phone account.

**Before requesting commands:** State the active flow path (QR vs SMS register) and the single next action needed.

---

### Linked Device Setup (Recommended)

**Step 1**: Link a device named HermesAgent
```bash
signal-cli link -n "HermesAgent"
```

Open Signal on your phone → Settings → Linked Devices → Link New Device, then scan the generated link.

**Step 2**: Confirm the account
```bash
signal-cli --output=json listAccounts  # Verify your number appears
```

**Step 3**: Start HTTP daemon
```bash
signal-cli --account +15551234567 daemon --http 127.0.0.1:8080
```

**Step 4**: Verify health
```bash
curl http://127.0.0.1:8080/api/v1/check
```

Linked-device mode is the **default workflow** for Hermes.

---

## Background Daemon

```bash
signal-cli -u +15551234567 daemon --longpoll
```

Persist with `nohup` or OS-specific daemon manager. Health endpoint must respond at `127.0.0.1:8080`.

---

## Common Commands
- **Send**: `signal-cli -u +NUM send -m "text" +RECIPIENT`
- **Receive**: `signal-cli -u +NUM receive`
- **Groups**: `signal-cli listGroups`
- **Profile**: `signal-cli updateProfile --name "New Name"`

See `references/` directory for troubleshooting (QR linking, macOS wrapper, daemon health, version mismatch).

--->

## Hermes Gateway Integration

- **Env**: `SIGNAL_ACCOUNT_NUMBER`, `SIGNAL_HTTP_URL=127.0.0.1:8080`
- **Health**: `GET http://127.0.0.1:8080/api/v1/check` → `{"status":"ok"}`

---

## Support Files

References:
- `references/qr-linking-visibility-and-flow-control.md`
- `references/link-connection-closed-macos.md`
- `references/hermes-gateway-local-linking-flow.md`
- `references/signal-verify-499-and-docker-fallback.md`
- `references/rest-register-verify-volume-sync.md`