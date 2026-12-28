---
id: hoops-stream-file
name: "HOOPS Stream File (HSF)"
also_known_as: ["HOOPS Stream Format", "HOOPS 3D Stream Format"]
kinds: ["3D model or scene", "vector"]
extensions: ["hsf"]
mime_types: []
platforms: []
developers: ["Tech Soft 3D"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "software that opens it"]
---

# HOOPS Stream File (HSF)

3D models and 2D drawings for viewing and for sending over a network. It belongs to the HOOPS graphics library.

## How to recognise it

The text `;; HSF V`, then the version, such as `18.10`. To the format itself this is a comment.

## Versions and variants

- The number in the first line goes up with the library. No list of versions was found.

## What opens it

| Program | What it does |
|---|---|
| HOOPS Visualize 3DF (closed) | the maker's library |

## Documentation

- [HSF architecture](https://docs.techsoft3d.com/hoops/visualize-3df/general/hsf/HSF_architecture.html): the maker's description
- [Wikipedia, HOOPS 3D Graphics System](https://en.wikipedia.org/wiki/HOOPS_3D_Graphics_System)

## Samples

None recorded yet.

## Original software

- [HOOPS Visualize](https://www.techsoft3d.com/products/hoops/visualize), Tech Soft 3D: trial of the present library. Whether it still reads HSF was not checked

It was not opened for this page.

## Related formats

- [HOOPS Metafile](../h/hoops-metafile.md) is an older file of the same library

## Technical specification

- The file is a row of steps. Each one is an opcode, then its values.
- Numbers are little-endian; real numbers are 4-byte IEEE floats.
- An opcode for the end must be there.
- Parts can be compressed with zlib, between opcodes that start and stop it.
- A dictionary can tell where objects are, so that a viewer can fetch parts.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [HSF architecture](https://docs.techsoft3d.com/hoops/visualize-3df/general/hsf/HSF_architecture.html)
- [Wikipedia, HOOPS 3D Graphics System](https://en.wikipedia.org/wiki/HOOPS_3D_Graphics_System)
