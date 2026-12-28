---
title: Actors and use cases
description: The roles that use Sharedgraph 1.x and the twelve use cases that answer their goals.
---

# Actors and use cases

A role is not a person. One person can have them all, and a scheduled job can have the
role of the publisher.

## Actors

| Actor | Goal |
| --- | --- |
| Developer | Know who calls what in the code of a project |
| Coding agent | The same, inside a session |
| Graph publisher | Build a graph and share it |
| Store owner | Decide which projects a store lists and under which rules |
| Scheduled job | Keep the graphs of a store at the head of their branches |
| Store | Secondary actor: a Git server that accepts or refuses each push |
| Engine | Secondary actor: extracts the graph |

## Asking

<div class="site-diagram" role="region" aria-label="Scrollable UML use-case diagram of asking" tabindex="0" markdown>

![The developer starts pullGraph, queryCode and analyzeImpact; the coding agent starts startSession and serveTools](../../../assets/diagrams/asking-use-cases.svg){ width="614" height="420" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/asking-use-cases.puml)

`pullGraph()` extends the questions: it runs when there is no copy. At the start of a
session it runs in the background and nobody waits for it.

## Keeping a store

<div class="site-diagram" role="region" aria-label="Scrollable UML use-case diagram of keeping a store" tabindex="0" markdown>

![The store owner creates, lists and verifies; the publisher builds and publishes; the scheduled job runs syncStore, which includes both](../../../assets/diagrams/store-use-cases.svg){ width="585" height="629" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/store-use-cases.puml)

`syncStore()` includes building and publishing. It decides first which projects need it.

## Catalog

| Use case | Command | Contacts the store | Writes to it |
| --- | --- | --- | --- |
| [UC-01](use-cases/install-agents.md) `installAgents()` | `setup`, `uninstall` | No | No |
| [UC-02](use-cases/create-store.md) `createStore()` | `init` | Yes | Yes |
| [UC-03](use-cases/list-projects.md) `listProjects()` | `add`, `remove`, `group` | Yes | Yes |
| [UC-04](use-cases/build-graph.md) `buildGraph()` | `build` | To read settings | No |
| [UC-05](use-cases/publish-graph.md) `publishGraph()` | `publish` | Yes | Yes |
| [UC-06](use-cases/sync-store.md) `syncStore()` | `sync` | Yes | Yes |
| [UC-07](use-cases/pull-graph.md) `pullGraph()` | `pull` | Yes | No |
| [UC-08](use-cases/query-code.md) `queryCode()` | `callers`, `calls`, `path` | Only without a copy | No |
| [UC-09](use-cases/analyze-impact.md) `analyzeImpact()` | `impact` | Without a copy, or with `--group` | No |
| [UC-10](use-cases/verify-store.md) `verifyStore()` | `verify` | Yes | No |
| [UC-11](use-cases/start-session.md) `startSession()` | `hook session-start` | Only in the background | No |
| [UC-12](use-cases/serve-tools.md) `serveTools()` | `mcp` | As the command behind the tool | No |

The names are those of this documentation.

## Commands without a specification

`status` and `doctor` report and change nothing. `stats` reads
[local counts](../../reference/configuration.md#local-counts), `site` writes a
[static page](../../guides/static-site.md), and `measure` runs the
[comparison](../../measurements/method.md) behind the published measurements. The
[commands](../../reference/commands.md) page covers them.
