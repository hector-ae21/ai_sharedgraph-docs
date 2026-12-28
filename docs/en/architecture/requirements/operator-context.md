---
title: Operator context
description: The states between an installed command and an answer, and the use case that leads from one to the next.
---

# Operator context

A state is what a person can count on after a command ends. Sharedgraph does not store
these names.

<div class="site-diagram" role="region" aria-label="Scrollable UML state diagram of the operator context" tabindex="0" markdown>

![States from an installed command to an answer, through a store, a listed project, a published graph and a copy on the computer](../../../assets/diagrams/operator-context.svg){ width="955" height="609" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/operator-context.puml)

## States

| State | What holds |
| --- | --- |
| `COMMAND_INSTALLED` | `sharedgraph` can be run |
| `AGENTS_READY` | At least one agent has the plugin or the MCP server |
| `SESSION_INFORMED` | The agent was told which graph exists |
| `STORE_READY` | A repository holds `sharedgraph.yml`, and `config.yml` says which owner it serves |
| `PROJECT_LISTED` | The store names the project, its address and its branch |
| `GRAPH_BUILT` | This computer holds a graph that was built on it |
| `GRAPH_PUBLISHED` | The store holds a graph of the project |
| `STORE_VERIFIED` | The graphs of the store were checked, and none has a problem |
| `GRAPH_HELD` | This computer holds a graph that was fetched and checked |
| `ANSWER_GIVEN` | A question was answered |

## Notes

- `GRAPH_BUILT` needs no store. `build` works in any clone with an `origin` remote, and
  then uses the default settings.
- A question can start in `GRAPH_PUBLISHED`. When the computer has no copy, it is
  fetched first.
- A state can end by itself. A new commit makes a graph outdated, and `status` says so
  with exit code 3.
