---
title: Decisiones de arquitectura
description: Las decisiones que dan forma a Sharedgraph 1.x, cada una con sus consecuencias y la evidencia pública que la respalda.
---

# Decisiones de arquitectura

Cada registro dice qué se decidió, qué se deriva de ello, dónde se puede ver en el
código y la primera versión que lo muestra. Cuando el proyecto escribe un motivo, el
registro dice dónde. Cuando no, el registro da solo lo que se deriva.

| Registro | Decisión | Se ve por primera vez en |
| --- | --- | --- |
| [ADR-001](adr-001-nothing-written-in-a-project.md) | No se escribe nada en un proyecto | `0.1.0` |
| [ADR-002](adr-002-build-from-an-export-of-a-commit.md) | Construir desde la exportación de un commit | `0.1.0` |
| [ADR-003](adr-003-a-git-repository-is-the-store.md) | El almacén es un repositorio Git | `0.1.0` |
| [ADR-004](adr-004-one-commit-without-history-per-graph.md) | Un commit sin historial para cada grafo | `0.1.0` |
| [ADR-005](adr-005-always-a-full-build.md) | Siempre una construcción completa | `0.1.0` |
| [ADR-006](adr-006-join-the-graph-with-the-text.md) | Unir el grafo con el texto de la copia de trabajo | `0.1.0` |
| [ADR-007](adr-007-no-model-without-agreement.md) | Ningún modelo fuera del equipo sin acuerdo | `0.1.0` |
| [ADR-008](adr-008-scan-before-publishing.md) | Buscar secretos antes de publicar | `0.3.0` |
| [ADR-009](adr-009-sign-the-metadata-with-ssh.md) | Firmar los metadatos con claves SSH | `0.3.0` |
| [ADR-010](adr-010-trust-is-chosen-by-the-reader.md) | Quien lee elige en quién confiar | `0.3.0` |
| [ADR-011](adr-011-projects-and-stores-are-untrusted.md) | No se confía en los proyectos ni en los almacenes | `0.1.0` |
| [ADR-012](adr-012-refresh-in-the-background.md) | Actualizar en segundo plano y no detener nunca una sesión | `0.1.0` |
| [ADR-013](adr-013-a-contract-for-engines.md) | Un contrato para los motores y versiones fijas | `0.6.0` |
| [ADR-014](adr-014-change-agent-files-reversibly.md) | Cambiar los ficheros de los agentes de forma que se pueda deshacer | `0.4.0` |
| [ADR-015](adr-015-only-proven-links-are-followed.md) | Solo se siguen los enlaces probados entre proyectos | `0.5.0` |
| [ADR-016](adr-016-a-recorded-public-contract.md) | Un contrato público registrado | `1.0.0` |
| [ADR-017](adr-017-every-graph-in-one-branch.md) | Todos los grafos en una rama | `1.1.0` |

## Cambiar una decisión { #changing-a-decision }

Una decisión que deja de cumplirse recibe un registro nuevo que nombra al que sustituye.
El antiguo permanece, con su estado cambiado.
