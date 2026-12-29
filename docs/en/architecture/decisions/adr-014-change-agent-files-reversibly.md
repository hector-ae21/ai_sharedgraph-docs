---
title: "ADR-014: Change agent files so that it can be undone"
description: Setup adds one entry as text, notes it and takes out only what it added.
---

# ADR-014: Change agent files so that it can be undone

| Attribute | Value |
| --- | --- |
| Status | In force in `1.3.0` |
| First version that shows it | `0.4.0`, released on 2026-12-28 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Context

The configuration of an agent belongs to the user. It can have comments, an order and
other servers, and a tool that reads it and writes it again would lose part of that.

## Decision

`setup` changes the text of the file only where the entry goes, notes what it added and
keeps a copy of the file. `uninstall` removes that text, and leaves an entry that is no
longer the same.

## Consequences

- After `uninstall`, a file that nobody else changed is the same as before.
- A file in a form that cannot be changed safely is refused, and the user edits it by
  hand.
- The entry has absolute paths, so it stops working when Node.js moves to another
  folder.
- The copies hold whatever the files held, tokens included. They are in the private home
  folder, and `uninstall` does not delete them.

## Evidence

-
  [`src/agents/mcp-config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/mcp-config.ts),
  [`src/agents/jsonc.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/jsonc.ts),
  [`src/agents/toml.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/toml.ts)
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "setup adds one entry and uninstall gives back the same file"
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "an entry changed by hand is left, and setup does not touch it"
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "what cannot be changed safely is left as it is"
