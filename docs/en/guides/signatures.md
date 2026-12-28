---
title: Signatures
description: Sign the graphs you publish, choose whose signatures you trust and verify a store.
---

# Signatures

A signature says who published a graph. It is made with `ssh-keygen` over `meta.json`, which
holds the project, the commit and the checksum of every file. It needs OpenSSH 8.3 or later.

## Sign what you publish

1. Choose an SSH key. A key with a passphrase has to be in the SSH agent: nothing is asked.
2. Name its path in [`config.yml`](../reference/configuration.md#config-yml), or in
   `SHAREDGRAPH_SIGNING_KEY`. Give the path of a key file, never the key itself.

    ```yaml title="config.yml"
    version: 1
    signing:
      key: /home/me/.ssh/id_ed25519
    ```

3. Publish: `sharedgraph publish` or `sharedgraph sync --full`.

Both take an absolute path or one that starts with `~/`. Version 1.0.0 accepts `~/` only in
`SHAREDGRAPH_SIGNING_KEY`.

## Choose whom you trust

```yaml title="config.yml"
version: 1
signing:
  policy: require                    # off (default), warn or require
  policies:
    github.com/acme: warn            # for the projects of one owner
  signers:                           # the keys you trust
    alice: ssh-ed25519 AAAAC3Nza...
```

| Policy | What `pull` does with a graph not signed by a trusted key |
| --- | --- |
| `off` | Takes it |
| `warn` | Takes it and says so |
| `require` | Keeps the copy you have |

Trusted signers are only read from `config.yml`, never from a store: whoever can write a store
must not choose who is trusted. A store can ask for a policy with `signatures: require` in
`sharedgraph.yml`; the stricter of its policy and yours applies, and a store that requires
signatures receives no unsigned graph.

With `require`, a copy is refused like this, and queries refuse it too:

```text
signature.untrusted: The graph is signed by a key that is not trusted.
hint: Add the public key under signing.signers in config.yml, if you trust it.
```

Queries only use a copy whose signature was verified when it was fetched, by a signer you still
trust: after you turn `require` on, run `pull`. Graphs you build yourself are not checked.

## Verify a store

```console
sharedgraph verify --all
```

```text
ok app d52eb9b774, signed by alice
failed core 1ab6cc7437
  signature.missing: The graph is not signed.
failed shop 6823f190f0
  signature.missing: The graph is not signed.
3 graphs: 2 with problems
```

Without `--all`, `verify` checks the graph of the current project. It checks format, checksums,
counts, the project each graph belongs to, its signature and the [secret scan](secrets.md), and
exits with 1 on any problem. With `--json` each problem has one of these codes: `graph.format`,
`graph.checksum`, `graph.counts`, `graph.version`, `graph.project`, `signature.missing`,
`signature.invalid`, `signature.untrusted`, `signature.replayed`, `signature.unavailable` or
`secrets.found`.

## Copied and replayed graphs

The signed `meta.json` names its project, so a graph copied to another project is refused. An
older signed graph that is put back is noticed by the computers that saw a newer one: they
refuse a graph built before the newest they accepted. A computer that never saw it cannot tell.
To accept an older graph on purpose, publish a new build, or delete `signed.json` in the folder
of the project under `graphs` in the Sharedgraph home.
