---
id: desi-iii-drawing
name: "DESI-III drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["din", "bin", "asc"]
mime_types: []
platforms: ["DOS"]
developers: ["H. Marien"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["desiIIIDrawing"]
opened_by: "nothing found"
status: researched
needs: ["date"]
---

# DESI-III drawing

The drawing file of DESI-III, a 2D CAD program for DOS by H. Mariën. The program keeps its drawings in a database and writes these files to pass them on. One file can hold many drawings.

## How to recognise it

The binary form begins with the text `DESI-III-BIN-V` and two digits, and ends with a record that begins the same way. Extensions are `.din` and `.bin`. The text form begins with `DESI-III-ASC-V05`, `V06` or `V08`, extension `.asc`.

## Versions and variants

| Text at the start | Seen from | Record |
|---|---|---|
| `DESI-III-BIN-V03` | `DRAWINGS.BIN` of version 2.11 | 170 bytes |
| `DESI-III-BIN-V05` | `DRAWINGS.DIN` of versions 5.72 and 6.03 | 180 bytes |
| `DESI-III-BIN-V07` | files saved by version 5.72 | 180 bytes |
| `DESI-III-BIN-V08` | files saved by version 6.03 | 180 bytes |

V07 is like V08, but with the shorter name of V05 and no name of a project. The text form holds the same data. Version 5.72 writes it as V06. The manual of the program describes it field by field.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| DESI-III (closed, DOS) | the original program, loads and saves both forms |

## Documentation

- `DESI3.MAN`, the manual in the packages of versions 2.11 and 6.03. Chapter 40.B.1 describes the text form. It says nothing about the binary form
- [The program's home page, archived 2006](https://web.archive.org/web/20060117025912/http://users.pandora.be/desi-iii/index.html), in five languages; the pages opened say nothing about the file

## Samples

- `DRAWINGS.BIN` and `DRAWINGS.DIN`, which come with the program, with 17 and 74 drawings. A steam engine is among them
- 2 files on [DiscMaster](https://discmaster.textfiles.com/search?format=desiIIIDrawing)

## Original software

- DESI-III 6.03; DOS; packaged with [FreeDOS 1.1](https://sunsite2.icm.edu.pl/packages/freedos/distributions/1.1/repos/pkg-info/desi3.txt), which calls it freeware

## Related formats

None recorded yet.

## Technical specification

This was worked out from three drawing files of the program and 18 drawings of known content made with versions 5.72 and 6.03, by comparing them with their text form and with the program's plots. The program was not taken apart.

Numbers are little-endian. Lengths are f32, in millimetres on the paper. Y points up. Angles are radians, anticlockwise. Text is in code page 437, filled up with spaces.

### Paper and real sizes

Positions are millimetres from the bottom left corner of the sheet. A position that the user typed is stored as origin + typed × length of a unit × scale. For real sizes in millimetres, take the origin off and divide by the scale. The drawings that come with the program all have scale 1, unit 1 and origin 0,0, so they don't show it. It was seen in a drawing with a unit of 10 mm, scale 0.5 and origin 50,25: the typed point 20,10 is stored as 150,75, and is plotted there.

### Records

The file is a row of records of one size, 170 or 180 bytes. The first one holds only the text at the start. Each drawing has 12 records for the header, one record for each object, and one more with the text. Another one with the text ends the file.

### Header

The 12 records make one block, 2,160 bytes from V05 on. These are the places in it:

| Offset | Type | Meaning |
|---|---|---|
| 10 | 16 bytes, 20 in V08 | name of the drawing. In V08 with a code for the project, as in `mpt=Part` |
| 34 | i32, i32 | first and last record in the database |
| 42 | i32 | number of objects, with those inside its symbols |
| 46 | 2 f32 | origin |
| 54 | f32 | scale |
| 58 | f32 | length of a unit in millimetres |
| 62 | 2 f32 | grid |
| 70 | 2 f32 | width and height of the sheet |
| 78 | u32 | active layer, as a bit |
| 82 | u32 | layers that are shown and can be picked |
| 86 | u32 | layers that are shown but can't be picked |
| 90 | u32 | layers with objects. Those in neither of the two before are hidden |
| 102 | 4 f32 | box around the drawing, 0 in some |
| 118 | i32 | date made, as 970211. The year counts from 1900, so 2026 is 126 |
| 122 | i32 | time made, as 140533 |
| 190 | 32 × 16 bytes | names of the layers |
| 702 | 10 × 16 bytes | names of the special line patterns |
| 862 | 10 × 80 bytes | special line patterns |
| 1662 | u16 | number of handles |
| 1664 | 8 points | handles, places on a symbol to snap to |
| 1728 | u16 | number of fence points |
| 1730 | points | fence, up to 50 points by the manual |
| 2138 | text | name of the project, in V08 |

A drawing without a fence can have something else in the last two places. The text form gives 0 points there.

The header of V03 is 2,040 bytes. The name, the three numbers at 34 to 42, the scale and the unit are in the same places. The others:

| Offset | Type | Meaning |
|---|---|---|
| 62 | f32 | grid |
| 66 | 2 f32 | width and height of the sheet |
| 74 | 8 f32, 8 f32 | handles, all x and then all y |
| 204 | u32 | active layer |
| 208, 212, 216 | 3 u32 | layers as at 82, 86 and 90 above |
| 294, 298 | 2 i32 | date and time made |
| 314 | 32 × 16 bytes | names of the layers |
| 828 | 10 × 16 bytes | names of the special line patterns |
| 988 | 10 × 80 bytes | special line patterns |

### Objects

| Offset | Type | Meaning |
|---|---|---|
| 0 | i32 | 1 |
| 4 | i32 | record before this one, 0 for the first |
| 8 | i32 | record after this one, 0 for the last |
| 12 | u32 | layer, as a bit: 1 for layer 1, 2 for layer 2, 4 for layer 3 |
| 16 | i16 | kind |
| 18 | i16 | line width, 1 to 10, which is also the colour: 0.18, 0.25, 0.35, 0.5, 0.7, 1, 1.4, 2, 2.5 and 3 mm |
| 20 | i16 | line type, 1 to 16; from 7 on the special patterns |
| 22 | i16 | colour of the text |
| 24 | i16 | size of the text, 1 to 10: 1.8, 2.5, 3.5, 5, 7, 10, 14, 20, 25 and 30 mm |
| 26 | i16 | place of the text at its point: 1 to 9 for the corners, sides and middle, from the start of the bottom line. 10 more for a gap of 1 mm, and 21 for 11 |
| 28 | f32 | angle of a text |
| 32 | i16 | font of a text: 0 upright, 1 oblique |
| 34 | i16 | hatching: angle + 1000 × mode. Mode 0 to 5: one, two or three directions, plain or crossed |
| 36 | i16 | line width of the hatching, 0 or less for none |
| 38 | f32 | distance of the hatching lines |
| 42 | | depends on the kind |
| 110, 118, 126 | points | three points, P1 to P3 |
| 138 | 4 f32 | four numbers for macros and line patterns, called I, J, K and L |
| 154 | 4 f32 | box around the object |

Records keep old values in the fields that they don't use. A line can have the hatching of the rectangle drawn before it, so take hatching from the kinds 4 to 13, 23 and 25 only. In those, the f32 at 110 shifts the hatching, as a part of the distance.

The program can fill a shape with the hatching "Full". Then the distance is the line width less 0.05: 0.2 for 0.25 mm and 0.45 for 0.5 mm. There is no other mark for it.

The box is not reliable. In 987 of 5,504 lines of one file it is that of another line, so work it out from the points.

| Kind | Object | Data |
|---|---|---|
| 1 | line | from P2 to P3 |
| 2 | text | 80 bytes at 42; place P3 |
| 3 | symbol | 16 bytes name at 42; i16 at 102 for the mirror in y, i16 at 104 in x, 1 or -1; scale and turn are the x and y of P2; place P3 |
| 4 | regular polygon | f32 at 42 number of sides, 46 radius, 50 angle; P3 is the first corner |
| 5 | regular polygon by its side | not seen |
| 6, 7, 8 | arc, sector, segment | f32 at 46 radius, 50 start, 54 sweep; centre P3 |
| 9, 10, 11 | the same for an ellipse | also f32 at 42 turn, 58 ratio of the axes |
| 12 | rectangle | f32 at 42 turn, 46 width, 50 height; corner P3 |
| 13 | triangle, by the manual | not seen |
| 14 to 22 | dimensions | see below |
| 23, 24 | curve, and more of its points | see below |
| 25, 26 | start and end of a hatched area | the objects between them are its outline, as copies |
| 27, 28 | start and end of a chain | the objects between them belong together, as copies |

The lines that were chosen for an area or a chain stay in the drawing beside the copies, unless the user had them deleted. So they are in the file twice.

A symbol is another drawing with that name. It is found in the same file or only in the database of the user.

A curve has 8 points at 42, i16 at 126 (1 if closed), i16 at 128 number of points, i16 at 130 number of steps between them. It goes through its points. If there are more, a record of kind 24 follows with up to 9: the first at 106 and the others from 42.

A dimension has its text in 40 bytes at 42. P1 is the point that the level counts from, P2 and P3 are the points it measures. The settings are in an i32 at 106:

| Bits | Meaning |
|---|---|
| 0 to 2 | arrow. V05: none, arrow, circle, tick. V08: none, filled, hollow, open, point, tick |
| 6 to 8 | rounding. 4 is whole numbers |
| 16 to 18 | gap before the extension lines: 0, 1, 2, 3, 5, 10, 15 or 20 mm |
| 19, 20 | place of the text: 0 middle, 1 outside or at the end |
| 21 | 1 if the text is in the line, 0 if above it |
| 22 | 1 for the larger text |
| 24, 25 | direction: 1 level, 2 upright, 3 along the points |
| 26, 27 | extension lines: none, left, right, both |
| 28 to 31 | level, with a sign, -7 to 7 |

The place of the dimension line isn't in the file, and follows from the level. From P1 it is gap + 10 + step × (level - 1) millimetres away, with the level taken without its sign. The step is 7 mm, or 10 mm with the larger text. A level line is above P1 if the level is positive, and below it if negative. This gave the right line in the program's plot for 17 of 17 dimensions.

### Fences and special lines

The manual explains two things that a reader needs to know.

A drawing can have a fence, one or more rows of points around it. When it is placed as a symbol, the program cuts the lines of the drawing at the fence, and mends them if the symbol is moved. The cut lines are stored as they are, so a reader can leave the fence out.

A special line pattern is a text such as `l:4\s\z\s\z:2\s\z\s`. It places small shapes along the line, one letter for each. After the letter can come a size, a distance from the line and a pen. `{ }` repeats a part, and there are loops and questions to the user. The shapes a to z are drawn in the drawing `special_lines`.

### Checks

- In the three files, 7,367, 8,775 and 8,775 records, every record is accounted for, and the links before and after agree in all.
- Placed symbols: the drawing they name was put in place with scale, turn and mirror, and its size compared with the box stored. 94 of 95 agree in one file, and 109 of 110 in the other.
- The settings of 398 dimensions are the same in both forms.
- In the text form, 3,040 lines, arcs, texts and rectangles were looked up in the binary form by their coordinates, and all were found.

### Mistakes in the text form

Version 6.03 writes the number of the drawing where the layer should be. It was so in all 3,529 objects of one export with 23 drawings, and in a small drawing with objects on six layers. Take layers from the binary form. For a polygon it writes the first corner where the manual says centre. Numbers that don't fit become `**********`.

## Open questions and notes

- The last 10 bytes of an object, from V05 on.
- Whether a deleted object can stay in a file. None was found in the samples or the test drawings.
- Kinds 5, 13, 18, 21 and 22 were not seen in these files, or only once.
- Hatching mode 5 and the triple modes were not compared with a picture.

## Sources

- Layout: worked out for this page from the files of the program, December 2026
- `DESI3.MAN`, manual V3.11, for the names of the fields, fences and patterns
- Date: no source. The manual says "Copyright 1982-1998"
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (DESI-III drawing)
- <https://sunsite2.icm.edu.pl/packages/freedos/distributions/1.1/repos/pkg-info/desi3.txt>
