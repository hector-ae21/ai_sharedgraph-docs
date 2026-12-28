---
title: The copy that answers
description: How Sharedgraph 1.x finds the store of a project, decides which graph answers and says how old it is.
---

# The copy that answers

The guide [which graph is used](../../guides/which-graph-is-used.md) shows the output.
This page gives the rules behind it.

## Which store

<div class="site-diagram" role="region" aria-label="Scrollable UML activity diagram of how a store is found" tabindex="0" markdown>

![An entry of config.yml wins; otherwise the graphs repository of the owner is tried, and then that of each group above](../../../assets/diagrams/store-lookup.svg){ width="321" height="791" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/store-lookup.puml)

- Finding no store is an answer, not a failure. `build` and the questions about a graph
  that was built here work without one.
- A private repository and a missing one can look the same from outside. That is why the
  hint names both.
- A lookup is an error only when no address answered at all (`store.offline`).

## Which graph

<div class="site-diagram" role="region" aria-label="Scrollable UML state diagram of the copy of a computer" tabindex="0" markdown>

![A copy is built or fetched; a built one stays while it includes the published commit, and require refuses an untrusted one](../../../assets/diagrams/local-copy-lifecycle.svg){ width="570" height="509" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/local-copy-lifecycle.puml)

A computer has one current copy for each project. The last graph built or fetched
becomes the current one, with one exception: `pull` keeps a graph built here when it is
the published one, or when the published commit is in its history. When the clone cannot
tell, the published graph wins.

A new copy goes to its own folder, and then a small file points to it. The previous copy
stays for one more round, so that a question that is reading it can end.

## When it is refreshed

| Moment | What happens |
| --- | --- |
| A question, with a copy | The copy answers as it is. The store is not asked |
| A question, without a copy | The graph is fetched first |
| `pull` | The store is asked |
| A session starts | A `pull` runs in the background when the last check was more than an hour ago. See [sessions](sessions-and-mcp.md) |

## How age is told

A question counts the commits between the graph and `HEAD`, and lists the files that
changed, committed or not. Those files are read as text and not from the graph.

| Situation | A question | `status` |
| --- | --- | --- |
| The graph is of `HEAD` | Says the commit | Exit code 0 |
| Behind | Says how many commits, and how many changed files were read as text | Exit code 3 |
| The commit is not in this clone | Says so | Exit code 3 |
| No graph | Fails with `graph.missing`, exit code 3 | Exit code 3, and one next step |

## Evidence

-
  [`src/storage/resolve.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/resolve.ts),
  [`src/storage/not-found.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/not-found.ts),
  [`src/sync/pull.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/pull.ts),
  [`src/sync/local.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/local.ts),
  [`src/cli/commands/status.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/status.ts)
-
  [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts):
  "the store of a project comes from config.yml or the graphs repository"
-
  [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts):
  "the store is looked for over the protocol of the project remote first"
-
  [`work.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/work.test.ts):
  "a local build stays until the store has a graph that it does not include"
-
  [`defects.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/defects.test.ts):
  "the graph built here and then published is not fetched again"
-
  [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts):
  "files changed since the graph are read from the text and the answer says how far behind"
-
  [`usability.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/usability.test.ts):
  "status with no graph names the one next step"
