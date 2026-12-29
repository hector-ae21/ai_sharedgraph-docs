---
title: Keep a graph for each protected branch
description: Choose which branches of a project have a graph, how sync adds and removes them and which one a question uses.
---

# Keep a graph for each protected branch

A store with one branch, which is what `init` creates since 1.1.0, can keep a graph of more than
the listed branch of each project. A store made by 1.0 has to be [moved](move-to-one-branch.md)
first.

## Choose the branches

`branches` in `sharedgraph.yml` says which other branches have a graph, for the whole store or
for one project:

```yaml title="sharedgraph.yml"
version: 1
layout: folders
branches: protected
projects:
  app:
    url: https://github.com/acme/app.git
    branch: main
  shop:
    url: https://github.com/acme/shop.git
    branch: main
    branches: ['release/*', MOODLE_405_STABLE]
    maxBranches: 30
```

| Value of `branches` | Branches with a graph |
| --- | --- |
| Not given | The listed branch only |
| `protected` | The listed branch and those that GitHub or GitLab mark as protected |
| A list | The listed branch and those that match a name or a pattern. `*` matches any characters, `/` included |

`init` writes `branches: protected` in a new store. `add --branches` sets it for one project:

```console
sharedgraph add https://github.com/acme/shop.git --branch main --branches 'release/*'
```

## Keep them up to date

`sync` builds the branches whose tip differs from their graph. Two branches at one commit are
built once. See what it would do first:

```console
sharedgraph sync --dry-run
```

```text
current api main 640a9d7564
current app main f3633cd0a1
would publish app release/1.0 4fae661029
current core main 369bfd2a3a
current shop main ddcf1f1c43
4 projects, 5 graphs: 1 to publish, 4 up to date, 0 failed
```

When a branch is deleted, or stops being selected, the next `sync` removes its graph:

```text
current api main 640a9d7564
current app main f3633cd0a1
removed app release/1.0
current core main 369bfd2a3a
current shop main ddcf1f1c43
4 projects, 5 graphs: 0 published, 1 removed, 4 up to date, 0 failed
```

Nothing is removed when the list of branches cannot be read in full: the host does not answer,
refuses, or names no protected branch at all. `--keep-removed` removes nothing. The listed branch
keeps its graph even if the repository loses the branch.

A project has at most 20 branches with a graph, or `maxBranches`, up to 100. Above that, the
listed branch and the most recently committed ones are taken, with a warning.

## Branches with nothing to analyze

A selected branch can hold nothing that the engine reads: only a `README.md`, for example, or
nothing that is left after the exclusions. `sync` reports it as `empty`, and it is not a failure.
Here `release/2.0` holds only a `README.md`:

```text
published app main 193ae91f28
published app release/1.0 193ae91f28
empty app release/2.0 b966e9ba81
1 project, 3 graphs: 2 published, 0 up to date, 1 empty, 0 failed
```

When a branch that had a graph becomes empty, `sync` removes that graph, under the same conditions
as for a branch that is no longer selected. Here the code of `release/1.0` was deleted:

```text
current app main 193ae91f28
empty app release/1.0 9aa4414b76
removed app release/1.0
empty app release/2.0 b966e9ba81
1 project, 3 graphs: 0 published, 1 removed, 1 up to date, 2 empty, 0 failed
```

An empty branch has no graph to compare with, so every run looks at it again. A dry run builds
nothing, so it lists such a branch as one it would publish. On the listed branch, having nothing to
analyze is a failure.

## Read the list of protected branches

Sharedgraph asks the API of GitHub, GitHub Enterprise or GitLab over HTTPS, with the credential
that Git already has for that host, or `SHAREDGRAPH_READ_TOKEN` in a scheduled job. It never
asks you for one.

| Host | The token needs |
| --- | --- |
| GitHub | Read access to the contents of the repository (fine-grained token) |
| GitLab | `read_api` and `read_repository` |

On another host, list the branches by name or pattern.

## Which graph answers

`pull` brings every published branch, or one with `--branch`. A question uses, in this order:

1. The graph you built of the current commit.
2. The graph of the current branch.
3. The published branch with the nearest merge base with `HEAD`, the listed one on a tie.

The answer says which one it used:

```console
sharedgraph callers parseConfig
```

```text
graph: branch release/1.0 at 4fae661029, the nearest to the current branch
callers of parseConfig (graph 4fae661029, 1 behind)
appMain src/app.js:4
= 1 result, tests left out
```

`build` keeps a graph of a branch that the store does not select on your computer only. It goes
when you delete the branch. For [links between projects](groups-and-impact.md), the other project
answers with its graph of the same branch name when that is published, and of its listed branch
otherwise.
