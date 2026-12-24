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

The files start with the text `TommySoftware MP` (version 1) or `TommySoftware TV` (versions 2 and 4). A packed drawing of version 4 starts with `PK` and has `TSCD4TMP.T4G` at offset 30.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | <=1991 | `.mpg`, binary; version 1.05 of the program is from 1992 | [archive.org](https://archive.org/details/TSCAD0_ZIP), [TrID definitions](https://mark0.net/soft-trid-e.html) |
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

Version 4 was worked out from 29 text files and the maker's header [`tosoapi4.h`](https://discmaster.textfiles.com/view/10269/CICA%2032%20For%20Windows%20CD-ROM%20%28Walnut%20Creek%29%20%28March%202000%29%20%28Disc%204%29.iso/disc4/cad/t425l1d.zip/T425L1D.EXE/_001410_/tosoapi4.h), which has the numbers and names used in them. All 29 read to the end, all 549 symbols they place are defined in the same file, and the drawings look right. Versions 2 and 3 were worked out from 12 and 6 files, which are binary but hold the same objects with the same numbers; their objects read to the last byte and look right too. Version 1 was only looked at briefly.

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

Starts with `TommySoftware MPG 1.00`. It has the same numbers for points, as u16 before two f64, but no sizes. The rest was not worked out.

## Open questions and notes

- The original tools `MPG_T2G`, `T2G_T3G` and `T3G_T4G` convert each version to the next.
- The tables of versions 2 and 3, most of version 1, and what the mask of properties does are open.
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
- Date limit and samples: [DiscMaster](https://discmaster.textfiles.com/search?format=CADDrawDrawing)
