---
description: "Node.js, Docker, testing, and deployment best practices for this repository"
applyTo: "**/*.js,**/*.cjs,**/*.mjs,**/*.json,Dockerfile,docker-compose*.yml,helm/**/*.yaml"
---

# Node.js Language-Specific Instructions

This file defines mandatory language-specific standards for Node.js development in this repository.

## 1. Runtime and Dependency Standards
- Use active Node.js LTS (or project-approved runtime) and keep `engines` updated.
- Prefer stable, well-maintained packages with strong community adoption.
- Pin compatible dependency ranges and keep lockfiles committed.
- Remove unused dependencies and avoid duplicate libraries for the same purpose.
- Run dependency audits regularly and remediate critical/high findings promptly.

## 2. Project Structure and Design
- Keep a clear separation of concerns:
  - HTTP layer (routes/controllers)
  - business/domain logic (services)
  - integration layer (clients/repositories)
- Keep modules small and single-purpose.
- Prefer composition over tightly coupled utility singletons.
- Use environment-based configuration (no hardcoded secrets).

## 3. API and Error Handling
- Use explicit status codes and consistent JSON response contracts.
- Validate inputs at boundaries (path/query/body/env).
- Centralize error handling and return safe, non-sensitive error payloads.
- Add health/readiness endpoints for runtime and deployment checks.

## 4. Security Best Practices
- Never commit secrets; use environment variables and secret stores.
- Enforce least privilege for containers and runtime identities.
- Keep request payload limits and timeout controls.
- Sanitize untrusted input and avoid leaking stack traces in production.
- Keep container images minimal and non-root where possible.

## 5. Performance and Reliability
- Use non-blocking patterns; avoid CPU-heavy work on request paths.
- Add graceful shutdown handling for `SIGTERM`/`SIGINT`.
- Use liveness/readiness probes for orchestrated deployments.
- Set conservative resource requests/limits and tune with real metrics.

## 6. Observability and Operability
- Log structured, actionable events (avoid noisy logs and secrets).
- Include startup and shutdown logs.
- Add request correlation where feasible.
- Expose metrics/tracing hooks when needed for production services.

## 7. Coding Standards
- Prefer readable code over clever code.
- Use descriptive names and keep function scope narrow.
- Keep public interfaces stable unless a breaking change is intentional.
- Update root documentation when behavior changes.

## 8. Unit Testing Standards (High Priority)
- Tests must be deterministic, isolated, and fast.
- Follow Arrange-Act-Assert (`AAA`) structure.
- Test behavior, not implementation details.
- Mock only true external boundaries (network, DB, file system, time when needed).
- Include negative and edge cases, not only happy-path assertions.
- Keep test names explicit: should describe behavior and outcome.

### Unit Test Example (Jest + Supertest)
```js
const request = require('supertest');
const app = require('../src/app');

describe('GET /health', () => {
  it('returns healthy status', async () => {
    // Arrange

    // Act
    const response = await request(app).get('/health');

    // Assert
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'healthy' });
  });
});
```

### Negative Case Example
```js
describe('unknown route', () => {
  it('returns 404 JSON error', async () => {
    const response = await request(app).get('/does-not-exist');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Not Found' });
  });
});
```

## 9. Code Coverage Policy (High Priority)
- Maintain global coverage threshold at or above project policy (recommended: `>= 90%`).
- Coverage must include:
  - lines/statements
  - branches
  - functions
- Do not game coverage with low-value assertions.
- Prefer meaningful coverage over synthetic test inflation.
- New features must include tests before merge.
- Bug fixes must include a regression test that fails before the fix and passes after.

### Coverage Config Example (Jest)
```json
{
  "jest": {
    "collectCoverage": true,
    "coverageThreshold": {
      "global": {
        "branches": 90,
        "functions": 90,
        "lines": 90,
        "statements": 90
      }
    }
  }
}
```

## 10. CI/CD and Container Testing
- Run unit tests and coverage checks in CI on every PR.
- Fail build if thresholds are not met.
- Run tests in containerized environments when Docker is part of delivery.
- Keep Docker and Helm artifacts aligned with runtime behavior and probes.

## 11. Documentation Rules
- When adding/modifying features, update only the root `README.md`.
- Never create additional README files for feature documentation.
- Document run/test/build/deploy commands and expected outputs.
