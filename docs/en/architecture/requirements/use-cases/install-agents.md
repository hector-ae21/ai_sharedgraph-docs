---
title: "UC-01 installAgents()"
description: Specification of the use case that installs Sharedgraph into the coding agents of a computer and takes it out again.
---

# UC-01 `installAgents()`

What `sharedgraph setup` and `sharedgraph uninstall` promise, turn by turn.

## Use-case information

| Attribute | Value |
| --- | --- |
| Identifier | UC-01 |
| Name | `installAgents()` |
| Primary actor | Developer |
| Goal | That the agents of this computer can ask for the graph |
| Precondition | The command is installed with npm, not run with `npx` |
| Successful postcondition | Each agent selected has the plugin or an entry for the MCP server |
| Failure postcondition | The file of an agent that failed is as it was; the others are installed |
| Command | `sharedgraph setup`, and `sharedgraph uninstall` to take it out |

## Specification diagram

<div class="site-diagram" role="region" aria-label="Scrollable UML specification diagram of installAgents" tabindex="0" markdown>

![UML state diagram that specifies the conversation of installAgents](../../../../assets/diagrams/uc-install-agents.svg){ width="749" height="873" }

</div>

[Open the PlantUML source](../../../../assets/diagrams/sources/uc-install-agents.puml)

## Detailed conversation

| Turn | Party | Exchange |
| --- | --- | --- |
| 1 | Developer | Runs `setup`, and may name agents with `--agent` |
| 2 | Sharedgraph | Looks for each agent by its command or its configuration folder |
| 3 | Sharedgraph | Works out the change of each file before it writes anything |
| 4 | Sharedgraph | Notes what it is going to add |
| 5 | Sharedgraph | Copies the file to its home folder, replaces it and lists the changes of each agent |

## Taking it out

`uninstall` removes only what the notes say. An entry that was changed by hand is left
where it is, and the command says so. See
[installing into agents](../../behavior/installing-into-agents.md).

## Internal states

| State | Description | Responsibility |
| --- | --- | --- |
| `Detecting` | The agents are looked for | Skip those not found, unless they were named |
| `Planning` | The change is worked out | Refuse a file that cannot be read, or that has an entry of someone else |
| `Recording` | What will be added is noted | Make `uninstall` possible |
| `Writing` | The file is replaced | Keep a copy, the permissions and the rest of the text |

## Connection with the operator context

- `COMMAND_INSTALLED` → `installAgents()` → `AGENTS_READY`

| Exit | Meaning |
| --- | --- |
| `0` | Every agent selected is installed, was already installed or was not found |
| `1` | At least one agent failed (`agent.failed`) |
| `2` | `--agent` names an unknown agent |

`--dry-run` shows the same list and writes nothing.

## Vocabulary

**Developer** installs, restarts the agent.
**Sharedgraph** detects, plans, notes, copies, writes.

## References

- [ADR-014](../../decisions/adr-014-change-agent-files-reversibly.md)
- [Coding agents](../../../guides/coding-agents.md) and
  [Claude Code](../../../guides/claude-code.md)
- Code:
  [`src/cli/commands/setup.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/setup.ts),
  [`src/agents/mcp-config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/mcp-config.ts),
  [`src/agents/claude.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/claude.ts)
