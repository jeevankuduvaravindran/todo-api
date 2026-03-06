```skill
---
name: deployment-readiness
description: Keep Kubernetes deployment assets production-ready. Use when app changes require Helm chart updates, values/template alignment, or deployment validation before release.
license: MIT
---

# Deployment Readiness

## Workflow

1. Review app/container changes that impact deployment (ports, env, probes, config).
2. Update Helm `values.yaml` and templates minimally and consistently.
3. Validate probes, ports, env variables, and resource defaults.
4. Lint and render chart: `helm lint ./helm/todo-api` and `helm template todo-api ./helm/todo-api`.
5. Classify change impact using semver:
   - Breaking (incompatible behavior, removed endpoints) → major bump.
   - Feature (backward-compatible new behavior) → minor bump.
   - Fix-only (no new external behavior) → patch bump.
6. Only bump versions after app is tested and confirmed ready. Ask user before updating.
7. If approved, update versions together: `package.json` `version` + `helm/todo-api/Chart.yaml` `version`/`appVersion`.

## Guardrails

- Liveness/readiness probes aligned with `/health`.
- Sane resource requests/limits; secure defaults.
- No hardcoded environment-specific values in templates.
- Prefer immutable image tags; keep rollback path explicit.
- Store validation artifacts under `output/deployment-readiness/`.

## Quick Commands

```
git diff --name-status $(git describe --tags --abbrev=0)..HEAD
docker compose config > output/deployment-readiness/compose-config.yaml
helm lint ./helm/todo-api
helm template todo-api ./helm/todo-api > output/deployment-readiness/helm-render.yaml
```

## Completion Checklist

- [ ] Helm values/templates aligned with app behavior.
- [ ] Probes, ports, env, resources correct.
- [ ] `helm lint` and `helm template` succeed.
- [ ] Versions consistent across `package.json` and `Chart.yaml`.
- [ ] Upgrade/rollback path considered.
- [ ] Root `README.md` updated if deployment workflow changed.

```
