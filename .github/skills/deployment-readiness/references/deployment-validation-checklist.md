# Deployment Validation Checklist

## Helm and Templates

- Values and templates are aligned with app behavior.
- Probes, ports, and env entries are correct.
- Template names/selectors remain consistent.

## Security and Runtime Defaults

- Container runs with least privilege where possible.
- Resource requests/limits are reasonable defaults.
- No secrets are hardcoded in chart values/templates.

## Validation

- `output/deployment-readiness/` exists in workspace for validation artifacts.
- `docker compose config > output/deployment-readiness/compose-config.yaml` succeeds if compose was changed.
- `helm lint ./helm/todo-api` passes (when Helm is available).
- `helm template todo-api ./helm/todo-api > output/deployment-readiness/helm-render.yaml` renders successfully.

## Release Readiness

- Release image tag strategy is explicit (prefer immutable tags for releases).
- Upgrade path is considered for changed values/templates.
- Rollback approach is documented for risky deployment changes.
- Post-deploy verification steps (health/smoke checks) are defined.
- Changes are compared with the previous released version for compatibility impact.
- Semantic versioning is applied consistently:
	- breaking change => increment major
	- non-breaking feature => increment minor
	- fix-only change => increment patch
- Version updates are synchronized in:
	- `package.json` (`version`)
	- `helm/todo-api/Chart.yaml` (`version`, `appVersion`)

## Documentation

- Root `README.md` is updated for deployment workflow changes.
- No additional README files were created.
