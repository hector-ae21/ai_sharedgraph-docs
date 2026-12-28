---
title: Choose an engine
description: What the two engines of Sharedgraph do, the limits of codebase-memory-mcp and how to switch.
---

# Choose an engine

The engine reads the sources and makes the graph. `graphify` is the default. It is only needed
on the computers that build.

| | graphify | [codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) |
| --- | --- | --- |
| Supported versions | 0.9.134 and later 0.9.x | 0.13.0 |
| License | Apache-2.0 | MIT |
| [Models](privacy-and-models.md) | `none`, `local`, `gemini`, `claude` | `none` |
| Report next to the graph | Yes | No |
| Links to other packages for `impact --group` | [Some](groups-and-impact.md#what-an-answer-with-groups-can-say) | None |

## One measurement of the graphs

Measured on the TypeScript sources of Sharedgraph, in a Linux x86_64 container, against the
calls the TypeScript compiler resolves (876 pairs of a calling file and a called function; calls
to members of interfaces are not counted):

| | graphify 0.9.134 | codebase-memory-mcp 0.13.0 |
| --- | --- | --- |
| Calls of the compiler found | 75.6% | 97.0% |
| Calls in the graph that the compiler confirms | 100% | 98.5% |
| Build time, three runs | 1.9 to 2.0 s | 2.8 to 6.0 s |

This is one small project in one language, and it measures the graphs, not the answers: the
queries also read the text of the checkout. The [measurements](../measurements/index.md) were
made with graphify.

## Limits of codebase-memory-mcp

- Put it on `PATH`, or name it under `engines` in `config.yml`. Only Linux x86_64 has been
  tried; macOS and Windows have not.
- It keeps its index in the Sharedgraph home folder, so your own indexes and settings are not
  used. It allows one cache folder per account at a time: while a session of yours runs it, such
  as one of a coding agent, `build` fails and says so.
- It skips the folders it takes for dependencies or build output, such as `node_modules`,
  `dist` and `vendor`, also when they are committed. A `.cbmignore` of the project is honored.
- A function that is passed as a value, and not called, is not recorded.

## Switch the engine

1. Name the engine for the store or for one project in
   [`sharedgraph.yml`](../reference/configuration.md#sharedgraph-yml):

    ```yaml title="sharedgraph.yml"
    version: 1
    defaults:
      engine: graphify
    projects:
      app:
        url: https://github.com/acme/app.git
        branch: main
        engine: codebase-memory-mcp
    ```

2. Publish again with `sharedgraph sync --full --project app`.
3. Run `sharedgraph init <store-url> --ci ...` again if the store has a
   [scheduled job](keep-graphs-up-to-date.md#run-it-as-a-scheduled-job).

Every computer that builds or syncs a project with that engine needs Sharedgraph 0.6.0 or later.
Earlier versions can read and query the graphs.

## Check it

`sharedgraph doctor` checks the engine of the current project. Without it installed:

```text
warn  engine: codebase-memory-mcp is not installed; it is only needed to build
```

And `build` fails:

```text
engine.missing: The engine codebase-memory-mcp was not found.
hint: Install it, or set its path under engines in config.yml.
```

## Add an engine

An engine is a small adapter. See
[Adding an engine](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.0.1/docs/adding-an-engine.md)
in the repository of the tool.
