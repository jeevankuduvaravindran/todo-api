# Feature Validation Checklist

## Code Changes

- Feature change is minimal and scoped.
- Endpoint contracts are explicit (status + JSON payload).
- Existing behavior is preserved unless intentionally changed.

## Tests

- New/changed logic has unit tests.
- Tests cover success path and important edge/failure cases.
- Test names clearly describe behavior.

## Coverage

- `npm test` passes.
- Global coverage remains `>= 90%` for statements, branches, functions, and lines.

## Documentation

- Root `README.md` is updated for feature or behavior changes.
- No additional README files were created.
