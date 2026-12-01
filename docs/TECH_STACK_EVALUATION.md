# Lekha — Technology Stack Evaluation

**Document ID:** LEKHA-TECH-001  
**Version:** 1.0  
**Status:** Recommendation proposed; final hosting/budget approval pending  
**Date:** 2026-12-01

---

## 1. Decision context

Lekha is evolving from a static browser-local prototype into a responsive web product that may eventually store real small-business financial records.

The stack must support:
- Mobile-first, responsive user experience.
- Secure user accounts and business-level data isolation.
- Relational financial records and atomic updates.
- Server-side validation and reporting calculations.
- Voice and AI provider integrations behind replaceable adapters.
- Automated testing, migrations and repeatable deployment.
- A development workflow manageable by a small student-led team.
- A realistic path from low-cost development to paid production hosting.

This evaluation is a recommendation, not an implementation claim.

## 2. Architecture direction

**Recommended direction:** a modular monolith, not microservices.

A single web application and a managed relational database are sufficient for the first product. Keep domain modules separated in code. Extract services only when a demonstrated scaling or operational need justifies the added complexity.

## 3. Candidate stack

| Layer | Recommended candidate | Why | Main caution |
|---|---|---|---|
| Web framework | Next.js App Router | Integrated React web app, server rendering and route handlers | More framework concepts than the current vanilla prototype |
| Language | TypeScript | Safer domain contracts and refactoring | Requires disciplined types and runtime validation |
| UI | React + Tailwind CSS | Reusable accessible components and responsive layouts | Avoid building a pile of unreviewed component dependencies |
| Forms/validation | Zod or equivalent schema validation | Shared structured validation at boundaries | Validation must still be enforced on the server |
| Backend/API | Next.js Route Handlers and server-only application services | One deployable app with clear server boundaries | Keep financial rules out of UI components and route handlers |
| Database | PostgreSQL | Transactions, constraints, relations, indexes and reporting queries | Requires migrations and backup discipline |
| Auth | Supabase Auth as candidate | Managed identity integrated with Postgres and RLS | Session/SSR integration and policies must be implemented and tested correctly |
| Data access | Server-side Supabase client / SQL migrations | Managed Postgres and controlled access | Never ship service-role secrets to the browser |
| Testing | Node test runner or Vitest; Playwright for browser journeys; pgTAP for RLS | Unit, integration, end-to-end and database-policy coverage | Tests must exercise actual app/domain paths |
| CI | GitHub Actions | Repository-native automation | Pin action versions/SHAs and keep workflows maintained |
| Deployment | Docker-capable Node host; Vercel Pro is a convenience option | Next.js supports Node and Docker deployment | Provider pricing, data region, backups and production terms must be checked |
| Monitoring | Provider logs + privacy-conscious error monitoring | Operational visibility | Do not log audio, credentials or unnecessary transaction data |

## 4. Why Next.js rather than a separate React SPA and API?

A React/Vite frontend plus a separate Node API is viable. For the first product, however, it creates two deployable applications, two runtime configurations and more integration work.

Next.js provides a single application boundary with:
- React-based screen composition.
- Server and client component separation.
- Route handlers for HTTP APIs.
- Node.js or Docker deployment options.

This keeps the initial system simpler while still allowing the domain layer to remain independent of the framework.

Official references:
- Next.js App Router: https://nextjs.org/docs/app
- Next.js Route Handlers: https://nextjs.org/docs/app/getting-started/route-handlers
- Next.js deployment options: https://nextjs.org/docs/app/getting-started/deploying

## 5. Why PostgreSQL and Supabase are the leading database/auth candidate

Lekha's records are relational:
- A user belongs to one or more businesses.
- A business has customers and transactions.
- A transaction may reference a customer.
- Reports aggregate transaction records.
- Audit events relate to changes.

PostgreSQL provides relational constraints and transactions suitable for this domain.

Supabase is a candidate managed Postgres/Auth platform. Its Row Level Security can enforce row-level policies in the database. This is useful defence in depth for a multi-business application, but only if grants, policies, indexes and allow/deny tests are designed correctly.

Official RLS guidance explicitly recommends enabling RLS for exposed tables, defining grants and per-operation policies, and testing policies with `supabase test db`:
- https://supabase.com/docs/guides/database/postgres/row-level-security

**Security rule:** no browser code may contain a Supabase service-role/secret key. All business data access must use a correctly scoped authenticated identity and tested policies. A server-side privileged key, if ever required for a narrow administrative job, must be isolated and never used as a shortcut around user/business authorisation.

## 6. Hosting and cost reality

Current public pricing pages reviewed on 2026-12-01:

### Supabase
- Free: $0, 500 MB database, 1 GB file storage; free projects may be paused after one week of inactivity; no automatic database backups.
- Pro: starts at $25/month and includes daily backups retained for 7 days.
- Point-in-time recovery is an additional paid option.

Sources:
- https://supabase.com/pricing
- https://supabase.com/docs/guides/platform/backups
- https://supabase.com/kb/faqs/platform/free-plan-backups

### Vercel
- Hobby: $0/month and described as for personal, non-commercial use.
- Pro: $20/month, with included usage credit; taxes and usage beyond included allowances may apply.

Source:
- https://vercel.com/pricing

**Implication:** do not assume free tiers are suitable for a real merchant pilot. Free Supabase has no automatic backups and can pause inactive projects. Vercel Hobby is not the right plan for a commercial production service. A convenient managed setup using Vercel Pro and Supabase Pro starts around $45/month before taxes and usage, based on the current listed starting prices.

A lower-cost Docker-capable host may be appropriate, but we must compare total cost, data location, database operations, TLS, backups, monitoring and restore process—not just the headline monthly fee.

No paid plan should be purchased until the hosting budget and launch model are agreed.

## 7. Voice and AI provider strategy

Do not hardwire the product to one speech or AI provider.

### Voice
- Define a `SpeechToTextProvider` interface.
- Keep microphone capture and transcript editing in the client.
- Send audio only to a configured provider with clear consent and retention disclosures.
- Build a benchmark set of real merchant phrases in Hindi, Marathi and Indian English.
- Measure word error, amount extraction, customer-name accuracy, latency and failure rate.
- Keep typed entry available regardless of provider status.

Do not assume a general speech benchmark guarantees accurate recognition of rupee amounts, shop names, Marathi/Hinglish code-switching or noisy-shop audio.

### AI
- Define a provider-neutral assistant adapter.
- Keep all authoritative financial calculations in tested application/domain services or SQL.
- Supply the AI only with the minimum business-scoped facts needed to explain an answer.
- Use structured outputs and server-side validation for any proposed action.
- Require user review and confirmation before financial writes.
- Add rate limits, cost ceilings, timeouts, logging redaction and provider-failure fallback.

### OpenAI speech API note
The current official OpenAI speech-to-text documentation recommends the `gpt-transcribe` workflow for recorded speech and documents language hints/keywords. It also states that legacy `whisper-1`, `gpt-4o-transcribe` and related older models are scheduled for shutdown on 26 February 2027. This makes a provider adapter and a current-model evaluation important; do not start a new integration against a deprecated model.

Source: https://developers.openai.com/api/docs/guides/speech-to-text

No OpenAI speech model is selected here. Hindi/Marathi merchant-domain accuracy, live-stream behaviour, pricing and privacy must be benchmarked before selection.

## 8. Proposed repository structure

```text
lekha/
├── src/
│   ├── app/                  # Next.js routes, layouts and pages
│   │   └── api/              # HTTP route handlers
│   ├── components/           # Reusable UI components
│   ├── features/
│   │   ├── transactions/
│   │   ├── customers/
│   │   ├── reports/
│   │   ├── voice/
│   │   └── assistant/
│   ├── domain/               # Pure business rules and money/date logic
│   ├── application/          # Use cases and orchestration
│   ├── infrastructure/
│   │   ├── database/
│   │   ├── auth/
│   │   ├── speech/
│   │   └── ai/
│   └── lib/                  # Shared utilities and schemas
├── supabase/
│   ├── migrations/
│   └── tests/                # RLS / pgTAP tests
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── public/
├── docs/
├── .github/workflows/
├── Dockerfile
├── docker-compose.yml
├── package.json
└── README.md
```

This is a proposed structure, not a requirement to create every folder immediately. Start with the smallest structure that enforces the boundaries.

## 9. Proposed domain data model

Initial relational entities:
- `users` — authentication identity is managed by the identity provider.
- `businesses` — business workspace and locale/timezone.
- `business_memberships` — user-to-business relationship and role.
- `customers` — customer records scoped to a business.
- `transactions` — sale, expense, credit and repayment events.
- `audit_events` — actor, action, entity, timestamp and safe change metadata.
- `user_preferences` — language and interface preferences.

Important design rules:
- Every business-owned table has a `business_id`.
- Every business data query checks membership/authorisation.
- Every exposed table has explicit grants and RLS policies.
- Transaction amount uses integer paise (`amount_paise BIGINT`) for INR.
- Keep `occurred_on DATE` separate from `created_at TIMESTAMPTZ`.
- Store business timezone explicitly.
- Customer balances are derived from transaction events, not independently edited as a second source of truth.
- Corrections must create an audit trail; choose between audited amendments and reversal-plus-replacement before implementation.
- Add indexes for business-scoped access and common date/customer queries.

## 10. Alternatives considered

### React + Vite + separate Node API + PostgreSQL
**Pros:** explicit frontend/backend split; flexible deployment; clear API boundary.  
**Cons:** two applications, separate deployments/configuration and more integration work.  
**Verdict:** valid alternative if the product later needs a separate public API or independent clients.

### Firebase
**Pros:** managed auth, document database and client SDKs.  
**Cons:** relational ledger/reporting and multi-row financial operations need careful modelling; vendor-specific data model.  
**Verdict:** not preferred for a relational bookkeeping core.

### Supabase client-only data access
**Pros:** fast to prototype.  
**Cons:** increases the burden on RLS policies and risks moving business rules into the browser.  
**Verdict:** not sufficient as the sole architecture for Lekha's authoritative transaction workflows. Use server-side application services with database-enforced isolation.

### Microservices
**Pros:** independent scaling/deployment boundaries.  
**Cons:** operational complexity, distributed transactions and more failure modes.  
**Verdict:** reject for the initial product. A modular monolith is more appropriate.

## 11. Recommendation and decision status

**Recommended for a proof-of-architecture spike:**
- Next.js App Router + TypeScript.
- React + Tailwind CSS.
- Next.js Route Handlers.
- PostgreSQL via Supabase as the leading managed option.
- Supabase Auth candidate with server-side session handling.
- RLS on all exposed business tables, with pgTAP allow/deny tests.
- Docker-capable Node deployment; Vercel Pro as one hosted option, not a mandatory dependency.
- Provider-neutral speech and AI adapters.

**Not yet approved:**
- Paid hosting provider and plan.
- Database region.
- Authentication implementation details.
- Speech provider/model.
- AI provider/model.
- Offline-first strategy.
- Monthly operating budget.

## 12. Decision gate before implementation

Before committing to the stack:
1. Confirm monthly budget and whether any paid plan is acceptable.
2. Confirm whether the first pilot will store real merchant financial data.
3. Compare provider data regions and applicable privacy requirements.
4. Build a small proof of concept for authentication + business RLS.
5. Run cross-business deny tests.
6. Verify migrations, backup export and restore.
7. Deploy a protected test environment and exercise it from Android and desktop.
8. Record accepted choices in individual ADRs.

---
**Recommendation owner:** Lekha project  
**Review trigger:** Before M2 engineering foundation begins.


## Free-first operating policy (approved)

**Initial operating budget: ₹0/month.** The project is student-led and pre-revenue. Do not require paid subscriptions, paid APIs, paid hosting tiers or a credit card to complete local development and the initial portfolio/demo milestones.

- Prefer open-source tools, local development, free GitHub features and free service tiers where their current terms permit the intended use.
- Keep the architecture provider-independent so that a paid provider can be introduced later without rewriting core business logic.
- Treat free-tier quotas, sleep/pausing, storage limits, backup limitations, rate limits and commercial-use restrictions as engineering constraints; document them rather than assuming free means production-grade.
- Use synthetic/demo data during free-tier development and early demonstrations. Do not invite real merchants to store sensitive financial or customer data until authentication, tenant isolation, backups, recovery, privacy and operational support are ready.
- No paid service may be activated without an explicit budget decision by the project owner.
- Re-evaluate cost only when there is a concrete trigger: validated merchant demand, a required reliability/security capability unavailable on free tiers, sustained usage approaching limits, or revenue/funding to support operations.
- Before any upgrade, compare at least one free/open-source alternative, estimate monthly and usage-based costs, identify cancellation/export paths, and obtain approval.

The ₹0 target is an operating constraint for the current phase, not a promise that a production service with real users can remain free indefinitely.
