---
title: Coding agents
description: Install Sharedgraph into Claude Code, Codex, Cursor, Gemini CLI and GitHub Copilot CLI, or add the MCP server by hand.
---

# Coding agents

## Install into the agents of this computer

Install the [command](../getting-started/installation.md) first, and do not run `setup` through
`npx`: the entry it writes holds the absolute paths of Node.js and of Sharedgraph, or that of the
executable.

1. See what would change.

    ```console
    sharedgraph setup --dry-run
    ```

    ```text
    claude: not found
    codex:
      Add the MCP server sharedgraph in ~/.codex/config.toml
    cursor:
      Add the MCP server sharedgraph in ~/.cursor/mcp.json
    gemini:
      Add the MCP server sharedgraph in ~/.gemini/settings.json
    copilot:
      Add the MCP server sharedgraph in ~/.copilot/mcp-config.json
    Dry run: nothing was changed.
    ```

2. Run `sharedgraph setup`, or pick agents with `--agent`, which may be repeated.
3. Restart the agent so that it reads its configuration.

Without `--agent`, `setup` installs into every agent it finds: Claude Code by its `claude`
command, the others by their command or their configuration folder. Only the configuration of
your user is changed, never one of a project.

| Agent | `--agent` | What `setup` changes |
| --- | --- | --- |
| Claude Code | `claude` | Installs the [plugin](claude-code.md) |
| [Codex](https://learn.chatgpt.com/docs/extend/mcp) | `codex` | `config.toml` in `CODEX_HOME` or `~/.codex` |
| [Cursor](https://cursor.com/docs/mcp) | `cursor` | `~/.cursor/mcp.json` |
| [Gemini CLI](https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md) | `gemini` | `.gemini/settings.json` in `GEMINI_CLI_HOME` or your home folder |
| [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers) | `copilot` | `mcp-config.json` in `COPILOT_HOME` or `~/.copilot` |

GitHub Copilot in Visual Studio Code keeps its servers elsewhere and is not configured.

## What is written, and the backups

`setup` adds one entry named `sharedgraph` and leaves the rest of the text as it is, comments
included. In a Cursor file it looks like this, with the absolute paths of your computer:

```json
{
  "mcpServers": {
    "sharedgraph": {
      "type": "stdio",
      "command": "/usr/local/bin/node",
      "args": [
        "/usr/local/lib/node_modules/sharedgraph/bin/sharedgraph.js",
        "mcp"
      ]
    }
  }
}
```

Before it changes an existing file, it keeps a copy under `backups` in the Sharedgraph home
folder. Such a copy holds whatever the file held, keys included. A file that cannot be read, or
that already has another server with that name, is not changed.

An agent that does not pass your environment on to its servers needs `SHAREDGRAPH_HOME` added
to the entry by hand when you use it.

## After Node.js moves

Run `sharedgraph setup` again after you move or reinstall Node.js or Sharedgraph. It updates the
entries it added.

## Remove it

```console
sharedgraph uninstall --dry-run
```

`uninstall` takes out what `setup` added. It leaves an entry that was changed afterwards, and
says so:

```text
codex: Left the MCP server sharedgraph in ~/.codex/config.toml: it was changed after setup. Remove it by hand.
cursor: Remove the MCP server sharedgraph from ~/.cursor/mcp.json
gemini: Remove the MCP server sharedgraph from ~/.gemini/settings.json
copilot: Remove the MCP server sharedgraph from ~/.copilot/mcp-config.json
Settings and local copies stay in ~/.sharedgraph; delete it to remove them.
```

## The MCP server

`sharedgraph mcp` speaks the [Model Context Protocol](https://modelcontextprotocol.io) on
standard input and output, in the 2026-07-28 revision and in the 2025-06-18 and 2025-11-25
ones. You can add it by hand to any client that starts such servers: the command is
`sharedgraph` and the argument `mcp`. Its tools are in [MCP tools](../reference/mcp-tools.md),
with its entry in the [MCP registry](../reference/mcp-tools.md#mcp-registry) and how to
[run it from the image](../reference/mcp-tools.md#run-the-server-from-the-image).
