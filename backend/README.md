# AI Code Fixer – Backend Service

> **Development Status**: **PLANNED FOR PHASE 3**  
> *Do not implement backend logic until Phase 2 is approved and completed.*

---

## Planned Architecture

The AI Code Fixer backend will be implemented in Phase 3 as an asynchronous, high-throughput microservice providing:
- REST API endpoints for user authentication, repository management, and telemetry.
- WebSocket streaming endpoints for real-time token-level AST analysis.
- Redis-backed rate limiting and job queue orchestration.
- PostgreSQL database interactions for persistent debugging history and zero-regression audits.

### Target Directory Layout (Phase 3)
```
backend/
├── src/
│   ├── api/          # Route controllers & endpoints
│   ├── core/         # Config, security, and logging
│   ├── models/       # Database schemas & ORM entities
│   ├── services/     # Business logic & orchestrators
│   └── websocket/    # Streaming AST diff handlers
├── tests/
├── Dockerfile
└── requirements.txt  # or package.json
```
