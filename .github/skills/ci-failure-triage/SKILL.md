```skill
---
name: ci-failure-triage
description: Triage CI failures in azure-pipelines.yml. Use when validation jobs fail in dependency install, unit tests/coverage, docker compose config, or helm template rendering.
license: MIT
---

# CI Failure Triage

Target pipeline: `azure-pipelines.yml` → `Validate` / `node_api_validation`

## Workflow

1. Identify failed step and error signature.
2. Reproduce locally with the same command.
3. Classify root cause; apply minimal fix.
4. Re-run checks; ensure no regressions.

## Failure Playbook

**`npm ci`**: Lockfile out of sync → regenerate and commit. Node version mismatch → align with `engines`. Registry/network → retry or check config.

**`npm test` / coverage**: Fix failing tests first, then coverage gaps. Keep thresholds >= 90%. Check for CI-specific env assumptions.

**`docker compose config`**: YAML syntax errors, invalid service keys, malformed healthcheck/command strings. Validate indentation and field names.

**`helm template`**: Missing values or wrong keys → align templates with `values.yaml`. Template function/indent issues. Invalid K8s object fields → verify probes/ports/selectors.

```
