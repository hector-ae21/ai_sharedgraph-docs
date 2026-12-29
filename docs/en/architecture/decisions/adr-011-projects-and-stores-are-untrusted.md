---
title: "ADR-011: Projects and stores are untrusted"
description: What a clone or a store holds is data, never a program and never output of Sharedgraph.
---

# ADR-011: Projects and stores are untrusted

| Attribute | Value |
| --- | --- |
| Status | In force in `1.3.0` |
| First version that shows it | `0.1.0`, released on 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)); made stricter in `1.0.0` |
| Reason | Stated in the [security policy](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/.github/SECURITY.md) |

## Context

A repository can configure hooks, filters and helpers that Git starts. A graph comes
from whoever can write the store, and its text is read by people and by agents.

## Decision

Git runs with those doors closed: no hooks, no filters, no lazy fetch, no other protocol
while a project is read. Programs are found only in absolute folders of `PATH`, and
started without a shell. What comes from a store has limits of size, number and depth,
and its text is cleaned before it is printed.

## Consequences

- A folder can be asked about without trusting who wrote it.
- Git 2.38 is the oldest version accepted, because one of those settings needs it.
- A very large graph or a store with very many branches is refused, also when it is
  honest.
- Text in an answer is still text of someone else. An agent is told to take it as data.

## Evidence

-
  [`src/core/exec.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/exec.ts),
  [`src/core/executable.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/executable.ts),
  [`src/storage/remote.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/remote.ts),
  [`src/query/print.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/print.ts)
-
  [`content.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/content.test.ts):
  "a query never runs a filter or diff program of the repository"
-
  [`content.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/content.test.ts):
  "a bare repository inside a folder is not used by accident"
-
  [`programs.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/programs.test.ts):
  "a program in the project folder is never started in place of git or graphify"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "a graph with far more values than it counts is refused before it is parsed"
