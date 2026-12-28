---
title: Runtime components
description: The source folders of Sharedgraph 1.x, what each one is responsible for and which ones it uses.
---

# Runtime components

<div class="site-diagram" role="region" aria-label="Scrollable UML component diagram" tabindex="0" markdown>

![Component diagram: mcp uses cli; cli uses agents, query, sync and ci; sync uses engines, security and storage; and all of them rest on core](../../../assets/diagrams/runtime-components.svg){ width="687" height="765" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/runtime-components.puml)

The diagram shows the uses that carry the main flows. `cli` also opens stores directly,
and `sync` uses the reader of graphs in `query`.

## Folders

| Folder | Responsibility |
| --- | --- |
| [`src/cli`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/cli) | Arguments, one module for each command, and the only place that prints |
| [`src/mcp`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/mcp) | The protocol, the tools and the folder of a call |
| [`src/agents`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/agents) | Installing into agents, the text of a session and its refresh |
| [`src/query`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/query) | Read a graph and a checkout, and answer |
| [`src/sync`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/sync) | Build, publish, pull, verify and the copy of this computer |
| [`src/engines`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/engines) | One adapter for each engine |
| [`src/security`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/security) | The secret scan and the signatures |
| [`src/storage`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/storage) | The Git store, how it is found and the checks of a bundle |
| [`src/ci`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/ci) | The text of the scheduled job |
| [`src/site`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/site), [`src/measure`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/measure) | The static page, and the comparison behind the measurements |
| [`src/core`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/core) | Processes, paths, locks, configuration, identity and clean text |
| [`src/types`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/types) | The types that more than one folder uses |

## Rules of the structure

- A command returns its result and never prints.
  [`scripts/verify-source-policy.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/verify-source-policy.mjs)
  fails the build when a command names the console. That is what lets the MCP server and
  `--json` use the same commands.
- Every external program is started from one module,
  [`src/core/exec.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/exec.ts),
  with a list of arguments and never through a shell.
- `query` never writes, and does not know where a graph came from.
- Within one command, each remote is asked for its branches once, so all its parts see
  the same store. See
  [`src/core/snapshot.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/snapshot.ts).
