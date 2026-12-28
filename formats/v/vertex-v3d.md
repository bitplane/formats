---
id: vertex-v3d
name: "Vertex V3D model"
also_known_as: ["V3D"]
kinds: ["3D model or scene"]
extensions: ["v3d"]
mime_types: []
platforms: ["Linux", "FreeBSD"]
developers: ["WolfPack Entertainment"]
first_released: "<=2001"
date_basis: "sourced limit: Vertex in the ports of FreeBSD, June 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "documentation", "date"]
---

# Vertex V3D model

3D models of Vertex 3D Model Assembler, a free modeller for game models on Linux and FreeBSD.

## How to recognise it

By the ending `.v3d`. It is said to be a hybrid text format. No signature was found.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Vertex (Linux, FreeBSD, GPL) | the program itself |
| 3D Object Converter (Windows, closed) | reads or writes it, by its history |

## Documentation

No description was found.

- [Vertex at FreshPorts](https://www.freshports.org/graphics/vertex/)
- [Vertex 0.1.15](https://nixbit.com/software/vertex-3d-model-assembler-review/) at NixBit
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

Vertex 0.1.15 is free software under the GPL. Its home, `http://wolfpack.twu.net/Vertex/`, no longer offers the source, by the note in the ports of FreeBSD. No other copy was found. The library that reads and writes the files, [V3D Library 0.1.14](https://nixbit.com/software/v3d-library-review/), is described at NixBit, but its link leads to the same home.

## Related formats

None known.

## Technical specification

A file can hold several models. The data is ordered in the way OpenGL takes it, as single shapes with points. Other programs can put data of their own into the file, inside the models and outside them.

## Open questions and notes

None recorded yet.

## Sources

- Date: [FreshPorts](https://www.freshports.org/graphics/vertex/), where the port was added on June 1, 2001
- [Vertex 0.1.15](https://nixbit.com/software/vertex-3d-model-assembler-review/)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)
