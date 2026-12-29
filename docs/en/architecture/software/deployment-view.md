---
title: Deployment view
description: Where Sharedgraph 1.x runs, what each place needs and how it reaches the store.
---

# Deployment view

<div class="site-diagram" role="region" aria-label="Scrollable UML deployment diagram" tabindex="0" markdown>

![A computer gets Sharedgraph from npm, a GitHub release or an image registry, and the runner of the scheduled job from npm; both reach the store on the Git server](../../../assets/diagrams/deployment-view.svg){ width="919" height="521" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/deployment-view.puml)

## Places

| Place | Needs | Reaches the store with |
| --- | --- | --- |
| Computer that asks | Git, and Node.js for the npm package; or Docker, for the image | The Git login of the user, over SSH or HTTPS |
| Computer that builds | The same, and an [engine](../../guides/choose-an-engine.md) | The same |
| Runner of the scheduled job | A Linux image with Git; the job installs the rest | A token, over HTTPS |
| Git server | GitHub, GitLab, Gitea or another server that Git can push to | Not applicable |

OpenSSH is needed only where graphs are signed or signatures are checked. Versions are
in [compatibility](../../reference/compatibility.md#supported-versions).

## Ways to run it

| Way | Brings Node.js | Builds graphs |
| --- | --- | --- |
| npm package | No | Yes, with an engine |
| Executable, also from Homebrew, Scoop and PyPI | Yes | Yes, with an engine |
| Container image | Yes, and Git | No |

## Systems

The tests run on Linux, Windows and macOS. `codebase-memory-mcp` was tried on Linux
x86_64 only.

## Permissions

| Who | On the store | On the projects |
| --- | --- | --- |
| Someone who asks | Read | A clone |
| Someone who publishes | Write | A clone |
| Scheduled job | Write | Read |

Sharedgraph has no accounts of its own. A person sees a graph when the Git server lets
them read the store. A store shows names of files and functions to everyone who can read
it, also when they cannot read the project. See
[LIM-05](../verification/risks-and-limits.md#limits).
