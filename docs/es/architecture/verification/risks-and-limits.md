---
title: Riesgos y límites
description: Lo que aún puede salir mal con un uso cuidadoso de Sharedgraph 1.x, qué lo reduce y qué no hace.
---

# Riesgos y límites

## Riesgos { #risks }

| ID | Riesgo | Qué lo reduce | Qué te queda a ti |
| --- | --- | --- | --- |
| RSK-01 | Se toma una respuesta sin llamadas como prueba de que no las hay | Se listan las llamadas sin resolver, y se dice lo que se recortó | Busca en el texto antes de eliminar algo |
| RSK-02 | Responde un grafo viejo | Cada respuesta dice cuántos commits lleva de retraso, y los ficheros cambiados se leen como texto | Mira ese número, o usa `status` en un script |
| RSK-03 | Alguien con acceso al almacén publica un grafo falso | Las firmas, con firmantes que solo eliges tú | Pon la política `require`, y limita quién puede hacer push |
| RSK-04 | Un secreto sin una forma conocida acaba en un almacén | El escaneo mira también los nombres y lo aleatorio que es un valor | Deja los secretos fuera del código. Da al almacén los mismos lectores que al código |
| RSK-05 | Un lugar permitido recibe después un secreto real | La entrada de `allow` es un commit que se puede revisar | Vuelve a mirar la lista de vez en cuando |
| RSK-06 | Un motor se actualiza y encuentra otras llamadas | Solo se aceptan versiones que se probaron | Ejecuta `sync --full` tras un cambio de motor |
| RSK-07 | Una página de `site` se publica para más personas que el almacén | El comando dice cada vez quién puede leer los nombres | Decide dónde pones la carpeta |
| RSK-08 | Un agente sigue un texto que viene de un grafo | El texto se limpia y se acota, y el hook de sesión no imprime nada de él | Pregunta por almacenes en los que confías, y exige firmas |

## Límites { #limits }

| ID | Límite | Efecto |
| --- | --- | --- |
| LIM-01 | Un almacén guarda solo el último grafo de cada proyecto y rama | Uno anterior hay que construirlo otra vez. Consulta [ADR-004](../decisions/adr-004-one-commit-without-history-per-graph.md) |
| LIM-02 | Cada construcción lee el commit entero | Un proyecto grande lleva tiempo, también tras un cambio pequeño. Consulta [ADR-005](../decisions/adr-005-always-a-full-build.md) |
| LIM-03 | Sharedgraph lee nombres, importaciones y tipos declarados, y no ejecuta ni compila el código | Las llamadas por reflexión, de código generado o sobre un valor de tipo desconocido pueden faltar o quedar sin resolver |
| LIM-04 | Los grafos contienen poco sobre otros proyectos | `impact --group` prueba usos en pocos lenguajes. Consulta la [guía](../../guides/groups-and-impact.md) |
| LIM-05 | El acceso es a todo el almacén | Quien lee el almacén lee los nombres de todos sus proyectos. Usa varios almacenes para separarlos |
| LIM-06 | Un grafo firmado más viejo se advierte solo donde antes se aceptó uno más nuevo | Un equipo nuevo no tiene con qué comparar |
| LIM-07 | El hook habla al empezar una sesión | Un grafo que llega después lo usa la siguiente pregunta, y se anuncia en la siguiente sesión |
| LIM-08 | En la tarea programada, un proceso del mismo usuario puede leer su entorno y su fichero de clave | Solo lo evitarían tareas separadas para construir y para publicar. Las dependencias de graphify no se fijan por hash |
| LIM-09 | Las pruebas usan repositorios Git en disco | No cubren el comportamiento de un servidor real, como sus límites para un push |
| LIM-10 | `codebase-memory-mcp` solo se ha probado en Linux x86_64 | En otros sistemas puede fallar |
| LIM-11 | Las vulnerabilidades de Git y de los motores quedan fuera del alcance | Mantenlos al día |
| LIM-12 | Un almacén con carpetas admite 5000 proyectos y 20 000 grafos, y un proyecto 100 ramas con grafo | Usa varios almacenes, o elige menos ramas |

Cuánto vale un grafo, y las preguntas en las que no ayuda, está en las
[mediciones](../../measurements/index.md#where-it-does-not-help).

## Evidencia { #evidence }

- Las promesas de seguridad y los límites de las tareas programadas:
  [`.github/SECURITY.md`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/.github/SECURITY.md)
- Qué es estable y qué no:
  [`docs/compatibility.md`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/docs/compatibility.md)
- Informar de una vulnerabilidad:
  [informe privado](https://github.com/hector-ae21/ai_sharedgraph/security/advisories/new)
