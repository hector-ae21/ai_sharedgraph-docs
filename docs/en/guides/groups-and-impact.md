---
title: Groups and impact
description: See who is affected by changing a function or a type, also in the other projects of a group.
---

# Groups and impact

`impact` shows who is affected by changing a function or a type: every caller, nearest first,
with those in tests listed apart. It follows five steps (`--depth`) and prints at most 30
entries of each list (`--limit`), saying how many it left out.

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

## Group the projects that work together

1. Name a group of projects that the store lists. The group is made when it is new.

    ```console
    sharedgraph group add web core shop
    sharedgraph group list
    ```

    ```text
    Added core, shop to the group web
    web: core, shop
    ```

2. Fetch the graphs of the other projects if this computer holds old copies: `pull` in each,
   or `pull --under <folder>`. A held copy is used as it is.
3. Ask with `--group` from one project of the group. Here the class `Price` of the library
   `core` is extended by `shop`:

    ```console
    sharedgraph impact Price --group web
    ```

    ```text
    impact of Price (graph 1ab6cc7437, 0 behind)
    group web
    proven links:
    1 shop: Receipt.php src/Receipt.php:5 imports Price
    1 shop: Receipt src/Receipt.php:7 inherits Price
    shop: graph 6823f190f0
    A graph holds few links between projects: search them before relying on this.
    = 0 callers within 5 steps, 0 in tests
    ```

`sharedgraph group remove web shop` takes a project out of a group, and
`sharedgraph group remove web` deletes the group.

The graphs of the other projects are fetched as the one of your project is, under the same
[signature policy](signatures.md). A project whose graph is missing or refused is named and the
rest goes on. `--within` only limits the callers in your own project.

## What an answer with groups can say

!!! warning
    Graphs hold little about links between projects, so an answer with none does not mean that
    nothing is affected. graphify records no call into another package: the call of
    `Money::format` from `shop` below is in its code, and the graph does not show it.

```console
sharedgraph impact Money::format --group web
```

```text
impact of Money::format (graph 1ab6cc7437, 0 behind)
1 Price.label src/Price.php:9
group web
proven links: none found in the graphs.
shop: graph 6823f190f0
A graph holds few links between projects: search them before relying on this.
= 1 caller within 5 steps, 0 in tests
```

| Kind | Meaning |
| --- | --- |
| Proven links | The other graph writes the full name of what it uses: PHP classes under a PSR-4 prefix of your project (`use`, `extends`, `implements`, parameter types), Java classes (`import`, `extends`) and Rust `use` paths of your crates. Such a use is followed to its callers in that project. It shows that the name is used there, not that it is called |
| Name only | Something there uses a name the other project does not define, and the graph does not say where it is from. These are listed apart and not followed |
| Imports | Files that import a package of yours, without the names they use. This is all a graph records for JavaScript and TypeScript, and for Python and Go only imports of the root package are counted |

Package names come from `package.json`, `composer.json`, `pyproject.toml`, `Cargo.toml` and
`go.mod` when the graph is built. Run `sync --full` to add them to graphs published before
0.5.0.
