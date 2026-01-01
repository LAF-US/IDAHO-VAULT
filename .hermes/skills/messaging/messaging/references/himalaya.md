---
name: himalaya
section: Email
---

# Email via Himalaya CLI

Terminal email client using IMAP/SMTP with structured output for automation.

## Installation

```bash
# Recommended
curl -sSL https://raw.githubusercontent.com/pimalaya/himalaya/master/install.sh | PREFIX=~/.local sh

# macOS Homebrew
brew install himalaya
```

## Account Configuration

### Interactive Setup
```bash
himalaya account configure
```

### Manual Configuration File
`~/.config/himalaya/config.toml`:

```toml
[accounts.personal]
email = "you@example.com"
display-name = "Your Name"
default = true

backend.type = "imap"
backend.host = "imap.example.com"
backend.port = 993
backend.encryption.type = "tls"
backend.login = "you@example.com"
backend.auth.type = "password"
backend.auth.cmd = "pass show email/imap"

message.send.backend.type = "smtp"
message.send.backend.host = "smtp.example.com"
message.send.backend.port = 587
message.send.backend.encryption.type = "start-tls"
message.send.backend.login = "you@example.com"
message.send.backend.auth.type = "password"
message.send.backend.auth.cmd = "pass show email/smtp"
```

### 🚨 Critical: Folder Aliases for Gmail
```toml
# Required for Gmail servers
folder.aliases.inbox = "INBOX"
folder.aliases.sent = "[Gmail]/Sent Mail"
folder.aliases.drafts = "[Gmail]/Drafts"
folder.aliases.trash = "[Gmail]/Trash"
```
| Error Handling | Solution |
|---------------|----------|
| **Aliases ignored pre-v1.2.0** | Use `folder.aliases.X` keys (v1.2.0+), NOT `[accounts.personal.folder.alias]` |
| Duplicate emails sent | Result of retrying on incorrectly configured aliases |

## Common Operations (Non-interactive)

**List emails**: `himalaya envelope list --output json --folder "Sent"`

**Read email**: `himalaya message read 42`

**Send email** (pipe input method):
```bash
cat << 'EOF' | himalaya template send
From: you@example.com
To: recipient@example.com
Subject: Test

Hello from Himalaya!
EOF
```

**Move email**: `himalaya message move 42 "Archive"`

**Delete email**: `himalaya message delete 42`

**List folders**: `himalaya folder list`

**Search emails**: `himalaya envelope list from john subject meeting`

## Multi-account Usage
```bash
himalaya envelope list --account work
```

## Output Formats
- `--output json` (recommended for parsing)
- `--output plain`

## Support Files
- `references/email-folder-aliases.md` - Detailed Gmail mapping troubleshooting
- `references/message-composition.md` - MML syntax for rich emails
- `references/configuration.md` - Advanced config scenarios