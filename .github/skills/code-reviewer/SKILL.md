```skill
---
name: code-reviewer
description: Systematic code review for correctness, architecture, error handling, standards, and test coverage. Use when reviewing any code change before merge.
license: MIT
---

# Code Reviewer

## Architecture (enforce these boundaries)

```
routes/     → HTTP only (req/res/next, delegates to service)
services/   → Business logic, validation, mapping (uses AppError)
repositories/ → Data access (returns raw data or null, no AppError)
utils/      → Shared utilities (AppError)
```

- Dependency injection (constructor) — no hard-wired requires between layers.
- Services must not import Express. Routes must not contain business logic.

## Review Categories

**Correctness**: Logic matches intent. Edge cases handled (null, empty, invalid types). Async/await correct. Error paths return safe status codes.

**Validation**: Inputs validated at service boundary. Strings trimmed. Types explicitly checked. Invalid ObjectId caught before DB queries.

**Error Handling**: Domain errors use `AppError(message, statusCode)`. Generic errors → 500 `{ error: 'Internal Server Error' }`. Route handlers use try/catch + `next(error)`. No swallowed errors.

**Standards**: `const` default, no `var`. Descriptive names. No hardcoded secrets/magic numbers. No unused imports/variables. No `console.log` in production code.

**API Contract**: Response shapes stable. Status codes follow REST (200/201/204/400/404/500). Error format: `{ error: '<message>' }`. Breaking changes flagged.

**Security**: No secrets in code. Error responses non-revealing. Dependencies trusted and maintained.

**Tests**: Changed code has test updates. `npm test` passes, coverage >= 90%. No tests removed without justification.

## Workflow

1. List changed files, classify by layer.
2. Verify layer boundaries and DI patterns.
3. Check correctness, validation, error handling.
4. Check standards and contract stability.
5. Run `npm test`, confirm passing + coverage.
6. Report findings with file, line, severity, and fix.

## Severity

| Level | Meaning | Action |
|-------|---------|--------|
| Critical | Bug, security issue, data loss | Must fix |
| Major | Missing validation, broken contract | Should fix |
| Minor | Style, naming | Fix or acknowledge |
| Suggestion | Readability, performance | Consider |

## Completion Checklist

- [ ] Layer boundaries respected; DI used.
- [ ] Logic correct; edge cases handled; async/await proper.
- [ ] Inputs validated at service boundary; AppError with correct codes.
- [ ] No swallowed errors; safe error responses.
- [ ] `const` default; descriptive names; no secrets/unused code.
- [ ] Response shapes and status codes stable.
- [ ] `npm test` passes, coverage >= 90%.
- [ ] Root `README.md` updated if behavior changed.

```
