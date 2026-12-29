---
title: System context
description: Who starts Sharedgraph, through which interface, and what it reads, starts and contacts.
---

# System context

<div class="site-diagram" role="region" aria-label="Scrollable UML system context diagram" tabindex="0" markdown>

![People, agents and a scheduled job start Sharedgraph, which reads a clone, starts an engine and uses a Git server](../../../assets/diagrams/system-context.svg){ width="773" height="464" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/system-context.puml)

## Neighbors

| Neighbor | Relation |
| --- | --- |
| Clone of a project | Read with Git and as files. Never written. |
| Engine | A separate program, started only to build. It gets a folder of sources and returns a graph. |
| Store | A Git repository. Read by everyone who asks, written by those who publish. |
| Repositories of the projects | Contacted by `sync`, which copies them, and by `add`, which asks for the default branch. |
| Model | Contacted by the engine, never by Sharedgraph, and only when the [model policy](../../guides/privacy-and-models.md) allows it. |
| npm registry, GitHub releases and image registries | Distribute the program. They are not contacted at run time. |
| MCP registry | Lists the MCP server. It is not contacted at run time. |

## Interfaces

| Interface | Offers | Writes to the store |
| --- | --- | --- |
| Command line | Every [command](../../reference/commands.md) | `init`, `add`, `remove`, `group`, `publish`, `sync` |
| Session hook | A few lines when a session starts, from `hook session-start` | Never |
| MCP server | The [tools](../../reference/mcp-tools.md) `callers`, `calls`, `path`, `impact` and `status` | Never |
| Library | Readers of `sharedgraph.yml` and of project addresses, and the types | Never |
| Static page | A [page](../../guides/static-site.md) of the names in a store | Never |

The library is what
[`src/index.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/index.ts)
exports.

## One identity for each project

A project is known by the address of its `origin` remote. Every form of the same address
gives the same key, so a clone over SSH and one over HTTPS share a graph. A clone
without that remote, or without a commit, is not a project. The rules are in
[`src/core/project.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/project.ts).
