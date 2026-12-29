---
title: "UC-05 publishGraph()"
description: Specification of the use case that shares the last graph built on this computer without replacing a newer one.
---

# UC-05 `publishGraph()`

What `sharedgraph publish` promises, turn by turn.

## Use-case information

| Attribute | Value |
| --- | --- |
| Identifier | UC-05 |
| Name | `publishGraph()` |
| Primary actor | Graph publisher |
| Goal | That everyone who reads the store gets this graph |
| Precondition | [UC-04](build-graph.md) was done, and the store lists the project |
| Successful postcondition | The store holds this graph, or one that is not older |
| Failure postcondition | The store is as it was |
| Command | `sharedgraph publish` |

## Specification diagram

<div class="site-diagram" role="region" aria-label="Scrollable UML specification diagram of publishGraph" tabindex="0" markdown>

![UML state diagram that specifies the conversation of publishGraph](../../../../assets/diagrams/uc-publish-graph.svg){ width="857" height="1024" }

</div>

[Open the PlantUML source](../../../../assets/diagrams/sources/uc-publish-graph.puml)

## Detailed conversation

| Turn | Party | Exchange |
| --- | --- | --- |
| 1 | Graph publisher | Runs `publish` |
| 2 | Sharedgraph | Checks that the store lists or selects the branch of the graph |
| 3 | Sharedgraph | Looks for secrets in the graph, the report and the metadata |
| 4 | Sharedgraph | Signs the metadata when a key is set |
| 5 | Sharedgraph | Reads what the store holds now and compares the commits |
| 6 | Store | Takes the new commit only if the graph is still at the revision that was read |

## What `--force` changes

`--force` publishes a graph from a branch that is not selected, and over a newer one. It does not skip
the secret scan, does not replace a graph of a newer format and does not skip the
signature that a store requires.

## Internal states

| State | Description | Responsibility |
| --- | --- | --- |
| `Checking` | The last build is known | Refuse a graph of a branch that is not selected |
| `Scanning` | The bundle is read | Stop at any finding that is not allowed |
| `Signing` | The metadata is signed | Stop when the store requires a signature and there is no key |
| `Comparing` | The two graphs are compared | Keep a newer one |
| `Pushing` | The lease is sent | Compare again when someone else was faster |

## Connection with the operator context

- `GRAPH_BUILT` → `publishGraph()` → `GRAPH_PUBLISHED`

| Exit | Meaning |
| --- | --- |
| `0` | Published, or the store already had this graph or a newer one. The output says which |
| `1` | `store.conflict`, `secrets.found`, `signature.*`, `graph.version` or no access |
| `3` | No graph was built here (`graph.missing`) |

A README that could not be updated is a warning. The graph is already published then.

## Vocabulary

**Graph publisher** publishes, forces.
**Sharedgraph** scans, signs, compares, pushes.
**Store** accepts, refuses.

## References

- [Publishing and fetching](../../behavior/publishing-and-fetching.md),
  [the secret scan](../../behavior/the-secret-scan.md)
- [ADR-004](../../decisions/adr-004-one-commit-without-history-per-graph.md),
  [ADR-017](../../decisions/adr-017-every-graph-in-one-branch.md),
  [ADR-008](../../decisions/adr-008-scan-before-publishing.md)
- Code:
  [`src/cli/commands/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/publish.ts),
  [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts)
