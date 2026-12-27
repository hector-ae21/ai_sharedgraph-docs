---
title: Configuration
description: The store configuration, the files on each computer and the question file.
---

# Configuration

## `sharedgraph.yml`

It lives on the `main` branch of the [store](../guides/store-repository.md).

```yaml title="sharedgraph.yml"
version: 1
defaults:
  engine: graphify
  model: none
  exclude:
    - "*.svg"
projects:
  example-app:
    url: https://github.com/example-org/example-app.git
    branch: main
```

| Key | Meaning |
| --- | --- |
| `version` | Format of the file. It is `1` |
| `defaults.engine` | Engine that builds the graphs |
| `defaults.model` | Model allowed by default: `none` or `gemini`. See [Privacy and models](../guides/privacy-and-models.md) |
| `defaults.exclude` | File patterns left out of every graph |
| `projects.<name>.url` | Address of the repository of the project |
| `projects.<name>.branch` | Branch that the graph describes |
| `projects.<name>.engine` | Optional. Replaces the default engine for this project |
| `projects.<name>.model` | Optional. Replaces the default model for this project |
| `projects.<name>.exclude` | Optional. Patterns added to the default ones |

Unknown keys are errors. Do not put passwords or tokens in a URL: use a Git credential
helper or SSH. The `schemas` folder of the
[repository](https://github.com/hector-ae21/ai_sharedgraph) holds a JSON Schema of the file.

## Files on each computer

Sharedgraph keeps everything in `~/.sharedgraph/`, or in the directory named by
`SHAREDGRAPH_HOME`.

| Path | Content |
| --- | --- |
| `config.yml` | Stores by host and owner, and the paths of engines. Optional |
| `stores/` | Bare repositories of the stores |
| `graphs/` | Built and downloaded graphs |
| `work/` | Temporary files of builds |
| `locks/` | Locks between processes |

```yaml title="config.yml"
version: 1
stores:
  github.com/acme: https://github.com/acme/code-graphs.git
engines:
  graphify: /opt/graphify/bin/graphify
```

| Key | Meaning |
| --- | --- |
| `version` | It is `1` |
| `stores.<host>/<owner>` | Store for the projects of that owner and of its subgroups |
| `engines.<id>` | Absolute path of the engine |

`init` adds the entry of `stores` for you.

## Question file

`measure` reads a file of this shape.

```yaml title="questions.yml"
projects:
  app:
    url: https://github.com/acme/app.git
    commit: da755e16cd98f909d81971c5a9feb3a19de245eb
questions:
  - id: callers-of-parse-config
    project: app
    type: callers
    prompt: Which functions call parseConfig?
    expected:
      - loadConfig
```

| Key | Meaning |
| --- | --- |
| `projects.<name>` | Optional. A repository `url` and a full `commit` id |
| `id` | Name of the question |
| `project` | A name under `projects`, or a folder relative to the file |
| `prompt` | Text given to the agent |
| `expected` | Names that a correct answer contains |
| `type` | Optional. Groups the results |
| `held_out` | Optional. `true` for a question kept out of tuning |
| `evidence`, `rejected` | Optional. Notes for whoever reviews the questions |
