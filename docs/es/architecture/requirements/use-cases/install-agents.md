---
title: "UC-01 installAgents()"
description: Especificación del caso de uso que instala Sharedgraph en los agentes de programación de un equipo y lo vuelve a quitar.
---

# UC-01 `installAgents()`

Lo que prometen `sharedgraph setup` y `sharedgraph uninstall`, turno a turno.

## Información del caso de uso { #use-case-information }

| Atributo | Valor |
| --- | --- |
| Identificador | UC-01 |
| Nombre | `installAgents()` |
| Actor principal | Desarrollador |
| Objetivo | Que los agentes de este equipo puedan preguntar por el grafo |
| Precondición | El comando está instalado con npm, no ejecutado con `npx` |
| Poscondición de éxito | Cada agente elegido tiene el plugin o una entrada para el servidor MCP |
| Poscondición de fallo | El fichero de un agente que falló queda como estaba; los demás quedan instalados |
| Comando | `sharedgraph setup`, y `sharedgraph uninstall` para quitarlo |

## Diagrama de especificación { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama UML de especificación desplazable de installAgents" tabindex="0" markdown>

![Diagrama de estados UML que especifica la conversación de installAgents](../../../../assets/diagrams/uc-install-agents.svg){ width="749" height="873" }

</div>

[Abrir el código PlantUML](../../../../assets/diagrams/sources/uc-install-agents.puml)

## Conversación detallada { #detailed-conversation }

| Turno | Parte | Intercambio |
| --- | --- | --- |
| 1 | Desarrollador | Ejecuta `setup`, y puede nombrar agentes con `--agent` |
| 2 | Sharedgraph | Busca cada agente por su comando o por su carpeta de configuración |
| 3 | Sharedgraph | Calcula el cambio de cada fichero antes de escribir nada |
| 4 | Sharedgraph | Anota lo que va a añadir |
| 5 | Sharedgraph | Copia el fichero a su carpeta, lo sustituye y lista los cambios de cada agente |

## Quitarlo { #taking-it-out }

`uninstall` quita solo lo que dicen las anotaciones. Una entrada que se cambió a mano se
deja donde está, y el comando lo dice. Consulta
[instalación en los agentes](../../behavior/installing-into-agents.md).

## Estados internos { #internal-states }

| Estado | Descripción | Responsabilidad |
| --- | --- | --- |
| `Detecting` | Se buscan los agentes | Saltarse los que no están, salvo que se nombraran |
| `Planning` | Se calcula el cambio | Rechazar un fichero que no se puede leer o que tiene una entrada de otro |
| `Recording` | Se anota lo que se añadirá | Hacer posible `uninstall` |
| `Writing` | Se sustituye el fichero | Conservar una copia, los permisos y el resto del texto |

## Conexión con el contexto del operador { #connection-with-the-operator-context }

- `COMMAND_INSTALLED` → `installAgents()` → `AGENTS_READY`

| Salida | Significado |
| --- | --- |
| `0` | Cada agente elegido queda instalado, ya lo estaba o no se encontró |
| `1` | Falló al menos un agente (`agent.failed`) |
| `2` | `--agent` nombra un agente desconocido |

`--dry-run` muestra la misma lista y no escribe nada.

## Vocabulario { #vocabulary }

**Desarrollador** instala, reinicia el agente.
**Sharedgraph** detecta, calcula, anota, copia, escribe.

## Referencias { #references }

- [ADR-014](../../decisions/adr-014-change-agent-files-reversibly.md)
- [Agentes de programación](../../../guides/coding-agents.md) y
  [Claude Code](../../../guides/claude-code.md)
- Código:
  [`src/cli/commands/setup.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/setup.ts),
  [`src/agents/mcp-config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/mcp-config.ts),
  [`src/agents/claude.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/claude.ts)
