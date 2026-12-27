---
title: Changelog
description: Changes of each version of Sharedgraph.
---

# Changelog

## 0.1.0 - 2026-12-27

The first version.

- **Stores.** Keep the graphs of your projects in a Git repository of your own. `init` creates
  the store and `add` lists a project in it.
- **Sharing.** `build` makes a graph from the current commit with graphify, `publish` shares it
  and `pull` downloads it. You can query a graph as soon as it is built.
- **Queries.** `callers`, `calls` and `path` answer from the graph and from a text search of
  the project.
- **Upkeep.** `status` says which graph a project has and `doctor` checks what is needed.
  `setup` and `uninstall` add Sharedgraph to Claude Code and remove it.
- **Measuring.** `measure` compares answers with and without the graph on your own questions.
- **Many projects.** `-C <folder>` runs any command in another folder, and
  `pull --under <folder>` fetches the graphs of all the projects below one.
- **Claude Code plugin.** A new session is told which graph the project has, and a skill shows
  the agent how to query it.
- **Schemas.** JSON Schemas for `sharedgraph.yml` and `meta.json`.
- **Safety.** Projects and stores are treated as untrusted: their content runs no program and
  cannot pass for output of the tool.
