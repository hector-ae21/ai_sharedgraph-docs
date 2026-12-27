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
Built the graph of da755e16cd: 10 nodes, 17 edges
Published app at da755e16cd
```

`publish` takes a graph of the branch that the store lists. A graph of another branch
is refused:

```text
store.conflict: Not published: the graph is from experiment, and the store lists main.
hint: Build main and publish that, or use --force.
```

`--force` publishes it anyway. It also publishes over a graph that is the same or
newer, which `publish` otherwise leaves in place.

## Everyone else

```console
sharedgraph pull
sharedgraph status
```

```text
Fetched the graph of da755e16cd
project: github.com/acme/app at da755e16cd
graph: da755e16cd (up to date), built 2026-12-27T16:58:09.173Z
engine: graphify 0.9.134, model none
size: 10 nodes, 17 edges
fetched: 2026-12-27T16:58:16.068Z
store: https://github.com/acme/graphs.git has da755e16cd
```

`pull` checks what it downloads before it uses it: the size, the file names and
the SHA-256 of every file.

## Many projects in one folder

`--under` fetches the graph of every project checked out below a folder, up to six
levels down:

```console
sharedgraph pull --under ~/code
```

```text
current github.com/acme/app da755e16cd
3 projects: 0 updated, 1 up to date, 2 without a graph, 0 failed
```

## A graph you built yourself

`pull` keeps a graph built on this computer when the published one is not newer:

```text
Already current: the graph built here of da755e16cd is not older than the published one
```

## When two people publish at once

The push states which revision it expects to replace. If another person published
in between, Git rejects it. Sharedgraph reads the store again and publishes only if
the graph there is not the same or newer. It reports `store.conflict` if the store
keeps changing.
