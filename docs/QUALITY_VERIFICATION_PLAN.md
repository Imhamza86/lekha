# Lekha — Quality Verification Plan

**Document ID:** LEKHA-QA-001  
**Version:** 1.0  
**Status:** Baseline test strategy  
**Date:** 2026-12-01

---

## 1. Purpose

Define how Lekha changes are verified so that “it works” means more than the page loading. This plan covers the existing prototype audit and the target MVP.

## 2. Verification principles

- Test the actual implementation path, not a duplicate helper.
- Verify business rules independently from UI rendering.
- Treat financial totals and data access as high-risk.
- Include negative and failure cases.
- Keep evidence: command, environment, result and commit.
- Never report a test as passed if it was not executed.
- Do not use production customer data in test fixtures.

## 3. Current prototype verification status

| Check | Status at document creation | Notes |
|---|---|---|
| Repository source inspected | Complete | Main source and supporting files reviewed |
| Ten parser test cases inspected | Complete | Test source only; not executed in this audit |
| Parser tests executed | Pending | Run `node --test tests/parser.test.js` |
| Inline UI parser tested | Not covered | Must consolidate with tested parser |
| JavaScript syntax checks | Pending | Include server, parser and inline app script |
| Docker image build | Pending | Dockerfile uses Node 22 Alpine |
| Container HTTP smoke test | Pending | Check response body and status |
| Browser smoke test | Pending | Current Chrome Android and desktop browser |
| Voice permission/failure test | Pending | Requires browser interaction |
| Data export/restore test | Pending | Include malformed backup cases |
| Public deployment check | Not verified | Prior Pages action success did not resolve reported 404 |
| Security review | Pending | Static server is not production-ready |

## 4. Local prototype verification commands

Run from the repository root:

```bash
node --version
node --check server.js
node --check parser.js
node --test tests/parser.test.js
docker build -t lekha-local .
docker run --rm -p 3000:3000 lekha-local
```

Then open `http://localhost:3000` and verify the home page loads.

The automated GitHub Actions workflow `.github/workflows/quality.yml` performs source syntax checks, parser tests, Docker build and a basic container HTTP smoke test on the configured branch/PR events.

A green CI run does not replace browser, accessibility, security or real-user testing.

## 5. Domain unit test matrix

### Amounts
- Whole rupees.
- Paise/decimal input.
- Thousands and lakh shorthand.
- Commas and currency symbols.
- Empty, zero, negative and malformed values.
- Very large values and precision boundaries.
- Non-finite values.

### Transaction interpretation
- Explicit sale.
- Explicit expense.
- Customer credit.
- Repayment.
- Hindi, Marathi, English and mixed-language phrases.
- Missing amount.
- Missing intent.
- Ambiguous intent.
- Multiple amounts in one phrase.
- Similar customer names.
- No accidental type inference from unrelated words.

### Customer balances
- Credit only.
- Repayment only.
- Multiple credits and repayments.
- Zero balance.
- Overpayment.
- Deleted/archived customer references.
- Duplicate customer names.
- Business isolation.

### Reports
- Date boundary at midnight.
- Leap day.
- Month/year boundary.
- Business timezone.
- Empty period.
- Future-dated transaction policy.
- Reconciliation against ledger fixtures.

## 6. Integration test matrix

- Create sale and retrieve it from ledger.
- Create expense and verify report totals.
- Create customer and credit entry.
- Record repayment and verify derived balance.
- Reject transaction with invalid amount/date/customer.
- Reject request for another business's record.
- Submit same idempotency key twice and confirm one write.
- Correct a transaction and verify audit history.
- Fail database write and verify no success response.
- Restore malformed backup and verify existing data remains intact.

## 7. End-to-end critical journeys

1. New user creates business and reaches empty dashboard.
2. User records sale manually.
3. User records expense by voice, reviews and confirms.
4. User gives udhaar to an existing customer.
5. User creates a new customer and records credit.
6. User records partial repayment.
7. User searches ledger and opens a transaction.
8. User corrects a transaction and sees the audit trail.
9. User views a report and drills into supporting records.
10. User asks a supported question and inspects the source data.
11. User denies microphone permission and completes task by typing.
12. User exports data and restores it into a test workspace.

## 8. Security and privacy verification

- Unauthenticated access to protected endpoints is rejected.
- User A cannot read, update or delete User B's business data.
- Changing a business ID in a request does not bypass membership checks.
- User input is safely rendered; stored notes cannot execute HTML/JavaScript.
- Secrets are absent from Git history, client bundle and logs.
- Authentication and AI endpoints have rate limits.
- Session cookies use appropriate secure attributes in production.
- Backup exports are scoped and protected.
- Logs avoid raw audio, credentials and unnecessary personal/financial details.
- Dependency and container vulnerability scans are reviewed.
- Static server does not expose source, test or configuration files in production.

## 9. Accessibility and usability verification

- Complete primary flows using keyboard only.
- Verify visible focus order.
- Verify screen-reader labels and status announcements.
- Check WCAG 2.2 AA contrast.
- Test at 320px width and common Android viewport sizes.
- Test browser zoom at 200%.
- Test reduced motion.
- Test large text and Devanagari rendering.
- Observe a merchant completing a transaction without coaching.

## 10. Release gates

### Gate A — Prototype baseline
- Existing tests run and results recorded.
- Local server starts.
- Docker build and HTTP smoke test pass or are explicitly blocked.
- Main UI loads on supported browsers.
- Known limitations documented.

### Gate B — Internal alpha
- Auth and business isolation tests pass.
- Core domain unit and integration tests pass.
- Migrations and backup strategy verified.
- No unresolved critical security issue.
- Main user journeys pass on mobile and desktop.

### Gate C — Merchant pilot
- Pilot users complete core tasks.
- Voice accuracy and fallback behaviour measured.
- Data recovery is tested.
- Privacy and support processes are in place.
- All critical feedback is triaged.

### Gate D — Public MVP
- Production deployment and rollback verified.
- Security review complete.
- Monitoring and incident response active.
- Accessibility baseline met.
- Release notes and user-facing limitations published.
- Backup restore drill passed.

## 11. Evidence record template

For every test run, record:
- Date/time.
- Commit SHA.
- Environment and versions.
- Exact command or test case.
- Expected result.
- Actual result.
- Pass/fail/blocked.
- Logs or screenshot reference.
- Tester.
- Follow-up issue if failed.

---
**Rule:** Never turn “not tested” into “passed” in a README, pitch deck or portfolio description.
