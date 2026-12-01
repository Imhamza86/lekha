# Lekha — Merchant Discovery and Usability Research Plan

**Document ID:** LEKHA-RESEARCH-001  
**Version:** 0.1  
**Status:** Proposed research plan  
**Date:** 2026-12-01

---

## 1. Purpose

Validate whether Lekha solves a real, frequent bookkeeping problem for a clearly defined group of small-business owners. Avoid building a feature roadmap entirely from assumptions or hackathon feedback.

## 2. Initial research hypothesis

The first segment to investigate is owner-operated neighbourhood retail, especially kirana/general stores.

Hypotheses to test:
- Owners record some sales/expenses or credit manually.
- Tracking customer udhaar is a recurring pain.
- Existing tools are too slow, complex or not suited to their language/workflow.
- Voice could reduce entry effort in some situations.
- Owners still want to review financial entries before saving.
- Mobile-first workflows fit their daily work.

These are hypotheses, not established findings.

## 3. Research participants

Initial qualitative round:
- 5–8 small-business owners or managers.
- Prefer a mix of kirana/general retail and one adjacent segment to test whether the initial focus is too narrow.
- Include different levels of smartphone comfort.
- Include people who do and do not currently use digital bookkeeping tools.

Do not collect real customer transaction records, account credentials or unnecessary personal data during interviews.

## 4. Interview approach

- 15–25 minutes per conversation.
- Ask about actual recent behaviour, not hypothetical interest.
- Do not pitch Lekha before understanding current workflows.
- Ask permission before taking notes or recording.
- Do not promise features, pricing or launch dates.

## 5. Interview questions

### Current bookkeeping
1. How do you currently record daily sales?
2. How do you record expenses and purchases?
3. How do you remember what happened at the end of a busy day?
4. What do you do when you need to check last week's records?
5. Which part of bookkeeping takes the most time?

### Customer credit (udhaar)
6. Do customers sometimes buy now and pay later?
7. How do you record who owes what?
8. How do you record partial repayments?
9. What happens when a customer disputes a balance?
10. What is the most common mistake or frustration in tracking credit?

### Devices and language
11. Which phone or device do you use at work?
12. Which language do you naturally use for business notes or calculations?
13. Would speaking a transaction be practical in your shop? When would it not be?
14. How noisy is the environment?
15. Would you prefer voice, typing, buttons or a mix?

### Existing alternatives
16. Have you tried an app, spreadsheet or digital ledger?
17. What did you like or dislike?
18. Why did you stop using it, if you did?
19. What would make you trust a new bookkeeping tool?

### Value and adoption
20. What would need to improve for you to use a tool every day?
21. Who else would need access?
22. What would prevent you from entering real business records?
23. What would you expect to pay, if anything, and why?

Avoid leading questions such as “Would you love an AI voice assistant?” Ask what they do today and why.

## 6. Observed usability test

After the discovery interview, show a clickable prototype or test environment using synthetic data.

Ask participant to:
1. Find today's sales.
2. Record a sample sale.
3. Correct a wrong amount before saving.
4. Give udhaar to a named sample customer.
5. Record a partial repayment.
6. Find a previous entry.
7. Explain the outstanding balance.
8. Find a monthly summary.
9. Complete one transaction with voice disabled.

Do not coach unless the participant is blocked; note where help was needed.

## 7. Metrics to record

For each task:
- Completed / not completed.
- Time to completion.
- Number of errors.
- Number of corrections.
- Whether the participant understood the final result.
- Whether the participant needed help.
- Confidence rating in their own words.
- Any workaround they attempted.

Do not treat a small qualitative sample as statistically representative.

## 8. Decision rules

After the first round:
- If merchants do not frequently track customer credit, reconsider making udhaar the centre of the MVP.
- If voice is impractical in noisy environments, prioritise one-tap/manual entry and optional speech.
- If merchants need staff access immediately, revisit membership roles.
- If calendar summaries are more important than rolling periods, prioritise explicit calendar reporting.
- If merchants distrust cloud storage, make data handling and export clear before onboarding.
- If existing paper workflows are faster, redesign the transaction entry flow rather than adding more AI.

## 9. Research record template

For each session, capture:
- Participant code (not full name).
- Business category.
- Approximate business size band, if volunteered.
- Current bookkeeping method.
- Key pain points and direct paraphrases.
- Observed task outcomes.
- Surprises and contradictions.
- Product implications.
- Follow-up questions.

Do not put identifiable customer or merchant financial data in public GitHub notes.

## 10. Deliverable after research

Produce a short research synthesis:
- Repeated problems.
- Differences between business types.
- Jobs to be done.
- Must-have workflows.
- Rejected assumptions.
- Feature priorities.
- Changes to PRD and roadmap.
- Quotes only with permission and anonymisation.

---
**Status:** Research not yet conducted. No merchant validation is claimed.
