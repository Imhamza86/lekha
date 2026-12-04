# Repository Engineering Guide

This document describes how to work on the current Lekha prototype without confusing demonstrated behaviour with future product plans.

## 1. Repository scope

This branch contains the existing browser-local prototype. It is not the separate next-generation Lekha application. Treat changes here as maintenance of the prototype and avoid introducing major product-platform dependencies.

## 2. Runtime architecture

The current application is a static single-page interface. The browser owns the UI state and persists prototype records in localStorage. A small Node HTTP server is provided for local development and Docker use. There is no application API, account service or cloud database in this prototype.

Key boundaries:

- `index.html`: page structure, styling, navigation and client-side interaction.
- `parser.js`: phrase parsing logic used by the transaction workflow.
- `server.js`: static file delivery for local development.
- `tests/`: automated parser tests.
- `docs/`: product requirements, UX, architecture and verification records.

## 3. Local development

```bash
node --version
node server.js
```

Visit `http://localhost:3000`.

Run the focused test suite:

```bash
node --test tests/parser.test.js
```

Build and run the container:

```bash
docker compose up --build
```

## 4. Change protocol

For every change:

1. Reproduce the issue on the current branch.
2. Identify the relevant state, DOM and CSS ownership before editing.
3. Preserve existing data keys and backup compatibility unless a migration is part of the task.
4. Make the smallest coherent change that fixes the underlying issue.
5. Add or update tests for deterministic logic.
6. Run syntax, unit and container checks.
7. Test the actual UI at narrow mobile, wide mobile, tablet and desktop widths when browser tooling is available.
8. Record what was tested and what remains unverified.

Do not report a browser test based only on a passing Node or Docker workflow.

## 5. UI and accessibility

- Keep the mobile workflow first-class; do not treat mobile as a compressed desktop layout.
- Maintain visible keyboard focus and semantic labels.
- Provide typed alternatives to voice interactions.
- Respect reduced-motion preferences.
- Ensure light and dark themes cover every screen and overlay, not just the dashboard.
- Keep status colours and financial values legible in both themes.

## 6. Financial data rules

- Parse input into a reviewable draft.
- Require explicit confirmation before saving.
- Do not infer or silently change monetary values.
- Keep customer credit and repayment records linked consistently.
- Do not present basic recorded totals as audited profit, tax or compliance figures.

## 7. Data and privacy

Current records are stored in browser localStorage. Clearing site data or changing browsers/devices can make records unavailable. Users should export a JSON backup before clearing browser data. Never use real customer data in screenshots, issues, test fixtures or commits.

## 8. Pull requests

A useful PR description includes:

- Problem and user impact.
- Root cause.
- Behavioural changes.
- Data compatibility impact.
- Tests executed with actual results.
- Known limitations and manual verification still required.

Keep PRs focused. Do not merge a release branch until its review and acceptance criteria are satisfied.
