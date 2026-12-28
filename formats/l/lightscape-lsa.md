---
id: lightscape-lsa
name: "Lightscape LSA"
also_known_as: ["LSA"]
kinds: ["3D model or scene"]
extensions: ["lsa"]
mime_types: []
platforms: ["SGI IRIX"]
developers: ["Lightscape Technologies"]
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

# Lightscape LSA

A finished scene of Lightscape as plain text. Lightscape computed how light spreads in a room, and each corner of a surface has the colour that the light gives it. LSA is the simple form; the binary LSB form has more in it.

## How to recognise it

By the ending `.lsa`. It is a text file without a signature. The first four lines are a matrix of 4 × 4 numbers, and the next line has four counts.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Lightscape Visualization System (IRIX, closed) | made the files |
| IRIS Performer (IRIX, closed) | came with a loader for it, in source code |

## Documentation

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (Silicon Graphics, 1995), chapter 9: the description of the format

## Samples

None recorded yet.

## Original software

- [Lightscape Visualization System 1.0](https://archive.org/details/lightscape_vs) (1994), for IRIX
- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2) (December 1997), for IRIX 6.2 and later: SGI's toolkit with the loader and its source code
- [IRIS Performer 2.2](https://archive.org/details/SGIIRISPerformer22), another copy

None of them was opened for this page.

## Related formats

- [Lightscape LSB](../l/lightscape-lsb.md): the binary form
- [Lightscape preparation and block files](../l/lightscape-preparation-files.md): scenes before the light is computed

## Technical specification

1. A matrix of 4 × 4 numbers, the view at the start.
2. A line with four counts: triangles, quadrilaterals, triangle meshes, quadrilateral meshes.
3. The shapes:

| Shape | Written as |
|---|---|
| triangle | `t`, then x, y, z and colour for each of 3 corners |
| quadrilateral | `q`, then x, y, z and colour for each of 4 corners |
| triangle mesh | `tm` and a number, then a line with x, y, z and colour for each corner |
| quadrilateral mesh | `qm` and a number, then the same |

A colour is one decimal number, packed as the IRIS GL function `cpack` takes it. The corners go round counter-clockwise. There are no normals.

The guide prints the first lines of the example `chamber.0.lsa`, which has 1782 triangles and 4751 quadrilaterals.

## Open questions and notes

- What the number after `tm` and `qm` counts is not said in the guide.
- The source code of the loader is on the disc of IRIS Performer 2.2. It was not opened; it would settle the open points.

## Sources

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)
