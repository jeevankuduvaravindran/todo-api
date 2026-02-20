# Security Hardening Checklist

## Dependency and Runtime

- Dependencies are reviewed for known vulnerabilities (`npm audit` when applicable).
- Runtime configuration avoids exposing sensitive internals.

## Secrets and Config

- No secrets or credentials are committed to repository files.
- Helm/Docker/compose configs avoid hardcoded sensitive values.

## Container and Deployment Security

- Container runs as non-root where possible.
- Capabilities/privileges are minimized.
- Resource limits/requests and health checks are set sensibly.

## Validation

- Unit tests still pass after security changes.
- Relevant deployment/render checks are run for modified artifacts.

## Documentation

- Root `README.md` updated if security workflow/operational behavior changed.
