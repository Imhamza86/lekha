# Lekha

**Voice-first bookkeeping for India's neighbourhood businesses.**

Lekha is an early-stage product prototype exploring a simpler way for independent shop owners to record daily business activity, track customer credit and understand their numbers — using familiar language and workflows.

> **Project status:** Prototype / active product exploration. Not production accounting software.

<p align="center">
  <a href="https://raw.githack.com/Imhamza86/lekha/lekha-experience-redesign/preview.html"><strong>Open the interactive prototype</strong></a>
  &nbsp;·&nbsp;
  <a href="./docs/README.md">Product & engineering documentation</a>
</p>

---

## Product direction

Small merchants should not need to become accountants or learn complicated software just to keep reliable business records. Lekha explores a mobile-first, local-language experience for the everyday work of a neighbourhood shop.

The current prototype focuses on a narrow set of jobs:

- Record sales and operating expenses.
- Track customer credit (udhaar) and repayments.
- Review and search a transaction ledger.
- See basic summaries of recorded activity.
- Use voice where browser support allows, with typed entry as a dependable fallback.

The longer-term product direction is broader, but it is deliberately not represented as implemented functionality in this repository.

## Current implementation

| Area | Current state |
|---|---|
| Application | Single-page web prototype |
| UI | HTML, CSS and vanilla JavaScript |
| Persistence | Browser localStorage |
| Transaction entry | Typed entry and browser speech recognition where supported |
| Parsing | Deterministic phrase parser with review before save |
| Customer credit | Local customer records and linked ledger entries |
| Reporting | Basic summaries and chart |
| Ask Lekha | Deterministic answers based on local records; not a general-purpose AI model |
| Export | CSV export and JSON backup / restore |
| Authentication and cloud sync | Not implemented |
| Bank integrations | Not implemented |

The prototype is intentionally local-first. Data in one browser does not automatically appear on another device. Browser speech services may process audio according to the browser/provider's own settings.

## Run locally

**Requirements:** Node.js 18 or later.

```bash
git clone https://github.com/Imhamza86/lekha.git
cd lekha
node server.js
```

Open [http://localhost:3000](http://localhost:3000).

The application is also a static web app and can be served by any suitable static HTTP server.

### Docker

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000).

### Tests

```bash
node --test tests/parser.test.js
```

The GitHub Actions workflow also checks JavaScript syntax, runs parser tests, builds the Docker image and performs an HTTP smoke test. These checks do not replace browser-based visual, accessibility, security or real-merchant testing.

## Repository map

```text
.
├── index.html              # Application entry point and prototype UI
├── preview.html            # Reviewable copy of the prototype
├── parser.js               # Transaction phrase parsing
├── server.js               # Minimal local HTTP server
├── tests/                  # Automated tests
├── docs/                   # Product, UX, architecture and quality documents
├── progress/               # Development status and review material
├── Dockerfile
└── docker-compose.yml
```

See [the documentation index](./docs/README.md) for the current document register, status and governance rules.

## Engineering principles

1. **Preserve financial integrity.** Never silently persist an ambiguous transaction; show the user what will be recorded.
2. **Keep voice optional.** Core workflows must remain usable without microphone permissions or speech-recognition support.
3. **Be explicit about data.** Clearly communicate local storage, backup responsibilities and prototype limitations.
4. **Prefer understandable software.** Keep the current prototype lightweight while documenting where its architecture must change before production use.
5. **Verify claims.** Distinguish source inspection, automated checks, browser testing and validation with real merchants.

## Product documentation

The `docs/` directory is the working record for product and engineering decisions. It includes the requirements baseline, user journeys, design specification, roadmap, architecture decisions, technical evaluation, data model, API contract, threat model, quality plan and merchant research plan.

These documents describe a proposed direction and must not be read as evidence that every proposed capability already exists.

## Contributing and review

This is an early-stage project. Before proposing a substantial change:

1. Read the [existing-system audit](./docs/EXISTING_SYSTEM_AUDIT.md) and relevant product requirements.
2. Explain the user problem and expected behaviour.
3. Preserve existing data formats and workflows unless a migration is explicitly designed.
4. Include focused tests and state what has not been tested.
5. Avoid adding paid services, credentials or external dependencies without an explicit decision.

Bug reports should include the page, device/browser, steps to reproduce and the expected versus observed result. Never attach real customer financial data, credentials or private business information to an issue.

## Security and privacy

The current prototype is not designed for sensitive production financial records. Do not use it as the system of record for a live business. Do not commit secrets, API keys, customer records or real transaction exports.

For security-sensitive reports, contact the repository owner privately rather than publishing exploit details in an issue.

## License

No open-source license is currently declared. Unless and until a license is added, standard copyright applies and reuse is not automatically granted.


## Colour theme previews

- [Moss & parchment](https://raw.githack.com/Imhamza86/lekha/lekha-experience-redesign/preview.html) — softened green identity with a muted sage light mode.
- [Slate & saffron](https://raw.githack.com/Imhamza86/lekha/lekha-experience-redesign/preview-slate-saffron.html) — blue-grey surfaces with restrained warm accents.

Both are palette studies using the existing prototype layout, data model and interactions. They are previews for comparison, not separate application implementations.
