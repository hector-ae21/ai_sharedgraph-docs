---
title: Quick start
description: Create a store, build the graph of a project and ask it which functions call a symbol.
---

# Quick start

## Set up your coding agent

`setup` installs Sharedgraph into the [coding agents](../guides/coding-agents.md) it finds.
Look first at what it would change. With only Claude Code:

```console
sharedgraph setup --agent claude --dry-run
```

```text
claude:
  Add the plugin marketplace hector-ae21/ai_sharedgraph
  Install the plugin sharedgraph@sharedgraph
Dry run: nothing was changed.
```

Run `sharedgraph setup` to do it. Skip this step if you do not use a coding agent.

## Create a store

Create an empty repository named `graphs` next to your projects, without a README or
any commit. Then turn it into a store and list a project in it:

```console
sharedgraph init https://github.com/acme/graphs.git
sharedgraph add https://github.com/acme/app.git
```

```text
Created the store in https://github.com/acme/graphs.git
Using it for the projects of github.com/acme
Added app (branch main) in https://github.com/acme/graphs.git
```

Commands that change something accept `--dry-run`, which shows what they would do
without doing it.

## Build the graph

From a clone of the project:

```console
sharedgraph build
```

```text
Built the graph of 728eb864a9: 10 nodes, 17 edges
```

The graph is built from a clean export of a commit. Files that you have not
committed are not part of it. You can query it at once, also without a store.

## Query it

```console
sharedgraph callers parseConfig --deep
```

```text
callers of parseConfig (graph 728eb864a9, 0 behind)
loadConfig src/config.js:6
2 startServer src/server.js:4 via loadConfig
3 main src/app.js:4 via startServer
= 3 results, tests left out
```

```console
sharedgraph path main parseConfig
```

```text
path from main to parseConfig (graph 728eb864a9, 0 behind)
main src/app.js:3
-> startServer src/server.js:3 (called at src/app.js:4)
-> loadConfig src/config.js:5 (called at src/server.js:4)
-> parseConfig src/config.js:1 (called at src/config.js:6)
```

Every answer names the commit of the graph and how many commits behind it is.

## Next step

[Share the graph with your team](share-with-your-team.md).
