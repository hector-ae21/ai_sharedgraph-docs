---
title: Commands
description: Every Sharedgraph command, its options, output and exit codes, and the skill.
---

# Commands

Every command accepts `--json`, `--help` and `-C <folder>`, which runs it as if it
started in that folder. Commands that change something accept `--dry-run`.
`sharedgraph --version` prints the version.

| Command | What it does |
| --- | --- |
| [`sharedgraph setup`](#sharedgraph-setup) | Installs Sharedgraph into the [coding agents](../guides/coding-agents.md) of this computer: the plugin into Claude Code, the MCP server into the others. |
| [`sharedgraph uninstall`](#sharedgraph-uninstall) | Removes what `setup` added from the coding agents of this computer. |
| [`sharedgraph init`](#sharedgraph-init) | Creates a [store](../guides/store-repository.md) in an empty repository, or starts using one. |
| [`sharedgraph add`](#sharedgraph-add) | Lists a project in its store. |
| [`sharedgraph remove`](#sharedgraph-remove) | Takes a project off its store and [deletes its graph](../guides/remove-a-project.md). |
| [`sharedgraph migrate`](#sharedgraph-migrate) | [Moves a store](../guides/move-to-one-branch.md) to one branch. |
| [`sharedgraph group list`](#sharedgraph-group-list) | Lists the [groups](../guides/groups-and-impact.md) of a store. |
| [`sharedgraph group add`](#sharedgraph-group-add) | Puts projects in a group, which is made when it is new. |
| [`sharedgraph group remove`](#sharedgraph-group-remove) | Takes projects out of a group, or deletes the group when none is named. |
| [`sharedgraph build`](#sharedgraph-build) | Builds the graph of the current commit on this computer. |
| [`sharedgraph publish`](#sharedgraph-publish) | Publishes the graph built on this computer to the store. |
| [`sharedgraph sync`](#sharedgraph-sync) | Publishes the graph of every listed project whose branch moved. |
| [`sharedgraph pull`](#sharedgraph-pull) | Fetches the published graph of one project, or of all below a folder. |
| [`sharedgraph status`](#sharedgraph-status) | Says [which graph](../guides/which-graph-is-used.md) this project has and how old it is. |
| [`sharedgraph verify`](#sharedgraph-verify) | Checks the published graph of a project, or every graph of its store. |
| [`sharedgraph doctor`](#sharedgraph-doctor) | Checks what Sharedgraph needs on this computer and for this project. |
| [`sharedgraph site`](#sharedgraph-site) | Writes a [static web page](../guides/static-site.md) of a store and its graphs. |
| [`sharedgraph mcp`](#sharedgraph-mcp) | Serves the queries to coding agents as an [MCP server](mcp-tools.md) on standard input and output. |
| [`sharedgraph callers`](#sharedgraph-callers) | Lists who calls a function, or constructs a type. |
| [`sharedgraph calls`](#sharedgraph-calls) | Lists what a function calls. |
| [`sharedgraph path`](#sharedgraph-path) | Shows the shortest chain of calls from one function to another. |
| [`sharedgraph impact`](#sharedgraph-impact) | Shows who is affected by changing a function or a type. |
| [`sharedgraph stats`](#sharedgraph-stats) | Shows the [questions asked](configuration.md#local-counts) on this computer. |
| [`sharedgraph measure`](#sharedgraph-measure) | Asks Claude Code the same questions with and without the graph and compares. |
| [`sharedgraph hook session-start`](#sharedgraph-hook-session-start) | Prints what a coding agent is told when a session starts. |

## Failures

A failure prints its code and what to do on standard error. With `--json` it is also written to
standard output:

```json
{ "error": { "code": "graph.missing", "message": "...", "hint": "..." } }
```

The codes are in [Exit codes](exit-codes.md). Commands, options, exit codes, error codes and
`--json` answers are [stable within a major version](compatibility.md); the text output is not.

## Names in queries

`<name[@file]>` is the name of a function, optionally followed by `@` and part of the
path of the file that defines it. The name may be `Class::method` or `new Class`.

A query joins the calls of the graph with a text search of the project. It has one line for each
result, with the number of steps first when it is more than one. A call that cannot be assigned
is listed as `unresolved:`, see [Calls on values](../guides/which-graph-is-used.md#calls-on-values).
A query on a computer without a copy of the graph fetches it first. A symbol that is not in the
graph, or two functions without a chain of calls, are said in one line:

```text
no call path from parseConfig to main (graph d52eb9b774, 0 behind). Search the files instead.
```

## The skill

The Claude Code plugin gives the agent one skill, `sharedgraph`. The agent uses it to find who
calls a function, what it calls, how one function reaches another or who a change affects, before
it reads many files. It runs the query commands, and `sync` and `verify` when you ask. It writes
nothing in your project. See [Claude Code](../guides/claude-code.md#the-skill).

## Every command

### `sharedgraph setup`

Installs Sharedgraph into the [coding agents](../guides/coding-agents.md) of this computer: the plugin into Claude Code, the MCP server into the others.

```text
sharedgraph setup [--agent <name>]... [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--agent <name>` | claude, codex, cursor, gemini or copilot (default: those found) |
| `--dry-run` | Show what would be installed and change nothing |

Example:

```console
sharedgraph setup --agent claude --dry-run
```

```text
claude:
  Add the plugin marketplace hector-ae21/ai_sharedgraph
  Install the plugin sharedgraph@sharedgraph
Dry run: nothing was changed.
```

Exit codes: `0` done, `1` an agent failed, `2` wrong usage.

### `sharedgraph uninstall`

Removes what `setup` added from the coding agents of this computer.

```text
sharedgraph uninstall [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--dry-run` | Show what would be removed and change nothing |

Example:

```console
sharedgraph uninstall --dry-run
```

```text
codex: Remove the MCP server sharedgraph from ~/.codex/config.toml
Settings and local copies stay in ~/.sharedgraph; delete it to remove them.
Dry run: nothing was changed.
```

Exit codes: `0` done, `1` an agent failed, `2` wrong usage.

### `sharedgraph init`

Creates a [store](../guides/store-repository.md) in an empty repository, or starts using one.

```text
sharedgraph init <store-url> [--ci <platform>] [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--ci <platform>` | Also write a scheduled sync job: github, gitlab or gitea |
| `--dry-run` | Check the repository and change nothing |

Example:

```console
sharedgraph init git@github.com:acme/graphs.git
```

```text
Created the store in https://github.com/acme/graphs.git
Using it for the projects of github.com/acme
```

Exit codes: `0` done, `1` failed, `2` wrong usage.

### `sharedgraph add`

Lists a project in its store.

```text
sharedgraph add <repo-url> [--branch <name>] [--branches <name>]... [--model <policy>] [--exclude <pattern>]... [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--branch <name>` | Branch whose graph the store keeps (default: the remote default) |
| `--branches <name>` | Other branches to keep: `protected`, or names and patterns; may be repeated |
| `--model <policy>` | Which model may read the files: none, local, gemini or claude |
| `--exclude <pattern>` | Files to leave out of the graph; may be repeated |
| `--dry-run` | Show what would be listed and change nothing |

Example:

```console
sharedgraph add https://github.com/acme/app.git --branch main
```

```text
Added app (branch main) in https://github.com/acme/graphs.git
```

Exit codes: `0` done, `1` failed, `2` wrong usage.

### `sharedgraph remove`

Takes a project off its store and [deletes its graph](../guides/remove-a-project.md).

```text
sharedgraph remove <project> [--branch <name>] [--keep-graph] [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--branch <name>` | Delete only the graph of this branch and keep the project listed |
| `--keep-graph` | Leave the published graph in the store |
| `--dry-run` | Show what would be removed and change nothing |

Example:

```console
sharedgraph remove shop --dry-run
```

```text
Would remove shop from the list
Would delete the graph of shop (main)
```

Exit codes: `0` done, `1` failed, `2` wrong usage.

### `sharedgraph migrate`

Moves a store to one branch with a folder for each graph. See [Move a store to one branch](../guides/move-to-one-branch.md).

```text
sharedgraph migrate [<store-url>] [--branches protected] [--keep-branches] [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--branches protected` | Also keep a graph of every protected branch |
| `--keep-branches` | Do not delete the `graph/<project>` branches |
| `--dry-run` | Show what would change and change nothing |

Exit codes: `0` done, `1` failed, `2` wrong usage.

### `sharedgraph group list`

Lists the [groups](../guides/groups-and-impact.md) of a store.

```text
sharedgraph group list
```

Example:

```console
sharedgraph group list
```

```text
web: core, shop
```

Exit codes: `0` done, `1` failed, `2` wrong usage.

### `sharedgraph group add`

Puts projects in a group, which is made when it is new.

```text
sharedgraph group add <group> <project>... [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--dry-run` | Show what would change and change nothing |

Example:

```console
sharedgraph group add web core shop
```

```text
Added core, shop to the group web
```

Exit codes: `0` done, `1` failed, `2` wrong usage.

### `sharedgraph group remove`

Takes projects out of a group, or deletes the group when none is named.

```text
sharedgraph group remove <group> [<project>...] [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--dry-run` | Show what would change and change nothing |

Example:

```console
sharedgraph group remove web shop --dry-run
```

```text
Would remove shop from the group web
```

Exit codes: `0` done, `1` failed, `2` wrong usage.

### `sharedgraph build`

Builds the graph of the current commit on this computer.

```text
sharedgraph build [path] [--yes] [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--yes` | Agree to send files to a model without being asked |
| `--dry-run` | Show what would be built and build nothing |

Example:

```console
sharedgraph build
```

```text
Built the graph of 728eb864a9: 10 nodes, 17 edges
```

Exit codes: `0` done, `1` failed, `2` wrong usage.

### `sharedgraph publish`

Publishes the graph built on this computer to the store. It takes a graph of the listed branch, unless `--force`. A graph that is the same or newer stays.

```text
sharedgraph publish [path] [--force] [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--force` | Publish over a newer graph or from another branch |
| `--dry-run` | Show what would be published and change nothing |

Example:

```console
sharedgraph publish
```

```text
Published app at 728eb864a9
```

Exit codes: `0` done, `1` failed, `2` wrong usage, `3` no graph was built here.

### `sharedgraph sync`

Publishes the graph of every listed project whose branch moved. See [Keep graphs up to date](../guides/keep-graphs-up-to-date.md). `sync <url>` is the same as `--store <url>`, and `--only` is still accepted for `--project`.

```text
sharedgraph sync [--store <url>] [--project <name>]... [--full] [--keep-removed] [--max <n>] [--yes] [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--store <url>` | Store to publish to, instead of the project one |
| `--project <name>` | Look only at this project of the store; may be repeated |
| `--full` | Publish again also the projects whose branch did not move |
| `--keep-removed` | Keep the graphs of branches that are gone or not selected |
| `--max <n>` | Most projects built at once (default: 2) |
| `--yes` | Agree to send files to the model a project names |
| `--dry-run` | Show what would be published and build nothing |

Example:

```console
sharedgraph sync
```

```text
published app d52eb9b774
current core 5caa9d3f3a
current shop 80e1229e01
3 projects: 1 published, 2 up to date, 0 failed
```

A branch other than the listed one that has nothing to analyze is reported as `empty`, which is not a failure.

Exit codes: `0` done, `1` a project or the command failed, `2` wrong usage.

### `sharedgraph pull`

Fetches the published graph of one project, or of all below a folder.

```text
sharedgraph pull [path | --under <folder>] [--branch <name>] [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--branch <name>` | Fetch only the graph of this branch, in a store with folders |
| `--under <folder>` | Fetch for every Git project below this folder |
| `--dry-run` | Show what would be fetched and change nothing |

Example:

```console
sharedgraph pull
```

```text
Fetched the graph of 728eb864a9
```

Exit codes: `0` done, `1` failed, `2` wrong usage, `3` no graph is published.

### `sharedgraph status`

Says [which graph](../guides/which-graph-is-used.md) this project has and how old it is.

```text
sharedgraph status
```

Example:

```console
sharedgraph status
```

```text
project: github.com/acme/app at d52eb9b774
graph: 728eb864a9 (1 commit behind), built 2026-12-28T09:08:08.520Z
engine: graphify 0.9.137, model none
size: 10 nodes, 17 edges
built here
store: https://github.com/acme/graphs.git has 728eb864a9
```

Exit codes: `0` the graph is current, `1` failed, `2` wrong usage, `3` the graph is outdated or missing.

### `sharedgraph verify`

Checks the published graph of a project, or every graph of its store. See [Signatures](../guides/signatures.md#verify-a-store).

```text
sharedgraph verify [path | --all]
```

| Option | Effect |
| --- | --- |
| `--all` | Check every graph of the store |

Example:

```console
sharedgraph verify --all
```

```text
ok app d52eb9b774
ok core 5caa9d3f3a
ok shop 80e1229e01
3 graphs: 0 with problems
```

Exit codes: `0` no problem, `1` a graph has problems or the command failed, `2` wrong usage, `3` the project has no published graph.

### `sharedgraph doctor`

Checks what Sharedgraph needs on this computer and for this project. See [the full output](../getting-started/installation.md#check-the-installation).

```text
sharedgraph doctor
```

Example:

```console
sharedgraph doctor
```

```text
ok    node: 24.14.0
ok    git: git version 2.52.0.windows.1
warn  agents: no coding agent was found
```

Exit codes: `0` no check fails, `1` a check fails, `2` wrong usage.

### `sharedgraph site`

Writes a [static web page](../guides/static-site.md) of a store and its graphs.

```text
sharedgraph site [--out <folder>] [--project <name>]... [--store <url>] [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--out <folder>` | Folder to write (default: sharedgraph-site, outside Git working trees) |
| `--project <name>` | Include only this project of the store; may be repeated |
| `--store <url>` | Store to read, instead of the project one |
| `--dry-run` | Show what the page would hold and write nothing |

Example:

```console
sharedgraph site --out ~/graphs-page
```

```text
published app d52eb9b774: 12 nodes, 18 edges
published core 5caa9d3f3a: 8 nodes, 6 edges
published shop 80e1229e01: 12 nodes, 11 edges
3 projects: 3 published, 0 without a graph, 0 unreadable
Wrote ~/graphs-page
Open ~/graphs-page/index.html in a browser
```

Exit codes: `0` done, `1` a graph cannot be read or the command failed, `2` wrong usage.

### `sharedgraph mcp`

Serves the queries to coding agents as an [MCP server](mcp-tools.md) on standard input and output. Its output is the protocol, so `--json` changes nothing.

```text
sharedgraph mcp
```

Exit codes: `0` when the client closes the input, `2` wrong usage.

### `sharedgraph callers`

Lists who calls a function, or constructs a type. See [query names](#names-in-queries).

```text
sharedgraph callers <name[@file]> [--deep] [--tests] [--limit <n>] [--within <folder>]
```

| Option | Effect |
| --- | --- |
| `--deep` | Follow the calls further than one step |
| `--tests` | Count calls in tests too |
| `--limit <n>` | Most results to print (default: 30) |
| `--within <folder>` | Only follow calls to or from functions in this folder |

Example:

```console
sharedgraph callers parseConfig --deep --tests
```

```text
callers of parseConfig (graph 728eb864a9, 0 behind)
loadConfig src/config.js:6
checkParse test/config.test.js:4
2 startServer src/server.js:4 via loadConfig
3 main src/app.js:4 via startServer
= 4 results
```

Exit codes: `0` answered, also when nothing is found or the graph is behind; `1` failed; `2` wrong usage; `3` there is no graph.

### `sharedgraph calls`

Lists what a function calls.

```text
sharedgraph calls <name[@file]> [--deep] [--tests] [--limit <n>] [--within <folder>]
```

| Option | Effect |
| --- | --- |
| `--deep` | Follow the calls further than one step |
| `--tests` | Count calls in tests too |
| `--limit <n>` | Most results to print (default: 30) |
| `--within <folder>` | Only follow calls to or from functions in this folder |

Example:

```console
sharedgraph calls main@src/app.js --deep
```

```text
calls of main@src/app.js (graph 728eb864a9, 0 behind)
startServer src/server.js:3 (called at src/app.js:4)
2 loadConfig src/config.js:5 (called at src/server.js:4) via startServer
2 listen src/server.js:8 (called at src/server.js:5) via startServer
3 parseConfig src/config.js:1 (called at src/config.js:6) via loadConfig
= 4 results, tests left out
```

Exit codes: `0` answered, also when nothing is found or the graph is behind; `1` failed; `2` wrong usage; `3` there is no graph.

### `sharedgraph path`

Shows the shortest chain of calls from one function to another.

```text
sharedgraph path <from> <to> [--within <folder>]
```

| Option | Effect |
| --- | --- |
| `--within <folder>` | Only follow calls to or from functions in this folder |

Example:

```console
sharedgraph path main parseConfig
```

```text
path from main to parseConfig (graph 728eb864a9, 0 behind)
main src/app.js:3
-> startServer src/server.js:3 (called at src/app.js:4)
-> loadConfig src/config.js:5 (called at src/server.js:4)
-> parseConfig src/config.js:1 (called at src/config.js:6)
```

Exit codes: `0` answered, also when nothing is found or the graph is behind; `1` failed; `2` wrong usage; `3` there is no graph.

### `sharedgraph impact`

Shows who is affected by changing a function or a type. See [Groups and impact](../guides/groups-and-impact.md).

```text
sharedgraph impact <name[@file]> [--group <name>] [--depth <n>] [--limit <n>] [--within <folder>]
```

| Option | Effect |
| --- | --- |
| `--group <name>` | Also read the graphs of the other projects of a group |
| `--depth <n>` | Furthest step to follow (default: 5) |
| `--limit <n>` | Most results in each list (default: 30) |
| `--within <folder>` | Only follow calls to or from functions in this folder |

Example:

```console
sharedgraph impact parseConfig
```

```text
impact of parseConfig (graph 728eb864a9, 0 behind)
1 loadConfig src/config.js:6
2 startServer src/server.js:4 via loadConfig
3 main src/app.js:4 via startServer
tests:
1 checkParse test/config.test.js:4
= 3 callers within 5 steps, 1 in tests
```

Exit codes: `0` answered, also when nothing is found or the graph is behind; `1` failed; `2` wrong usage; `3` there is no graph.

### `sharedgraph stats`

Shows the [questions asked](configuration.md#local-counts) on this computer. The counts never leave it.

```text
sharedgraph stats [--reset] [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--reset` | Delete the counts |
| `--dry-run` | With `--reset`, change nothing |

Example:

```console
sharedgraph stats
```

```text
10 questions (callers 6, calls 1, path 1, impact 2) since 2026-12-28T09:08:29.409Z
github.com/acme/app: 8 questions (callers 5, calls 1, path 1, impact 1); graph 728eb864a9, 10 nodes, 17 edges, 2264 bytes, built 0 days ago
github.com/acme/core: 2 questions (callers 1, impact 1); graph 5caa9d3f3a, 8 nodes, 6 edges, 1762 bytes, built 0 days ago
github.com/acme/shop: 0 questions; graph 80e1229e01, 12 nodes, 11 edges, 2056 bytes, built 0 days ago
Kept in ~/.sharedgraph/stats.json
```

Exit codes: `0` done, `1` failed, `2` wrong usage.

### `sharedgraph measure`

Asks Claude Code the same questions with and without the graph and compares. It needs the `claude` command, takes a [question file](configuration.md#question-file), shows the number of runs and the spending limit, and asks before it runs.

```text
sharedgraph measure <questions.yml> --out <folder> --model <model> --max-usd <amount> [--repeat <n>] [--mode <mode>]... [--held-out only|exclude] [--yes] [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--out <folder>` | Where the results are written |
| `--model <model>` | Claude model that answers the questions |
| `--max-usd <amount>` | Stop before spending more than this |
| `--repeat <n>` | Times each question is asked (default: 1) |
| `--mode <mode>` | none, engine or sharedgraph; may be repeated (default: all) |
| `--held-out only\|exclude` | Run only the held out questions, or leave them out |
| `--yes` | Run without asking for confirmation |
| `--dry-run` | Show the plan and run nothing |

Example:

```console
sharedgraph measure questions.yml --out out --model haiku --max-usd 1 --dry-run
```

```text
{
  "runs": 3,
  "questions": 1,
  "modes": [
    "none",
    "engine",
    "sharedgraph"
  ],
  "repeat": 1,
  "model": "haiku",
  "maxUsd": 1,
  "maxUsdPerRun": 0.3333
}
Dry run: nothing was run.
```

Exit codes: `0` done, `1` failed, `2` wrong usage.

### `sharedgraph hook session-start`

Prints what a coding agent is told when a session starts. The [Claude Code plugin](../guides/claude-code.md) runs it.

```text
sharedgraph hook session-start
```

Example:

```console
sharedgraph hook session-start
```

```text
Sharedgraph has a code graph of this project (commit d52eb9b774, built less than an hour ago).
Who calls a function: sharedgraph callers <name[@file]> [--deep]
What a function calls: sharedgraph calls <name[@file]> [--deep]
How one function reaches another: sharedgraph path <from> <to>
For anything else, search the files.
```

Exit codes: Always `0`.
