---
title: Use-case specifications
description: The twelve use cases of Sharedgraph 1.x, each specified as a conversation with its preconditions, its states and its exits.
---

# Use-case specifications

Each page has the same parts: a table with the facts, a diagram of the conversation, the
turns, the internal states, and the states of the
[operator context](../operator-context.md) where it can end.

| Use case | Primary actor | Ends in |
| --- | --- | --- |
| [UC-01](install-agents.md) `installAgents()` | Developer | `AGENTS_READY` |
| [UC-02](create-store.md) `createStore()` | Store owner | `STORE_READY` |
| [UC-03](list-projects.md) `listProjects()` | Store owner | `PROJECT_LISTED` |
| [UC-04](build-graph.md) `buildGraph()` | Graph publisher | `GRAPH_BUILT` |
| [UC-05](publish-graph.md) `publishGraph()` | Graph publisher | `GRAPH_PUBLISHED` |
| [UC-06](sync-store.md) `syncStore()` | Scheduled job | `GRAPH_PUBLISHED` |
| [UC-07](pull-graph.md) `pullGraph()` | Developer | `GRAPH_HELD` |
| [UC-08](query-code.md) `queryCode()` | Developer | `ANSWER_GIVEN` |
| [UC-09](analyze-impact.md) `analyzeImpact()` | Developer | `ANSWER_GIVEN` |
| [UC-10](verify-store.md) `verifyStore()` | Store owner | `STORE_VERIFIED` |
| [UC-11](start-session.md) `startSession()` | Coding agent | `SESSION_INFORMED` |
| [UC-12](serve-tools.md) `serveTools()` | Coding agent | `ANSWER_GIVEN` |

## How to read the diagrams

- Each arrow inside the large box is one turn. The note says who acts, in bold.
- The small boxes are the internal states, in the order of the table of the page.
- An arrow that leaves the box ends in a state of the operator context. An orange one is
  the end when the goal was not reached.

## Exit codes

Wrong usage ends with `2`, a missing or outdated graph with `3` and any other failure
with `1`. The rule is in
[`src/core/errors.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/errors.ts),
and the meaning of each code in [exit codes](../../../reference/exit-codes.md).
`hook session-start` always ends with `0`.
