---
title: Share with your team
description: Publish a graph to a data repository so that other people and their agents can download it.
---

# Share with your team

A graph is shared through a Git repository that holds only data. By default
Sharedgraph looks for a repository named `graphs` under the owner of the project,
on the same host. See [Store repository](../guides/store-repository.md).

## The person who builds

You need permission to push to the data repository.

```console
sharedgraph build
sharedgraph publish
```

```text
Built the graph of 728eb864a9: 10 nodes, 17 edges
Published app at 728eb864a9
```

`publish` takes a graph of the branch that the store lists. A graph of another branch
is refused:

```text
store.conflict: Not published: the graph is from experiment, and the store lists main.
hint: Build main and publish that, or use --force.
```

`--force` publishes it anyway. It also publishes over a graph that is the same or
newer, which `publish` otherwise leaves in place.

To publish without building by hand, see
[Keep graphs up to date](../guides/keep-graphs-up-to-date.md).

## Everyone else

```console
sharedgraph pull
sharedgraph status
```

```text
Fetched the graph of 728eb864a9
project: github.com/acme/app at 728eb864a9
graph: 728eb864a9 (up to date), built 2026-12-28T09:08:08.520Z
engine: graphify 0.9.137, model none
size: 10 nodes, 17 edges
fetched: 2026-12-28T09:08:48.625Z
store: https://github.com/acme/graphs.git has 728eb864a9
```

`pull` checks what it downloads before it uses it: the size, the file names and
the SHA-256 of every file.

## Many projects in one folder

`--under` fetches the graph of every project checked out below a folder:

```console
sharedgraph pull --under ~/code
```

```text
updated github.com/acme/app 728eb864a9
updated github.com/acme/core 5caa9d3f3a
updated github.com/acme/shop 80e1229e01
4 projects: 3 updated, 0 up to date, 1 without a graph, 0 failed
```

## A graph you built yourself

`pull` keeps a graph built on this computer when the published one is not newer:

```text
Already current: the graph built here of d52eb9b774 is not older than the published one
```

## When two people publish at once

The push states which revision it expects to replace. If another person published
in between, Git rejects it. Sharedgraph reads the store again and publishes only if
the graph there is not the same or newer. It reports `store.conflict` if the store
keeps changing.
