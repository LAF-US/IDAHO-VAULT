# Hermes Doctor Workflow

**Purpose:** Document the specific workflow for running, interpreting, and acting on `hermes doctor --fix` output.

## Overview

The `hermes doctor --fix` command provides a comprehensive health check of the Hermes Agent installation, identifying configuration issues, credential problems, and tool availability status.

## Typical Output Interpretation

### Issue Categories

#### 1. ✅ Fixed Automatically
- Config version outdated (v23 → v24)
- Outdated environment variables
- Missing internal checks

**Action:** No action required. Doctor automatically fixed it.

#### 2. ⚠️ Manual Intervention Required
- Missing API keys (disables tools)
- Third-party dependency vulnerabilities
- System tool requirements not met

**Action:** Follow the systematic process below.

## Step-by-Step Doctor Workflow

### Step 1: Run Initial Diagnosis
```bash
hermes doctor --fix
```

### Step 2: Categorize Output

Look for the section at the bottom:
```
Fixed X issue(s). Y issue(s) require manual intervention.
```

### Step 3: Address Manual Issues

Use the systematic process from `systematic-debugging` skill:

1. **Identity Issue Type**:
   - Missing credential → Add to .env file (manual edit)
   - System dependency → Install via package manager
   - Vulnerability → Patch or document workaround

2. **Document the Issue** in `/Users/logan/.hermes/API_KEYS_TO_ADD.txt`
   
3. **Apply Manual Fix** (when credentials are involved)
   
4. **Restart Agent Session** to pick up changes
   - Hermes Agent caches configuration at startup
   - New credentials won't activate without session restart

### Step 4: Re-verify
```bash
hermes doctor --fix
```

### Step 5: Final Review

Check the "Final Status Check" section of doctor output:
- Tools that remain unavailable after credential addition
- System dependencies that can't be auto-installed
- Documentation of known issues

## Tools and Skills Correlation

| Doctor Output Issue | Likely Skill | Solution |
|---------------------|--------------|----------|
| `x_search (missing XAI_API_KEY)` | x_search skill | Add XAI_API_KEY to ~/.hermes/.env |
| `spotify (system dependency not met)` | spotify skill | Install dependencies, add credentials |
| `computer_use (system dependency not met)` | computer_use tool | Install Playwright dependencies |
| `Whatsapp bridge deps (1 critical)` | messaging skills | `npm audit fix` in bridge directory |
| `No GITHUB_TOKEN (60 req/hr rate limit)` | github-pr-workflow skills | Add GITHUB_TOKEN to ~/.hermes/.env |

## Restoration Pattern

This workflow can be reused for:
- Setting up a new Hermes profile
- Migrating Hermes to a new machine
- Troubleshooting Vercel/Render deployment issues
- Recovery from invalid configuration states

## Known Limitations

### Credential File Protection
- `.env` files are protected system credentials
- Cannot be patched via hermes tools
- Must be edited manually in a text editor
- Protected by `.gitignore` for credential persistence

### Tool Availability Cache
- Tool permissions are verified at agent startup
- Adding credentials requires NEW agent session
- Restart hermes command-line interface
- For cron jobs: they run in fresh sessions that automatically pick up new credentials

## Quick Reference Commands

```bash
# Full health check
hermes doctor

# Auto-fix common issues
hermes doctor --fix

# Check specific tool status
hermes doctor --tool browser

# Manual config inspection
hermes config list
hermes config get model.provider

# Test tool connectivity
hrems config test --tool terminal
```

## Integration with Skills

When a tool shows as unavailable due to missing dependency:

1. `skill_view(spotify)` to see required credentials
2. Add credentials to `~/.hermes/.env`
3. Restart Hermes session
4. `hermes doctor --fix` to verify fix
5. `skill_view spotify` again to see updated status

## Best Practices

1. **Run doctor before** opening GitHub issues about tool unavailability
2. **Document additions** in `API_KEYS_TO_ADD.txt` for future reference
3. **Verify with doctor** after credential addition
4. **Check vulnerability list** before using tools with critical advisories
5. **Restart session** after credential changes — cached credentials persist until restart

## Example Session Flow

```text
Initial diagnostic:
✅ hermes doctor --fix → 1 issue fixed, 5 issues requiring manual handling

Manual steps identified:
- Add 5 API keys to ~/.hermes/.env
- Run npm audit fix for WhatsApp bridge

Add credentials manually → Restart session → Re-verify with doctor
✅ hermes doctor --fix → 0 issues requiring manual handling
```

---

**This workflow is a class of task:** Setting up Hermes Agent across different environments and recovering from configuration issues. Store successful patterns here for reuse.