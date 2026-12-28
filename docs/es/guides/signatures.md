---
title: Firmas
description: Firma los grafos que publicas, elige en qué firmas confías y verifica un almacén.
---

# Firmas { #signatures }

Una firma dice quién publicó un grafo. Se hace con `ssh-keygen` sobre `meta.json`, que contiene
el proyecto, el commit y la suma de comprobación de cada fichero. Necesita OpenSSH 8.3 o
posterior.

## Firma lo que publicas { #sign-what-you-publish }

1. Elige una clave SSH. Una clave con frase de paso tiene que estar en el agente SSH: no se pide
   nada.
2. Indica su ruta en [`config.yml`](../reference/configuration.md#config-yml), o en
   `SHAREDGRAPH_SIGNING_KEY`. Da la ruta de un fichero de clave, nunca la clave.

    ```yaml title="config.yml"
    version: 1
    signing:
      key: /home/me/.ssh/id_ed25519
    ```

3. Publica: `sharedgraph publish` o `sharedgraph sync --full`.

Las dos admiten una ruta absoluta o una que empiece por `~/`. La versión 1.0.0 solo admite `~/` en
`SHAREDGRAPH_SIGNING_KEY`.

## Elige en quién confías { #choose-whom-you-trust }

```yaml title="config.yml"
version: 1
signing:
  policy: require                    # off (default), warn or require
  policies:
    github.com/acme: warn            # for the projects of one owner
  signers:                           # the keys you trust
    alice: ssh-ed25519 AAAAC3Nza...
```

| Política | Qué hace `pull` con un grafo sin firma de una clave de confianza |
| --- | --- |
| `off` | Lo acepta |
| `warn` | Lo acepta y lo avisa |
| `require` | Conserva la copia que tienes |

Los firmantes de confianza solo se leen de `config.yml`, nunca de un almacén: quien pueda
escribir en un almacén no debe elegir en quién se confía. Un almacén puede pedir una política
con `signatures: require` en `sharedgraph.yml`; se aplica la más estricta entre la suya y la
tuya, y un almacén que exige firmas no recibe ningún grafo sin firmar.

Con `require`, una copia se rechaza así, y las consultas también la rechazan:

```text
signature.untrusted: The graph is signed by a key that is not trusted.
hint: Add the public key under signing.signers in config.yml, if you trust it.
```

Las consultas solo usan una copia cuya firma se verificó al descargarla, de un firmante en el que
sigues confiando: después de activar `require`, ejecuta `pull`. Los grafos que construyes tú no
se comprueban.

## Verifica un almacén { #verify-a-store }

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

Sin `--all`, `verify` comprueba el grafo del proyecto actual. Comprueba el formato, las sumas,
los recuentos, el proyecto al que pertenece cada grafo, su firma y el
[escaneo de secretos](secrets.md), y termina con 1 ante cualquier problema. Con `--json`, cada
problema tiene uno de estos códigos: `graph.format`, `graph.checksum`, `graph.counts`,
`graph.version`, `graph.project`, `signature.missing`, `signature.invalid`,
`signature.untrusted`, `signature.replayed`, `signature.unavailable` o `secrets.found`.

## Grafos copiados o repuestos { #copied-and-replayed-graphs }

El `meta.json` firmado nombra su proyecto, así que un grafo copiado a otro proyecto se rechaza.
Un grafo firmado antiguo que se vuelve a poner lo detectan los equipos que vieron uno más nuevo:
rechazan un grafo construido antes del más nuevo que aceptaron. Un equipo que nunca lo vio no
puede saberlo. Para aceptar a propósito un grafo antiguo, publica una construcción nueva, o borra
`signed.json` en la carpeta del proyecto, dentro de `graphs` en la carpeta de Sharedgraph.
