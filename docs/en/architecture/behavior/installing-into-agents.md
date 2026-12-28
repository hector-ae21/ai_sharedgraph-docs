---
title: Installing into agents
description: How Sharedgraph 1.x adds one entry to the configuration of an agent, keeps a copy and takes the entry out again.
---

# Installing into agents

Claude Code has a command to install plugins, and `setup` uses it. The other agents keep
their MCP servers in a file of the user, and `setup` changes that file. The
[guide](../../guides/coding-agents.md) lists the files.

<div class="site-diagram" role="region" aria-label="Scrollable UML state diagram of an entry" tabindex="0" markdown>

![Setup adds and updates its own entry and stops at one of someone else; uninstall removes only its own, not one changed by hand](../../../assets/diagrams/agent-entry-lifecycle.svg){ width="527" height="397" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/agent-entry-lifecycle.puml)

## Changing a file

1. Read the file and find the place for the entry. A file that cannot be read, or an
   entry with the same name that `setup` did not write, stops the agent with
   `agent.failed`.
2. Work out the new text. Only the entry is added. Comments, order and spaces stay.
3. Note what is going to be added.
4. Keep a copy of the file in the home folder, readable by the user only.
5. Write a new file next to the old one, with the same permissions, and rename it.

The entry has the absolute paths of Node.js and of the command. So it does not depend on
what `PATH` holds when the agent starts, and it has to be written again
[after Node.js moves](../../guides/coding-agents.md#after-nodejs-moves).

## Taking it out

`uninstall` works from the notes. When nothing else changed, the file is the same as
before, byte for byte. Servers that were added later stay. A file or a folder that
`setup` made is removed when nothing else is in it.

An entry that no longer is what `setup` wrote belongs to the user. It stays, and the
command names the file.

## Claude Code

`setup` adds the marketplace of the repository and installs the plugin with the `claude`
command. When a marketplace with the same name points to another repository, it stops.
It notes which of the two parts it added, and `uninstall` removes only those.

## Evidence

-
  [`src/agents/mcp-config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/mcp-config.ts),
  [`src/agents/jsonc.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/jsonc.ts),
  [`src/agents/toml.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/toml.ts),
  [`src/agents/claude.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/claude.ts)
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "setup adds one entry and uninstall gives back the same file"
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "a file and folder that setup made are removed"
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "other servers added later stay when ours is removed"
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "an entry changed by hand is left, and setup does not touch it"
-
  [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts):
  "what cannot be changed safely is left as it is"
-
  [`agents.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/agents.test.ts):
  "setup stops at a marketplace of another repository with the same name"
-
  [`agents.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/agents.test.ts):
  "uninstall removes only what setup installed"
