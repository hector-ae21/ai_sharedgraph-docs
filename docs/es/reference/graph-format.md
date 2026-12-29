---
title: Formato del grafo
description: Los ficheros de un grafo publicado, los campos de sus metadatos y la forma del grafo.
---

# Formato del grafo { #graph-format }

Un grafo publicado es una carpeta de la rama `graphs` de un almacén, una por proyecto y rama. En
un almacén sin `layout`, es la rama `graph/<project>`. Consulta la
[estructura de un almacén](../guides/store-repository.md#layout).

| Fichero | Contenido |
| --- | --- |
| `graph.json.gz` | El grafo, comprimido |
| `meta.json` | Qué es el grafo y cómo comprobarlo |
| `report.md` | Un informe del grafo, cuando el motor lo produce |
| `meta.json.sig` | La [firma](../guides/signatures.md) de `meta.json`, cuando está firmado |

## meta.json { #metajson }

| Campo | Contenido |
| --- | --- |
| `formatVersion` | `1` |
| `project` | `host`, `owner`, `name` y `key` del proyecto |
| `branch` | Rama construida |
| `commit` | Commit construido |
| `committedAt` | Cuándo se hizo ese commit |
| `builtAt` | Cuándo se construyó |
| `engine` | `id` y `version` del motor |
| `model` | `none`, `local`, `gemini` o `claude` |
| `files` | `path`, `bytes` y `sha256` de cada fichero |
| `packages` | Opcional. Nombres de paquete que declara el proyecto, para [`impact --group`](../guides/groups-and-impact.md) |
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
  "commit": "728eb864a901af7bba2fcd04f27b3c9a8678f2f9",
  "committedAt": "2026-12-27T10:00:00+01:00",
  "builtAt": "2026-12-28T09:08:08.520Z",
  "engine": {
    "id": "graphify",
    "version": "0.9.137"
  },
  "model": "none",
  "files": [
    {
      "path": "graph.json.gz",
      "bytes": 711,
      "sha256": "fda28f76c3a1379071db8a09695136e22f589f86ce5942aee43ecf71bdd990b6"
    },
    {
      "path": "report.md",
      "bytes": 1553,
      "sha256": "64a7ee85de5aeabee54890a228f04ff806ce2537fb6284910c796ae59e3b2018"
    }
  ],
  "counts": {
    "nodes": 10,
    "edges": 17
  }
}
```

La carpeta [schemas](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.1.0/schemas) contiene
un JSON Schema. Un grafo con un `formatVersion` mayor se rechaza con `graph.version`, y `publish`
y `sync` no escriben sobre él.

## graph.json { #graphjson }

Un objeto JSON con `nodes` y `links` (también se lee `edges`).

| Campo de nodo | Contenido |
| --- | --- |
| `id` | Texto único |
| `label` | `name()` para una función, `.name()` para un método, el nombre para un tipo, el nombre del fichero para un fichero |
| `source_file` | En las definiciones, la ruta relativa a las fuentes, con `/` |
| `source_location` | En las definiciones, `L` y la línea, empezando en 1 |

| Campo de arista | Contenido |
| --- | --- |
| `source`, `target` | Ids de nodos |
| `relation` | `calls`, `indirect_call`, `method`, `inherits`, `extends`, `implements`, `imports`, `imports_from` o `references` |
| `source_file`, `source_location` | En las llamadas, dónde está escrita |

Las demás propiedades de nodos y aristas dependen del motor y no son estables. Consulta
[Adding an engine](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.1.0/docs/adding-an-engine.md).

## Comprobaciones al descargar { #checks-on-download }

Un grafo solo se usa si sus ficheros están dentro de los
[límites de tamaño](../guides/store-repository.md#how-it-is-read), no contiene enlaces simbólicos
ni ficheros inesperados y cada fichero coincide con `meta.json`.
