---
title: MCP tools
description: The tools of the Sharedgraph MCP server, their arguments and their answers.
---

# MCP tools

`sharedgraph mcp` serves five tools on standard input and output. `setup` adds it to
[Codex, Cursor, Gemini CLI and GitHub Copilot CLI](../guides/coding-agents.md). It answers the
2026-07-28 revision of the Model Context Protocol and the 2025-06-18 and 2025-11-25 ones.

| Tool | Answers | Required | Optional |
| --- | --- | --- | --- |
| `callers` | Who calls a function, or constructs a type | `name` | `deep`, `tests`, `limit`, `within`, `cwd` |
| `calls` | What a function calls | `name` | `deep`, `tests`, `limit`, `within`, `cwd` |
| `path` | The shortest chain of calls from one function to another | `from`, `to` | `within`, `cwd` |
| `impact` | Who is affected by changing a function or type | `name` | `group`, `depth`, `limit`, `within`, `cwd` |
| `status` | Which graph the project has and how far behind it is | | `cwd` |

## Arguments

| Argument | Type | Meaning |
| --- | --- | --- |
| `name` | text | `name`, `name@part/of/path`, `Class::method` or `new Class` |
| `from`, `to` | text | Start and end function |
| `deep` | boolean | Follow the calls further than one step |
| `tests` | boolean | Count calls in tests too |
| `limit` | integer, 1 to 200 | Most results to return (default: 30) |
| `depth` | integer, 1 to 20 | Furthest step to follow (default: 5) |
| `group` | text | Group of the store whose other projects are read too |
| `within` | text | Only follow calls to or from functions in this folder of the project |
| `cwd` | text | Absolute path of the project folder |

Text arguments have 1 to 1000 characters. An unknown argument is refused.

## Answers

The tools answer with the same text as the [commands](commands.md), cut at 40,000 characters. A
call to `callers` with `deep` on the sample project:

```json
{
  "content": [
    {
      "type": "text",
      "text": "callers of parseConfig (graph d52eb9b774, 0 behind)\nloadConfig src/config.js:6\n2 startServer src/server.js:4 via loadConfig\n3 main src/app.js:4 via startServer\n= 3 results, tests left out"
    }
  ],
  "isError": false
}
```

A failure is an answer with `isError`, with the code and hint of the command.

Every tool is marked read only: it changes nothing in a project or a store. Like the commands,
it may fetch a graph into the Sharedgraph home folder, under the same
[signature policy](../guides/signatures.md). The project is the folder in `cwd`, otherwise the
root the client gives, otherwise the folder the server started in. When several roots are
projects, pass `cwd`.
