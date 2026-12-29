---
title: Cómo funciona
description: Cómo se construye un grafo, se comparte en un repositorio Git y se usa para responder preguntas sobre el código.
---

# Cómo funciona { #how-it-works }

Un grafo de código registra las funciones y los tipos de un proyecto y cuál llama a cuál.
Sharedgraph lo construye una vez, lo guarda en Git y permite que cualquiera que pueda leer ese
repositorio le haga preguntas.

## Tres piezas { #three-pieces }

| Pieza | Qué es |
| --- | --- |
| Proyecto | Un repositorio Git con un remoto `origin`. Sharedgraph lo lee y no escribe nada en él |
| Almacén | Un repositorio Git que lista proyectos en `sharedgraph.yml` y guarda el último grafo de cada proyecto, y de cada rama elegida |
| Carpeta de Sharedgraph | `~/.sharedgraph` en cada equipo, con las copias locales, los almacenes y los ajustes |

## Construir { #building }

El [motor](../guides/choose-an-engine.md) lee una exportación limpia de un commit, así que los
ficheros sin confirmar nunca llegan a un grafo. El grafo, un `meta.json` que dice qué es y, con
graphify, un informe se guardan en la carpeta de Sharedgraph. Por defecto no interviene ningún
modelo.

## Compartir { #sharing }

Publicar escanea el grafo en busca de [secretos](../guides/secrets.md), lo firma cuando hay una
clave y sustituye la carpeta de ese grafo en la rama `graphs` del almacén, que es un commit sin
padre. Un almacén guarda el último grafo de cada proyecto y
[rama elegida](../guides/protected-branches.md), sin historial de los anteriores. El acceso al almacén es el
acceso a los grafos.

`publish` comparte lo que construyó un equipo. `sync`, a mano o desde una
[tarea programada](../guides/keep-graphs-up-to-date.md), construye y publica cada proyecto cuya
rama se ha movido.

## Preguntar { #asking }

Una consulta usa la copia local, y la descarga antes si no existe. Une las llamadas del grafo con
una búsqueda de texto en tu copia de trabajo, lo que importa de dos maneras:

- Cada respuesta indica el commit del grafo y cuántos commits lleva de retraso, y los ficheros
  cambiados desde entonces se leen como texto.
- Una llamada que no se puede asignar a una función se lista como `unresolved:` y no se descarta.

Un grafo contiene lo que el motor encuentra en el código. Tiene pocos enlaces entre proyectos,
así que [`impact` con un grupo](../guides/groups-and-impact.md) dice cuáles de sus enlaces están
probados.

## Agentes de programación { #coding-agents }

Un agente hace las mismas preguntas: Claude Code mediante el plugin y su skill, los demás
mediante el [servidor MCP](../guides/coding-agents.md#the-mcp-server). Las herramientas no
cambian nada en un proyecto ni en un almacén.
