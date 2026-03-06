```skill
---
name: docker-optimization
description: Optimize Docker and Compose assets for fast, secure, reproducible builds. Use when changing Dockerfile/compose or improving image size, startup, and build performance.
license: MIT
---

# Docker Optimization

## Workflow

1. Keep multi-stage build boundaries clear (build/test vs runtime).
2. Minimize runtime image contents and attack surface.
3. Optimize layer caching (copy package manifests before sources).
4. Validate healthcheck/startup behavior and exposed ports.
5. Validate compose config and containerized test flows.

## Rules

- Small trusted base images; regular rebuild cadence.
- Tight `.dockerignore` to reduce context size.
- No unnecessary packages/tools in production image.
- Run as non-root where possible.

## Completion Checklist

- [ ] Multi-stage build clear and intentional.
- [ ] Runtime image minimal; non-root user.
- [ ] Healthcheck aligned with app behavior.
- [ ] `docker compose config` validates.
- [ ] Containerized tests pass if Docker stages modified.
- [ ] Root `README.md` updated if Docker workflows changed.

```
