---
title: Building a graph
description: How Sharedgraph 1.x turns one commit into a checked bundle without touching the project.
---

# Building a graph

<div class="site-diagram" role="region" aria-label="Scrollable UML activity diagram of a build" tabindex="0" markdown>

![A build exports the commit to a folder, runs the engine there, compresses the graph, writes its metadata and checks the bundle](../../../assets/diagrams/building-a-graph.svg){ width="291" height="1155" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/building-a-graph.puml)

## The export

The engine never sees the clone. Sharedgraph asks Git for an archive of the commit and
extracts it into a folder of its own.

- Changes that are not committed stay out.
- Line endings are the same on every system.
- The filters that the repository configures do not run, so a build starts no program of
  the project.
- Only regular files are written. Links and names that would leave the folder are
  skipped.

In a partial clone some files can be missing. The build stops then, and says which
command brings them. It does not fetch them by itself.

## The engine

The adapter decides whether it supports the installed version before any work starts.
The engine is started without the tokens of a job, the signing key and the Git settings
of the environment. A model key is passed on only when the model policy names that
model.

Every build is a full build. See [ADR-005](../decisions/adr-005-always-a-full-build.md).

## The bundle

| Step | Why it matters |
| --- | --- |
| Compress with fixed settings | The same graph gives the same bytes on every system |
| Read the package names of the manifests | [Groups](links-between-projects.md) need them |
| Leave out a report of more than 5 MiB | It would be refused when it is fetched |
| Write `meta.json` last | It holds the size and checksum of the other files |
| Check the bundle as a fetched one | A graph that others would refuse is not kept |

## The run folder

Each build has a folder with a short random name, so that long paths fit on Windows. A
build that fails removes it. A build that was killed leaves it, and a later one removes
it after a day. Two builds of the same project wait for each other.

## Evidence

-
  [`src/sync/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/build.ts),
  [`src/sync/tar.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/tar.ts),
  [`src/sync/packages.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/packages.ts),
  [`src/engines/graphify.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/engines/graphify.ts)
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "a build exports the commit and leaves the project as it was"
-
  [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts):
  "the same graph gives the same checksum"
-
  [`content.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/content.test.ts):
  "a build never runs a filter of the repository"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "a build in a partial clone without the files says how to fetch them"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "engines do not get the tokens, the signing key or the Git settings of a job"
-
  [`work.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/work.test.ts):
  "the run folder does not grow with the key, and two builds never share one"
