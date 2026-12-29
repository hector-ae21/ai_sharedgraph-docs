---
title: "ADR-009: Sign the metadata with SSH keys"
description: One signature over meta.json covers the whole graph, and ssh-keygen makes and checks it.
---

# ADR-009: Sign the metadata with SSH keys

| Attribute | Value |
| --- | --- |
| Status | In force in `1.3.0` |
| First version that shows it | `0.3.0`, released on 2026-12-28 ([changelog](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/CHANGELOG.md)) |

## Context

A checksum shows that a file is whole. It does not show who made it: whoever can write
the store can change the file and the checksum.

## Decision

`meta.json` is signed with `ssh-keygen`, in a namespace of its own. Since it holds the
checksum of every other file, the project and the date of the build, one signature
covers them all.

## Consequences

- The key can be one that a person already has for Git, also one in an SSH agent.
- Sharedgraph has no cryptography of its own, and does not read the key.
- OpenSSH 8.3 or newer is needed to sign and to check.
- The signature can be checked before the graph is expanded.
- A copy under the name of another project, or an older graph that is put back, can be
  noticed from what is signed.

## Evidence

-
  [`src/security/signatures.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/signatures.ts),
  [`src/storage/bundle.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/storage/bundle.ts)
-
  [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts):
  "a signed graph is accepted from a trusted signer"
-
  [`signatures.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/signatures.test.ts):
  "a signed graph copied to another project is noticed"
-
  [`hardening.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/hardening.test.ts):
  "the signature is checked before anything of a graph is expanded"
