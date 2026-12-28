---
title: Update from 0.x
description: What keeps working after you update to 1.0 and what you may have to do.
---

# Update from 0.x

Nothing has to be converted. Stores, published graphs, local copies, `sharedgraph.yml`,
`config.yml`, the entries `setup` added to coding agents and the jobs `init --ci` wrote, by any
version from 0.1.0, keep working.

## Update

1. Check Git: 2.38 or newer is required.

    ```console
    git --version
    ```

2. Install 1.0.0.

    ```console
    npm install --global sharedgraph@1.0.0
    ```

3. Run `sharedgraph doctor`.

## What you may have to do

- **Scheduled job.** It keeps installing the version that wrote it. To move it, run
  `sharedgraph init <store-url> --ci github` (or `gitlab`, `gitea`) again.
- **Signatures required.** With the policy `require`, copies fetched by earlier versions count
  as unverified: queries fail with `signature.missing` until you run `sharedgraph pull` (or
  `pull --under <folder>`).
- **Signing key.** `SHAREDGRAPH_SIGNING_KEY` takes an absolute path or one that starts with
  `~/`, and `signing.key` an absolute path; anything else is refused.
- **Coding agents.** If 1.0 is installed in another folder or runs on another Node.js than
  before, run `sharedgraph setup` again. Update the Claude Code plugin from `/plugin`.
- **Scripts that run `sync` or `site`.** A project the store does not list now fails with
  `project.unknown` and exit code 1; before it was `usage.invalid` and exit code 2.
- **Scripts that run `pull --dry-run`.** It now fails as `pull` does: without a store, or without
  a published graph, with `graph.missing` and exit code 3. A project the store does not list is
  no longer refused when a graph of its name is there.
- **Scripts that read `--json`.** These keys and values changed:

    | Command | Before | Now |
    | --- | --- | --- |
    | `add`, `remove`, `publish` | `name` | `project` |
    | `site` | `projects[].name` | `projects[].project` |
    | `site` | `projects[].engine` as `"graphify 0.9.134"` | `{ "id": "graphify", "version": "0.9.134" }` |
    | `setup`, `uninstall` | `claude-code` in `agents[].id` | `claude` |

- **`sync --only`** still works. The option is now `--project`, as in `site`.
- **Programs that import the package.** These exports are gone:

    | Removed | Instead |
    | --- | --- |
    | `readUserConfig`, `writeUserConfig` | Read and write `config.yml` in the Sharedgraph home folder |
    | `home`, `graphDir` | Run `sharedgraph status --json` for the graph of a project; the home folder is `SHAREDGRAPH_HOME` or `~/.sharedgraph` |
    | `currentProject` | Run `git remote get-url origin` and give the address to `parseRemote` |
    | `knownRoots`, `rememberRoot` | Nothing: they served Sharedgraph itself |
    | Types other than those of the [main entry](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.0.0/src/index.ts) | Declare your own; the shapes of `--json` answers are [stable](../reference/compatibility.md) |

See the [changelog](../project/changelog.md) for everything that changed.
