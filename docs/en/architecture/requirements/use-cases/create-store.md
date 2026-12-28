---
title: "UC-02 createStore()"
description: Specification of the use case that turns an empty repository into a store, or starts using an existing one.
---

# UC-02 `createStore()`

What `sharedgraph init <store-url>` promises, turn by turn.

## Use-case information

| Attribute | Value |
| --- | --- |
| Identifier | UC-02 |
| Name | `createStore()` |
| Primary actor | Store owner |
| Goal | A repository that lists projects and can hold their graphs |
| Precondition | A repository exists, and Git on this computer can push to it |
| Successful postcondition | `main` holds `sharedgraph.yml` and a README, and `config.yml` names the store |
| Failure postcondition | The repository is as it was |
| Command | `sharedgraph init <store-url>` |

## Specification diagram

<div class="site-diagram" role="region" aria-label="Scrollable UML specification diagram of createStore" tabindex="0" markdown>

![UML state diagram that specifies the conversation of createStore](../../../../assets/diagrams/uc-create-store.svg){ width="777" height="903" }

</div>

[Open the PlantUML source](../../../../assets/diagrams/sources/uc-create-store.puml)

## Detailed conversation

| Turn | Party | Exchange |
| --- | --- | --- |
| 1 | Store owner | Gives the address and, optionally, `--ci` with a platform |
| 2 | Sharedgraph | Reads the branches of the repository |
| 3 | Sharedgraph | Commits the configuration and a README, or leaves an existing store as it is |
| 4 | Sharedgraph | Notes in `config.yml` that the store serves the projects of its owner |
| 5 | Sharedgraph | Writes the file of the scheduled job and names the variables it needs |

## What it refuses

A repository that has content and no `sharedgraph.yml` is not a store, and `init` does
not write in it. A job file that `init --ci` did not write is left alone too.

## Starting to use a store

The same command, on a repository that already is a store, changes nothing in it. It
only notes the address on this computer. A store named `graphs`, next to the projects,
needs not even that: see
[how a store is found](../../behavior/the-copy-that-answers.md#which-store).

## Internal states

| State | Description | Responsibility |
| --- | --- | --- |
| `Checking` | The address is read | Refuse an address with a password in it |
| `Preparing` | The repository is empty or a store | Commit the first configuration |
| `Linking` | The owner is known | Keep the other entries of `config.yml` |
| `AddingJob` | A platform was given | Replace only a file with its own first line |

## Connection with the operator context

- `COMMAND_INSTALLED` → `createStore()` → `STORE_READY`

| Exit | Meaning |
| --- | --- |
| `0` | The repository is a store |
| `1` | It has other content, cannot be reached or refuses the push |
| `2` | The address or the platform is wrong |

## Vocabulary

**Store owner** names, protects, sets variables.
**Sharedgraph** reads, commits, notes, writes the job.

## References

- [Store repository](../../../guides/store-repository.md)
- [Running in CI](../../delivery/running-in-ci.md)
- [ADR-003](../../decisions/adr-003-a-git-repository-is-the-store.md)
- Code:
  [`src/cli/commands/init.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/init.ts),
  [`src/storage/git-store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/git-store.ts),
  [`src/ci/jobs.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/ci/jobs.ts)
