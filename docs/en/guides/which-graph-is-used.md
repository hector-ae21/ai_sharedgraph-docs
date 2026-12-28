---
title: Which graph is used
description: How Sharedgraph identifies a project, finds its store and tells how current a graph is.
---

# Which graph is used

## The project

Sharedgraph reads the identity of the project from the `origin` remote. It accepts
`https`, `ssh` and `git@host:path` addresses, also with nested groups. Credentials
in the address are dropped and never printed.

The identity is written as `host/owner/.../name` in lower case. Two clones of the
same repository share it.

## The store

1. The entry in your `config.yml` for the owner of the project or a parent group.
2. Otherwise, the repository `graphs` of the owner on the same host. With nested
   groups, Sharedgraph looks in the subgroup first and then walks up to the top
   group. It uses SSH first when the project remote uses SSH, and then HTTPS.

Not finding a store is a normal answer. A repository that was not found is
remembered for one day, and one that denied access for one hour.

## The graph

A graph that you build is the copy of this computer at once, and `status` marks it
`built here`. `pull` keeps it while the published commit is in its history. It replaces it when
the published graph is newer, when the two histories differ or when the clone cannot tell.

## How current it is

Every query says which commit the graph comes from and how many commits behind it
is. The files that changed since that commit are read from text only.

```console
sharedgraph callers parseConfig
```

```text
callers of parseConfig (graph 728eb864a9, 1 behind, changed files read as text: 1)
loadConfig src/config.js:6
= 1 result, tests left out
```

```console
sharedgraph status
```

```text
project: github.com/acme/app at d52eb9b774
graph: 728eb864a9 (1 commit behind), built 2026-12-28T09:08:08.520Z
engine: graphify 0.9.137, model none
size: 10 nodes, 17 edges
built here
store: https://github.com/acme/graphs.git has 728eb864a9
```

`status` exits 3 when the graph is outdated or missing. Without a graph, it suggests
one next step: `init`, `add`, `build`, `pull` or `doctor`. With an invalid
`config.yml` it says that the store cannot be read, and `doctor` gives the reason.

## Calls on values

A call on a value whose declared type comes from an external package is left out of
the answer. A call that cannot be told apart is listed as `unresolved:`.

## Another folder

`-C <folder>` runs any command as if it started in that folder:

```console
sharedgraph -C ~/code/app callers parseConfig
```
