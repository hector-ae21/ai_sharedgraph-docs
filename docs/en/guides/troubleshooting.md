---
title: Troubleshooting
description: What the common situations and error messages of Sharedgraph mean and what to do.
---

# Troubleshooting

Start with `sharedgraph doctor`.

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

## Nothing appears when a session starts

That is the expected answer when the folder is not a project or when there is no
local copy of its graph yet. Check with `sharedgraph status`. See
[Which graph is used](which-graph-is-used.md).

## A store was just created and is not found

A missing store is remembered for one day, and a refused access for one hour. Run
`init` with the URL of the store to forget it at once:

```console
sharedgraph init https://github.com/acme/graphs.git
```

A private repository and a missing one look the same. Check that Git can sign in to
it, or set the store for this owner in
[`config.yml`](../reference/configuration.md#files-on-each-computer).

## `publish` refuses the branch

```text
store.conflict: Not published: the graph is from experiment, and the store lists main.
hint: Build main and publish that, or use --force.
```

Build the listed branch and publish that, or use `--force`.

## A repository was renamed

A graph is published under the address of its project. After the repository is renamed, and
the store lists its new address, `status` says that the graph in the store belongs to the old
one, and `pull` does not use it:

```text
store: https://github.com/acme/graphs.git has a graph of the old address github.com/acme/app; build and publish it again
```

```text
graph.missing: The published graph belongs to the old address github.com/acme/app.
hint: Run sharedgraph build and sharedgraph publish.
```

Build and publish again. `publish` replaces the old graph and says so:

```text
warning: The graph in the store belonged to github.com/acme/app and was replaced.
Published app at 4c856a80e2
```

## `measure` cannot read the questions

```text
config.invalid: Cannot read ~/code/app\nothing.yml.
hint: Check that the file exists and can be read.
```

## The configuration file is not valid

`status` fails with the reason, and `doctor` reports it once:

```text
config.invalid: ~/.sharedgraph\config.yml: engines.graphify: must be the absolute path of an executable
hint: Fix the file and run the command again.
```

## A path is too long on Windows

A very deep `SHAREDGRAPH_HOME` can exceed the path limit. Git or the engine then
fails with this hint:

```text
hint: A path is too long. Set SHAREDGRAPH_HOME to a shorter folder.
```

Set `SHAREDGRAPH_HOME` to a short folder.

## graphify is missing or not supported

Building needs graphify 0.9.134 or a later 0.9 release.

```text
engine.unsupported: graphify 0.9.46 is not supported.
hint: Install a supported version of the engine.
```

Install a supported one, or set the absolute path of the right one under `engines`
in `config.yml`.

## `setup` reports a marketplace

Claude Code already has a plugin marketplace named `sharedgraph` from another source.
`setup` says so:

```text
agent.failed: The plugin marketplace sharedgraph of Claude Code is ~/code/app, not hector-ae21/ai_sharedgraph.
hint: Remove it with claude plugin marketplace remove sharedgraph and run setup again.
```

Remove it if you do not need it, then run `setup` again:

```console
claude plugin marketplace remove sharedgraph
```

## A symbol is not found

```text
nothingHere: not in the graph (graph da755e16cd, 0 behind). Search the files for it instead.
```

The symbol may be newer than the graph, or the graph may not cover that file.

## Answers list `unresolved` hits

A call that may or may not be to that function is listed apart instead of being
dropped. Check it in the file, or add `@file` to the name.

## Error codes

See the list in [Exit codes](../reference/exit-codes.md#error-codes).
