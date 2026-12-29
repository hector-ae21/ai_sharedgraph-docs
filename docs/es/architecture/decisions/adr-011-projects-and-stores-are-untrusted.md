---
title: "ADR-011: No se confía en los proyectos ni en los almacenes"
description: Lo que contiene un clon o un almacén son datos, nunca un programa ni salida de Sharedgraph.
---

# ADR-011: No se confía en los proyectos ni en los almacenes

| Atributo | Valor |
| --- | --- |
| Estado | En vigor en `1.3.0` |
| Primera versión que lo muestra | `0.1.0`, publicada el 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)); más estricta desde `1.0.0` |
| Motivo | Escrito en la [política de seguridad](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/.github/SECURITY.md) |

## Contexto { #context }

Un repositorio puede configurar hooks, filtros y asistentes que Git inicia. Un grafo
viene de quien puede escribir en el almacén, y su texto lo leen personas y agentes.

## Decisión { #decision }

Git se ejecuta con esas puertas cerradas: sin hooks, sin filtros, sin descargas
diferidas y sin ningún otro protocolo mientras se lee un proyecto. Los programas se
buscan solo en carpetas absolutas de `PATH`, y se inician sin un shell. Lo que viene de
un almacén tiene límites de tamaño, de número y de profundidad, y su texto se limpia
antes de imprimirlo.

## Consecuencias { #consequences }

- Se puede preguntar por una carpeta sin confiar en quien la escribió.
- Git 2.38 es la versión más antigua que se acepta, porque la necesita uno de esos
  ajustes.
- Se rechaza un grafo muy grande o un almacén con muchísimas ramas, también cuando es
  honrado.
- El texto de una respuesta sigue siendo texto de otra persona. A un agente se le dice
  que lo tome como datos.

## Evidencia { #evidence }

-
  [`src/core/exec.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/exec.ts),
  [`src/core/executable.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/executable.ts),
  [`src/storage/remote.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/remote.ts),
  [`src/query/print.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/print.ts)
-
  [`content.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/content.test.ts):
  "a query never runs a filter or diff program of the repository"
-
  [`content.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/content.test.ts):
  "a bare repository inside a folder is not used by accident"
-
  [`programs.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/programs.test.ts):
  "a program in the project folder is never started in place of git or graphify"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "a graph with far more values than it counts is refused before it is parsed"
