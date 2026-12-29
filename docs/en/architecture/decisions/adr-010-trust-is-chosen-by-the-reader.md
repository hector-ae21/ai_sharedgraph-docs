---
title: "ADR-010: The reader chooses whom to trust"
description: Signers are only read from the configuration of the user, and a store can only make a policy stricter.
---

# ADR-010: The reader chooses whom to trust

| Attribute | Value |
| --- | --- |
| Status | In force in `1.2.0` |
| First version that shows it | `0.3.0`, released on 2026-12-28 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Context

A list of trusted keys in the store would be easy to share. It could also be changed by
the same person that the signature has to protect from.

## Decision

Signers are in `config.yml` of each user. A store can ask for `warn` or `require`, and
the stricter of the two policies applies.

## Consequences

- Taking over a store is not enough to publish a graph that a reader with `require`
  accepts.
- Each reader has to add the public keys by hand, and change them when a signer changes.
- A store can ask for signatures, and a reader without signers then gets no graph until
  there is one.
- Removing a signer also stops the copies that this signer signed, until they are
  fetched again.

## Evidence

-
  [`src/security/signatures.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/signatures.ts),
  [`src/sync/local.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/local.ts),
  [`src/core/config.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/core/config.ts)
-
  [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts):
  "the strictest of the policies of the user and of the store applies"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "under require, a copy that was not verified is not used"
