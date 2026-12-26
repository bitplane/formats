---
id: maxoncad
name: "MaxonCAD (Amiga)"
also_known_as: ["MaxonCAD 2"]
kinds: ["vector"]
extensions: ["mc2", "mcdraw", "mca"]
mime_types: []
platforms: ["Amiga", "NeXTSTEP", "Windows"]
developers: ["Maxon"]
first_released: "~1992"
date_basis: "estimate, with a sourced limit of <=1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["maxonCADDrawing"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "documentation"]
---

# MaxonCAD (Amiga)

Drawings from MaxonCAD, a flat CAD program for the Amiga with German menus.

## How to recognise it

Begins with `MXCDDRAW`, then a 32-bit version, 1 or `02 00 02 00`, and a 32-bit length, with `VARS` at offset 16. The extensions are `.mcdraw`, `.mca` and `.mc2`.

Libraries of symbols (`.mclib`) begin with `MXCDLIBY` instead, and the program's settings with `MXCDPRFS`. An older kind of file begins with `00 00 00 02 FF FF FF 01`.

Names other tools give it: `MaxonCAD 2 drawing`.

## Versions and variants

| Start | What it is |
|---|---|
| `00 00 00 02` | the oldest kind, without names for its blocks. Seen in the frames that come with version 2.5 |
| `MXCDDRAW`, version 1 | most files. Made by the Amiga program |
| `MXCDDRAW`, version `02 00 02 00` | a newer kind with group numbers on each object and longer pens and layers |

MaxonCAD 2.5 refuses the third kind and says that it was made with a newer version. One of these files says that it was imported from "a MaxonCAD A drawing", and names Courier as its font, so they are probably from the program for another computer.

The program can save as "MaxonCAD 2.0" or "MaxonCAD 1.x". The second is probably the oldest kind, but that wasn't tested, as the demo can't save.

The program also came out for the NeXT under the name Acadamy, sold by another company, and the two can read each other's files. A Windows version was announced for CeBIT 1993. Both are from [messages in a newsgroup](https://discmaster.textfiles.com/view/29330/Peanuts-1.iso/Usenet/Usenet.tgz/Usenet.tar/news/1993/de.comp.sys.next-93/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D.gz/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D) in March 1993.

TrID also knows files for fonts (`.mcfont`).

## What opens it

The original program. dexvert recognises the files but cannot convert them.

## Documentation

None found.

## Samples

- [dexvert samples: maxonCADDrawing](https://sembiance.com/fileFormatSamples/image/maxonCADDrawing/)
- 92 files on [DiscMaster](https://discmaster.textfiles.com/search?format=maxonCADDrawing), dated 1992 to 1997

## Original software

- [Demo of MaxonCAD 2.5](https://discmaster.textfiles.com/browse/4756/Amiga%20Plus%20CD%20-%201995%20-%20No.%202.iso/maxon/maxoncad_2.5-demo) (1994) on the CD of Amiga Plus 2/1995. It opens, draws and prints, but can't save

## Related formats

None recorded yet.

## Technical specification

No description was found. This was worked out from found files: 24 different drawings on DiscMaster, five drawings and four libraries of the demo of version 2.5, and seven frames of the older kind. One of the drawings is damaged; all the others are read to the last byte, and each of 1,112 groups has the number of members it says. What the numbers do was then tried in the demo, with files in which one number was changed. The kind with version `02 00 02 00` couldn't be tried there.

The file starts with `MXCDDRAW`, a u32 version (1 or `02 00 02 00`), and a u32 length of the rest. Numbers have the high byte first. After this 16-byte header the file is a chain of blocks: four letters, a u32 length, and the contents, which can be more blocks. In the newer kind a block can have an odd length, and has one byte after it that isn't counted. In version 1 all lengths are even; the program stopped working on a file with an odd one.

| Block | Contents |
|---|---|
| `VARS` | settings, see below |
| `PENS` | a block for each pen, starting with its number: `PEN ` with 10 bytes, `PENT` with 22 in the newer kind |
| `LIBS` | an `LBRF` for each library of symbols that the drawing uses |
| `FONS` | a `FONT` block for each font: a u32 number and a file name, such as `stdprop.mcfont` |
| `LYRS` | a block for each layer: `LAYR`, or `LYRT` in the newer kind |
| `GRPS` | newer kind only: a `GROU` block for each group, like the head of a `GRP ` with the number of the group in front |
| `GO2D` | the drawing |

Coordinates are f32, in thousandths of a millimetre at full size, and y points up. Angles are f32 in radians, anticlockwise. Names and texts end with a zero, and in version 1 are filled up to an even length.

### Settings, pens and layers

| Block | Contents |
|---|---|
| `ORIG` | f32 x, y: the origin set by the user. The program shows positions counted from it |
| `RULR` | f64 scale, such as 0.01 for 1:100. Objects and letters are stored at full size |
| `GRID` | u16, bit 0 shows the grid; two pairs of f32 |
| `AXIS` | u16, f32 direction of the x and of the y axis, for drawing on slanted axes |
| `STVW`, `PAGE`, `WNDW`, `INFO` | in some files. `STVW` probably has stored views, 20 bytes each |

**Pen** in `PEN `: u32 number, u16 width from 0 to 5, u16 pattern, u16 colour. The patterns are 0 solid, 1 dots, 2 short dashes, 3 dashes, 4 dash and dot, 5 dash and two dots. The colours are those of the program's screen: 0 grey, the background, 1 black, 2 dark green, 3 green, 4 yellow, 5 light green, 6 white, 7 blue. Some files have numbers above 7.

**Layer** in `LAYR`: u32 number, u16 flags, u16 colour, name. The flags are 1 visible, 2 the active layer, 4 use the colour of the layer and not that of the pen, 64 probably may be changed. `LYRT` has 4 more bytes before the name.

**`LBRF`**: folder, name of the library, then a `SYRF` for each symbol: u32 number, name. If the library isn't found, the program leaves these symbols out and says nothing.

### Objects

Every object starts with the u32 numbers of its layer and its pen. In the newer kind there are eight more bytes before them, and the second four are the number of the group it belongs to, or 0. So colours and line widths belong to pens.

| Block | Object | After layer and pen |
|---|---|---|
| `LINE` | line | x and y of both ends |
| `CIRC` | circle | centre, radius |
| `CARC` | arc | centre, radius, start and end angle |
| `ELLP` | ellipse | centre, two radii |
| `EARC` | part of an ellipse | the same, start and end angle |
| `RELL` | turned ellipse | centre, two radii, angle |
| `REAC` | part of a turned ellipse | centre, two radii, the angle it is turned by, start and end angle |
| `POLY` | freehand line | x and y of the start, u32 length in bytes, then steps, each counted from the point before. The length of the block is 4 too small |
| `POIN` | point | x, y, u32 shape: 1 dot, 2 cross, 4 small circle |
| `TEXT` | text | see below |
| `MLIN`, `MARC` | line or arc of a dimension with its arrows | first as `LINE` or `CARC`, then 8 bytes that weren't worked out, u32 arrows, u32 length of an arrow |
| `SYMB` | placed symbol | x, y, four f64 a, b, c, d, u32 number of the symbol. Its point u, v goes to x + a u + b v, y + c u + d v |
| `GRP ` | group | see below |

Start and end of a part of an ellipse are parameters t and not directions: a point is centre + (r1 cos t, r2 sin t), before the ellipse is turned.

The arrows of `MLIN` have four bits for each end, the first end lowest: 1 nothing, 2 dot, 4 arrow, 8 slash. 256 puts the arrows outside, pointing in.

**Text** is x, y, u32 place, f32 height, f64 width, f32 angle, f32 slant, u32 number of the font, then the letters and one more row. Place is 1 to start at the point, 2 to be centred on it and 4 to end there; the newer kind adds 8. An unknown font gives the program's own one. The row after the letters has a byte for each letter: 2 underlined, 8 raised, 16 lowered. The other bits changed nothing on the screen. Both rows end with a zero and are filled up to an even length. Without the second row the program doesn't open the file.

The text has marks inside it as well: `<` raises what follows, `>` lowers it, and `!` goes back to normal. So `33,3<+2>00!` is 33.3 with a tolerance of +2 and 00, and `R>Z!5` is an R with a small lowered Z, then 5.

A `GRP ` has no layer or pen. It has 26 bytes, with the u32 kind at 8 and the u32 number of its members at 12, and then the blocks of its members:

| Kind | What it is |
|---|---|
| 0 | a group made by the user |
| 1, 2, 4, 5 | made by the program. 1 is probably a rectangle, 2 a double line and 4 a polygon |
| 3 | hatching, as finished lines |
| 6, 9 | dimension of a length |
| 7 | dimension of a radius |
| 8 | dimension of an angle |

Dimensions have 36 more bytes before their members, starting with the two points they measure.

### Libraries

A library has the same header and blocks. After `FONS` and `PENS` comes a `SYDF` for each symbol: its name, four f32 for the box around it, and its objects, all with layer 0.

### The oldest kind

It has no letters for its blocks. Numbers are i32 with the high byte first, in the same unit. A u32 of 2 is followed by these marks:

| Mark | What follows |
|---|---|
| `FFFFFF01` | u32 10, u32 64, x and y of the origin |
| `FFFFFF0E` | 8 bytes, not worked out |
| `FFFFFF03` | a layer: name, u16 flags and u16 colour as above, then its objects |
| `FFFFFF04` | end of the layer |
| `FFFFFF02` | end of the file |

An object is u8 kind, u8 width, u16 that was always 1. If 0x40 is added to the kind, the u32 number of a group follows. Kind 1 is a line with four numbers. Kind 9 is a text: x, y, place, width, height, angle, then the two rows as above. All names and rows are filled up to a multiple of four here. Other kinds were not seen.

## Open questions and notes

- dexvert's notes say that 92 different files are on DiscMaster
- Not worked out: the groups of kinds 1, 2, 4 and 5 for certain, most of the numbers of a dimension, `PAGE` and `WNDW`, and the longer pens and layers of the newer kind

## Sources

- Date limit: a sample from 1992 on [DiscMaster](https://discmaster.textfiles.com/search?format=maxonCADDrawing)
- [Newsgroup messages of March 1993](https://discmaster.textfiles.com/view/29330/Peanuts-1.iso/Usenet/Usenet.tgz/Usenet.tar/news/1993/de.comp.sys.next-93/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D.gz/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D)
- [dexvert: `src/format/image/maxonCADDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/maxonCADDrawing.js)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
