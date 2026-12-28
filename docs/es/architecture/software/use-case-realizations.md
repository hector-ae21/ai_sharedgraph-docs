---
title: Realizaciones de casos de uso
description: Cómo los módulos de Sharedgraph 1.x llevan a cabo publicar, descargar y responder a una pregunta.
---

# Realizaciones de casos de uso

Tres comandos recorren la mayor parte del código. Las páginas de comportamiento dan las
reglas, y esta muestra quién las aplica.

## `publishGraph()` { #publishgraph }

<div class="site-diagram" role="region" aria-label="Diagrama UML de secuencia desplazable de publishGraph" tabindex="0" markdown>

![Publish escanea y firma la última construcción y, como mucho cuatro veces, lee el almacén, compara los grafos y hace push con un lease](../../../assets/diagrams/realization-publish.svg){ width="999" height="568" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/realization-publish.puml)

`sync` llama a la misma función. Añade la revisión que quiere sustituir, para poder
seguir a una rama que retrocedió.

## `pullGraph()` { #pullgraph }

<div class="site-diagram" role="region" aria-label="Diagrama UML de secuencia desplazable de pullGraph" tabindex="0" markdown>

![Pull encuentra el almacén, compara el grafo publicado con la copia y lo descarga, comprobando la firma antes que el resto](../../../assets/diagrams/realization-pull.svg){ width="780" height="524" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/realization-pull.puml)

El almacén no sabe de firmas. Llama a una función que le da `sync/pull.ts`, en el
momento en que solo se han leído los metadatos.

## `queryCode()` { #querycode }

<div class="site-diagram" role="region" aria-label="Diagrama UML de secuencia desplazable de queryCode" tabindex="0" markdown>

![El comando de consulta toma la copia, lee a la vez el grafo y la copia de trabajo, asigna cada llamada e imprime la respuesta](../../../assets/diagrams/realization-query.svg){ width="801" height="501" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/realization-query.puml)

El grafo y la copia de trabajo se leen a la vez. Cuando no hay copia del grafo,
`pullGraph()` se ejecuta primero.

## Código { #code }

-
  [`src/cli/commands/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/publish.ts),
  [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts),
  [`src/storage/git-store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/git-store.ts)
-
  [`src/cli/commands/pull.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/pull.ts),
  [`src/sync/pull.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/pull.ts),
  [`src/storage/resolve.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/resolve.ts),
  [`src/sync/local.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/local.ts)
-
  [`src/cli/commands/query.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/query.ts),
  [`src/query/repo.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/repo.ts),
  [`src/query/search.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/search.ts),
  [`src/query/assign.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/assign.ts)
