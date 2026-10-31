# AI Code Fixer – Database Schemas & Migrations

> **Development Status**: **PLANNED FOR PHASE 3**  
> *Do not execute database migrations until Phase 2 is completed.*

---

## Planned Architecture

The AI Code Fixer persistence tier utilizes PostgreSQL 16 for relational storage of:
- User accounts, organizations, and API credentials.
- Project repositories, tracked files, and language preferences.
- Immutable debugging audit logs, error categories, and verification latencies.
- Common Weakness Enumeration (CWE) classification and code quality metrics.

An initial PostgreSQL schema template is provided in `init.sql`.
