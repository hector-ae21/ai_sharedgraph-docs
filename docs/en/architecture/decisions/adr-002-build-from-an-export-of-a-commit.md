---
title: "ADR-002: Build from an export of a commit"
description: The engine reads an archive of one commit and never the working tree of the user.
---

# ADR-002: Build from an export of a commit

| Attribute | Value |
| --- | --- |
| Status | In force in `1.3.0` |
| First version that shows it | `0.1.0`, released on 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Context

A working tree has changes that are not committed, ignored files and folders of
dependencies. A graph of it cannot be named by a commit, and two people would not get
the same one.

## Decision

`build` exports the current commit with `git archive` into a folder of its own, without
the filters of the repository, and gives the engine that folder.

## Consequences

- A graph is of exactly one commit, and every answer can name it.
- What is not committed is not in the graph. The questions
  [read those files as text](adr-006-join-the-graph-with-the-text.md).
- No program that the project configures runs. Files in Git LFS or git-crypt reach the
  engine as they are stored.
- A partial clone has to be completed before it can build.
- The same sources give the same bytes, whatever the system.

## Evidence

-
  [`src/sync/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/build.ts),
  [`src/sync/tar.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/tar.ts)
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "a build exports the commit and leaves the project as it was"
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "the same graph gives the same checksum"
-
  [`content.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/content.test.ts):
  "a build never runs a filter of the repository"
