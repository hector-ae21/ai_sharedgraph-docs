---
title: Secretos
description: Qué busca el escaneo de secretos de Sharedgraph, qué hace cuando encuentra algo y cómo permitir una falsa alarma.
---

# Secretos { #secrets }

`publish`, `sync` y `verify` leen un grafo, sus metadatos y su informe y buscan claves privadas, claves y
tokens de servicios habituales, contraseñas en URL y valores de aspecto aleatorio asignados a
nombres como `password`, `token` o `secret`. Un grafo con un hallazgo no se publica, tampoco con
`--force`. El mensaje nombra el fichero y el tipo, nunca el valor.

Un grafo puede contener texto del código: graphify conserva comentarios y docstrings, así que un
secreto escrito en uno de ellos llega al grafo.

```console
sharedgraph publish
```

```text
secrets.found: The graph of shop holds what looks like secrets: assigned-secret in graph.json.gz (tools/sync.py) [sg1-125d7fdc285533a183fe7e090210e468]; assigned-secret in graph.json.gz (tools/sync.py) [sg1-32b5dd42fe86cdedaa191bcf9895dd15]; assigned-secret in report.md [sg1-dc10c5367501baf5b25d487b4d5d09f2].
hint: Remove them from the project, or list the fingerprints of false alarms under allow in sharedgraph.yml.
```

## Cuando el hallazgo es real { #when-the-finding-is-real }

1. Revoca el secreto donde se emitió.
2. Quítalo del proyecto y confirma el cambio.
3. Ejecuta de nuevo `sharedgraph build` y `sharedgraph publish`, o `sharedgraph sync`.

Las claves privadas y los tokens conocidos no se pueden permitir.

## Cuando es una falsa alarma { #when-it-is-a-false-alarm }

1. Revisa el fichero que nombra el mensaje.
2. Añade las huellas en `allow` dentro de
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

3. Publica de nuevo.

La huella se calcula con el lugar (proyecto, fichero, tipo, nombre y el texto alrededor del
valor) y con nada del valor, así que no sirve para adivinarlo. Eso también significa que un
valor nuevo en el mismo lugar sigue permitido.

!!! warning
    El escaneo es una red de seguridad, no una prueba de que un grafo no contenga secretos.
