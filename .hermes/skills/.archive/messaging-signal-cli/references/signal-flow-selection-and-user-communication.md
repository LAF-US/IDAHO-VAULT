# Signal Flow Selection and User Communication

Use this when enabling Signal in Hermes and the user is frustrated by switching flows.

Core rule
Pick one onboarding path and stick to it until a concrete blocker appears.

Path selection
If user already has Signal on phone and can use Linked Devices, choose QR link path.
If QR link path fails with repeatable provisioning close or account constraints, switch once to register+captcha+SMS.
Do not bounce between paths during one troubleshooting stretch.

Required explanation before user action
Say four things before asking for action.
(1) Active path name: QR link or register+captcha.
(2) Why this path is active now.
(3) Exact single user input needed now.
(4) What the agent will do immediately after receiving that input.

Bad pattern to avoid
Asking for scary-looking commands or long tokens without first explaining path and purpose.
Regenerating QR/link repeatedly while user is trying to scan an older one.
Mixing captcha and QR instructions in the same step.

Concrete example for QR path
Active path: QR link.
Why: local register verify failed with deprecated client behavior.
Need from user now: scan this one QR with phone Signal Linked Devices.
After that I will verify account list, start daemon, restart Hermes gateway, run Signal probe.

Concrete example for register path
Active path: register+captcha.
Why: repeated link provisioning closed with no successful pairing.
Need from user now: paste a fresh signalcaptcha URI.
After that I will run register, wait for SMS, verify with your code, then start daemon and probe.
