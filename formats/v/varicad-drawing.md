---
id: varicad-drawing
name: "VariCAD drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["dwb", "bkb"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["VariCAD"]
first_released: "~1988"
date_basis: "estimate, with a sourced limit of >=1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["variCADDrawing"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification"]
---

# VariCAD drawing

Drawings from VariCAD, a CAD program for mechanical engineering made in the Czech Republic since 1988.

## How to recognise it

TrID knows the files by the bytes `87 01 00` after a first byte that changes with the version.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| | in files from 1995 on | Files start with `32` | the files |
| VariCAD 8 | in files from 1998 on | Files start with `33` | [TrID definitions](https://mark0.net/soft-trid-e.html), the files |
| VariCAD 2005 and before | in files from 2002 on | Files start with `34`. Part of the 3D data is scrambled | the files |
| VariCAD 2012 | 2012 | Files start with `38` | as above |
| VariCAD 2020 | 2020 | Files start with `4C` | as above |

## What opens it

| Program | What it does |
|---|---|
| VariCAD Viewer (Windows, Linux; free, closed) | the maker's own viewer |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- 200 files on [DiscMaster](https://discmaster.textfiles.com/search?format=variCADDrawing), dated 1995 to 2005. Most are parts that came with the program

## Original software

- [VariCAD 7.0 for Linux](https://archive.org/details/varicad70linux) (2000)

## Related formats

None recorded yet.

## Technical specification

No description of the bytes was found. This was worked out from 55 files that start with `32`, `33` or `34`; the program was neither run nor taken apart. In all 55 the 5,019 flat objects can be read one after another to their end. 14 drawings were drawn and look right, and one 3D model.

Numbers have the low byte first. y points up, angles are in degrees, anticlockwise. Letters in Czech files are in code page 852 or one like it.

### Order of the file

1. `32`, `33` or `34`, then `87 01 00`.
2. In drawings (`.dwb`): settings, then the layers. Each has 26 bytes: a name of 20 bytes, then three u16. Blocks (`.bkb`) don't have this part. No length was found for it, so the first object had to be searched for.
3. The flat objects, then 18 bytes of 0.
4. In drawings with 3D: a second part, with solids.

### Flat objects

| Offset | Meaning |
|---|---|
| 0 | u8 type, and `80` added in a few |
| 1 | u8 0, or `48` |
| 2 | u16 layer |
| 4 | u16 line type |
| 6 | u16 colour |
| 8 | u16 0 |
| 10 | u16 number of short values |
| 12 | u16 number of letters |
| 14 | u16 number of floats |
| 16 | u16 0 |
| 18 | 8 more bytes in files that start with `33` or `34` |
| next | the short values (u16), the letters, then the numbers |

The numbers are 4-byte floats, but 8-byte floats in types 3 and 11, and in type 2 when its second short value is 0.

| Type | Object | Data |
|---|---|---|
| 2 | line of one or more pieces | first short value: number of points. x, y of each |
| 3 | circle or arc | x, y, radius, start and end angle |
| 4 | not known, with several lists | |
| 5 | arrow or centre line | two points, then two sizes |
| 6 | hatching | points, two for each finished line |
| 7 | text | x, y, height, angle, slant, width, and two more; x, y again |
| 8 | dimension | below |
| 11 | part from a library | its name, then points where it is joined to others, and a direction |
| 13 | attribute | its value, the value again, the name of the attribute, and a unit, each with a 0. Numbers as in type 7 |

**Dimensions** have the text, its position, and the finished lines and arrows. In between are 8-byte floats that the count at 14 leaves out: 16 bytes for lengths, 24 for a radius and 64 for an angle.

In the drawings of standard parts, the text of a dimension is a name such as `d1`, `l` or `b` and not a number. The program has tables with the sizes of the parts under these names.

### Solids

Only one 3D drawing that starts with `32` was studied: a small table with bolt holes, with 138 lines and arcs and 36 solids.

The part starts with 24 bytes, u32 highest number of a line or arc, u32 next number for a solid, u32 8, and then the view. The lines and arcs come next. They are as in the flat part, with a u32 number after the first 18 bytes, and they are the flat outlines that solids are made from.

Then come the solids. The outline and the solid's data are in the file as such:

| Offset | Meaning |
|---|---|
| 0 | 9 floats of 8 bytes: a matrix, row by row |
| 72 | 3 floats: x, y, z |
| 128 | float: height, for a solid that is an outline moved along its z |
| later | u32 number of the solid; the numbers of the solids that are cut out of it, 16 bytes each; and u32 number of lines of the outline and number of its first line |

The bytes before the matrix hold the kind of solid (1 is an outline moved along z, others are holes and rounded edges) and the number of cuts. So a plate with 13 holes and roundings is a plate with a list of 13 other solids, and each of those has its own outline and place. The finished faces are not in the file.

In files that start with `34` most of the solids' data is scrambled.

## Open questions and notes

- The solids were studied in one file only. Which numbers of a solid mean what is known for simple extrusions, not for holes and rounded edges.
- The scrambled part of the newer files was left alone.
- Lines of type 4 (seen in symbol tables) and the numbers of dimensions were not worked out.
- The date is a limit: work on the program began in 1988. When it first used this file format was not found.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (VariCAD Drawing (generic))
- <https://archive.org/details/varicad70linux>
- [Wikipedia: VariCAD](https://en.wikipedia.org/wiki/VariCAD)
