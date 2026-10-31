# AI Code Fixer

<div align="center">

![AI Code Fixer Banner](https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80)

### Autonomous Multi-Language Developer Debugging & Code Repair Platform

[![CI - Frontend Build](https://img.shields.io/badge/CI-Passing-10b981?style=for-the-badge&logo=githubactions&logoColor=white)](.github/workflows/frontend-ci.yml)
[![Phase 1 Complete](https://img.shields.io/badge/Roadmap-Phase%201%20Completed-3b82f6?style=for-the-badge)](documentation/DEVELOPMENT_ROADMAP.md)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React 19](https://img.shields.io/badge/React-19.3-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Monaco Editor](https://img.shields.io/badge/Monaco%20Editor-Integrated-7c3aed?style=for-the-badge&logo=visualstudiocode&logoColor=white)](https://microsoft.github.io/monaco-editor/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg?style=for-the-badge)](LICENSE)

*An enterprise-grade, year-long engineering initiative delivering deterministic AST analysis, automated bug repair, zero-regression test validation, and Chrome Extension triage.*

---

[Explore Features](#-key-features) •
[System Architecture](#-system-architecture) •
[Supported Languages](#-supported-programming-languages) •
[Quick Start](#-quick-start--installation) •
[10-Phase Roadmap](#-10-phase-development-roadmap) •
[Documentation](#-documentation)

</div>

---

## 📖 Executive Summary & Objectives

**AI Code Fixer** is an industry-level developer debugging platform engineered to diagnose, explain, and autonomously resolve software errors across multiple programming languages. Unlike generic chat-based LLM assistants that hallucinate non-existent methods and introduce subtle signature regressions, AI Code Fixer correlates static **Abstract Syntax Tree (AST)** grammar models with compiler symbol definitions to generate deterministic, verified patches.

### Core Objectives
1. **Eliminate Debugging Latency**: Reduce mean time to detect and remediate bugs from hours to sub-second responses.
2. **Deterministic Patches**: Guarantee that code fixes strictly preserve existing codebase conventions, comments, and unaffected logic.
3. **Zero-Regression Verification**: Validate patches against unit test assertions in isolated execution sandboxes before suggesting them to developers.
4. **Developer-First SaaS Experience**: Provide a polished, dark/light themed SaaS interface featuring Monaco Editor, side-by-side diff viewers, and telemetric analytics.

---

## ⚠️ Problem Statement & Proposed Solution

```
┌────────────────────────────────────────┐       ┌────────────────────────────────────────┐
│           THE PROBLEM                  │       │          OUR SOLUTION                  │
├────────────────────────────────────────┤       ├────────────────────────────────────────┤
│ • Developers spend 40% of time fixing  │  ───► │ • Sub-second compiler AST diagnosis    │
│   elusive runtime & type defects.      │       │   with exact line & column coordinates │
│ • Generic LLMs hallucinate code &      │  ───► │ • Deterministic token-level patches    │
│   break existing API contracts.        │       │   preserving syntax tree invariants    │
│ • Patches are deployed untested,       │  ───► │ • Isolated container sandbox execution │
│   causing secondary regressions.       │       │   verifying patches before apply       │
│ • Lack of granular explanation of why  │  ───► │ • Side-by-side Monaco diff viewer with │
│   specific code tokens were altered.   │       │   granular per-change justifications   │
└────────────────────────────────────────┘       └────────────────────────────────────────┘
```

---

## ✨ Key Features

> [!NOTE]
> **Phase Status Notice**: In accordance with the 10-phase engineering roadmap, **Phase 1 (Dashboard and Complete UI Development) is COMPLETED**. Backend API services, automated AI engines, and sandboxed code execution are documented as planned roadmap phases.

### 🟢 Completed Features (Phase 1)
- **Professional Developer Dashboard**:
  - Deep charcoal/navy theme (`#0a0e17`) with electric blue and subtle violet accents.
  - Dark and Light theme switcher with persistent local storage.
  - Collapsible desktop sidebar and mobile-responsive drawer navigation.
  - 4 core KPI cards: Total Debugging Sessions, Errors Detected, Errors Fixed, and Validation Success Rate.
  - Recharts daily activity area chart and polyglot language workload donut chart.
  - Recent projects and live debugging activity feeds.
  - Global search bar and action shortcuts.
- **Monaco Code Workspace**:
  - Full `@monaco-editor/react` integration synchronized with active UI theme.
  - Polyglot language selector (TypeScript, Python, JavaScript, Go, Rust, Java, C++).
  - Quick-start "Load Buggy Sample" button with genuine compiler errors.
  - File upload, format document, clear editor, and simulated sandbox runtime terminal.
  - Animated multi-step AST parsing analysis flow.
- **AI Debugger & Diagnosis**:
  - Error Summary Card detailing error type, category, severity, file location, and latency.
  - Identified Root Cause Card providing compiler-level rationale.
  - Suggested Solution Card with step-by-step remediation instructions.
  - AI Deep Explanation Card with AST reasoning.
  - Syntax-highlighted Corrected Code Panel with 1-click clipboard copy, diff jump, and workspace patch application.
- **Code Comparison & Diff Engine**:
  - Monaco Diff Editor supporting side-by-side and inline visual comparisons.
  - Highlighted token modifications (+Additions, -Deletions, ~Modifications).
  - Explanation of code modifications breakdown cards.
- **Project Management**:
  - Repository cards with language badges, health counters, and tags.
  - Live search and multi-criteria filtering by language and status.
  - "Create Project" modal dialog.
- **Debugging History & Audit Log**:
  - Complete history table with search and multi-filtering (language, category, status).
  - Direct 1-click "Diagnose" and "Compare Diff" shortcuts.
- **Telemetry & Analytics**:
  - Error classification bar chart mapped to CWE categories.
  - Language fix efficiency progress indicators.
  - ISO/IEC 25010 code quality benchmarks.
- **Platform Settings**:
  - Tabbed settings for Profile, Theme & Appearance, Monaco Editor Preferences, Notifications, and API Tokens.
- **Landing Page**:
  - Modern SaaS landing page with interactive hero code preview, features grid, language matrix, workflow explanation, and conversion CTAs.
- **Authentication Pages**:
  - Login and Registration interfaces with remember-me and password reset modal.

### 🟡 Planned Features (Phases 2 – 10)
- Client-side WebAssembly AST syntax tokenizers and multi-file tabs (Phase 2).
- Asynchronous REST & WebSocket API Gateway with PostgreSQL and Redis (Phase 3).
- Multi-language AST static parsers (`libcst`, `@babel/parser`, `go/ast`, `syn`, `clang`) (Phase 4).
- Deterministic AI code repair engine (Phase 5).
- Isolated container execution sandbox with resource quotas (Phase 6).
- Multi-file dependency graph resolution and automated unit test synthesis (Phase 7).
- Manifest V3 Chrome Extension for DevTools and GitHub/GitLab triage (Phase 8).
- End-to-end integration test suite and k6 load benchmarks (Phase 9).
- Kubernetes Helm chart deployment and CI/CD releases (Phase 10).

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend (Phase 1 Completed)** | React 19, TypeScript 5.4, Vite 8, Tailwind CSS 3.4, Monaco Editor, Recharts, Lucide React, React Router v7 |
| **Backend Gateway (Phase 3 Planned)** | Python (FastAPI) or Node.js (Express), WebSockets, Pydantic, Redis |
| **Database & Cache (Phase 3 Planned)** | PostgreSQL 16, Redis 7 |
| **Compilers & Parsers (Phase 4 Planned)**| `libcst`, `flake8`, `@babel/parser`, `go/parser`, `syn`, `clang-tools`, `javaparser` |
| **AI Debugging (Phase 5 Planned)** | Context-aware AST prompt graph orchestrator, OpenAI / Anthropic / Gemini / Ollama API adapters |
| **Sandbox Execution (Phase 6 Planned)**| Ephemeral Docker / gVisor unprivileged containers, Linux cgroups v2, seccomp |
| **Browser Extension (Phase 8 Planned)**| Chrome Manifest V3, Service Workers, Content Script DOM injectors |
| **Testing & CI/CD** | GitHub Actions, Vitest, Playwright, Docker Compose |

---

## 🏛️ System Architecture

```mermaid
flowchart TD
    subgraph Client ["Client Layer (Phase 1 Completed & Phase 8 Planned)"]
        SPA["React 19 SPA (Monaco + Tailwind)"]
        EXT["Chrome Extension (Manifest V3)"]
    end

    subgraph Gateway ["API Gateway (Phase 3 Planned)"]
        APIGW["FastAPI / Node.js REST & WS Gateway"]
        AUTH["JWT / OAuth2 Auth Engine"]
    end

    subgraph Core ["Analysis & AI Engine (Phases 4, 5, 7 Planned)"]
        AST["Deterministic AST Parser & Symbol Table"]
        REASON["Context-Aware AI Repair Engine"]
        DIFF["Token-Level Diff Synthesizer"]
    end

    subgraph Sandbox ["Execution Sandbox (Phase 6 Planned)"]
        ORCH["Sandbox Orchestrator (gVisor / Docker)"]
        RUNNERS["Polyglot Runners: Python • TS • Go • Rust • Java • C++"]
        REGRESS["Zero-Regression Assertion Suite"]
    end

    subgraph Storage ["Persistence"]
        PG[("PostgreSQL 16")]
        REDIS[("Redis 7 Cache & Queue")]
    end

    SPA -->|HTTPS / WSS| APIGW
    EXT -->|HTTPS| APIGW
    APIGW --> AUTH
    APIGW --> AST
    AST --> REASON
    REASON --> DIFF
    DIFF --> ORCH
    ORCH --> RUNNERS
    RUNNERS --> REGRESS
    REGRESS --> APIGW
    APIGW --> PG
    APIGW --> REDIS
```

---

## 🔄 Project Workflow

```
1. Input Code ────► 2. AST Parsing ────► 3. Root Cause ────► 4. Fix Synthesis ────► 5. Diff Review & Apply
   Paste or upload     Tokenize syntax     Identify exact      Generate minimal        Inspect Monaco diff,
   source code in      tree & symbol       line & invalid      idiomatic patch with    review explanations,
   Monaco Editor       table               contract            0 semantic drift        and apply with 1 click
```

---

## 🌐 Supported Programming Languages

| Language | Extension | Compiler / Engine | AST Grammar Parser | Support Level |
| :--- | :---: | :--- | :--- | :---: |
| **TypeScript** | `.ts`, `.tsx` | TypeScript 5.4 / Node 22 | `@babel/parser` & TS Compiler API | **Tier 1** |
| **Python** | `.py` | Python 3.12 (CPython) | `ast` & `libcst` | **Tier 1** |
| **JavaScript** | `.js`, `.mjs` | ECMAScript 2024 (V8) | `@babel/parser` | **Tier 1** |
| **Go** | `.go` | Go 1.22 | `go/parser` & `go/ast` | **Tier 1** |
| **Rust** | `.rs` | Rustc 1.77 (LLVM) | `syn` AST crate | **Tier 2** |
| **Java** | `.java` | OpenJDK 21 (LTS) | `javaparser` | **Tier 2** |
| **C++** | `.cpp`, `.hpp`| GCC 14 / Clang 18 (C++20) | `libclang` AST parser | **Tier 2** |

---

## 📁 Repository Directory Structure

```
AI-Code-Fixer/
├── frontend/                     # Phase 1 COMPLETED (React, TypeScript, Vite, Tailwind, Monaco)
│   ├── src/
│   │   ├── components/           # Common, Dashboard, Debugger, Editor, and Landing components
│   │   ├── context/              # Theme, Notification, and Debugging providers
│   │   ├── data/                 # Separated mock datasets (languages, sessions, projects, analytics)
│   │   ├── layouts/              # DashboardLayout, Sidebar, and Header
│   │   ├── pages/                # All 11 platform pages
│   │   ├── routes/               # React Router configuration
│   │   ├── types/                # TypeScript interface definitions
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── public/                   # Favicons and SVG icons
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── README.md
│
├── backend/                      # Phase 3 Planned (REST & WebSocket API Gateway)
│   └── README.md
│
├── chrome-extension/             # Phase 8 Planned (Manifest V3 Browser Extension)
│   └── README.md
│
├── sandbox/                      # Phase 6 Planned (Isolated Multi-Language Runners)
│   ├── python/                   # Python runner environment
│   ├── java/                     # Java runner environment
│   ├── cpp/                      # C++ runner environment
│   ├── javascript/               # JavaScript/TypeScript runner environment
│   └── README.md
│
├── database/                     # Phase 3 Planned (PostgreSQL schemas & init scripts)
│   ├── init.sql
│   └── README.md
│
├── documentation/                # Complete Architectural & Requirement Specifications
│   ├── SRS.md                    # Software Requirements Specification
│   ├── architecture.md           # System Architecture & Component Design
│   ├── API_DOCUMENTATION.md      # REST & WebSocket API v1 Contract
│   └── DEVELOPMENT_ROADMAP.md    # 10-Phase Milestone & Progress Guide
│
├── tests/                        # Phase 9 Planned (E2E, Integration, Load Benchmarks)
│   └── README.md
│
├── .github/                      # GitHub Automation & Community Standards
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md         # Structured bug report template
│   │   └── feature_request.md    # Feature suggestion template
│   └── workflows/
│       └── frontend-ci.yml       # GitHub Actions CI workflow for build verification
│
├── .env.example                  # Environment template with safe placeholders
├── .gitignore                    # Comprehensive ignore rules
├── CONTRIBUTING.md               # Contribution workflow and conventional commits
├── docker-compose.yml            # Multi-service container specification
├── LICENSE                       # MIT License
└── README.md                     # Root project documentation (this file)
```

---

## 🚀 Quick Start & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v20.x or v22.x LTS recommended)
- [npm](https://www.npmjs.com/) (v10+)
- [Git](https://git-scm.com/)

### 1. Clone the Repository
```bash
git clone https://github.com/sahillokhande5841-cmyk/AI-Code-Fixer.git
cd AI-Code-Fixer
```

### 2. Configure Environment
```bash
cp .env.example .env
```
*(All variables in `.env.example` are pre-configured with safe local development defaults).*

### 3. Install Frontend Dependencies & Run
```bash
cd frontend
npm install
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser to launch the AI Code Fixer dashboard.

### 4. Build Production Bundle
```bash
npm run build
```

---

## 🗺️ 10-Phase Development Roadmap

```
[Phase 1] ──► [Phase 2] ──► [Phase 3] ──► [Phase 4] ──► [Phase 5]
  UI/UX         Frontend      Backend       AST Error     AI Debug
 Dashboard    Interactivity  REST & WS     Detection      Engine
COMPLETED       PLANNED       PLANNED       PLANNED       PLANNED
    │
    ▼
[Phase 6] ──► [Phase 7] ──► [Phase 8] ──► [Phase 9] ──► [Phase 10]
 Sandbox      Advanced AI     Chrome      Integration   Production
Execution       Features     Extension     & Testing    Deployment
 PLANNED        PLANNED       PLANNED       PLANNED       PLANNED
```

- **Phase 1: Dashboard and Complete UI Development** – **COMPLETED**
- **Phase 2: Frontend Functionality** – *Planned*
- **Phase 3: Backend Development** – *Planned*
- **Phase 4: Multi-Language Error Detection** – *Planned*
- **Phase 5: AI Debugging Engine** – *Planned*
- **Phase 6: Code Execution and Validation** – *Planned*
- **Phase 7: Advanced AI Features** – *Planned*
- **Phase 8: Chrome Extension** – *Planned*
- **Phase 9: Integration and Testing** – *Planned*
- **Phase 10: Deployment and Final Release** – *Planned*

*For complete milestones, deliverables, and acceptance criteria for all phases, refer to [`documentation/DEVELOPMENT_ROADMAP.md`](documentation/DEVELOPMENT_ROADMAP.md).*

---

## 🔮 Future Scope

- **IDE Plugin Ecosystem**: Official extensions for VS Code, JetBrains IDEs (IntelliJ, PyCharm, CLion), and Neovim.
- **Enterprise Self-Hosted Deployments**: Air-gapped on-premise deployments utilizing local open-weight LLMs (DeepSeek-Coder, CodeLlama) via Ollama/vLLM.
- **Automated Pull Request Remediation**: GitHub App bot that automatically comments with verified diffs on failing CI runs.
- **Zero-Day Vulnerability Scanning**: Integration with NIST NVD and GitHub Advisory Database to detect and patch CVEs in real-time.

---

## 🔒 Security Considerations

1. **Zero Secret Exposure**: No actual API keys, credentials, or production tokens are ever stored in version control.
2. **Execution Isolation**: Code executed in the planned sandbox runner executes in unprivileged containers with dropped capabilities, read-only filesystems, and strict CPU/memory limits.
3. **Data Privacy**: Source code analyzed is treated ephemerally; no user code is utilized for third-party public model training.

---

## 🤝 Contribution Guidelines

We welcome community contributions! Please review our [**Contributing Guide**](CONTRIBUTING.md) for details regarding:
- Branch naming conventions (`feature/`, `fix/`, `docs/`)
- Conventional Commit message formats
- Pull request review and CI verification workflows

---

## 📄 License

This project is licensed under the terms of the **MIT License**.  
See the [`LICENSE`](LICENSE) file for complete terms and copyright notices.

Copyright © 2026 Sahil Lokhande. All rights reserved.
