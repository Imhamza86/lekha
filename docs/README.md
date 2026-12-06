# Lekha — Project Documentation

This folder contains the working product and engineering documentation for Lekha. Documents are versioned with the code and should be updated when implementation or product decisions change.

## Product foundation

| Document | Purpose | Status |
|---|---|---|
| [Existing System Audit](EXISTING_SYSTEM_AUDIT.md) | Source-level review of the current prototype, risks and verification status | Source audit complete; runtime checks pending |
| [Product Requirements Document](PRODUCT_REQUIREMENTS_DOCUMENT.md) | Users, scope, functional requirements and acceptance criteria | Initial baseline; needs product validation |
| [Product Development Roadmap](PRODUCT_ROADMAP.md) | Milestones, priorities and release gates | Initial sequence |
| [Architecture Decision Register](ARCHITECTURE_DECISIONS.md) | Architecture principles and decisions awaiting evidence | Stack decisions open |
| [User Journeys](USER_JOURNEYS.md) | End-to-end merchant workflows | Proposed; validate with merchants |
| [Product UX and Design Specification](PRODUCT_DESIGN_SPECIFICATION.md) | Navigation, screen inventory, interactions, responsive and accessibility rules | Proposed design foundation |
| [Quality Verification Plan](QUALITY_VERIFICATION_PLAN.md) | Test strategy, evidence and release gates | Baseline |\n| [Technology Stack Evaluation](TECH_STACK_EVALUATION.md) | Framework, database, hosting, provider and cost evaluation | Recommendation proposed; budget/hosting approval pending |\n| [Database Design Specification](DATABASE_DESIGN.md) | Proposed tenant-safe relational model, money/date rules, RLS and audit trail | Logical model only; no migrations executed |\n| [API Contract](API_CONTRACT.md) | Proposed authenticated API resources, payloads, errors and AI boundaries | Contract draft; no endpoints implemented |\n| [Threat Model](THREAT_MODEL.md) | Assets, trust boundaries, attack scenarios and security release gates | Initial model; update during implementation |\n| [Merchant Research Plan](MERCHANT_RESEARCH_PLAN.md) | Interview guide, usability tasks and product validation rules | Proposed; research not yet conducted |\n| [Free-first Operating Policy](TECH_STACK_EVALUATION.md) | ₹0 initial budget, free-tier constraints and explicit upgrade gates | Approved project constraint |\n| [ADR-0001 — Modular Monolith](adr/0001-modular-monolith-and-platform.md) | Proposed web-first modular-monolith direction | Proposed; validation gate pending |

## Current working decisions

- **Approach:** Evolve the existing prototype; preserve validated product value and replace weak foundations.
- **Platform:** Responsive web application first.
- **Priority:** Quality and reliability over speed or feature count.
- **Financial integrity:** Backend validation and authoritative calculations before production use.
- **Voice:** Primary convenience, never the only way to use the product.
- **AI:** Grounded in authorised business data; no unconfirmed financial writes.

## Document governance

1. Requirements describe what the product must do.
2. User journeys describe how users accomplish their jobs.
3. Design specification describes interaction and presentation behaviour.
4. Architecture records technical decisions and trade-offs.
5. Quality plan defines how we prove behaviour.
6. Roadmap sequences the work.
7. Audit records what exists and what has actually been verified.

A proposed requirement is not an implemented feature. A source-level inspection is not a runtime test. A successful CI run is not a security certification or proof of production readiness.

## Current status

Lekha is still a prototype under evolution. The current main branch remains the hackathon baseline. Product foundation work is isolated on the `product-foundation` branch for review before integration.
