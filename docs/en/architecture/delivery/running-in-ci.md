---
title: Running in CI
description: How the scheduled job of a store works, which tokens it has and who gets each one.
---

# Running in CI

`init --ci` writes one job in the repository of the store. The
[guide](../../guides/keep-graphs-up-to-date.md#run-it-as-a-scheduled-job) says how to
set it up. This page says how it is made.

<div class="site-diagram" role="region" aria-label="Scrollable UML component diagram of the scheduled job" tabindex="0" markdown>

![A schedule starts a job that installs fixed versions, prepares the credentials and runs sync, which reads projects and pushes graphs](../../../assets/diagrams/scheduled-job.svg){ width="825" height="585" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/scheduled-job.puml)

## The job

| Property | GitHub and Gitea | GitLab |
| --- | --- | --- |
| Starts | Every six hours, or by hand | From a schedule that you create, or by hand |
| At the same time | One run. A new one waits | One run. A new one waits |
| Time limit | Two hours | Two hours |
| Checkout of the store | None | None |

It runs one command, `sync`. When no branch moved, nothing is built.

## Fixed versions

The job installs the version of Sharedgraph that wrote it, and the engine versions that
this version knows. Actions are named by commit, and the archive of
`codebase-memory-mcp` is checked by its SHA-256. An update is a deliberate act: run
`init --ci` again with a newer version. The first line of the file says that it may be
replaced. A file without that line is left alone.

## Who gets each token

| Secret | Given to | Not given to |
| --- | --- | --- |
| Store token | Git, for the repository of the store | Any other repository, any other server, the engine |
| Read token | Git, for other repositories on the server of the store | Other servers, the engine |
| Signing key | `ssh-keygen`, from a temporary file | The engine. The file is removed at the end |

A small Git credential helper decides it, by the path that Git asks about. The tokens
are read from the environment when Git asks, and are not written to a file or to an
argument.

A process of the same user can still read the environment of the shell or the key file
while the job runs. See [LIM-08](../verification/risks-and-limits.md#limits).

## What it does not do

- It does not pass `--yes`, so a project whose model is outside the computer is not
  built.
- It reads projects on other servers only when they are public.
- It does not verify the store. `sharedgraph verify --all` in a job of your own does.

## Evidence

-
  [`src/ci/jobs.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/ci/jobs.ts),
  [`src/cli/commands/init.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/init.ts),
  [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts)
-
  [`ci.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/ci.test.ts):
  "init --ci writes the scheduled job of each platform in the store"
-
  [`ci.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/ci.test.ts):
  "each token is only given to its repository on the server of the store"
-
  [`ci.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/ci.test.ts):
  "a dry run writes nothing and a file that is not ours is left alone"
-
  [`ci.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/ci.test.ts):
  "the job writes the signing key to a file only when it is given one"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "the jobs unset the secrets once they are used"
