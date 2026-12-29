---
title: Visión
description: El problema que resuelve Sharedgraph 1.x, sus funciones, lo que deja fuera y las restricciones que acepta.
---

# Visión

## Problema { #problem }

| Pregunta | Respuesta |
| --- | --- |
| El problema de | volver a construir el grafo de código de un proyecto en cada equipo |
| afecta a | quienes desarrollan, sus agentes de programación y quien mantiene muchos repositorios |
| y su impacto es | el mismo trabajo repetido, y respuestas que nadie puede comparar porque cada grafo es de otro commit |
| Una buena solución | construye el grafo una vez, dice de qué commit es, lo comparte donde ya está el código y nunca toca el proyecto |

## Posición { #position }

Sharedgraph es una línea de comandos para personas y agentes que necesitan saber quién
llama a qué. No extrae el grafo por sí mismo: lo hace un
[motor](../../guides/choose-an-engine.md) aparte. Lo que añade es la construcción
limpia, el almacén, las comprobaciones y respuestas que unen el grafo con los ficheros
que tienes ahora.

Cuánto vale un grafo para un agente, y dónde no ayuda, está en las
[mediciones](../../measurements/index.md).

## Funciones { #features }

| ID | Función | Casos de uso |
| --- | --- | --- |
| F-01 | Instalarse en los agentes de programación de un equipo y volver a quitarse | [UC-01](use-cases/install-agents.md) |
| F-02 | Guardar los grafos en un repositorio Git normal que lista los proyectos | [UC-02](use-cases/create-store.md), [UC-03](use-cases/list-projects.md) |
| F-03 | Construir el grafo de un commit sin tocar el proyecto | [UC-04](use-cases/build-graph.md) |
| F-04 | Publicar sin sustituir un grafo más nuevo | [UC-05](use-cases/publish-graph.md) |
| F-05 | Mantener al día todos los grafos de un almacén desde una sola tarea programada | [UC-06](use-cases/sync-store.md) |
| F-06 | Descargar un grafo y comprobarlo antes de usarlo | [UC-07](use-cases/pull-graph.md) |
| F-07 | Responder quién llama a una función, a qué llama y cómo llega una a otra | [UC-08](use-cases/query-code.md) |
| F-08 | Mostrar a quién afecta un cambio, también en otros proyectos de un grupo | [UC-09](use-cases/analyze-impact.md) |
| F-09 | Dejar los secretos fuera de un almacén y comprobar las firmas | [UC-05](use-cases/publish-graph.md), [UC-07](use-cases/pull-graph.md), [UC-10](use-cases/verify-store.md) |
| F-10 | Dar las mismas respuestas a los agentes, con un hook de sesión y por MCP | [UC-11](use-cases/start-session.md), [UC-12](use-cases/serve-tools.md) |

## Lo que queda fuera { #what-is-left-out }

- Extraer el grafo. Lo hace un motor, detrás de
  [un solo contrato](../decisions/adr-013-a-contract-for-engines.md).
- Un servidor. El almacén es un repositorio Git, y sus reglas de acceso son las del
  servidor Git.
- Un historial de grafos. Un almacén guarda el último grafo de cada proyecto.
- Entender el significado del código. Sharedgraph conoce nombres, ficheros y llamadas.
- Decidir quién puede escribir en un almacén. Eso es cosa del servidor Git.

## Restricciones { #constraints }

- Git 2.38 o posterior, y Node.js 24 o posterior para el paquete de npm. Consulta
  [compatibilidad](../../reference/compatibility.md).
- Un motor, solo donde se construyen grafos.
- Una sola dependencia en ejecución, `yaml`. Consulta
  [`package.json`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/package.json).
- Sin telemetría.
