---
title: Claude Code
description: What the Claude Code plugin of Sharedgraph does at the start of a session and how to install and remove it.
---

# Claude Code

The plugin lives in the same repository as the tool,
[hector-ae21/ai_sharedgraph](https://github.com/hector-ae21/ai_sharedgraph). It has a
hook that runs when a session starts and a skill that tells the agent how to query
the graph.

## Install the plugin

Install the [command](../getting-started/installation.md) first. Then either run
`setup`, which shows its changes with `--dry-run`:

```console
sharedgraph setup --dry-run
```

```text
claude-code:
  Add the plugin marketplace hector-ae21/ai_sharedgraph
  Install the plugin sharedgraph@sharedgraph
Dry run: nothing was changed.
```

Or type this in Claude Code:

```text
/plugin install sharedgraph --marketplace hector-ae21/ai_sharedgraph
```

`setup` stops with `agent.failed` if Claude Code already has a plugin marketplace
named `sharedgraph` that points somewhere else. The message says how to remove it.

## Remove it

```console
sharedgraph uninstall --dry-run
```

`uninstall` removes only what `setup` installed. It says what it left and how to
remove it. For example, with a marketplace that `setup` did not add:

```text
claude-code: Left the plugin marketplace sharedgraph: setup did not add it. To remove it: claude plugin marketplace remove sharedgraph
Nothing to remove.
Settings and local copies stay in ~/.sharedgraph; delete it to remove them.
Dry run: nothing was changed.
```

## What happens when a session starts

The hook runs `sharedgraph hook session-start`. It:

1. Finds the project.
2. Fetches the graph in the background when there is no local copy or the copy was
   checked more than one hour ago.
3. Prints which graph the local copy has and the three query commands.

```text
Sharedgraph has a code graph of this project (commit da755e16cd, built less than an hour ago).
Who calls a function: sharedgraph callers <name[@file]> [--deep]
What a function calls: sharedgraph calls <name[@file]> [--deep]
How one function reaches another: sharedgraph path <from> <to>
For anything else, search the files.
```

In a folder that is not a project but has projects with a graph below it, it says how
many. Sharedgraph knows the projects that you have used it in. Copies older than a
day are updated in the background, at most once a day for that folder.

```text
Sharedgraph has a code graph for 1 project below this folder; pick one with -C <project folder>.
Who calls a function: sharedgraph -C <project folder> callers <name[@file]> [--deep]
What a function calls: sharedgraph -C <project folder> calls <name[@file]> [--deep]
How one function reaches another: sharedgraph -C <project folder> path <from> <to>
For anything else, search the files.
```

| Situation | What it prints |
| --- | --- |
| No local copy of a graph yet | Nothing |
| The command is not installed | One line, once a day |
| The hook fails | Nothing |

The hook always exits 0, so a session starts as usual even without network access.

## Graph text is data

The session text holds no free text from a graph or a store. Control characters are
removed from what the commands print.
