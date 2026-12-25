---
id: cad-draw
name: "CAD/DRAW"
also_known_as: ["CAD/DRAW", "TVG", "T4G", "T3G", "T2G"]
kinds: ["vector"]
extensions: ["t4g", "t3g", "t2g", "mpg"]
mime_types: []
platforms: ["Windows"]
developers: ["TommySoftware"]
first_released: "~1990"
date_basis: "estimate, with a sourced limit of <=1991"
registry_ids:
  just_solve: "CAD/DRAW"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["CADDrawDrawing"]
opened_by: "closed program only"
status: researched
needs: ["specification"]
---

# CAD/DRAW

CAD/DRAW is a software program released by TommySoftware for Windows. It has several different file formats based on the version of the program.

## How to recognise it

The files start with a text of 22 letters: `TommySoftware MPG 1.00` for version 1, `TommySoftware TVG 2.01` and `3.00`, and `TommySoftware TVG 4.00;` for version 4. The number tells the version. `TommySoftware TV` alone doesn't, since a symbol library of version 1 starts with `TommySoftware TVL 1.00`. A packed drawing of version 4 starts with `PK` and has `TSCD4TMP.T4G` at offset 30.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | <=1991 | `.mpg`, binary; version 1.05 of the program is from 1992, and 1.11a from 1993 | [archive.org](https://archive.org/details/TSCAD0_ZIP), [TrID definitions](https://mark0.net/soft-trid-e.html) |
| 2 | not found | `.t2g`, binary; the text says 2.01 | [TrID definitions](https://mark0.net/soft-trid-e.html) |
| 3 | not found | `.t3g` | [dexvert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/CADDrawDrawing.js) |
| 4 | <=1995 | `.t4g`, a text file; can be packed as a ZIP file | [TrID definitions](https://mark0.net/soft-trid-e.html) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| MPG_T2G (run by dexvert, win7) | original program |
| T2G_T3G (run by dexvert, win7) | original program |
| T3G_T4G (run by dexvert, win7) | original program |
| CADDraw (run by dexvert, win7) | original program |

### From the ArchiveTeam wiki

- [CAD/DRAW 4.25](https://archive.org/details/t425l1e_zip)

## Documentation

- [`tosoapi4.h`](https://discmaster.textfiles.com/view/10269/CICA%2032%20For%20Windows%20CD-ROM%20%28Walnut%20Creek%29%20%28March%202000%29%20%28Disc%204%29.iso/disc4/cad/t425l1d.zip/T425L1D.EXE/_001410_/tosoapi4.h), the maker's C header for writing add-ons to version 4. It lists the kinds of object, the kinds of point and the settings, and its numbers are the ones in the files

## Samples

- [dexvert samples: CADDrawDrawing](https://sembiance.com/fileFormatSamples/image/CADDrawDrawing/)
- At least 200 files on [DiscMaster](https://discmaster.textfiles.com/search?format=CADDrawDrawing), dated 1991 to 1997; its search stops at 200
- [A drawing of version 4](https://discmaster.textfiles.com/view/2204/BUGCD1997_12.ISO/mulmedia/caddraw/_001000_/PROFI_02.T4G) that can be read as text

## Original software

- TommySoftware CAD/DRAW 4 (4.25, 2000); Windows 32-bit; not stated
- TommySoftware CAD/DRAW 4 (t425l1e.zip) is the copy dexvert runs; TommySoftware CAD/DRAW 4 L2 v4.25 (English) on archive.org
- Can export WMF, by dexvert's script for the original program

## Related formats

None found yet.

## Technical specification

Version 4 was worked out from 29 text files and the maker's header [`tosoapi4.h`](https://discmaster.textfiles.com/view/10269/CICA%2032%20For%20Windows%20CD-ROM%20%28Walnut%20Creek%29%20%28March%202000%29%20%28Disc%204%29.iso/disc4/cad/t425l1d.zip/T425L1D.EXE/_001410_/tosoapi4.h), which has the numbers and names used in them. All 29 read to the end, all 549 symbols they place are defined in the same file, and the drawings look right. Versions 2 and 3 were worked out from 12 and 6 files, which are binary but hold the same objects with the same numbers; their objects read to the last byte and look right too. Version 1 was worked out from 85 drawings with known contents, made in CAD/DRAW 1.11a for this page, and 7 found files from 1991 to 1994. All 2,289 objects in them fill their records to the last byte.

Sizes and positions are in millimetres on the paper, y points up, and angles are in radians.

### Version 4

A text file in the Windows character set. After the first line, `TommySoftware TVG 4.00;`, it is made of sections. Each starts with its name, such as `=PEN=;`, and ends with `=END=;`; the last line is `=EXIT=;`. Values are separated by commas and a record ends with a semicolon, not at the end of the line. An empty value is 0. Text is in double quotes, with a backslash before a quote or another backslash. A colour is red, green and blue from 0 to 1, so `//` is black and `1//` is red.

| Section | Contents |
|---|---|
| `DRAWING` | the title; in some files also a theme, authors and dates |
| `PAGE` | kind of page, direction, width and height |
| `SYSTEM` | named coordinate systems, each with an angle, a scale, an origin, units and a grid |
| `COLOR` | named colours |
| `LINE` | line styles: a name, a number and the lengths of dashes and gaps |
| `PEN` | name, number, and two sets of fill, colours, width and line style: one for inside the program and one for outside |
| `MULTILINE` | settings for several lines at once |
| `LAYER` | name, number, two sets of properties, and a mode: 1 shown, 2 printed, 4 frozen, 8 idle, 16 grey, added up |
| `HATCH` | patterns: up to two sets of lines, or a symbol that is repeated |
| `BLOCK` | symbols |
| `OBJECT` | the drawing |
| `DEFAULT`, `WINDOW` | settings |

An object is `|OBJ Line|` or another kind, a head, its data, and the end `,999,,;`. The head has 11 values: a flag, 0, a mask of properties, pen, fill mode, fill colour, line colour, line width, line style, layer and the number of the kind. The mask has a bit for each property (1 pen, 2 fill mode, 4 fill colour, 8 line colour, 16 width, 32 line style, 64 layer); the values of the object are always written out, and what a set bit does was not worked out. Fill mode 0 is an outline, 1 filled, 2 both, 3 an eraser that covers what is under it, 4 an eraser with an outline.

Data records have a flag, a number that says what the record is, a type and a count, then the values. Points have type 3:

| Number | Point |
|---|---|
| 1, 2 | start and end of a line. In an outline, 1 starts a new ring and 2 is the next corner |
| 3, 4 | centre, a point on the circle |
| 5 | start and end of an arc |
| 6 | ends of the two half axes of an ellipse; they need not be at right angles |
| 7, 8 | the two control points of a cubic Bézier curve that ends at the next point 2 |
| 9 | end of an arc in an outline; the record 102 after it has a direction and the angle in half turns, such as -0.5 for a quarter turn clockwise |
| 10 | a mark |
| 0 | any other point |

Record 101 has the direction of an arc: 1 anticlockwise, -1 clockwise. In all 708 arcs in the samples both ends are on the circle.

| Kinds in the samples | What they are |
|---|---|
| `Line`, `Circle`, `CircArc`, `Ellipse`, `ElliArc`, `Spline` | plain shapes |
| `Curve`, `Surface` | open and closed outlines of lines, arcs and Bézier curves; a surface can have several rings |
| `Hatch` | finished lines, as pairs of points 1 and 2 |
| `StdText`, `FrameText`, `RefText` | text with a matrix, text in a frame, text with an arrow |
| `DimDist`, `DimRad`, `DimDia`, `DimAngle` | dimensions |
| `LineStr`, `LineCurved` | straight and curved line with arrows |
| `Mark`, `GeoLine`, `GeoCircle` | marks and construction lines |

The header has more: `OBJ_DARCLENGTH`, `OBJ_DCOORDINATE`, `OBJ_DAREA` and `OBJ_DPERIMETER` (dimensions of the length of an arc, a position, an area and its outline), `OBJ_COMMENT`, `OBJ_BITMAPREF` (a picture from another file) and `OBJ_CLIPSURFACE` (an outline that shows a symbol cut to its shape).

A text has its letters in record 110 and its font, properties and matrix in 235. The matrix has four numbers for size and direction, then x and y.

A dimension keeps the points it measures, five texts (110) of which the second is the number, and the settings in record 225. The last value of 225 is the number of a coordinate system, counted from 1. Its scale turns millimetres on paper into the number: with a scale of 0.2, a line of 20 mm is shown as 100. So one sheet can have details at 1:5 and 1:2.

The number isn't always worked out again. After the two sizes of the text, 225 has the accuracy and then a 1 when the number follows the drawing. With a 1, the scale gives the rounded number in 163 of 166 plain distances; the other three are in one file, are all 1.29 times too big, and were probably made before a scale was changed. With a 0 the number stays as it was: in the samples these are texts such as `2x45°`, and numbers from before a part was made larger or smaller. So always show the text that is stored.

A symbol starts with `|BLK|`, has a name and a box in its head, and ends at the next `|BLK|` or at `|END|`. Names can have folders in them, separated by backslashes, and names that begin with `#` are internal; groups are stored this way. `|INS|` places one: its head has the library (`*` for the drawing itself), the name and a matrix. Symbols can hold others. Attributes, with numbers from 300 to 499, are in the header but not in the samples.

### Versions 2 and 3

Binary, low byte first. The file starts with 22 letters, `TommySoftware TVG 2.01` or `3.00`, and a number. The title is at 0x1A, then come theme, author, date, second author and second date, 64 bytes each, and a comment of 256 bytes. The page starts at 0x29A. The bytes after a text can be leftovers from memory.

After the tables come the symbols and then the objects, as records: u16 size of the whole record, u16 number, data. The numbers are those of version 4. A point has 20 bytes, with x and y as f64. A head has the number 0 and 32 bytes: u16 0, mask, pen and fill mode, two colours of 4 bytes, f64 width, and u16 line style, layer and kind. `04 00 E7 03` (999) ends each object, and one more ends the list. The tables between the header and the first object were not worked out.

### Version 1

Binary, low byte first: a header, then the objects up to the end of the file. The outlines of all shapes except zigzags and splines were drawn from this description and compared with the program's own pictures. They lie on them to within a pixel, 0.37 mm.

**Header**

| Offset | Type | Contents |
|---|---|---|
| 0 | 24 bytes | `TommySoftware MPG 1.00` and two zeros |
| 0x18 | u32 | size of the file |
| 0x1C | u16 | where the first object starts, 0x31C in all files |
| 0x1E | 64 bytes | title |
| 0x5E | 64 bytes | theme |
| 0x9E | 64 bytes | author. A guess: the found files have a name or a company there |
| 0xDE | 64 bytes | not known, empty in all files |
| 0x11E | 256 bytes | comment |
| 0x21E | 64 bytes | when it was made, as text in the language of the program, such as `Friday, December 25 2026, 5:20 h` or `Freitag, 22. März 1991, 11.21 Uhr` |
| 0x25E | 64 bytes | when it was last changed |
| 0x29E | 64 bytes | probably the author of the change. The same as at 0x9E in five of the seven found files |
| 0x2E0 | f64 | scale: 1 for 1:1, 2 for 2:1, 0.02 for 1:50 |
| 0x2E8 | 2 f64 | origin of the rulers. -105, 148.5 is the left top corner of an A4 sheet |
| 0x2F8 | u32 | 1 in the two drawings with a group and 0 in all others, so probably the highest number of a group |
| 0x2FC | 4 f64 | box around everything: left, bottom, right, top |

The bytes after a text can be leftovers from memory.

Positions are millimetres on the paper, counted from the middle of the sheet. The real position is (x - origin) / scale: at 1:50 a line of 5000 mm is stored with a length of 100.

**The program doesn't use its own scale and origin when it opens a drawing.** It goes back to 1:1 and the corner of the sheet, and works the dimensions out again. A drawing at 1:50 has the text `4609.77` in the file, and the program shows 92.2. The file is right, so use the header and the stored text.

**Not in the drawing:** the sheet, the units, the names and colours of layers, which layers are hidden, and locks. The program writes most of that to a second file with the same name and the ending `.MPI`, but only when the user asks for it. That file has 21,572 bytes and starts with `TommySoftware MPI 1.00`. Two were looked at:

| Offset | Type | Contents |
|---|---|---|
| 0x2B3E | 256 × 28 bytes | the layers: 18 bytes of name, u16 1 in all (probably shown), u16 1 if the layer has a colour of its own, 4 bytes of colour, 2 bytes not known |
| 0x4B60 | 2 f64 | width and height of the sheet |
| 0x4B70 | f64 | scale |
| 0x4B78 | 2 f64 | origin |

With that file loaded, the program shows the right numbers, by the notes from the program.

**Objects**

| Offset | Type | Contents |
|---|---|---|
| 0 | 12 bytes | 0 |
| 12 | u32 | size of the whole record |
| 16 | u16 | where the points start, 90 in all |
| 18 | 4 f64 | box: left, bottom, right, top, without the width of the line. It is a little too large for arcs and ellipses, and has the control points of a Bézier curve in it |
| 50 | 10 bytes | 0 |
| 60 | u16 | kind |
| 62 | u16 | layer, from 0. The program counts from 1 |
| 64 | u16 | group, or 0. There are no groups in groups |
| 66 | u16 | 0 |
| 68 | 4 bytes | colour of the line: red, green, blue, 0 |
| 72 | 4 bytes | colour of the pattern |
| 76 | 4 bytes | colour of the ground |
| 80 | u16 | 1 if what is below shows through the pattern |
| 82 | u16 | 0 outline, 1 filled, 2 both |
| 84 | u16 | pattern: 0 solid, 1 horizontal, 2 vertical, 3 rising, 4 falling, 5 grid, 6 slanting grid |
| 86 | u16 | line style: 0 hairline, 1 and 2 full, 3 and 4 dashed, 5 and 6 dash and dot, 7 and 8 dash and two dots, 9 and 10 dotted. The odd ones are called wide and the even ones narrow |
| 88 | u16 | width of the line in 1/100 mm. The style doesn't change it |
| 90 | 18 bytes each | the points: u16 number, f64 x, f64 y |

Later objects cover earlier ones. **A solid fill has the colour of the ground**, not that of the pattern.

In the number of a point, the bit 0x8000 marks the last one. **The numbers differ from those of the later versions:** a point has 0, except in outlines. An entry with 0x10, 0x20, 0x30 or 0x40 isn't a point, but holds other values in its 16 bytes.

| Kind | Object | Entries |
|---|---|---|
| 1 | line | start, end |
| 2 | zigzag | start, end; 0x10 with the depth |
| 3 | hatching | finished lines, as pairs of ends |
| 4 | polyline | all points. Never filled, whatever the record says |
| 5, 6 | triangle; shapes with four corners | the corners |
| 7 | regular polygon | centre, a point on the circle, first corner; 0x30 with an f64 angle and the u32 number of corners |
| 8 | the same, through 3 points | the three points, first corner, centre; 0x30 as above |
| 10 | circle | centre, a point on it |
| 11 | circle through 3 points | the three points, centre |
| 12, 14 | arc, sector | centre, a point at the radius, start, end; 0x10 with both angles |
| 13 | arc through 3 points | start, end, a point between, centre; 0x10 with both angles |
| 15 | ring | centre, a point on each circle |
| 16 | part of a ring | as 15, then start and end outside, start and end inside; 0x10 with both angles |
| 20 | ellipse | centre, ends of the two half axes |
| 21, 22 | arc and sector of an ellipse | as 20, then start, end; 0x10 with both angles |
| 23 | ring of ellipses | as 20, then the ends of the inner half axes |
| 24 | part of such a ring | as 23, then the four corners as in 16; 0x10 with both angles, twice |
| 25 | parabola | top, a point on its axis, one end, the other end |
| 26 | parabola through 3 points | start, end, a point between, top. Its axis is at right angles to the line between the ends |
| 30 | Bézier chain | start, two control points, end, and so on. Points left over at the end are joined by straight lines |
| 31 | spline | the points it goes through |
| 32 | outline | see below |
| 40 | marks | one or more points |
| 50, 51 | straight and curved line with arrows | the ends, with a centre for 51; 0x10 with angles and 0x20 as in a dimension |
| 52, 53, 54 | dimension of a distance, radius or diameter; of an angle; of the length of an arc | see below |

Arcs run anticlockwise from the first angle to the second. In an ellipse with the centre C and the half axes A and B, in this order, the point at the angle t is C + cos t · (B - C) + sin t · (A - C), and the arc runs with growing t. If A points down, that is clockwise on the paper.

**An outline** is one row of points with one or more rings. 1 starts a ring, 2 is the next corner, 4 and 5 are the control points of a Bézier curve and 6 is its end. Each ring closes itself. The fill rule is **even-odd**: a ring inside another is a hole, whichever way round it was drawn, a third one inside is filled again, and a five-pointed star drawn in one line has an empty middle.

**A dimension** has the two points it measures, the ends of its line and the place of its text; those of angles and arcs have a few more points. Then come 0x10 with the angle of the line and of the text, and 0x20 with eight u16: height of the text and of the tolerances in 1/100 mm, and six switches for the text, the line, and the extension line and the arrow at the start and at the end. Five entries 0x40 have 16 bytes of text each: before the number, the number, after it, and the two tolerances. Those are the same five as in version 4.

**There is no object for text.** The program turns each letter into lines and outlines when it is placed, and the words aren't in the file. A placed symbol is a plain copy as well, without a name.

A library, `.TVL`, has its size and the place of its first symbol in the header like a drawing. By the notes from the program, a symbol has a size, a box, a number and a name, and then the same objects. Only one was seen, so this is a guess.

### Before and after version 1

This was only read in the notes that come with the maker's converter from 1993, and not checked: all of the maker's graphics programs used `MPG 1.0`, version 1 of WINCAD had a `TVG 1.0` equal to it, and `.t2g` came with WINCAD 2, which added symbols.

## Open questions and notes

- The original tools `MPG_T2G`, `T2G_T3G` and `T3G_T4G` convert each version to the next.
- The tables of versions 2 and 3, and what the mask of properties does, are open.
- In version 1, the curve of a spline is open. Cubic curves with a tangent of 0.45 times the way from the point before to the next stay within 0.8 mm of the program's picture; a natural cubic spline is about 4 mm off. The kinds of arrow and a dimension's switches for them weren't tried one by one.
- Files of version 4.2 and 4.5 begin with `TommySoftware TVG 4.20` and `Malz++Kassner TVG 4.50`, by the maker's header. None were seen.
- `.mpg` here has nothing to do with MPEG video.

## Sources

- Date: <https://archive.org/details/TSCAD0_ZIP>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CAD/DRAW), CC0
- [dexvert: `src/format/image/CADDrawDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/CADDrawDrawing.js)
- <https://archive.org/details/t425l1e_zip>
- <https://archive.org/details/t425l2e_zip>
- [dexvert: `src/program/image`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/program/image)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `TommySoftware CAD/Draw drawing`
- Version 1: drawings made in CAD/DRAW 1.11a for this page, December 2026
- Date limit and samples: [DiscMaster](https://discmaster.textfiles.com/search?format=CADDrawDrawing)
