---
title: Compatibility
description: The supported versions and what a 1.x version of Sharedgraph keeps.
---

# Compatibility

Sharedgraph follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html). To come from an
earlier version, see [Update from 0.x](../guides/update-from-0x.md).

## Supported versions

| Program | Versions |
| --- | --- |
| Node.js, for the npm package | 24 and newer. Tests run with 24 and 26 on Linux and Windows, and with 24 on macOS |
| Git | 2.38 and newer. Tests run with 2.38.0 on Linux and with the current Git of the CI runners |
| OpenSSH, only for signatures | 8.3 and newer |
| graphify | 0.9.134 and later 0.9.x |
| codebase-memory-mcp | 0.13.0, tried on Linux x86_64 only |

Since 1.3.0 there are also executables for Linux, macOS and Windows on x64 and arm64, and a
container image for `linux/amd64` and `linux/arm64`. Both bring their own Node.js. The Linux
executables need glibc; see [Linux executables](../getting-started/installation.md#linux-executables).

Dropping a version listed here needs a major version. A minor version may add some.

## What is stable in 1.x

| Part | What is kept |
| --- | --- |
| Command line | Command names, options and their aliases, positional arguments, the values of options that take a fixed set, and the defaults of `--limit`, `--depth` and `--max`. `-C`, `--json`, `--help`, `-h` and `--version` |
| Exit codes | `0` done, `1` failed, `2` wrong usage, `3` the graph is outdated or missing |
| Error codes | The codes of failures, such as `graph.missing`, those of `verify`, and `unexpected` |
| `--json` answers | Keys, types and units. Sizes are in bytes and dates are ISO 8601; `ms`, `Usd` and `Days` in a key name its unit |
| MCP | Tool names, their arguments and annotations, and the protocol revisions answered |
| Files | `sharedgraph.yml`, `config.yml`, `meta.json`, `graph.json.gz`, the `build.json` of a measurement, the names of the files of a graph, the branches of a store that hold graphs, the names of their folders and the JSON schemas |
| Library | The names and types that `import ... from 'sharedgraph'` gives |
| Environment | `SHAREDGRAPH_HOME`, `SHAREDGRAPH_SIGNING_KEY` and, in a scheduled job, `SHAREDGRAPH_READ_TOKEN`, `SHAREDGRAPH_STORE_TOKEN` and `SHAREDGRAPH_SIGNING_KEY` |
| Coding agents | The command `hook session-start` and the MCP server entry that `setup` writes |

A **major** version may remove or rename any of these, change the type or meaning of a value, or
ask for something new from a command line or a file. A **minor** version may add commands,
options, keys, tools and error codes, and accept new values: read `--json` answers so that a new
key does no harm, and treat an error code you do not know as a failure. A **patch** version
changes none of them.

## What is not stable

- **Text output**: the lines a command prints without `--json`, help texts, messages, hints and
  warnings, what `hook session-start` tells an agent, and the text of MCP answers. Scripts should
  use `--json`, exit codes and error codes.
- **The page `site` writes**: its look, its files other than `index.html`, and the format of its
  data.
- **Engine-specific content**: properties of nodes and edges other than the ones in the
  [graph format](graph-format.md), which symbols and relations an engine finds, and the content of
  `report.md`.
- **The Sharedgraph home folder**, except `config.yml`. The next version reads what the one before
  left there.
- **Modules of the package** other than the main entry, and the source layout.

## Format versions

`sharedgraph.yml` and `config.yml` have `version: 1`, and `meta.json` has `formatVersion: 1`.
These numbers only change in a major version. A minor version may add an optional key.
`sharedgraph.yml` and `config.yml` refuse keys they do not know, so a file that uses a new key
needs that minor version on every computer that reads it; the changelog says so when it happens.
Every 1.x version reads what 0.1.0 and later wrote.

The keys `layout`, `owner`, `branches` and `maxBranches` of `sharedgraph.yml` are new in 1.1.0.
1.0.x refuses a file that has them, so update every computer before you
[move a store](../guides/move-to-one-branch.md) or use a store that 1.1.0 created.
