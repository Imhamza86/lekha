# Lekha — Database Design Specification

**Document ID:** LEKHA-DATA-001  
**Version:** 0.1  
**Status:** Proposed logical model; SQL migrations not approved  
**Date:** 2026-12-01

---

## 1. Purpose and scope

Define the initial relational data model for a multi-business bookkeeping product. This is a logical design, not an executable migration. Exact SQL, provider-specific types and RLS policies must be reviewed and tested before implementation.

## 2. Data principles

- PostgreSQL is the leading database candidate.
- Every business-owned record is explicitly scoped to a business.
- User identity comes from the authentication provider; do not duplicate passwords.
- Monetary amounts are stored as integer paise for INR.
- Store event date separately from record creation timestamp.
- Customer balances are derived from ledger transactions.
- Financial writes and their audit event are atomic.
- Financial corrections must be traceable.
- RLS and application-level authorisation are both required.
- No service-role secret is exposed to the browser.

## 3. Entity relationship overview

```mermaid
erDiagram
  AUTH_USERS ||--o| PROFILES : has
  AUTH_USERS ||--o{ BUSINESS_MEMBERSHIPS : joins
  BUSINESSES ||--o{ BUSINESS_MEMBERSHIPS : has
  BUSINESSES ||--o{ CUSTOMERS : owns
  BUSINESSES ||--o{ TRANSACTIONS : records
  CUSTOMERS o|--o{ TRANSACTIONS : relates_to
  AUTH_USERS ||--o{ TRANSACTIONS : creates
  AUTH_USERS ||--o{ AUDIT_EVENTS : performs
  BUSINESSES ||--o{ AUDIT_EVENTS : scopes
```

## 4. Proposed tables

### 4.1 profiles

| Column | Type | Rules |
|---|---|---|
| id | UUID | Primary key; references auth.users(id) |
| display_name | TEXT | Optional; length limited |
| preferred_language | TEXT | Validated supported language code |
| created_at | TIMESTAMPTZ | Server-generated |
| updated_at | TIMESTAMPTZ | Server-maintained |

No password or authentication secret is stored in this table.

### 4.2 businesses

| Column | Type | Rules |
|---|---|---|
| id | UUID | Primary key |
| name | TEXT | Required, trimmed, bounded length |
| business_type | TEXT | Controlled value or validated custom value |
| currency_code | CHAR(3) | Default INR; MVP should support INR only |
| timezone | TEXT | Required IANA timezone |
| created_at | TIMESTAMPTZ | Server-generated |
| updated_at | TIMESTAMPTZ | Server-maintained |
| archived_at | TIMESTAMPTZ | Nullable |

Business deletion/retention behaviour needs a separate policy. Avoid hard-deleting financial history by default.

### 4.3 business_memberships

| Column | Type | Rules |
|---|---|---|
| business_id | UUID | FK businesses(id) |
| user_id | UUID | FK auth.users(id) |
| role | TEXT | Initial role proposal: owner |
| status | TEXT | active / invited / revoked |
| created_at | TIMESTAMPTZ | Server-generated |

Constraints:
- Primary key or unique constraint on (business_id, user_id).
- Enforce exactly one initial owner at business creation.
- Do not enable staff roles until role permissions are specified.
- Membership changes must be auditable.

### 4.4 customers

| Column | Type | Rules |
|---|---|---|
| id | UUID | Primary key |
| business_id | UUID | Required FK businesses(id) |
| name | TEXT | Required, trimmed, bounded length |
| phone | TEXT | Nullable; normalised if collected |
| notes | TEXT | Nullable, bounded length |
| created_at | TIMESTAMPTZ | Server-generated |
| updated_at | TIMESTAMPTZ | Server-maintained |
| archived_at | TIMESTAMPTZ | Nullable |

Constraints:
- Unique (business_id, id) to support composite tenant-safe foreign keys.
- Do not make customer name globally unique.
- Duplicate detection should warn about likely matches; it should not silently merge records.
- Archived customers remain visible in historical transaction details.

### 4.5 transactions

| Column | Type | Rules |
|---|---|---|
| id | UUID | Primary key |
| business_id | UUID | Required FK businesses(id) |
| customer_id | UUID | Nullable; required for credit/payment |
| created_by | UUID | FK auth.users(id) |
| type | TEXT | sale / expense / credit / payment; controlled |
| amount_paise | BIGINT | Required, greater than zero |
| currency_code | CHAR(3) | INR in initial MVP |
| occurred_on | DATE | Business event date |
| note | TEXT | Nullable, bounded length |
| payment_method | TEXT | Controlled value or nullable |
| idempotency_key | UUID | Required for write API; unique within business |
| created_at | TIMESTAMPTZ | Server-generated |
| updated_at | TIMESTAMPTZ | Server-maintained if amendments are allowed |
| correction_group_id | UUID | Nullable; reserved until correction policy is decided |

Constraints:
- Unique (business_id, idempotency_key).
- Composite FK (business_id, customer_id) to customers(business_id, id), preventing cross-business customer references.
- Credit and payment require customer_id.
- Amount must be positive; never store negative amounts to represent transaction type.
- Type must be in the controlled list.
- Store paise as an integer; ₹125.50 is 12550.
- Do not trust client-provided business_id, created_by, created_at or derived balances.

**Correction policy remains open:** choose between audited amendment records or immutable reversal-plus-replacement entries before writing production migrations. The schema must not permit silent loss of the original financial fact.

### 4.6 audit_events

| Column | Type | Rules |
|---|---|---|
| id | UUID | Primary key |
| business_id | UUID | Required FK businesses(id) |
| actor_user_id | UUID | FK auth.users(id), nullable only for defined system events |
| entity_type | TEXT | Controlled value |
| entity_id | UUID | ID of affected entity |
| action | TEXT | Controlled action |
| before_data | JSONB | Optional, minimise sensitive fields |
| after_data | JSONB | Optional, minimise sensitive fields |
| request_id | UUID | Correlation identifier |
| created_at | TIMESTAMPTZ | Server-generated |

Rules:
- Append-only for application roles.
- No ordinary user-facing update/delete path.
- Record who changed what and when.
- Avoid copying unnecessary personal data into audit JSON.
- Insert the event in the same database transaction as the financial mutation.

## 5. Financial calculations

### Outstanding customer credit

For a customer within one business:

`outstanding_paise = SUM(credit.amount_paise) - SUM(payment.amount_paise)`

This is a derived value, not a separately mutable balance field.

Policy must define how overpayment is represented. Do not silently clamp a negative result to zero.

### Sales and expenses

- Sales total = sum of sale transactions for the selected business and period.
- Expense total = sum of expense transactions for the selected business and period.
- Sales minus expenses is a simple recorded difference, not formal accounting profit.
- Credit and repayment totals remain separately reported; they are not silently counted as cash sales.

### Dates

- `occurred_on` represents the merchant's chosen business date.
- `created_at` represents when the server persisted the record.
- Date range boundaries use the business timezone.
- Store timestamps in UTC; convert for display.
- Avoid using client device timezone as the authoritative business timezone.

## 6. Indexes

Initial candidate indexes:
- `business_memberships(user_id, business_id)`
- `customers(business_id, name)`
- `transactions(business_id, occurred_on DESC)`
- `transactions(business_id, customer_id, occurred_on DESC)`
- `transactions(business_id, type, occurred_on DESC)`
- Unique `transactions(business_id, idempotency_key)`
- `audit_events(business_id, created_at DESC)`
- `audit_events(entity_type, entity_id, created_at DESC)`

Final indexes must be validated against real query plans and expected data volume.

## 7. Tenant isolation and RLS

For every exposed business table:
1. Enable RLS.
2. Set explicit grants for anon/authenticated roles.
3. Define separate SELECT, INSERT, UPDATE and DELETE policies where applicable.
4. Verify membership in the referenced business.
5. Enforce composite tenant-safe foreign keys.
6. Add indexes used by policies.
7. Write pgTAP allow and deny tests.
8. Test two unrelated businesses and users attempting cross-tenant access.

Do not assume RLS is correct because a query works for the owner account. Prove both allowed and denied cases.

## 8. Transaction atomicity

A financial write should:
1. Authenticate the actor.
2. Verify active business membership.
3. Validate input and idempotency key.
4. Validate customer belongs to business if supplied.
5. Insert transaction.
6. Insert audit event.
7. Commit both together.
8. Return the persisted record.

If any step fails, roll back the entire transaction. A success response is returned only after commit.

## 9. Data lifecycle and privacy

Decisions still required:
- Customer contact fields collected and purpose.
- Retention period for financial records.
- Account closure and business deletion.
- Export format and scope.
- Backup retention and restore testing.
- Data residency and provider processing region.
- Whether AI conversation history is retained.
- How to redact personal data while retaining legally/operationally required audit evidence.

## 10. Migration and test requirements

- All schema changes are versioned migrations.
- Migrations are reviewed and run in CI against a disposable database.
- RLS policies and grants live in migrations.
- pgTAP tests prove allow and deny cases.
- Integration tests verify constraints, idempotency and atomicity.
- Backup restore is tested before pilot release.

## 11. Open decisions before SQL implementation

1. Final hosting/database provider and region.
2. One owner per business for MVP or multiple memberships.
3. Financial correction/reversal model.
4. Overpayment policy.
5. Customer archival and deletion policy.
6. Required transaction categories and payment methods.
7. Offline write and sync expectations.
8. Data retention and export policy.

---
**Status:** Logical model proposed; no database has been provisioned and no migration has been run.
