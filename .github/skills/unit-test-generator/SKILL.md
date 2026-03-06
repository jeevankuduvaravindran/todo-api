```skill
---
name: unit-test-generator
description: Generate unit tests for new or changed code. Use when adding tests, closing coverage gaps, or validating behavior for routes, services, repositories, and utilities.
license: MIT
---

# Unit Test Generator

Stack: Jest 29+ with Supertest 7+. Tests in `tests/<module>.test.js`. Coverage >= 90% (statements, branches, functions, lines). Run: `npm test`.

## Mocking Strategy by Layer

- **App/Route** (`app.test.js`): `createApp(mockService)` with all service methods as `jest.fn()`. Use Supertest for HTTP assertions. Test success, AppError, generic Error, and 404 unknown-route.
- **Service** (`todoService.test.js`): `new TodoService(mockRepo)` with repo methods as `jest.fn()`. Test validation (→ AppError), mapping (`_id.toString()` → `id`), not-found (null → 404).
- **Repository** (`todoRepository.test.js`): `new TodoRepository(mockCollection)` with collection methods as `jest.fn()`. Mock chained calls (`find().sort().toArray()`). Assert query arguments.
- **Utils/Config**: Test directly. Mock `process.env` when needed.

## Rules

- AAA structure (Arrange-Act-Assert). Fresh `beforeEach` with clean mocks.
- Descriptive names: `should <outcome> when <condition>`.
- Test behavior, not implementation. No real DB/network/filesystem.
- Cover: happy path, missing/invalid inputs, empty/null results, thrown errors, edge cases.
- Bug fixes require a regression test. No test inflation.
- Reference existing test files in `tests/` for patterns and data shapes.

## Workflow

1. Identify changed/untested source files and their layer.
2. Write tests for success, failure, validation, and edge paths.
3. Run `npm test` — all green, coverage >= 90%.
4. Review `coverage/lcov-report/` for gaps and iterate.

## Completion Checklist

- [ ] AAA pattern and descriptive names used.
- [ ] `beforeEach` resets mocks; no shared mutable state.
- [ ] Only layer boundaries mocked; mock shapes match real data (`_id`, `toString()`, ISO dates).
- [ ] Happy path, validation failures, not-found, internal errors, edge cases covered.
- [ ] Bug fixes include regression test.
- [ ] `npm test` passes, coverage >= 90% globally.
- [ ] No `console.log` or debug output in test files.

```
