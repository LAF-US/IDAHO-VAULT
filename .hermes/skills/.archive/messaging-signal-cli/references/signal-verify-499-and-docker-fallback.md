# Signal verify 499 and Docker fallback on macOS

Symptom pattern
`signal-cli register` succeeds and sends SMS code.
`signal-cli verify <code>` fails with `DeprecatedVersionException` and `StatusCode: 499`.

Observed interpretation
Signal backend accepted registration initiation but rejects verification from the installed local client version/runtime combination.
This is not a normal "wrong code" failure mode.

Session evidence highlights
Installed local signal-cli: 0.13.24.
Verify call returned stack trace ending in `DeprecatedVersionException: StatusCode: 499`.
Manual upgrade attempt to 0.14.3 failed on this host because Java runtime only supports class file version up to 65 while new build required 69.

Practical fallback used
Tried Docker `bbernhard/signal-cli-rest-api` runtime.
Container startup failed on user-home mount due to ownership/chown permission behavior on macOS Docker path.
Container started successfully when mounted to a writable temp path.

Useful commands
Check local registration state:
`signal-cli --output=json listAccounts`

Trigger SMS code:
`signal-cli -a +12086279028 register`

Verify code (fails in this scenario with 499):
`signal-cli -v -a +12086279028 verify <sms_code>`

Start Docker fallback with writable temp mount:
`mkdir -p /tmp/signal-rest-data && chmod 777 /tmp/signal-rest-data`
`docker run -d --name hermes-signal-rest -p 8080:8080 -v /tmp/signal-rest-data:/home/.local/share/signal-cli -e MODE=json-rpc bbernhard/signal-cli-rest-api:latest`

Health and discovery endpoints:
`curl http://127.0.0.1:8080/v1/health`
`curl 'http://127.0.0.1:8080/v1/qrcodelink/raw?device_name=HermesAgent'`

Pitfalls
Do not assume successful SMS delivery means verify will work.
Do not keep requesting fresh SMS codes after first 499 until runtime/client path changes.
On older macOS, Homebrew upgrade chains may fail for unrelated dependency reasons; direct tarball upgrades can still fail on Java class version mismatch.
Docker mount path permissions can silently block startup and look like app failure.

Decision rule for future runs
If verify returns 499, immediately classify as client compatibility issue and pivot to upgraded runtime/fallback path, not repeated verify attempts.
