---
title: "ADR-003: A Git repository is the store"
description: Graphs are shared through an ordinary repository, with no server and no accounts of Sharedgraph.
---

# ADR-003: A Git repository is the store

| Attribute | Value |
| --- | --- |
| Status | In force in `1.3.0` |
| First version that shows it | `0.1.0`, released on 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Context

A shared graph needs a place, an address and someone who decides who can read it. Those
who share code already have all three for their repositories.

## Decision

A store is a Git repository. It lists its projects in `sharedgraph.yml` and holds their graphs,
laid out as [ADR-004](adr-004-one-commit-without-history-per-graph.md) or
[ADR-017](adr-017-every-graph-in-one-branch.md) says. Without other settings, the store of a project is the repository
`graphs` of its owner.

## Consequences

- There is nothing to run or to host. The Git login that a person already has is enough.
- Who can read and write is decided on the Git server, for the whole store. It cannot be
  decided for one graph.
- Someone who cannot read a project can still read the names in its graph when they can
  read the store.
- Two publishers are told apart by what Git offers: a push with a
  [lease](adr-004-one-commit-without-history-per-graph.md).
- A store that is private and one that does not exist look the same from outside.

## Evidence

-
  [`src/storage/git-store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/git-store.ts),
  [`src/storage/resolve.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/resolve.ts),
  [`src/types/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/types/store.ts)
-
  [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts):
  "a new store has its configuration and a README"
-
  [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts):
  "the store of a project comes from config.yml or the graphs repository"
