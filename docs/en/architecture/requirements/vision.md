---
title: Vision
description: The problem Sharedgraph 1.x solves, its features, what it leaves out and the constraints it accepts.
---

# Vision

## Problem

| Question | Answer |
| --- | --- |
| The problem of | building the code graph of a project again on every computer |
| affects | developers, their coding agents and whoever keeps many repositories |
| and its impact is | the same work repeated, and answers that nobody can compare because each graph is of another commit |
| A good solution | builds the graph once, says which commit it is of, shares it where the code already is and never touches the project |

## Position

Sharedgraph is a command line for people and agents that need to know who calls what. It
does not extract the graph itself: a separate [engine](../../guides/choose-an-engine.md)
does. What it adds is the clean build, the store, the checks, and answers that join the
graph with the files you have now.

What a graph is worth to an agent, and where it does not help, is in the
[measurements](../../measurements/index.md).

## Features

| ID | Feature | Use cases |
| --- | --- | --- |
| F-01 | Install into the coding agents of a computer, and take it out again | [UC-01](use-cases/install-agents.md) |
| F-02 | Keep graphs in an ordinary Git repository that lists the projects | [UC-02](use-cases/create-store.md), [UC-03](use-cases/list-projects.md) |
| F-03 | Build the graph of one commit without touching the project | [UC-04](use-cases/build-graph.md) |
| F-04 | Publish without replacing a newer graph | [UC-05](use-cases/publish-graph.md) |
| F-05 | Keep every graph of a store up to date from one scheduled job | [UC-06](use-cases/sync-store.md) |
| F-06 | Fetch a graph and check it before it is used | [UC-07](use-cases/pull-graph.md) |
| F-07 | Answer who calls a function, what it calls and how one reaches another | [UC-08](use-cases/query-code.md) |
| F-08 | Show who is affected by a change, also in other projects of a group | [UC-09](use-cases/analyze-impact.md) |
| F-09 | Keep secrets out of a store, and check signatures | [UC-05](use-cases/publish-graph.md), [UC-07](use-cases/pull-graph.md), [UC-10](use-cases/verify-store.md) |
| F-10 | Serve the same answers to agents, by a session hook and over MCP | [UC-11](use-cases/start-session.md), [UC-12](use-cases/serve-tools.md) |

## What is left out

- Extracting the graph. An engine does it, behind
  [one contract](../decisions/adr-013-a-contract-for-engines.md).
- A server. The store is a Git repository, and its access rules are those of the Git
  server.
- A history of graphs. A store keeps the latest graph of each project.
- Reading the meaning of code. Sharedgraph knows names, files and calls.
- Deciding who may write to a store. That belongs to the Git server.

## Constraints

- Git 2.38 or newer, and Node.js 24 or newer for the npm package. See
  [compatibility](../../reference/compatibility.md).
- An engine only where graphs are built.
- One runtime dependency, `yaml`. See
  [`package.json`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/package.json).
- No telemetry.
