# CI Failure Signatures

## `npm ci` failures

Common signatures:
- Lockfile out of sync with `package.json`
- Unsupported Node engine/version
- Registry/network/transient package download errors

Remediation:
- Recreate lockfile only when needed and commit it.
- Align Node version locally and in pipeline.
- Retry transient failures; investigate registry configuration.

## `npm test` or coverage failures

Common signatures:
- Failing endpoint behavior assertions
- Coverage threshold shortfall
- Test environment assumptions not valid in CI

Remediation:
- Fix behavior regressions before adjusting tests.
- Add meaningful tests for changed logic and edge paths.
- Keep global coverage >= 90%.

## `docker compose config` failures

Common signatures:
- Invalid YAML/structure
- Invalid service keys/healthcheck formatting

Remediation:
- Validate YAML indentation and service field names.
- Ensure commands and quoted strings are valid.

## `helm template` failures

Common signatures:
- Missing values or wrong keys
- Template function/indent issues
- Invalid Kubernetes object fields

Remediation:
- Align template keys with `values.yaml`.
- Verify indentation and object structure.
- Keep probes/ports/selectors consistent with app behavior.
