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


## 10. Second-pass verification addendum (2026-12-01)

This addendum records a second inspection against the repository files and GitHub metadata. It supersedes any ambiguous wording in the preliminary sections above. The data-key statement was corrected after rechecking the inline application constants: the current key is `lekha_v3_data`, not `lekha_data_v3`.

### 10.1 Exact source facts confirmed

- The audited main commit is `17d28e25fbf6cd837f277fee200cf2256eccebb5`.
- `index.html` and `preview.html` have the same blob SHA at the audited main commit (`08211005a29d44d6d5ffa5f8ff4b504f93833a25)); they are byte-identical at that ref.
- The main app contains six page sections: Overview, Ledger, Customers, Reports, Ask Lekha and Settings.
- The main application script defines its own inline `parse()` function. The separate `parser.js` is imported by `tests/parser.test.js`, but not by `index.html`. Therefore, the ten parser tests do not test the actual UI parser.
- The main app stores the main data object under `lekha_data_v3` (including entries, customers and selected language), with legacy fallback keys; theme is stored separately under `lekha_theme`. This is more precise than describing the whole storage design simply as a single key.
- The app loads Lucide from `unpkg.com/lucide@latest`, which is not version-pinned. Chart.js is loaded as version 4.4.7 from jsDelivr. Google Fonts are also external.
- `server.js` is a small static-file server. It does not implement a business API. It serves files from its application directory and falls back to `index.html` for paths that do not resolve to a file.
- The Docker image copies `tests/` and `parser.js` into the same application directory served by the static server. The server has no explicit allowlist of public files. This means files in the image directory may be retrievable over HTTP if their paths are known. The current image does not copy the repository's `.env.example`, but this static-server design must be replaced or constrained before production.
- `docker-compose.yml` exposes port 3000 and sets `PORT=3000`. The Dockerfile uses Node 22 Alpine. README's local Node 18+ requirement is a separate local-runtime statement.
- The Pages workflow uploads the repository root. A successful workflow run proves the workflow completed; it does not by itself prove that the expected public URL is reachable from every client.

### 10.2 Corrections to interpretation

1. **Test coverage:** “10 tests” means ten test cases in `tests/parser.test.js`, not ten tests of the full product.
2. **Parser correctness:** The tested parser and UI parser are different implementations. Their outputs can diverge. Consolidation is required before relying on the test suite as transaction-entry assurance.
3. **Static server exposure:** The current server should be treated as a development/demo server only. Its broad static directory serving is not an acceptable production access-control boundary.
4. **Financial data:** The prototype uses JavaScript numbers for amounts and does not provide a server-side financial ledger. Exact paise/decimal storage and server-side atomicity are target requirements, not current capabilities.
5. **Customer balances:** Balances are derived in the browser by summing credit and payment entries associated with customer IDs, with a legacy name-based fallback. This is useful prototype logic but is not a substitute for server-enforced data integrity.
6. **Reports:** The current date-range helper calculates a rolling number-of-days window from the current local date. It is not a calendar-month or accounting-period engine.
7. **AI:** Ask Lekha is a small deterministic keyword matcher. The presence of an assistant screen does not mean an LLM integration exists.
8. **Deployment:** The repository's successful Pages action and the user's reported 404 are distinct facts. Public availability remains unverified; do not advertise GitHub Pages as working until checked from a clean external session.

### 10.3 Additional risks

| ID | Priority | Finding | Required treatment |
|---|---|---|---|
| AUD-021 | P0 | Static server has no public-file allowlist and serves the app directory | Do not use this server as a production backend; serve only explicit public assets or replace it |
| AUD-022 | P1 | Lucide uses an unpinned `@latest` CDN URL | Pin a reviewed version or bundle the dependency |
| AUD-023 | P1 | Inline UI parser and tested parser are separate implementations | Consolidate and add tests against the exact parser used by the app |
| AUD-024 | P1 | Main app has compressed/minified-style long lines and all concerns in one HTML file | Modularise source before the next large feature expansion |
| AUD-025 | P1 | Rolling-day report filter can be mistaken for calendar-month reporting | Specify date/timezone semantics and label periods precisely |
| AUD-026 | P2 | Prototype stores monetary amounts as JavaScript numbers | Use integer paise or a precise decimal representation in the rebuilt domain model |
| AUD-027 | P2 | Demo action appends sample records to existing data after confirmation | Make demo workspace clearly isolated/resettable and never mix samples with real business records by default |
| AUD-028 | P2 | No explicit method allowlist, route policy or production security boundary in the static server | Define HTTP behaviour and security controls for the production API |

### 10.4 Verification status

| Check | Status | Evidence |
|---|---|---|
| Repository source inspection | Completed | Main source and supporting files fetched from the audited ref |
| Parser test source inspection | Completed | Ten test cases found in `tests/parser.test.js` |
| Parser tests executed in GitHub Actions | Passed | Run 46658331541; 10 test cases passed on the audited source snapshot |
| Inline application script syntax checked | Passed | CI run 46658331541; extracted inline script parsed successfully (not a browser interaction test) |
| Docker image build | Passed | CI run 46658331541 built the Node 22 Alpine image successfully |
| Docker HTTP smoke test | Passed | CI run 46658331541 started the container and verified the app title over HTTP |
| GitHub Pages workflow metadata | Completed | Latest known run 46468507863 completed successfully |
| Public Pages URL reachability | Not verified | User previously reported 404; action success is not proof of reachability |
| Security penetration test | Not run | Requires a dedicated test environment and scope |

**Audit status:** Source-level review completed; runtime verification remains open. Do not mark M0 fully complete until the execution checks are run and recorded.


### 10.5 Additional transaction-persistence defect

A further source trace found a user-visible correctness defect in the current prototype:

- `persist()` returns `false` if the localStorage write fails.
- `saveEntry()` does not check that return value before showing “Transaction updated” / “Saved to your ledger”, closing the modal and clearing the phrase.
- The in-memory arrays may still contain the unpersisted mutation.
- Related mutation flows such as customer creation/rename, deletion and demo-data loading also need review for ignored persistence failures.

This means the current prototype can report a transaction as saved even when the browser did not persist it. This is a P1 correctness issue for the prototype and a hard blocker for any real-money production use.

**Tracked:** https://github.com/Imhamza86/lekha/issues/1\n\nThe separate parser implementation is tracked in https://github.com/Imhamza86/lekha/issues/3. The production static-server and tenant-isolation blockers are tracked in https://github.com/Imhamza86/lekha/issues/4.

Required fix: make success contingent on confirmed persistence, preserve the draft on failure, roll back in-memory state when local persistence fails, and test storage exceptions through an injectable storage adapter. Do not confuse this prototype fix with the later server/database persistence architecture.



### 10.6 Automated verification evidence

A GitHub Actions quality run completed successfully:

- **Run:** https://github.com/Imhamza86/lekha/actions/runs/46658331541
- **Commit tested:** `f799c197984d90c7bf911a0c0adad460267536ea`
- **Node setup:** passed (Node 22)
- **JavaScript syntax checks:** passed (`server.js`, `parser.js`, extracted inline application script)
- **Parser unit tests:** passed (10/10)
- **Docker image build:** passed
- **Container HTTP smoke test:** passed

The audit document was subsequently amended with documentation-only changes; the application source used in the successful run was unchanged. This verifies a basic CI/build/smoke-test baseline. It does not verify browser interactions, speech recognition, accessibility, security, production hosting or real merchant usability.


### 10.7 Pull-request CI confirmation

The quality workflow was also executed for the draft product-foundation pull request:

- **PR check run:** https://github.com/Imhamza86/lekha/actions/runs/46658782530
- **Result:** success
- JavaScript syntax: passed
- Parser tests: passed (10/10)
- Docker build: passed
- Container HTTP smoke test: passed

This run validates the workflow as attached to the proposed PR. It does not close the open source-level defects tracked above.


### 10.8 Final pinned-workflow verification

After pinning the GitHub Actions dependencies to the reviewed commit SHAs, the current draft PR quality workflow completed successfully:

- **Run:** https://github.com/Imhamza86/lekha/actions/runs/46659187842
- **Result:** success
- Node setup: passed.
- JavaScript syntax checks: passed.
- Parser unit tests: passed (10/10).
- Docker image build: passed.
- Container HTTP smoke test: passed.

This is the latest completed automated check for the product-foundation branch at the time of this audit update. It verifies the CI and prototype build path, not production readiness.
