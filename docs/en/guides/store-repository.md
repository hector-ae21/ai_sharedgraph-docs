---
title: Store repository
description: The layout of the data repository and how Sharedgraph writes to it and reads from it.
---

# Store repository

The data repository, or store, is an ordinary Git repository that holds the graphs
of several projects.

## Layout

| Branch | Content |
| --- | --- |
| `main` | `sharedgraph.yml`, a generated `README.md` and, with `init --ci`, the scheduled job |
| `graph/<name>` | One commit without parent with `graph.json.gz`, `meta.json` and, when there are any, `report.md` and `meta.json.sig` |

Each publication replaces the branch of the project with a new commit without
parent. See [Configuration](../reference/configuration.md) for `sharedgraph.yml`
and [Graph format](../reference/graph-format.md) for the files.

## How it is written

Sharedgraph keeps a bare repository under `~/.sharedgraph/stores/` and writes with
Git plumbing commands. It never creates a working tree. The push uses
`--force-with-lease` with the revision it expects, so it cannot silently replace a
publication that it has not seen.

## How it is read

`pull` applies these checks before the graph is used:

| File | Largest size |
| --- | --- |
| `meta.json` | 64 KiB |
| `graph.json.gz` | 50 MiB, and 256 MiB once expanded |
| `report.md` | 5 MiB |

- Only the known file names, as ordinary files. No symbolic links.
- The SHA-256 of every file.
- The number of nodes and edges that `meta.json` states.
- A store may hold 2000 graph branches, and a fetch may bring 64 MB for each branch it asks for
  and 2 GB in all.

It writes to a temporary directory and renames it at the end, so a half-downloaded
graph is never used.

## Create a store

Create an empty repository on your host, without a README or any commit. Then:

```console
sharedgraph init https://github.com/acme/graphs.git
sharedgraph add https://github.com/acme/app.git
```

```text
Created the store in https://github.com/acme/graphs.git
Using it for the projects of github.com/acme
Added app (branch main) in https://github.com/acme/graphs.git
```

A repository that has other content is refused:

```text
store.conflict: The repository is not empty and is not a graph store.
hint: The repository must be empty: create one without a README or any commit.
```

## Use an existing store

Run `init` with its URL. It changes nothing in the store and registers it on this
computer for the projects of its owner:

```console
sharedgraph init https://github.com/acme/graphs.git
```

```text
Already a store: using it for the projects of github.com/acme
```

A URL that names no owner, such as a local path, is not registered. Add it to
[`config.yml`](../reference/configuration.md#config-yml) yourself.

Anyone who can read the store can read the graphs in it. Give the store the same
access rules as the code it describes.
