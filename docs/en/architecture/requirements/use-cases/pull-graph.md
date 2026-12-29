---
title: "UC-07 pullGraph()"
description: Specification of the use case that brings the published graph of a project to this computer and checks it.
---

# UC-07 `pullGraph()`

What `sharedgraph pull` promises, turn by turn.

## Use-case information

| Attribute | Value |
| --- | --- |
| Identifier | UC-07 |
| Name | `pullGraph()` |
| Primary actor | Developer |
| Goal | A checked copy of the published graph |
| Precondition | Git on this computer can read the store |
| Successful postcondition | The copy that answers is the published graph, or a build of this computer that includes it |
| Failure postcondition | The copy that was here stays |
| Command | `sharedgraph pull` |

## Specification diagram

<div class="site-diagram" role="region" aria-label="Scrollable UML specification diagram of pullGraph" tabindex="0" markdown>

![UML state diagram that specifies the conversation of pullGraph](../../../../assets/diagrams/uc-pull-graph.svg){ width="832" height="1009" }

</div>

[Open the PlantUML source](../../../../assets/diagrams/sources/uc-pull-graph.puml)

## Detailed conversation

| Turn | Party | Exchange |
| --- | --- | --- |
| 1 | Developer | Runs `pull`, or asks a question when there is no copy |
| 2 | Sharedgraph | Finds the store |
| 3 | Sharedgraph | Compares the published revision with the copy |
| 4 | Store | Sends the files of the graph, or of each published branch |
| 5 | Sharedgraph | Checks the metadata and the signature, and then the files |
| 6 | Sharedgraph | Puts the graph in a new folder and points to it |

## Many projects at once

`pull --under <folder>` looks for clones below a folder, at most six levels down, and
fetches four at a time. It does not enter `node_modules`, `vendor`, `.git` or a clone
inside another one. One failure is listed and does not stop the rest.

## Internal states

| State | Description | Responsibility |
| --- | --- | --- |
| `Locating` | The store is looked for | Say how to name it when none is found |
| `Comparing` | Two graphs are known | Keep a build that includes the published commit |
| `Fetching` | The commit arrives | Stop at the size and time limits |
| `Checking` | The bundle is in a temporary folder | Check the signature before anything is expanded |
| `Installing` | The folder is renamed | Never change the folder of another copy |

## Connection with the operator context

- `GRAPH_PUBLISHED` → `pullGraph()` → `GRAPH_HELD`

| Exit | Meaning |
| --- | --- |
| `0` | The copy is current |
| `1` | `store.*`, `graph.corrupt`, `graph.version`, `signature.*` or `lock.busy` |
| `3` | No graph is published for this project, or it is of an old address |

## Vocabulary

**Developer** pulls.
**Sharedgraph** locates, compares, checks, installs.
**Store** sends.

## References

-
  [Publishing and fetching](../../behavior/publishing-and-fetching.md#what-is-checked-on-the-way-in)
- [The copy that answers](../../behavior/the-copy-that-answers.md)
- Code:
  [`src/cli/commands/pull.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/pull.ts),
  [`src/sync/pull.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/pull.ts),
  [`src/cli/under.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/under.ts)
