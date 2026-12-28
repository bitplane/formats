---
id: animator-polygon
name: "Autodesk Animator polygon (PLY)"
also_known_as: ["Animator path"]
kinds: ["vector"]
extensions: ["ply"]
mime_types: []
platforms: ["DOS"]
developers: ["Yost Group", "Autodesk"]
first_released: "1989"
date_basis: "sourced: the README of the released source gives 1989 for the first release of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# Autodesk Animator polygon (PLY)

A shape or path made of points, saved by the drawing tools of Autodesk Animator and Autodesk Animator Pro. Both programs use the same layout. It has nothing to do with the Stanford PLY format for 3D models.

## How to recognise it

The byte at offset 7 is `99`, and the four bytes at offset 2 are zero. The length of the file is 8 bytes and 6 for each point.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Animator Pro](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/polytool.c) (C) | the program itself, whose source was released: reads and writes the files |
| [`READPOLY.POC`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/READPOLY.POC) (Poco, the program's own script language) | an example that draws the shape on the screen |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Animator Pro File Formats](https://github.com/AnimatorPro/docs/blob/8c6c59c41c4a33601e02a59c34dc0609ca2ff09b/text/pro/PJFILES2.rtf): the makers' text, section "PLY - Polygon Files"
- [Files of the first Animator](https://github.com/AnimatorPro/docs/blob/8c6c59c41c4a33601e02a59c34dc0609ca2ff09b/text/pro/FILES.DOC): an older text by the makers, section "Polygon and Path files"
- [`polytool.c`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/polytool.c), [`poly.h`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/inc/poly.h) and [`READPOLY.POC`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/READPOLY.POC) in the source of Animator Pro

## Samples

None recorded yet.

## Original software

- [Source of Animator Pro](https://github.com/AnimatorPro/Animator-Pro/blob/b1e3c5abcdaa757bdd758975e83cf088b4290b06/README.markdown)
- [Animator Pro 1.3a](https://archive.org/details/aa-13a), DOS, five disks. Not opened for this page

## Related formats

- [Animator Pro tween (TWE)](../a/animator-tween.md): holds two of these shapes
- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md), [Animator PIC/CEL](../a/animator-pic-cel.md), [Animator Pro PIC](../a/animator-pro-pic.md) and [Autodesk Animator palette (COL)](../a/animator-pro-col.md): the other files of these programs

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of points |
| 2 | 4 | 0 |
| 6 | 1 | 1 if the last point is joined to the first, else 0 |
| 7 | 1 | mark, 99h |
| 8 | 6 each | the points: x, y and z, 2 bytes each |

The numbers of a point are signed. z is always 0. The points are places on the screen, with 0, 0 in the top left corner. Colour, thickness and filling aren't in the file: the program uses its present settings.

## Open questions and notes

- The makers' text gives byte 6 the meaning "closed". The source that was released calls it reserved. The program takes from its own settings whether a shape is closed, not from the file.
- Nothing in the file says whether the points are the corners of a polygon or the points of a curve. The program lets the user load the same file either way.

## Sources

- Date: <https://github.com/AnimatorPro/Animator-Pro/blob/b1e3c5abcdaa757bdd758975e83cf088b4290b06/README.markdown>
- [Animator Pro File Formats](https://github.com/AnimatorPro/docs/blob/8c6c59c41c4a33601e02a59c34dc0609ca2ff09b/text/pro/PJFILES2.rtf)
- [Files of the first Animator](https://github.com/AnimatorPro/docs/blob/8c6c59c41c4a33601e02a59c34dc0609ca2ff09b/text/pro/FILES.DOC)
- [`polytool.c`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/polytool.c)
- [`poly.h`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/inc/poly.h)
- [`READPOLY.POC`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/READPOLY.POC)
