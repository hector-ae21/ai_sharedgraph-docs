---
title: "UC-11 startSession()"
description: Specification of the use case that tells a coding agent which graph exists when a session starts.
---

# UC-11 `startSession()`

What `sharedgraph hook session-start` promises, turn by turn.

## Use-case information

| Attribute | Value |
| --- | --- |
| Identifier | UC-11 |
| Name | `startSession()` |
| Primary actor | Coding agent |
| Goal | Know that there is a graph and how to ask it, without waiting |
| Precondition | The [plugin](../../../guides/claude-code.md) and the command are installed |
| Successful postcondition | The session starts with a few lines about the graph |
| Failure postcondition | The session starts without them |
| Command | `sharedgraph hook session-start` |

## Specification diagram

<div class="site-diagram" role="region" aria-label="Scrollable UML specification diagram of startSession" tabindex="0" markdown>

![UML state diagram that specifies the conversation of startSession](../../../../assets/diagrams/uc-start-session.svg){ width="816" height="752" }

</div>

[Open the PlantUML source](../../../../assets/diagrams/sources/uc-start-session.puml)

## Detailed conversation

| Turn | Party | Exchange |
| --- | --- | --- |
| 1 | Coding agent | Starts, resumes, clears or compacts a session in a folder |
| 2 | Plugin | Finds the installed command and starts it without a shell |
| 3 | Sharedgraph | Looks for a copy on this computer, without using the network |
| 4 | Sharedgraph | Prints at most six lines, and starts a `pull` of its own when it is due |

## It never gets in the way

The hook always ends with `0`. When there is no graph, or something is wrong, it prints
nothing. The one exception is a missing command: the plugin says so once a day.

## Internal states

| State | Description | Responsibility |
| --- | --- | --- |
| `Finding` | The command is looked for | Start only the installed one |
| `Looking` | The copy is read | Use only what is on this computer |
| `Telling` | The lines are printed | Print no free text from the graph |

## Connection with the operator context

- `AGENTS_READY` → `startSession()` → `SESSION_INFORMED`

| Exit | Meaning |
| --- | --- |
| `0` | Always |

## Vocabulary

**Coding agent** starts, reads.
**Plugin** finds, starts.
**Sharedgraph** looks, tells, refreshes.

## References

- [Sessions and MCP](../../behavior/sessions-and-mcp.md)
- [ADR-012](../../decisions/adr-012-refresh-in-the-background.md)
- Code:
  [`hooks/session-start.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/hooks/session-start.mjs),
  [`src/agents/session.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/session.ts),
  [`src/agents/refresh.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/refresh.ts)
