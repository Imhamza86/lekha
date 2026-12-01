# Lekha — Product Requirements Document

**Document ID:** LEKHA-PRD-001  
**Version:** 0.1  
**Status:** Initial baseline for review  
**Date:** 2026-12-01  
**Product:** Lekha  
**Tagline:** Your business, in your language.  
**Platform decision:** Responsive web application first  
**Development approach:** Evolve the existing prototype  
**Quality principle:** Reliability before feature breadth

---

## 1. Purpose

This document defines the first product requirements baseline for Lekha. It describes the users, problem, product scope, expected behaviour, quality requirements, constraints and acceptance criteria that will guide design and engineering.

It is intentionally a version 0.1 document. Requirements must be validated with actual small-business owners before being treated as final.

## 2. Product summary

Lekha is a voice-first bookkeeping and business-management web application for small businesses in India. It helps owners record sales and expenses, track customer credit and repayments, review a transaction ledger and understand basic business activity.

Voice is a primary interaction method, but the product must remain fully usable through typed input and conventional forms.

Lekha's AI capabilities should help users interpret and explore their own business records. Financial calculations and persisted records must be grounded in validated application data, not generated or guessed by a language model.

## 3. Problem statement

Small-business owners may rely on paper notebooks, memory, calculators or disconnected applications to record daily business activity. This can make transaction entry, customer credit tracking and review of business performance time-consuming.

Many existing digital tools can also introduce friction through complex accounting terminology, dense interfaces or workflows that do not fit how local merchants speak and work.

Lekha aims to reduce that friction through simple workflows, local-language interaction and dependable records.

## 4. Product goals

### 4.1 Primary goals
1. Make common sales and expense entries quick to record.
2. Make customer credit and repayments easy to track.
3. Provide a clear, searchable record of business transactions.
4. Give owners understandable summaries of recorded business activity.
5. Support natural-language voice entry with a safe typed fallback.
6. Make the product usable on mobile screens and desktop browsers.
7. Establish a secure foundation for multiple businesses and users.

### 4.2 Secondary goals
- Provide useful business questions and answers grounded in records.
- Reduce repetitive manual calculations.
- Support Hindi, Marathi and English workflows, subject to validated language quality.
- Enable data export and safe recovery.
- Create a foundation for future supplier, inventory and team workflows.

### 4.3 Non-goals for the first dependable release
- Full accounting, tax filing or GST compliance software.
- Banking, UPI or payment processing.
- Automated bank reconciliation.
- Payroll.
- E-commerce storefronts.
- Inventory forecasting.
- Multi-branch enterprise management.
- Autonomous AI financial actions.
- Guaranteed transcription across every accent, device or noisy environment.

## 5. Target users and primary jobs

### Persona A — Neighbourhood shop owner
Needs to record daily sales and expenses without stopping work for lengthy data entry.

### Persona B — Shop owner who gives customer credit
Needs to know which customers owe money, how much is outstanding and what repayments have been recorded.

### Persona C — Owner who wants a daily or monthly overview
Needs simple summaries without learning complex accounting terminology.

### Core jobs to be done
- When a sale happens, I want to record it quickly so my daily totals stay current.
- When I give a customer goods on credit, I want that amount linked to the right customer.
- When a customer repays, I want the balance updated correctly.
- When I need to check a past transaction, I want to find it quickly.
- When I ask about sales or expenses, I want an answer based on my actual records.
- When voice input is unavailable, I still want to complete the task manually.

## 6. Product principles

- Voice-first, not voice-only.
- Review before commit for voice-created financial records.
- Server-side validation is authoritative.
- Financial facts must be traceable to stored records.
- Uncertainty must be surfaced, not hidden.
- No cross-business data access.
- Clear distinction between recorded totals and formal accounting results.
- Mobile usability is a release requirement, not a later polish task.
- Privacy and data portability are core product requirements.

## 7. Scope and release definition

The first public MVP should be a narrow, dependable bookkeeping product.

### MVP modules
1. Account access and business workspace.
2. Business dashboard.
3. Sales and expense recording.
4. Customer directory.
5. Customer credit and repayment tracking.
6. Searchable transaction ledger.
7. Basic date-filtered reports.
8. Voice-assisted transaction capture with manual fallback.
9. Basic AI-assisted questions grounded in business data.
10. Data export and account/data controls.

Features not meeting security, reliability or usability criteria must not be exposed as production-ready.

## 8. Functional requirements

Priority definitions:
- **MUST:** required for the first public MVP.
- **SHOULD:** important, but may follow the first MVP if it threatens reliability.
- **COULD:** future enhancement.

### 8.1 Identity and business workspace

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| FR-AUTH-001 | MUST | A user can securely create an account and sign in | Valid users can authenticate; invalid credentials are rejected safely |
| FR-AUTH-002 | MUST | A user can sign out | Session is invalidated and protected pages cannot be accessed afterward |
| FR-AUTH-003 | MUST | Business records are scoped to an authorised business | Requests cannot read or mutate another business's data |
| FR-AUTH-004 | MUST | A user can create and update a business profile | Required fields are validated and changes persist |
| FR-AUTH-005 | SHOULD | A user can recover account access | Recovery flow is verified and does not disclose whether arbitrary accounts exist |

### 8.2 Dashboard

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| FR-DASH-001 | MUST | Show today's recorded sales and expenses | Totals match the underlying transactions for the business's configured timezone |
| FR-DASH-002 | MUST | Show outstanding customer credit | Figure matches the defined credit-minus-repayment calculation |
| FR-DASH-003 | MUST | Show recent activity | Each item links to its source record |
| FR-DASH-004 | SHOULD | Show period comparisons | Period boundaries and comparison rules are clearly labelled |

### 8.3 Transactions

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| FR-TXN-001 | MUST | Create a sale | Amount, date and required fields are validated and saved once |
| FR-TXN-002 | MUST | Create an expense | Amount, date and required fields are validated and saved once |
| FR-TXN-003 | MUST | Create customer credit | Entry is linked to a valid customer |
| FR-TXN-004 | MUST | Record a customer repayment | Entry is linked to a valid customer and balance is recalculated correctly |
| FR-TXN-005 | MUST | Preview and confirm voice-generated transactions | No voice interpretation is committed before explicit user confirmation |
| FR-TXN-006 | MUST | Edit a transaction with appropriate permissions | Updated record and derived totals remain consistent |
| FR-TXN-007 | MUST | Correct or reverse an erroneous transaction | History of the correction remains traceable |
| FR-TXN-008 | MUST | Prevent accidental duplicate writes | Repeated network requests do not create duplicate financial records |
| FR-TXN-009 | MUST | Store amount using exact monetary representation | Calculations avoid binary floating-point money errors |
| FR-TXN-010 | SHOULD | Support configurable payment methods | Method values are validated and consistently reported |

### 8.4 Customers and credit

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| FR-CUST-001 | MUST | Create and update customer records | Required fields and duplicate handling are defined |
| FR-CUST-002 | MUST | View a customer's outstanding balance | Balance is derived from associated ledger entries |
| FR-CUST-003 | MUST | View customer transaction history | Only entries belonging to the selected customer and business appear |
| FR-CUST-004 | MUST | Record a repayment | Repayment appears in the ledger and updates balance |
| FR-CUST-005 | MUST | Handle overpayment explicitly | System warns and follows a documented policy; it does not silently conceal negative balances |
| FR-CUST-006 | SHOULD | Export a customer statement | Statement totals reconcile to the underlying entries |

### 8.5 Ledger

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| FR-LEDGER-001 | MUST | List transactions newest first by default | Ordering is deterministic and date/time is visible |
| FR-LEDGER-002 | MUST | Search transactions | Search results match supported searchable fields |
| FR-LEDGER-003 | MUST | Filter by transaction type and date range | Filters combine predictably and show an empty state |
| FR-LEDGER-004 | MUST | Open transaction details | Details match the stored record |
| FR-LEDGER-005 | MUST | Enforce permissions on edits and corrections | Unauthorised changes are rejected server-side |

### 8.6 Reports

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| FR-REPORT-001 | MUST | Show date-filtered sales and expense totals | Totals reconcile with ledger records |
| FR-REPORT-002 | MUST | Show credit and repayment totals | Totals reconcile with ledger records |
| FR-REPORT-003 | MUST | Label sales-minus-expenses accurately | It is not labelled formal profit unless all relevant accounting inputs are included |
| FR-REPORT-004 | SHOULD | Compare selected periods | Periods, timezone and calculation method are disclosed |
| FR-REPORT-005 | COULD | Show category-based analysis | Categories are consistently defined and editable |

### 8.7 Voice capture

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| FR-VOICE-001 | MUST | Capture voice where supported | Permission, listening, success, empty and error states are clear |
| FR-VOICE-002 | MUST | Provide typed fallback | All supported transaction workflows remain usable without a microphone |
| FR-VOICE-003 | MUST | Let the user review extracted details | Amount, type, date, note and customer are visible before saving |
| FR-VOICE-004 | MUST | Ask for clarification when required information is ambiguous | No guessed transaction is committed |
| FR-VOICE-005 | SHOULD | Support Hindi, Marathi and English capture | Each supported language has a documented test set and measured results |
| FR-VOICE-006 | SHOULD | Handle noisy or interrupted capture gracefully | User can retry or switch to typed input without losing confirmed records |

### 8.8 Lekha AI assistant

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| FR-AI-001 | MUST | Answer supported questions using authorised business data | Answer is generated from backend-provided records or calculations |
| FR-AI-002 | MUST | Respect business-level access controls | AI requests cannot retrieve another business's records |
| FR-AI-003 | MUST | Distinguish facts from estimates and limitations | Unsupported calculations are clearly qualified |
| FR-AI-004 | MUST | Avoid inventing transactions or balances | Responses do not fabricate records or numeric totals |
| FR-AI-005 | MUST | Require explicit confirmation before any write action | No financial write occurs from an unconfirmed AI suggestion |
| FR-AI-006 | SHOULD | Support follow-up questions with conversation context | Context remains scoped to the authenticated business and user |
| FR-AI-007 | SHOULD | Provide source references for numeric answers | User can inspect the period or records behind the answer |

### 8.9 Export, import and user controls

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| FR-DATA-001 | MUST | Export business data in a documented format | Export is complete, readable and scoped to the authorised business |
| FR-DATA-002 | MUST | Provide a safe backup/restore strategy | Restore validates schema, previews impact and prevents accidental overwrite |
| FR-DATA-003 | MUST | Allow users to request account/data deletion | Deletion follows documented retention and confirmation rules |
| FR-DATA-004 | SHOULD | Export customer statements | Exported values reconcile with the ledger |

## 9. Non-functional requirements

| ID | Area | Requirement |
|---|---|---|
| NFR-SEC-001 | Security | Enforce authentication and authorisation on every protected server operation |
| NFR-SEC-002 | Security | Store secrets outside source control and client bundles |
| NFR-SEC-003 | Security | Use HTTPS in production and secure session handling |
| NFR-PRIV-001 | Privacy | Collect only data needed for defined product functions |
| NFR-PRIV-002 | Privacy | Document speech and AI provider data handling before enabling those services |
| NFR-DATA-001 | Integrity | Use database constraints and atomic operations for related financial updates |
| NFR-DATA-002 | Integrity | Maintain traceable history for financial corrections |
| NFR-REL-001 | Reliability | Failed writes must not be shown as successful |
| NFR-REL-002 | Reliability | Provide tested backup and recovery procedures before public launch |
| NFR-PERF-001 | Performance | Common screens should remain responsive on mid-range Android devices and typical mobile networks |
| NFR-UX-001 | Usability | Core workflows must be usable on narrow mobile screens without horizontal scrolling |
| NFR-A11Y-001 | Accessibility | Core workflows must support keyboard operation, visible focus and semantic controls |
| NFR-A11Y-002 | Accessibility | Text and controls must meet an agreed contrast and touch-target standard |
| NFR-OBS-001 | Operations | Production errors and service health must be observable without logging sensitive business data |
| NFR-MAINT-001 | Maintainability | Business logic must be separated from presentation and covered by automated tests |
| NFR-PORT-001 | Portability | The application must support current mainstream mobile and desktop browsers within a documented support matrix |

Quantitative performance targets will be set after a baseline test on representative devices and network conditions. They must not be invented before measurement.

## 10. Core data concepts

The detailed schema belongs in a separate database design document. The initial domain concepts are:

- User
- Business
- BusinessMembership
- Customer
- Supplier (future)
- Transaction
- PaymentMethod
- AuditEvent
- Conversation (only if AI conversation history is retained)
- UserPreference

Every business-owned record must have an explicit business ownership relationship. A transaction should reference its business and, where relevant, customer.

Financial amounts should be stored using integer minor units (paise for INR) or a database decimal type with an explicitly defined precision. Do not use floating-point values as the authoritative monetary representation.

## 11. Core transaction workflow

1. User opens the transaction composer.
2. User speaks or types a description.
3. Voice transcription, if used, is treated as untrusted input.
4. The interpretation layer proposes a transaction type and fields.
5. Required missing information is requested.
6. The user reviews the complete proposed record.
7. The client sends a validated write request.
8. The server verifies identity, business access, data constraints and duplicate protection.
9. The server persists the transaction and associated audit event atomically.
10. The UI displays success only after the server confirms persistence.
11. Dashboard, ledger, customer balances and reports refresh from authoritative data.

## 12. AI interaction boundaries

AI may:
- Interpret a user's natural-language request.
- Suggest structured transaction fields.
- Explain supported reports.
- Summarise retrieved records.
- Ask clarification questions.

AI must not:
- Create a financial fact without user confirmation.
- Directly bypass backend validation.
- Calculate authoritative balances from unverified conversation text.
- Access records outside the authenticated business.
- Claim tax, legal or accounting compliance that the product does not provide.

## 13. MVP acceptance gate

The MVP is not ready for public use until:
- Authentication and business isolation pass security tests.
- Sales, expenses, credit and repayment workflows pass integration tests.
- Monetary calculations reconcile with test fixtures.
- Duplicate submissions are handled safely.
- Voice failure has a usable typed fallback.
- AI numeric answers are grounded in server-side data.
- Backup and restore have been tested.
- Core mobile workflows pass usability and accessibility checks.
- Monitoring and recovery procedures exist.
- Privacy and terms documentation are reviewed for the actual services used.

## 14. Assumptions and open questions

The following require product validation or a later architecture decision:
1. Which merchant segment should be the first pilot: kirana retail, general retail or another specific category?
2. Which languages are essential for the first pilot and what local phrasing must be supported?
3. Should a business have one owner initially, or should staff roles be included in the first public release?
4. Which transaction categories and payment methods are essential?
5. Should the product support offline transaction capture in the first public version?
6. Which speech recognition and AI providers meet cost, quality, privacy and India availability needs?
7. What is the data retention and deletion policy?
8. What support and onboarding process can be offered to early users?

These are open questions, not settled product decisions.

## 15. Change management

Requirements should be changed through documented review:
- Add a requirement ID.
- Explain the user problem.
- Define priority.
- Add acceptance criteria.
- Identify security/data implications.
- Update roadmap and tests.
- Record material scope changes in the changelog.

---

**Next documents:** User journeys, UX specification, system architecture and database schema.
