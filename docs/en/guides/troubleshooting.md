---
title: Troubleshooting
description: What the common situations and error messages of Sharedgraph mean and what to do.
---

# Troubleshooting

Start with `sharedgraph doctor`, which checks Node.js, Git, the home folder, `config.yml`, the
engine, the coding agents, the project, its store and the local graph.

With `--json`, a failure is also written to standard output, with its `code`, `message` and
`hint`. See [Exit codes](../reference/exit-codes.md#error-codes).

## Nothing appears when a session starts

That is the expected answer when the folder is not a project or when there is no
local copy of its graph yet. Check with `sharedgraph status`. See
[Which graph is used](which-graph-is-used.md).

## This folder is not a project

```text
project.unknown: This folder is not a project.
hint: Run it inside a Git repository with a commit and an origin remote.
```

Run the command inside such a repository, or add `-C <folder>`.

## No graph is published

```text
graph.missing: No graph is published for github.com/acme/scratch.
hint: Build and publish one with sharedgraph build and sharedgraph publish.
```

`status` suggests the next step for this project: `add` when the store does not list it,
otherwise `build` or `pull`.

## A store was just created and is not found

A missing store is remembered for one day, and a refused access for one hour. Run
`init` with the URL of the store to forget it at once:

```console
sharedgraph init https://github.com/acme/graphs.git
```

A private repository and a missing one look the same:

```text
graph.missing: No graph is published for github.com/other/thing.
hint: A private repository and a missing one look the same: check that it exists and that Git can sign in to it, or set the store for this owner in config.yml.
```

## `publish` refuses the branch

```text
store.conflict: Not published: the graph is from experiment, and the store lists main.
hint: Build main and publish that, or use --force.
```

Build the listed branch and publish that, or use `--force`.

## `init` refuses the repository

```text
store.conflict: The repository is not empty and is not a graph store.
hint: The repository must be empty: create one without a README or any commit.
```

Create an empty repository for the store.

## A graph holds what looks like a secret

`secrets.found` names the file and the kind. See [Secrets](secrets.md).

## A signature is refused

```text
signature.untrusted: The graph is signed by a key that is not trusted.
hint: Add the public key under signing.signers in config.yml, if you trust it.
```

For `signature.missing`, ask whoever publishes to sign, then `pull`. For
`signature.unavailable`, install OpenSSH 8.3 or later, or give the path of a key file and not the
key. See [Signatures](signatures.md).

## A model is refused

```text
model.denied: Nothing was sent to the gemini model.
hint: Run it again with --yes to agree without being asked.
```

See [Privacy and models](privacy-and-models.md).

## The engine is missing or not supported

```text
engine.missing: The engine codebase-memory-mcp was not found.
hint: Install it, or set its path under engines in config.yml.
```

```text
engine.unsupported: graphify 0.9.46 is not supported.
hint: Install a supported version of the engine.
```

Install a supported version, or set the absolute path of the right one under `engines`
in `config.yml`.

## Git is too old

`doctor` reports it, and the commands that need Git fail with `git.failed` and the version
found. Update Git to 2.38 or newer.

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

## Another process holds a lock

`lock.busy` means that another command is still working on the same project or store. Wait for
it to finish. The hint names the lock file, which you can delete if no Sharedgraph process is
running.

## The configuration file is not valid

`doctor` reports it once, with the key at fault:

```text
fail  config: ~/.sharedgraph/config.yml: engines.graphify: must be the absolute path of an executable
```

Other commands fail with `config.invalid`, except `status`, which says
`store: cannot be read (config.invalid)`. Fix the file and run the command again.

## `measure` cannot read the questions

```text
config.invalid: Cannot read ~/code/app/nothing.yml.
hint: Check that the file exists and can be read.
```

## A path is too long on Windows

A very deep `SHAREDGRAPH_HOME` can exceed the path limit. Git or the engine then
fails with this hint:

```text
hint: A path is too long. Set SHAREDGRAPH_HOME to a shorter folder.
```

Set `SHAREDGRAPH_HOME` to a short folder.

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
nothingHere: not in the graph (graph 728eb864a9, 0 behind). Search the files for it instead.
```

The symbol may be newer than the graph, or the graph may not cover that file.

## Answers list `unresolved` hits

A call that may or may not be to that function is listed apart instead of being
dropped. Check it in the file, or add `@file` to the name.
