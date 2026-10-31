# AI Code Fixer – Execution Sandbox

> **Development Status**: **PLANNED FOR PHASE 6**  
> *Do not execute code in sandbox until Phase 5 is completed and verified.*

---

## Planned Architecture

The AI Code Fixer Sandbox provides isolated execution environments for multi-language validation:
- **`sandbox/python/`**: Python 3.12 runner with pytest test-runner integration.
- **`sandbox/javascript/`**: Node.js 22 & TypeScript runner with Vitest assertion suite.
- **`sandbox/java/`**: OpenJDK 21 runner with JUnit 5 test harness.
- **`sandbox/cpp/`**: GCC 14 / Clang runner with Catch2 / GTest framework.

### Security Guarantees
- No network access permitted inside execution containers.
- Maximum RAM: 256MB.
- Maximum CPU: 50%.
- Execution hard timeout: 5 seconds.
- Dropped all Linux capabilities with `no-new-privileges`.
