---
title: Installation
description: What Sharedgraph needs and how to install the command line tool and the Claude Code plugin.
---

# Installation

## Requirements

| Requirement | Used for |
| --- | --- |
| Node.js 24 or later | Running Sharedgraph |
| Git | Reading the project and storing the graphs |
| graphify 0.9.134 or a later 0.9 release | Building a graph. Only on the computers that build |

Sharedgraph finds graphify on `PATH`, or at the absolute path that you set in
[`config.yml`](../reference/configuration.md#files-on-each-computer).

## Install the command

```console
npm install --global sharedgraph@0.1.0
```

## Check the installation

```console
sharedgraph doctor
```

In a project that already has a store and a graph:

```text
ok    node: 24.14.0
ok    git: git version 2.52.0.windows.1
ok    config: ~/.sharedgraph (1 store)
ok    engine: graphify 0.9.134
ok    agents: claude-code
ok    project: github.com/acme/app
ok    store: https://github.com/acme/graphs.git (1 graph)
ok    graph: commit da755e16cd
```

`warn` marks something that is missing but not always needed, such as graphify on a
computer that only downloads graphs. A `fail` makes the command exit 1.

## Where it keeps its files

Sharedgraph keeps its files in `~/.sharedgraph/`. Set `SHAREDGRAPH_HOME` to use
another directory. It writes nothing inside your projects. See
[Configuration](../reference/configuration.md).

## Next step

Follow the [quick start](quick-start.md).
