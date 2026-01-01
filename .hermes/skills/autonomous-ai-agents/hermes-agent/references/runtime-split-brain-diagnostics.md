# Runtime Split-Brain Diagnostics (Messaging Works, `hermes` CLI Missing)

Use this when agent tool calls (for example `send_message`) succeed, but terminal checks fail with `hermes: command not found`.

## Symptom Pattern

Terminal probes show a container/runtime that is not the user host.

Example:
`uname -a` shows Linux container kernel
`HOME` is `/root`
`command -v hermes` returns empty

Meanwhile messaging integration still works because gateway/tools are available through the parent agent environment.

## Fast Confirmation

Run:

```bash
echo "HOME=$HOME"
uname -a
pwd
command -v hermes || true
python3 -V
```

If `hermes` is missing but messaging tools still send/receive, assume split runtime.

## Decision Rule

Do not claim local Hermes CLI status/config/health from this terminal.
Re-check runtime periodically during long troubleshooting sessions, because execution context can switch mid-conversation (for example from container to local macOS shell). When local access appears, immediately take over host-side commands instead of continuing to hand commands to the user.

Do:
Perform what can be verified through available tools (messaging round-trip, session evidence, web docs lookup).

Do:
Keep ownership of iterative probing and interpretation. Minimize user labor to one short host-side command block, then continue testing yourself.

Then:
Request host-side diagnostics from the user machine where Hermes is actually installed.

## Host-Side Diagnostic Block

Ask the user to run this on their real host and paste output:

```bash
set -x
whoami
hostname
uname -a
echo "HOME=$HOME"
command -v hermes || true
hermes --version || true
hermes status --all || true
hermes tools list || true
hermes gateway status || true
hermes config path || true
ls -la ~/.hermes || true
ls -la ~/.hermes/logs || true
tail -n 80 ~/.hermes/logs/gateway.log || true
```

## Reporting Template

Use a three-part report:

Part A: Verified in current runtime (facts only)
Part B: Blocked checks due to runtime mismatch
Part C: Exact next command block for host remediation
