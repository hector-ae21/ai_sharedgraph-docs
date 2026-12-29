---
title: "UC-10 verifyStore()"
description: Specification of the use case that checks the published graphs of a store and changes nothing.
---

# UC-10 `verifyStore()`

What `sharedgraph verify` promises, turn by turn.

## Use-case information

| Attribute | Value |
| --- | --- |
| Identifier | UC-10 |
| Name | `verifyStore()` |
| Primary actor | Store owner |
| Goal | Know that the graphs of a store are whole, signed as agreed and free of known secrets |
| Precondition | Git on this computer can read the store |
| Successful postcondition | Every graph that was asked for has no problem |
| Failure postcondition | Each problem is listed with its code |
| Command | `sharedgraph verify` |

## Specification diagram

<div class="site-diagram" role="region" aria-label="Scrollable UML specification diagram of verifyStore" tabindex="0" markdown>

![UML state diagram that specifies the conversation of verifyStore](../../../../assets/diagrams/uc-verify-store.svg){ width="672" height="722" }

</div>

[Open the PlantUML source](../../../../assets/diagrams/sources/uc-verify-store.puml)

## Detailed conversation

| Turn | Party | Exchange |
| --- | --- | --- |
| 1 | Store owner | Asks about the graph of a project, or about all with `--all` |
| 2 | Sharedgraph | Reads the graphs of the store |
| 3 | Sharedgraph | Fetches each graph into a temporary folder and checks it as `pull` does |
| 4 | Sharedgraph | Checks the signature, the project it names and the secrets |

## What it checks that `pull` does not

`pull` checks what protects the reader: format, sizes, checksums, counts and signature.
`verify` also scans for secrets, which protects whoever wrote the code. It goes on after
a problem, so one damaged graph does not hide another.

## Internal states

| State | Description | Responsibility |
| --- | --- | --- |
| `Listing` | The graphs are known | Include graphs that the store does not list |
| `Checking` | A graph is fetched | Report the problem and go on |
| `Judging` | Signature, place and secrets are checked | Name the signer, never the value of a secret |

## Connection with the operator context

- `GRAPH_PUBLISHED` → `verifyStore()` → `STORE_VERIFIED`

| Exit | Meaning |
| --- | --- |
| `0` | No problem |
| `1` | At least one graph has a problem, or the store cannot be read |
| `2` | A path and `--all` together |
| `3` | No graph is published for the project |

## Vocabulary

**Store owner** asks, repairs.
**Sharedgraph** fetches, checks, lists.

## References

- [Verify a store](../../../guides/signatures.md#verify-a-store)
- Code:
  [`src/cli/commands/verify.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/verify.ts),
  [`src/sync/verify.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/verify.ts)
