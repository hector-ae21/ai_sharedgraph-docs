---
title: Códigos de salida
description: Los códigos de salida de Sharedgraph y sus códigos de error.
---

# Códigos de salida { #exit-codes }

| Código | Significado |
| --- | --- |
| `0` | Correcto |
| `1` | Fallo |
| `2` | Uso incorrecto |
| `3` | El grafo está desactualizado o no existe |

`sharedgraph hook session-start` siempre termina con 0. Una consulta sobre un grafo
desactualizado responde y termina con 0; indica cuánto retraso lleva el grafo.

## Códigos de error { #error-codes }

Un error imprime un código estable, un mensaje y una indicación:

```text
graph.missing: No graph is published for github.com/acme/api.
hint: Build and publish one with sharedgraph build and sharedgraph publish.
```

| Código | Significado |
| --- | --- |
| `usage.invalid` | Comando, argumento u opción incorrectos |
| `config.invalid` | Un fichero de configuración o de preguntas no es válido |
| `project.unknown` | La carpeta no es un proyecto o el almacén no lo incluye |
| `store.missing` | No se encontró un almacén |
| `store.denied` | Git no tiene acceso al almacén |
| `store.conflict` | No se publicó o no se creó: el almacén contiene otra cosa |
| `store.offline` | No se puede llegar al almacén |
| `graph.missing` | No hay grafo |
| `graph.corrupt` | Un grafo no supera las comprobaciones |
| `graph.version` | El grafo tiene un formato más reciente |
| `engine.missing` | No se encontró el motor |
| `engine.unsupported` | La versión del motor no está admitida |
| `engine.failed` | El motor falló |
| `model.denied` | No se envió nada al modelo |
| `agent.failed` | No se pudo cambiar el agente de programación |
| `lock.busy` | Otro comando sigue trabajando |
| `git.failed` | Falló un comando de Git |

`usage.invalid` termina con 2, `graph.missing` con 3 y los demás con 1.
