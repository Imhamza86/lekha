# Lekha — Product UX and Design Specification

**Document ID:** LEKHA-DESIGN-001  
**Version:** 0.1  
**Status:** Proposed foundation; no visual implementation approved yet  
**Date:** 2026-12-01  
**Platform:** Responsive web, mobile-first

---

## 1. Design objective

Make everyday bookkeeping feel understandable and quick for a neighbourhood business owner. Lekha should feel like a dependable business tool: warm, calm, clear and respectful of the user's time.

The design must not imitate a generic analytics dashboard or prioritise decorative effects over speed, legibility and trust.

## 2. Design principles

1. **Clarity over density:** Show the next useful action, not every possible metric.
2. **Mobile-first:** The phone layout is a first-class product, not a squeezed desktop view.
3. **Voice is optional:** Every important task has a typed/form-based path.
4. **Financial confidence:** Amount, transaction type, customer and date are visible before confirmation.
5. **No silent mutations:** Financial changes always have explicit confirmation.
6. **Respectful language:** Use familiar wording such as sale, expense and udhaar; explain technical terms.
7. **Honest reporting:** Label what a number includes and what it does not.
8. **Accessible by default:** Semantic controls, keyboard access, readable contrast and screen-reader feedback.
9. **Fast under pressure:** Keep core actions short and resilient to interruptions.
10. **Consistent behaviour:** Similar actions should look and behave the same across screens.

## 3. Visual direction

The current prototype's warm cream, forest green and restrained orange direction is a useful starting point. It is not yet a final design system.

Proposed design character:
- Warm neutral page background.
- High-contrast text.
- Deep green as the primary action colour.
- Muted orange for secondary emphasis and caution.
- Restrained gold for credit-related states.
- Clear surfaces and subtle borders.
- Minimal shadows; avoid heavy glassmorphism and neon.
- Typography with strong numeric legibility and good Devanagari support.

Design tokens must be centralised and tested in both light and dark themes. Colour alone must never communicate transaction type or error state.

## 4. Navigation and information architecture

### Primary destinations
1. **Home** — today's overview and quick actions.
2. **Ledger** — all transactions, search and filters.
3. **Customers** — customer list, balances and histories.
4. **Reports** — period summaries and trends.
5. **Ask Lekha** — questions about the active business's records.
6. **Settings** — business profile, language, preferences, data export and account controls.

Desktop:
- Persistent side navigation.
- Main workspace with clear page title and primary action.

Mobile:
- Compact top bar with active business identity.
- Bottom navigation for the most-used destinations.
- Secondary destinations available through a clearly labelled “More”/navigation action; do not squeeze six tiny destinations into the bottom bar.
- Primary “Add” action remains easy to reach without obscuring content or keyboard focus.

The final mobile navigation pattern must be usability-tested. A five-item bottom bar plus a More destination is the initial hypothesis.

## 5. Screen inventory

| Screen | Primary purpose | Main content | Primary action |
|---|---|---|---|
| Welcome / sign-in | Access product | Product explanation, sign-in/create account | Continue |
| Business setup | Configure workspace | Business name, type, locale | Create workspace |
| Home | Understand today's activity | Sales, expenses, credit due, recent entries, quick actions | Add transaction |
| Add transaction | Record event | Voice/typed capture and structured form | Review |
| Review transaction | Verify proposal | Type, amount, date, customer, note, method | Confirm save |
| Ledger | Find records | Search, filters, transaction list | Open record |
| Transaction detail | Inspect/correct record | Full values, history, actions | Correct record |
| Customers | Find customer | Search, balance, recent activity | Add customer |
| Customer detail | Manage relationship | Balance, history, contact details | Record credit/repayment |
| Reports | Understand period | Period selector, totals, charts, supporting entries | Export |
| Ask Lekha | Ask record-based questions | Prompt, answer, period/source details | Ask |
| Settings | Manage preferences/data | Profile, language, theme, export, privacy | Save setting |
| Empty states | Explain how to begin | Helpful copy and relevant action | Add first record |
| Error states | Recover safely | What failed, whether data was saved, retry | Retry or use fallback |

## 6. Core components

- App shell and responsive navigation.
- Business switcher/identity.
- Page heading and contextual action.
- Metric card with label, value, period and explanation.
- Transaction row/card with type, amount, date and customer.
- Customer balance card.
- Search and filter controls.
- Voice capture control with explicit listening state.
- Transaction composer.
- Review/confirmation panel.
- Toast or inline status message.
- Empty, loading, error and offline states.
- Dialog with focus management.
- Date-range selector.
- Data export/import panel.
- Assistant answer with supporting record link.

Components should be documented with default, hover, focus, disabled, loading, success, warning and error states where applicable.

## 7. Transaction composer requirements

The composer must support:
- Voice phrase.
- Typed natural-language phrase.
- Structured manual entry.
- Transaction type.
- Amount in INR.
- Date.
- Optional note/category.
- Customer association for credit and repayment.
- Payment method where relevant.

Rules:
- Never hide the amount or transaction type in a collapsed detail.
- Do not guess a customer when there are ambiguous matches.
- Show missing required fields clearly.
- Preserve draft content when voice or network operations fail.
- Do not show “Saved” until the server confirms the write.

## 8. Review and confirmation

The review screen is a trust-critical component.

It must show:
- “What happened?” — transaction type.
- Amount in a prominent, readable format.
- Date.
- Customer, if relevant.
- Note/category.
- Payment method, if relevant.
- Source indicator such as “Voice suggestion” or “Manual entry”.
- Clear Edit and Confirm actions.

For low-confidence interpretation, show exactly which field needs attention. Never present an uncertain suggestion as a completed fact.

## 9. Dashboard requirements

The home screen should answer:
- How much sales have been recorded today?
- How much expense has been recorded today?
- How much customer credit remains outstanding?
- What happened recently?
- What can I do next?

Avoid implying that sales less expenses is formal profit. If shown, label it “Sales minus recorded expenses” and explain exclusions.

## 10. Ledger requirements

- Search by customer, note, type and supported reference fields.
- Filter by type and explicit date range.
- Show total result count and active filters.
- Provide a clear no-results state.
- Use stable pagination or incremental loading for large datasets.
- Show transaction detail before correction/deletion.
- Production corrections must be traceable.

## 11. Customer requirements

- Search and sort customers.
- Show outstanding balance with clear positive/zero/overpaid states.
- Show the calculation meaning.
- Customer detail includes ledger history.
- Avoid exposing full contact details in unnecessary list contexts.
- Duplicate detection must assist, not silently merge.

## 12. Reports requirements

- Explicit period presets: Today, Yesterday, Last 7 days, This month, Last month and Custom.
- Show exact date boundaries.
- Use the business timezone.
- Sales, expenses, credit and repayments remain distinct.
- Totals must link to supporting ledger records.
- Distinguish cash flow/recorded totals from accounting profit.
- Charts must have accessible text alternatives or equivalent data summaries.

## 13. Ask Lekha requirements

- Explain supported question types with examples.
- Show when an answer is based on a selected period.
- Include supporting totals or record links.
- State when data is insufficient.
- Never fabricate values or claim unsupported accounting insight.
- Keep AI-generated language separate from deterministic calculations.
- AI failure must not affect ledger functionality.

## 14. Responsive behaviour

### Small mobile (320–374 px)
- Single-column layout.
- No horizontal scrolling.
- Compact but readable metrics.
- Full-width forms and clear action hierarchy.
- Dialogs become near-full-screen sheets where appropriate.

### Standard mobile (375–767 px)
- Single-column primary content.
- Touch targets at least 44×44 CSS pixels where practical.
- Bottom navigation respects safe areas.
- Keyboard does not cover the active field or confirmation action.

### Tablet (768–1023 px)
- Optional two-column summary layouts.
- Navigation adapts without cramped controls.
- Tables may use horizontal scrolling only where a card alternative is unsuitable.

### Desktop (1024 px and above)
- Persistent navigation.
- Main content constrained to a readable maximum width.
- Use two-column layouts when they improve scanning.
- Avoid excessively wide tables and dashboards.

## 15. Accessibility baseline

- Semantic landmarks and heading hierarchy.
- Every input has a programmatic label.
- Keyboard-operable navigation and dialogs.
- Visible focus state.
- Focus is trapped/restored appropriately in dialogs.
- Screen-reader announcements for listening, save success and errors.
- Minimum contrast target WCAG 2.2 AA.
- Do not rely on colour alone.
- Respect reduced-motion preference.
- Touch targets and spacing support motor accessibility.
- Language changes set appropriate document language metadata for content where feasible.

## 16. Content and tone

Use short, concrete language:
- “Record a sale”
- “Add an expense”
- “Give udhaar”
- “Record repayment”
- “Review before saving”
- “Not saved yet”
- “Saved to your ledger”

Avoid:
- “AI-powered revolutionary ecosystem”
- Unexplained accounting terminology.
- False certainty.
- Ambiguous success messages.
- Marketing copy in critical transaction flows.

## 17. UX quality gates

A screen is not approved because it looks attractive in a screenshot. It must pass:
- Core task completion on a real phone.
- Keyboard and screen-reader spot checks.
- Empty/error/loading state review.
- Narrow-screen layout review.
- User comprehension test for money and credit terminology.
- Consistency review with the design system.

## 18. Open design decisions

- Final brand typography and token values.
- Bottom navigation destinations and “More” behaviour.
- Business switcher placement.
- Whether add-transaction opens a sheet, page or contextual composer.
- Customer contact fields and privacy controls.
- Calendar vs rolling date presets.
- Chart library vs native lightweight visualisations.
- Offline indicator and queued-draft experience.

---
**Related:** LEKHA-UX-001 User Journeys; LEKHA-PRD-001 Product Requirements.
