---
title: Modelo de dominio
description: Las entidades de Sharedgraph 1.x, qué fichero contiene cada una y las reglas entre ellas.
---

# Modelo de dominio

<div class="site-diagram" role="region" aria-label="Diagrama UML de clases desplazable" tabindex="0" markdown>

![La configuración de un almacén tiene proyectos y grupos; cada proyecto tiene un grafo por cada rama elegida, cuyos metadatos tiene también una copia local](../../../assets/diagrams/domain-model.svg){ width="483" height="938" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/domain-model.puml)

## Dónde está cada entidad { #where-each-entity-lives }

| Entidad | Se guarda en |
| --- | --- |
| `StoreConfig`, `ProjectEntry`, `Group` | [`sharedgraph.yml`](../../reference/configuration.md#sharedgraph-yml), en `main` del almacén |
| `StoredGraph` | Una carpeta de la rama `graphs` del almacén, o la rama `graph/<name>` |
| `GraphMeta`, `GraphFile` | [`meta.json`](../../reference/graph-format.md#metajson), junto al grafo |
| `LocalCopy` | Un puntero en la carpeta de Sharedgraph, junto a las copias del proyecto |
| `UserConfig` | [`config.yml`](../../reference/configuration.md#config-yml), en la carpeta de Sharedgraph |
| `ProjectId` | En ningún sitio. Se calcula cada vez a partir de una dirección |

## Reglas { #rules }

- Un almacén tiene como mucho un grafo por proyecto y rama. Publicar lo sustituye. Un almacén sin
  `layout` tiene uno por proyecto.
- Un grafo es de un commit. `commit` es el commit del proyecto, y `revision` el árbol
  de su carpeta en el almacén, o el commit de su rama. No es el commit del proyecto.
- `meta.json` nombra los demás ficheros con su tamaño y su suma de comprobación. Por eso
  firmar un fichero los firma todos.
- El nombre de un proyecto dentro de un almacén puede ser distinto del de su
  repositorio. Lo que lo identifica es la clave.
- Una copia con `builtIn` se construyó aquí. No necesita firma.
- Un grupo solo nombra proyectos que el almacén lista.

Los tipos están en
[`src/types/config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/types/config.ts),
[`src/types/graph.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/types/graph.ts),
[`src/types/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/types/store.ts)
y
[`src/types/project.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/types/project.ts).
