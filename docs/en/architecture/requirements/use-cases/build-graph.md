---
title: "UC-04 buildGraph()"
description: Specification of the use case that builds the graph of the current commit on this computer.
---

# UC-04 `buildGraph()`

What `sharedgraph build` promises, turn by turn.

## Use-case information

| Attribute | Value |
| --- | --- |
| Identifier | UC-04 |
| Name | `buildGraph()` |
| Primary actor | Graph publisher |
| Goal | The graph of one commit, built from nothing but that commit |
| Precondition | A clone with an `origin` remote and a commit, and a supported engine |
| Successful postcondition | A checked bundle is ready to publish, and is the copy that answers here |
| Failure postcondition | The copy that was here stays, and the run folder is removed |
| Command | `sharedgraph build` |

## Specification diagram

<div class="site-diagram" role="region" aria-label="Scrollable UML specification diagram of buildGraph" tabindex="0" markdown>

![UML state diagram that specifies the conversation of buildGraph](../../../../assets/diagrams/uc-build-graph.svg){ width="852" height="1009" }

</div>

[Open the PlantUML source](../../../../assets/diagrams/sources/uc-build-graph.puml)

## Detailed conversation

| Turn | Party | Exchange |
| --- | --- | --- |
| 1 | Graph publisher | Runs `build` in the clone |
| 2 | Sharedgraph | Reads engine, model and exclusions from the store, or takes the defaults |
| 3 | Graph publisher | Agrees, only when a model outside the computer would read files |
| 4 | Sharedgraph | Writes the files of the commit to a folder in its home folder |
| 5 | Engine | Reads that folder and writes a graph |
| 6 | Sharedgraph | Writes the metadata, checks the bundle and makes it the copy of this computer |

## What is not in the graph

Changes that are not committed are not in it. Neither are files the store excludes.
Files kept in Git LFS or git-crypt reach the engine as they are stored, because no
filter runs.

## Internal states

| State | Description | Responsibility |
| --- | --- | --- |
| `Planning` | The settings are known | List what a model would receive |
| `Agreeing` | A model is outside the computer | Send nothing without `--yes` or an answer |
| `Exporting` | The commit is written to a folder | Run no filter, and write no link |
| `Extracting` | The engine runs | Give it no token, and stop it after its time limit |
| `Packing` | The bundle is made | Check it as if it had been fetched |

## Connection with the operator context

- `PROJECT_LISTED` → `buildGraph()` → `GRAPH_BUILT`
- `COMMAND_INSTALLED` → `buildGraph()` → `GRAPH_BUILT`, without a store

| Exit | Meaning |
| --- | --- |
| `0` | The graph is built |
| `1` | `model.denied`, `engine.*`, `git.failed`, `lock.busy` or another failure |

## Vocabulary

**Graph publisher** asks, agrees.
**Sharedgraph** exports, starts, packs, checks.
**Engine** extracts.

## References

- [Building a graph](../../behavior/building-a-graph.md)
- [ADR-002](../../decisions/adr-002-build-from-an-export-of-a-commit.md),
  [ADR-007](../../decisions/adr-007-no-model-without-agreement.md)
- Code:
  [`src/cli/commands/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/build.ts),
  [`src/sync/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/build.ts)
