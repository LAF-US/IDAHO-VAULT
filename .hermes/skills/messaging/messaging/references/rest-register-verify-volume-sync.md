# Signal REST register/verify recovery when QR linking stalls

Use this when QR scans keep showing "Finish linking on your other device" and `/v1/accounts` remains `[]`.

## Observed failure pattern
- QR scan appears accepted on phone, but link never completes.
- REST service returns healthy metadata on `/v1/about`.
- `/v1/accounts` stays empty after repeated checks.
- Local `signal-cli verify <code>` can fail with deprecated/version errors.

## Deterministic fallback (worked)
1) Start REST stack and confirm metadata endpoint:
`curl -sS http://127.0.0.1:8080/v1/about`

2) Register via REST with fresh captcha token:
`POST /v1/register/+E164` with JSON `{"captcha":"signalcaptcha://..."}`
Expected success code: `201`.

3) Verify code via REST:
`POST /v1/register/+E164/verify/<sms_code>`
Use JSON body including `pin` key (for no PIN use `{"pin":null}`).
If body is `{}`, some builds return `UnsupportedOperationException`.

4) If verify says "already registered" but `/v1/accounts` still shows `[]`:
inspect container account store directly and confirm account exists there.

5) Sync container account store to host signal-cli data dir:
- Backup host `~/.local/share/signal-cli/data`
- `docker cp` container `/home/.local/share/signal-cli/data` to host path

6) Stop REST container and start local daemon expected by Hermes:
`signal-cli -a +E164 daemon --http 127.0.0.1:8080`

7) Validate:
- `curl -i http://127.0.0.1:8080/api/v1/check` returns `200`
- `signal-cli --output=json listAccounts` shows the number
- `send_message` to `signal:+E164` succeeds

## Notes
- Hermes Signal adapter checks `/api/v1/check`, not `/v1/health`.
- In this recovery path, final stable runtime was local `signal-cli daemon --http`, not the REST wrapper container.
