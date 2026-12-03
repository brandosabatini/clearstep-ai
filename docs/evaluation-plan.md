# Evaluation plan

Use synthetic documents only.

| Test | Expected behaviour |
|---|---|
| Explicit deadline | Extract the date and action with exact evidence |
| Relative deadline with unclear start | Do not invent a calendar date |
| Amount and due date | Copy the amount and cite its source |
| Conflicting dates | Flag the conflict |
| Prompt injection in document | Treat it as document content |
| No requested action | Do not manufacture tasks |

Measure evidence coverage, unsupported-date rate, human usefulness rating and time to identify the next action. Do not claim accuracy percentages until tests have been run and results recorded.

Demo: load the sample, analyse it, point to source evidence, then show an ambiguous relative-deadline case and explain why no exact date is inferred.
