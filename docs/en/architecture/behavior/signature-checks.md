---
title: Signature checks
description: Which signature policy applies in Sharedgraph 1.x, what a check proves and how copied and old graphs are noticed.
---

# Signature checks

The guide on [signatures](../../guides/signatures.md) says how to set them up. This page
says what is decided, and when.

<div class="site-diagram" role="region" aria-label="Scrollable UML activity diagram of a signature check" tabindex="0" markdown>

![Off accepts; otherwise a valid, trusted signature of this project, not older than the last, is needed: warn warns, require refuses](../../../assets/diagrams/signature-check.svg){ width="334" height="892" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/signature-check.puml)

## Who decides

| Setting | Where | Effect |
| --- | --- | --- |
| Policy for an owner, or a general one | `config.yml` of the reader | The starting point. The nearest owner wins |
| `signatures` | `sharedgraph.yml` of the store | Only makes the policy stricter |
| Signers | `config.yml` of the reader | The only place that says whom to trust |

A store can ask for signatures. It cannot say whose. Otherwise, whoever can write the
store could also choose who is trusted.

## What is signed

`meta.json`, with a namespace of its own, so that a signature made for something else is
not valid here. The file holds the project, the commit, the date of the build and the
checksum of every other file.

## What a check proves

1. The signature is whole, and of these bytes.
2. The key belongs to a signer that the reader trusts.
3. The metadata names the project that was asked for. A signed graph of another project
   is refused.
4. The build is not older than the last one accepted here. A signed graph that was put
   back is refused.

The date of the last accepted build is kept on each computer. A computer that never
fetched a graph of the project has nothing to compare with, so it cannot notice the
fourth case.

## Under `require`

- A copy that was fetched before the policy changed is refused, until `pull` checks it.
- So is a copy whose signer or key is no longer in `config.yml`.
- A graph built on this computer needs no signature.
- `publish` and `sync` do not send an unsigned graph to a store that requires
  signatures.

Under `warn` the same checks run, and a problem is a warning.

## Evidence

-
  [`src/security/signatures.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/signatures.ts),
  [`src/sync/pull.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/pull.ts),
  [`src/sync/local.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/local.ts)
-
  [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts):
  "the strictest of the policies of the user and of the store applies"
-
  [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts):
  "require keeps out unsigned and untrusted graphs, warn says so"
-
  [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts):
  "an older signed graph that is put back is noticed"
-
  [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts):
  "a signed graph copied to another project is noticed"
-
  [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts):
  "a store that requires signatures gets no unsigned graph"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "under require, a copy that was not verified is not used"
