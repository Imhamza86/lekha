# Lekha — Initial Threat Model

**Document ID:** LEKHA-SEC-001  
**Version:** 0.1  
**Status:** Initial design review; requires update during implementation  
**Date:** 2026-12-01

---

## 1. Scope

This threat model covers the intended first public web MVP: user accounts, business workspaces, customers, financial transactions, voice capture, AI-assisted questions, exports and operational services.

It does not certify the current prototype. The current static server and localStorage app do not meet the target controls in this document.

## 2. Assets to protect

- Business transaction records.
- Customer names and contact details.
- Outstanding credit/repayment history.
- User credentials, sessions and recovery channels.
- Business membership and role information.
- Voice recordings/transcripts if collected.
- AI prompts and retrieved business context.
- Backups, exports and database credentials.
- Audit history and operational logs.

## 3. Trust boundaries

1. Browser ↔ application server.
2. Application server ↔ authentication provider.
3. Application server ↔ database.
4. Application server ↔ speech provider.
5. Application server ↔ AI provider.
6. User ↔ downloaded/exported files.
7. Developer workstation/CI ↔ production secrets and deployment.

All data arriving from the browser, speech recogniser, AI model or imported file is untrusted until validated.

## 4. Threat actors and failure sources

- Unauthenticated internet user.
- Authenticated user attempting cross-business access.
- Malicious or compromised browser extension/device.
- User submitting malformed or oversized input.
- Prompt-injection content in notes or imported data.
- Misconfigured RLS policy or privileged service key.
- Compromised third-party provider or dependency.
- Accidental operator error.
- Storage, network or provider outage.

## 5. Threat register

| ID | Threat | Impact | Required controls | Verification |
|---|---|---|---|---|
| SEC-001 | Cross-business data access | Critical privacy and financial exposure | Business membership checks, RLS, composite tenant-safe FKs | Two-business allow/deny integration tests |
| SEC-002 | Unauthenticated access to protected endpoints | Data disclosure or mutation | Server-side session verification and deny-by-default authorisation | Unauthenticated API tests |
| SEC-003 | Privileged database key exposed to browser | Complete data compromise | Server-only secret storage; never embed service role key in client bundle | Secret scan and built-bundle inspection |
| SEC-004 | Forged business/user identifiers | Cross-tenant writes | Derive actor from verified session; verify membership for every business context | Tampered request tests |
| SEC-005 | Duplicate transaction request | Incorrect balances and reports | Idempotency key, unique constraint and atomic transaction | Repeated-request integration test |
| SEC-006 | Incorrect/ambiguous voice interpretation | Wrong financial entry | Review-before-save, clarification and conservative parser | Phrase corpus and human review tests |
| SEC-007 | AI hallucination or prompt injection | False financial claims or unsafe actions | Server-calculated facts, constrained tools, schema validation, no direct model DB access | Adversarial prompt tests |
| SEC-008 | Malicious transaction note rendered as HTML | XSS/session theft | Output encoding, safe rendering, CSP and input limits | Stored-XSS test suite |
| SEC-009 | Export or backup leakage | Customer and financial data disclosure | Explicit user action, scope checks, secure download and retention controls | Export authorisation tests |
| SEC-010 | Malformed backup restore | Data loss/corruption | Versioned schema, strict validation, preview and atomic restore | Corrupt-file restore tests |
| SEC-011 | Speech provider processes sensitive audio | Privacy exposure | Explicit consent, minimisation, provider review and retention disclosure | Provider privacy review |
| SEC-012 | Excessive sensitive logging | Secondary data exposure | Structured redacted logs, no raw audio/tokens/transaction details by default | Log inspection |
| SEC-013 | Dependency compromise | Code execution or data theft | Lockfile, pinned dependencies, updates and vulnerability scans | CI dependency audit |
| SEC-014 | Database outage or accidental deletion | Service interruption/data loss | Backups, restore drills and incident runbook | Restore exercise |
| SEC-015 | Weak account recovery/session handling | Account takeover | Managed auth, secure cookies, recovery controls, rate limits | Auth security test |
| SEC-016 | Static server exposes source/config/test files | Unintended information disclosure | Public asset allowlist; separate private source and API | HTTP path enumeration test |

## 6. Security requirements

### Identity and access
- Verify identity server-side on every protected request.
- Deny by default.
- Verify membership for every business-scoped request.
- Define owner permissions before enabling additional roles.
- Use secure session handling and account recovery.

### Database
- Enable RLS on every exposed business-owned table.
- Set explicit grants and separate policies for each operation.
- Use composite foreign keys to prevent cross-business references.
- Keep service-role credentials server-only.
- Test allow and deny cases with pgTAP.
- Use atomic writes and idempotency.

### Application
- Validate every input at the server boundary.
- Encode untrusted text on output.
- Set request/body size limits and rate limits.
- Apply secure headers and a considered CSP.
- Keep errors useful but non-revealing.
- Protect state-changing requests against CSRF where the session model requires it.

### AI and speech
- Treat transcripts, prompts, AI outputs and imported notes as untrusted.
- Never give a model database credentials or unrestricted SQL access.
- Retrieve only data the authenticated user may access.
- Calculate authoritative totals outside the model.
- Require user confirmation before writes.
- Keep a typed/manual fallback.

### Operations
- Separate development, staging and production.
- Restrict CI/deployment secrets.
- Scan dependencies and container images.
- Monitor errors without collecting unnecessary sensitive data.
- Maintain incident, backup and restore procedures.

## 7. Highest-risk scenarios to test first

1. User A changes a URL/body business ID to access User B's records.
2. A transaction write is retried after a timeout.
3. A voice phrase has an ambiguous amount or customer.
4. An AI prompt asks the assistant to reveal another business's data.
5. A transaction note contains HTML/script payloads.
6. A user uploads a malformed or oversized backup.
7. A user attempts to download another business's export.
8. A production secret appears in a client bundle or Git history.

## 8. Residual risks and open questions

- Applicable privacy and data protection obligations need legal review before public launch.
- Provider data region and retention terms must be checked for every speech/AI service.
- Account recovery and staff access increase the threat surface.
- Offline sync introduces conflict and replay risks.
- Device loss may expose cached data if offline storage is later added.

## 9. Release gate

No real merchant financial data should be accepted until:
- Cross-business access tests pass.
- Authentication and session review passes.
- Secrets are verified absent from client assets.
- Backup restore has been demonstrated.
- AI and speech data handling is documented.
- Critical security findings are closed.
- Incident response and support ownership are defined.

---
**Status:** Initial threat model; update it as architecture and provider choices become final.
