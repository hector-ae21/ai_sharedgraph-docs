---
title: "UC-12 serveTools()"
description: Specification of the use case that answers the questions of a coding agent over MCP.
---

# UC-12 `serveTools()`

What `sharedgraph mcp` promises, turn by turn.

## Use-case information

| Attribute | Value |
| --- | --- |
| Identifier | UC-12 |
| Name | `serveTools()` |
| Primary actor | Coding agent |
| Goal | Ask the graph with a tool call |
| Precondition | The agent has an entry for `sharedgraph mcp` |
| Successful postcondition | Each call has an answer |
| Failure postcondition | The call that failed is answered with an error, and the server goes on |
| Command | `sharedgraph mcp` |

## Specification diagram

<div class="site-diagram" role="region" aria-label="Scrollable UML specification diagram of serveTools" tabindex="0" markdown>

![UML state diagram that specifies the conversation of serveTools](../../../../assets/diagrams/uc-serve-tools.svg){ width="775" height="858" }

</div>

[Open the PlantUML source](../../../../assets/diagrams/sources/uc-serve-tools.puml)

## Detailed conversation

| Turn | Party | Exchange |
| --- | --- | --- |
| 1 | Coding agent | Starts the server and sends its first message |
| 2 | Sharedgraph | Answers with a protocol revision that both speak |
| 3 | Coding agent | Calls a tool |
| 4 | Sharedgraph | Decides which folder the call is about |
| 5 | Sharedgraph | Runs the command and sends its text |

## Read only

The five tools are marked as read only. None builds, publishes or changes a
configuration. A question about a project without a copy fetches one, as it does in a
terminal.

## Internal states

| State | Description | Responsibility |
| --- | --- | --- |
| `Agreeing` | The revision is chosen | Also serve clients that need no handshake |
| `Waiting` | The input is open | Answer malformed input with an error |
| `Locating` | The folder is chosen | Ask for `cwd` when several roots are projects |
| `Answering` | The command runs | Bound the arguments and the text |

## Connection with the operator context

- `AGENTS_READY` → `serveTools()` → `ANSWER_GIVEN`

| Exit | Meaning |
| --- | --- |
| `0` | The input was closed |
| Error of a tool | The code, the message and the hint that the command would print |

## Vocabulary

**Coding agent** calls.
**Sharedgraph** agrees, locates, answers.

## References

- [Sessions and MCP](../../behavior/sessions-and-mcp.md#a-tool-call)
- [MCP tools](../../../reference/mcp-tools.md)
- Code:
  [`src/mcp/server.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/server.ts),
  [`src/mcp/tools.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/tools.ts),
  [`src/mcp/folder.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/folder.ts)
