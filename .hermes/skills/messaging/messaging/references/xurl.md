---
name: xurl
section: X-Social
---

# X (Twitter) API via xurl Official CLI

X developer platform's official CLI for X API v2 access. Supports shortcut commands for common actions and raw curl-style access to any endpoint.

## Setup (User Must Complete Outside Agent)

1. Register app at: https://developer.x.com/en/portal/dashboard
2. Set redirect URI to: `http://localhost:8080/callback`
3. Copy Client ID and Client Secret
4. Register locally (user runs):
   ```bash
   xurl auth apps add my-app --client-id YOUR_CLIENT_ID --client-secret YOUR_CLIENT_SECRET
   ```
5. Authenticate (PREFERRED - v1.1.0+):
   ```bash
   xurl auth oauth2 --app my-app YOUR_USERNAME
   ```
6. Set default app:
   ```bash
   xurl auth default my-app
   ```
7. Verify:
   ```bash
   xurl auth status
   xurl whoami
   ```

## Common Commands

Shortcuts:
- **Post**: `xurl post "Hello world!"`
- **Reply**: `xurl reply <post-id> "Response"`
- **Quote**: `xurl quote <post-id> "Comment"`
- **Delete**: `xurl delete <post-id>`
- **Search**: `xurl search "query" -n 10`
- **Whoami**: `xurl whoami`
- **User**: `xurl user @handle`
- **Timeline**: `xurl timeline -n 20`
- **Like/Unlike**: `xurl like <post-id>` / `xurl unlike <post-id>`
- **Repost/Unrepost**: `xurl repost <post-id>` / `xurl unrepost <post-id>`
- **Follow/Unfollow**: `xurl follow @handle` / `xurl unfollow @handle`
- **DM**: `xurl dm @handle "message"`
- **Media upload**: `xurl media upload photo.jpg`

Use `--output json` for structured results. Never use `--verbose/-v` (leaks auth).

## Raw API Access
```bash
# GET any endpoint
xurl /2/users/me

# POST JSON body
xurl -X POST /2/tweets -d '{"text":"Hello"}'
```

## References
- `references/social-auth-troubleshooting.md` - Common errors and fixes

## Debugging Tips
- **429**: Rate limit — wait and retry
- **403**: Missing scope — re-run `xurl auth oauth2`
- **client-forbidden**: Platform enrollment issue
- **CreditsDepleted**: Add funds to X developer account