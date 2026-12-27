---
title: Compartir con tu equipo
description: Publica un grafo en un repositorio de datos para que otras personas y sus agentes lo descarguen.
---

# Compartir con tu equipo { #share-with-your-team }

Un grafo se comparte mediante un repositorio Git que solo contiene datos. Por
defecto, Sharedgraph busca un repositorio llamado `graphs` bajo el propietario del
proyecto, en el mismo servidor. Consulta
[Repositorio de grafos](../guides/store-repository.md).

## Quien construye { #the-person-who-builds }

Necesitas permiso para hacer push al repositorio de datos.

```console
sharedgraph build
sharedgraph publish
```

```text
Built the graph of da755e16cd: 10 nodes, 17 edges
Published app at da755e16cd
```

`publish` acepta un grafo de la rama que indica el almacén. Un grafo de otra rama
se rechaza:

```text
store.conflict: Not published: the graph is from experiment, and the store lists main.
hint: Build main and publish that, or use --force.
```

`--force` lo publica de todos modos. También publica sobre un grafo igual o más
reciente, que de otro modo `publish` deja en su sitio.

## El resto del equipo { #everyone-else }

```console
sharedgraph pull
sharedgraph status
```

```text
Fetched the graph of da755e16cd
project: github.com/acme/app at da755e16cd
graph: da755e16cd (up to date), built 2026-12-27T16:58:09.173Z
engine: graphify 0.9.134, model none
size: 10 nodes, 17 edges
fetched: 2026-12-27T16:58:16.068Z
store: https://github.com/acme/graphs.git has da755e16cd
```

`pull` comprueba lo que descarga antes de usarlo: el tamaño, los nombres de los
ficheros y el SHA-256 de cada fichero.

## Muchos proyectos en una carpeta { #many-projects-in-one-folder }

`--under` descarga el grafo de cada proyecto clonado bajo una carpeta, hasta seis
niveles:

```console
sharedgraph pull --under ~/code
```

```text
current github.com/acme/app da755e16cd
3 projects: 0 updated, 1 up to date, 2 without a graph, 0 failed
```

## Un grafo que construiste tú { #a-graph-you-built-yourself }

`pull` conserva el grafo construido en este equipo cuando el publicado no es más
reciente:

```text
Already current: the graph built here of da755e16cd is not older than the published one
```

## Cuando dos personas publican a la vez { #when-two-people-publish-at-once }

El push indica qué revisión espera sustituir. Si otra persona publicó entretanto,
Git lo rechaza. Sharedgraph vuelve a leer el almacén y publica solo si el grafo que
hay no es igual ni más reciente. Informa de `store.conflict` si el almacén no deja
de cambiar.
