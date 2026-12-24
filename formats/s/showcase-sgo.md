---
id: showcase-sgo
name: "Showcase 3D object (SGO)"
also_known_as: ["Silicon Graphics Object", "IRIS Showcase SGO"]
kinds: ["3D model or scene"]
extensions: ["sgo"]
mime_types: []
platforms: ["IRIX"]
developers: ["Silicon Graphics"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "appendix C of the IRIS Showcase user's guide", "release date"]
---

# Showcase 3D object (SGO)

SGO is a simple binary format for coloured surfaces with normals. Silicon Graphics used it for 3D objects in its presentation program IRIS Showcase.

## How to recognise it

The first two bytes are `54 24` (hexadecimal). All numbers have the most significant byte first.

## Versions and variants

None recorded.

## What opens it

No program that opens these files today was found.

## Documentation

- [Description in the Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/sgo/egff.htm)
- The original description is appendix C of Silicon Graphics' "IRIS Showcase User's Guide"; not opened for this page

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

[Open Inventor scene](../o/open-inventor.md) is the later 3D format of the same company.

## Technical specification

After the two bytes of the signature come the parts of the object, one after another. Each begins with a 32-bit code.

| Code | Part |
|---|---|
| 1 | list of quadrilaterals |
| 2 | list of triangles |
| 3 | triangle mesh |
| 4 | end; only the code, and nothing after it |

A list goes on with a 32-bit count of the 32-bit words of its data, which does not include the code and the count itself. The data are the corners, each with nine 32-bit floats: the normal (x, y, z), the colour (red, green, blue) and the position (x, y, z). Four corners make a quadrilateral, three a triangle.

A mesh goes on with the size of its data, the size of the corners in words and the corners themselves, as above. After them come the instructions for the mesh: a 32-bit code, a count, and so many numbers of corners.

| Instruction | Meaning |
|---|---|
| 1 | begin a strip |
| 2 | swap the last two corners |
| 3 | end the strip and begin a new one |
| 4 | end of the mesh |

## Open questions and notes

The description contradicts itself in two places. It calls the record of a corner 18 bytes long, but nine floats of 32 bits take 36 bytes. And it gives the size of the mesh data in words in one place and in bytes in another. A real file would settle both. No second reader is known.

## Sources

- [Description in the Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/sgo/egff.htm)
