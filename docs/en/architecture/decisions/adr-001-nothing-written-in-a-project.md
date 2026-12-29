---
title: "ADR-001: Nothing is written in a project"
description: Sharedgraph keeps everything in a home folder and leaves a project as it was.
---

# ADR-001: Nothing is written in a project

| Attribute | Value |
| --- | --- |
| Status | In force in `1.2.0` |
| First version that shows it | `0.1.0`, released on 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Context

A tool that works on a repository can leave files, hooks or settings in it. Then they
have to be ignored, reviewed or removed by everyone who works there.

## Decision

Sharedgraph writes in its home folder and in the store. It does not write in a project:
no file, no hook, no Git setting. Reading does not even refresh the index of Git.

## Consequences

- A project can be used with Sharedgraph without a commit in it, and without the
  agreement of the rest of its team.
- The settings of a project are in the store, so they are the same for everyone who uses
  that store.
- Two clones of a project on one computer share one copy of the graph.
- Copies and builds take space in the home folder.
- `site` writes in a project only when the user names a folder there with `--out`.

## Evidence

-
  [`src/core/paths.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/paths.ts),
  [`src/core/exec.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/exec.ts),
  [`.github/SECURITY.md`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/.github/SECURITY.md)
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "a build exports the commit and leaves the project as it was"
-
  [`workflow.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/workflow.test.ts):
  "a project goes from a new store to a fetched graph without being touched"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "reading a project leaves its index alone and runs no hook"
