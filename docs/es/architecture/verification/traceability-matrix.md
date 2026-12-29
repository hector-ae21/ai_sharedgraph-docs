---
title: Matriz de trazabilidad
description: Cada caso de uso y requisito de Sharedgraph 1.x con el código que lo lleva a cabo y las pruebas que lo comprueban.
---

# Matriz de trazabilidad

## Cobertura { #coverage }

| Palabra | Significado |
| --- | --- |
| Probado | Al menos una prueba comprueba el propio enunciado |
| Parcial | Las pruebas comprueban una parte, y la lectura del código cubre el resto |
| Pipeline | Lo comprueba un workflow o un script, no una prueba |

Las pruebas usan repositorios Git reales del mismo equipo en lugar de un servidor, y un
motor pequeño propio. Los [límites](risks-and-limits.md#limits) dicen qué deja eso
fuera.

## Casos de uso { #use-cases }

| Caso de uso | Comando | Código | Pruebas | Cobertura |
| --- | --- | --- | --- | --- |
| [UC-01](../requirements/use-cases/install-agents.md) | `setup`, `uninstall` | [`src/agents/mcp-config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/mcp-config.ts), [`src/agents/claude.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/claude.ts) | [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts), [`claude.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/claude.test.ts), [`agents.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/agents.test.ts) | Probado |
| [UC-02](../requirements/use-cases/create-store.md) | `init` | [`src/cli/commands/init.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/init.ts), [`src/storage/git-store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/git-store.ts) | [`trial.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/trial.test.ts), [`ci.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/ci.test.ts), [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts) | Probado |
| [UC-03](../requirements/use-cases/list-projects.md) | `add`, `remove`, `group` | [`src/cli/commands/add.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/add.ts), [`src/cli/commands/remove.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/remove.ts), [`src/cli/commands/group.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/group.ts) | [`workflow.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/workflow.test.ts), [`remove.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/remove.test.ts), [`group.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/group.test.ts) | Probado |
| [UC-04](../requirements/use-cases/build-graph.md) | `build` | [`src/cli/commands/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/build.ts), [`src/sync/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/build.ts) | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts), [`work.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/work.test.ts), [`contract.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/contract.test.ts) | Probado |
| [UC-05](../requirements/use-cases/publish-graph.md) | `publish` | [`src/cli/commands/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/publish.ts), [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts) | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts), [`trial.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/trial.test.ts), [`secrets.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/secrets.test.ts) | Probado |
| [UC-06](../requirements/use-cases/sync-store.md) | `sync` | [`src/cli/commands/sync.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/sync.ts), [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts) | [`store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/store.test.ts), [`security.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/security.test.ts) | Probado |
| [UC-07](../requirements/use-cases/pull-graph.md) | `pull` | [`src/sync/pull.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/pull.ts), [`src/cli/under.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/under.ts) | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts), [`under.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/under.test.ts), [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts) | Probado |
| [UC-08](../requirements/use-cases/query-code.md) | `callers`, `calls`, `path` | [`src/cli/commands/query.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/query.ts), [`src/query/calls.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/calls.ts), [`src/query/path.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/path.ts) | [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts), [`within.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/within.test.ts), [`foreign.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/foreign.test.ts) | Probado |
| [UC-09](../requirements/use-cases/analyze-impact.md) | `impact` | [`src/query/impact.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/impact.ts), [`src/query/links.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/links.ts) | [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/impact.test.ts), [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/impact.test.ts) | Probado |
| [UC-10](../requirements/use-cases/verify-store.md) | `verify` | [`src/cli/commands/verify.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/verify.ts), [`src/sync/verify.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/verify.ts) | [`security.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/security.test.ts), [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts) | Probado |
| [UC-11](../requirements/use-cases/start-session.md) | `hook session-start` | [`hooks/session-start.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/hooks/session-start.mjs), [`src/agents/session.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/session.ts) | [`session.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/session.test.ts), [`plugin.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/plugin.test.ts) | Probado |
| [UC-12](../requirements/use-cases/serve-tools.md) | `mcp` | [`src/mcp/server.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/server.ts), [`src/mcp/tools.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/tools.ts) | [`server.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/mcp/server.test.ts), [`stdio.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/mcp/stdio.test.ts) | Probado |

## Requisitos { #requirements }

Los títulos de las pruebas están en la
[especificación complementaria](../requirements/supplementary-specification.md).

| Requisito | Casos de uso | Código | Cobertura |
| --- | --- | --- | --- |
| BR-01 | Todos | [`src/core/project.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/project.ts) | Probado |
| BR-02 | UC-04, UC-06 | [`src/sync/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/build.ts) | Probado |
| BR-03 | UC-05, UC-06 | [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts) | Probado |
| BR-04 | UC-08, UC-09, UC-12 | [`src/query/repo.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/repo.ts), [`src/query/print.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/print.ts) | Probado |
| BR-05 | UC-08, UC-09 | [`src/query/assign.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/assign.ts) | Probado |
| BR-06 | UC-04 a UC-07 | [`src/storage/resolve.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/resolve.ts) | Probado |
| BR-07 | UC-07 | [`src/sync/pull.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/pull.ts) | Probado |
| BR-08 | UC-06 | [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts) | Probado |
| BR-09 | UC-06 | [`src/sync/branches.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/branches.ts), [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts) | Probado |
| BR-10 | UC-08 | [`src/sync/select.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/select.ts) | Probado |
| SAF-01 | Todos | [`src/core/paths.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/paths.ts), [`src/core/exec.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/exec.ts) | Probado |
| SAF-02 | UC-05, UC-06 | [`src/storage/git-store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/git-store.ts) | Probado |
| SAF-03 | UC-03 | [`src/storage/git-store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/git-store.ts) | Probado |
| SAF-04 | UC-07 | [`src/storage/bundle.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/bundle.ts), [`src/sync/local.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/local.ts) | Probado |
| SAF-05 | UC-01 | [`src/agents/mcp-config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/mcp-config.ts), [`src/agents/claude.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/claude.ts) | Probado |
| SAF-06 | UC-03 | [`src/cli/commands/remove.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/remove.ts) | Probado |
| SAF-07 | UC-04, UC-07 | [`src/core/locks.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/locks.ts) | Probado |
| SEC-01 | UC-05, UC-06, UC-10 | [`src/security/secrets.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/secrets.ts) | Probado |
| SEC-02 | UC-05, UC-06, UC-10 | [`src/security/secrets.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/secrets.ts) | Probado |
| SEC-03 | UC-04, UC-08, UC-09, UC-11 | [`src/core/exec.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/exec.ts) | Probado |
| SEC-04 | Todos | [`src/core/executable.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/executable.ts) | Probado |
| SEC-05 | UC-07, UC-08, UC-09 | [`src/security/signatures.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/signatures.ts), [`src/sync/local.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/local.ts) | Probado |
| SEC-06 | UC-07, UC-10 | [`src/security/signatures.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/signatures.ts) | Probado |
| SEC-07 | UC-04, UC-06 | [`src/cli/commands/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/build.ts), [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts) | Probado |
| SEC-08 | UC-06 | [`src/ci/jobs.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/ci/jobs.ts) | Probado |
| SEC-09 | UC-07, UC-10 | [`src/storage/remote.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/remote.ts), [`src/storage/bundle.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/bundle.ts) | Probado |
| SEC-10 | UC-08, UC-09, UC-11, UC-12 | [`src/core/text.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/text.ts), [`src/query/print.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/print.ts) | Probado |
| SEC-11 | Todos | [`src/core/private.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/private.ts) | Probado |
| SEC-12 | Todos | [`src/core/project.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/project.ts), [`src/core/text.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/text.ts) | Probado |
| USA-01 | UC-07, UC-08 | [`src/cli/commands/status.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/status.ts) | Probado |
| USA-02 | UC-08, UC-09, UC-12 | [`src/query/print.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/print.ts) | Probado |
| USA-03 | Todos salvo UC-12 | [`src/cli/report.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/report.ts) | Probado |
| USA-04 | Todos | [`src/cli/args.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/args.ts) | Probado |
| USA-05 | UC-03 | [`src/core/config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/config.ts) | Probado |
| REL-01 | UC-11 | [`src/cli/commands/hook.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/hook.ts) | Probado |
| REL-02 | UC-06, UC-07, UC-10 | [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts), [`src/cli/under.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/under.ts) | Probado |
| REL-03 | UC-11 | [`src/core/backoff.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/backoff.ts) | Probado |
| REL-04 | UC-12 | [`src/mcp/server.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/server.ts) | Probado |
| REL-05 | UC-02 a UC-07, UC-10 | [`src/storage/remote.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/remote.ts), [`src/core/exec.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/exec.ts) | Parcial |
| REL-06 | UC-04, UC-06 | [`src/sync/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/build.ts), [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts) | Probado |
| SUP-01 | Todos | [`scripts/verify-source-policy.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/verify-source-policy.mjs) | Probado |
| SUP-02 | UC-04, UC-06 | [`src/types/engine.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/types/engine.ts), [`src/engines/index.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/engines/index.ts) | Parcial |
| SUP-03 | Todos | [`scripts/check-coverage.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/check-coverage.mjs) | Pipeline |
| SUP-04 | UC-08, UC-09 | [`src/core/stats.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/stats.ts) | Probado |
| COM-01 | Todos | [`test/contract/contract.json`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/contract/contract.json) | Probado |
| COM-02 | Todos | [`src/core/config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/config.ts), [`src/storage/bundle.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/bundle.ts) | Probado |
| COM-03 | UC-05, UC-06, UC-07 | [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts), [`src/storage/bundle.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/bundle.ts) | Probado |
| COM-04 | Todos | [`src/core/exec.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/exec.ts) | Probado |
| COM-05 | UC-04 | [`src/storage/bundle.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/bundle.ts) | Probado |

REL-05 es parcial porque una prueba comprueba que un límite de tiempo detiene un
programa, y no el límite de cada comando. SUP-02 es parcial porque la batería necesita
una variable que nombre un motor real. Sin ella, solo la pasa el motor de las pruebas.
