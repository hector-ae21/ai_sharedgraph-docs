---
title: Exit codes
description: The exit codes of Sharedgraph and its error codes.
---

# Exit codes

| Code | Meaning |
| --- | --- |
| `0` | Done |
| `1` | Failed |
| `2` | Wrong usage |
| `3` | The graph is outdated or missing |

`sharedgraph hook session-start` always exits 0. A query on an outdated graph answers
and exits 0; it says how far behind the graph is. `status` exits 3 then.

## Error codes

An error prints a stable code, a message and a hint on standard error:

```text
graph.missing: No graph is published for github.com/acme/scratch.
hint: Build and publish one with sharedgraph build and sharedgraph publish.
```

With `--json` it is also written to standard output:

```json
{
  "error": {
    "code": "usage.invalid",
    "message": "Unknown command --json.",
    "hint": "Run sharedgraph --help for the commands and their options."
  }
}
```

| Code | Meaning | Exit | What to do |
| --- | --- | --- | --- |
| `usage.invalid` | Wrong command, argument or option | 2 | See [Commands](commands.md) |
| `config.invalid` | A configuration or question file is not valid | 1 | Fix the key it names |
| `project.unknown` | The folder is not a project, or the store does not list it | 1 | Run it in the project, or `add` it |
| `store.missing` | No store was found | 1 | `init` with its URL |
| `store.denied` | Git has no access to the store | 1 | Sign Git in to the host |
| `store.conflict` | Not published or not created: the store holds something else | 1 | Follow the hint |
| `store.offline` | The store cannot be reached | 1 | Check the network |
| `graph.missing` | There is no graph | 3 | `build` or `pull` |
| `graph.corrupt` | A graph does not pass the checks | 1 | `pull` again, or publish again |
| `graph.version` | The graph has a newer format | 1 | Update Sharedgraph |
| `secrets.found` | The graph holds what looks like a secret | 1 | See [Secrets](../guides/secrets.md) |
| `signature.missing` | A signature is required and there is none | 1 | See [Signatures](../guides/signatures.md) |
| `signature.invalid` | The signature does not match | 1 | Do not use it; publish again |
| `signature.untrusted` | Signed by a key that is not trusted | 1 | Add the signer, if you trust it |
| `signature.replayed` | An older graph than one already accepted | 1 | Publish a new build |
| `signature.unavailable` | Signing or checking cannot run | 1 | Check OpenSSH and the key path |
| `engine.missing` | The engine was not found | 1 | Install it |
| `engine.unsupported` | The engine version is not supported | 1 | Install a supported one |
| `engine.failed` | The engine failed | 1 | Read its message |
| `model.denied` | Nothing was sent to the model | 1 | `--yes`, if you agree |
| `agent.failed` | The coding agent could not be changed | 1 | Follow the hint |
| `lock.busy` | Another command is still working | 1 | Wait |
| `git.failed` | A Git command failed, or Git is older than 2.38 | 1 | Read its message |

A failure Sharedgraph did not foresee has the code `unexpected` and exits 1. The codes that
`verify` reports for each graph are in [Signatures](../guides/signatures.md#verify-a-store).
