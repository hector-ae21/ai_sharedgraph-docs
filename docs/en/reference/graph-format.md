---
title: Graph format
description: The files of a published graph and the fields of its metadata.
---

# Graph format

A published graph has three files.

| File | Content |
| --- | --- |
| `graph.json.gz` | The graph, compressed |
| `meta.json` | What the graph is and how to check it |
| `report.md` | A report about the graph |

## `meta.json`

| Field | Content |
| --- | --- |
| `formatVersion` | `1` |
| `project` | `host`, `owner`, `name` and `key` of the project |
| `branch` | Branch that was built |
| `commit` | Commit that was built |
| `committedAt` | When that commit was made |
| `builtAt` | When it was built |
| `engine` | `id` and `version` of the engine |
| `model` | Model setting used to build |
| `files` | `path`, `bytes` and `sha256` of each file |
| `counts` | Number of `nodes` and `edges` |

```json
{
  "formatVersion": 1,
  "project": {
    "host": "github.com",
    "owner": "acme",
    "name": "app",
    "key": "github.com/acme/app"
  },
  "branch": "main",
  "commit": "da755e16cd98f909d81971c5a9feb3a19de245eb",
  "committedAt": "2026-12-27T17:19:46+01:00",
  "builtAt": "2026-12-27T16:58:09.173Z",
  "engine": {
    "id": "graphify",
    "version": "0.9.134"
  },
  "model": "none",
  "files": [
    {
      "path": "graph.json.gz",
      "bytes": 710,
      "sha256": "79440195b9ed149a53ec44fef087bd831633d4c8b4affb7f5b3f64cf94eb6603"
    },
    {
      "path": "report.md",
      "bytes": 1553,
      "sha256": "af17748c7571afa30e385a91b978fe55ffc58c1eaa0f2e02d6f035b6f3bcd5e0"
    }
  ],
  "counts": {
    "nodes": 10,
    "edges": 17
  }
}
```

The `schemas` folder of the [repository](https://github.com/hector-ae21/ai_sharedgraph) holds a
JSON Schema of it. `report.md` is left out when the engine produces none or it is too large.

## Checks on download

A graph is used only if its files are within the [size limits](../guides/store-repository.md#how-it-is-read),
it holds no symbolic link and no unexpected file, and every file matches
`meta.json`.
