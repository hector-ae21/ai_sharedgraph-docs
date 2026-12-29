---
title: Domain model
description: The entities of Sharedgraph 1.x, which file holds each one and the rules between them.
---

# Domain model

<div class="site-diagram" role="region" aria-label="Scrollable UML class diagram" tabindex="0" markdown>

![A store configuration has projects and groups; each project has a stored graph for each selected branch, whose metadata a local copy also holds](../../../assets/diagrams/domain-model.svg){ width="483" height="938" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/domain-model.puml)

## Where each entity lives

| Entity | Kept in |
| --- | --- |
| `StoreConfig`, `ProjectEntry`, `Group` | [`sharedgraph.yml`](../../reference/configuration.md#sharedgraph-yml), on `main` of the store |
| `StoredGraph` | A folder of the branch `graphs` of the store, or the branch `graph/<name>` |
| `GraphMeta`, `GraphFile` | [`meta.json`](../../reference/graph-format.md#metajson), next to the graph |
| `LocalCopy` | A pointer in the home folder, next to the copies of the project |
| `UserConfig` | [`config.yml`](../../reference/configuration.md#config-yml), in the home folder |
| `ProjectId` | Nowhere. It is worked out from an address each time |

## Rules

- A store has at most one graph for each project and branch. Publishing replaces it. A store
  without `layout` has one for each project.
- A graph is of one commit. `commit` is the commit of the project, and `revision` the
  tree of its folder in the store, or the commit of its branch.
- `meta.json` names every other file with its size and checksum. That is why signing one
  file signs them all.
- The name of a project inside a store can differ from the name of its repository. What
  identifies it is the key.
- A copy with `builtIn` was built here. It needs no signature.
- A group only names projects that the store lists.

The types are in
[`src/types/config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/types/config.ts),
[`src/types/graph.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/types/graph.ts),
[`src/types/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/types/store.ts)
and
[`src/types/project.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/types/project.ts).
