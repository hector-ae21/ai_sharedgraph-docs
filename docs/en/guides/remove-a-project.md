---
title: Remove a project or a graph
description: Take a project off a store, delete its graph, and remove the copies of this computer.
---

# Remove a project or a graph

You need permission to push to the store. Run the command from a project of the store.

## Take a project off the store

1. See what would be removed.

    ```console
    sharedgraph remove shop --dry-run
    ```

    ```text
    Would remove shop from the list
    Would delete the graph of shop (main)
    ```

2. Run `sharedgraph remove shop`. The project leaves the list and its groups, a group left empty
   is dropped, and its graphs are deleted: the folder of each branch in `graphs`, or the branch
   `graph/shop` in a store without `layout`.

`--keep-graph` takes the project off the list and leaves the published graph in the store:

```console
sharedgraph remove shop --keep-graph --dry-run
```

```text
Would remove shop from the list
The graph of shop stays in the store
```

## Delete the graph of one branch

`remove <project> --branch <name>` deletes that graph and keeps the project listed. The next
`sync` publishes it again while the store selects the branch.

## Remove copies and settings from this computer

`remove` changes the store. The copies that other computers hold stay there. To delete what this
computer holds, delete the Sharedgraph home folder, `~/.sharedgraph` or `SHAREDGRAPH_HOME`,
after `sharedgraph uninstall`.
