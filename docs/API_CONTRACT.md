# Lekha — Initial API Contract

**Document ID:** LEKHA-API-001  
**Version:** 0.1  
**Status:** Proposed; implementation not started  
**Date:** 2026-12-01

---

## 1. Purpose

Define the initial server API boundary for Lekha's web client. This contract prevents the UI, AI model or speech provider from becoming the authority for financial records.

The endpoints are proposed resource shapes. They are not currently deployed.

## 2. API conventions

- Base path: `/api/v1`
- Transport: HTTPS in production.
- Payload format: JSON unless a documented upload endpoint is used.
- Authentication: managed session/token verified server-side.
- Business scope: every request operates within an authorised active business.
- Validation: runtime schema validation on the server.
- Money: integer paise in API payloads; UI formats INR.
- Dates: ISO `YYYY-MM-DD` for business dates; ISO 8601 UTC timestamps for instants.
- Writes: require an idempotency key.
- Errors: stable machine-readable code and human-readable message.
- No secret keys or provider credentials are sent to the browser.

## 3. Authentication and business context

Authentication is handled by the selected identity provider. The API must derive the actor from the verified session, not from a client-supplied user ID.

The client may request a business context, but the server must verify that the authenticated user has an active membership before every operation.

Never trust a `business_id` merely because it appears in a URL, body or header.

## 4. Proposed resources

### Businesses
- `GET /api/v1/businesses` — list businesses accessible to the user.
- `POST /api/v1/businesses` — create a business and owner membership atomically.
- `GET /api/v1/businesses/{businessId}` — read authorised business profile.
- `PATCH /api/v1/businesses/{businessId}` — update permitted profile fields.

### Customers
- `GET /api/v1/businesses/{businessId}/customers` — list/search customers.
- `POST /api/v1/businesses/{businessId}/customers` — create customer.
- `GET /api/v1/businesses/{businessId}/customers/{customerId}` — customer details and derived balance.
- `PATCH /api/v1/businesses/{businessId}/customers/{customerId}` — update permitted customer fields.
- `GET /api/v1/businesses/{businessId}/customers/{customerId}/transactions` — customer ledger history.

### Transactions
- `GET /api/v1/businesses/{businessId}/transactions` — paginated ledger with filters.
- `POST /api/v1/businesses/{businessId}/transactions` — create confirmed transaction.
- `GET /api/v1/businesses/{businessId}/transactions/{transactionId}` — transaction detail.
- `POST /api/v1/businesses/{businessId}/transactions/{transactionId}/corrections` — proposed correction endpoint; exact semantics depend on the correction ADR.

Avoid a generic hard-delete endpoint for posted financial transactions. Any correction/deletion policy must preserve traceability.

### Reports
- `GET /api/v1/businesses/{businessId}/reports/summary?from=YYYY-MM-DD&to=YYYY-MM-DD`
- `GET /api/v1/businesses/{businessId}/reports/trends?from=YYYY-MM-DD&to=YYYY-MM-DD&groupBy=day|week|month`

The server calculates totals. The client must not submit authoritative balances or report totals.

### Voice interpretation
- `POST /api/v1/voice/transcriptions` — optional provider adapter endpoint if server-side speech processing is selected.
- `POST /api/v1/transactions/interpret` — convert transcript/text into a proposed transaction structure.

Interpretation endpoints do not persist financial records.

### Ask Lekha
- `POST /api/v1/assistant/queries` — ask a question about the active business's authorised data.

The server retrieves/calculates business facts first. AI may explain those facts but cannot invent totals or bypass permissions.

## 5. Transaction creation payload

Proposed request:

```json
{
  "type": "credit",
  "amount_paise": 12500,
  "currency_code": "INR",
  "occurred_on": "2026-12-01",
  "customer_id": "customer-uuid",
  "note": "Groceries",
  "payment_method": "cash"
}
```

Idempotency key is supplied in the `Idempotency-Key` header. The server sets business_id, created_by, created_at and audit metadata itself.

The example UUID is illustrative only.

## 6. Proposed response shape

Success response:

```json
{
  "data": {
    "id": "transaction-uuid",
    "type": "credit",
    "amount_paise": 12500,
    "currency_code": "INR",
    "occurred_on": "2026-12-01",
    "customer_id": "customer-uuid",
    "created_at": "2026-12-01T12:00:00Z"
  },
  "request_id": "request-uuid"
}
```

The server returns the persisted resource only after the database transaction commits.

## 7. Error contract

Proposed error shape:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Choose a customer for this credit entry.",
    "field_errors": {
      "customer_id": "A customer is required."
    }
  },
  "request_id": "request-uuid"
}
```

Candidate codes:
- `UNAUTHENTICATED`
- `FORBIDDEN`
- `NOT_FOUND`
- `VALIDATION_ERROR`
- `CONFLICT`
- `IDEMPOTENCY_CONFLICT`
- `RATE_LIMITED`
- `PROVIDER_UNAVAILABLE`
- `INTERNAL_ERROR`

Do not expose database internals, stack traces, provider secrets or cross-tenant resource existence in error messages.

## 8. Pagination and filtering

- Use cursor-based pagination for large ledgers.
- Stable sort: `occurred_on DESC, created_at DESC, id DESC`.
- Limit page size on the server.
- Validate filter values and date ranges.
- Return active filters and pagination cursor in metadata.
- Avoid unbounded list endpoints.

## 9. Security requirements

- Authentication and business membership verified on every request.
- Resource ownership checked server-side.
- RLS enforced for database access.
- No service-role secret in browser code.
- Rate limit login, interpretation and assistant endpoints.
- Validate request body size and file uploads.
- Use CSRF protection appropriate to the session strategy.
- Apply secure CORS policy.
- Redact logs.
- Do not send raw financial records to an AI provider unless required and disclosed.
- Never allow an AI response to execute arbitrary SQL or call unrestricted tools.

## 10. AI action boundary

A future assistant may return a proposed action, for example a transaction draft. It must return a schema-validated proposal with confidence/uncertainty and missing fields.

The UI presents the proposal for review. User confirmation triggers a normal transaction API request. The transaction API independently validates the request. The model never receives database credentials or direct write access.

## 11. Versioning and compatibility

- Keep a versioned API prefix.
- Add fields compatibly where possible.
- Do not silently change money units or date semantics.
- Document breaking changes.
- Generate/validate API schemas in CI once implementation begins.

## 12. Open API decisions

- Cookie session vs bearer token for web requests.
- Exact authentication provider.
- Whether voice audio is uploaded or only transcripts.
- Rate limits and quotas.
- Exact correction endpoint semantics.
- Customer contact/consent fields.
- Export endpoint and asynchronous job design.

---
**Status:** API contract proposed; no endpoints are implemented or deployed.
