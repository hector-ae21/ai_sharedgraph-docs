---
title: Container view
description: The processes and data stores of Sharedgraph 1.x and what crosses between them.
---

# Container view

<div class="site-diagram" role="region" aria-label="Scrollable UML container diagram" tabindex="0" markdown>

![The sharedgraph command, started directly, by a hook or by MCP, reads a clone, uses its home folder and an engine, and reaches a store](../../../assets/diagrams/container-view.svg){ width="821" height="617" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/container-view.puml)

## Containers

| Container | Technology | Responsibility |
| --- | --- | --- |
| `sharedgraph` | A process for each command, on Node.js: the installed one, or the one of the executable or the image | Everything a command does. It ends when the command ends. |
| MCP server | The same program, running `sharedgraph mcp` | Turn tool calls into commands until its input closes |
| Session hook | A small script of the plugin | Find the installed command and start it |
| Engine | A program of its own | Turn a folder of sources into a graph |
| Home folder | Files and bare Git repositories | Configuration, copies of graphs, locks and records |
| Store | A Git repository on a server | The list of projects and their latest graphs |

There is no service of Sharedgraph. Nothing runs between two commands, except a `pull`
that a session started.

## What crosses each border

| From and to | What crosses |
| --- | --- |
| Clone to `sharedgraph` | File names, text and commits, read with Git |
| `sharedgraph` to engine | A folder with the files of one commit, and the arguments |
| Engine to `sharedgraph` | A graph file, and a report when there is one |
| `sharedgraph` and store | The branches `main` and `graphs`, with fetch and push; only the graphs it needs when the server allows partial clone |
| `sharedgraph` to the API of the Git host | A request for the protected branches, with the credential Git has for that host |
| `sharedgraph` to agent | Bounded text |

## The home folder

It holds what must not be in a project. Its layout is not an interface, except
`config.yml`. The files are listed in
[configuration](../../reference/configuration.md#files-on-each-computer).
