# Lekha — Core User Journeys

**Document ID:** LEKHA-UX-001  
**Version:** 1.0  
**Status:** Proposed; validate with merchants  
**Date:** 2026-12-01

---

## 1. Purpose

These journeys describe how a small-business owner should accomplish the most important jobs in Lekha. They are behavioural requirements, not pixel-perfect screens. Each journey must be validated with real users before release.

## 2. Primary user and context

**Primary pilot hypothesis:** owner-operated neighbourhood retail shop, such as a kirana or general store.

Typical context:
- User is often on a phone.
- User may be interrupted while serving a customer.
- Hands may be occupied.
- Ambient noise may make speech recognition unreliable.
- User may use Hindi, Marathi, English or a mixture.
- User needs fast entry and clear correction, not accounting jargon.

This is a hypothesis to validate, not a claim that all merchants behave alike.

## 3. Journey A — First-time setup

**Goal:** Reach a useful, correctly configured workspace without needing technical knowledge.

1. User opens Lekha.
2. User sees a concise explanation of what Lekha records and what it does not do.
3. User creates an account or signs in.
4. User creates a business profile: business name, type and locale/timezone.
5. User selects preferred language and currency (INR initially).
6. User sees a short guided example with clearly labelled sample data.
7. User chooses to explore sample data or start with an empty workspace.
8. User reaches the dashboard.

Success:
- User understands which business workspace is active.
- User can distinguish sample records from actual records.
- No real transaction is silently created during onboarding.

Failure/recovery:
- If setup is interrupted, user can resume.
- If voice permission is denied, the product explains how to continue by typing.
- If sample data is enabled, a clear reset action is available.

## 4. Journey B — Record a sale

**Goal:** Record a sale with minimal interruption.

1. User taps “Add transaction” or the sale shortcut.
2. User speaks or types a phrase, or opens the structured form.
3. Lekha proposes transaction type, amount, date, payment method and optional note.
4. If the amount or transaction type is unclear, Lekha asks a focused clarification question.
5. User reviews the proposed details.
6. User edits any incorrect field.
7. User confirms.
8. Server validates and stores the transaction.
9. UI shows a success receipt with the amount and date.
10. Dashboard and ledger refresh from the saved record.

Rules:
- Never infer an amount from unrelated context.
- Never save a voice proposal before explicit confirmation.
- If save fails, preserve the draft and explain that it was not saved.
- A repeated network submission must not create a duplicate.

## 5. Journey C — Record an expense

Same core flow as a sale, with explicit expense classification.

Additional considerations:
- Allow a useful note/category without forcing long descriptions.
- Do not label sales minus expenses as profit.
- Provide a way to correct an expense category or amount with history.

## 6. Journey D — Give customer credit (udhaar)

**Goal:** Link credit to the correct customer.

1. User chooses “Give udhaar” or describes the credit transaction.
2. Lekha identifies the credit intent and proposed amount.
3. User selects an existing customer or creates a new one.
4. If multiple customers have similar names, Lekha asks the user to choose.
5. User reviews customer, amount, date and note.
6. User confirms.
7. Server stores the credit entry.
8. Customer balance and ledger update.
9. User can open the customer's history.

Rules:
- Never attach credit to a customer based only on a weak name match.
- Show the customer identity before confirmation.
- Do not silently create duplicate customer profiles.

## 7. Journey E — Record repayment

**Goal:** Record money received against a customer's outstanding credit.

1. User selects a customer and chooses “Record repayment”, or describes the repayment.
2. Lekha shows the customer's current outstanding balance and recent activity.
3. User enters or dictates the repayment amount.
4. If repayment exceeds the outstanding balance, show a clear warning and require an explicit decision according to the approved overpayment policy.
5. User reviews and confirms.
6. Server stores the repayment as a separate ledger event.
7. Balance and customer history refresh.

Rules:
- Do not overwrite the original credit transaction.
- Corrections must remain traceable.
- The product must not silently cap or alter a repayment amount.

## 8. Journey F — Find and correct a transaction

1. User opens the ledger.
2. User searches by note, customer or amount and narrows by type/date.
3. User opens the transaction details.
4. User chooses edit or correction.
5. Lekha shows the original values and the proposed change.
6. User confirms the correction.
7. Server records the change with actor and timestamp.
8. Ledger, balances and reports recalculate.

Production policy decision:
- Decide whether ordinary edits are allowed with audit history, or whether financial records must be corrected through reversal plus replacement. Do not implement a destructive edit-only model without an explicit decision.

## 9. Journey G — Understand business activity

1. User opens Overview or Reports.
2. User selects a clearly labelled period.
3. Lekha displays recorded sales, expenses, credit and repayments.
4. User can inspect the underlying transactions behind a total.
5. Any sales-minus-expenses figure is labelled as a simple recorded difference, not accounting profit.
6. User exports data if needed.

Rules:
- Periods must state whether they are today, last 7 days, calendar month or a custom date range.
- Use the business timezone for date boundaries.
- All totals must reconcile with the ledger.

## 10. Journey H — Ask Lekha a question

1. User asks a question in supported language/text.
2. Lekha determines whether the question maps to a supported data query.
3. Application retrieves or calculates authoritative figures for the active business.
4. AI may phrase an explanation, but it cannot invent or independently calculate the authoritative total.
5. Response includes the period and a way to inspect supporting records.
6. If the question is unsupported or ambiguous, Lekha says so and offers a supported alternative.

For any future write-capable AI action:
- AI proposes a structured action.
- User reviews it.
- User explicitly confirms.
- Backend independently validates permissions and business rules.
- Only then is the action executed.

## 11. Journey I — Voice is unavailable

1. User taps voice capture.
2. Browser/provider reports unsupported, denied, offline or failed state.
3. Lekha explains the issue without blaming the user.
4. Typed input and structured form remain available.
5. Any already saved records remain accessible.

Voice failure must never block bookkeeping.

## 12. Journey J — Export and recover data

1. User opens Settings → Data.
2. User chooses an export type and scope.
3. Lekha explains what the export includes.
4. User confirms export.
5. For restore, user selects a file.
6. Lekha validates the file, version, business scope and record structure.
7. User sees a preview of the changes before committing.
8. Restore is atomic; on failure, the existing dataset remains unchanged.

## 13. Journey validation plan

Before pilot release:
- Observe at least five representative merchants completing sale, expense, credit and repayment tasks.
- Include both voice and typed entry.
- Test in realistic shop noise and on mid-range Android devices.
- Record completion, correction, abandonment and misunderstanding.
- Do not use a single successful demo as proof of usability.

The sample size is an initial qualitative usability target, not a statistically representative study.

## 14. Open decisions

- First merchant segment and exact pilot profile.
- First-launch account and business setup fields.
- Whether staff users are in MVP.
- Overpayment policy.
- Financial correction/reversal policy.
- Offline support requirements.
- Exact supported languages and tested phrase coverage.
- Customer duplicate matching and merge policy.

---
**Next:** Screen inventory and interaction specification.
