---
id: procad-plus-drawing
name: "ProCAD+ drawing"
also_known_as: ["CADet drawing", "ProCAD drawing"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Acorn RISC OS"]
developers: ["Minerva Software"]
first_released: ""
date_basis: "unknown"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# ProCAD+ drawing

Drawings and symbol libraries from ProCAD+, a 2D drawing program for Acorn computers with RISC OS.

## How to recognise it

- Begins with `PCAD`, then the number 6 as a 32-bit integer, low byte first.
- Older drawings, from CADet and ProCAD, begin with `MCAD` and the number 1.
- On the disc the files have RISC OS file type C33.

## Versions and variants

All ProCAD+ files seen have the number 6. A symbol library has the same layout as a drawing, with symbols and no objects.

CADet and ProCAD from Minerva Software came before ProCAD+, and their files begin with `MCAD`. The records are the same, but the head is different, and angles are in 1/32 degree. See below.

## What opens it

| Program | What it does |
|---|---|
| ProCAD+ (RISC OS) | makes and opens them; not tried |
| CADet, ProCAD (RISC OS) | make and open the older ones; not tried |

## Documentation

None found for the file. The demo has a list of the program's functions.

## Samples

- 8 drawings, 10 symbol libraries and 2 empty map sheets with symbols, with the demo on [Risc World 2](https://discmaster.textfiles.com/browse/11282)
- A drawing and a library of 49 map symbols from CADet, with its demo, in item [20936](https://discmaster.textfiles.com/browse/20936) on DiscMaster

## Original software

- A demo of ProCAD+ is on the same disc. It writes about its version 1.03 from 2001.

## Related formats

- The program also reads NTF and MasterMap map data from the Ordnance Survey.

## Technical specification

Worked out from the 20 files. Every record in all of them is read, to the last byte, and the 8 drawings were drawn and look right.

Numbers are 32-bit integers with the low byte first. A length of 1 is 1/46,080 inch, so 1 mm is 1,814.17. Coordinates are places on the sheet, and the scale is kept apart. Angles are in 1/1,024 degree, counter-clockwise.

### Head

| Offset | Contents |
|---|---|
| 0 | `PCAD` |
| 4 | 6 |
| 8 | where the symbols begin, 0 if there are none |
| 12 | where the objects begin |
| 16 | where the objects end; 4 bytes follow |
| 20 | 0 in drawings, 2 in libraries |
| 24, 28 | width and height of the sheet |
| 44 | title, lines separated by a vertical bar |
| 0x114 | scale, f64: 0.02 for 1:50 |
| 0x180 | probably the colours, 4 bytes each |
| 0x210 | 8 windows, 32 bytes each, with a name |
| 0x304 | layers, 28 bytes each: number, a byte that wasn't worked out, 0, 0, name. Then the text classes in the same form |

Only layers with a name are in the table. Objects can be on others.

### Records

Symbols and objects are rows of records. Each begins with its kind, its size in bytes and the box around it (left, bottom, right, top). Bits 11 and 30 of the kind are flags that weren't worked out. Then, in most kinds:

| Offset | Contents |
|---|---|
| 24 | u8 colour, u8 layer, u16 0; in texts the last two seem to be the class |
| 28 | u16 line style, u16 line width |

Line styles: the low four bits are 1 for a plain line, 2, 3 and 7 for others, 8 for a line with a width of its own, 14 for hatching and 15 for a filled area. Bits 4 and 6 are arrowheads at the ends.

| Kind | Object | Its own data |
|---|---|---|
| 0 | symbol | at 28 its size with this head and all its records, at 32 its origin, at 40 its name |
| 1 | text with a number, probably a measured one | as kind 10 |
| 2 | lines | at 36 the number of lines, at 40 the points, one more than that |
| 3 | circle, arc or ellipse | at 32 the centre, two radii, start, end and tilt. The second radius is 0 for a circle. The angles are directions on the sheet, also in a tilted ellipse. An arc with a negative radius runs the other way |
| 4 | Bézier curves | at 32 the number of curves, at 36 the points, 3 for each curve and one more |
| 5 | placed symbol | at 28 where the symbol is in the file (24 bits) and flags, at 32 the place, scale in x and y in 1/1,024, angle, name |
| 6 | group | at 24 a point, at 32 its members |
| 7 | point | at 24 as above, at 28 the place |
| 8 | picture | at 32 its head, at 64 a RISC OS sprite |
| 10 | text | at 32 the place, height, width, angle, direction of the upright, u8 font, u8 and u16 for alignment and class, then the text. A vertical bar starts a new line |
| 256 | end of the symbols | |
| 265 | names of the fonts | |

Hatching is a list of separate lines, two points each, and one more point, probably the one that the pattern starts from. So a reader doesn't have to work out the lines.

A dimension is a group of lines with arrowheads and a text.

Checks on the 8 drawings: all 150 placed symbols lead to a symbol with the same name, all 20 areas of hatching have an even number of points and lie in their box, and every circle, arc and ellipse fits its box.

### Older files, `MCAD`

The two files from CADet were read to the last byte with the records above. The drawing, a map, and all 49 symbols were drawn and look right. No placed symbols, groups or dimensions were in them.

| Offset | Contents |
|---|---|
| 0 | `MCAD` |
| 4 | 1 |
| 8, 12, 16 | as in ProCAD+: symbols, objects, end of the objects |
| 24, 28 | width and height of the sheet |
| 0x9C | colours, 4 bytes each: 0, red, green, blue. Colour 0 is white and 1 black |
| 0xDC | 8 windows, 32 bytes each, with a name from the 16th byte |
| 0x1DC | names of 32 layers, 24 bytes each |
| 0x4DC | names of 32 text classes, 24 bytes each |
| 0x7DC | symbols and objects |

In a text, offset 56 has a number from 0 to 3, probably the font, and the text begins at 60. The byte for the layer is 0 in every record.

## Open questions and notes

- The date. Minerva Software made CADet and ProCAD, and probably ProCAD+.
- The flags in the kind of a record, and the exact meaning of alignment and class in texts.
- Parallel lines, which the program has as an object, are not in the samples.

## Sources

- [DiscMaster](https://discmaster.textfiles.com/browse/11282)
