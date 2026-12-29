---
title: "UC-03 listProjects()"
description: Specification of the use case that adds and removes projects of a store and puts them in groups.
---

# UC-03 `listProjects()`

What `sharedgraph add`, `sharedgraph remove` and `sharedgraph group` promise, turn by
turn.

## Use-case information

| Attribute | Value |
| --- | --- |
| Identifier | UC-03 |
| Name | `listProjects()` |
| Primary actor | Store owner |
| Goal | That the store says which projects it holds and under which settings |
| Precondition | A store is known for the owner of the project |
| Successful postcondition | One commit on `main` holds the change, and the README shows it |
| Failure postcondition | `sharedgraph.yml` is as it was |
| Command | `sharedgraph add`, `sharedgraph remove`, `sharedgraph group` |

## Specification diagram

<div class="site-diagram" role="region" aria-label="Scrollable UML specification diagram of listProjects" tabindex="0" markdown>

![UML state diagram that specifies the conversation of listProjects](../../../../assets/diagrams/uc-list-projects.svg){ width="742" height="873" }

</div>

[Open the PlantUML source](../../../../assets/diagrams/sources/uc-list-projects.puml)

## Detailed conversation

| Turn | Party | Exchange |
| --- | --- | --- |
| 1 | Store owner | Names the project, and its branch, model or exclusions when the defaults do not fit |
| 2 | Sharedgraph | Reads `sharedgraph.yml` and the revision it has |
| 3 | Sharedgraph | Asks the remote of the project for its default branch, when none was given |
| 4 | Sharedgraph | Edits the document, and keeps its comments and the order of its keys |
| 5 | Sharedgraph | Pushes the commit, unless the file changed since it was read |

## Removing a project

`remove` takes the project off the list and out of its groups, and then deletes its
graphs. `--keep-graph` leaves them, and `--branch` deletes one graph and keeps the project. A
graph is deleted only when it is still at the revision that was read.

## Two people at once

A commit that someone else pushed to `main` is kept: the change is made again on top of
it. When that commit changed `sharedgraph.yml` itself, the command stops with
`store.conflict`, so nobody loses an edit.

## Internal states

| State | Description | Responsibility |
| --- | --- | --- |
| `Reading` | The list is read | Keep the revision for the comparison |
| `Checking` | The name is compared | Refuse a name that another project has |
| `Editing` | The document is changed | Touch only the keys that change |
| `Pushing` | The commit is sent | Never force the push of `main` |

## Connection with the operator context

- `STORE_READY` → `listProjects()` → `PROJECT_LISTED`

| Exit | Meaning |
| --- | --- |
| `0` | The list says what was asked |
| `1` | `project.unknown`, `config.invalid`, `store.conflict` or no access |
| `2` | A wrong option, or a group that does not exist |

## Vocabulary

**Store owner** adds, removes, groups.
**Sharedgraph** reads, compares, edits, pushes.

## References

- [Remove a project or a graph](../../../guides/remove-a-project.md),
  [groups and impact](../../../guides/groups-and-impact.md)
- [`sharedgraph.yml`](../../../reference/configuration.md#sharedgraph-yml)
- Code:
  [`src/cli/commands/add.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/add.ts),
  [`src/cli/commands/remove.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/remove.ts),
  [`src/cli/commands/group.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/group.ts),
  [`src/core/config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/config.ts)
