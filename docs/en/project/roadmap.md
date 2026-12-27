---
title: Roadmap
description: What Sharedgraph does not do yet and what is being studied.
---

# Roadmap

## What 0.1.0 does not do

- It builds graphs only with graphify.
- `setup` installs it only into Claude Code.
- The only external model that a project can allow is Gemini.
- It does not build or publish graphs by itself. Someone runs `build` and `publish`; the
  session hook of the plugin only fetches what is published.
- A store keeps one graph for each project, the latest one published, with no history of
  earlier ones.
- There is no command to remove a project from a store. Edit `sharedgraph.yml` by hand.

## Being studied

No date and no commitment.

- Limiting `callers` to a folder of the project. In the
  [measurements](../measurements/index.md#where-it-does-not-help), a Hugo question asked for
  the callers inside one package, the graph also listed callers outside it, and the model did
  not always discard them.
