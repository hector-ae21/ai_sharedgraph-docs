---
title: "ADR-004: One commit without history for each graph"
description: A publication replaces the branch of a graph with a commit that has no parent, under a lease.
---

# ADR-004: One commit without history for each graph

| Attribute | Value |
| --- | --- |
| Status | In force in `1.1.0` for stores without `layout`; replaced by [ADR-017](adr-017-every-graph-in-one-branch.md) for the others |
| First version that shows it | `0.1.0`, released on 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Context

A graph is one compressed file that changes as a whole. A branch that kept every version
would grow with each publication, and everyone who fetches would carry it.

## Decision

Each graph has a branch with a single commit without parent. A publication replaces it,
with a push that names the revision it expects to find.

## Consequences

- A fetch brings one graph and nothing else.
- A store keeps no earlier graph. To get one back, build that commit again.
- The replaced commits stay on the server until it cleans them up. That is decided by
  the server.
- A push that would hide the graph of someone else is refused, and the two graphs are
  [compared again](../behavior/publishing-and-fetching.md#two-publishers-at-once).
- A protected branch rule that forbids forced pushes on `graph/*` also forbids
  publishing.

## Evidence

-
  [`src/storage/git-store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/git-store.ts),
  [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts)
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "a publication over an unexpected revision is a conflict"
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "two publishers at once leave the newer graph"
-
  [`content.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/content.test.ts):
  "a graph branch is fetched without its history"
