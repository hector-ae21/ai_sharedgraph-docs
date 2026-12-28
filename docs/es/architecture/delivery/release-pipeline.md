---
title: Pipeline de publicación
description: Cómo va una versión de Sharedgraph desde una pull request hasta npm, y cómo se publica este sitio.
---

# Pipeline de publicación

## El paquete de npm { #the-package }

<div class="site-diagram" role="region" aria-label="Diagrama UML de componentes desplazable del pipeline de publicación" tabindex="0" markdown>

![Una pull request ejecuta ci.yml; tras la fusión se crea una etiqueta, y release.yml valida, construye y publica en npm y en GitHub](../../../assets/diagrams/release-pipeline.svg){ width="701" height="674" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/release-pipeline.puml)

| Etapa | Comprueba |
| --- | --- |
| Pull request | Todas las pruebas en Linux y Windows con Node.js 24 y 26, y en macOS con 24; un mínimo de cobertura; las pruebas con Git 2.38.0 |
| Push a una rama de versión | La versión, el registro de cambios y los manifiestos coinciden. Entonces se crea la etiqueta |
| Validación | La etiqueta está en una rama de versión, coincide con el paquete, y npm no tiene esa versión desde otro commit |
| Construcción | El paquete se compila en un trabajo que no puede publicar |
| Publicación | El paquete tiene todos los ficheros que necesita. npm lo recibe por OIDC, con procedencia, y no se guarda ningún token de npm |

Una etiqueta que no tiene GitHub Release es una publicación sin terminar, y el siguiente
push la inicia otra vez. La release tiene las notas del registro de cambios, los
esquemas JSON y sus sumas de comprobación.

## Otras comprobaciones { #other-checks }

- `verify` termina comprobando que no cambió ningún fichero versionado.
- Las dependencias se revisan en cada pull request, y CodeQL se ejecuta además cada
  semana.
-
  [`test/contract/contract.json`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/contract/contract.json)
  se compara con el código. Consulta
  [ADR-016](../decisions/adr-016-a-recorded-public-contract.md).
- El paquete se instala y se inicia desde su archivo, y el servidor MCP se prueba con el
  MCP Inspector.

## Este sitio { #this-site }

<div class="site-diagram" role="region" aria-label="Diagrama UML de componentes desplazable del pipeline del sitio" tabindex="0" markdown>

![Una pull request ejecuta las comprobaciones; tras la fusión el sitio se construye, se etiqueta, se publica en GitHub Pages y se comprueba](../../../assets/diagrams/documentation-release-pipeline.svg){ width="335" height="738" }

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/documentation-release-pipeline.puml)

El sitio tiene un repositorio propio. Cada fusión da una etiqueta que no cambia y
actualiza la edición `1.x`. Las páginas publicadas se comprueban después de
desplegarlas.

## Evidencia { #evidence }

-
  [`.github/workflows/ci.yml`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/.github/workflows/ci.yml),
  [`.github/workflows/release.yml`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/.github/workflows/release.yml),
  [`.github/workflows/security.yml`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/.github/workflows/security.yml)
-
  [`scripts/release-metadata.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/release-metadata.mjs),
  [`scripts/verify-package.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/verify-package.mjs),
  [`scripts/verify-inspector.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/verify-inspector.mjs),
  [`scripts/coverage-floor.json`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/coverage-floor.json)
-
  [`publish.yml`](https://github.com/hector-ae21/ai_sharedgraph-docs/blob/v1.x/.github/workflows/publish.yml)
  de este sitio
