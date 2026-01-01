# Signal on macOS: runtime and version pitfalls

Context
Local macOS host with Hermes gateway configured for Signal (`SIGNAL_HTTP_URL=http://127.0.0.1:8080`, `SIGNAL_ACCOUNT=+12086279028`) showed repeated "looks fixed then breaks" behavior due to multiple Signal backends and stale account stores.

High-value findings
`signal-cli` 0.13.24 can request SMS registration code but may fail verify with `DeprecatedVersionException: StatusCode: 499`.
This failure is a client-version/backend compatibility issue, not user code entry error.
Homebrew upgrade path on macOS 12 can fail (tier-3 build chain issues), so do not assume `brew install signal-cli` is a reliable remediation.
`send_message` success to Signal can be transient if backend process dies or account store is reverted afterwards.
Outbound success must not be treated as full channel stability.

Operational pitfalls
Do not regenerate QR links repeatedly while user is scanning. Each new `/v1/qrcodelink/raw` can invalidate prior expectation and create race/confusion.
If user reports "Finish linking on your other device" and `/v1/accounts` remains `[]`, QR link did not complete backend provisioning.
Containerized `signal-cli-rest-api` may register successfully internally while host-side `~/.local/share/signal-cli` remains unregistered if volumes are misaligned.
Copying account data between backend stores can create temporary success but can later regress if old state is restored.

Verification checklist (must pass before claiming Signal stable)
`curl -i http://127.0.0.1:8080/api/v1/check` returns 200 from the active backend expected by gateway.
`signal-cli --output=json listAccounts` on host shows registered account for target number.
Gateway log shows Signal connected (not endless SSE/health-check failure loop).
Outbound send succeeds.
Inbound reply from user is received and processed.

User-facing communication lesson
When user asks for a QR code, provide a real scannable PNG path immediately.
Avoid asking for repeated risky-looking commands without first explaining exact prerequisite and expected checkpoint outcome.

Suggested safe sequencing
Pick one Signal backend path and stick to it through completion (pure local daemon OR pure REST container path).
Do not switch between QR-link and captcha/SMS paths mid-attempt; explicitly state which path is active before any user action.
Freeze QR generation to one artifact per attempt.
After each user action, check `/v1/accounts` once and report pass/fail plainly.
Only after inbound confirmation should channel be marked stable.

Hard-disable procedure for unstable Signal hosts (recommended when setup is unreliable)
Use this when Signal repeatedly disconnects, QR linking never finalizes, or Signal noise is degrading other channels.
1) Stop Signal backends:
   `pkill -f 'signal-cli.*daemon' || true`
   `pkill -f 'signal-cli-rest-api' || true`
   `docker rm -f hermes-signal-rest || true`
2) Remove `SIGNAL_*` keys from `~/.hermes/.env`.
3) Remove top-level `SIGNAL_*` keys from `~/.hermes/config.yaml`.
4) Set `platforms.signal.enabled: false` in `~/.hermes/config.yaml`.
5) Restart gateway: `hermes gateway restart`.
6) Verify with `send_message(action='list')` that Signal is absent from routable targets.

Why this is necessary
Gateway config can still instantiate Signal from `SIGNAL_HTTP_URL`/`SIGNAL_ACCOUNT` environment-derived values even if `platforms.signal.enabled` appears false. Clearing both env and config keys prevents phantom reconnect loops.

Communication guardrails learned from this session
Before asking for captcha/SMS/QR actions, state exactly which path is active (QR-link path vs register+verify path) and why.
If user asks for a QR code, generate a scannable artifact immediately (for example `~/.hermes/signal-link-qr.png`) instead of only providing URI text.
If outbound tests pass but user reports inbound failures, classify status as degraded and run inbound round-trip validation before declaring success.
Do not ask users for "scary-looking" commands before first explaining prerequisites, expected output, and the single checkpoint that determines pass/fail.
