---
title: "ADR-008: Scan for secrets before publishing"
description: A graph with a finding does not leave the computer, and known tokens cannot be allowed.
---

# ADR-008: Scan for secrets before publishing

| Attribute | Value |
| --- | --- |
| Status | In force in `1.2.0` |
| First version that shows it | `0.3.0`, released on 2026-12-28 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Context

A graph holds names and, with some engines, comments and other text. A secret that is in
the code can end in the graph, and a store can have more readers than the project.

## Decision

`publish` and `sync` scan the bundle before it is sent. A finding stops the publication,
also with `--force`. A private key or a known token cannot be allowed. The other kinds
are allowed one by one in the store, by a fingerprint of the place.

## Consequences

- The only way out for a real token is to remove it from the project and revoke it.
- Whoever can write the store can allow a finding, and the commit shows it.
- A fingerprint is of a place. A new value there is not noticed.
- A secret without a known form, under a name that says nothing, is not found. The scan
  is a net and not a proof.
- A published graph is not scanned by those who fetch it. `verify` does it on request.

## Evidence

-
  [`src/security/secrets.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/secrets.ts),
  [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts)
-
  [`secrets.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/secrets.test.ts):
  "known keys and tokens are found by kind and cannot be allowed"
-
  [`secrets.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/secrets.test.ts):
  "a graph with a secret is not published until the place is allowed"
