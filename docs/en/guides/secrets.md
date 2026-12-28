---
title: Secrets
description: What the secret scan of Sharedgraph looks for, what it does when it finds something and how to allow a false alarm.
---

# Secrets

`publish`, `sync` and `verify` read a graph, its metadata and its report and look for private keys, the keys
and tokens of common services, passwords in URLs, and random-looking values given to names such
as `password`, `token` or `secret`. A graph with a finding is not published, also with
`--force`. The message names the file and the kind, never the value.

A graph can hold text from the code: graphify keeps comments and docstrings, so a secret written
in one of them reaches the graph.

```console
sharedgraph publish
```

```text
secrets.found: The graph of shop holds what looks like secrets: assigned-secret in graph.json.gz (tools/sync.py) [sg1-125d7fdc285533a183fe7e090210e468]; assigned-secret in graph.json.gz (tools/sync.py) [sg1-32b5dd42fe86cdedaa191bcf9895dd15]; assigned-secret in report.md [sg1-dc10c5367501baf5b25d487b4d5d09f2].
hint: Remove them from the project, or list the fingerprints of false alarms under allow in sharedgraph.yml.
```

## When the finding is real

1. Revoke the secret where it was issued.
2. Remove it from the project and commit.
3. Run `sharedgraph build` and `sharedgraph publish` again, or `sharedgraph sync`.

Private keys and known tokens cannot be allowed.

## When it is a false alarm

1. Check the file that the message names.
2. Add the fingerprints under `allow` in
   [`sharedgraph.yml`](../reference/configuration.md#sharedgraph-yml):

    ```yaml title="sharedgraph.yml"
    version: 1
    allow:
      - sg1-125d7fdc285533a183fe7e090210e468
    projects:
      shop:
        url: https://github.com/acme/shop.git
        branch: main
    ```

3. Publish again.

The fingerprint is made of the place (project, file, kind, name and the text around the value)
and of nothing of the value, so it cannot be used to guess it. It also means that a new value in
the same place stays allowed.

!!! warning
    The scan is a safety net, not a proof that a graph holds no secret.
