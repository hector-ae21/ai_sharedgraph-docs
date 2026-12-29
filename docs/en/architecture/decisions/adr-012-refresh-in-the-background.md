---
title: "ADR-012: Refresh in the background and never stop a session"
description: The hook answers with what is on the computer, and an update runs in a process of its own.
---

# ADR-012: Refresh in the background and never stop a session

| Attribute | Value |
| --- | --- |
| Status | In force in `1.3.0` |
| First version that shows it | `0.1.0`, released on 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)); the waits after a failure since `0.2.0` |

## Context

A hook runs before an agent can work. A store can be slow, out of reach or missing, and
an agent can start many sessions in a day.

## Decision

The hook reads only the home folder and always ends with `0`. When the copy is missing
or old, it starts a `pull` that outlives it. After a failure, the next attempt waits an
hour, and then a day.

## Consequences

- A session does not wait for the network.
- The first session in a project says nothing about its graph. The next one does.
- A session can start with a graph that is about to be replaced. Every answer says which
  one it used.
- A failure is silent. `status` says when the store cannot be read.

## Evidence

-
  [`src/agents/session.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/session.ts),
  [`src/agents/refresh.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/refresh.ts),
  [`src/core/backoff.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/backoff.ts),
  [`hooks/hooks.json`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/hooks/hooks.json)
-
  [`main.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/main.test.ts):
  "the hook exits 0 and prints nothing when something is wrong"
-
  [`session.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/session.test.ts):
  "without a graph nothing is said, and a project without a copy is fetched"
-
  [`backoff.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/backoff.test.ts):
  "a failed refresh waits an hour, then a day, and a success ends the wait"
