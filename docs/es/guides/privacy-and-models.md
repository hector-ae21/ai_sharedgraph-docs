---
title: Privacidad y modelos
description: Qué sale de tu equipo cuando Sharedgraph construye y comparte un grafo.
---

# Privacidad y modelos { #privacy-and-models }

## Modelos { #models }

Construir un grafo puede usar un modelo de lenguaje. Cada proyecto tiene un ajuste
`model` en el almacén, y nada va a un modelo salvo que ese ajuste lo permita. El
valor por defecto es `none`, es decir, solo análisis local del código.

| Valor | Qué pasa con graphify |
| --- | --- |
| `none` | Análisis local del código |
| `gemini` | El contenido puede enviarse a Gemini. Necesita `GEMINI_API_KEY` o `GOOGLE_API_KEY` |

Cualquier otro valor se rechaza: `config.invalid` en un fichero de configuración y
`usage.invalid` en `add --model`.

Con `gemini`, `build` muestra qué se enviaría y pregunta
antes de enviarlo. `--yes` acepta sin que se pregunte. Sin terminal en el que
preguntar y sin `--yes`, no se envía nada:

```text
project: github.com/acme/app at da755e16cd
engine: graphify, model: gemini
committed files: 4 (590 bytes), minus: *.svg, *.lock, package-lock.json, pnpm-lock.yaml, *.min.js, dist/**, build/**
The content of these files may be sent to the gemini model.
model.denied: Nothing was sent to the gemini model.
hint: Run it again with --yes to agree without being asked.
```

Las variables que configuran otros modelos no se pasan a graphify.

## Qué se construye { #what-is-built }

El grafo se construye desde una exportación limpia de un commit. Los ficheros sin
confirmar nunca llegan a un grafo compartido. Un almacén nuevo excluye los ficheros
SVG, los de bloqueo, el JavaScript minificado, `dist/` y `build/`. El `exclude` de un
proyecto en [`sharedgraph.yml`](../reference/configuration.md) añade patrones a los
predeterminados.

## Qué se comparte { #what-is-shared }

Publicar envía `graph.json.gz`, `meta.json` y `report.md` a tu almacén. Describen
tu código, así que protege el almacén como proteges el código.

## Lo que Sharedgraph nunca hace { #what-sharedgraph-never-does }

- No envía telemetría.
- No escribe ficheros, hooks ni configuración de Git dentro de un proyecto.
- No guarda ni imprime las credenciales de una dirección remota.

## Seguridad { #security }

Sharedgraph trata la carpeta de un proyecto y un almacén como posiblemente hostiles.

- Los programas se arrancan solo desde `PATH` o desde la ruta absoluta definida en
  `config.yml`. Nunca se ejecuta un programa que esté dentro de un proyecto.
- Los filtros de Git de un proyecto nunca se ejecutan durante `build`. Los ficheros
  de Git LFS o git-crypt llegan al motor como el puntero o el texto cifrado que se
  guarda.
- Los grafos descargados tienen un tamaño limitado, y se comprueban sus nombres de
  fichero, sumas y recuentos. Consulta
  [Repositorio de grafos](store-repository.md#how-it-is-read).
- Las rutas de motor de `config.yml` deben ser absolutas.
- El texto de un grafo es un dato. No se imprime como instrucciones, y se le quitan
  los caracteres de control.

Las vulnerabilidades de Git y de graphify quedan fuera de lo que cubre Sharedgraph,
igual que decidir quién puede escribir en tu almacén. Avisa de una vulnerabilidad con
un [aviso privado](https://github.com/hector-ae21/ai_sharedgraph/security/advisories/new).
