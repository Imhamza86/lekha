# Lekha — Voice-first bookkeeping for Indian small businesses

Lekha is a mobile-first hackathon prototype for recording sales, expenses, customer credit (udhaar) and repayments through speech or text. It is designed around a simple promise: **business, understood.**

## Run locally

Requires Node.js 18+.

```bash
node server.js
```

Open http://localhost:3000

## Run parser tests

```bash
node --test tests/parser.test.js
```

## Run with Docker

Requires Docker and Docker Compose.

```bash
docker compose up --build
```

Open http://localhost:3000.

## Product walkthrough

- **Overview:** daily sales, expenses, outstanding udhaar and transaction count.
- **Voice + text entry:** browser speech recognition where supported, with text fallback.
- **Review before saving:** edit type, amount, description, date and payment method before confirming.
- **Transactions:** search, filter, edit, delete and export ledger entries to CSV.
- **Customers & udhaar:** balances grouped by the description/name on credit and repayment entries; consistent spelling matters.
- **Reports:** period-based totals and simple visual comparisons from recorded entries.
- **Ask your books:** quick rule-based answers about recorded sales, expenses, udhaar and transaction count.
- **Settings & data:** language selection, JSON backup/restore, sample demo data and clear-data control.

## Demo phrases

- `आज 500 रुपये की बिक्री हुई`
- `आज 200 रुपये खर्च हुए`
- `Ramesh ko 300 rupaye udhaar diye`
- `Ramesh ne 200 rupaye udhaar wapas diye`

If a phrase is unclear, Lekha asks for a clearer description rather than silently saving a transaction. Always inspect the review form before confirming.

## Technical approach

- Single-page frontend built with semantic HTML, CSS and vanilla JavaScript.
- No frontend framework, API key or paid runtime dependency.
- Browser Web Speech API for speech input where available.
- Browser localStorage for local prototype data.
- Node's built-in HTTP server for local serving.
- Node's built-in test runner for parser tests.
- GitHub Pages deployment workflow is included.

## Important limitations

- This is a hackathon prototype, not production accounting software.
- Ledger data stays in the current browser's local storage. It does not sync across devices and may be lost if browser data is cleared; export backups.
- Speech recognition availability and language quality depend on the browser, device and its speech service. Typed entry is the fallback.
- Phrase interpretation is deterministic and limited to common demo patterns; it is not a general-purpose AI assistant.
- Customer balances are grouped by matching description/name text, not a fully managed customer-account system.
- Reports are simple recorded totals, not formal profit, tax or compliance statements.
- Docker is provided but should be independently built and tested in the target environment before claiming a verified container deployment.

## Privacy

There is no Lekha backend, login, bank connection or cloud sync in this prototype. Browser speech recognition may be processed by the browser provider according to its service and settings.
