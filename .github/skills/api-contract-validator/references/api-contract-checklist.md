# API Contract Checklist

## Endpoint Behavior

- Status code is explicit for success and failure.
- JSON response shape is explicit and stable.
- Unknown-route behavior remains intentional and tested.

## Compatibility

- Existing clients are not broken unintentionally.
- Breaking changes are explicitly called out and documented.

## Test Coverage

- Contract assertions are added/updated in tests.
- `npm test` passes with required coverage thresholds.

## Documentation

- Root `README.md` is updated when externally visible API behavior changes.
