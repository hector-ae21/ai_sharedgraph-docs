---
title: "UC-12 serveTools()"
description: Especificación del caso de uso que responde por MCP a las preguntas de un agente de programación.
---

# UC-12 `serveTools()`

Lo que promete `sharedgraph mcp`, turno a turno.

## Información del caso de uso { #use-case-information }

| Atributo | Valor |
| --- | --- |
| Identificador | UC-12 |
| Nombre | `serveTools()` |
| Actor principal | Agente de programación |
| Objetivo | Preguntar al grafo con una llamada a una herramienta |
| Precondición | El agente tiene una entrada para `sharedgraph mcp` |
| Poscondición de éxito | Cada llamada tiene una respuesta |
| Poscondición de fallo | La llamada que falló se responde con un error, y el servidor sigue |
| Comando | `sharedgraph mcp` |

## Diagrama de especificación { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama UML de especificación desplazable de serveTools" tabindex="0" markdown>

![Diagrama de estados UML que especifica la conversación de serveTools](../../../../assets/diagrams/uc-serve-tools.svg){ width="775" height="858" }

</div>

[Abrir el código PlantUML](../../../../assets/diagrams/sources/uc-serve-tools.puml)

## Conversación detallada { #detailed-conversation }

| Turno | Parte | Intercambio |
| --- | --- | --- |
| 1 | Agente de programación | Inicia el servidor y envía su primer mensaje |
| 2 | Sharedgraph | Responde con una revisión del protocolo que ambos hablan |
| 3 | Agente de programación | Llama a una herramienta |
| 4 | Sharedgraph | Decide de qué carpeta trata la llamada |
| 5 | Sharedgraph | Ejecuta el comando y envía su texto |

## Solo lectura { #read-only }

Las cinco herramientas están marcadas como de solo lectura. Ninguna construye, publica
ni cambia una configuración. Una pregunta sobre un proyecto sin copia descarga una, como
en una terminal.

## Estados internos { #internal-states }

| Estado | Descripción | Responsabilidad |
| --- | --- | --- |
| `Agreeing` | Se elige la revisión | Servir también a los clientes que no necesitan una negociación |
| `Waiting` | La entrada está abierta | Responder con un error a una entrada mal formada |
| `Locating` | Se elige la carpeta | Pedir `cwd` cuando varias raíces son proyectos |
| `Answering` | Se ejecuta el comando | Acotar los argumentos y el texto |

## Conexión con el contexto del operador { #connection-with-the-operator-context }

- `AGENTS_READY` → `serveTools()` → `ANSWER_GIVEN`

| Salida | Significado |
| --- | --- |
| `0` | Se cerró la entrada |
| Error de una herramienta | El código, el mensaje y la indicación que imprimiría el comando |

## Vocabulario { #vocabulary }

**Agente de programación** llama.
**Sharedgraph** acuerda, encuentra, responde.

## Referencias { #references }

- [Sesiones y MCP](../../behavior/sessions-and-mcp.md#a-tool-call)
- [Herramientas MCP](../../../reference/mcp-tools.md)
- Código:
  [`src/mcp/server.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/server.ts),
  [`src/mcp/tools.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/tools.ts),
  [`src/mcp/folder.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/folder.ts)
