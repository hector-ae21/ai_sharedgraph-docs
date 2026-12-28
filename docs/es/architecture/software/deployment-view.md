---
title: Vista de despliegue
description: Dónde se ejecuta Sharedgraph 1.x, qué necesita cada lugar y cómo llega al almacén.
---

# Vista de despliegue

<div class="site-diagram" role="region" aria-label="Diagrama UML de despliegue desplazable" tabindex="0" markdown>

![El paquete de npm se instala en un equipo y en el runner de la tarea programada; los dos llegan al almacén del servidor Git](../../../assets/diagrams/deployment-view.svg){ width="919" height="521" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/deployment-view.puml)

## Lugares { #places }

| Lugar | Necesita | Llega al almacén con |
| --- | --- | --- |
| Equipo que pregunta | Node.js y Git | El inicio de sesión de Git del usuario, por SSH o HTTPS |
| Equipo que construye | Lo mismo, y un [motor](../../guides/choose-an-engine.md) | Lo mismo |
| Runner de la tarea programada | Una imagen de Linux con Git; la tarea instala el resto | Un token, por HTTPS |
| Servidor Git | GitHub, GitLab, Gitea u otro servidor al que Git pueda hacer push | No se aplica |

OpenSSH solo hace falta donde se firman grafos o se comprueban firmas. Las versiones
están en [compatibilidad](../../reference/compatibility.md#supported-versions).

## Sistemas { #systems }

Las pruebas se ejecutan en Linux, Windows y macOS. `codebase-memory-mcp` solo se ha
probado en Linux x86_64.

## Permisos { #permissions }

| Quién | En el almacén | En los proyectos |
| --- | --- | --- |
| Quien pregunta | Lectura | Un clon |
| Quien publica | Escritura | Un clon |
| Tarea programada | Escritura | Lectura |

Sharedgraph no tiene cuentas propias. Una persona ve un grafo cuando el servidor Git le
deja leer el almacén. Un almacén muestra nombres de ficheros y funciones a todos los que
pueden leerlo, también cuando no pueden leer el proyecto. Consulta
[LIM-05](../verification/risks-and-limits.md#limits).
