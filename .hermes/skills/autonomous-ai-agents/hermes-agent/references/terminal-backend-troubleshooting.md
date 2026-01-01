# Terminal Backend Troubleshooting

Reproduced and verified 2026-05-07 on macOS Intel / Hermes Agent.

## Symptom

`execute_code` throws:
```
RuntimeError: Docker command is available but 'docker version' failed.
Check your Docker installation.
```

This also blocks `terminal` tool and any `delegate_task` with toolsets
containing "terminal" or "file".

## Root Causes

Cause A: `terminal.backend` in `config.yaml` is set to `docker` but Docker
daemon is not running.
Cause B: Docker Desktop on macOS is not launched (brew-installed docker
CLI without Desktop does not include the engine).
Cause C: Docker daemon on Linux is stopped or user lacks group
membership.

## Quick Diagnosis

Step 1: Check Hermes config backend.
```bash
grep -A2 "terminal:" ~/.hermes/config.yaml
```
If `backend: docker`, that is the immediate cause.

Step 2: Verify Docker daemon responsiveness.
```bash
docker version
```
If this fails, Docker is not operational.

Step 3: Check platform.
```bash
uname -s
```

## Fixes by Platform

macOS
  Install and launch Docker Desktop from Applications. Standalone
  `docker` CLI from Homebrew does NOT include the daemon.
  Alternative: switch Hermes to local backend:
  ```bash
  hermes config set terminal.backend local
  ```

Linux
  ```bash
  sudo systemctl start docker
  sudo usermod -aG docker $USER
  # Log out and back in for group change.
  ```

WSL
  ```bash
  sudo service docker start
  # Or enable systemd in /etc/wsl.conf and restart WSL.
  ```

## Workarounds When Terminal Is Unavailable

Use these when you cannot fix Docker immediately.

Browser console reconnaissance
  Navigate to `about:blank`, then use `browser_console` with JS:
  ```js
  navigator.userAgent
  navigator.platform
  navigator.hardwareConcurrency
  Intl.DateTimeFormat().resolvedOptions().timeZone
  screen.width + "x" + screen.height
  ```
  Returns OS family, CPU core count, timezone, and display size.

Delegate with safe toolsets
  Spawn a subagent that does not rely on terminal:
  ```python
  delegate_task(
      goal="...",
      context="...",
      toolsets=["web", "browser"]  # or [] for pure reasoning
  )
  ```

Web extract for local files (blocked)
  `file:///etc/os-release` and similar are blocked as private-network
  URLs. Use browser console instead.

## Prevention

If this machine does not use Docker routinely, switch to local backend
and remember it in environment memory:
```bash
hermes config set terminal.backend local
```

## Reference

Hermes config path: `~/.hermes/config.yaml`
Hermes env path:   `~/.hermes/.env`
