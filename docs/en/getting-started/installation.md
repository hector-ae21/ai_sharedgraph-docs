---
title: Installation
description: What Sharedgraph needs, how to install it, update it and remove it.
---

# Installation

## Requirements

| Requirement | Used for |
| --- | --- |
| Node.js 24 or later | Running Sharedgraph |
| Git 2.38 or later | Reading the project and storing the graphs |
| An engine: [graphify](https://pypi.org/project/graphifyy/) 0.9.134 or a later 0.9 release, or codebase-memory-mcp 0.13.0 | Building a graph. Only on the computers that build |
| OpenSSH 8.3 or later | Only for [signatures](../guides/signatures.md) |

graphify is the default engine. See [Choose an engine](../guides/choose-an-engine.md).
Sharedgraph finds the engine on `PATH`, or at the absolute path that you set in
[`config.yml`](../reference/configuration.md#config-yml).

## Install the command

```console
npm install --global sharedgraph@1.0.1
```

## Check the installation

```console
sharedgraph doctor
```

In a project that already has a store and a graph:

```text
ok    node: 24.14.0
ok    git: git version 2.52.0.windows.1
ok    home: ~/.sharedgraph is private to its user
ok    config: ~/.sharedgraph (1 store)
ok    engine: graphify 0.9.137
ok    agents: codex, cursor, gemini, copilot
ok    stats: counted only in ~/.sharedgraph/stats.json; stats: false in config.yml turns it off
ok    project: github.com/acme/app
ok    store: https://github.com/acme/graphs.git (3 graphs)
ok    graph: commit 728eb864a9
```

`warn` marks something that is missing but not always needed, such as graphify on a
computer that only downloads graphs. A `fail` makes the command exit 1.

## Connect your coding agent

`sharedgraph setup` installs Sharedgraph into the agents it finds on this computer: the
plugin and its `sharedgraph` skill into Claude Code, and the MCP server into Codex, Cursor,
Gemini CLI and GitHub Copilot CLI. See [Coding agents](../guides/coding-agents.md).

## Update

Run the install command with the new version. Then run `sharedgraph setup` again if Node.js
or Sharedgraph moved, and update the plugin from `/plugin` in Claude Code. Coming from 0.x,
read [Update from 0.x](../guides/update-from-0x.md).

## Remove

```console
sharedgraph uninstall
npm uninstall --global sharedgraph
```

`uninstall` takes out what `setup` added. Settings and local copies stay in
`~/.sharedgraph/`; delete that folder to remove them. Sharedgraph writes nothing inside your
projects.

## Next step

Follow the [quick start](quick-start.md).
