---
title: Compartir con tu equipo
description: Publica un grafo en un repositorio de datos para que otras personas y sus agentes lo descarguen.
---

# Compartir con tu equipo { #share-with-your-team }

Un grafo se comparte mediante un repositorio Git que solo contiene datos. Por defecto,
Sharedgraph busca un repositorio llamado `graphs` bajo el propietario del proyecto, en el
mismo servidor. Consulta [Repositorio de grafos](../guides/store-repository.md).

## Quien construye { #the-person-who-builds }

Necesitas permiso para hacer push al repositorio de datos.

```console
sharedgraph build
sharedgraph publish
```

```text
Built the graph of 728eb864a9: 10 nodes, 17 edges
Published app at 728eb864a9
```

`publish` admite un grafo de la rama que lista el almacén. Un grafo de otra rama se rechaza:

```text
store.conflict: Not published: the graph is from experiment, and the store lists main.
hint: Build main and publish that, or use --force.
```

`--force` lo publica de todos modos. También publica sobre un grafo igual o más nuevo, que
`publish` deja como está en los demás casos.

Para publicar sin construir a mano, consulta
[Mantener los grafos al día](../guides/keep-graphs-up-to-date.md).

## Todos los demás { #everyone-else }

```console
sharedgraph pull
sharedgraph status
```

```text
Fetched the graph of 728eb864a9
project: github.com/acme/app at 728eb864a9
graph: 728eb864a9 (up to date), built 2026-12-28T09:08:08.520Z
engine: graphify 0.9.137, model none
size: 10 nodes, 17 edges
fetched: 2026-12-28T09:08:48.625Z
store: https://github.com/acme/graphs.git has 728eb864a9
```

`pull` comprueba lo que descarga antes de usarlo: el tamaño, los nombres de los ficheros y el
SHA-256 de cada uno.

## Muchos proyectos en una carpeta { #many-projects-in-one-folder }

`--under` descarga el grafo de cada proyecto clonado dentro de una carpeta:

```console
sharedgraph pull --under ~/code
```

```text
updated github.com/acme/app 728eb864a9
updated github.com/acme/core 5caa9d3f3a
updated github.com/acme/shop 80e1229e01
4 projects: 3 updated, 0 up to date, 1 without a graph, 0 failed
```

## Un grafo que has construido tú { #a-graph-you-built-yourself }

`pull` conserva el grafo construido en este equipo cuando el publicado no es más nuevo:

```text
Already current: the graph built here of d52eb9b774 is not older than the published one
```

## Cuando dos personas publican a la vez { #when-two-people-publish-at-once }

El push indica qué revisión espera sustituir. Si otra persona ha publicado entretanto, Git lo
rechaza. Sharedgraph vuelve a leer el almacén y solo publica si el grafo que hay no es igual ni
más nuevo. Informa de `store.conflict` si el almacén sigue cambiando.
