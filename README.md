# Lekha — Voice-first bookkeeping prototype

Lekha is a mobile-first prototype for small Indian businesses. It helps a shopkeeper record sales, expenses, customer credit (udhaar), and repayments using speech or text, then review and confirm each entry before it is saved.

## Run locally

Requires Node.js 18+.

```bash
node server.js
```

Open http://localhost:3000

## Run parser tests

Requires Node.js 18+.

```bash
node --test tests/parser.test.js
```

The tests cover amount parsing, shorthand amounts, common Hindi/Hinglish intents, and conservative rejection of unclear input.

## Run with Docker

Requires Docker and Docker Compose.

```bash
docker compose up --build
```

Open http://localhost:3000

No API keys, paid services, or `.env` file are required. `.env.example` is included for clarity.

## Features in this prototype

- Mobile-first dashboard with today's sales, expenses, udhaar, and entry count.
- Speech input using the browser's Web Speech API where supported.
- Hindi, Marathi, and English speech-recognition language options (actual availability depends on browser/device).
- Text input fallback if speech recognition is unsupported or microphone permission is denied.
- Lightweight intent/amount parser for common demo phrases.
- Review-and-confirm step before saving a transaction.
- Local-device ledger using browser localStorage.
- Simple questions about today's totals and net udhaar.
- CSV export and delete action.

## Important limitations

- This is a prototype, not production accounting software.
- Browser speech recognition support and language quality vary by browser, device, and network.
- The phrase parser is intentionally small and rule-based; it is not a general language model.
- Data is stored only in the current browser on the current device. Clearing browser data can remove it.
- The udhaar figure is a simple net total and is not yet a customer-wise ledger.
- Do not use this prototype as the only record of real business finances.

## Demo phrases

- `आज 500 रुपये की बिक्री हुई`
- `आज 200 रुपये खर्च हुए`
- `Ramesh ko 300 rupaye udhaar diye`
- `Ramesh ne 200 rupaye udhaar wapas diye`

If a phrase is not parsed correctly, type a clearer version or adjust the fields in the review dialog before confirming.

## Project structure

- `index.html` — complete frontend, styling, and prototype logic.
- `server.js` — tiny Node static server.
- `parser.js` — shared transaction parser used by the app.
- `tests/parser.test.js` — automated parser tests using Node’s built-in test runner.
- `Dockerfile` and `docker-compose.yml` — reproducible container setup.

## Privacy

No data is sent to a Lekha backend. Ledger entries stay in the browser's local storage. Browser speech recognition may be processed by the browser vendor's speech service depending on device/browser settings.
