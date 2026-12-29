---
title: Visual Studio Code
description: See who calls a function and what a change affects in Visual Studio Code, from the graph of your repository.
---

# Visual Studio Code

The extension [`sharedgraph-vscode`](https://github.com/hector-ae21/sharedgraph-vscode) shows who
calls a function and what a change affects without leaving the editor. It runs the
`sharedgraph` command of your computer.

## Requirements

- VS Code 1.105 or newer.
- `sharedgraph` 1.0.0 or newer, with what it needs. See
  [Installation](../getting-started/installation.md).
- A repository with a graph, published in its store or built with `sharedgraph build`.
  `sharedgraph status` in the repository says which one it has.

## Install it

Download the `.vsix` file from the
[releases of the extension](https://github.com/hector-ae21/sharedgraph-vscode/releases). Then run
`Extensions: Install from VSIX...` in the command palette, or this command with the name of the
file you downloaded:

```console
code --install-extension sharedgraph-vscode-0.1.0.vsix
```

## Commands

Place the cursor on a symbol and use the context menu of the editor or the command palette.

| Command | What it shows |
| --- | --- |
| Sharedgraph: Who Calls This | The places that call the function |
| Sharedgraph: What This Calls | The functions it calls |
| Sharedgraph: Impact of Changing This | Its callers by distance, with those in tests marked |
| Sharedgraph: Show Graph State | The details behind the status bar item |
| Sharedgraph: Refresh Graph State | Reads the state again |

The results appear in the **Sharedgraph** view of the panel, grouped by file. The status bar says
whether the graph is up to date, behind, missing, or whether the command was not found.

## Settings

| Setting | Default | Meaning |
| --- | --- | --- |
| `sharedgraph.path` | empty | Absolute path of the command. Empty finds it on `PATH`. A workspace cannot set it |
| `sharedgraph.deep` | `false` | Follow calls further than one step in Who Calls This and What This Calls |

## Limits and privacy

A list shows at most 200 results and says how many were left out. The extension is disabled in
untrusted and virtual workspaces. It has no telemetry and sends nothing over the network by
itself: it runs read-only `sharedgraph` commands, which may contact the Git store of your project.
