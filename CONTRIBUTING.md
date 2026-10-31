# Contributing to AI Code Fixer

Thank you for your interest in contributing to **AI Code Fixer**! We are building an enterprise-grade, multi-language developer debugging platform.

This guide outlines our development workflow, branch strategy, coding standards, and pull request procedures.

---

## 🗺️ 10-Phase Development Roadmap Status

AI Code Fixer follows a strict phased engineering plan. Contributions must align with the active phase:

- **Phase 1: Dashboard and UI Development** – **COMPLETED**
- **Phase 2: Frontend Functionality** – *Upcoming*
- **Phase 3: Backend Development** – *Planned*
- **Phase 4: Multi-language Error Detection** – *Planned*
- **Phase 5: AI Debugging Engine** – *Planned*
- **Phase 6: Code Execution and Validation** – *Planned*
- **Phase 7: Advanced AI Features** – *Planned*
- **Phase 8: Chrome Extension** – *Planned*
- **Phase 9: Integration and Testing** – *Planned*
- **Phase 10: Deployment and Final Release** – *Planned*

> [!IMPORTANT]
> Please do not submit PRs implementing future phase requirements until the corresponding phase is officially initiated.

---

## 🌿 Branch Naming Conventions

All branches should branch off `main` and follow standard prefixes:

- `feature/phase-X-feature-name` (e.g., `feature/phase-2-query-caching`)
- `fix/component-issue-description` (e.g., `fix/monaco-theme-toggle`)
- `docs/topic-update` (e.g., `docs/architecture-diagram-update`)
- `refactor/target-module` (e.g., `refactor/diff-viewer-rendering`)

---

## 📜 Commit Message Guidelines

We adhere to the [Conventional Commits specification](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short description>

[optional body explaining rationale]

[optional footer(s)]
```

### Allowed Types
- `feat`: A new feature or user-facing addition
- `fix`: A bug fix
- `docs`: Documentation updates only
- `style`: Changes that do not affect code semantics (formatting, white-space)
- `refactor`: Code changes that neither fix bugs nor add features
- `test`: Adding or correcting tests
- `chore`: Build process, dependencies, or toolchain changes

*Examples:*
- `feat(workspace): add keyboard shortcut for document formatting`
- `fix(theme): prevent hydration flicker on initial dark mode mount`
- `docs(roadmap): update Phase 1 completion milestone`

---

## 💻 Local Development Setup

### 1. Prerequisites
- **Node.js**: v20+ or v22+
- **npm**: v10+
- **Git**: v2.40+

### 2. Getting Started
```bash
# Clone your fork
git clone https://github.com/<YOUR_USERNAME>/AI-Code-Fixer.git
cd AI-Code-Fixer

# Install frontend dependencies
cd frontend
npm install

# Start development server
npm run dev
```

### 3. Verification Before Submitting PR
Before pushing your branch, ensure all verifications pass:
```bash
# Run type check and production build
npm run build
```

---

## 🔄 Pull Request Workflow

1. Fork the repository and create your feature branch from `main`.
2. Ensure no build errors or console warnings exist.
3. Commit with clear, descriptive commit messages.
4. Push to your fork and submit a Pull Request to the upstream `main` branch.
5. Reference any related issues in the PR description (e.g., `Closes #12`).
6. Ensure the GitHub Actions CI checks pass.
7. A maintainer will review your submission.

---

## 🔒 Security & Secrets

- **NEVER** commit live API keys, tokens, or credentials to Git.
- Always use `.env.example` as a template and configure local values in `.env` (which is git-ignored).
- If you discover a security vulnerability, please report it privately via GitHub Security Advisories rather than opening a public issue.
