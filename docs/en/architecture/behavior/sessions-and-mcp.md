---
title: Sessions and MCP
description: What Sharedgraph 1.x does when a session of a coding agent starts and when the agent calls a tool.
---

# Sessions and MCP

## When a session starts

<div class="site-diagram" role="region" aria-label="Scrollable UML sequence diagram of a session start" tabindex="0" markdown>

![The hook starts the command, which reads the local copy, starts a separate pull when due and gives back at most six lines](../../../assets/diagrams/session-refresh.svg){ width="829" height="421" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/session-refresh.puml)

The answer uses only what is on the computer. The update runs in another process, and
the next session sees its result.

| Situation | What the agent reads | Update |
| --- | --- | --- |
| Copy checked in the last hour | The commit, the age and how to ask | None |
| Older copy | The same | In the background |
| No copy | Nothing | In the background |
| A folder with known projects below | How many have a graph, and how to pick one | Copies older than a day, once a day for that folder |

## After a failure

A background update that fails, or finds no graph, is not tried again for an hour, and
then for a day. A success ends the wait. The failure is noted before the work starts, so
a process that dies counts as failed. A `pull` by hand is never held back.

## What the hook may start

The plugin looks for the installed command and starts it without a shell. It never runs
a program of the project folder. It waits ten seconds at most and passes on at most six
lines. When the command is not installed, it says so once a day.

## A tool call

<div class="site-diagram" role="region" aria-label="Scrollable UML activity diagram of a tool call" tabindex="0" markdown>

![The folder comes from cwd, the roots of the client or the server; the command runs and its text is cut at 40,000 characters](../../../assets/diagrams/mcp-call.svg){ width="595" height="689" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/mcp-call.puml)

A tool runs the command of the same name, in the process of the server. So the answer is
the one a terminal gives, and there is no second set of rules.

The folder is the hard part, because a server can outlive a project. `cwd` wins. Without
it, the server asks the client for its roots, and uses the one that is a project. When
several are, it asks for `cwd` and does not guess. On Windows, a folder on another
computer is refused, unless the server was started in one.

The server answers two protocol styles: one that opens with a handshake, and one where
each request says its revision. A malformed message gets an error, and the next one is
answered as usual. The arguments of each tool are in
[MCP tools](../../reference/mcp-tools.md).

## Evidence

-
  [`hooks/session-start.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/hooks/session-start.mjs),
  [`src/agents/session.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/session.ts),
  [`src/core/backoff.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/backoff.ts),
  [`src/mcp/server.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/server.ts),
  [`src/mcp/folder.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/folder.ts)
-
  [`session.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/session.test.ts):
  "at most six lines say which graph exists and how to query it"
-
  [`session.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/session.test.ts):
  "a copy checked more than an hour ago is updated in the background"
-
  [`plugin.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/plugin.test.ts):
  "the hook prints at most six lines of the command, and nothing when it fails"
-
  [`backoff.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/backoff.test.ts):
  "a failed refresh waits an hour, then a day, and a success ends the wait"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "a refresh that dies counts as failed"
-
  [`server.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/mcp/server.test.ts):
  "the tools answer as the commands do"
-
  [`server.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/mcp/server.test.ts):
  "the folder comes from cwd, then the roots of the client, then the server"
-
  [`server.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/mcp/server.test.ts):
  "malformed input gets an error and the server goes on"
