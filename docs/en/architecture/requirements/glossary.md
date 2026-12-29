---
title: Glossary
description: The words of the Sharedgraph architecture pages, each with one meaning.
---

# Glossary

| Word | Meaning |
| --- | --- |
| Agent | A coding agent, such as Claude Code or Codex |
| Bundle | The files of one graph: `graph.json.gz`, `meta.json` and, when there are any, `report.md` and `meta.json.sig` |
| Checkout | The files of a project as they are now, committed or not |
| Copy | The bundle a computer holds for a project, built there or fetched |
| Engine | The program that turns a folder of sources into a graph |
| Fingerprint | A text that names the place of a finding of the secret scan, and nothing of its value |
| Graph | Nodes for files, functions and types, and edges such as `calls` |
| Group | Projects of a store that work together |
| Home folder | `~/.sharedgraph`, or the folder in `SHAREDGRAPH_HOME` |
| Key of a project | `host/owner/name` in lower case, taken from its `origin` remote |
| Lease | The revision a push expects to find. The server refuses the push when it finds another |
| Listed branch | The main branch of a project in the store. It always has a graph |
| Selected branch | A branch that the store keeps a graph of: the listed one, and those that `branches` names |
| Model policy | Which model may read the files of a project: `none`, `local`, `gemini` or `claude` |
| Proven link | A use in another project that writes the full name of what it uses |
| Revision | The tree or commit that holds a graph in the store. It is not the commit of the project |
| Signer | A name with a public key that a user trusts |
| Store | The Git repository that lists projects and holds their graphs |
| Unresolved | A call that was found and could not be given to one definition |
