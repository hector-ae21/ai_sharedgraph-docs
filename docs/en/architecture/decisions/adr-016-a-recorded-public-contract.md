---
title: "ADR-016: A recorded public contract"
description: What 1.x promises to keep is a file, and a test fails when the code stops matching it.
---

# ADR-016: A recorded public contract

| Attribute | Value |
| --- | --- |
| Status | In force in `1.1.0` |
| First version that shows it | `1.0.0`, released on 2026-12-28 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Context

Scripts and scheduled jobs use the commands, the codes and the files. Several computers
with different versions read the same store.

## Decision

Commands, options, exit codes, error codes, JSON answers, tools, files and exports are
recorded in one file. A test compares it with the code, and says what changed and which
version step it needs. Fixtures of every version before `1.0` are read in the tests.

## Consequences

- A change of the contract cannot be made without seeing it in the review.
- Text output is not in it. A script has to use `--json`, the exit codes and the error
  codes.
- Files of a newer format are refused and not overwritten, so an old version does no
  harm in a store.
- `sharedgraph.yml` refuses keys that it does not know. A store that uses a new key
  needs the new version on every computer that reads it.

## Evidence

-
  [`test/contract/contract.json`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/contract/contract.json),
  [`docs/compatibility.md`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/docs/compatibility.md),
  [`src/core/config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/config.ts)
-
  [`contract.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/contract/contract.test.ts):
  "the public contract is the reviewed one"
-
  [`contract.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/contract/contract.test.ts):
  "a change says what changed and the version step it needs"
-
  [`migration.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/migration/migration.test.ts):
  "there are fixtures of every version before 1.0"
