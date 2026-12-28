---
id: performer-phd
name: "Silicon Graphics polyhedron (PHD)"
also_known_as: ["PHD"]
kinds: ["3D model or scene"]
extensions: ["phd"]
mime_types: []
platforms: ["SGI IRIX"]
developers: ["Silicon Graphics"]
first_released: "<=1995"
date_basis: "sourced limit: the IRIS Performer guide of 1995 describes the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# Silicon Graphics polyhedron (PHD)

Regular solid bodies as text, such as the tetrahedron. The shapes come from work by Andrew Hume and from the program Kaleido by Zvi Har'El. Only the shape is stored, without colour or other looks.

## How to recognise it

The first word is `file`, with the name of the file after it. The line `object.begin` follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| IRIS Performer (IRIX, closed) | came with a loader for it, in source code |

## Documentation

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (Silicon Graphics, 1995), chapter 9: the description of the format

## Samples

None recorded yet.

## Original software

- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2) (December 1997), for IRIX 6.2 and later: SGI's toolkit with the loader and its source code
- [IRIS Performer 2.2](https://archive.org/details/SGIIRISPerformer22), another copy

None of them was opened for this page.

## Related formats

- [PHD (Netlib polyhedra)](../p/phd-netlib.md): another format for polyhedra with the same ending

## Technical specification

A text file. The first word of a line says what the line holds.

| Word | Meaning |
|---|---|
| `file` | name of the file, once at the beginning |
| `object.begin`, `object.end` | one body; a name in quotation marks can follow the first |
| `polygon.begin`, `polygon.end` | one face, with three or more corners |
| `vertex` | x, y and z of a corner |

```
file 000.phd
object.begin "tetrahedron"
polygon.begin
vertex -0.090722 -0.366647 0.925925
vertex 0.544331 -0.628540 -0.555555
vertex 0.453608 0.890430 0.037037
polygon.end
```

This is the beginning of the example in the guide.

## Open questions and notes

- The source code of the loader is on the disc of IRIS Performer 2.2. It was not opened; it would settle the open points.

## Sources

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)
