---
title: "UC-08 queryCode()"
description: Specification of the use case that answers who calls a function, what it calls and how one function reaches another.
---

# UC-08 `queryCode()`

What `sharedgraph callers`, `sharedgraph calls` and `sharedgraph path` promise, turn by
turn.

## Use-case information

| Attribute | Value |
| --- | --- |
| Identifier | UC-08 |
| Name | `queryCode()` |
| Primary actor | Developer |
| Goal | The callers, the callees or a path, for the code as it is now |
| Precondition | A copy of the graph, or a store that has one |
| Successful postcondition | An answer that names the commit of the graph and how far behind it is |
| Failure postcondition | No answer, and a code that says why |
| Command | `sharedgraph callers`, `sharedgraph calls`, `sharedgraph path` |

## Specification diagram

<div class="site-diagram" role="region" aria-label="Scrollable UML specification diagram of queryCode" tabindex="0" markdown>

![UML state diagram that specifies the conversation of queryCode](../../../../assets/diagrams/uc-query-code.svg){ width="734" height="888" }

</div>

[Open the PlantUML source](../../../../assets/diagrams/sources/uc-query-code.puml)

## Detailed conversation

| Turn | Party | Exchange |
| --- | --- | --- |
| 1 | Developer | Names a function, and may add a file, a type or a folder |
| 2 | Sharedgraph | Takes the copy of this computer, or fetches one |
| 3 | Sharedgraph | Counts the commits since the graph and finds the files that changed |
| 4 | Sharedgraph | Joins the calls of the graph with the calls written in the files |
| 5 | Developer | Reads the results, what was left out and what stayed unresolved |

## An empty answer is an answer

A function without callers ends with `0`. So does an answer from an old graph: it says
how many commits behind it is. Only `status` turns age into an exit code.

## Internal states

| State | Description | Responsibility |
| --- | --- | --- |
| `Opening` | The copy is read | Refuse one that the signature policy does not accept |
| `Measuring` | The distance is known | Say so when the commit is not in this clone |
| `Searching` | The files are searched | Leave out comments, strings and, unless asked, tests |
| `Assigning` | Each call gets a definition | List as unresolved what cannot be told |

## Connection with the operator context

- `GRAPH_HELD` → `queryCode()` → `ANSWER_GIVEN`
- `GRAPH_BUILT` → `queryCode()` → `ANSWER_GIVEN`

| Exit | Meaning |
| --- | --- |
| `0` | An answer, also an empty one |
| `1` | The graph cannot be read, the policy refuses it or the folder is not a project |
| `2` | A wrong option or folder |
| `3` | There is no graph for the project |

## Vocabulary

**Developer** asks, narrows.
**Sharedgraph** opens, measures, searches, assigns.

## References

- [Answering a question](../../behavior/answering-a-question.md)
- [Names in queries](../../../reference/commands.md#names-in-queries)
- Code:
  [`src/cli/commands/query.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/query.ts),
  [`src/query/calls.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/calls.ts),
  [`src/query/path.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/path.ts)
