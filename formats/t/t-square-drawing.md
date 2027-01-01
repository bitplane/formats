---
id: t-square-drawing
name: "T-Square drawing"
also_known_as: ["TSquare"]
kinds: ["vector"]
extensions: ["drw", "seg"]
mime_types: []
platforms: ["DOS"]
developers: ["HIT Systems"]
first_released: "1984"
date_basis: "sourced: the program's own notes say that it was first published then"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["versions"]
---

# T-Square drawing

Drawings of T-Square, a British drafting program for MS-DOS. Its notes say it was first published in 1984, as a port of a system for Hewlett Packard computers, and that supermarkets laid out their stores with it.

## How to recognise it

There is no signature. A `.drw` file is a multiple of 20 bytes long. The first number, in the old [Microsoft format for floating point](https://en.wikipedia.org/wiki/Microsoft_Binary_Format), is a whole number, the number of records plus 1.

`.drw` is used by many other programs.

## Versions and variants

- `.drw` is a drawing. Its name is a number, and the title and the date are in `DIRECT.DAT` in the same folder
- `.seg` is a symbol, with another head

The samples come with the shareware version, which calls itself 2.3 SS, of December 1990. `TSQUARE2.0` stands only in `DIRECT.DAT`.

## What opens it

No open reader was found. T-Square (closed) reads and writes them, and can export to [DXF](../d/dxf-drawing-interchange-format.md) and HPGL. In the DXF the layer is the line type, and levels, pens and the scale are lost.

## Documentation

The manual that comes with the shareware version tells how to use the program, and not how the files are made.

## Samples

- 17 drawings and 30 symbols in `DRAWINGS.ZIP` and `SEGMENTS.ZIP` of [`2562d.zip`](https://discmaster.textfiles.com/browse/10594/LibrisBritannia.cdr/graphics/cad_draw/2562d.zip)

## Original software

- Shareware version: `2562a.zip` to `2562d.zip` in [the same folder](https://discmaster.textfiles.com/browse/10594/LibrisBritannia.cdr/graphics/cad_draw)

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md)

## Technical specification

Worked out from the samples. All 17 drawings, 12,060 objects, were read to the end that their head gives, and nine were looked at as pictures. 25 more drawings with known contents were made with the program, and it opened others that were made by hand to try single numbers. All their lines, circles and arcs are in its own DXF exports, and all 490 lines have the right pen in its HPGL. The program was not taken apart.

Numbers are in the Microsoft format for floating point, 4 bytes: 3 bytes of mantissa, low byte first, with the sign in the top bit, and the exponent plus 128. Coordinates are millimetres on the sheet.

### Head of a drawing

180 bytes, 45 numbers. Counted from 0:

| Number | Meaning |
|---|---|
| 0 | the next free record. Records are counted from 1 and the head takes the first 9, so objects begin at 10 |
| 1 | sheet, 0 to 4 for A0 to A4 |
| 2 to 10 | record where each kind begins, from circles to nodes, 0 if there are none |
| 11 | 0 in all samples, also in those with thick lines |
| 12 to 15 | text: height, width, pen, level |
| 16 to 19 | hatching: pen, spacing, angle, level |
| 20, 21 | level of lines, and of circles and arcs |
| 22 to 24 | symbols from memory: scale in x and y, divided by the scale of the drawing, and level. Only partly checked |
| 25 to 27 | symbols from a file: the same |
| 28 to 31 | dimensions: level, height and width of the text, number of the arrow |
| 32 | scale N, for 1:N. Real length is the length on the sheet times this |
| 33, 34 | grid in x and y |
| 35, 36 | origin for typing. Stored positions don't depend on it |
| 37 | not known, 1 or 8 |
| 38 | distance of parallel lines, divided by the scale |
| 39, 41 | eye point, x and y |
| 40 | same as 0 |
| 42 to 44 | vanishing points: x of the left one, x of the right one, y of both |

From 12 on, most are the settings at the time of saving, for new objects. An empty drawing is only the head. Records after the last one are leftovers. Heights of text and the spacing of hatching are millimetres on the sheet at any scale.

### Records

20 bytes each: four bytes, then four numbers. An object takes one or more. In its first record the four bytes are:

| Byte | Meaning |
|---|---|
| 0 | 15 times the kind, plus the level, 1 to 15 |
| 1 | 15 times the type of line, plus the pen, both from 1 to 8. In text the font, 1 to 3, takes the place of the type. In symbols and nodes it is something else |
| 2 | depends on the kind |
| 3 | number of records in the object |

| Kind | Object | Records |
|---|---|---|
| 1 | line | 1: x, y of both ends |
| 2 | circle | 2, as for arcs |
| 3 | part of a circle | 2, as for arcs |
| 4 | arc | 2: x, y of the start and of the end, then x, y of the centre, and a point on the arc |
| 5 | hatched area | 1 for the box around it, the lines and arcs of the outline as records of their own, and 1 with a point, spacing and angle |
| 6 | symbol from a file | 2 or 3: x, y, scale in x and y, then the name in the first four bytes, and the box around it |
| 7 | symbol from memory | 2 or 3: x, y, scale in x and y, then the angle in degrees as a number in the first four bytes, the name in the next four, a 0, and the origin of the symbol |
| 8 | text | 3 or more |
| 9 | dimension | 1: x, y of both ends of the line. With a text, 3 more, made as in kind 8 |
| 10 | node | 1: x, y, and a second x, y where a circle is crossed twice |
| 12 | thick line | 1: x, y of both ends |

**Arcs** go counterclockwise. The first four bytes of the second record are the angles of start and end: a byte with tens of degrees and a byte with tenths of a degree, for each. The points are more exact. The point on the arc can be the start again.

**Lines** have the command that made them in byte 2: 0 two points, 2 a dimension, 32 a DXF file, 52 a rectangle or a parallel, 64 a curve, 72 a tangent. 16 and 89 are not known. The program leaves out a line whose two ends are the same when it saves.

**Thick lines** have their width in byte 2, in tenths of a millimetre on the sheet. The shareware version can't draw any, but it shows them, tried from 1 to 80. Ones that follow each other and meet are mitred.

**Hatched areas** with islands have records that begin with the bytes 151, 151 between one outline and the next. They are jumps and are not drawn. The program hatches an outline of 190 records as it should, and runs past its edges with 200.

**Pens and types of line** over 8 are drawn in white, and solid. On the screen the pens from 1 to 8 are white, blue, green, red, cyan, magenta and yellow twice.

**Symbols from a file** have the angle in bytes 1 and 2 of the first record, in the same way. It can be 360 where a scale is negative. Circles in a symbol with two different scales stay round. The shape is in the `.seg` file, and symbols can hold other symbols. A third record has the two snapping points in the drawing, if the symbol has any.

**Symbols from memory** have their number in byte 1. 1 to 9 are the arrows of the program. They have no name, and their shape is not in the file. With the tip at 0,0, an angle of 0 and a scale of 1 they are, in millimetres: 1 a triangle to -3,0.5 and -3,-0.5. 3 a block arrow through -1,1 -1,0.5 -2,0.5 and the same below. 5 two lines to -2,1 and -2,-1. 7 the triangle of 1 with more lines inside. 9 two lines to -2,2 and -2,-2. 2, 4, 6 and 8 are 1, 3, 5 and 7 the other way round. At the start of a dimension they are turned by 180 degrees. From 10 on they are symbols that the user loaded, with the name of a `.seg` file. An angle of 0 is four empty bytes.

**Text** has its number of characters in byte 2. The first record has the start and end of the bottom line, and the second those of the top line. The first four bytes of the second and third record are the width of a character and the height, with the top bit of the mantissa set. A text with its top line below the bottom one is still drawn the right way up. Only 88 characters are drawn, and only the ones of ASCII. After these numbers come the characters, that go on into the first four bytes of the records that follow.

**Dimensions** have the number of their arrow in byte 2, and 0 means no arrows. The program draws the line alone then. The lines that go up to it are lines of their own with a 2 in byte 2, before it in the file and with its pen and level. The one for the second end comes first. Each starts 5 mm from what was measured and ends past the dimension. Between lines that are too close for the arrows it puts them outside, and the number stays the same. The file has no pen for arrows. When it opens a drawing the program seems to give them the pen that is set at that moment, which fits the two cases seen and wasn't tested by itself.

In three places in the samples a narrow gap is measured from outside, with one line on each side of it. There the byte is 10 or 20 higher: 10 for an arrow at the start only, 20 for one at the end only. One of the three has a number, and it is the size of the gap, not of the line. The value is kept as text only. In 82 of 87 with a number it's the length of the line times the scale, within the rounding.

### Symbol files

The head is 180 bytes too. Numbers 0 and 1 are the origin. 2, 3, 5 and 6 are the left, right, lower and upper side of the box that the user drew around the objects, and it can be larger than they are. 4 is the last record, and 7 to 9 repeat it. 10 to 13 are two snapping points, or 0. The objects are the same as in a drawing. The length can be a multiple of 128 instead of 20.

### DIRECT.DAT

Text in records of 78 bytes. After a first one for the folder there is one for each drawing: 30 bytes of title, the date in 8, a second text, and the length of the file plus 20. The program seems to find the drawing by the position in this list: record 2 is `2.DRW`.

## Open questions and notes

- 16 and 89 in byte 2 of lines, and number 37 of the head
- That 10 and 20 more in byte 2 of a dimension mean one arrow only was worked out from three pairs in the samples. Version 2.3 SS can't set such numbers in its menus, so it couldn't be tried

## Sources

- Notes and quick manual of T-Square, in `2562a.zip`
- Layout: worked out for this page from the samples on DiscMaster and from drawings made with version 2.3 SS, December 2026 and January 2027
