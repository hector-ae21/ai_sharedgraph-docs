---
title: Supplementary specification
description: The rules and quality requirements that hold in every use case of Sharedgraph 1.x, each with an identifier and its evidence.
---

# Supplementary specification

The [use-case specifications](use-cases/index.md) say what happens in each conversation.
This page gathers what has to hold in all of them.

## How to read it

- Each statement can be checked: a test, a file or a workflow can prove it false.
- The evidence quotes the title of a test and links its file.
- When the tests show only a part, the matrix says "Partial".

The [traceability matrix](../verification/traceability-matrix.md) relates the same
identifiers with the files of the code and the use cases.

## Business rules

| ID | Requirement | Evidence |
| --- | --- | --- |
| BR-01 | Every form of the address of a project gives the same identity. | [`project.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/project.test.ts): "every form of a remote gives the same identity" |
| BR-02 | A graph is of one commit, and what is not committed is not in it. | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts): "a build exports the commit and leaves the project as it was" |
| BR-03 | A graph of a newer commit is not replaced unless the user forces it, or its branch moved back. | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts): "two publishers at once leave the newer graph"; [`store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/store.test.ts): "a branch that moved back is published again" |
| BR-04 | An answer says which commit its graph is of and how far behind it is. | [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts): "files changed since the graph are read from the text and the answer says how far behind" |
| BR-05 | A call that cannot be given to one definition is listed as unresolved. | [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts): "calls of one name with several definitions are assigned by import and by file" |
| BR-06 | The store of a project comes from `config.yml`, or is the repository `graphs` of its owner. | [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts): "the store of a project comes from config.yml or the graphs repository" |
| BR-07 | A graph built here stays until the store has one that it does not include. | [`work.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/work.test.ts): "a local build stays until the store has a graph that it does not include" |
| BR-08 | `sync` builds only what moved, unless `--full` is given. | [`store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/store.test.ts): "sync publishes what moved and nothing else"; [`store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/store.test.ts): "--full publishes again what did not move" |
| BR-09 | A graph is removed because its branch is gone only when the list of branches was read in full, and never that of the listed branch. | [`branches.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/branches.test.ts): "unprotecting removes a graph, but not when the host cannot be read"; [`branches.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/branches.test.ts): "the main branch is never removed, and its absence is told" |
| BR-10 | A question about a branch without a graph uses the nearest published one and says so. | [`select.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/select.test.ts): "a query uses the graph of the branch, or of the one it comes from" |

## Safety

| ID | Requirement | Evidence |
| --- | --- | --- |
| SAF-01 | Nothing is written in a project. | [`workflow.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/workflow.test.ts): "a project goes from a new store to a fetched graph without being touched" |
| SAF-02 | A push never hides a graph that the publisher did not read. | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts): "a publication over an unexpected revision is a conflict" |
| SAF-03 | A change of `sharedgraph.yml` does not overwrite one that someone else made meanwhile. | [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts): "configuration changes are commits, and a stale one is refused" |
| SAF-04 | A graph that fails a check leaves the copy of the computer as it was. | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts): "a broken graph leaves the local copy as it was" |
| SAF-05 | `uninstall` takes out only what `setup` added. | [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts): "setup adds one entry and uninstall gives back the same file"; [`agents.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/agents.test.ts): "uninstall removes only what setup installed" |
| SAF-06 | `remove` does not delete a graph that moved since it was read. | [`remove.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/remove.test.ts): "a graph that moved is not deleted" |
| SAF-07 | Processes that work on the same copy take turns. | [`locks.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/locks.test.ts): "tasks of one lock never overlap"; [`locks.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/locks.test.ts): "the lock of a dead process and an abandoned file are taken over" |

## Security

| ID | Requirement | Evidence |
| --- | --- | --- |
| SEC-01 | A graph with a private key or a known token is not published. | [`secrets.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/secrets.test.ts): "known keys and tokens are found by kind and cannot be allowed" |
| SEC-02 | No message and no fingerprint holds the value of a secret. | [`secrets.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/secrets.test.ts): "a fingerprint holds nothing of the value and names the place" |
| SEC-03 | Reading a project runs no program that it configures and fetches nothing. | [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts): "reading a project leaves its index alone and runs no hook"; [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts): "a partial clone answers without fetching anything" |
| SEC-04 | A program in a project folder is never started. | [`programs.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/programs.test.ts): "a program in the project folder is never started in place of git or graphify" |
| SEC-05 | Under `require`, only a graph with a verified signature of a trusted signer is used, unless it was built here. | [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts): "require keeps out unsigned and untrusted graphs, warn says so"; [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts): "under require, a copy that was not verified is not used" |
| SEC-06 | A store cannot loosen the signature policy of a reader. | [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts): "the strictest of the policies of the user and of the store applies" |
| SEC-07 | Nothing is sent to a model outside the computer without agreement. | [`workflow.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/workflow.test.ts): "a model is not used without agreement"; [`security.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/security.test.ts): "sync lists what a model would receive and sends nothing without --yes" |
| SEC-08 | A token of the scheduled job is given only for its repository, on the server of the store. | [`ci.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/ci.test.ts): "each token is only given to its repository on the server of the store" |
| SEC-09 | What a store sends has limits, and what goes over them is not kept. | [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts): "a store that sends too much is refused and nothing of it is kept"; [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts): "a graph that expands beyond the limit is refused" |
| SEC-10 | The text of a graph cannot pass for output or change the terminal. | [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts): "text of another graph cannot pass for the answer"; [`text.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/text.test.ts): "escape sequences and control characters are removed" |
| SEC-11 | The home folder is private to its user. | [`private.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/private.test.ts): "the home folder and what it holds are private to their user" |
| SEC-12 | Credentials of an address are not kept or printed. | [`project.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/project.test.ts): "credentials never reach the identity or the message"; [`text.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/text.test.ts): "credentials and queries leave every URL" |

## Usability

| ID | Requirement | Evidence |
| --- | --- | --- |
| USA-01 | A project without a graph is told one next step. | [`usability.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/usability.test.ts): "status with no graph names the one next step" |
| USA-02 | A long answer is cut, and says how many entries were left out. | [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts): "the text answer has one line for each result and says how many were left out" |
| USA-03 | With `--json`, a failure is also an answer, with a stable code. | [`contract.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/contract/contract.test.ts): "a failure with --json is also an answer on standard output" |
| USA-04 | Wrong usage ends with `2` and says what to do. | [`main.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/main.test.ts): "wrong usage exits 2 with a code and a hint" |
| USA-05 | Editing a store from the command line keeps the comments of its file. | [`groups.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/groups.test.ts): "an edited document keeps its comments, order and empty maps grow as blocks" |

## Reliability

| ID | Requirement | Evidence |
| --- | --- | --- |
| REL-01 | The session hook always ends with `0`. | [`main.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/main.test.ts): "the hook exits 0 and prints nothing when something is wrong" |
| REL-02 | One project that fails does not stop the others in `sync`, `pull --under` and `verify --all`. | [`store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/store.test.ts): "one project that fails does not stop the others"; [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts): "one hostile branch does not stop the check of the others" |
| REL-03 | A background update that fails is not tried again for an hour, and then for a day. | [`backoff.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/backoff.test.ts): "a failed refresh waits an hour, then a day, and a success ends the wait" |
| REL-04 | A message that is not valid does not end the MCP server. | [`server.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/mcp/server.test.ts): "malformed input gets an error and the server goes on" |
| REL-05 | A command that contacts a server ends in a limited time. | [`exec.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/exec.test.ts): "limits and missing programs reject"; the limits of each command are in [`src/storage/remote.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/remote.ts) |
| REL-06 | What a killed run left is removed after a day. | [`work.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/work.test.ts): "old runs are removed, but not the last build of another project"; [`store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/store.test.ts): "copies a killed run left are removed after a day" |

## Supportability

| ID | Requirement | Evidence |
| --- | --- | --- |
| SUP-01 | A command returns its result and does not print. | [`source-policy.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/source-policy.test.ts): "comments, printing in commands and private references are refused" |
| SUP-02 | Every engine passes the same suite. | [`test/engines/contract.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/contract.ts) and [`test/engines/contract.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/contract.test.ts) |
| SUP-03 | Coverage does not go below a recorded floor. | [`scripts/coverage-floor.json`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/coverage-floor.json) and [`.github/workflows/ci.yml`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/.github/workflows/ci.yml) |
| SUP-04 | Counts of use stay on the computer and hold no question. | [`stats.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/stats.test.ts): "questions are counted by command and project, without what was asked" |

## Compatibility

| ID | Requirement | Evidence |
| --- | --- | --- |
| COM-01 | The public contract does not change without a review. | [`contract.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/contract/contract.test.ts): "the public contract is the reviewed one" |
| COM-02 | What earlier versions wrote keeps working. | [`migration.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/migration/migration.test.ts): "there are fixtures of every version before 1.0" |
| COM-03 | A graph of a newer format is refused and not replaced. | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts): "a corrupt graph is replaced and a newer format is kept" |
| COM-04 | Git older than 2.38 is refused by name. | [`git-version.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/git-version.test.ts): "a Git older than 2.38 is named by doctor and by the commands that need it" |
| COM-05 | The same graph gives the same bytes on every system. | [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts): "the graph is compressed to the same bytes everywhere" |
