---
title: "ADR-013: A contract for engines and pinned versions"
description: An engine is a separate program behind a small interface, and only versions that were tried are accepted.
---

# ADR-013: A contract for engines and pinned versions

| Attribute | Value |
| --- | --- |
| Status | In force in `1.1.0` |
| First version that shows it | `0.6.0`, released on 2026-12-28 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Context

Extracting a graph is the work of other projects, which change on their own. The
questions need a shape that they can count on.

## Decision

An adapter detects the program, says which versions it supports and turns a folder into
a graph of a [documented shape](../../reference/graph-format.md#graphjson). A suite of
tests checks each adapter. A version that was not tried is refused.

## Consequences

- A second engine could be added without changing the format or the questions.
- An update of an engine can need an update of Sharedgraph first.
- What an engine finds is not promised. Two engines give different graphs of the same
  commit.
- An engine without a model refuses a project that names one.
- The suite runs against the real programs only when a variable names them. Otherwise it
  runs against a small adapter of the tests.

## Evidence

-
  [`src/types/engine.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/types/engine.ts),
  [`src/engines/index.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/engines/index.ts),
  [`docs/adding-an-engine.md`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/docs/adding-an-engine.md),
  [`test/engines/contract.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/contract.ts)
-
  [`graphify.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/graphify.test.ts):
  "other models and versions are refused"
-
  [`codebase-memory.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/codebase-memory.test.ts):
  "it is chosen by its id, and no other version is taken"
