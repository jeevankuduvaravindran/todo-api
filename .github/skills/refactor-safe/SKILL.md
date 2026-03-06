```skill
---
name: refactor-safe
description: Safely refactor code without regressions. Use when restructuring modules, extracting functions, renaming symbols, or improving organization while preserving behavior and coverage.
license: MIT
---

# Safe Refactoring

## Safety Rules

1. **Behavior preservation mandatory.** API responses, status codes, error payloads must not change unless explicitly declared and tested.
2. **Tests pass before and after.** Run `npm test` to establish baseline. Run again after every change.
3. **Coverage must not decrease.** Stay >= 90% globally.
4. **Incremental steps.** One structural change at a time; verify after each.
5. **No mixed refactor + feature.** Keep refactoring separate from new functionality.

## Boundaries to Preserve

- `routes/` → HTTP only (req/res/next) | `services/` → Business logic, validation | `repositories/` → MongoDB operations
- DI pattern: `createApp(service)`, `new TodoService(repo)`, `new TodoRepository(collection)` — never replace with hard-wired `require()`.
- `mapTodo` output shape: `{ id, title, completed, createdAt, updatedAt }`.

## Workflow

1. Baseline: `npm test` — all green, coverage >= 90%.
2. Scope: list affected files/functions.
3. Execute one change → run tests → confirm green. Repeat.
4. Update all `require()` paths for moved/renamed modules.
5. Update test file names/imports if source files renamed.
6. Final: `npm test` one last time.

## Anti-Patterns

- Big-bang changes without intermediate verification.
- Renaming exports without updating all consumers.
- Breaking layer boundaries or DI patterns.
- Deleting/disabling tests during refactor.
- Sneaking features into a refactoring change.

## Completion Checklist

- [ ] `npm test` passes; coverage >= 90%.
- [ ] API responses and status codes unchanged.
- [ ] Layer boundaries and DI preserved.
- [ ] All import paths updated.
- [ ] No tests deleted without justification.
- [ ] No `console.log` left in source.
- [ ] Smoke check: `node -e "require('./src/app')"` succeeds.
- [ ] Root `README.md` updated if structure changed.

```
