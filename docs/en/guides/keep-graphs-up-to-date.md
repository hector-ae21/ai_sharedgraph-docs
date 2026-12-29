---
title: Keep graphs up to date
description: Publish the graph of every project whose branch moved, by hand or from a scheduled job.
---

# Keep graphs up to date

`sync` publishes the graph of every project that the store lists and whose branch is no
longer at the commit of its published graph. You need permission to push to the store, and
the engine on the computer that runs it.

## Publish what moved

1. Look at what would be published. Nothing is built.

    ```console
    sharedgraph sync --dry-run
    ```

    ```text
    would publish app d52eb9b774
    current core 5caa9d3f3a
    current shop 80e1229e01
    3 projects: 1 to publish, 2 up to date, 0 failed
    ```

2. Publish it.

    ```console
    sharedgraph sync
    ```

    ```text
    published app d52eb9b774
    current core 5caa9d3f3a
    current shop 80e1229e01
    3 projects: 1 published, 2 up to date, 0 failed
    ```

Each graph is built from a shallow copy in the Sharedgraph home folder, two at a time unless
you give `--max`. A project that fails does not stop the others: the command lists what
happened to each and exits with 1. The store follows the branch, also when the branch is moved
back.

`--project` picks projects, and may be repeated. `--store <url>` names another store;
`sharedgraph sync <url>` does the same, and scheduled jobs use that form. A project whose
model is `gemini` or `claude` is only built by `sync --yes`.

In a store that keeps [more branches](protected-branches.md), `sync` does the same for each
selected branch, and removes the graph of a branch that is gone or no longer selected. A selected
branch with [nothing to analyze](protected-branches.md#branches-with-nothing-to-analyze) is
reported as `empty` and is not a failure.

## Publish again when the branch did not move

A new engine version, model or exclusion takes effect when the branch next moves. To publish it
right away:

```console
sharedgraph sync --full --project app
```

```text
published app d52eb9b774
1 project: 1 published, 0 up to date, 0 failed
```

## Limit a question to one folder

`--within <folder>` keeps `callers`, `calls`, `path` and `impact` to one folder of the
project. The folder is relative to where the command runs.

```console
sharedgraph callers parseConfig --deep --within src
```

```text
callers of parseConfig within src (graph d52eb9b774, 0 behind)
loadConfig src/config.js:6
2 startServer src/server.js:4 via loadConfig
3 main src/app.js:4 via startServer
= 3 results, tests left out
```

## Run it as a scheduled job

`init --ci github`, `gitlab` or `gitea` commits a job to the store repository that runs
`sync`:

```console
sharedgraph init https://github.com/acme/graphs.git --ci github
```

```text
Already a store: using it for the projects of github.com/acme
Wrote .github/workflows/sharedgraph.yml
For private repositories, set SHAREDGRAPH_READ_TOKEN to a token that can only read them (fine-grained: Contents read) (repository secret)
To sign the graphs, set the repository secret SHAREDGRAPH_SIGNING_KEY to an SSH private key without passphrase
```

| Platform | File written | Schedule |
| --- | --- | --- |
| `github` | `.github/workflows/sharedgraph.yml` | Every six hours, or by hand |
| `gitea` | `.gitea/workflows/sharedgraph.yml` | Every six hours, or by hand |
| `gitlab` | `.gitlab-ci.yml` | Create a pipeline schedule under Build > Pipeline schedules |

The job installs Node.js, the engines the store names and the version of Sharedgraph that wrote
it. It builds nothing when no branch moved. Run `init --ci` again after you change an engine or
update Sharedgraph: it replaces its own file, and leaves a file it did not write alone. GitHub
only accepts a workflow from a token with the `workflow` scope.

The job holds no token, only the names of the variables that do:

| Variable | What it is | Where to set it |
| --- | --- | --- |
| `SHAREDGRAPH_READ_TOKEN` | Reads the private projects | Repository secret or CI/CD variable |
| `SHAREDGRAPH_STORE_TOKEN` | Writes to the store (GitLab only) | CI/CD variable |
| `SHAREDGRAPH_SIGNING_KEY` | Signs the graphs, when set | Repository secret, or CI/CD variable of type File |

GitHub and Gitea write to the store with the token of the run. Give `SHAREDGRAPH_READ_TOKEN` a
token that can only read the contents of the private projects, such as a fine-grained personal
access token. On GitHub you can use a GitHub App instead: give it read access to contents,
install it on the projects, and create its installation token in a step of the workflow, as
`actions/create-github-app-token` does.

Both tokens are only offered to the server that holds the store, so projects on other servers
must be public. Projects listed with an SSH address on that server are read over HTTPS.
