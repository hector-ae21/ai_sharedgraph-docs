---
title: "ADR-015: Only proven links between projects are followed"
description: A use in another project counts as affected only when the graph writes the full name.
---

# ADR-015: Only proven links between projects are followed

| Attribute | Value |
| --- | --- |
| Status | In force in `1.0.1` |
| First version that shows it | `0.5.0`, released on 2026-12-28 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Context

Each graph is built alone. According to the
[README](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/README.md#impact-and-groups),
graphify 0.9.134 records no call into another package. A name such as `parse` can be in
every project of a group.

## Decision

`impact --group` gives three lists. A use that writes the full name is proven, and its
callers there are followed. A use of the same name is listed apart and not followed. A
file that imports a package is listed without names.

## Consequences

- What is in the first list can be trusted to be about this code.
- In a language where graphs do not write full names, the first list is empty, and the
  other two are hints.
- An answer without links is not a promise that nothing is affected.
- A link says that the name is used there, and not that it is called.

## Evidence

-
  [`src/query/links.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/links.ts),
  [`src/query/impact.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/impact.ts)
-
  [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/impact.test.ts):
  "the same name alone stays apart, is not followed, and package imports are said"
-
  [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/impact.test.ts):
  "a PHP class imported under a prefix of the project is proven and followed"
