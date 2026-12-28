---
title: "UC-11 startSession()"
description: Especificación del caso de uso que dice a un agente de programación qué grafo existe cuando empieza una sesión.
---

# UC-11 `startSession()`

Lo que promete `sharedgraph hook session-start`, turno a turno.

## Información del caso de uso { #use-case-information }

| Atributo | Valor |
| --- | --- |
| Identificador | UC-11 |
| Nombre | `startSession()` |
| Actor principal | Agente de programación |
| Objetivo | Saber que hay un grafo y cómo preguntarle, sin esperar |
| Precondición | El [plugin](../../../guides/claude-code.md) y el comando están instalados |
| Poscondición de éxito | La sesión empieza con unas líneas sobre el grafo |
| Poscondición de fallo | La sesión empieza sin ellas |
| Comando | `sharedgraph hook session-start` |

## Diagrama de especificación { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama UML de especificación desplazable de startSession" tabindex="0" markdown>

![Diagrama de estados UML que especifica la conversación de startSession](../../../../assets/diagrams/uc-start-session.svg){ width="816" height="752" }

</div>

[Abrir el código PlantUML](../../../../assets/diagrams/sources/uc-start-session.puml)

## Conversación detallada { #detailed-conversation }

| Turno | Parte | Intercambio |
| --- | --- | --- |
| 1 | Agente de programación | Inicia, reanuda, limpia o compacta una sesión en una carpeta |
| 2 | Plugin | Encuentra el comando instalado y lo inicia sin un shell |
| 3 | Sharedgraph | Busca una copia en este equipo, sin usar la red |
| 4 | Sharedgraph | Imprime como mucho seis líneas, e inicia un `pull` aparte cuando toca |

## Nunca estorba { #it-never-gets-in-the-way }

El hook termina siempre con `0`. Cuando no hay grafo, o algo va mal, no imprime nada. La
única excepción es que falte el comando: el plugin lo dice una vez al día.

## Estados internos { #internal-states }

| Estado | Descripción | Responsabilidad |
| --- | --- | --- |
| `Finding` | Se busca el comando | Iniciar solo el que está instalado |
| `Looking` | Se lee la copia | Usar solo lo que hay en este equipo |
| `Telling` | Se imprimen las líneas | No imprimir texto libre del grafo |

## Conexión con el contexto del operador { #connection-with-the-operator-context }

- `AGENTS_READY` → `startSession()` → `SESSION_INFORMED`

| Salida | Significado |
| --- | --- |
| `0` | Siempre |

## Vocabulario { #vocabulary }

**Agente de programación** inicia, lee.
**Plugin** encuentra, inicia.
**Sharedgraph** busca, dice, actualiza.

## Referencias { #references }

- [Sesiones y MCP](../../behavior/sessions-and-mcp.md)
- [ADR-012](../../decisions/adr-012-refresh-in-the-background.md)
- Código:
  [`hooks/session-start.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/hooks/session-start.mjs),
  [`src/agents/session.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/session.ts),
  [`src/agents/refresh.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/refresh.ts)
