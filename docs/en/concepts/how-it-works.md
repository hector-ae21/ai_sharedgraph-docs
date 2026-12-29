---
title: How it works
description: How a graph is built, shared through a Git repository and used to answer questions about code.
---

# How it works

A code graph records the functions and types of a project and which calls which. Sharedgraph
builds it once, keeps it in Git and lets everyone who can read that repository ask it
questions.

## Three pieces

| Piece | What it is |
| --- | --- |
| Project | A Git repository with an `origin` remote. Sharedgraph reads it and writes nothing in it |
| Store | A Git repository that lists projects in `sharedgraph.yml` and keeps the latest graph of each project, and of each selected branch |
| Home folder | `~/.sharedgraph` on each computer, with the local copies, the stores and the settings |

## Building

The [engine](../guides/choose-an-engine.md) reads a clean export of one commit, so uncommitted
files never reach a graph. The graph, a `meta.json` that says what it is and, with graphify, a
report are kept in the home folder. By default no model is involved.

## Sharing

Publishing scans the graph for [secrets](../guides/secrets.md), signs it when a key is set and
replaces the folder of that graph in the branch `graphs` of the store, which is one commit
without parent. A store keeps the latest graph of each project and
[selected branch](../guides/protected-branches.md), with no history of earlier ones. Access to the store is the access
to the graphs.

`publish` shares what one computer built. `sync`, by hand or from a
[scheduled job](../guides/keep-graphs-up-to-date.md), builds and publishes every project whose
branch moved.

## Asking

A query uses the local copy, and fetches it first when there is none. It joins the calls of the
graph with a text search of your checkout, which matters in two ways:

- Every answer names the commit of the graph and how many commits behind it is, and the files
  changed since then are read as text.
- A call that cannot be assigned to one function is listed as `unresolved:` and not dropped.

A graph holds what the engine finds in the code. It holds few links between projects, so
[`impact` with a group](../guides/groups-and-impact.md) says which of its links are proven.

## Coding agents

An agent asks the same questions: Claude Code through the plugin and its skill, others through
the [MCP server](../guides/coding-agents.md#the-mcp-server). The tools change nothing in a
project or a store.
