---
title: Risks and limits
description: What can still go wrong with a careful use of Sharedgraph 1.x, what reduces it and what it does not do.
---

# Risks and limits

## Risks

| ID | Risk | What reduces it | What remains for you |
| --- | --- | --- | --- |
| RSK-01 | An answer without callers is taken for proof that there are none | Unresolved calls are listed, and so is what was cut | Search the text before you delete something |
| RSK-02 | An old graph answers | Each answer says how many commits behind it is, and changed files are read as text | Look at that number, or use `status` in a script |
| RSK-03 | Someone with access to the store publishes a false graph | Signatures, with signers that only you choose | Set the policy `require`, and limit who can push |
| RSK-04 | A secret without a known form ends in a store | The scan also looks at names and at how random a value is | Keep secrets out of the code. Give the store the same readers as the code |
| RSK-05 | An allowed place gets a real secret later | The entry in `allow` is a commit that can be reviewed | Look again at the list from time to time |
| RSK-06 | An engine is updated and finds other calls | Only versions that were tried are accepted | Run `sync --full` after a change of engine |
| RSK-07 | A page of `site` is published to more people than the store | The command says each time who can read the names | Decide where you put the folder |
| RSK-08 | An agent follows text that comes from a graph | Text is cleaned and bounded, and the session hook prints none of it | Ask about stores you trust, and require signatures |

## Limits

| ID | Limit | Effect |
| --- | --- | --- |
| LIM-01 | A store keeps only the latest graph of each project and branch | An earlier one has to be built again. See [ADR-004](../decisions/adr-004-one-commit-without-history-per-graph.md) |
| LIM-02 | Every build reads the whole commit | A large project takes time, also after a small change. See [ADR-005](../decisions/adr-005-always-a-full-build.md) |
| LIM-03 | Sharedgraph reads names, imports and declared types, and does not run or compile the code | Calls through reflection, generated code or a value of unknown type can be missing or unresolved |
| LIM-04 | Graphs hold little about other projects | `impact --group` proves uses in few languages. See the [guide](../../guides/groups-and-impact.md) |
| LIM-05 | Access is for a whole store | Who reads the store reads the names of every project in it. Use several stores to keep them apart |
| LIM-06 | An older signed graph is noticed only where a newer one was accepted before | A new computer has nothing to compare with |
| LIM-07 | The hook speaks at the start of a session | A graph that arrives later is used by the next question, and announced in the next session |
| LIM-08 | In the scheduled job, a process of the same user can read its environment and its key file | Only separate jobs to build and to publish would prevent it. The dependencies of graphify are not fixed by hash |
| LIM-09 | The tests use Git repositories on disk | The behavior of a real server, such as its limits for pushes, is not covered by them |
| LIM-10 | `codebase-memory-mcp` was tried on Linux x86_64 only | On other systems it can fail |
| LIM-11 | Vulnerabilities of Git and of the engines are out of scope | Keep them up to date |
| LIM-12 | A store with folders holds 5000 projects and 20,000 graphs, and a project 100 branches with a graph | Use several stores, or select fewer branches |

What a graph is worth, and the questions where it does not help, is in the
[measurements](../../measurements/index.md#where-it-does-not-help).

## Evidence

- The security promises and the limits of scheduled jobs:
  [`.github/SECURITY.md`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/.github/SECURITY.md)
- What is stable and what is not:
  [`docs/compatibility.md`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/docs/compatibility.md)
- Reporting a vulnerability:
  [private reporting](https://github.com/hector-ae21/ai_sharedgraph/security/advisories/new)
