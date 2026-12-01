# Lekha — Product Development Roadmap

**Document ID:** LEKHA-ROADMAP-001  
**Version:** 1.0  
**Status:** Initial sequence; dates intentionally unset  
**Date:** 2026-12-01

---

## 1. Roadmap principles

Lekha will evolve from the current prototype into a dependable web product. The roadmap is ordered by risk reduction and user value, not by visual excitement or feature count.

- Audit before refactoring.
- Validate workflows before committing to architecture.
- Establish security and data integrity before onboarding real financial records.
- Build a small complete workflow before expanding the feature set.
- Release only what can be tested and supported.
- Keep voice and AI subordinate to reliable financial records.

No calendar dates or delivery promises are assigned until scope, available development capacity and technical choices are confirmed.

## 2. Current baseline

The current application is a static, browser-local prototype. It demonstrates dashboard, ledger, customer credit, reports, voice input, simple phrase parsing, deterministic Q&A, CSV export and JSON backup.

It does not yet have user accounts, a persistent server database, cloud synchronisation, business-level access control or a general-purpose AI assistant.

## 3. Milestones

### M0 — Baseline audit and product definition
**Goal:** Understand the existing implementation and agree what the first real product must do.

Work:
- Complete source and workflow audit.
- Run existing tests and record results.
- Verify local run and Docker build.
- Review current screens and transaction flows.
- Document data model and limitations.
- Approve MVP scope and open questions.

Exit criteria:
- Audit findings prioritised.
- Requirements reviewed.
- Reuse/replace decisions recorded.
- No unknown P0 issue is ignored.

### M1 — UX and design foundation
**Goal:** Define a coherent, accessible mobile-first experience before implementing the new application structure.

Work:
- Merchant user journeys.
- Navigation and information architecture.
- Screen inventory.
- Wireframes for core workflows.
- Design tokens and component rules.
- Responsive and accessibility specifications.
- Prototype usability review.

Exit criteria:
- Core workflows can be followed without explanation.
- Mobile and desktop layouts are specified.
- Empty, loading, success and error states are designed.
- Design decisions are documented.

### M2 — Engineering foundation
**Goal:** Establish the secure application platform.

Work:
- Select frontend and backend technologies.
- Select hosting and database based on constraints.
- Set up environments and configuration.
- Implement authentication.
- Implement business workspace and tenant isolation.
- Establish API conventions.
- Add migrations and automated CI.
- Add structured error handling and observability.

Exit criteria:
- Authenticated user can access only authorised business data.
- CI runs required checks.
- Secrets are not present in source or browser bundles.
- Database backup and migration strategy is documented.

### M3 — Dependable bookkeeping core
**Goal:** Make core records trustworthy before advanced AI.

Work:
- Customer records.
- Sales and expense transactions.
- Credit and repayment entries.
- Ledger search and filters.
- Edit/correction history.
- Dashboard totals.
- Date-filtered reports.
- CSV export and safe backup/export.

Exit criteria:
- Financial totals reconcile with known test cases.
- Duplicate writes are prevented.
- Corrections are traceable.
- Mobile core flows pass usability tests.

### M4 — Voice and AI assistance
**Goal:** Add natural-language convenience without weakening data integrity.

Work:
- Speech provider evaluation.
- Hindi, Marathi and English test corpus.
- Voice capture states and fallback.
- Single transaction interpretation pipeline.
- Clarification and review flow.
- Read-only AI business queries.
- Grounded numeric answers and source references.
- Cost, latency, privacy and provider-failure handling.

Exit criteria:
- Supported language performance is measured.
- Ambiguous inputs are not silently committed.
- AI answers are grounded in authorised records.
- AI provider failure does not disable manual bookkeeping.

### M5 — Pilot readiness
**Goal:** Validate the product with a small number of real businesses.

Work:
- Onboarding guide.
- Privacy notice and terms appropriate to actual functionality.
- Support/contact process.
- Monitoring and backup verification.
- Security review.
- Pilot test plan.
- Feedback collection and issue triage.

Exit criteria:
- No unresolved critical security or data integrity issue.
- Users understand what the product does and does not do.
- Recovery process has been tested.
- Pilot users can complete core tasks with minimal assistance.

### M6 — Public MVP
**Goal:** Release a stable, supportable version of Lekha.

Work:
- Resolve pilot blockers.
- Finalise deployment and domain.
- Publish user guide and release notes.
- Monitor performance and errors.
- Establish support and incident response.
- Publish only validated capabilities.

Exit criteria:
- Release checklist signed off.
- Production environment verified.
- Backup and restore verified.
- Privacy and security documentation current.
- Rollback path available.

### M7 — Web product hardening and installability
**Goal:** Make the web product the dependable reference implementation before expanding clients.

Work:
- Complete the responsive web application.
- Add installable PWA capabilities only where browser support and product value justify them.
- Verify keyboard, screen-reader, mobile browser and desktop browser behaviour.
- Establish stable, versioned API contracts and shared domain validation.
- Verify session handling, tenant isolation, migration, backup and restore.
- Measure real-device performance, especially on entry-level Android phones.

Exit criteria:
- Core workflows pass web end-to-end tests on mobile and desktop.
- API contracts are documented and versioning strategy is defined.
- Offline behaviour is explicit; no silent conflict-prone writes.
- The web release meets the pilot-readiness gate.

### M8 — Android application
**Goal:** Deliver the next client on Android using the same accounts, business data and backend rules.

Work:
- Select native Android or a cross-platform framework using a documented ADR.
- Reuse backend APIs, domain contracts, validation rules and design tokens.
- Design Android-specific navigation, microphone permissions, audio capture and notifications.
- Add deliberate offline capture/sync only after conflict and duplicate-write behaviour is specified.
- Test on low-memory and lower-end devices as well as current Android versions.

Exit criteria:
- Android users can complete the same critical bookkeeping workflows.
- Server-side permissions and financial rules are identical to web.
- Voice permissions, failures and typed fallback are tested.
- Synchronisation and retry behaviour cannot silently duplicate transactions.

### M9 — Windows desktop application
**Goal:** Provide a polished Windows experience without creating a separate backend or business-rule implementation.

Work:
- Evaluate a desktop shell (for example, Tauri or another suitable option) against an installable web app.
- Reuse the web UI where appropriate, while respecting desktop window, keyboard, file and update conventions.
- Define secure local storage and update/signing processes.
- Verify installer, upgrade, rollback and data-handling behaviour.

Exit criteria:
- Windows release uses the same server-side identity, authorisation and data contracts.
- Desktop packaging and updates are reproducible and tested.

### M10 — macOS desktop application
**Goal:** Extend the verified desktop experience to macOS.

Work:
- Reuse the shared desktop foundation where practical.
- Adapt menus, shortcuts, window behaviour, permissions and packaging to macOS conventions.
- Verify signing/notarisation requirements and update delivery before release.

Exit criteria:
- macOS release passes platform-specific packaging, security and workflow checks.
- Windows/macOS differences are documented and maintained deliberately.

### Parallel product expansion (evidence-led)
Potential directions, prioritised using merchant evidence:
- Supplier records and purchase workflows.
- Inventory basics.
- Staff accounts and roles.
- Reminders and customer statements.
- Advanced reports.
- Additional languages and integrations.

Platform sequencing does not automatically make these features commitments.

## 4. Priority framework

| Priority | Meaning | Examples |
|---|---|---|
| P0 | Blocks safe use or core correctness | Tenant isolation, financial integrity, authentication |
| P1 | Needed for complete MVP workflows | Ledger, customer balances, backup, core reports |
| P2 | Improves quality and usability | Advanced filters, richer summaries, reminders |
| P3 | Expansion after validation | Inventory, multi-branch, integrations |

## 5. Work management

Every development task should include:
- Problem statement.
- User value.
- Scope and non-scope.
- Acceptance criteria.
- Dependencies.
- Security and privacy implications.
- Test plan.
- Documentation updates.

Suggested issue labels:
- product
- design
- frontend
- backend
- database
- voice
- ai
- security
- accessibility
- testing
- documentation
- release
- bug
- technical-debt

## 6. Release policy

A feature is not complete merely because the interface renders.

A feature is complete when:
- Behaviour matches approved requirements.
- Server-side validation exists where required.
- Access control is verified.
- Error and empty states work.
- Tests cover important cases.
- Mobile and desktop behaviour are checked.
- Documentation is updated.
- The change is reviewed in a running environment.

## 7. Immediate next actions

1. Complete the architecture proof of concept for database isolation.
2. Select and verify the server-side authentication/session approach.
3. Prove the authenticated API path with two synthetic businesses.
4. Verify migration, backup and restore locally.
5. Start the web application foundation only after the security boundary passes.
6. Keep Android, Windows and macOS client decisions behind their own evidence-based ADRs.

---

**Roadmap owner:** Lekha project  
**Review cadence:** At each milestone boundary and whenever validated user feedback changes priorities.


## Operating constraint for all phases

The approved initial operating budget is **₹0/month**. All early milestones must be achievable using local development, open-source tooling and suitable free tiers. Paid infrastructure is not a prerequisite. Real-merchant onboarding is gated on security, backup, recovery and privacy readiness; free-tier limitations must be evaluated against those requirements. No paid upgrade without explicit approval.
