---
title: "ADR-006: Join the graph with the text of the checkout"
description: An answer uses the graph of a commit and the files as they are now.
---

# ADR-006: Join the graph with the text of the checkout

| Attribute | Value |
| --- | --- |
| Status | In force in `1.2.0` |
| First version that shows it | `0.1.0`, released on 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Context

A graph is of a commit, and who asks is usually some commits ahead, with files that are
not committed. An engine also misses calls that are in the text.

## Decision

`callers`, `calls`, `path` and `impact` read the graph and the checkout. A file that
changed since the graph is read only as text. A call found in the text gets a definition
by what stands before it, its imports and the declared types. When that is not enough,
it is listed as unresolved.

## Consequences

- An old graph still gives a useful answer, and the answer says how old it is.
- A question needs a clone of the project. The graph alone is not enough.
- The answer can hold calls that no engine found, and says for each one where it is
  from.
- Each language needs rules of its own to read its text, so they are not equally good in
  all of them.
- What cannot be placed is shown and not guessed.

## Evidence

-
  [`src/query/search.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/search.ts),
  [`src/query/assign.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/assign.ts),
  [`src/query/source.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/source.ts)
-
  [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts):
  "callers joins the graph with the text and leaves out comments, strings and tests"
-
  [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts):
  "files changed since the graph are read from the text and the answer says how far behind"
