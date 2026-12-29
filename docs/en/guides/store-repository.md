---
title: Store repository
description: The layout of the data repository and how Sharedgraph writes to it and reads from it.
---

# Store repository

The data repository, or store, is an ordinary Git repository that holds the graphs
of several projects.

## Layout

A store created by 1.1.0 or later has `layout: folders` and two branches:

| Branch | Content |
| --- | --- |
| `main` | `sharedgraph.yml`, a generated `README.md` and, with `init --ci`, the scheduled job |
| `graphs` | One commit without parent with every graph, at `<project folder>/<branch folder>/`, and a short `README.md` |

A store created by 1.0 has a branch `graph/<name>` for each graph instead of `graphs`. It works
as before until you [move it](move-to-one-branch.md).

A graph folder holds `graph.json.gz`, `meta.json` and, when there are any, `report.md` and
`meta.json.sig`.

The **project folder** is the path of the project below the owner of the store, its groups
included, ending in the name the store gives it: `app`, or `team/api`. A project of another owner
or host uses `<host>/<owner>/.../<name>`. Every part is in lower case and valid on Windows.

The **branch folder** is `@` and the branch name, with every byte outside
`A-Z a-z 0-9 . _ + -` written as `~` and two hex digits: `@main`, `@release~2f1.0.0`. A branch
with capitals ends in `^`, followed by a hex mask when not all its letters are capitals:
`@MOODLE_405_STABLE^`.

See [Configuration](../reference/configuration.md) for `sharedgraph.yml` and
[Graph format](../reference/graph-format.md) for the files.

## How it is written

Sharedgraph keeps a bare repository under `~/.sharedgraph/stores/` and writes with
Git plumbing commands. It never creates a working tree. The push uses
`--force-with-lease` with the revision it expects, so it cannot silently replace a
publication that it has not seen. In the branch `graphs` it replaces one folder, and tries again
when someone else published another graph meanwhile.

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
- A store with folders may hold 5000 projects and 20,000 graphs. When the server does not allow
  partial clone, a fetch may bring 1 GiB.
- A store with a branch for each graph may hold 2000 of them, and a fetch may bring 64 MB for
  each branch it asks for and 2 GB in all.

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
