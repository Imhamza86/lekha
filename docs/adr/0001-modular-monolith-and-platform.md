# ADR-0001 — Modular Monolith and Web-First Platform

- **Status:** Proposed
- **Date:** 2026-12-01
- **Decision owner:** Lekha project

## Context

Lekha is moving from a static browser-local prototype toward a dependable multi-business bookkeeping product. It needs a responsive web client, authenticated business workspaces, server-side transaction rules, relational persistence and replaceable AI/speech integrations.

The project is currently a small, student-led effort. Distributed services would add operational complexity before there is evidence that independent deployment or scaling is needed.

## Requirements

- Responsive web application first.
- Evolve the prototype rather than discard validated workflows.
- Quality and data integrity take priority over release speed.
- Server is authoritative for transactions and reports.
- Business data is isolated between tenants.
- Voice and AI providers can be replaced independently.
- Manual bookkeeping remains available if speech/AI services fail.

## Options considered

1. **Modular monolith:** one deployable application with explicit feature/domain/infrastructure modules.
2. **Separate frontend and backend:** React SPA plus independent API.
3. **Microservices:** independently deployed services for accounts, ledger, AI, speech and reports.

## Proposed decision

Adopt a **modular monolith** for the first production architecture. Use a responsive web platform and keep the domain layer independent of UI and provider integrations.

The leading implementation candidate is Next.js App Router with TypeScript, PostgreSQL and managed authentication/database services. The exact provider, hosting plan and budget remain open pending the technology evaluation and proof-of-architecture checks.

## Rationale

- One deployable application reduces operational burden.
- Explicit modules retain maintainability and testability.
- Route handlers provide a controlled server boundary.
- A relational database fits customer, business, transaction and audit relationships.
- Provider adapters prevent AI/speech choices from contaminating bookkeeping rules.
- The architecture can be split later if measured needs justify it.

## Consequences

Positive:
- Fewer moving parts for initial engineering.
- Easier local and CI testing.
- Clear separation between presentation, application, domain and infrastructure.

Trade-offs:
- Requires discipline to keep modules independent inside one codebase.
- Framework-specific conventions must not become domain rules.
- A single deployment means all modules share the same release lifecycle.

## Validation

Before acceptance:
- Prototype authentication and business membership.
- Test database row-level isolation for two businesses.
- Verify transaction writes are atomic and idempotent.
- Confirm unit/integration test strategy.
- Deploy to a non-production environment.
- Evaluate monthly operating cost and data region.

## Review trigger

Revisit if independent scaling, separate deployment cadence, external API consumers or operational isolation become real requirements.

---
This ADR is proposed, not an instruction to start a production deployment before its validation gate passes.
