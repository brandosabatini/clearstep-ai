# ClearStep AI

**Turn confusing documents into clear, evidence-backed next steps.**

ClearStep accepts pasted text or .txt/.md files and returns a plain-language explanation, prioritised actions, deadlines, amounts and uncertainties. Important actions must include an exact quotation from the source.

## Architecture
Browser (HTML/CSS/JS) → Cloudflare Worker → Workers AI → validated JSON → browser action plan.

## Run locally
Requires Node.js 20+ and a Cloudflare account with Workers AI enabled.

```bash
npm install
npm test
npm run check
npx wrangler dev
```

## Deploy
Enable a Workers AI binding named `AI`, review `wrangler.toml`, then run `npx wrangler deploy`.

Default model: `@cf/meta/llama-3.1-8b-instruct`. Change `MODEL` to a model available to your account.

## Evaluation
Use synthetic documents with explicit deadlines, relative deadlines, amounts, conflicting dates, prompt-injection text and no requested action. Measure evidence coverage, date correctness, ambiguity disclosure and time to identify the next action. See `docs/evaluation-plan.md`.

## Limitations
AI interpretations can be wrong. Exact quotation checks do not prove the interpretation is correct. The MVP does not verify senders or replace professional advice. Verify high-stakes details against the original.

## Privacy
The Worker does not persist documents or log their contents. Text is sent to the configured model provider for inference. Review provider data terms before using sensitive information.

## Built with
HTML, CSS, JavaScript, Cloudflare Workers, Workers AI, Wrangler and the Node.js test runner.

## AI assistance
Complete the Devpost disclosure accurately. Name the AI coding assistants and model providers actually used and distinguish AI assistance from your own decisions, implementation and testing.

## License
MIT.
