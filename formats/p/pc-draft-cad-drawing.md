---
id: pc-draft-cad-drawing
name: "PC-Draft-CAD drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["dwg"]
mime_types: []
platforms: ["DOS"]
developers: ["Natural Software"]
first_released: "~1988"
date_basis: "estimate, with a sourced limit of <=1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pcDraftCAD"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions"]
---

# PC-Draft-CAD drawing

The drawing file of PC-Draft-CAD, a shareware CAD program for DOS by Natural Software. It uses the extension `.dwg` but is not an AutoCAD drawing.

## How to recognise it

TrID's definition for version 3.x drawings, made from 9 files, looks for zeros at offsets 5 to 8, 10, 12 and 14 to 16, then `80 3D` at offset 17. There is no text signature. The zeros are only there when the drawing has no name; `80 3D` is part of the scale the program starts with.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PC-Draft-CAD (DOS shareware, closed) | the program the format belongs to; exports GEM Draw and WPG |

dexvert can identify the files but not open them.

## Documentation

- [`DRAFT3.HLP`](https://discmaster.textfiles.com/view/761/HallofFameCDROM.cdr/graphic1/pcdcad1.exe/DRAFT3.HLP), the program's help: the commands, not the file
- [Description of version 3.00](https://discmaster.textfiles.com/view/761/HallofFameCDROM.cdr/graphic1/pcdcad30.doc) (1990)

## Samples

- 7 files on [DiscMaster](https://discmaster.textfiles.com/search?format=pcDraftCAD), dated 1988 to 1991

## Original software

- PC-Draft-CAD 3.06g (1993); DOS; shareware
- PC-Draft-CAD 3.06g on archive.org
- Can export GEM Draw and WordPerfect WPG, through GEM--DRV.EXE and WPG--DRV.EXE

## Related formats

None recorded yet.

## Technical specification

No description was found. This was worked out from seven files, dated 1988 to 1991, and then checked with drawings made for the purpose in version 3.06g of the program, which was run but not taken apart. The names of things come from its [description](https://discmaster.textfiles.com/view/761/HallofFameCDROM.cdr/graphic1/pcdcad30.doc) and [help](https://discmaster.textfiles.com/view/761/HallofFameCDROM.cdr/graphic1/pcdcad1.exe/DRAFT3.HLP). All seven can be read to the end, and look right when drawn: a house plan in four versions, a foundation, a computer, and a sheet of line ends.

A drawing has layers. A layer places objects, which are made of elements. There are no groups within groups.

Numbers have the low byte first. Positions are signed 16-bit integers, and **y points down**. Names have 9 bytes with zeros at the end.

### File

| Offset | Size | Meaning |
|---|---|---|
| 0 | 9 | name of the drawing, often empty |
| 9 | 2 | number of layers |
| 11 | 2 | number of objects |
| 13 | 2 | the view on the screen, 0 to 9 |
| 15 | 4 | float: inches in one unit. 0.0625 in all seven samples, the value the program starts with |
| 19 | 160 | ten views of 16 bytes, which Shift and a function key bring back: i16 width, height, left, right, top, bottom, and x and y of the point distances are measured from |
| 179 | 8 | i16 x1, y1, x2, y2: the extents. They only grow and can be set by hand, so they don't give the size of the drawing |
| 187 | | the layers, then the objects |

One file has 24 bytes after the last object. They are the end of an older, longer version of itself.

**Layer:**

| Size | Meaning |
|---|---|
| 9 | name |
| 2 | 1 shown, 0 hidden |
| 2 | 0 |
| 2 | number of objects placed on it |
| 12 each | i16 x, y; float scale; u16 turn in degrees; u16 number of the object, counted from 1 |

Turns go anticlockwise on the screen. With them the bath, toilet and doors of the house plan fit their places; the other way they don't.

**Object:**

| Size | Meaning |
|---|---|
| 9 | name |
| 2 | number of elements |
| 2 | its own number, or 0 |
| 8 | i16 box: x, y, x, y |
| 18 each | the elements |

The same object can be placed many times. The ten doors of the house are two objects.

### Elements

| Size | Meaning |
|---|---|
| 2 | type |
| 2 × 4 | i16 x1, y1, x2, y2 |
| 4 | depends on the type |
| 2 | line style: 1 solid, 2 long dashes, 3 dots, 4 dash and dot, 5 medium dashes, 6 dash and two dots, 7 short dashes. 0 in some old elements |
| 2 | line width in units |

| Type | Element | What is different |
|---|---|---|
| 0 | point | at x1, y1. An object that is started with New begins with one at 0, 0 |
| 1 | line | |
| 2 | double line | the 4 bytes are u16 half the distance between the lines, and u16 the ends: two bits for each end, 0 to 3 |
| 3 | box | opposite corners |
| 4 | circle | x1, y1 is the centre and x2, y2 a point on it |
| 5 | arc | x1, y1 is the centre and x2, y2 the start. The 4 bytes are a float: how far it goes, in radians, clockwise on the screen |
| 6 | ellipse | opposite corners of its box |
| 7 | text | below |
| 8, 9 | horizontal and vertical dimension | the two measured points. The last two fields are the size of the text, and an i16 with the y (8) or x (9) of the dimension line |
| 10 | bent curve | both ends. The 4 bytes are i16 x and y of the point that pulls it |
| 11 | pattern | opposite corners of the area. The next u16 is the number of the object to fill it with, counted from 1 |
| 13, 14 | joined line, smooth curve | below |

Type 12 wasn't seen.

**Joined line and smooth curve** (types 13 and 14) also have 18 bytes, with the points after them:

| Size | Meaning |
|---|---|
| 2 | type |
| 2, 2 | i16 x, y of the first point |
| 4 | looks like an address in memory; ignore it. It always begins with 4 |
| 1 | 0 |
| 1 | number of points |
| 2 | 0 |
| 2, 2 | line style, line width |
| 4 each | i16 x, y of the points, the first one included |

A dimension has no text. The program works out the number from the length, the scale of the drawing and a setting for units, and that setting is in its own file `DRAFT3.CFG` and not in the drawing.

**Text** (type 7) has the same 18 bytes, with the letters after them:

| Size | From version 3 | Before |
|---|---|---|
| 2 | type | type |
| 2, 2 | i16 x, y | i16 x, y |
| 1, 2 | length; turn in degrees | |
| 2 | | length |
| 4 | looks like an address in memory; ignore it. It begins with 4 or 8 | the same |
| 1 | 0 | 2 bytes, 0 |
| 2 | size: 1000 is about 20 units for each letter | the same |
| 2 | line width | the same |
| | the letters, without a zero | the same |

The place of a text is the middle of its first letter, on the line the letters stand on. The drawing doesn't say which font it uses.

Which program version wrote a file isn't in it. The change came between June 1989 and March 1990, and version 3.00 brought turned text.

### How the shapes look

These come from plots that the program made of test drawings.

**Double line.** Each side is half the distance away from the line between the two points. At an end with 0, both sides end level with the point. With 1, the side on the right of someone who walks from the first point to the second ends short by half the distance, and the other runs over by as much. With 2 it is the other way round, and with 3 both end short. The first end is in bits 0 and 1, the second in bits 2 and 3. On upright lines 1 and 2 change places.

**Bent curve.** A conic from end to end. With the pulling point P it is `(A(1-t)² + 2wPt(1-t) + Bt²) / ((1-t)² + 2wt(1-t) + t²)`, and w is 0.7071. This was fitted to the plot.

**Smooth curve.** It passes through its points. A cubic spline over the distance between them, with the first two pieces as one cubic and the last two as well, fits within 1.3 units.

### Other files

**Library** (`.LIB`): u16 number of objects, then the objects as in a drawing. After saving a smaller library over a larger one, old bytes can follow the last object.

**Text form** (`.CAV`): the drawing as text, and `^` at the end. It loses the points of joined lines and smooth curves.

| Item | Meaning |
|---|---|
| `~name;scale;` | drawing. The scale is left out if it is 0.0625 |
| `!name;` | layer |
| `@object;size;turn;x,y;` | an object that is placed. Something empty is the same as before; it begins with size 1 and turn 0 |
| `#name;` | the elements of this object follow |
| `"half;`, `=style;`, `\|width;` | for all elements that follow: half the distance of double lines, line style, line width |
| `$type;` | an element. The type is left out if it is the same as before. Then come the four numbers and the extra ones of the type |

**Font** (`.FON`): u16 number of letters, 95 in all five, and four zero bytes. Then for each letter, from the space on, u16 the step to the next letter, and pairs of signed bytes x, y. The pair 0, 64 lifts the pen and 0, 0 ends the letter.

## Open questions and notes

- Two old files have an object with an element of type 2 that isn't a double line, followed by 18 bytes with the text `House Plan`. It looks like text from a still older version, and later versions dropped it

## Sources

- Date: <https://archive.org/details/PCD306G1_ZIP>
- <https://discmaster.textfiles.com/file/761/HallofFameCDROM.cdr/graphic1/pcdcad30.doc>
- Own test drawings from version 3.06g, December 2026
- [dexvert: `src/format/image/pcDraftCAD.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pcDraftCAD.js)
- <https://archive.org/details/PCD306G1_ZIP>
- <https://discmaster.textfiles.com/view/9297/Cream> of the Crop 1.iso/CAD/PCDCAD1.EXE/DRAFT3.HLP
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PC-Draft-CAD drawing v3.x)
