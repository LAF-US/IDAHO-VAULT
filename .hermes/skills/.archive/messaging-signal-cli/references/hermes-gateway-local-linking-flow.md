# Hermes Gateway local Signal linking flow (macOS)

Context
Hermes gateway had SIGNAL_HTTP_URL and SIGNAL_ACCOUNT configured but repeated reconnect failures because local signal-cli daemon was not running and account was not linked.

Observed checks
signal-cli present at /usr/local/bin/signal-cli
signal-cli version 0.13.24
port 127.0.0.1:8080 closed
signal-cli --output=json listAccounts returned [] with warning that +12086279028 is not registered
signal-cli --account +12086279028 daemon --http 127.0.0.1:8080 failed with user not registered
signal-cli link -n HermesAgent produced sgnl://linkdevice URI and waited for phone-link completion

Operational flow
1. Run signal-cli link -n HermesAgent
2. On phone Signal app: Settings > Linked Devices > Link New Device
3. After successful link, verify listAccounts includes account number
4. Start daemon: signal-cli --account <E.164> daemon --http 127.0.0.1:8080
5. Health check: curl http://127.0.0.1:8080/api/v1/check
6. Restart Hermes gateway so adapter reconnects cleanly

Notes
For Hermes integration, linked-device flow is usually faster than register/verify.
If daemon health endpoint is down, Hermes Signal adapter logs repeated reconnect failures and cannot receive or send Signal messages.
