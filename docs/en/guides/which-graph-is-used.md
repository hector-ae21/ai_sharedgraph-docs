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
`built here`. `pull` replaces it only with a published graph that is newer.

## How current it is

Every query says which commit the graph comes from and how many commits behind it
is. The files that changed since that commit are read from text only.

```console
sharedgraph status
```

```text
project: github.com/acme/app at 9aed31cfd5
graph: da755e16cd (1 commit behind), built 2026-12-27T16:58:09.173Z
engine: graphify 0.9.134, model none
size: 10 nodes, 17 edges
fetched: 2026-12-27T16:58:17.566Z
store: https://github.com/acme/graphs.git has da755e16cd
```

`status` exits 3 when the graph is outdated or missing. Without a graph, it suggests
one next step: `init`, `add`, `build`, `pull` or `doctor`. With an invalid
`config.yml` it fails and exits 1.

## Calls on values

A call on a value whose declared type comes from an external package is left out of
the answer. A call that cannot be told apart is listed as `unresolved:`.

## Another folder

`-C <folder>` runs any command as if it started in that folder:

```console
sharedgraph -C ~/code/app callers parseConfig
```
