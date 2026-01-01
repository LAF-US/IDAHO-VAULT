---
name: messaging
description: "CLI messaging and communication tools: Signal, email (IMAP/SMTP), and social media APIs"
category: messaging
version: 2.0.0
compatibility: "Consolidates: signal-cli, xurl, himalaya"
author: Hermes Agent
license: MIT
platforms: [linux, macos, windows]
prerequisites:
  commands: []
metadata:
  hermes:
    tags: [signal, email, imap, smtp, twitter, x, social-media, messaging, cli, aggregate, umbrella]
    homepage: N/A
    consolidated_skills:
      - signal-cli
      - xurl
      - himalaya
---

⚠️ **Skill successfully consolidated from 3 narrow skills: signal-cli + xurl + himalaya** ⚠️

# Messaging CLI Tools

**COMPREHENSIVE UMBRELLA SKILL** for CLI messaging and communication tools.

This single skill replaces and consolidates three previously separate skills:
👉 [[view consolidated skills]](skill://terminal?command=ls%20~/.hermes/skills/.archive/messaging-\*)

### What's Inside:

**📱 [Signal Messenger](./signal.md)** - Encrypted messaging via signal-cli
- Installation and account linking (QR/verify) 
- Daemon management for message polling
- Message sending/receiving/group management
- Hermes Gateway integration (health check at 127.0.0.1:8080/api/v1/check)

**✉️ [Email Client (IMAP/SMTP)](./references/himalaya.md)** - Terminal email via Himalaya CLI
- Interactive and manual configuration
- Gmail folder alias mapping (critical for Gmail users)
- Non-interactive email composition for automation
- Multiple account support

**🐦 [X Social API](./references/xurl.md)** - Official X (Twitter) API via xurl CLI
- OAuth 2.0 authentication (user must complete outside agent)
- Posting, replies, quotes, searches, engagement
- Media upload and raw API access
- Rate limit handling

Choose the appropriate section or file based on the user's messaging/communication need.

---

## 📚 Support Files & References (Expanded Library)

This umbrella skill includes a **rich references library** for advanced scenarios:


---

## Installation (Meta-section)

Each tool has its own installation method. After installing a tool, load the appropriate skill:

- Signal: `skill messaging signal`
- Email: `skill messaging email` 
- X/Twitter: `skill messaging social`

---

## Tool Summary Matrix

| Tool | Purpose | Category | Prerequisites |
|------|---------|----------|---------------|
| [**Signal**](./signal.md) | Encrypted messaging client | messaging | signal-cli installed |
| [**Email**](./email.md) | IMAP/SMAP email client | messaging | himalaya installed |
| [**X Social**](./social.md) | X (Twitter) API client | messaging | xurl installed |

See individual sections below for detailed usage.

---


# 📱 Signal Messenger Client

Set up and use signal-cli for Signal messaging with Hermes integration. This section covers:

- Installation methods (Homebrew, manual)
- Account linking (preferred for Hermes Gateway)
- Daemon management for message polling
- Common commands (sending, receiving, group management)
- Troubleshooting and pitfalls

**See [signal.md](./signal.md) for complete Signal skill.**

---


# ✉️ Email Client (IMAP/SMTP)

Use Himalaya CLI as a terminal email client with IMAP/SMTP backends. Covers:

- Account configuration (interactive and manual)
- Message reading, composing, replying
- Folder management and aliases (critical for Gmail)
- Multiple account support
- Attachments and flags
- Configuration file best practices
- Non-interactive composition for automation

**See [email.md](./email.md) for complete Email skill.**

---


# 🐦 X (Twitter) Social API

Official X API CLI (xurl) for posting, reading, and managing X/Twitter content. Includes:

- OAuth 2.0 authentication setup (user must complete manually)
- Common operations (post, reply, like, follow, DM)
- Raw API access for advanced usage
- Rate limit handling and error codes
- Media uploads and streaming endpoints
- Configuration and credential management
- Safety guardrails for agent sessions

**See [social.md](./social.md) for complete Social/X skill.**

---


## Common Workflows Across Tools

### 1. Multi-step Messaging Setup

```bash
# Step 1: Install tools
brew install --cask signal-cli himalaya xurl

# Step 2: Load skills
skill messaging signal
skill messaging email
skill messaging social

# Step 3: Configure accounts (user completes manually outside agent)
# Signal: link via QR code
signal-cli link -n "HermesAgent"

# Email: interactive setup or config file
# X Social: web app registration then OAuth

# Step 4: Verify credentials
signal-cli listAccounts
himalaya account list
xurl auth status
```

### 2. Cross-Platform Message Relay 

Use Hermes Gateway Adapter pattern with any of these tools:
- Signal adapter → Signal daemon on localhost:8080
- Email adapter → himalaya reading specific folders  
- Twitter adapter → xurl making API calls

Each has its own health check endpoint and persistence strategy.

---


## Security & Auth Best Practices

### 🔒 Credential Safety
- **Never** transmit or log configuration files (config.toml, ~/.xurl, ~/.config/signal-cli/)
- Require user to populate secrets manually outside agent sessions
- Use structured output (`--output json`) for credentials discovery without exposing values
- Validate credentials exist before operations: `xurl auth status`, `himalaya account list`, `signal-cli listAccounts`

### 🛡️ Agent Session Guardrails
- X Social agent sessions: **FORBIDDEN** flags in `xurl` commands are `--verbose`, `-v`, inline secrets. Never ask user to paste tokens.
- Email: Use `--output json` or `--output plain`; avoid `--format` that dumps entire messages to stdout in chats
- Signal: Use `--account +1...` flag consistently; never auto-generate QR codes repeatedly

---


## Troubleshooting Cross-Tool Patterns

### Permission Denied / Volume Mounts
**Symptom**: Signal daemon, Email config, or X credentials fail due to file permissions

**Solutions**:
- Signal: Fix `~/.config/signal-cli/` permissions, or switch from Homebrew cask to manual binary
- Email: Fix `~/.config/himalaya/config.toml` permissions; store passwords in keyring/pass
- X: Fix `~/.xurl` permissions; move to world-readable only after manual setup

### Serialization Across Tools
All three tools return structured JSON to stdout when `--output json` flag is present. Parse this directly rather than grepping plain text outputs.

```python
# Example parsing pattern (agent-side)
import json
from hermes_tools import terminal

result = terminal("signal-cli --output=json listAccounts")
accounts = json.loads(result['output'])
for account in accounts['accounts']:
    print(f"Account: {account['e164']}")
```

### Persistent Daemon Issues
Signal and Email often need persistent daemons for inbound message polling:
- Signal: `signal-cli daemon --longpoll` with launchd/nohup
- Email: No daemon needed; Himalaya commands are point-in-time
- X: No daemon; xurl uses OAuth and makes requests on demand

---


## Performance & Reliability Notes

### Rate Limiting
- **Signal**: No practical rate limits for normal usage
- **Email**: IMAP server rate limits apply; use smaller page sizes
- **X Social**: Aggressive rate limits; implement exponential backoff on 429 errors

### Message IDs and References
- Signal: Message IDs must be qualified with account: `[+15551234567] [msgId]`
- Email: Message IDs are relative to current folder
- X: Post IDs are numeric Twitter IDs or full URLs

Always fetch fresh message references before operations requiring IDs.

---


## Integration with Hermes Gateway

Each messaging tool has an adapter pattern:

| Tool | Adapter Type | Health Check Endpoint | Polling Method |
|------|-------------|----------------------|----------------|
| Signal | REST daemon | `http://127.0.0.1:8080/api/v1/check` | HTTP longpoll or polling |
| Email | Adapter reads folders | N/A (poll via size/keywords) | Periodic envelope list |
| X Social | Polling via API | N/A | API endpoint calls |

Adapter configuration requires tool-specific setup documented in individual sections.

---


## 📚 Complete Reference Library

This umbrella skill includes **10+ reference files** covering edge cases, best practices, and troubleshooting:

### Signal ↗️
| File | Purpose |
|------|---------|
| [`references/signal.md`](./signal.md) | Complete Signal CLI guide with setup and commands |
| [`references/qr-linking-visibility-and-flow-control.md`](./references/qr-linking-visibility-and-flow-control.md) | Stable QR pattern recognition |
| [`references/link-connection-closed-macos.md`](./references/link-connection-closed-macos.md) | Transient connection issues |
| [`references/hermes-gateway-local-linking-flow.md`](./references/hermes-gateway-local-linking-flow.md) | Developer environment debugging |
| [`references/signal-verify-499-and-docker-fallback.md`](./references/signal-verify-499-and-docker-fallback.md) | Version compatibility and Docker patterns |
| [`references/rest-register-verify-volume-sync.md`](./references/rest-register-verify-volume-sync.md) | Container vs host state synchronization |

### Email ✉️
| File | Purpose |
|------|---------|
| [`references/himalaya.md`](./references/himalaya.md) | Email quick reference |
| [`references/email-folder-aliases.md`](./references/email-folder-aliases.md) | Gmail [Gmail]/Sent Mail mapping pitfalls |
| [`references/message-composition.md`](./references/message-composition.md) | MML syntax for rich emails |
| [`references/configuration.md`](./references/configuration.md) | Advanced configuration scenarios |

### X Social 🐦
| File | Purpose |
|------|---------|
| [`references/xurl.md`](./references/xurl.md) | X Social quick reference |
| [`references/social-auth-troubleshooting.md`](./references/social-auth-troubleshooting.md) | Common errors: 403, 429, client-forbidden |

---

## Migration Guide

If you previously used:
- `signal-cli` narrow skill  → Load `messaging` skill → See Signal section
- `xurl` narrow skill        → Load `messaging` skill → See X Social section  
- `himalaya` narrow skill   → Load `messaging` skill → See Email section

The old narrow skills are now archived as **messaging-signal-cli**, **messaging-xurl**, and **messaging-himalaya** in the `.archive/` directory.

Call `skill_view(messaging, file_path="references/<filename>")` to view individual troubleshooting guides.

---


## Migration from Legacy Skills

If you previously used:
- `signal-cli` (old narrow skill) → Load `messaging` skill and see Signal section
- `xurl` (old narrow skill) → Load `messaging` skill and see X Social section  
- `himalaya` (old narrow skill) → Load `messaging` skill and see Email section

All legacy skills listed above have been consolidated into this umbrella.