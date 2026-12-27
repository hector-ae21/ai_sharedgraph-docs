---
title: Commands
description: Every Sharedgraph command and its options.
---

# Commands

Every command accepts `--json`, `--help` and `-C <folder>`, which runs it as if it
started in that folder. Commands that change something accept `--dry-run`.

| Command | What it does |
| --- | --- |
| `sharedgraph setup` | Installs the plugin into the coding agents of this computer |
| `sharedgraph uninstall` | Removes what `setup` installs |
| `sharedgraph init <store-url>` | Creates a store in an empty repository, or starts using one |
| `sharedgraph add <repo-url>` | Lists a project in its store |
| `sharedgraph build [path]` | Builds the graph of the current commit on this computer |
| `sharedgraph publish [path]` | Publishes the graph built on this computer |
| `sharedgraph pull [path]` | Fetches the published graph |
| `sharedgraph status` | Says which graph the project has and how old it is |
| `sharedgraph doctor` | Checks what Sharedgraph needs on this computer and for this project |
| `sharedgraph callers <name[@file]>` | Lists what calls a function |
| `sharedgraph calls <name[@file]>` | Lists what a function calls |
| `sharedgraph path <from> <to>` | Shows how one function reaches another |
| `sharedgraph measure <questions.yml>` | Answers questions with and without the graph and compares |
| `sharedgraph hook session-start` | Prints what an agent is told when a session starts |

## Every command

Each one also accepts `--json`, which prints the answer as JSON.

### `sharedgraph setup`

Install Sharedgraph into the coding agents of this computer.

```text
sharedgraph setup [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--dry-run` | Show what would be installed and change nothing |

Example:

```console
sharedgraph setup --dry-run
```

### `sharedgraph uninstall`

Remove Sharedgraph from the coding agents of this computer.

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

### `sharedgraph init`

Create a store in an empty repository, or start using one.

```text
sharedgraph init <store-url> [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--dry-run` | Check the repository and change nothing |

Example:

```console
sharedgraph init git@github.com:acme/graphs.git
```

### `sharedgraph add`

List a project in its store.

```text
sharedgraph add <repo-url> [--branch <name>] [--model <policy>] [--exclude <pattern>] [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--branch <name>` | Branch whose graph the store keeps (default: the remote default) |
| `--model <policy>` | What may be sent to a model: none or gemini |
| `--exclude <pattern>` | Files to leave out of the graph; may be repeated |
| `--dry-run` | Show what would be listed and change nothing |

Example:

```console
sharedgraph add https://github.com/acme/app.git --branch main
```

### `sharedgraph build`

Build the graph of the current commit on this computer.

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

### `sharedgraph publish`

Publish the graph built on this computer to the store.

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

### `sharedgraph pull`

Fetch the published graph of one project, or of all below a folder.

```text
sharedgraph pull [path | --under <folder>] [--dry-run]
```

| Option | Effect |
| --- | --- |
| `--under <folder>` | Fetch for every Git project below this folder |
| `--dry-run` | Show what would be fetched and change nothing |

Example:

```console
sharedgraph pull --under ~/code
```

### `sharedgraph status`

Say which graph this project has and how old it is.

```text
sharedgraph status
```

Example:

```console
sharedgraph status
```

### `sharedgraph doctor`

Check what Sharedgraph needs on this computer and for this project.

```text
sharedgraph doctor
```

Example:

```console
sharedgraph doctor
```

### `sharedgraph callers`

List who calls a function.

```text
sharedgraph callers <name[@file]> [--deep] [--tests] [--limit <n>]
```

| Option | Effect |
| --- | --- |
| `--deep` | Follow the calls further than one step |
| `--tests` | Count calls in tests too |
| `--limit <n>` | Most results to print (default: 30) |

Example:

```console
sharedgraph callers parseConfig --deep
```

### `sharedgraph calls`

List what a function calls.

```text
sharedgraph calls <name[@file]> [--deep] [--tests] [--limit <n>]
```

| Option | Effect |
| --- | --- |
| `--deep` | Follow the calls further than one step |
| `--tests` | Count calls in tests too |
| `--limit <n>` | Most results to print (default: 30) |

Example:

```console
sharedgraph calls parseConfig --deep
```

### `sharedgraph path`

Show how one function reaches another.

```text
sharedgraph path <from> <to>
```

Example:

```console
sharedgraph path main parseConfig
```

### `sharedgraph measure`

Answer the same questions with and without the graph and compare.

```text
sharedgraph measure <questions.yml> --out <folder> --model <model> --max-usd <amount> [--repeat <n>] [--mode <mode>] [--held-out only|exclude] [--yes] [--dry-run]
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
sharedgraph measure questions.yml --out results --model haiku --max-usd 2
```

### `sharedgraph hook session-start`

What a coding agent is told when a session starts; it never fails.

```text
sharedgraph hook session-start
```

Example:

```console
sharedgraph hook session-start
```

## Query commands

`<name[@file]>` is the name of a function, optionally followed by `@` and part of the
path of the file that defines it. The name may be `Class::method` or `new Class`.

Queries join the calls of the graph with a text search of the project. The output has
one line for each result. A call that cannot be assigned is listed as `unresolved:`. See
[Calls on values](../guides/which-graph-is-used.md#calls-on-values).

```console
sharedgraph callers parseConfig --deep --tests
```

```text
callers of parseConfig (graph da755e16cd, 0 behind)
loadConfig src/config.js:6
checkParse test/config.test.js:4
2 startServer src/server.js:4 via loadConfig
3 main src/app.js:4 via startServer
= 4 results
```

```console
sharedgraph callers parseConfig --deep --limit 1
```

```text
callers of parseConfig (graph da755e16cd, 0 behind)
loadConfig src/config.js:6
2 more results left out; raise --limit.
= 3 results, tests left out
```

```console
sharedgraph calls main@src/app.js --deep
```

```text
calls of main@src/app.js (graph da755e16cd, 0 behind)
startServer src/server.js:3 (called at src/app.js:4)
2 loadConfig src/config.js:5 (called at src/server.js:4) via startServer
2 listen src/server.js:8 (called at src/server.js:5) via startServer
3 parseConfig src/config.js:1 (called at src/config.js:6) via loadConfig
= 4 results, tests left out
```

A query on a computer without a copy of the graph fetches it first.

## `measure`

`measure` runs Claude Code on each question and needs the `claude` command. It takes a
[question file](configuration.md#question-file), shows the number of runs and the
spending limit, and asks before it runs.

```console
sharedgraph measure questions.yml --out out --model sonnet --max-usd 1 --dry-run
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
  "model": "sonnet",
  "maxUsd": 1,
  "maxUsdPerRun": 0.3333
}
Dry run: nothing was run.
```
