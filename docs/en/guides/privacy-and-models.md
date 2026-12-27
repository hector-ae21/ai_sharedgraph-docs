---
title: Privacy and models
description: What leaves your computer when Sharedgraph builds and shares a graph.
---

# Privacy and models

## Models

Building a graph can use a language model. Each project has a `model` setting in the
store, and nothing goes to a model unless that setting allows it. The default is
`none`, which means local analysis of the code only.

| Value | What happens with graphify |
| --- | --- |
| `none` | Local analysis of the code |
| `gemini` | Content may be sent to Gemini. It needs `GEMINI_API_KEY` or `GOOGLE_API_KEY` |

Any other value is rejected: `config.invalid` in a configuration file and
`usage.invalid` in `add --model`.

With `gemini`, `build` shows what would be sent and asks before
it sends it. `--yes` agrees without being asked. Without a terminal to ask and without
`--yes`, nothing is sent:

```text
project: github.com/acme/app at da755e16cd
engine: graphify, model: gemini
committed files: 4 (590 bytes), minus: *.svg, *.lock, package-lock.json, pnpm-lock.yaml, *.min.js, dist/**, build/**
The content of these files may be sent to the gemini model.
model.denied: Nothing was sent to the gemini model.
hint: Run it again with --yes to agree without being asked.
```

Variables that configure other models are not passed to graphify.

## What is built

The graph is built from a clean export of a commit. Uncommitted files never reach
a shared graph. A new store excludes SVG files, lock files, minified JavaScript,
`dist/` and `build/`. The `exclude` of a project in
[`sharedgraph.yml`](../reference/configuration.md) adds patterns to the default ones.

## What is shared

Publishing pushes `graph.json.gz`, `meta.json` and `report.md` to your store. They
describe your code, so protect the store as you protect the code.

## What Sharedgraph never does

- It sends no telemetry.
- It writes no files, hooks or Git configuration inside a project.
- It does not save or print credentials from a remote address.

## Security

Sharedgraph treats a project folder and a store as possibly hostile.

- Programs are started only from `PATH`, or from the absolute path set in
  `config.yml`. A program inside a project is never run.
- Git filters of a project never run during `build`. Files kept in Git LFS or
  git-crypt reach the engine as their stored pointer or cipher text.
- Downloaded graphs are limited in size, and their file names, checksums and counts
  are checked. See [Store repository](store-repository.md#how-it-is-read).
- Engine paths in `config.yml` must be absolute.
- Text from a graph is data. It is not printed as instructions, and control
  characters are removed.

Vulnerabilities in Git and in graphify are outside what Sharedgraph covers, and so is
who can write to your store. Report a vulnerability through
[private reporting](https://github.com/hector-ae21/ai_sharedgraph/security/advisories/new).
