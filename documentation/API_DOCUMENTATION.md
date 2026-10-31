# API Documentation (Planned Phase 3 Specification)
## AI Code Fixer REST & WebSocket API v1

> **Status**: Design Specification for Phase 3 Backend Implementation.  
> **Base URL**: `https://api.aicodefixer.dev/api/v1` (or `http://localhost:8000/api/v1` locally)

---

## 1. Authentication & Security

All private endpoints require a Bearer token in the HTTP Authorization header:
```http
Authorization: Bearer <JWT_ACCESS_TOKEN>
```

### 1.1 `POST /auth/login`
Authenticates developer credentials and returns JWT access and refresh tokens.

**Request Payload:**
```json
{
  "email": "alex.vance@devstack.io",
  "password": "SecurePassword123!"
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": 86400,
    "user": {
      "id": "usr-10492",
      "fullName": "Alex Vance",
      "email": "alex.vance@devstack.io",
      "role": "Staff Software Engineer"
    }
  }
}
```

---

## 2. Code Analysis & Debugging Engine

### 2.1 `POST /sessions/analyze`
Submits a code buffer for deterministic Abstract Syntax Tree (AST) parsing and AI diagnosis.

**Request Payload:**
```json
{
  "language": "typescript",
  "sourceCode": "export function calculateTotal(items) { return items.reduce((acc, i) => acc + i.price, 0); }",
  "projectId": "proj-1",
  "fileName": "src/services/pricing.ts",
  "lineContext": 23
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "sessionId": "dbg-8901",
    "language": "TypeScript",
    "errorType": "TypeError",
    "errorCategory": "Type",
    "severity": "critical",
    "executionTime": "342ms",
    "fixAccuracy": 99.4,
    "summary": "Uncaught TypeError in calculateTotal when items array is undefined.",
    "location": {
      "file": "src/services/pricing.ts",
      "line": 23,
      "column": 17
    },
    "rootCause": "Direct property dereference on potentially undefined items array without guard checks.",
    "suggestedSolution": "Add Array.isArray check and null-coalescing default accumulator.",
    "aiExplanation": "Static AST analysis detected missing guard against undefined input parameter.",
    "originalCode": "...",
    "correctedCode": "...",
    "changes": [
      {
        "type": "modification",
        "line": 23,
        "description": "Added Array.isArray check and safe fallback."
      }
    ]
  }
}
```

---

## 3. Sandboxed Execution Engine (Phase 6)

### 3.1 `POST /sandbox/run`
Executes code in an unprivileged, isolated container environment and returns stdout, stderr, and exit codes.

**Request Payload:**
```json
{
  "language": "python",
  "code": "print('Sandbox test')",
  "timeoutSec": 5,
  "memoryLimitMb": 256
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "exitCode": 0,
    "stdout": "Sandbox test\n",
    "stderr": "",
    "executionDurationMs": 42,
    "memoryUsedMb": 18.4,
    "cpuPercent": 4.2
  }
}
```

---

## 4. Projects & Repository Management

### 4.1 `GET /projects`
Retrieves a paginated list of projects with bug and fix counters.

**Query Parameters:**
- `page` (integer, default: 1)
- `limit` (integer, default: 10)
- `language` (string, optional)
- `search` (string, optional)

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "projects": [
      {
        "id": "proj-1",
        "name": "E-Commerce Checkout Core",
        "language": "TypeScript",
        "errorCount": 1,
        "fixedCount": 28,
        "status": "active",
        "fileCount": 42,
        "lastModified": "2026-10-31T11:42:00Z"
      }
    ],
    "total": 8,
    "page": 1,
    "totalPages": 1
  }
}
```

---

## 5. WebSocket Real-Time Analysis Stream

### 5.1 `WSS /ws/v1/analysis/{session_id}`
Streaming WebSocket connection for progressive token-level AST feedback and live patch diff emission.

**Server-to-Client Messages:**
```json
{
  "type": "AST_PARSING_PROGRESS",
  "step": "Tokenizing symbol table...",
  "progressPercent": 25
}
```
```json
{
  "type": "DIAGNOSIS_COMPLETE",
  "sessionId": "dbg-8901",
  "errorType": "ZeroDivisionError",
  "patchReady": true
}
```
