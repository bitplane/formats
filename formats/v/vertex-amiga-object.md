---
id: vertex-amiga-object
name: "Vertex object (Amiga)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["3d"]
mime_types: []
platforms: ["Amiga"]
developers: ["The Art Machine"]
first_released: "<=1993"
date_basis: "sourced limit: [the demo of version 2.0](https://aminet.net/package/gfx/3d/Vertex2.0_Demo) reached Aminet on 10 July 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# Vertex object (Amiga)

Objects in the own binary format of Vertex, a 3D modeller for the Amiga by Alex D. DeBurie.

## How to recognise it

An IFF file: `FORM`, four bytes of length, then `3DDDOBJE` ([TrID list](https://mark0.net/soft-trid-deflist--.html), from 8 files). Many other programs use `.3d`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Vertex (Amiga, closed) | the program itself; it also handles objects of Imagine, LightWave and Caligari |

## Documentation

- [Read-me file of the 2.0 demo](https://morphos.aminet.net/gfx/3d/Vertex2.0_Demo.readme): what changed in this version

## Samples

None recorded yet.

## Original software

- [Vertex 2.0 demo](https://aminet.net/package/gfx/3d/Vertex2.0_Demo) on Aminet. Its read-me hints that saving is left out

## Related formats

- [ILBM](../i/ilbm.md): the best known file built on the same IFF frame

## Technical specification

Not described. TrID's strings name the parts `ATTR`, `AXIS`, `COLR`, `EDGE`, `FACE`, `HAND`, `HIGH`, `LOCA`, `REFL`, `TRAN` and `VERT`.

## Open questions and notes

None recorded yet.

## Sources

- [Read-me file of the 2.0 demo](https://morphos.aminet.net/gfx/3d/Vertex2.0_Demo.readme)
