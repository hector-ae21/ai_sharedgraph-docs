---
title: Exit codes
description: The exit codes of Sharedgraph and its error codes.
---

# Exit codes

| Code | Meaning |
| --- | --- |
| `0` | Success |
| `1` | Failure |
| `2` | Wrong usage |
| `3` | The graph is outdated or missing |

`sharedgraph hook session-start` always exits 0. A query on an outdated graph answers
and exits 0; it says how far behind the graph is.

## Error codes

An error prints a stable code, a message and a hint:

```text
graph.missing: No graph is published for github.com/acme/api.
hint: Build and publish one with sharedgraph build and sharedgraph publish.
```

| Code | Meaning |
| --- | --- |
| `usage.invalid` | Wrong command, argument or option |
| `config.invalid` | A configuration or question file is not valid |
| `project.unknown` | The folder is not a project, or the store does not list it |
| `store.missing` | No store was found |
| `store.denied` | Git has no access to the store |
| `store.conflict` | Not published or not created: the store holds something else |
| `store.offline` | The store cannot be reached |
| `graph.missing` | There is no graph |
| `graph.corrupt` | A graph does not pass the checks |
| `graph.version` | The graph has a newer format |
| `engine.missing` | The engine was not found |
| `engine.unsupported` | The engine version is not supported |
| `engine.failed` | The engine failed |
| `model.denied` | Nothing was sent to the model |
| `agent.failed` | The coding agent could not be changed |
| `lock.busy` | Another command is still working |
| `git.failed` | A Git command failed |

`usage.invalid` exits 2, `graph.missing` exits 3 and the others exit 1.
