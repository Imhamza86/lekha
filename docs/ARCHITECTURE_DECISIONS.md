# Lekha — Architecture Principles and Decision Register

**Document ID:** LEKHA-ADR-INDEX-001  
**Version:** 1.0  
**Status:** Initial principles; stack decisions pending  
**Date:** 2026-12-01

---

## 1. Purpose

This document records architecture principles and decisions that affect the long-term structure of Lekha. It deliberately does not select a framework, database, hosting provider or AI vendor before the requirements and constraints have been evaluated.

Material technical decisions should be recorded as individual Architecture Decision Records (ADRs).

## 2. Confirmed product-level constraints

- Delivery order is web → Android → Windows → macOS.
- The first complete product is a responsive web application.
- All clients share one authoritative backend, identity system, API contracts and business rules.
- The product should work well on mobile and desktop.
- The current prototype will be evolved, not discarded without review.
- Product quality and reliability take priority over speed or feature count.
- Real financial records require server-side validation and persistent storage.
- Business data must be isolated between businesses.
- AI must not bypass application permissions or financial validation.
- Voice input must have a manual fallback.
- Secrets must never be committed to the repository or shipped in client-side code.

## 3. Architecture principles

### 3.1 Clear boundaries
Separate presentation, application workflows, domain rules and infrastructure integrations. UI components must not become the authoritative location for financial calculations.

### 3.2 Server authority
The server is authoritative for identity, permissions, transaction validation, persistence and financial calculations.

### 3.3 Business isolation
Every business-owned resource must be scoped to a business. Access must be enforced by the backend and, where supported, reinforced by database-level controls.

### 3.4 Data integrity
Use exact monetary representation, database constraints, atomic writes, duplicate-request protection and traceable correction workflows.

### 3.5 Provider independence
Speech and AI providers should sit behind application interfaces so providers can be changed without rewriting bookkeeping domain logic.

### 3.6 Graceful degradation
If speech or AI is unavailable, manual bookkeeping must continue to work. Provider failures must not corrupt or block access to saved records.

### 3.7 Observability without data leakage
Record operational events and errors while avoiding unnecessary logging of customer names, transaction details, credentials, audio or other sensitive data.

### 3.8 Evolvability
Prefer modular boundaries and documented contracts over premature microservices. Begin with the simplest architecture that safely meets the product requirements.

## 4. Proposed logical architecture

The following is a conceptual target, not a claim about the current repository.

1. **Web client**
   - Responsive interface.
   - Forms and voice capture.
   - Review and confirmation.
   - Accessible navigation and feedback.

2. **Application/API layer**
   - Authentication and session handling.
   - Business access checks.
   - Request validation.
   - Use-case orchestration.
   - Rate limiting and error responses.

3. **Domain layer**
   - Transactions.
   - Customers and credit balances.
   - Reporting calculations.
   - Business rules.
   - Audit events.

4. **Persistence layer**
   - Relational data storage.
   - Migrations.
   - Constraints and indexes.
   - Backup and recovery.

5. **AI and speech adapters**
   - Speech-to-text provider adapter.
   - Transaction interpretation service.
   - AI question-answer orchestration.
   - Tool permissions and structured outputs.
   - Provider timeout and failure handling.

6. **Operations**
   - Hosting.
   - Secrets/configuration.
   - Logging and monitoring.
   - CI/CD.
   - Backups and recovery.

## 5. Data flow boundaries

### Transaction write
Web client → authenticated API → business access check → schema validation → domain rules → database transaction → audit event → response → UI refresh.

### Voice-assisted transaction
Microphone → speech recognition → transcript → interpretation → missing-field clarification → user review → authenticated transaction write.

Speech transcription and AI interpretation are untrusted inputs. They never write directly to the database.

### AI question
User question → authenticated API → business-scoped data retrieval/calculation → constrained AI response generation where appropriate → response with grounded values and limitations.

The AI model must not be the source of truth for balances or totals.

## 6. Architecture decisions to make

| ADR | Decision | Options to evaluate | Required evidence |
|---|---|---|---|
| ADR-001 | Frontend framework and application structure | Modular vanilla JS, React, Next.js or another suitable option | UX complexity, mobile performance, maintainability, hosting |
| ADR-002 | Backend framework/runtime | Node.js framework or alternative | API needs, developer familiarity, security, deployment |
| ADR-003 | Database | Managed PostgreSQL or another relational database | Relations, transactions, backups, cost, access control |
| ADR-004 | Authentication | Managed identity provider or self-managed auth | Security, account recovery, cost, integration |
| ADR-005 | Hosting and environments | Managed app platform, cloud provider or equivalent | India latency, reliability, pricing, deployment workflow |
| ADR-006 | Speech recognition | Browser API, cloud speech service or hybrid | Language quality, device support, privacy, cost |
| ADR-007 | AI provider and model | Hosted model provider or alternative | Quality, structured output, data policy, latency, cost |
| ADR-008 | File and backup storage | Managed object storage or database export | Encryption, retention, access and recovery |
| ADR-009 | Monitoring | Managed observability or self-hosted tools | Privacy, alerting, cost and operational complexity |
| ADR-010 | Offline support | No offline support initially or queued offline writes | User research, conflict handling, sync complexity |

No option should be selected solely because it is popular or appears advanced.

## 7. Security architecture requirements

- Authenticate every protected request.
- Authorise every business-owned resource access.
- Never trust a business ID supplied by the browser without membership verification.
- Validate input at the server boundary.
- Keep secrets in server-side environment configuration.
- Use secure session/cookie practices appropriate to the chosen auth model.
- Protect against common web vulnerabilities.
- Apply rate limits to authentication, AI and write operations.
- Define data retention and deletion.
- Test backup restoration.
- Maintain a documented incident and credential-rotation procedure.

## 8. Engineering quality requirements

- Automated unit tests for domain rules.
- Integration tests for API and database behaviour.
- End-to-end tests for critical user journeys.
- Linting and formatting.
- Dependency review and vulnerability monitoring.
- Database migration review.
- Pull request review for material changes.
- Separate development, staging and production configuration.
- Reproducible deployment process.
- Documented rollback procedure.

## 9. Architecture Decision Record template

Each future ADR should use:

### ADR-XXX — Decision title
- **Status:** Proposed / Accepted / Superseded
- **Date:**
- **Context:** What problem are we solving?
- **Requirements:** Which PRD requirements matter?
- **Options considered:** What alternatives were evaluated?
- **Decision:** What are we choosing?
- **Rationale:** Why is this the best fit?
- **Consequences:** What trade-offs or risks follow?
- **Validation:** What test or evidence will confirm the decision?
- **Review trigger:** What would make us revisit it?

## 10. Proposed ADRs and supporting evaluation\n\n- [Technology Stack Evaluation](TECH_STACK_EVALUATION.md) compares the leading framework, database, hosting and provider options, including current public pricing caveats.\n- [ADR-0001 — Modular Monolith and Web-First Platform](adr/0001-modular-monolith-and-platform.md) records the proposed direction. It remains proposed until the proof-of-architecture and budget gates pass.
- [ADR-0002 — Multi-Platform Client Delivery Strategy](adr/0002-multi-platform-client-strategy.md) records the proposed web → Android → Windows → macOS sequence and shared-backend boundary.\n\n## 11. Current architecture status

The current prototype remains a browser-local single-page application served as static files by a small Node HTTP server. It does not implement the target architecture above.

The next step is to evaluate technology choices against the approved PRD, device requirements, budget, available developer capacity and privacy constraints.

---

**Architecture owner:** Lekha project  
**Next review:** After the product requirements and core user journeys are approved.
