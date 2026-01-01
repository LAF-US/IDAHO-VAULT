# Hermes Agent - Self-Improving AI Agent

**What it is:** Open-source autonomous AI agent that grows with you, built by Nous Research.

## Core identity
- Released February 2026
- Self-improving through experience
- 100% self-hosted, zero telemetry, zero tracking
- MIT License (fully open-source, auditable)
- All data stored locally in `~/.hermes/`

## What makes it different
- **Persistent memory across sessions** - remembers who you are, preferences, environment, lessons
- **Self-improving through skills** - creates and refines reusable skills from experience
- **Multi-platform gateway** - same agent across Telegram, Discord, Slack, WhatsApp, Signal, Email, CLI
- **Provider-agnostic** - 200+ models via OpenRouter, Nous Portal, and custom endpoints
- **Profiles** - run multiple independent Hermes instances with isolated configs

## Key features

### Learning and memory
- Persistent memory across sessions (stored in `~/.hermes/`)
- Auto-generated skills from problem-solving experience
- Closed learning loop: agent-curated memory, autonomous skill creation
- Session search with FTS5
- User modeling via Honcho integration

### Execution capabilities
- Full terminal UI with multiline editing, slash-command autocomplete
- Five backends: local, Docker, SSH, Singularity, Modal
- Container hardening and namespace isolation
- Parallel subagents with isolated conversations and terminals
- Zero-context-cost pipelines via Python RPC scripts

### Web and browser
- Web search and content extraction
- Browser automation (Camofox, agent-browser)
- Vision analysis (image understanding)
- Image generation
- Text-to-speech
- Multi-model reasoning

### Scheduling and automation
- Natural language cron scheduling
- Scheduled automations for reports, backups, briefings
- Unattended execution through gateway

### Extensibility
- MCP (Model Context Protocol) server support
- Plugins architecture for tools, platforms, providers
- 40+ built-in skills (MLOps, GitHub, diagramming, note-taking, etc.)
- Community skill hubs (agentskills.io open standard)
- Portable SKILL.md format

## Installation

```bash
# Install
curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash

# or alternative
curl -fsSL https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh | bash

# Setup
hermes setup       # Interactive wizard
hermes model       # Choose model/provider

# Start
hermes             # Interactive CLI chat
```

No `sudo` needed. Windows support is experimental - use WSL2 for stability.

## Quick commands

| Command | Purpose |
|---------|---------|
| `hermes` | Start interactive chat |
| `hermes setup` | Full setup wizard |
| `hermes model` | Choose LLM provider/model |
| `hermes gateway` | Start messaging gateway |
| `hermes tools` | Configure enabled tools |
| `hermes config set KEY VAL` | Set config values |
| `hermes update` | Update to latest version |
| `hermes doctor` | Diagnose issues |

## Architecture

| Directory | Purpose |
|-----------|---------|
| `agent/` | Core agent logic (context, memory, tools) |
| `gateway/` | Messaging platform integrations |
| `plugins/` | Extensible plugins |
| `tools/` | Built-in tools |
| `skills/` | Bundled skills |
| `optional-skills/` | Opt-in skills |
| `web/` | Web UI dashboard |
| `tui_gateway/` | Terminal UI gateway |

## Security

- Redaction ON by default (P0 security closure)
- Command approval system
- DM pairing
- Container isolation
- SSRF protection
- MCP/auth TOCTOU fixes
- Cron prompt-injection scanning

## Platforms supported

Telegram, Discord, Slack, WhatsApp, Signal, Email, SMS, Matrix, Mattermost, Home Assistant, DingTalk, Feishu, WeCom, BlueBubbles (iMessage), Weixin (WeChat), API Server, Webhooks

## Resources

- Website: hermes-agent.nousresearch.com
- Docs: hermes-agent.nousresearch.com/docs/
- GitHub: github.com/NousResearch/hermes-agent
- Skills Hub: agentskills.io
- Discord: discord.gg/nousresearch
