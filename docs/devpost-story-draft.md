# Devpost story draft — ClearStep AI

## Inspiration
Important documents often hide simple next steps inside dense language. People need to know what to do, when to do it, and what remains unclear.

## What it does
ClearStep turns pasted document text into a plain-language summary, prioritised action checklist, extracted dates and amounts, and uncertainty flags. Each action includes an exact source quotation.

## How we built it
A lightweight HTML/CSS/JavaScript frontend sends text to a Cloudflare Worker. The Worker calls a configured Workers AI model, normalises the response, and checks that action quotations appear verbatim in the source.

## What makes it different
ClearStep is designed around traceability and uncertainty rather than fluent summaries alone. Unsupported evidence is removed and surfaced for manual review.

## Challenges
Language models can produce plausible but unsupported interpretations. Exact-quote validation addresses part of this risk but does not guarantee a correct interpretation.

## Limitations
The MVP accepts text, .txt and .md only. It does not verify the sender or replace professional advice. Users must verify high-stakes details against the original.

## AI assistance and credits
Complete accurately before submission. Name all AI coding assistants and model providers actually used, describe their contribution, and distinguish AI assistance from your own decisions and testing.
