---
id: t-square-drawing
name: "T-Square drawing"
also_known_as: ["TSquare"]
kinds: ["vector"]
extensions: ["drw", "seg"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["HIT Systems"]
first_released: ""
date_basis: ""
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

# T-Square drawing

Drawings of T-Square, a British drafting program for MS-DOS. Its notes say it was first published in 1984, as a port of a system for Hewlett Packard computers, and that supermarkets laid out their stores with it.

## How to recognise it

There is no signature. A `.drw` file is a multiple of 20 bytes long. The first number, in the old [Microsoft format for floating point](https://en.wikipedia.org/wiki/Microsoft_Binary_Format), is a whole number, the number of records plus 1.

`.drw` is used by many other programs.

## Versions and variants

- `.drw` is a drawing. Its name is a number, and the title and the date are in `DIRECT.DAT` in the same folder
- `.seg` is a symbol, with another head

The samples come with version 2.0, of 1991.

## What opens it

No open reader was found. T-Square (closed) reads and writes them, and can export to [DXF](../d/dxf-drawing-interchange-format.md).

## Documentation

The manual that comes with the shareware version tells how to use the program, and not how the files are made.

## Samples

- 17 drawings and 30 symbols in `DRAWINGS.ZIP` and `SEGMENTS.ZIP` of [`2562d.zip`](https://discmaster.textfiles.com/browse/10594/LibrisBritannia.cdr/graphics/cad_draw/2562d.zip)

## Original software

- Shareware version: `2562a.zip` to `2562d.zip` in [the same folder](https://discmaster.textfiles.com/browse/10594/LibrisBritannia.cdr/graphics/cad_draw)

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md)

## Technical specification

Worked out from the samples. All 17 drawings, 12,060 objects, were read to the end that their head gives, and nine were looked at as pictures. The program was not run or taken apart.

Numbers are in the Microsoft format for floating point, 4 bytes: 3 bytes of mantissa, low byte first, with the sign in the top bit, and the exponent plus 128. Coordinates are millimetres on the sheet.

### Head of a drawing

180 bytes, 45 numbers. Counted from 0:

| Number | Meaning |
|---|---|
| 0 | the next free record. Records are counted from 1 and the head takes the first 9, so objects begin at 10 |
| 2 to 10 | record where each kind begins, from circles to nodes, 0 if there are none |
| 32 | scale. Real length is the length on the sheet times this |
| 40 | same as 0 |

The others are probably settings, such as the size of the text and the spacing of the hatching. Records after the last one are leftovers.

### Records

20 bytes each: four bytes, then four numbers. An object takes one or more. In its first record the four bytes are:

| Byte | Meaning |
|---|---|
| 0 | 15 times the kind, plus the level, 1 to 15 |
| 1 | pen in the high half, type of line in the low half |
| 2 | depends on the kind |
| 3 | number of records in the object |

| Kind | Object | Records |
|---|---|---|
| 1 | line | 1: x, y of both ends |
| 2 | circle | 2, as for arcs |
| 3 | part of a circle | 2, as for arcs |
| 4 | arc | 2: x, y of the start and of the end, then x, y of the centre, and a point on the arc |
| 5 | hatched area | 1 for the box around it, the lines and arcs of the outline as records of their own, and 1 with a point, spacing and angle |
| 6 | symbol from a file | 2: x, y, scale in x and y, then the name in the first four bytes, and the box around it |
| 7 | symbol from memory | 2 or 3: x, y, scale in x and y, then the name in the first four bytes of the numbers, a number, and the origin of the symbol |
| 8 | text | 3 or more |
| 9 | dimension | 1: x, y of both ends of the line. With a text, 3 more, made as in kind 8 |
| 10 | node | 1: x, y |
| 12 | not known | 1, two points. Seen in one file |

**Arcs** go counterclockwise. The first four bytes of the second record are the angles of start and end: a byte with tens of degrees and a byte with tenths of a degree, for each. The points are more exact.

**Symbols from a file** have the angle in bytes 1 and 2 of the first record, in the same way. One in the samples is turned.

**Symbols from memory** have a number in byte 1. Many have no name, and then the shape isn't in the file.

**Text** has its number of characters in byte 2. The first record has the start and end of the bottom line, and the second those of the top line. The first four bytes of the second and third record are the width of a character and the height, with the top bit of the mantissa set. After them come the characters, that go on into the first four bytes of the records that follow.

**Dimensions** keep the value as text only. In 82 of 87 with a number it's the length of the line times the scale, within the rounding.

### Symbol files

The head is 180 bytes too. Numbers 0 and 1 are the origin, 2 and 3 the smallest and largest x, 5 and 6 the smallest and largest y, and 4 is the next free record. The objects are the same as in a drawing. The length can be a multiple of 128 instead of 20.

### DIRECT.DAT

Text in records of 78 bytes. After a first one for the folder there is one for each drawing: 30 bytes of title, the date in 8, a second text, and the length of the file plus 20. The program seems to find the drawing by the position in this list: record 2 is `2.DRW`.

## Open questions and notes

- Kind 12, and byte 2 of lines and dimensions
- The other numbers of the head
- The shapes of the symbols from memory without a name

## Sources

- Notes and quick manual of T-Square, in `2562a.zip`
- Layout: worked out for this page from the samples on DiscMaster, December 2026
