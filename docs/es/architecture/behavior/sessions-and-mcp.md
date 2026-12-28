---
title: Sesiones y MCP
description: Qué hace Sharedgraph 1.x cuando empieza una sesión de un agente de programación y cuando el agente llama a una herramienta.
---

# Sesiones y MCP

## Cuando empieza una sesión { #when-a-session-starts }

<div class="site-diagram" role="region" aria-label="Diagrama UML de secuencia desplazable del inicio de una sesión" tabindex="0" markdown>

![El hook inicia el comando, que lee la copia local, inicia un pull aparte cuando toca y devuelve como mucho seis líneas](../../../assets/diagrams/session-refresh.svg){ width="829" height="421" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/session-refresh.puml)

La respuesta usa solo lo que hay en el equipo. La actualización se ejecuta en otro
proceso, y su resultado lo ve la sesión siguiente.

| Situación | Qué lee el agente | Actualización |
| --- | --- | --- |
| Copia comprobada en la última hora | El commit, la antigüedad y cómo preguntar | Ninguna |
| Copia más vieja | Lo mismo | En segundo plano |
| Sin copia | Nada | En segundo plano |
| Una carpeta con proyectos conocidos debajo | Cuántos tienen un grafo, y cómo elegir uno | Las copias de más de un día, una vez al día para esa carpeta |

## Después de un fallo { #after-a-failure }

Una actualización en segundo plano que falla, o que no encuentra un grafo, no se intenta
otra vez durante una hora, y después durante un día. Un éxito termina la espera. El
fallo se anota antes de empezar el trabajo, así que un proceso que muere cuenta como
fallido. Un `pull` a mano nunca se retiene.

## Qué puede iniciar el hook { #what-the-hook-may-start }

El plugin busca el comando instalado y lo inicia sin un shell. Nunca ejecuta un programa
de la carpeta del proyecto. Espera diez segundos como mucho y pasa como mucho seis
líneas. Cuando el comando no está instalado, lo dice una vez al día.

## Una llamada a una herramienta { #a-tool-call }

<div class="site-diagram" role="region" aria-label="Diagrama UML de actividad desplazable de una llamada a una herramienta" tabindex="0" markdown>

![La carpeta viene de cwd, de las raíces del cliente o del servidor; se ejecuta el comando y su texto se corta en 40.000 caracteres](../../../assets/diagrams/mcp-call.svg){ width="595" height="689" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/mcp-call.puml)

Una herramienta ejecuta el comando del mismo nombre, en el proceso del servidor. Así que
la respuesta es la que da una terminal, y no hay un segundo conjunto de reglas.

La carpeta es la parte difícil, porque un servidor puede durar más que un proyecto. Gana
`cwd`. Sin él, el servidor pregunta al cliente por sus raíces y usa la que es un
proyecto. Cuando lo son varias, pide `cwd` y no adivina. En Windows se rechaza una
carpeta de otro equipo, salvo que el servidor se iniciara en una.

El servidor responde a dos estilos del protocolo: uno que se abre con una negociación, y
otro en el que cada petición dice su revisión. Un mensaje mal formado recibe un error, y
el siguiente se responde como siempre. Los argumentos de cada herramienta están en
[herramientas MCP](../../reference/mcp-tools.md).

## Evidencia { #evidence }

-
  [`hooks/session-start.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/hooks/session-start.mjs),
  [`src/agents/session.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/session.ts),
  [`src/core/backoff.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/backoff.ts),
  [`src/mcp/server.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/server.ts),
  [`src/mcp/folder.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/folder.ts)
-
  [`session.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/session.test.ts):
  "at most six lines say which graph exists and how to query it"
-
  [`session.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/session.test.ts):
  "a copy checked more than an hour ago is updated in the background"
-
  [`plugin.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/plugin.test.ts):
  "the hook prints at most six lines of the command, and nothing when it fails"
-
  [`backoff.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/core/backoff.test.ts):
  "a failed refresh waits an hour, then a day, and a success ends the wait"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "a refresh that dies counts as failed"
-
  [`server.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/mcp/server.test.ts):
  "the tools answer as the commands do"
-
  [`server.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/mcp/server.test.ts):
  "the folder comes from cwd, then the roots of the client, then the server"
-
  [`server.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/mcp/server.test.ts):
  "malformed input gets an error and the server goes on"
