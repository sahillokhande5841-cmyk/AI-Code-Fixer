# AI Code Fixer – Integration & End-to-End Tests

> **Development Status**: **PLANNED FOR PHASE 9**  
> *End-to-End automated testing suite across frontend, backend, and execution sandboxes.*

---

## Planned Architecture

The `tests/` directory will contain:
- **`tests/e2e/`**: Playwright browser tests covering landing page, login, workspace editor, AI diagnosis flow, and diff viewer.
- **`tests/integration/`**: API contract tests validating REST & WebSocket endpoints.
- **`tests/benchmarks/`**: k6 load test scripts and zero-regression accuracy benchmarks across 5,000+ known defect testcases.
