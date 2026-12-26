---
id: powercadd-powerdraw-drawing
name: "PowerCADD and PowerDraw drawing"
also_known_as: ["PowerDraw drawing"]
kinds: ["vector"]
extensions: ["pcadd"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Engineered Software"]
first_released: "1987"
date_basis: "sourced; first release of the program"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1200", "fmt/1201"]
  wikidata: []
  loc: []
  dexvert: ["powerDraw"]
opened_by: "closed program only"
status: researched
needs: []
---

# PowerCADD and PowerDraw drawing

Drawings from PowerDraw, a 2D CAD program for the Macintosh by Engineered Software, and from PowerCADD, its later name.

## How to recognise it

- Begins with `Pd%4` (`50 64 25 34`), then the version as u16, twice.

The version is a decimal number: 0x0226 is 550 and 0x028A is 650, probably 5.50 and 6.50.

## Versions and variants

| Version number in the file | Where it was found | What changed |
|---|---|---|
| 550 | an example drawing on the CD of the PowerCADD 3.0 demo | whole numbers of 1/65,536 point, no marks between the sections |
| 650 | drawings of PowerCADD 3.0 | 64-bit floating point, with marks in text between the sections |

Other versions were not seen.

## What opens it

| Program | What it does |
|---|---|
| PowerDraw and PowerCADD | their own format |

## Documentation

None found.

- [PowerCADD on Wikipedia](https://en.wikipedia.org/wiki/PowerCADD): about the program

## Samples

- 5 drawings on the CD of [Macworld, February 1997](https://discmaster.textfiles.com/browse/23814), with the PowerCADD 3.0 demo

## Original software

- The PowerCADD 3.0 demo is on the same CD.

## Related formats

- [MacDraft drawing](../m/macdraft-drawing.md): another drafting program for the Macintosh

## Technical specification

Worked out from the 5 samples. All five are read to the last byte, and the pictures look right: a floor plan, a ceiling plan with details, two sheets with pictures of gardens and streets, and a level of a concert hall with its seats. The names of fields are this page's own.

Numbers have the high byte first. Coordinates are points, 1/72 inch, and y points down. The objects are in the file's data. The names of the layers, their scales, the colours, line widths, dashes, patterns and named views are in the Mac's resource fork, which has to be kept with the file.

The head has 512 bytes. It was not worked out.

### Version 650

Text marks, each with its length in a byte before it, divide the file:

| Mark | Meaning |
|---|---|
| `(SB)`, list, `(SE)` | probably symbols; empty in all samples. 4 bytes follow |
| `(Lr#nB)`, list, `(Lr#nE)` | layer n |
| `(GB)`, list, `(GE)` | at the end; its use is not known |

A list is `(LB#n)`, u32 number of objects, the objects, `(LE#n)`.

An object has 64 bytes:

| Offset | Meaning |
|---|---|
| 0 | flags |
| 2 | 6 bytes, left over from memory in some files |
| 8 | box or two ends: x1, y1, x2, y2 as f64 |
| 40 | u8 probably number of the line width |
| 41 | u8 probably number of a pattern or colour |
| 42 | u8 probably number of a pattern or colour |
| 43 | u8 probably number of the fill pattern |
| 44 | u8 probably number of a colour |
| 45 | u8 probably number of a colour |
| 46 | u8 0 to 4, not known; perhaps dashes or arrows |
| 47 | u8 kind |
| 56 | for a line, two bytes: if they are the same the line goes from x1, y1 to x2, y2, otherwise from x1, y2 to x2, y1 |

All kinds but 2, 4, 9 and 19 have u32 length and data after them.

| Kind | Object | Data |
|---|---|---|
| 1 | text | box, settings of a Macintosh text with font, size and style for each piece, then the letters in Mac Roman |
| 2 | line | none |
| 3 | dimension | two measured points as i32 in 1/65,536 point, settings, then the text |
| 4 | rectangle | none |
| 5 | turned rectangle | box before turning as four f64, angle f64 in radians, anticlockwise |
| 8 | arc | box of the whole ellipse as four f64, f64 angle of the box, start and sweep in radians, clockwise from the right |
| 9 | ellipse | none |
| 11 | polygon | u16 length, 2 bytes, box, then points as f64 |
| 12 | curve | the same, probably with Bézier points |
| 16 | group | 8 bytes, a name if the first of the next bytes is 0 (u32 length and name), then a list |
| 19 | point | none |
| 23 | many lines | four i32 in 1/65,536 point for each line; probably hatching |
| 27 | picture | 20 bytes, then u32 length and a PICT |
| 28 | picture with PostScript | 40 bytes, then a PICT and an EPS, each with u32 length |

In the text of a dimension, `^` stands on both sides of the number that the program worked out. `8'-6" A.F.F.^` has typed text and no such number. A whole dimension is a group of five: the dimension and four lines or arrows, any of which can be missing.

### Version 550

After the head comes a u32, 0 in the sample, and then one block for each layer, without marks. A block is u32 length in bytes and then all its objects, 42 bytes each. The data of all of them follow, in the same order. A group's data are 8 bytes; the last four are not 0 if a name follows as u32 length and text. Then its own block follows. At the end is the block with the leftover objects and the text `The End.`.

| Offset | Meaning |
|---|---|
| 0 | flags |
| 2 | box or two ends: x1, y1, x2, y2 as i32 in 1/65,536 point |
| 18 | the eight bytes from 40 to 47 of version 650 |
| 34 | the two bytes that say which way a line goes |

The kinds are the same; 255 is an empty place in a dimension and has no data. A turned rectangle has i16 degrees. An arc has a box, then i32 angle of the box, start and sweep, in 1/65,536 degree.

### The resource fork

| Resource | Meaning |
|---|---|
| `Layr` 1 | one entry for each layer, 56 bytes in version 650 and 52 in 550: f32 scale at 0, name with its length at 6. A scale of 96 is 1/8 inch to the foot |
| `View` 1 to 15 | named views: name and a scale and place |
| `DSht` | named drawing sheets, 40 bytes each: name with its length, then the same as in a view |
| `Shee` 0, 1 and so on | probably for the sheet with that number: 12 bytes for each layer, with u16 number of the layer at 2 and u8 1 or 0 at 4, probably shown or not |
| `DIMS`, `PENs`, `DASH`, `AROW`, `PATS`, `pltt` | tables for dimensions, line widths, dashes, arrows, patterns and colours; not read |

Sheets were in one sample only. In 7 of its 22 sheets, the entry for a layer called `ROOM NAMES` is 0.

## Open questions and notes

- Which numbers at 40 to 46 belong to which table.
- The 16 to 40 bytes in front of pictures, and the settings of dimensions.
- Whether symbols are kept in `(SB)`.

## Sources

- Date: <https://en.wikipedia.org/wiki/PowerCADD>
- [DiscMaster](https://discmaster.textfiles.com/browse/23814)
