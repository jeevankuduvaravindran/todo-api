# Docker Optimization Checklist

## Build Efficiency

- Multi-stage build remains clear and intentional.
- Build cache usage is optimized by instruction order.
- `.dockerignore` excludes unnecessary files.

## Runtime Image

- Runtime image contains only required artifacts.
- Image uses non-root user where possible.
- No unnecessary packages/tools in production layers.

## Reliability

- Healthcheck remains aligned with application behavior.
- Ports and entry command are correct.
- `docker compose config` validates successfully when compose is changed.

## Validation

- Containerized unit tests still pass when Docker/test stages are modified.

## Documentation

- Root `README.md` updated for Docker workflow changes.
