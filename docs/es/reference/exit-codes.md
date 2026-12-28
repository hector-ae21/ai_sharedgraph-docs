---
title: Códigos de salida
description: Los códigos de salida de Sharedgraph y sus códigos de error.
---

# Códigos de salida { #exit-codes }

| Código | Significado |
| --- | --- |
| `0` | Hecho |
| `1` | Ha fallado |
| `2` | Uso incorrecto |
| `3` | El grafo está desactualizado o falta |

`sharedgraph hook session-start` siempre termina con 0. Una consulta sobre un grafo desactualizado
responde y termina con 0; dice cuánto lleva de retraso. `status` termina entonces con 3.

## Códigos de error { #error-codes }

Un error imprime en la salida de error un código estable, un mensaje y una indicación:

```text
graph.missing: No graph is published for github.com/acme/scratch.
hint: Build and publish one with sharedgraph build and sharedgraph publish.
```

Con `--json` se escribe además en la salida estándar:

```json
{
  "error": {
    "code": "usage.invalid",
    "message": "Unknown command --json.",
    "hint": "Run sharedgraph --help for the commands and their options."
  }
}
```

| Código | Significado | Salida | Qué hacer |
| --- | --- | --- | --- |
| `usage.invalid` | Comando, argumento u opción incorrectos | 2 | Consulta [Comandos](commands.md) |
| `config.invalid` | Un fichero de configuración o de preguntas no es válido | 1 | Corrige la clave que nombra |
| `project.unknown` | La carpeta no es un proyecto, o el almacén no lo lista | 1 | Ejecútalo en el proyecto, o añádelo con `add` |
| `store.missing` | No se ha encontrado ningún almacén | 1 | `init` con su URL |
| `store.denied` | Git no tiene acceso al almacén | 1 | Inicia sesión de Git en el servidor |
| `store.conflict` | No se ha publicado o creado: el almacén contiene otra cosa | 1 | Sigue la indicación |
| `store.offline` | No se puede llegar al almacén | 1 | Comprueba la red |
| `graph.missing` | No hay grafo | 3 | `build` o `pull` |
| `graph.corrupt` | Un grafo no pasa las comprobaciones | 1 | `pull` de nuevo, o publica de nuevo |
| `graph.version` | El grafo tiene un formato más nuevo | 1 | Actualiza Sharedgraph |
| `secrets.found` | El grafo contiene algo que parece un secreto | 1 | Consulta [Secretos](../guides/secrets.md) |
| `signature.missing` | Hace falta una firma y no la hay | 1 | Consulta [Firmas](../guides/signatures.md) |
| `signature.invalid` | La firma no coincide | 1 | No lo uses; publica de nuevo |
| `signature.untrusted` | Firmado con una clave que no es de confianza | 1 | Añade el firmante, si confías en él |
| `signature.replayed` | Un grafo más antiguo que otro ya aceptado | 1 | Publica una construcción nueva |
| `signature.unavailable` | No se puede firmar ni comprobar | 1 | Revisa OpenSSH y la ruta de la clave |
| `engine.missing` | No se ha encontrado el motor | 1 | Instálalo |
| `engine.unsupported` | La versión del motor no está admitida | 1 | Instala una admitida |
| `engine.failed` | El motor ha fallado | 1 | Lee su mensaje |
| `model.denied` | No se ha enviado nada al modelo | 1 | `--yes`, si estás de acuerdo |
| `agent.failed` | No se ha podido cambiar el agente | 1 | Sigue la indicación |
| `lock.busy` | Otro comando sigue trabajando | 1 | Espera |
| `git.failed` | Ha fallado un comando de Git, o Git es anterior a 2.38 | 1 | Lee su mensaje |

Un fallo que Sharedgraph no previó tiene el código `unexpected` y termina con 1. Los códigos que
`verify` da para cada grafo están en [Firmas](../guides/signatures.md#verify-a-store).
