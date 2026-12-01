# Lekha — Your business, in your language.

A mobile-first, voice-first bookkeeping prototype for Indian neighbourhood businesses. Record sales, expenses, customer credit (udhaar) and repayments, then review the numbers in one place.

## Project room

- Development room (visual progress, milestones, quality status): https://raw.githack.com/Imhamza86/lekha/architecture-poc-v2/progress/index.html
- Current web prototype: https://raw.githack.com/Imhamza86/lekha/product-foundation/preview.html

## Try it
- GitHub Pages: https://imhamza86.github.io/lekha/
- Repository: https://github.com/Imhamza86/lekha

## Run locally
Requires Node.js 18+.
```bash
node server.js
```
Open http://localhost:3000.

## Run parser tests
```bash
node --test tests/parser.test.js
```

## Docker
```bash
docker compose up --build
```
Open http://localhost:3000. Docker is supplied but must be built and tested in your target environment before claiming a verified container deployment.

## Current prototype flows
- Overview with today's sales, expenses, outstanding customer credit and entries
- Voice input where the browser supports Web Speech Recognition; typed entry always available
- Hindi / Marathi / Indian English recognition language selection
- Review-before-save transaction flow
- Sales, expenses, udhaar given and repayments
- Customer records with balances linked to customer IDs
- Search, filter, edit and delete ledger entries
- Period-based report and sales/expense chart
- Basic deterministic Ask Lekha answers from the local ledger
- CSV export, JSON backup/restore, demo data and clear-data controls

## Libraries and implementation choices
- Lucide icons for consistent interface iconography
- Chart.js for the reports chart
- Google Fonts (DM Sans, Manrope, Noto Sans Devanagari) with system fallbacks
- CSS interaction patterns informed by Uiverse / Transitions-style micro-interactions
- Vanilla HTML, CSS and JavaScript so the app can be served directly by GitHub Pages without a build step or secrets

21st.dev, BoardUI and Beautiful UI provide component patterns that commonly assume a React/Tailwind build setup. Their ideas informed component/layout decisions; this standalone release does not bundle their React components. Spline and Unicorn Studio are intentionally not loaded: a bookkeeping workflow benefits more from speed, clarity and accessibility than decorative 3D effects.

## Important limitations
- This is a hackathon prototype, not production accounting software.
- Data is stored in the current browser's localStorage; it does not sync across devices or browsers.
- Browser speech support and transcription quality vary. Some browsers may not support speech recognition; typed entry is the fallback.
- Phrase parsing is deterministic and limited to common patterns. Always inspect the review form before confirming.
- Ask Lekha uses simple keyword-based calculations, not a general-purpose AI model.
- Reports are basic recorded totals, not formal profit, tax or compliance statements.
- There is no backend, login, bank integration or cloud sync.

## Privacy
The prototype stores ledger records locally in this browser. Browser speech recognition may be processed by the browser's speech provider under its own service and privacy settings. Export a JSON backup before clearing browser data or changing devices.
