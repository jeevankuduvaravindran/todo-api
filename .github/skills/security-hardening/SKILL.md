```skill
---
name: security-hardening
description: Apply security hardening for this Node.js API, container, and deployment assets. Use when changing dependencies, runtime config, Docker/Helm manifests, or preparing production releases.
license: MIT
---

# Security Hardening

## Workflow

1. Review dependency and runtime changes for risk.
2. Ensure least-privilege defaults for container and Kubernetes settings.
3. Verify no secrets committed or hardcoded in configs.
4. Verify error responses do not leak sensitive internals.
5. Run validation checks (`npm audit`, container scans when available).

## Rules

- Non-root containers; dropped Linux capabilities.
- Minimal image and dependencies; keep up to date.
- No hardcoded credentials, API keys, or secrets.
- Safe failure messages (no stack traces/secrets in production responses).

## Completion Checklist

- [ ] Dependencies reviewed; `npm audit` clean or findings documented.
- [ ] No secrets in code, config, or Helm values.
- [ ] Container runs non-root with minimal privileges.
- [ ] Error responses safe and non-revealing.
- [ ] Unit tests pass after security changes.
- [ ] Root `README.md` updated if security workflow changed.

```
