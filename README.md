# ClearStep AI

<p align="center">
  <img src="assets/clearstep-hero.svg" alt="ClearStep AI — from confusing paperwork to clear next steps" width="100%">
</p>

<p align="center">
  <img src="assets/clearstep-thumbnail.svg" alt="ClearStep AI project thumbnail" width="420">
</p>

**Turn confusing documents into clear, evidence-backed next steps.**

ClearStep transforms pasted text and text files into a calm, plain-language explanation, an ordered action checklist, extracted dates and amounts, and explicit uncertainty flags. Every proposed action is paired with an exact quotation from the source whenever possible.

## What makes ClearStep different

- **Evidence-first actions:** quotations are checked against the original text before being returned.
- **Uncertainty is visible:** unsupported evidence is removed and flagged rather than presented as fact.
- **No false precision:** relative deadlines without a reliable starting point should remain unresolved.
- **Privacy-conscious MVP:** no document database, account system, analytics, or content logging.
- **Human control:** ClearStep explains; the user decides what to do.

## Current MVP scope

- Paste up to 20,000 characters.
- Upload .txt and .md files.
- Load a synthetic sample document.
- AI-generated summary, action list, dates, amounts and uncertainty notes.
- Cloudflare Worker API with Workers AI.
- Automated Node.js tests and syntax checks.

PDF/OCR, email ingestion, accounts, document storage, automatic replies, and legal/medical/financial advice are intentionally out of scope.

## Architecture

Browser (HTML/CSS/JavaScript) → Cloudflare Worker → Workers AI → JSON parsing and evidence validation → browser action plan.

## Run locally

Requires Node.js 20+ and a Cloudflare account with Workers AI enabled.

```bash
npm install
npm test
npm run check
npx wrangler dev
```

## Deploy

1. Confirm your Cloudflare account has Workers AI enabled.
2. Keep the `AI` binding in `wrangler.toml`.
3. Check that the model configured in `MODEL` is available to your account.
4. Run `npx wrangler deploy`.
5. Test `/api/health` and submit a synthetic document through the interface.

The default model is `@cf/meta/llama-3.1-8b-instruct`; change it if it is unavailable in your account.

## API

- `GET /api/health` — reports whether the AI binding is present.
- `POST /api/analyze` — JSON body: `{"text":"..."}`.

Input is limited to 20,000 characters. Invalid JSON, too-short input, missing AI binding and model errors return explicit HTTP errors.

## Quality and evaluation

See [docs/evaluation-plan.md](docs/evaluation-plan.md). Evaluate explicit dates, relative deadlines, conflicting information, amounts, prompt-injection text and documents that request no action. Record results before publishing any accuracy claims.

## Privacy and safety

The Worker does not persist documents or log their contents. Submitted text is sent to the configured model provider for inference. Review the provider's data terms before using sensitive information. Do not upload passwords, identity documents, medical records, financial account details or other highly sensitive content.

AI can misread a document. Exact quotation matching proves only that a phrase exists in the source; it does not prove that the interpretation is correct. Always verify high-stakes information against the original and consult an appropriate professional where needed.

## Demo guide

1. Load the synthetic sample.
2. Analyse it and show the checklist.
3. Point out the exact evidence quotation for each action.
4. Explain why “within 14 days” should not be converted to a calendar date unless the reference date is clear.
5. Demonstrate a conflicting-date or prompt-injection test.
6. Close by explaining the privacy-conscious, no-storage design and limitations.

## AI assistance disclosure

For a competition submission, accurately name every AI coding assistant and model provider used, describe what each contributed, and distinguish AI assistance from your own design decisions, implementation review and testing. Do not claim tests or deployments that have not actually run.

## License

GNU General Public License v3.0 or later (GPL-3.0-or-later). See [LICENSE](LICENSE).
