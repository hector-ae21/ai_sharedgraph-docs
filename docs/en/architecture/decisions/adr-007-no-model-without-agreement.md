---
title: "ADR-007: No model outside the computer without agreement"
description: Content reaches a model only when the project names it and a person agrees.
---

# ADR-007: No model outside the computer without agreement

| Attribute | Value |
| --- | --- |
| Status | In force in `1.2.0` |
| First version that shows it | `0.1.0`, released on 2026-12-27 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Context

An engine can use a model to read documents and images. That sends content of a project
to someone else, and can cost money.

## Decision

The model policy of a project is `none` unless the store says otherwise. With `gemini`
or `claude`, `build` lists what may be sent and asks, or needs `--yes`. `sync` never
asks and needs `--yes`. The key of a model is given to the engine only when the policy
names that model.

## Consequences

- By default, the analysis stays on the computer.
- A store cannot send content by itself: who builds has to agree each time.
- The scheduled job does not build a project with such a model.
- `local` is refused when the address of the model is not on this computer.
- The list is of the committed files before the exclusions, so it can name more files
  than are sent.

## Evidence

-
  [`src/cli/commands/build.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/cli/commands/build.ts),
  [`src/sync/store.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/store.ts),
  [`src/engines/graphify.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/engines/graphify.ts)
-
  [`workflow.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/workflow.test.ts):
  "a model is not used without agreement"
-
  [`security.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/cli/security.test.ts):
  "sync lists what a model would receive and sends nothing without --yes"
-
  [`graphify.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/graphify.test.ts):
  "keys reach graphify only when the policy allows the model"
-
  [`graphify.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/engines/graphify.test.ts):
  "local is refused when Ollama would not be on this computer"
