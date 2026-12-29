---
title: Move a store to one branch
description: Move a store made by 1.0 to one branch with a folder for each graph, without building or signing again.
---

# Move a store to one branch

A store made by Sharedgraph 1.0 keeps a branch `graph/<project>` for each graph, and 1.1 keeps
working with it. New stores keep every graph in one branch, `graphs`. Moving an old store is
optional. You need it to keep [a graph for each protected branch](protected-branches.md).

## Before you start

- Install 1.2.0 on every computer that uses the store. 1.0.x cannot use a moved store. It fails
  like this:

    ```text
    config.invalid: sharedgraph.yml: unknown key "layout"; expected version, defaults, projects, signatures, allow, groups
    hint: Fix the file and run the command again.
    ```

- You need permission to push to the store, including to delete its `graph/*` branches.

## Move it

1. See what would change.

    ```console
    sharedgraph migrate https://github.com/acme/graphs.git --dry-run
    ```

    ```text
    would copy api main to api/@main
    would copy app main to app/@main
    would copy core main to core/@main
    would copy shop main to shop/@main
    would copy web main to web/@main
    would set layout: folders in sharedgraph.yml
    would delete graph/api
    would delete graph/app
    would delete graph/core
    would delete graph/shop
    would delete graph/web
    5 graphs to copy, 5 branches to delete
    A scheduled job written by an older version has to be written again:
      sharedgraph init https://github.com/acme/graphs.git --ci <platform>
    ```

2. Move it. The command asks nothing.

    ```console
    sharedgraph migrate https://github.com/acme/graphs.git
    ```

    The graphs are copied as they are, without building or signing them again. A branch is
    deleted only after its copy has the same files. A graph that someone publishes while the
    command runs is not lost: the command reads the branches again before it deletes them. A
    branch that cannot be read stays, and the command says why.

3. Write the scheduled job again, if the store has one, so that it installs 1.2.0:

    ```console
    sharedgraph init https://github.com/acme/graphs.git --ci github
    ```

## Options

| Option | Effect |
| --- | --- |
| `--branches protected` | Also keep a graph of every protected branch |
| `--keep-branches` | Leave the `graph/*` branches in the store |
| `--dry-run` | Show what would change and change nothing |

## If it stops

Run it again. It copies only what is still missing, and on a store that is already moved it
changes nothing. Copies that computers hold keep working.
