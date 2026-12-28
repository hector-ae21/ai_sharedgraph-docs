---
title: Static page of a store
description: Write a web page of the projects, groups and graphs of a store and host it where you choose.
---

# Static page of a store

`site` writes a web page of a store: its projects, with their state, commit, build date and
size, its groups, and for each graph an overview, a search and the neighbors of each symbol.

## Write the page

1. Name a folder that is new, empty or holds an earlier page.

    ```console
    sharedgraph site --out ~/graphs-page
    ```

    ```text
    note: the page holds the names of projects, branches, files and symbols, how they relate, the repository addresses and commits. It holds no source code. Anyone who can open the page can read all of it. Sharedgraph cannot tell whether the store is private: check who can open the page before you share or publish it.
    published app d52eb9b774: 12 nodes, 18 edges
    published core 5caa9d3f3a: 8 nodes, 6 edges
    published shop 80e1229e01: 12 nodes, 11 edges
    3 projects: 3 published, 0 without a graph, 0 unreadable
    Wrote ~/graphs-page
    Open ~/graphs-page/index.html in a browser
    ```

2. Open `index.html` in a browser, or serve the folder from a web server at any path.

Run it from a project of the store, or name the store with `--store <url>`. `--project` includes
only the projects you name, and may be repeated.

The folder holds `index.html`, `assets` and `data`. The page loads nothing from other servers.
Without `--out` the folder is `sharedgraph-site` in the current folder, and the command stops if
that is inside a Git working tree: it only writes in a project when you name a folder there.
Only the files of the page are replaced or removed, so other files there stay.

## Who can read it

!!! warning
    Anyone who can open the page can read the names it holds: projects, branches, files and
    symbols, how they relate, repository addresses and commits. It holds no source code, and the
    comments that graphify keeps in a graph are left out. The page asks search engines not to
    index it, which does not limit who can open it.

Graphs are read with the same checks and [signature policy](signatures.md) as `pull`. A project
whose graph cannot be read is listed as such, and the command then exits with 1.

To publish the page, copy the folder to any static web hosting you control. With GitHub Pages,
check who will be able to see the site before you publish it: a site built from a private
repository may be public.
