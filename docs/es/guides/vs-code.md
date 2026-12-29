---
title: Visual Studio Code
description: Mira en Visual Studio Code quién llama a una función y a qué afecta un cambio, con el grafo de tu repositorio.
---

# Visual Studio Code { #visual-studio-code }

La extensión [`sharedgraph-vscode`](https://github.com/hector-ae21/sharedgraph-vscode) muestra quién
llama a una función y a qué afecta un cambio sin salir del editor. Ejecuta el comando
`sharedgraph` de tu equipo.

## Requisitos { #requirements }

- VS Code 1.105 o posterior.
- `sharedgraph` 1.0.0 o posterior, con lo que necesita. Consulta
  [Instalación](../getting-started/installation.md).
- Un repositorio con un grafo, publicado en su almacén o construido con `sharedgraph build`.
  `sharedgraph status` en el repositorio dice cuál tiene.

## Instálala { #install-it }

Desde el
[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=hector-ae21.sharedgraph-vscode):
busca `Sharedgraph` en la vista de extensiones, o ejecuta este comando:

```console
code --install-extension hector-ae21.sharedgraph-vscode
```

Los editores que usan Open VSX la encuentran en
[open-vsx.org](https://open-vsx.org/extension/hector-ae21/sharedgraph-vscode).

También puedes descargar el fichero `.vsix` de las
[releases de la extensión](https://github.com/hector-ae21/sharedgraph-vscode/releases). Después
ejecuta `Extensions: Install from VSIX...` en la paleta de comandos, o este comando con el nombre
del fichero que hayas descargado:

```console
code --install-extension sharedgraph-vscode-1.0.0.vsix
```

## Comandos { #commands }

Pon el cursor en un símbolo y usa el menú contextual del editor o la paleta de comandos.

| Comando | Qué muestra |
| --- | --- |
| Sharedgraph: Quién llama a esto | Los lugares que llaman a la función |
| Sharedgraph: A qué llama esto | Las funciones a las que llama |
| Sharedgraph: Impacto de cambiar esto | Quién la llama, por distancia, con los de los tests marcados |
| Sharedgraph: Mostrar la cadena de llamadas | La cadena de funciones que la llaman o a las que llama, paso a paso |
| Sharedgraph: Dibujar quién la llama y a qué llama | Un dibujo de lo que rodea a la función |
| Sharedgraph: Mostrar el camino entre dos funciones | La cadena de llamadas más corta de una función a otra |
| Sharedgraph: Mostrar el estado del grafo | El detalle del elemento de la barra de estado |
| Sharedgraph: Actualizar el estado del grafo | Vuelve a leer el estado |

## Listas { #lists }

**Quién llama a esto**, **A qué llama esto** e **Impacto de cambiar esto** rellenan la vista
**Sharedgraph** del panel, agrupadas por fichero. Al seleccionar un resultado se abren su fichero
y su línea. Cuando varias definiciones comparten el nombre, eliges una.

## Cadena de llamadas { #call-chain }

**Mostrar la cadena de llamadas** rellena la vista **Cadena de llamadas** del explorador. Expande
una función para pedir el paso siguiente, alterna entre quién la llama y a qué llama con el botón
de la vista y selecciona una línea para abrir su fichero. Una función que ya aparece más arriba en
la misma cadena se marca como ciclo y no se expande.

![Número de funciones que llaman a otras dos, encima de ellas, y la vista de la cadena de llamadas con quién la llama desplegado](../../assets/screenshots/vs-code-call-chain.png){ width="1280" height="770" }

## Grafo y camino { #graph-and-path }

**Dibujar quién la llama y a qué llama**, también en el menú contextual de la vista de la cadena
de llamadas, dibuja las funciones que llaman a una función y aquellas a las que llama, hasta dos
llamadas en cada sentido. Una columna tiene como máximo doce funciones y el paso siguiente se pide
como máximo para ocho de ellas; el texto sobre el dibujo dice qué quedó fuera.

![Dibujo de quién llama a una función y a qué llama, con las mismas funciones en una lista debajo](../../assets/screenshots/vs-code-graph.png){ width="1280" height="620" }

**Mostrar el camino entre dos funciones** pide dos funciones, escritas como `nombre`,
`Clase.nombre` o `nombre@fichero`, y dibuja el camino más corto de la primera a la segunda.

![Dibujo del camino de una función a otra a través de otras dos](../../assets/screenshots/vs-code-path.png){ width="1280" height="420" }

En los dos, al seleccionar una función, con el ratón o con Tab e Intro, se abre su definición. Las
mismas funciones aparecen como texto debajo del dibujo. La página usa los colores de tu tema y no
carga nada.

## Número de llamadas { #caller-counts }

Con `sharedgraph.codeLens` activado, encima de cada función aparece cuántas funciones la llaman.
Las llamadas desde tests no se cuentan, como en **Quién llama a esto**.

- No hay número cuando podría ser de otra definición: coinciden varias definiciones, alguna
  llamada con ese nombre no se pudo asignar, la respuesta es parcial o la definición no está en el
  grafo. La línea dice entonces **Quién llama**.
- Solo se pregunta por las líneas a la vista, de dos en dos, y las respuestas se conservan hasta
  que cambia el commit, el grafo o un fichero guardado.
- Cada número es una consulta a `sharedgraph`, que la cuenta en `sharedgraph stats`. En una
  medición, una consulta tardó alrededor de medio segundo en un grafo de 2.300 nodos y un segundo
  en uno de 15.000. Por eso el ajuste está desactivado por defecto.

## Estado del grafo { #graph-state }

La barra de estado dice si el grafo está al día, atrasado, si falta o si no se ha encontrado el
comando. Se vuelve a leer cuando cambian la rama o el commit de `HEAD` (mediante la extensión Git
integrada), cuando pasas a un fichero de otra carpeta del espacio de trabajo y cuando lo pides. No
se consulta periódicamente. Cuando el grafo está por detrás de `HEAD`, un aviso lo dice una vez
por cada commit.

## Ajustes { #settings }

| Ajuste | Por defecto | Significado |
| --- | --- | --- |
| `sharedgraph.path` | vacío | Ruta absoluta del comando. Vacío lo busca en `PATH`. Un espacio de trabajo no puede fijarlo |
| `sharedgraph.deep` | `false` | Sigue las llamadas más allá de un paso en Quién llama a esto y A qué llama esto |
| `sharedgraph.codeLens` | `false` | Muestra encima de cada función cuántas funciones la llaman |
| `sharedgraph.notifyBehind` | `true` | Avisa una vez por cada commit de `HEAD` de que el grafo está por detrás |

## Idiomas { #languages }

La extensión está en inglés y en español. Los mensajes que escribe el propio comando `sharedgraph`
se muestran tal como el comando los escribe.

## Límites { #limits }

- Las respuestas son las del comando: una llamada que no puede asignar a una sola definición no se
  sigue en la cadena de llamadas, el grafo ni el camino, y solo se cuenta.
- Una lista muestra como máximo 200 resultados y dice cuántos quedaron fuera.
- El número de llamadas se muestra para las funciones y métodos que indica el soporte del lenguaje
  del editor, hasta 200 por fichero. Los constructores no tienen.
- Una función escrita como función flecha o como expresión de función asignada a una variable no
  tiene número de llamadas en TypeScript. Usa **Quién llama a esto** o **Mostrar la cadena de
  llamadas** sobre su nombre.
- Los resultados solo abren ficheros dentro de las carpetas del espacio de trabajo.
- En un espacio de trabajo con varias carpetas, se consulta la carpeta del fichero activo, tanto
  para la barra de estado como para el camino.
- La extensión está desactivada en espacios de trabajo no confiables y virtuales.

## Privacidad { #privacy }

La extensión no tiene telemetría y no envía nada por la red por sí misma. Ejecuta el comando local
`sharedgraph` con comandos de solo lectura (`--version`, `status`, `callers`, `calls`, `impact` y
`path`). Ese comando puede contactar con el almacén Git de tu proyecto para leer o descargar un
grafo, igual que cuando lo ejecutas en una terminal, y lleva en tu equipo la cuenta de las
consultas. Lo único que guarda la extensión son los últimos commits de los que te ha avisado que
el grafo iba por detrás.
