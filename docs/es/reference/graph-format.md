---
title: Formato del grafo
description: Los ficheros de un grafo publicado y los campos de sus metadatos.
---

# Formato del grafo { #graph-format }

Un grafo publicado tiene tres ficheros.

| Fichero | Contenido |
| --- | --- |
| `graph.json.gz` | El grafo, comprimido |
| `meta.json` | Qué es el grafo y cómo comprobarlo |
| `report.md` | Un informe sobre el grafo |

## `meta.json` { #metajson }

| Campo | Contenido |
| --- | --- |
| `formatVersion` | `1` |
| `project` | `host`, `owner`, `name` y `key` del proyecto |
| `branch` | Rama construida |
| `commit` | Commit construido |
| `committedAt` | Cuándo se hizo ese commit |
| `builtAt` | Cuándo se construyó |
| `engine` | `id` y `version` del motor |
| `model` | Ajuste de modelo usado al construir |
| `files` | `path`, `bytes` y `sha256` de cada fichero |
| `counts` | Número de `nodes` y `edges` |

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

La carpeta `schemas` del [repositorio](https://github.com/hector-ae21/ai_sharedgraph) contiene su
JSON Schema. `report.md` se omite cuando el motor no lo produce o es demasiado grande.

## Comprobaciones al descargar { #checks-on-download }

Un grafo solo se usa si sus ficheros están dentro de los
[límites de tamaño](../guides/store-repository.md#how-it-is-read), no contiene enlaces
simbólicos ni ficheros inesperados y cada fichero coincide con `meta.json`.
