---
title: "ADR-017: Every graph in one branch"
description: A store keeps all its graphs in one branch without history, with a folder for each project and branch.
---

# ADR-017: Every graph in one branch

| Attribute | Value |
| --- | --- |
| Status | In force in `1.1.0` |
| First version that shows it | `1.1.0` ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |
| Replaces | [ADR-004](adr-004-one-commit-without-history-per-graph.md), for stores with `layout: folders` |

## Context

A graph for each protected branch of each project would need many branches in the store. The
list of branches of the store would grow with the branches of every project, and branch names of
two projects would have to share one namespace.

## Decision

A store with `layout: folders` keeps every graph in the branch `graphs`, at
`<project folder>/<branch folder>/`. The branch is one commit without parent. A publication
replaces the folder of one graph on top of the tree it read, and pushes with a lease. When the
push is refused, it reads the branch again and, while its own folder is as it expected, tries
again.

## Consequences

- Publishers of different graphs do not undo each other.
- When the server allows partial clone, reading or publishing one graph does not transfer the
  graphs of the others. When it does not, the whole branch is downloaded, up to 1 GiB.
- Publishing does not write `main`: the README lists projects and links to their folders.
- A store still keeps no earlier graph.
- Versions 1.0.x refuse such a store. A store without `layout` works as ADR-004 says.
- A protected branch rule that forbids forced pushes on `graphs` also forbids publishing.

## Evidence

-
  [`src/storage/folders.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/folders.ts),
  [`src/storage/layout.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/layout.ts),
  [`src/storage/migrate.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/migrate.ts)
-
  [`folders.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/folders.test.ts): "publishers in two processes all succeed"
-
  [`folders.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/folders.test.ts): "one folder of a store of 200 projects is pushed without the others"
-
  [`migrate.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/migrate.test.ts): "a store is moved to folders byte for byte, once"
