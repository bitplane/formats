---
id: psc-p3d
name: "P3D (Pittsburgh Supercomputing Center)"
also_known_as: ["Pittsburgh Supercomputing Center 3D Metafile"]
kinds: ["3D model or scene"]
extensions: ["p3d"]
mime_types: []
platforms: ["Unix"]
developers: ["Pittsburgh Supercomputing Center"]
first_released: "<=1989"
date_basis: "sourced limit: the description speaks of \"current implementations of P3D (as of May 1989)\""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# P3D (Pittsburgh Supercomputing Center)

P3D is a scene format of the Pittsburgh Supercomputing Center, meant as a common form between scientific programs and different renderers. A file is a program in a small subset of Common Lisp that builds up a scene.

## How to recognise it

Text in the notation of Lisp, with expressions such as `(setq red (make-color :r 1.0 :g 0.0 :b 0.0))` and the word `snap`. By the center's own description a file should begin with a comment line `;P3D` and the number of the version of the format, for example `;P3D 2.1`.

## Versions and variants

None recorded.

## What opens it

The package P3D of the center has programs that draw these files, among them ones for the ray tracers Rayshade and ART, for Dore, PHIGS and Silicon Graphics' GL. It has source code, but whether it still builds on a computer of today was not tried. No newer reader was found.

## Documentation

- "The Pittsburgh Supercomputing Center 3D Metafile" by Joel Welling, January 1993: the file `doc/p3d_descr.doc` in the [package P3D 2.2](https://ftp.funet.fi/pub/graphics/packages/PSC/p3d/p3d_2_2.tar.Z)
- [Description in the Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/p3d/egff.htm)
- [P3D_DESC.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FP3D%2FP3D_DESC.TXT) and [P3D_GEN.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FP3D%2FP3D_GEN.TXT): Joel Welling's description of January 1993, and an overview, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

The folder `samples` of the [package P3D 2.2](https://ftp.funet.fi/pub/graphics/packages/PSC/p3d/p3d_2_2.tar.Z); the files were not opened for this page.

## Original software

[P3D 2.2](https://ftp.funet.fi/pub/graphics/packages/PSC/p3d/p3d_2_2.tar.Z), source code for Unix. The center keeps the copyright and asks that nobody passes the package on without its permission.

## Related formats

Other formats with the ending `p3d` have nothing to do with this one, for example [NHL Championship 2000 P3D picture](../n/nhl-championship-2000-p3d.md).

## Technical specification

A scene is a directed graph without loops. Its nodes are called "gobs". `def-gob` makes one from other gobs (`:children`), a matrix (`:transform`) and attributes (`:attr`). The same gob may be used in several places.

| Function | Shape |
|---|---|
| `sphere` | radius 1 around the origin |
| `cylinder` | radius 1, from z = 0 to z = 1 |
| `torus` | large and small radius, the hole lies along the z axis |
| `polyline`, `polymarker`, `polygon` | line, points and area through a list of corners |
| `triangle` | strip of triangles |
| `mesh` | list of corners and list of areas |
| `bezier` | curved surface with 16 corners |
| `text` | place, direction of the text, direction for up, and the letters |
| `light`, `ambient` | light at a place, light from everywhere |

- A point has x, y and z, with 0 as default. A colour has r, g, b (default 0.8) and a (default 1.0, opaque). A corner has a position and, if wanted, a colour and a normal.
- A material has the values `:ka`, `:kd`, `:ks`, `:exp`, `:reflect`, `:refract` and `:energy`.
- Attributes are the colour, the material, whether areas seen from behind are left out, and the height, font and line width of text.
- A camera has a position, the point it looks at, a direction for up (default: the y axis), an angle (default 56 degrees), a background colour and two depths. The depths are negative numbers (defaults −0.01 and −100).
- `snap` draws a gob with given lights and a camera. Everything before it only defines things.

The axes form a right-handed system. A matrix has the shift in its last column. Functions such as `make-translate` and `make-rotate` build matrices; angles are in degrees. The front of an area is the side from which its corners run counter-clockwise.

## Open questions and notes

- A file is a program, so a reader needs at least the part of Lisp that the center's own small interpreter "Alisp" knows.
- The description has a list of ready-made colours in which the mixed colours look swapped: yellow is given as green with blue, cyan as red with blue, and magenta as red with green. This may be a mistake in the text.
- A web search and a search on GitHub in December 2026 found no reader outside the package.

## Sources

- [Description in the Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/p3d/egff.htm)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
- Date: [P3D_DESC.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FP3D%2FP3D_DESC.TXT)
