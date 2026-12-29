---
title: Traceability matrix
description: Each use case and requirement of Sharedgraph 1.x with the code that carries it out and the tests that check it.
---

# Traceability matrix

## Coverage

| Word | Meaning |
| --- | --- |
| Tested | At least one test checks the statement itself |
| Partial | Tests check a part, and reading the code covers the rest |
| Pipeline | A workflow or a script checks it, not a test |

The tests use real Git repositories on the same computer in place of a server, and a
small engine of their own. The [limits](risks-and-limits.md#limits) say what that leaves
out.

## Use cases

| Use case | Command | Code | Tests | Coverage |
| --- | --- | --- | --- | --- |
| [UC-01](../requirements/use-cases/install-agents.md) | `setup`, `uninstall` | [`src/agents/mcp-config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/mcp-config.ts), [`src/agents/claude.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/claude.ts) | [`mcp-config.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/mcp-config.test.ts), [`claude.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/claude.test.ts), [`agents.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/agents.test.ts) | Tested |
| [UC-02](../requirements/use-cases/create-store.md) | `init` | [`src/cli/commands/init.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/init.ts), [`src/storage/git-store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/git-store.ts) | [`trial.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/trial.test.ts), [`ci.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/ci.test.ts), [`git-store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/storage/git-store.test.ts) | Tested |
| [UC-03](../requirements/use-cases/list-projects.md) | `add`, `remove`, `group` | [`src/cli/commands/add.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/add.ts), [`src/cli/commands/remove.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/remove.ts), [`src/cli/commands/group.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/group.ts) | [`workflow.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/workflow.test.ts), [`remove.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/remove.test.ts), [`group.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/group.test.ts) | Tested |
| [UC-04](../requirements/use-cases/build-graph.md) | `build` | [`src/cli/commands/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/build.ts), [`src/sync/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/build.ts) | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts), [`work.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/work.test.ts), [`contract.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/contract.test.ts) | Tested |
| [UC-05](../requirements/use-cases/publish-graph.md) | `publish` | [`src/cli/commands/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/publish.ts), [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts) | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts), [`trial.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/trial.test.ts), [`secrets.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/secrets.test.ts) | Tested |
| [UC-06](../requirements/use-cases/sync-store.md) | `sync` | [`src/cli/commands/sync.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/sync.ts), [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts) | [`store.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/store.test.ts), [`security.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/security.test.ts) | Tested |
| [UC-07](../requirements/use-cases/pull-graph.md) | `pull` | [`src/sync/pull.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/pull.ts), [`src/cli/under.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/under.ts) | [`sync.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/sync/sync.test.ts), [`under.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/under.test.ts), [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts) | Tested |
| [UC-08](../requirements/use-cases/query-code.md) | `callers`, `calls`, `path` | [`src/cli/commands/query.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/query.ts), [`src/query/calls.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/calls.ts), [`src/query/path.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/path.ts) | [`calls.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/calls.test.ts), [`within.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/within.test.ts), [`foreign.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/foreign.test.ts) | Tested |
| [UC-09](../requirements/use-cases/analyze-impact.md) | `impact` | [`src/query/impact.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/impact.ts), [`src/query/links.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/links.ts) | [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/query/impact.test.ts), [`impact.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/impact.test.ts) | Tested |
| [UC-10](../requirements/use-cases/verify-store.md) | `verify` | [`src/cli/commands/verify.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/verify.ts), [`src/sync/verify.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/verify.ts) | [`security.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/security.test.ts), [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts) | Tested |
| [UC-11](../requirements/use-cases/start-session.md) | `hook session-start` | [`hooks/session-start.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/hooks/session-start.mjs), [`src/agents/session.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/session.ts) | [`session.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/session.test.ts), [`plugin.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/agents/plugin.test.ts) | Tested |
| [UC-12](../requirements/use-cases/serve-tools.md) | `mcp` | [`src/mcp/server.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/server.ts), [`src/mcp/tools.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/tools.ts) | [`server.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/mcp/server.test.ts), [`stdio.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/mcp/stdio.test.ts) | Tested |

## Requirements

The titles of the tests are in the
[supplementary specification](../requirements/supplementary-specification.md).

| Requirement | Use cases | Code | Coverage |
| --- | --- | --- | --- |
| BR-01 | All | [`src/core/project.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/project.ts) | Tested |
| BR-02 | UC-04, UC-06 | [`src/sync/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/build.ts) | Tested |
| BR-03 | UC-05, UC-06 | [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts) | Tested |
| BR-04 | UC-08, UC-09, UC-12 | [`src/query/repo.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/repo.ts), [`src/query/print.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/print.ts) | Tested |
| BR-05 | UC-08, UC-09 | [`src/query/assign.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/assign.ts) | Tested |
| BR-06 | UC-04 to UC-07 | [`src/storage/resolve.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/resolve.ts) | Tested |
| BR-07 | UC-07 | [`src/sync/pull.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/pull.ts) | Tested |
| BR-08 | UC-06 | [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts) | Tested |
| BR-09 | UC-06 | [`src/sync/branches.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/branches.ts), [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts) | Tested |
| BR-10 | UC-08 | [`src/sync/select.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/select.ts) | Tested |
| SAF-01 | All | [`src/core/paths.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/paths.ts), [`src/core/exec.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/exec.ts) | Tested |
| SAF-02 | UC-05, UC-06 | [`src/storage/git-store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/git-store.ts) | Tested |
| SAF-03 | UC-03 | [`src/storage/git-store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/git-store.ts) | Tested |
| SAF-04 | UC-07 | [`src/storage/bundle.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/bundle.ts), [`src/sync/local.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/local.ts) | Tested |
| SAF-05 | UC-01 | [`src/agents/mcp-config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/mcp-config.ts), [`src/agents/claude.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/agents/claude.ts) | Tested |
| SAF-06 | UC-03 | [`src/cli/commands/remove.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/remove.ts) | Tested |
| SAF-07 | UC-04, UC-07 | [`src/core/locks.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/locks.ts) | Tested |
| SEC-01 | UC-05, UC-06, UC-10 | [`src/security/secrets.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/secrets.ts) | Tested |
| SEC-02 | UC-05, UC-06, UC-10 | [`src/security/secrets.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/secrets.ts) | Tested |
| SEC-03 | UC-04, UC-08, UC-09, UC-11 | [`src/core/exec.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/exec.ts) | Tested |
| SEC-04 | All | [`src/core/executable.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/executable.ts) | Tested |
| SEC-05 | UC-07, UC-08, UC-09 | [`src/security/signatures.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/signatures.ts), [`src/sync/local.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/local.ts) | Tested |
| SEC-06 | UC-07, UC-10 | [`src/security/signatures.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/signatures.ts) | Tested |
| SEC-07 | UC-04, UC-06 | [`src/cli/commands/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/build.ts), [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts) | Tested |
| SEC-08 | UC-06 | [`src/ci/jobs.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/ci/jobs.ts) | Tested |
| SEC-09 | UC-07, UC-10 | [`src/storage/remote.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/remote.ts), [`src/storage/bundle.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/bundle.ts) | Tested |
| SEC-10 | UC-08, UC-09, UC-11, UC-12 | [`src/core/text.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/text.ts), [`src/query/print.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/print.ts) | Tested |
| SEC-11 | All | [`src/core/private.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/private.ts) | Tested |
| SEC-12 | All | [`src/core/project.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/project.ts), [`src/core/text.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/text.ts) | Tested |
| USA-01 | UC-07, UC-08 | [`src/cli/commands/status.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/status.ts) | Tested |
| USA-02 | UC-08, UC-09, UC-12 | [`src/query/print.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/query/print.ts) | Tested |
| USA-03 | All except UC-12 | [`src/cli/report.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/report.ts) | Tested |
| USA-04 | All | [`src/cli/args.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/args.ts) | Tested |
| USA-05 | UC-03 | [`src/core/config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/config.ts) | Tested |
| REL-01 | UC-11 | [`src/cli/commands/hook.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/hook.ts) | Tested |
| REL-02 | UC-06, UC-07, UC-10 | [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts), [`src/cli/under.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/under.ts) | Tested |
| REL-03 | UC-11 | [`src/core/backoff.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/backoff.ts) | Tested |
| REL-04 | UC-12 | [`src/mcp/server.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/mcp/server.ts) | Tested |
| REL-05 | UC-02 to UC-07, UC-10 | [`src/storage/remote.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/remote.ts), [`src/core/exec.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/exec.ts) | Partial |
| REL-06 | UC-04, UC-06 | [`src/sync/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/build.ts), [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts) | Tested |
| SUP-01 | All | [`scripts/verify-source-policy.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/verify-source-policy.mjs) | Tested |
| SUP-02 | UC-04, UC-06 | [`src/types/engine.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/types/engine.ts), [`src/engines/index.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/engines/index.ts) | Partial |
| SUP-03 | All | [`scripts/check-coverage.mjs`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/scripts/check-coverage.mjs) | Pipeline |
| SUP-04 | UC-08, UC-09 | [`src/core/stats.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/stats.ts) | Tested |
| COM-01 | All | [`test/contract/contract.json`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/contract/contract.json) | Tested |
| COM-02 | All | [`src/core/config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/config.ts), [`src/storage/bundle.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/bundle.ts) | Tested |
| COM-03 | UC-05, UC-06, UC-07 | [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts), [`src/storage/bundle.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/bundle.ts) | Tested |
| COM-04 | All | [`src/core/exec.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/exec.ts) | Tested |
| COM-05 | UC-04 | [`src/storage/bundle.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/bundle.ts) | Tested |

REL-05 is partial because a test checks that a time limit stops a program, and not the
limit of each command. SUP-02 is partial because the suite needs a variable that names a
real engine. Without it, only the engine of the tests goes through it.
