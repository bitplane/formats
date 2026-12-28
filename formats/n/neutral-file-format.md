---
id: neutral-file-format
name: "Neutral File Format (NFF)"
also_known_as: ["NFF", "Extended Neutral File Format", "ENFF", "SPD scene"]
kinds: ["3D model or scene"]
extensions: ["nff", "enff"]
mime_types: []
platforms: []
developers: ["Eric Haines"]
first_released: "1988"
date_basis: "sourced: the description is dated 3 October 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Neutral File Format (NFF)

A small text format for scenes, made to compare ray-tracing programs with each other. Eric Haines designed it for his Standard Procedural Databases, a set of programs that write test scenes of any size. It can only describe a few shapes, on purpose: everyone should be able to write a reader in an afternoon.

Another format called NFF, from the company Sense8, has nothing in common with this one: see [Sense8 NFF (WorldToolKit)](../s/sense8-nff.md).

## How to recognise it

Text without a signature. Each entity starts with a letter at the start of a line; a scene normally begins with a line holding only `v`, followed by lines that start with `from`, `at` and `up`. A file from Sense8 has the word `nff` on its first line instead.

## Versions and variants

| Name | Date | What changed |
|---|---|---|
| NFF | 1988 to 1992 | the basic format; version 3.1 of the text is dated 2 November 1992 |
| ENFF | 16 April 1993 | a proposal that adds curved surfaces (Bezier and NURBS), brighter or darker lamps and an ambient factor; the text doesn't name its author |

## What opens it

| Program | What it does |
|---|---|
| Assimp | open library; reads basic NFF and also the Sense8 format |
| SPD programs | the original programs write such scenes; their source is free |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Eric Haines: NFF description, version 3.1](https://paulbourke.net/dataformats/nff/nff1.html)
- [The extended format, ENFF](https://paulbourke.net/dataformats/nff/enff.html)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/NFF/NFFLoader.cpp)
- [`NFF.DOC`](http://cd.textfiles.com/graphics16000/FORMATS/NFF/NFF.DOC): an older text by the same author, version 3.0 of December 1990
- [NFF.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FNFF%2FNFF.TXT): version 3.1, November 1992, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

None recorded yet.

## Original software

The Standard Procedural Databases are published by their author: <https://github.com/erich666/StandardProceduralDatabases>.

## Related formats

- [Sense8 NFF (WorldToolKit)](../s/sense8-nff.md): same ending, different format
- [Materials and Geometry Format (MGF)](../m/mgf-materials-and-geometry-format.md): a later and much richer exchange format for renderers

## Technical specification

Numbers are written as text. The coordinate system is right-handed.

| Line | Meaning |
|---|---|
| `v` | the view; followed by six lines: `from x y z`, `at x y z`, `up x y z`, `angle` (whole field of view in degrees), `hither` (distance of the near plane) and `resolution` (width and height in pixels) |
| `b r g b` | background colour; parts from 0 to 1 |
| `l x y z [r g b]` | a lamp at a point, with an optional colour |
| `f r g b Kd Ks Shine T index` | the material of all shapes that follow: colour, diffuse and specular part, size of the highlight, transparency, index of refraction |
| `c` | a cylinder or cone, on two further lines: base point and radius, then end point and radius |
| `s x y z r` | a sphere |
| `p n` | a flat polygon with `n` corners, one `x y z` per line |
| `pp n` | a patch: each corner has a point and a normal on one line |
| `#` | a comment |

A cone has no lids. Two negative radii mean that only its inside can be seen, and so does a negative radius of a sphere. Seen from the front, the corners of a polygon run counter-clockwise, and the first two edges must form a convex corner. The view and the lamps have to come before the shapes.

**ENFF adds:**

| Line | Meaning |
|---|---|
| `l x y z I r g b` | the intensity, 0 to 1, comes before the colour |
| `f` with a ninth value | the ambient factor, 0.2 if it is left out |
| `pb u v` | a Bezier patch of degree `u` by `v`, followed by (u+1) × (v+1) points |
| `pn` | a NURBS surface: degrees, number of knots and number of points for both directions, then both lists of knots and the points as `x y z w`; it ends with `pn_end` |
| `pnn` | the same without weights |

A NURBS surface may contain trimming curves. Each has its order, number of knots, number of points, the knots and the points.

## Open questions and notes

Assimp also accepts an entity `tpp`, a patch whose corners have texture coordinates too. It is in neither of the two descriptions.

Assimp reads the basic shapes; the Bezier and NURBS parts of ENFF weren't found in it, and no other reader for them was looked for.

## Sources

- [Eric Haines: NFF description, version 3.1](https://paulbourke.net/dataformats/nff/nff1.html)
- [The extended format, ENFF](https://paulbourke.net/dataformats/nff/enff.html)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/NFF/NFFLoader.cpp)
- [`NFF.DOC`, version 3.0](http://cd.textfiles.com/graphics16000/FORMATS/NFF/NFF.DOC)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
