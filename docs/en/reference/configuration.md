---
title: Configuration
description: The store configuration, the files on each computer, environment variables, local counts and the question file.
---

# Configuration

## sharedgraph.yml { #sharedgraph-yml }

It lives on the `main` branch of the [store](../guides/store-repository.md).

```yaml title="sharedgraph.yml"
version: 1
defaults:
  engine: graphify
  model: none
  exclude:
    - "*.svg"
signatures: require
groups:
  web: [core, shop]
projects:
  core:
    url: https://github.com/acme/core.git
    branch: main
  shop:
    url: https://github.com/acme/shop.git
    branch: main
    model: none
```

| Key | Meaning |
| --- | --- |
| `layout` | Optional. `folders` keeps every graph in the branch `graphs`. Without it, a branch for each graph |
| `owner` | Optional. `host/owner` of the store, from which the folders of projects are worked out. `init` and `migrate` write it |
| `branches`, `projects.<name>.branches` | Optional. `protected` or a list of names and patterns. See [Protected branches](../guides/protected-branches.md) |
| `maxBranches`, `projects.<name>.maxBranches` | Optional. Most branches with a graph for a project: 20, up to 100 |
| `version` | Format of the file. It is `1` |
| `defaults.engine` | Engine that builds the graphs: `graphify` or `codebase-memory-mcp`. See [Choose an engine](../guides/choose-an-engine.md) |
| `defaults.model` | `none`, `local`, `gemini` or `claude`. See [Privacy and models](../guides/privacy-and-models.md) |
| `defaults.exclude` | File patterns left out of every graph, in the syntax of `.gitignore` |
| `projects.<name>.url` | Address of the repository of the project |
| `projects.<name>.branch` | Branch that the graph describes |
| `projects.<name>.engine` | Optional. Replaces the default engine for this project |
| `projects.<name>.model` | Optional. Replaces the default model for this project |
| `projects.<name>.exclude` | Optional. Patterns added to the default ones |
| `groups.<group>` | Optional. Projects that [`impact --group`](../guides/groups-and-impact.md) reads together. Only projects the store lists |
| `signatures` | Optional. `off`, `warn` or `require`. See [Signatures](../guides/signatures.md) |
| `allow` | Optional. Fingerprints of false alarms of the [secret scan](../guides/secrets.md) |

A new store starts with `graphify`, `none` and these exclusions: `*.svg`, `*.lock`,
`package-lock.json`, `pnpm-lock.yaml`, `*.min.js`, `dist/**`, `build/**`. Unknown keys are errors.
Commands that edit the file keep its comments and the order of its keys. Do not put passwords or
tokens in a URL: use a Git credential helper or SSH. The
[schemas](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.2.0/schemas) folder holds a JSON
Schema of the file.

## config.yml { #config-yml }

It is optional and lives in the Sharedgraph home folder of each computer.

```yaml title="config.yml"
version: 1
stores:
  github.com/acme: https://github.com/acme/code-graphs.git
engines:
  graphify: /opt/graphify/bin/graphify
signing:
  key: /home/me/.ssh/id_ed25519
  policy: warn
  policies:
    github.com/acme: require
  signers:
    alice: ssh-ed25519 AAAAC3Nza...
stats: false
```

| Key | Meaning |
| --- | --- |
| `version` | It is `1` |
| `stores.<host>/<owner>` | Store for the projects of that owner and of its subgroups. `init` adds it |
| `engines.<id>` | Absolute path of the engine |
| `signing.key` | Path of the key that signs what this computer publishes. Absolute, or starting with `~/` |
| `signing.policy` | `off` (default), `warn` or `require` |
| `signing.policies.<host>/<owner>` | Policy for the projects of one owner |
| `signing.signers.<name>` | Public SSH keys you trust |
| `stats` | `false` turns the local counts off |

## Files on each computer

Sharedgraph keeps everything in `~/.sharedgraph/`, or in the directory named by
`SHAREDGRAPH_HOME`.

| Path | Content |
| --- | --- |
| `config.yml` | The settings above |
| `stores/` | Bare repositories of the stores |
| `graphs/` | Built and downloaded graphs |
| `work/` | Temporary files of builds |
| `locks/` | Locks between processes |
| `backups/` | Copies of agent configuration files taken by `setup` |
| `stats.json` | The local counts |

Only `config.yml` is an interface; the rest of the layout may change.

## Environment variables

| Variable | Effect |
| --- | --- |
| `SHAREDGRAPH_HOME` | Folder of Sharedgraph, instead of `~/.sharedgraph` |
| `SHAREDGRAPH_SIGNING_KEY` | Path of the signing key, instead of `signing.key`. Absolute, or starting with `~/` |
| `SHAREDGRAPH_READ_TOKEN` | Only in a [scheduled job](../guides/keep-graphs-up-to-date.md#run-it-as-a-scheduled-job): reads private projects |
| `SHAREDGRAPH_STORE_TOKEN` | Only in a GitLab scheduled job: writes to the store |
| `GEMINI_API_KEY`, `GOOGLE_API_KEY` | Key for the model policy `gemini` |
| `ANTHROPIC_API_KEY` | Key for the model policy `claude` |
| `OLLAMA_MODEL` | Model of the policy `local`. A cloud model is refused |
| `OLLAMA_BASE_URL`, `OLLAMA_HOST` | Address of Ollama for `local`. It must be this computer |
| `CODEX_HOME` | Folder of Codex for `setup`, instead of `~/.codex` |
| `COPILOT_HOME` | Folder of GitHub Copilot CLI for `setup`, instead of `~/.copilot` |
| `GEMINI_CLI_HOME` | Folder that holds `.gemini` for `setup`, instead of your home folder |
| `GIT_SSH_COMMAND`, `GIT_SSH` | When one is set, or `core.sshCommand`, Git uses it for the store. Otherwise Sharedgraph runs `ssh -o BatchMode=yes`, so that SSH never asks |
| `GIT_CONFIG_COUNT` | Git settings you pass this way are kept; Sharedgraph adds its own after them |

The variables that configure other models are not passed to the engine.

## Local counts

`sharedgraph stats` shows how many questions were asked of each project, by command, and the size
and age of the graph last used. The counts are kept in `stats.json` and are never sent anywhere.
They hold project names, but no question and no symbol name.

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

`stats --reset` deletes them, and `stats: false` in `config.yml` turns them off.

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
