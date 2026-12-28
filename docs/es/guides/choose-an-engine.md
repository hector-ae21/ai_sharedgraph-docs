---
title: Elegir un motor
description: Qué hacen los dos motores de Sharedgraph, los límites de codebase-memory-mcp y cómo cambiar de uno a otro.
---

# Elegir un motor { #choose-an-engine }

El motor lee las fuentes y hace el grafo. `graphify` es el motor por defecto. Solo hace falta en
los equipos que construyen.

| | graphify | [codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) |
| --- | --- | --- |
| Versiones admitidas | 0.9.134 y 0.9.x posteriores | 0.13.0 |
| Licencia | Apache-2.0 | MIT |
| [Modelos](privacy-and-models.md) | `none`, `local`, `gemini`, `claude` | `none` |
| Informe junto al grafo | Sí | No |
| Enlaces a otros paquetes para `impact --group` | [Algunos](groups-and-impact.md#what-an-answer-with-groups-can-say) | Ninguno |

## Una medición de los grafos { #one-measurement-of-the-graphs }

Medido sobre las fuentes TypeScript de Sharedgraph, en un contenedor Linux x86_64, frente a las
llamadas que resuelve el compilador de TypeScript (876 pares de un fichero que llama y una
función llamada; las llamadas a miembros de interfaces no se cuentan):

| | graphify 0.9.134 | codebase-memory-mcp 0.13.0 |
| --- | --- | --- |
| Llamadas del compilador encontradas | 75,6 % | 97,0 % |
| Llamadas del grafo que el compilador confirma | 100 % | 98,5 % |
| Tiempo de construcción, tres ejecuciones | De 1,9 a 2,0 s | De 2,8 a 6,0 s |

Es un solo proyecto pequeño en un lenguaje, y mide los grafos, no las respuestas: las consultas
también leen el texto de la copia de trabajo. Las [mediciones](../measurements/index.md) se
hicieron con graphify.

## Límites de codebase-memory-mcp { #limits-of-codebase-memory-mcp }

- Ponlo en `PATH`, o nómbralo en `engines` dentro de `config.yml`. Solo se ha probado en Linux
  x86_64; en macOS y Windows no.
- Guarda su índice en la carpeta de Sharedgraph, así que no se usan tus índices ni tus ajustes.
  Admite una sola carpeta de caché por cuenta a la vez: mientras una sesión tuya lo ejecuta, como
  la de un agente, `build` falla y lo dice.
- Se salta las carpetas que toma por dependencias o resultados de compilación, como
  `node_modules`, `dist` y `vendor`, aunque estén confirmadas. Respeta el `.cbmignore` del
  proyecto.
- Una función que se pasa como valor, sin llamarla, no se registra.

## Cambia de motor { #switch-the-engine }

1. Nombra el motor para el almacén o para un proyecto en
   [`sharedgraph.yml`](../reference/configuration.md#sharedgraph-yml):

    ```yaml title="sharedgraph.yml"
    version: 1
    defaults:
      engine: graphify
    projects:
      app:
        url: https://github.com/acme/app.git
        branch: main
        engine: codebase-memory-mcp
    ```

2. Publica de nuevo con `sharedgraph sync --full --project app`.
3. Ejecuta otra vez `sharedgraph init <store-url> --ci ...` si el almacén tiene una
   [tarea programada](keep-graphs-up-to-date.md#run-it-as-a-scheduled-job).

Cada equipo que construya o sincronice un proyecto con ese motor necesita Sharedgraph 0.6.0 o
posterior. Las versiones anteriores pueden leer y consultar los grafos.

## Compruébalo { #check-it }

`sharedgraph doctor` comprueba el motor del proyecto actual. Sin tenerlo instalado:

```text
warn  engine: codebase-memory-mcp is not installed; it is only needed to build
```

Y `build` falla:

```text
engine.missing: The engine codebase-memory-mcp was not found.
hint: Install it, or set its path under engines in config.yml.
```

## Añade un motor { #add-an-engine }

Un motor es un adaptador pequeño. Consulta
[Adding an engine](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.0.1/docs/adding-an-engine.md)
en el repositorio de la herramienta.
