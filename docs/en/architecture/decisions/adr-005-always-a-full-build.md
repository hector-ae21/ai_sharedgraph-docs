---
title: "ADR-005: Always a full build"
description: Sharedgraph does not use the incremental modes of an engine.
---

# ADR-005: Always a full build

| Attribute | Value |
| --- | --- |
| Status | In force in `1.0.1` |
| First version that shows it | `0.1.0`, released on 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |
| Reason | Stated in the [README](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/README.md#keeping-graphs-up-to-date) |

## Context

An engine can update an earlier graph with the files that changed. According to the
README, the incremental modes of graphify 0.9.134 keep or lose edges compared with a
full build.

## Decision

Every build starts from nothing. The earlier graph is not given to the engine.

## Consequences

- The graph depends on the commit, the engine and the settings, and not on what was
  built before.
- Two computers with the same engine version can compare their graphs.
- A small change costs a whole build. `sync` limits it by building only the projects
  whose branch moved, and two at a time.

## Evidence

-
  [`src/engines/graphify.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/engines/graphify.ts),
  [`src/sync/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/build.ts)
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "the same graph gives the same checksum"
-
  [`store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/store.test.ts):
  "sync publishes what moved and nothing else"
