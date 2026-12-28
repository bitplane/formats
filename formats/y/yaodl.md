---
id: yaodl
name: "YAODL (Yet Another Object Description Language)"
also_known_as: ["Yet Another Object Description Language", "Powerflip object"]
kinds: ["3D model or scene"]
extensions: ["ydl", "yaodl", "txt"]
mime_types: []
platforms: ["IRIX"]
developers: ["Silicon Graphics"]
first_released: "1996"
date_basis: "sourced limit: the published manual page was edited in November 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["original software", "second reader"]
---

# YAODL (Yet Another Object Description Language)

YAODL was made at Silicon Graphics for `powerflip`, a program that showed what the machines could do. It was never an official SGI format. A file is a tree of 3D objects written as text, with room for binary blocks.

## How to recognise it

There is no mark. A text file has objects of the form `(type value, value : property, property)`. Typical words are `indexpolygons`, `vertices`, `regularMesh` and `group`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Powerflip | the original viewer from Silicon Graphics |
| powerflip in `legacy_opengl_demo` | a new version of that viewer for present systems, made by studying the original program and written with the help of AI |

## Documentation

- [YAODL manual page, edited by Paul Bourke](https://paulbourke.net/dataformats/yaodl/)
- [Nondestructive Evaluation for Data Fusion](https://archive.org/details/DTIC_ADA364303), a report of May 1998: programs of the authors (`neut2ydl` and others) write surfaces from X-ray scans as `.ydl` files, and others (`ydl2cncc`, `ydl2ucd`) turn such files into other forms

## Samples

- [Models of powerflip](https://github.com/remileonard/legacy_opengl_demo/tree/d55d81b71c586b715b91b757ccc424764d707a93/data/powerflip): `beethoven.ydl`, `porsche.ydl`, `tricera.ydl`, `x29.ydl` and others
- [CUBE.YDL](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FSGIYAODL%2FCUBE.YDL), [DOUGHNUT.YDL](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FSGIYAODL%2FDOUGHNUT.YDL) and [XLOGO.YDL](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FSGIYAODL%2FXLOGO.YDL) on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

The original Powerflip was not found by name. It was one of the demos of Silicon Graphics, so these discs may hold it. That was not checked:

- [SGI Demos (IRIX)](https://archive.org/details/demos.tar)
- [General and Platform Demos 6.5.12](https://archive.org/details/SGIGeneralPlatformDemos6512)
- [IRIX 6.5 Applications, June 1998](https://archive.org/details/sgi-irix-6.5-applications-1998-june)

## Related formats

None known.

## Technical specification

The file is a list of objects with commas between them. An object is one of these:

| Form | Meaning |
|---|---|
| `(type a, b : p, q)` | object of a type with arguments, then a colon and its properties |
| `1 2 3` | list of whole numbers |
| `1.0 2.0` | list of decimal numbers; the decimal point is needed, whole numbers are not converted |
| `"text"` | string |
| `name = object` | names an object for later use |
| `name` | the object of that name |
| `{ … }` | limits names to the part between the braces |

A name has to be given before it is used. Comments stand between `/*` and `*/`, or follow a `#` at the start of a line.

| Type | Arguments |
|---|---|
| `group` | any objects; a property of a group needs as many items as the group has members |
| `vertices` | three numbers for each point |
| `polygons` | lists of points |
| `indexpolygons` | a `vertices` object, then `indices`, counted from 0 |
| `regularMesh` | rows and columns, then the points |
| `colors` | red, green, blue as decimal numbers |
| `normals` | three numbers each |
| `translates`, `scales` | three numbers each |
| `rotates` | angle in degrees, then the axis; right-handed |
| `nurbs` | S knots, T knots, three whole numbers (points in S, points in T, 3 or 4 values for each point), control points |
| `trimcurves` | knots, counts, points |
| `textures` | names of image files |
| `texcoords` | two numbers for each point |
| `contours` | a mode, a coordinate system (`eye` or `object`) and a plane |

**Binary objects.** Any object can be replaced by a binary one: the character `@`, the type name with a zero byte at the end, an 8-byte text or number field with the length in bytes, and the data. Lists of numbers use the type names ` float ` and ` int `, with a space before and after. Index lists have the number of lists, the length of each, then the indices. The data are in the byte order of the machine that wrote them, and the manual warns that such files can't be carried to other machines.

## Open questions and notes

- The manual gives 8 bytes for the length of a binary object. The new powerflip reads 4 bytes there, and reads all numbers as big-endian.
- The new powerflip allows an indexed list, `float` and `int` as binary objects, and nothing else.

## Sources

- [YAODL manual page, edited by Paul Bourke](https://paulbourke.net/dataformats/yaodl/)
- [The parser of the new powerflip](https://github.com/remileonard/legacy_opengl_demo/blob/d55d81b71c586b715b91b757ccc424764d707a93/src/powerflip/yaodl.c) and [its description](https://github.com/remileonard/legacy_opengl_demo/blob/d55d81b71c586b715b91b757ccc424764d707a93/src/powerflip/README.md)
- [Nondestructive Evaluation for Data Fusion](https://archive.org/details/DTIC_ADA364303)
- [Models of powerflip](https://github.com/remileonard/legacy_opengl_demo/tree/d55d81b71c586b715b91b757ccc424764d707a93/data/powerflip)
