---
title: The secret scan
description: What Sharedgraph 1.x looks for before a graph leaves the computer, and what can and cannot be allowed.
---

# The secret scan

A graph has no source code, but it has names, and an engine can put text of a file in
it. The scan reads the bundle just before it is signed and published.

<div class="site-diagram" role="region" aria-label="Scrollable UML activity diagram of the secret scan" tabindex="0" markdown>

![Known keys and tokens always stop the publication; other findings have a fingerprint and pass when the store allows it](../../../assets/diagrams/secret-scan.svg){ width="455" height="719" }

</div>

[Open the PlantUML source](../../../assets/diagrams/sources/secret-scan.puml)

## Two kinds of findings

| Finding | Can be allowed | Why |
| --- | --- | --- |
| A private key, or a token with a known form | No | Its form is enough to know what it is |
| A JSON web token, a password in a URL, or a random value under a name such as `password` | Yes, by its fingerprint | It can be an example, or a name that only looks like one |

Placeholders, code and short values are not findings. The guide on
[secrets](../../guides/secrets.md) says what to do with each one.

## The fingerprint

It is a digest of the project, the file, the kind, the name and the text around the
value, with the value masked. So it can be published in `sharedgraph.yml` without
helping anyone to guess the secret.

It names a place. A new value in the same place stays allowed.

## Where it runs

| Command | Scan |
| --- | --- |
| `publish`, also with `--dry-run` and with `--force` | Stops at a finding |
| `sync` | The project fails, and the others go on |
| `verify` | Lists the findings of a published graph |
| `pull` | Does not scan |

A message names the file and the kind. It never holds the value.

## Evidence

-
  [`src/security/secrets.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/security/secrets.ts),
  [`src/sync/publish.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/src/sync/publish.ts)
-
  [`secrets.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/secrets.test.ts):
  "known keys and tokens are found by kind and cannot be allowed"
-
  [`secrets.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/secrets.test.ts):
  "names, placeholders and code are not taken for secrets"
-
  [`secrets.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/secrets.test.ts):
  "a fingerprint holds nothing of the value and names the place"
-
  [`secrets.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/secrets.test.ts):
  "a graph with a secret is not published until the place is allowed"
-
  [`content.test.ts`](https://github.com/hector-ae21/ai_sharedgraph/blob/v1.x/test/security/content.test.ts):
  "hostile text is scanned in linear time"
