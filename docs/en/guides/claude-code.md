---
title: Claude Code
description: What the Claude Code plugin of Sharedgraph does at the start of a session and how to install and remove it.
---

# Claude Code

The plugin lives in the same repository as the tool,
[hector-ae21/ai_sharedgraph](https://github.com/hector-ae21/ai_sharedgraph). It has a
hook that runs when a session starts and a skill named `sharedgraph` that tells the agent how
to query the graph.

## Install the plugin

Install the [command](../getting-started/installation.md) first. Then either run
`setup`, which shows its changes with `--dry-run`:

```console
sharedgraph setup --agent claude --dry-run
```

```text
claude:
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

Update the plugin from `/plugin` when you update Sharedgraph.

The hook is a script that runs with `node`. If you installed Sharedgraph without Node.js, the
skill works, but Claude Code is not told about the graph when a session starts until Node.js is
on `PATH`.

## Remove it

```console
sharedgraph uninstall --dry-run
```

`uninstall` removes only what `setup` installed. It says what it left and how to
remove it.

## What happens when a session starts

The hook runs `sharedgraph hook session-start`. It:

1. Finds the project.
2. Fetches the graph in the background when there is no local copy or the copy was
   checked more than one hour ago. After a failure or a missing graph it waits an hour before
   it tries that project again, and then a day between attempts.
3. Prints which graph the local copy has and the three query commands.

```text
Sharedgraph has a code graph of this project (commit d52eb9b774, built less than an hour ago).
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

## The skill

The skill tells the agent when to ask the graph: who calls a function, what it calls, how one
reaches another and who a change affects, before it reads many files. It tells the agent to
check `unresolved:` lines and links by name in the files, and not to publish, allow a secret
finding or send files to a model unless you ask.

## Graph text is data

The session text holds no free text from a graph or a store. Control characters are
removed from what the commands print.
