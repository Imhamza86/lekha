# Lekha — Existing System Audit

**Document ID:** LEKHA-AUDIT-001  
**Version:** 1.0  
**Status:** Preliminary source audit  
**Audit date:** 2026-12-01  
**Repository:** https://github.com/Imhamza86/lekha  
**Audited ref:** main  
**Audited commit:** 17d28e25fbf6cd837f277fee200cf2256eccebb5

---

## 1. Executive summary

The current repository is a useful hackathon prototype and a credible starting point for an evolution-based rebuild. It demonstrates the intended product direction: a mobile-oriented bookkeeping workspace with sales, expenses, customer credit, repayments, a ledger, simple reports, browser speech input and a deterministic question-answer panel.

It is not yet a production application. The current implementation is primarily a single-page HTML/CSS/JavaScript application whose business data is stored in the browser's localStorage. The Node.js server is a static-file server, not an application API or persistent backend. There is no authentication, server-side database, tenant isolation, cloud synchronisation or production-grade audit history.

**Audit conclusion:** retain the working product concepts, interaction patterns and visual direction as reference material. Do not treat the current code structure or data model as the final architecture. Rebuild the foundations incrementally behind clear requirements and tests.

This is a source-level audit. It does not certify live deployment, browser compatibility, Docker operation, security or runtime behaviour.

## 2. Repository snapshot

The repository is public and uses main as its default branch. It contains the following key files:

| Path | Observed role | Audit note |
|---|---|---|
| index.html | Main application | Large single-file HTML, CSS and JavaScript implementation |
| preview.html | Standalone preview | Same content/blob SHA as index.html at the audited ref |
| parser.js | Separate transaction phrase parser | Has its own tests; not loaded by index.html |
| server.js | Node HTTP static-file server | No business API or database |
| tests/parser.test.js | Parser unit tests | Tests parser.js, not the parser embedded in index.html |
| Dockerfile | Container image definition | Copies static app, server and tests |
| docker-compose.yml | Local container configuration | Exposes port 3000 |
| README.md | Setup, feature and limitation documentation | Explicitly identifies prototype limitations |
| .env.example | Example environment file | Only PORT is documented |
| .gitignore | Ignore rules | Excludes node_modules, .env and .DS_Store |
| .github/workflows/deploy-pages.yml | GitHub Pages deployment | Deploys repository contents from main |

No package.json or lockfile was present in the repository root at the time of this audit. The current app does not have a build pipeline or a managed frontend dependency graph.

## 3. Existing functionality observed in source

### 3.1 Navigation and screens

The current interface contains:
- Overview
- Ledger
- Customers
- Reports
- Ask Lekha
- Settings

It also includes transaction and customer modals, theme controls, export actions and toast notifications.

### 3.2 Dashboard

The Overview screen calculates and displays today's recorded sales, expenses, outstanding customer credit, transaction count and recent activity.

These values are calculated from locally stored entries. They are not fetched from a server.

### 3.3 Transactions

The source supports four transaction types:
- sale
- expense
- credit
- payment

The transaction form includes amount, date, customer association, note and payment method. Existing records can be edited or deleted.

The current save path validates a positive numeric amount and a date. Credit and repayment entries require a customer association or a customer name that can be used to create a customer.

### 3.4 Customer credit

Customer balances are calculated by adding credit entries and subtracting payment entries associated with a customer. The interface can show a negative balance as an overpayment/review state.

The current implementation does not demonstrate a complete receivables workflow, customer communication, payment reconciliation or server-side financial audit trail.

### 3.5 Ledger and reports

The ledger supports text search, type filtering, editing and deletion.

Reports calculate recorded sales, expenses, credit and repayments for a selected period. The displayed net figure is sales minus recorded expenses; it must not be represented as formal accounting profit.

### 3.6 Voice input

Voice capture uses the browser Web Speech Recognition API when available. The language selector includes Hindi, Marathi and an English option. Typed entry is available as a fallback.

The browser's speech service and recognition quality are outside the application's control. Browser support and privacy behaviour can vary.

### 3.7 Transaction interpretation

There are two separate parser implementations:
1. An inline parser inside index.html.
2. parser.js, which is imported by tests/parser.test.js.

The README describes phrase-based deterministic interpretation. The separate parser has ten test cases in the current test file. However, index.html does not load parser.js, so the existing tests do not prove that the parser used by the actual UI behaves identically.

This duplication is a high-priority engineering issue. A single tested domain parser should become the source of truth.

### 3.8 Ask Lekha

The current Ask Lekha logic is a deterministic keyword matcher over local records. It supports a small set of questions about sales, expenses, credit, repayments, net recorded sales less expenses and transaction counts.

It is not a general-purpose AI chatbot, does not use an LLM, and does not currently provide broad conversational understanding or tool-based actions.

### 3.9 Data storage and portability

The application stores entries, customers and language preference in browser localStorage. It includes CSV export and JSON backup/restore.

Data is browser/device-specific. There is no login, remote persistence or automatic multi-device synchronisation.

The source attempts to load older local storage formats, which is useful migration groundwork, but backup restoration currently relies on basic shape checks rather than a comprehensive versioned schema-validation process.

### 3.10 Visual and interaction implementation

The application uses inline CSS and JavaScript in index.html. It references:
- Google Fonts
- Lucide from an unpkg URL using the latest tag
- Chart.js 4.4.7 from jsDelivr

The code includes focus-visible styling and a light/dark theme. A full keyboard, screen-reader, contrast and mobile usability audit has not yet been completed.

## 4. Positive assets to preserve

The following are worth preserving as product knowledge or design references:

- The clear voice-first product proposition.
- The review-before-save interaction.
- The four core bookkeeping transaction types.
- The customer credit and repayment concept.
- The ledger as the source of transaction history.
- Simple dashboard summaries.
- Typed entry as a voice fallback.
- Hindi and Marathi as explicit language priorities.
- CSV export and JSON backup concepts.
- The warm, approachable visual direction.
- The existing test-first starting point for transaction parsing.
- A working static preview and a simple local development server.

Preserving an idea or interaction does not require preserving its current implementation.

## 5. Findings and risks

Priority definitions:
- **P0 — Blocker:** must be addressed before real customer data or public production use.
- **P1 — High:** should be addressed during foundational rebuild.
- **P2 — Medium:** important for product completeness and quality.
- **P3 — Later:** can follow the first dependable release.

| ID | Priority | Finding | Why it matters | Recommended action |
|---|---|---|---|---|
| AUD-001 | P0 | No authentication or server-side authorisation | No safe multi-user or business account boundary | Design identity, sessions and access control before cloud data |
| AUD-002 | P0 | No persistent server database | Browser storage is not a dependable multi-device source of truth | Introduce a server database and migration plan |
| AUD-003 | P0 | No tenant/business data isolation | Future users must never access another business's records | Model business ownership and enforce it server-side |
| AUD-004 | P0 | No production audit trail | Financial changes need traceability | Add immutable audit events and controlled correction/reversal flows |
| AUD-005 | P1 | Two parser implementations | Tests may not cover the parser actually used by the UI | Consolidate into one tested domain module |
| AUD-006 | P1 | Monolithic index.html | UI, state, data and domain logic are difficult to maintain independently | Introduce a modular application structure in controlled steps |
| AUD-007 | P1 | No API or backend domain layer | Business rules currently live in the browser | Move validation and authoritative calculations to backend services |
| AUD-008 | P1 | Basic backup restore validation | Malformed or unexpected data may be accepted | Add versioned schemas, validation and safe import preview |
| AUD-009 | P1 | No duplicate-request protection | Repeated submissions could create duplicate records in a future networked app | Add idempotency for write operations |
| AUD-010 | P1 | No automated CI test workflow observed | Regressions can reach the default branch | Add automated lint, unit and integration checks |
| AUD-011 | P1 | External CDN dependencies | Network or CDN failures can break parts of the interface | Pin and manage dependencies; define failure behaviour |
| AUD-012 | P1 | No verified production deployment or recovery process | A successful local preview does not prove operational readiness | Define environments, backups, monitoring and recovery tests |
| AUD-013 | P2 | Demo-data action can append repeated sample entries | Repeated use can distort local summaries | Add resettable demo workspace or duplicate protection |
| AUD-014 | P2 | Repayment workflow permits a balance to become negative | Users may record more repayment than outstanding credit | Define overpayment policy and explicit warning/approval |
| AUD-015 | P2 | Reports show sales less expenses as a net figure | Users may interpret it as accounting profit | Label it precisely and document exclusions |
| AUD-016 | P2 | Accessibility has not been fully verified | Some users may face keyboard, contrast or assistive-tech barriers | Run a formal accessibility review |
| AUD-017 | P2 | preview.html duplicates index.html | Two copies can drift during future changes | Retire the duplicate after confirming preview/deployment needs |
| AUD-018 | P2 | No formal user research evidence in repository | Product assumptions are not yet validated with merchants | Conduct interviews and observed usability tests |
| AUD-019 | P3 | No supplier or inventory workflows | Limits future business-management scope | Consider only after core bookkeeping validation |
| AUD-020 | P3 | No notification/reminder system | Follow-up workflows are not yet supported | Consider after consent, delivery and reliability design |

## 6. Engineering observations requiring verification

The following items need runtime or deeper review before a definitive conclusion:
- Run the current parser test suite in a clean environment and record the result.
- Verify Node version compatibility.
- Build and run the Docker image.
- Exercise the app on current Android and desktop browsers.
- Test speech recognition permissions, failure states and language options.
- Test backup/restore with valid, invalid and older backup files.
- Review static server path handling and HTTP response behaviour.
- Review every form label, keyboard path and screen-reader announcement.
- Inspect the full transaction calculation rules, including date boundaries and rounding.
- Verify GitHub Pages deployment behaviour independently from the workflow's success state.

No Docker build or production security test is claimed by this document.

## 7. Evolution strategy

The chosen approach is **evolve**, not discard.

### Preserve as reference
- Product workflows.
- Useful interaction patterns.
- Visual direction.
- Current feature concepts.
- Existing parser tests as test-case seeds.
- README history and demo assets.

### Improve
- Information architecture.
- Form flows.
- Accessibility.
- Transaction interpretation.
- Reports and terminology.
- Error handling.
- Backup and import experience.

### Replace incrementally
- Browser-only persistence as the authoritative data store.
- Duplicated parsing logic.
- Monolithic application structure.
- Client-only business calculations.
- Static-only server architecture when backend services are introduced.
- Prototype assumptions that do not meet production security requirements.

## 8. Audit exit criteria

The audit milestone is complete when:
- Every current screen and workflow has been inspected.
- The current data model is documented.
- Existing tests are run and their result recorded.
- Runtime and Docker checks are completed or explicitly marked blocked.
- High-priority risks are accepted into the product backlog.
- Reuse/replace decisions are approved.
- No production-readiness claim is based solely on the prototype.

## 9. Source references

- Repository: https://github.com/Imhamza86/lekha
- README: https://github.com/Imhamza86/lekha/blob/main/README.md
- Main application: https://github.com/Imhamza86/lekha/blob/main/index.html
- Parser: https://github.com/Imhamza86/lekha/blob/main/parser.js
- Parser tests: https://github.com/Imhamza86/lekha/blob/main/tests/parser.test.js
- Server: https://github.com/Imhamza86/lekha/blob/main/server.js
- Dockerfile: https://github.com/Imhamza86/lekha/blob/main/Dockerfile
- Compose file: https://github.com/Imhamza86/lekha/blob/main/docker-compose.yml

---

**Document owner:** Lekha project  
**Next document:** Product Requirements Document  
**Change policy:** Update this audit when the baseline implementation changes materially.
