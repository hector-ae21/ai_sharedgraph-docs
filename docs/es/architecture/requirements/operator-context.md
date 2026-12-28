---
title: Contexto del operador
description: Los estados entre un comando instalado y una respuesta, y el caso de uso que lleva de uno al siguiente.
---

# Contexto del operador

Un estado es aquello con lo que una persona puede contar cuando termina un comando.
Sharedgraph no guarda estos nombres.

<div class="site-diagram" role="region" aria-label="Diagrama UML de estados del contexto del operador desplazable" tabindex="0" markdown>

![Estados desde un comando instalado hasta una respuesta, pasando por un almacén, un proyecto listado, un grafo publicado y una copia](../../../assets/diagrams/operator-context.svg){ width="955" height="609" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/operator-context.puml)

## Estados { #states }

| Estado | Qué se cumple |
| --- | --- |
| `COMMAND_INSTALLED` | Se puede ejecutar `sharedgraph` |
| `AGENTS_READY` | Al menos un agente tiene el plugin o el servidor MCP |
| `SESSION_INFORMED` | Se le ha dicho al agente qué grafo existe |
| `STORE_READY` | Un repositorio contiene `sharedgraph.yml`, y `config.yml` dice a qué propietario sirve |
| `PROJECT_LISTED` | El almacén nombra el proyecto, su dirección y su rama |
| `GRAPH_BUILT` | Este equipo tiene un grafo construido en él |
| `GRAPH_PUBLISHED` | El almacén contiene un grafo del proyecto |
| `STORE_VERIFIED` | Se han comprobado los grafos del almacén y ninguno tiene un problema |
| `GRAPH_HELD` | Este equipo tiene un grafo descargado y comprobado |
| `ANSWER_GIVEN` | Se ha respondido a una pregunta |

## Notas { #notes }

- `GRAPH_BUILT` no necesita un almacén. `build` funciona en cualquier clon con un remoto
  `origin`, y usa entonces los ajustes por defecto.
- Una pregunta puede empezar en `GRAPH_PUBLISHED`. Cuando el equipo no tiene copia, se
  descarga primero.
- Un estado puede terminar solo. Un commit nuevo deja un grafo desactualizado, y
  `status` lo dice con el código de salida 3.
