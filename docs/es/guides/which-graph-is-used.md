---
title: Qué grafo se usa
description: Cómo identifica Sharedgraph un proyecto, encuentra su almacén y dice lo actualizado que está un grafo.
---

# Qué grafo se usa { #which-graph-is-used }

## El proyecto { #the-project }

Sharedgraph lee la identidad del proyecto del remoto `origin`. Admite direcciones `https`, `ssh`
y `git@host:path`, también con grupos anidados. Las credenciales de la dirección se descartan y
nunca se imprimen.

La identidad se escribe como `host/owner/.../name` en minúsculas. Dos clones del mismo
repositorio la comparten.

## El almacén { #the-store }

1. La entrada de tu `config.yml` para el propietario del proyecto o un grupo superior.
2. Si no, el repositorio `graphs` del propietario en el mismo servidor. Con grupos anidados,
   Sharedgraph mira primero en el subgrupo y después sube hasta el grupo principal. Usa antes
   SSH cuando el remoto del proyecto usa SSH, y después HTTPS.

No encontrar un almacén es una respuesta normal. Un repositorio no encontrado se recuerda un
día, y uno que negó el acceso, una hora.

## El grafo { #the-graph }

Un grafo que construyes es al momento la copia de este equipo, y `status` la marca como
`built here`. `pull` la conserva mientras el commit publicado esté en su historial. La sustituye si
el grafo publicado es más nuevo, si los historiales son distintos o si el clon no puede saberlo.

## Lo actualizado que está { #how-current-it-is }

Cada consulta dice de qué commit viene el grafo y cuántos commits lleva de retraso. Los ficheros
que han cambiado desde ese commit se leen solo como texto.

```console
sharedgraph callers parseConfig
```

```text
callers of parseConfig (graph 728eb864a9, 1 behind, changed files read as text: 1)
loadConfig src/config.js:6
= 1 result, tests left out
```

```console
sharedgraph status
```

```text
project: github.com/acme/app at d52eb9b774
graph: 728eb864a9 (1 commit behind), built 2026-12-28T09:08:08.520Z
engine: graphify 0.9.137, model none
size: 10 nodes, 17 edges
built here
store: https://github.com/acme/graphs.git has 728eb864a9
```

`status` termina con 3 cuando el grafo está desactualizado o falta. Sin grafo, sugiere un paso
siguiente: `init`, `add`, `build`, `pull` o `doctor`. Con un `config.yml` no válido dice que no
puede leer el almacén, y `doctor` da el motivo.

## Llamadas sobre valores { #calls-on-values }

Una llamada sobre un valor cuyo tipo declarado viene de un paquete externo se deja fuera de la
respuesta. Una llamada que no se puede distinguir se lista como `unresolved:`.

## Otra carpeta { #another-folder }

`-C <folder>` ejecuta cualquier comando como si empezara en esa carpeta:

```console
sharedgraph -C ~/code/app callers parseConfig
```
