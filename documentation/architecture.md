# System Architecture Specification
## AI Code Fixer: Autonomous Developer Debugging Platform

---

## 1. High-Level Architecture Overview

AI Code Fixer is designed as a decoupled, microservices-oriented distributed platform optimized for low latency, zero-regression code generation, and secure execution isolation.

```mermaid
flowchart TD
    subgraph ClientLayer ["Client Layer (Phase 1 Completed & Phase 8 Planned)"]
        SPA["React 19 SPA (Vite + TS + Monaco)"]
        EXT["Chrome Extension (Manifest V3)"]
    end

    subgraph GatewayLayer ["API Gateway & Routing (Phase 3)"]
        APIGW["FastAPI / Node Gateway (REST + WebSockets)"]
        AUTH["OAuth2 / JWT Auth Engine"]
        RATE["Token Bucket Rate Limiter"]
    end

    subgraph CoreEngineLayer ["Core Analysis Engine (Phases 4, 5, 7)"]
        AST["Deterministic AST Parser & Symbol Table"]
        REASON["Context-Aware AI Repair Engine"]
        DIFF["Token-Level Diff Synthesizer"]
        REGRESS["Zero-Regression Assertion Engine"]
    end

    subgraph SandboxLayer ["Isolated Execution Sandbox (Phase 6)"]
        ORCH["Sandbox Orchestrator"]
        PY_BOX["Python 3.12 Runner"]
        TS_BOX["Node.js / TS Runner"]
        GO_BOX["Go 1.22 Runner"]
        CPP_BOX["C++20 (GCC) Runner"]
        JAVA_BOX["OpenJDK 21 Runner"]
    end

    subgraph StorageLayer ["Persistence Layer"]
        PG["PostgreSQL (Projects, History, CWE Audit)"]
        REDIS["Redis (AST Cache, Session Queues)"]
    end

    SPA -->|HTTPS / WSS| APIGW
    EXT -->|HTTPS| APIGW
    APIGW --> AUTH
    APIGW --> RATE
    APIGW --> AST
    AST --> REASON
    REASON --> DIFF
    DIFF --> ORCH
    ORCH --> PY_BOX
    ORCH --> TS_BOX
    ORCH --> GO_BOX
    ORCH --> CPP_BOX
    ORCH --> JAVA_BOX
    ORCH --> REGRESS
    REGRESS --> APIGW
    APIGW --> PG
    APIGW --> REDIS
```

---

## 2. Component Details

### 2.1 Frontend Single Page Application (Phase 1 – COMPLETED)
- **Framework**: React 19, TypeScript 5.x, Vite 8 bundler.
- **Styling**: Tailwind CSS with custom navy/charcoal dark tokens and light theme support.
- **Editor Engine**: `@monaco-editor/react` embedded for both single-buffer editing and side-by-side AST difference visualization.
- **Data Visualizations**: Recharts Area and Pie/Donut charts for live debugging volume and polyglot workload telemetry.
- **State Architecture**:
  - `ThemeContext`: Handles light/dark themes with persistent local storage.
  - `NotificationContext`: Dispatches non-blocking, auto-dismissing toast notifications.
  - `DebuggingContext`: Manages current code buffers, active language specifications, simulated AST parsing steps, sandbox terminal logs, and session synchronization.
- **Routing**: `react-router-dom` v7 with nested layout hierarchy and lazy view loading.

### 2.2 API Gateway & Backend Services (Phase 3 – PLANNED)
- High-performance asynchronous REST API powered by Python (FastAPI) or Node.js.
- Streaming WebSocket endpoints for real-time AST token analysis and incremental diff delivery.
- Redis-backed rate limiting and job queueing.

### 2.3 Multi-Language AST Analysis Engine (Phase 4 – PLANNED)
- Native language parsers generating unified Abstract Syntax Tree representations:
  - **Python**: `ast`, `libcst`
  - **TypeScript/JavaScript**: `@babel/parser`, `typescript` compiler API
  - **Go**: `go/parser`, `go/ast`
  - **Rust**: `syn`
  - **C++**: `clang` AST toolchain
  - **Java**: `javaparser`
- Validates symbol tables, type scopes, null dereferences, and boundary invariants before generating patch proposals.

### 2.4 Deterministic AI Debugging Engine (Phase 5 – PLANNED)
- Language-specific prompt orchestration combining AST context graphs with language runtime contracts.
- Enforces strict deterministic constraints: only lines directly causing the bug are modified; formatting, comments, and unrelated signatures are preserved.

### 2.5 Containerized Execution Sandbox (Phase 6 – PLANNED)
- Ephemeral Docker/gVisor containers run each code fix against pre-existing test suites.
- Strict isolation parameters:
  - Network access disabled (`--network none`).
  - Read-only root filesystem.
  - 256MB memory cap, 50% CPU quota, 5-second hard execution timeout.
  - Non-root user privileges with all Linux capabilities dropped.

### 2.6 Chrome Extension Architecture (Phase 8 – PLANNED)
- Manifest V3 architecture featuring service workers, content script DOM inspectors, and popup interface.
- Secure token-based handshake with the AI Code Fixer API Gateway.
- Detects console errors in browser DevTools and provides 1-click AST fix suggestions.

---

## 3. Security Architecture & Boundary Isolation

```
[Public Web / Dev Client]
         │ (TLS 1.3)
         ▼
[Reverse Proxy / Cloudflare]
         │ (mTLS / Internal VPC)
         ▼
[API Gateway] ── (JWT Auth & Scopes)
         │
         ├──► [PostgreSQL & Redis] (Private Subnet, Encrypted at Rest AES-256)
         │
         └──► [Sandbox Host Daemon]
                     │
                     ▼ (gVisor / seccomp / no-network)
              ┌───────────────────────────┐
              │ Ephemeral Runner Sandbox  │
              │ (Non-root, read-only FS) │
              └───────────────────────────┘
```
