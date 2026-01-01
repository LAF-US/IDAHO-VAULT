# Signal QR linking UX and flow-control notes

Use this when a user is linking Signal from phone while Hermes runs on a laptop/desktop.

Key lessons
User scans with phone Signal app, not laptop app.
Terminal-rendered QR may not be visible or scannable in some terminals even when URI is valid.
Rapidly regenerating `/v1/qrcodelink/raw` invalidates prior codes and causes repeated "Finish linking on your other device" loops.

Recommended execution pattern
Generate exactly one active link URI.
Render a scannable PNG file and give exact absolute path.
Tell user to open image file and scan once from phone Signal: Settings -> Linked Devices -> Link New Device.
Do not regenerate a new code until user reports outcome from that exact QR.
After scan, poll `/v1/accounts` for 20-30s.
If still empty, treat QR flow as failed for this run and switch to register+verify path (fresh captcha token, SMS code, verify).

Commands
Generate one link URI:
curl -sS 'http://127.0.0.1:8080/v1/qrcodelink/raw?device_name=HermesAgent'

Generate scannable QR PNG from current URI:
python3 - <<'PY'
import json, urllib.request, segno
with urllib.request.urlopen('http://127.0.0.1:8080/v1/qrcodelink/raw?device_name=HermesAgent', timeout=10) as r:
    uri=json.loads(r.read().decode())['device_link_uri']
out='/Users/logan/.hermes/signal-link-qr-active.png'
segno.make(uri).save(out, scale=10, border=2)
print(uri)
print(out)
PY

Verify completion:
for i in 1 2 3 4 5; do curl -sS http://127.0.0.1:8080/v1/accounts; echo; sleep 2; done

Interpretation
If `/v1/accounts` remains `[]`, pairing did not complete on backend regardless of user scan confirmation.
If account appears, proceed to configure Hermes gateway Signal vars and probe end-to-end.
