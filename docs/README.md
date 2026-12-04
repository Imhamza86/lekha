# Lekha documentation

This directory is the source of truth for product intent, engineering decisions and verification status. Documents are versioned with the code and must be updated when decisions or implementation change.

## Product and engineering documents

| Document | What it covers | Current status |
|---|---|---|
| [Product requirements](PRODUCT_REQUIREMENTS_DOCUMENT.md) | Target users, problem, scope, requirements and acceptance criteria | Initial baseline; validate with merchants |
| [User journeys](USER_JOURNEYS.md) | Merchant tasks and end-to-end workflows | Proposed |
| [Product design specification](PRODUCT_DESIGN_SPECIFICATION.md) | Navigation, screen inventory, interaction, responsive and accessibility rules | Proposed |
| [Product roadmap](PRODUCT_ROADMAP.md) | Milestones, priorities and release gates | Initial sequence |
| [Existing-system audit](EXISTING_SYSTEM_AUDIT.md) | Current prototype structure, risks and gaps | Source audit; runtime gaps remain |
| [Architecture decisions](ARCHITECTURE_DECISIONS.md) | Technical principles and decisions | Under evaluation |
| [Technology stack evaluation](TECH_STACK_EVALUATION.md) | Framework, database, hosting and cost trade-offs | Proposed; no paid commitment |
| [Database design](DATABASE_DESIGN.md) | Proposed relational model, tenancy, money/date rules and access controls | Logical design; no migrations executed |
| [API contract](API_CONTRACT.md) | Proposed authenticated resources, payloads and error model | Draft; endpoints not implemented |
| [Threat model](THREAT_MODEL.md) | Assets, trust boundaries, abuse cases and security gates | Initial model |
| [Quality verification plan](QUALITY_VERIFICATION_PLAN.md) | Test strategy, evidence and release criteria | Baseline |
| [Merchant research plan](MERCHANT_RESEARCH_PLAN.md) | Interview guide, usability tasks and validation | Proposed; research not yet conducted |
| [Engineering guide](ENGINEERING_GUIDE.md) | Local setup, change protocol, financial data rules and PR expectations | Working guidance |
| [ADR-0001 — modular monolith](adr/0001-modular-monolith-and-platform.md) | Proposed web-first platform direction | Proposed; validation gate pending |

## Current product principles

- Start with real merchant problems, not a feature checklist.
- Make common tasks understandable without accounting expertise.
- Voice is an input option, never the only way to use the product.
- Financial calculations must be deterministic and based on validated records.
- Ambiguous transactions require user review and explicit confirmation.
- Security, data ownership and recovery are foundational requirements.
- Keep the initial operating budget at ₹0; any paid dependency requires explicit approval.

## Document governance

1. Requirements define what the product must do.
2. Journeys define how users accomplish their jobs.
3. Design specifications define interaction and presentation behaviour.
4. Architecture records technical decisions and trade-offs.
5. The quality plan defines how behaviour is verified.
6. The roadmap sequences delivery and release gates.
7. The audit records what exists and what has actually been checked.

A proposed requirement is not an implemented feature. A source inspection is not a runtime test. A passing CI run is not browser validation, security certification or proof of production readiness.

## Project status

This repository contains the original Lekha prototype and its maintenance work. The separate next-generation product is to be developed independently, using this prototype and these documents as reference material—not by continually expanding the hackathon codebase.
