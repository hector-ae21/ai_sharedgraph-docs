---
title: "UC-06 syncStore()"
description: Specification of the use case that publishes the graph of every listed project and selected branch that moved.
---

# UC-06 `syncStore()`

What `sharedgraph sync` promises, turn by turn.

## Use-case information

| Attribute | Value |
| --- | --- |
| Identifier | UC-06 |
| Name | `syncStore()` |
| Primary actor | Scheduled job |
| Goal | That every graph of a store is of the head of its branch, and every selected branch has one |
| Precondition | The engine is installed, and Git can read the projects and write to the store |
| Successful postcondition | Each selected project is at the head of its branch |
| Failure postcondition | The projects that failed keep the graph they had |
| Command | `sharedgraph sync` |

## Specification diagram

<div class="site-diagram" role="region" aria-label="Scrollable UML specification diagram of syncStore" tabindex="0" markdown>

![UML state diagram that specifies the conversation of syncStore](../../../../assets/diagrams/uc-sync-store.svg){ width="701" height="994" }

</div>

[Open the PlantUML source](../../../../assets/diagrams/sources/uc-sync-store.puml)

## Detailed conversation

| Turn | Party | Exchange |
| --- | --- | --- |
| 1 | Scheduled job | Names the store and, optionally, some projects |
| 2 | Sharedgraph | Reads the list and the published graphs |
| 3 | Sharedgraph | Asks each project for the commit of its selected branches, and leaves those that did not move |
| 4 | Sharedgraph | Makes a shallow copy of a project that moved, in its home folder |
| 5 | Engine | Builds the graph from the export of that commit |
| 6 | Sharedgraph | Scans, signs and publishes it, and lists what happened to each project |

## What counts as moved

- The branch is at another commit. A branch that was moved back counts too.
- The address of the project changed.
- The store requires signatures, and the published graph has none.

A new engine version, model or exclusion does not count. `--full` publishes every
selected project again.

## Branches that are gone

In a store with folders, the graph of a branch that is gone or no longer selected is removed,
only when the list of branches was read in full. `--keep-removed` removes nothing, and the listed
branch is never removed.

## Branches with nothing to analyze

A selected branch whose files give the engine nothing to analyze is reported as `empty`, and a graph
it had is removed under the same conditions. On the listed branch it is a failure.

## One failure does not stop the others

Two projects are built at once unless `--max` says otherwise. A project that fails is
listed with its code, the rest go on, and the command ends with `1`.

## Internal states

| State | Description | Responsibility |
| --- | --- | --- |
| `Reading` | The list is read | Refuse a project that the store does not list |
| `Comparing` | The heads are known | Build nothing that did not move |
| `Copying` | The project is copied | Keep the copy apart from every clone of the user |
| `Building` | The engine runs | As in UC-04, and never ask |
| `Publishing` | The graph is sent | Replace the graph that was read, and compare any other |

## Connection with the operator context

- `PROJECT_LISTED` → `syncStore()` → `GRAPH_PUBLISHED`

| Exit | Meaning |
| --- | --- |
| `0` | Every selected project is current, or has a newer graph from someone else; a branch other than the listed one may be `empty` |
| `1` | At least one project failed, or the store could not be read |
| `2` | A wrong option |

A project whose model is `gemini` or `claude` fails with `model.denied` unless `--yes`
was given.

## Vocabulary

**Scheduled job** starts.
**Sharedgraph** compares, copies, builds, publishes, lists.

## References

- [Keep graphs up to date](../../../guides/keep-graphs-up-to-date.md)
- [Running in CI](../../delivery/running-in-ci.md)
- Code:
  [`src/cli/commands/sync.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/sync.ts),
  [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts)
