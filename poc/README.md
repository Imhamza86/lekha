# Lekha architecture proof of concept

This is the first executable architecture slice: PostgreSQL row-level security (RLS) for business-scoped records.

## What this proves

- The application database role is not a superuser and cannot bypass RLS.
- A user context can read only businesses and customers for active memberships.
- Cross-business customer writes are denied by RLS.
- Composite foreign keys prevent a transaction in one business from referencing another business's customer.
- Missing identity context returns no business data.
- All fixtures are synthetic and disposable.

## What this does not prove

This is **not authentication** and is **not production-ready**. The app.user_id session setting is a trusted-server handoff for this local test. A real application must derive it from a cryptographically verified login session and set it transaction-locally on a server-only database connection. Never accept a user ID from browser input or expose database credentials to the browser.

The next milestone must choose and integrate an authentication provider, establish secure session handling, and test the complete authenticated API path. Business creation, invitations and membership administration are intentionally not granted to the runtime role in this slice.

## Requirements

- Docker Engine with the Compose plugin.
- No paid account, cloud service, API key or external database.

## Start locally

1. Copy .env.example to .env.
2. Add a strong local-only value for POSTGRES_PASSWORD in .env.
3. Start PostgreSQL:

~~~sh
docker compose -f docker-compose.poc.yml up -d
~~~

4. Run the isolation assertions:

~~~sh
docker compose -f docker-compose.poc.yml exec -T db psql -U postgres -d lekha_poc < poc/database/tests/tenant_isolation.sql
~~~

Expected final line: Tenant isolation checks: PASS.

The first startup runs the schema and synthetic fixtures automatically. To reset this disposable database and rerun initialization:

~~~sh
docker compose -f docker-compose.poc.yml down -v
docker compose -f docker-compose.poc.yml up -d
~~~

**Warning:** down -v permanently deletes this local proof-of-concept database. Never use it against real merchant data.

## Runtime connection

The app role is created as lekha_app with no login and no RLS bypass. A later backend integration will use a dedicated server-only login role with equivalent least-privilege grants. Do not grant the browser a database connection.

## Data model scope

This deliberately small model covers users, businesses, memberships, customers and transactions. It uses integer paise, positive amounts, per-business idempotency keys and tenant-safe customer foreign keys. It is not yet the complete accounting schema; audit events, correction/reversal policy, invitations, roles and retention remain future design work.
