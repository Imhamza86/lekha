# ADR-0002 — Multi-Platform Client Delivery Strategy

- **Status:** Proposed
- **Date:** 2026-12-01
- **Decision owner:** Lekha project

## Context

The product owner has set the intended delivery order:

1. Web application first.
2. Android application second.
3. Windows desktop application third.
4. macOS desktop application fourth.

The long-term goal is a consistent Lekha experience across these platforms. The project has a ₹0/month initial operating budget and a small student-led development capacity. Building four independent products or four separate backends would multiply maintenance and security work.

## Requirements

- The web application is the first complete product and reference client.
- All clients use the same authoritative backend, identity system, business permissions and financial rules.
- A transaction must not behave differently merely because it was entered on another platform.
- Platform-specific capabilities (microphone, notifications, file access, installation, desktop shortcuts) should use appropriate native interfaces.
- Keep platform-specific complexity out of the bookkeeping domain.
- Do not commit to paid SDKs, hosting or distribution services without approval.
- Do not promise offline writes until conflict resolution, idempotency and recovery are proven.

## Proposed decision

Adopt a **shared-backend, API-first, multi-client architecture** with the following rollout:

### 1. Web — first

Build the responsive web application as the first complete product. Treat it as the reference implementation for workflows, API contracts and accessibility. Evaluate installable PWA capabilities as an enhancement, not as a substitute for a complete web product.

### 2. Android — second

After the web product and API contracts are stable, choose native Android or a cross-platform framework in a separate ADR. The choice must be based on voice capture quality, device support, offline requirements, accessibility, performance on entry-level devices and long-term maintenance.

### 3. Windows — third

Evaluate an installable web app against a desktop shell such as Tauri or another suitable option. Reuse the web experience and shared contracts where that produces a reliable desktop product. Add desktop-specific capabilities only when justified.

### 4. macOS — fourth

Extend the verified desktop foundation to macOS, with platform-specific conventions, permissions, packaging, signing and update behaviour handled deliberately.

## Shared architecture boundaries

- **One backend:** identity, business membership, authorisation, transactions and reports remain server-authoritative.
- **Stable API contracts:** every client calls documented server endpoints; clients never connect directly to the production database.
- **Shared domain contracts:** reuse schemas, types, validation definitions and pure business rules where technically appropriate. The server remains authoritative even when clients reuse validation for immediate feedback.
- **Platform adapters:** microphone, notifications, local files, secure storage and app lifecycle are isolated behind client-specific adapters.
- **Consistent design system:** shared tokens and interaction principles, with platform-native navigation and controls where appropriate.
- **No client-side trust:** a client-supplied business ID or user ID is never sufficient authorisation.

## Options considered

1. **Four independent applications and backends:** rejected due to duplicated rules, data inconsistency and high maintenance/security cost.
2. **One responsive web application only:** insufficient for the stated long-term Android and desktop goals.
3. **Shared backend with progressively delivered clients:** preferred; balances consistency with platform-specific quality.
4. **One cross-platform UI framework for every platform from day one:** not selected; it would add framework constraints before the web workflows and native requirements are understood.

## Consequences

Positive:
- One source of truth for financial records and access control.
- Platform rollout can happen incrementally.
- Clients can evolve without rewriting the ledger and permission model.
- Platform-specific decisions can be made using real web-product evidence.

Trade-offs:
- API contracts and backwards compatibility become important.
- Shared types and domain packages need careful boundaries.
- Each additional platform still requires device testing, packaging, accessibility and release maintenance.
- Some UI and native integrations will necessarily differ by platform.

## Validation gates

Before starting Android:
- Web core workflows are stable and tested.
- API contracts are documented.
- Authentication and tenant isolation are proven end-to-end.
- Mobile web performance and voice limitations are measured.
- Android framework choice is recorded in an ADR.

Before starting Windows:
- Web client and API contracts are stable.
- Desktop-specific requirements are known.
- Packaging, signing, update and secure-storage approach is evaluated.

Before starting macOS:
- Windows desktop architecture is validated.
- macOS-specific packaging, signing/notarisation, permissions and update requirements are tested.

## Review triggers

Revisit this strategy if user research shows a different platform priority, a platform requires a substantially different interaction model, or shared client code materially harms performance, accessibility or maintainability.

---

This ADR records the proposed delivery strategy. It does not claim that any platform beyond the current prototype exists or is ready for release.
