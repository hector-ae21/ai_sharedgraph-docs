---
title: "UC-09 analyzeImpact()"
description: Specification of the use case that shows who is affected by changing a function or a type, also in other projects.
---

# UC-09 `analyzeImpact()`

What `sharedgraph impact` promises, turn by turn.

## Use-case information

| Attribute | Value |
| --- | --- |
| Identifier | UC-09 |
| Name | `analyzeImpact()` |
| Primary actor | Developer |
| Goal | Know what to look at before a change |
| Precondition | As in [UC-08](query-code.md), and a group in the store for `--group` |
| Successful postcondition | The callers by distance, those in tests apart and what the group says |
| Failure postcondition | No answer, and a code that says why |
| Command | `sharedgraph impact` |

## Specification diagram

<div class="site-diagram" role="region" aria-label="Scrollable UML specification diagram of analyzeImpact" tabindex="0" markdown>

![UML state diagram that specifies the conversation of analyzeImpact](../../../../assets/diagrams/uc-analyze-impact.svg){ width="792" height="752" }

</div>

[Open the PlantUML source](../../../../assets/diagrams/sources/uc-analyze-impact.puml)

## Detailed conversation

| Turn | Party | Exchange |
| --- | --- | --- |
| 1 | Developer | Names a function or a type and, optionally, a group |
| 2 | Sharedgraph | Follows the callers, five steps unless `--depth` says otherwise |
| 3 | Sharedgraph | Opens the graph of each other project of the group |
| 4 | Sharedgraph | Lists the proven links, the names that only match and the files that import a package |

## What an answer does not say

An answer with no link does not mean that nothing is affected. Graphs hold little about
other projects, and
[groups and impact](../../../guides/groups-and-impact.md#what-an-answer-with-groups-can-say)
says how much for each language.

## Internal states

| State | Description | Responsibility |
| --- | --- | --- |
| `Walking` | The callers are followed | Set those in tests apart, and count what is left out |
| `Gathering` | The other graphs are opened | Apply the same signature policy, and name each one that is missing or refused |
| `Linking` | The uses are compared | Follow only the proven ones |

## Connection with the operator context

- `GRAPH_HELD` → `analyzeImpact()` → `ANSWER_GIVEN`

| Exit | Meaning |
| --- | --- |
| `0` | An answer, also when a project of the group could not be read |
| `1`, `3` | As in UC-08 |
| `2` | The store has no such group, or a wrong option |

## Vocabulary

**Developer** asks, judges.
**Sharedgraph** follows, gathers, proves, lists.

## References

- [Links between projects](../../behavior/links-between-projects.md)
- [ADR-015](../../decisions/adr-015-only-proven-links-are-followed.md)
- Code:
  [`src/query/impact.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/impact.ts),
  [`src/query/links.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/links.ts)
