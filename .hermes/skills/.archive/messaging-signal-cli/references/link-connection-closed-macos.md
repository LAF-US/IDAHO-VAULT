# signal-cli on macOS: repeated "Link request error: Connection closed!"

Use this when `signal-cli link -n HermesAgent` prints an `sgnl://linkdevice?...` URI, waits about 60s, then exits with:
`Link request error: Connection closed!`

Observed pattern
`signal-cli -v link -n HermesAgent` shows websocket `onOpen() connected`, then `onClosing(1001)` and `java.io.IOException: Connection closed!`.

What to do
Try the link flow once or twice with a fresh URI. If it keeps closing at ~60s, switch to account registration flow.

Registration fallback flow
Run:
`signal-cli -a +<E164_NUMBER> register`
If prompted for CAPTCHA, open:
`https://signalcaptchas.org/registration/generate.html`
Copy the full "Open Signal" link and pass token:
`signal-cli -a +<E164_NUMBER> register --captcha "<token_or_link_payload>"`
Then verify:
`signal-cli -a +<E164_NUMBER> verify <sms_code>`
Start daemon:
`signal-cli --account +<E164_NUMBER> daemon --http 127.0.0.1:8080`
Health check:
`curl http://127.0.0.1:8080/api/v1/check`

Version/runtime pitfall discovered
Manual upgrade to signal-cli 0.14.3 can fail with:
`UnsupportedClassVersionError ... class file version 69.0 ... runtime recognizes up to 65.0`
Meaning Java runtime is too old for that build. On older macOS installs, Homebrew upgrades may also fail. In that case, proceed with the installed signal-cli version and registration fallback.

Docker fallback pitfall discovered
Running `bbernhard/signal-cli-rest-api` may fail on macOS due volume ownership/chown permission errors when mounting signal data directories. Treat this as optional fallback, not primary path.
