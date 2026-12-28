---
title: Componentes en ejecución
description: Las carpetas del código de Sharedgraph 1.x, de qué se encarga cada una y cuáles usa.
---

# Componentes en ejecución

<div class="site-diagram" role="region" aria-label="Diagrama UML de componentes desplazable" tabindex="0" markdown>

![Diagrama de componentes: mcp usa cli; cli usa agents, query, sync y ci; sync usa engines, security y storage; y todos se apoyan en core](../../../assets/diagrams/runtime-components.svg){ width="687" height="765" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/runtime-components.puml)

El diagrama muestra los usos de los flujos principales. `cli` también abre almacenes
directamente, y `sync` usa el lector de grafos de `query`.

## Carpetas { #folders }

| Carpeta | Responsabilidad |
| --- | --- |
| [`src/cli`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/cli) | Argumentos, un módulo por comando y el único lugar que imprime |
| [`src/mcp`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/mcp) | El protocolo, las herramientas y la carpeta de una llamada |
| [`src/agents`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/agents) | La instalación en los agentes, el texto de una sesión y su actualización |
| [`src/query`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/query) | Leer un grafo y una copia de trabajo, y responder |
| [`src/sync`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/sync) | Construir, publicar, descargar, verificar y la copia de este equipo |
| [`src/engines`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/engines) | Un adaptador por motor |
| [`src/security`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/security) | El escaneo de secretos y las firmas |
| [`src/storage`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/storage) | El almacén Git, cómo se encuentra y las comprobaciones de un paquete |
| [`src/ci`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/ci) | El texto de la tarea programada |
| [`src/site`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/site), [`src/measure`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/measure) | La página estática, y la comparación que hay tras las mediciones |
| [`src/core`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/core) | Procesos, rutas, bloqueos, configuración, identidad y texto limpio |
| [`src/types`](https://github.com/hector-ae21/ai_sharedgraph/tree/v1.x/src/types) | Los tipos que usa más de una carpeta |

## Reglas de la estructura { #rules-of-the-structure }

- Un comando devuelve su resultado y nunca imprime.
  [`scripts/verify-source-policy.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/verify-source-policy.mjs)
  hace fallar la verificación cuando un comando nombra la consola. Eso es lo que permite
  que el servidor MCP y `--json` usen los mismos comandos.
- Todos los programas externos se inician desde un solo módulo,
  [`src/core/exec.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/exec.ts),
  con una lista de argumentos y nunca por un shell.
- `query` nunca escribe, y no sabe de dónde vino un grafo.
- Dentro de un comando, a cada remoto se le preguntan sus ramas una vez, así que todas
  sus partes ven el mismo almacén. Consulta
  [`src/core/snapshot.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/snapshot.ts).
