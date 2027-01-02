---
id: maxoncad
name: "MaxonCAD (Amiga)"
also_known_as: ["MaxonCAD 2"]
kinds: ["vector"]
extensions: ["mcdraw", "mclib", "mc2", "mca"]
mime_types: []
platforms: ["Amiga", "NeXTSTEP", "Windows"]
developers: ["Frank Müller", "MAXON Computer"]
first_released: "~1992"
date_basis: "estimate, with a sourced limit of <=1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["maxonCADDrawing"]
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# MaxonCAD (Amiga)

Drawings from MaxonCAD, a flat CAD program for the Amiga with German menus.

## How to recognise it

Begins with `MXCDDRAW`, then a 32-bit version, 1 or `02 00 02 00`, and a 32-bit length, with `VARS` at offset 16. The extensions are `.mcdraw`, `.mca` and `.mc2`.

Libraries of symbols (`.mclib`) begin with `MXCDLIBY` instead, and the program's settings with `MXCDPRFS`. A file of version 1 of the program begins with `00 00 00 02`, then `FF FF FF 01` for a drawing or `FF FF FF 07` for a library.

Names other tools give it: `MaxonCAD 2 drawing`.

## Versions and variants

| Start | What it is |
|---|---|
| `00 00 00 02` | version 1 of the program, without names for its blocks. Version 2.5 saves it as "MaxonCAD 1.x" and opens it |
| `MXCDDRAW`, version 1 | most files. Made by the Amiga program |
| `MXCDDRAW`, version `02 00 02 00` | a newer kind with group numbers on each object and longer pens and layers |

MaxonCAD 2.5 refuses the third kind and says that it was made with a newer version. One of these files says that it was imported from "a MaxonCAD A drawing", and names Courier as its font, so they are probably from the program for another computer.

What it saves as "MaxonCAD 1.x" has no fonts, no slant, no points and no stored views.

The program also came out for the NeXT under the name Acadamy, sold by another company, and the two can read each other's files. A Windows version was announced for CeBIT 1993. Both are from [messages in a newsgroup](https://discmaster.textfiles.com/view/29330/Peanuts-1.iso/Usenet/Usenet.tgz/Usenet.tar/news/1993/de.comp.sys.next-93/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D.gz/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D) in March 1993.

TrID also knows files for fonts (`.mcfont`).

## What opens it

| Program | What it does |
|---|---|
| MaxonCAD (Amiga) | the original program |
| [oldcad](https://github.com/bitplane/oldcad) (Python) | reads drawings and libraries of both versions, writes drawings of version 2, and turns them into other formats. It doesn't read `02 00 02 00` |

dexvert recognises the files but cannot convert them.

## Documentation

- [Notes and a guide](https://github.com/bitplane/old-software-notes/tree/master/maxoncad-full), worked out from files that were made in the full program

## Samples

- [dexvert samples: maxonCADDrawing](https://sembiance.com/fileFormatSamples/image/maxonCADDrawing/)
- Drawings made in version 2.5, each saved in both versions and with pictures of the screen, are in the [test data of oldcad](https://github.com/bitplane/oldcad/tree/master/tests/data/maxoncad-full)
- 92 files on [DiscMaster](https://discmaster.textfiles.com/search?format=maxonCADDrawing), dated 1992 to 1997

## Original software

- [Demo of MaxonCAD 2.5](https://discmaster.textfiles.com/browse/4756/Amiga%20Plus%20CD%20-%201995%20-%20No.%202.iso/maxon/maxoncad_2.5-demo) (1994) on the CD of Amiga Plus 2/1995. It opens, draws and prints, but can't save

## Related formats

None recorded yet.

## Technical specification

No description was found. This was first worked out from found files: 24 different drawings on DiscMaster, five drawings and four libraries of the demo of version 2.5, and seven frames of the older kind. One of the drawings is damaged; all the others are read to the last byte, and each of 1,112 groups has the number of members it says. What the numbers do was then tried in the demo, with files in which one number was changed. Later the full version 2.5 opened new files, plotted them, and saved them again in both versions. The kind with version `02 00 02 00` couldn't be tried there.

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
| `STVW`, `PAGE`, `WNDW`, `INFO` | in some files. `STVW` has the stored views, 20 bytes each: u32 key of the number pad, f32 x and y of the bottom left corner of the window, f64 zoom. At 1 the window shows about 203 × 162 mm |

**Pen** in `PEN `: u32 number, u16 width from 0 to 5, u16 pattern, u16 colour. The patterns are 0 solid, 1 dots, 2 short dashes, 3 dashes, 4 dash and dot, 5 dash and two dots. The colours are those of the program's screen: 0 grey, the background, 1 black, 2 dark green, 3 green, 4 yellow, 5 light green, 6 white, 7 blue. Some files have numbers above 7. Colour 0 is drawn in black.

Lines are 0.25, 0.35, 0.5, 0.7, 1 and 1.4 mm wide on paper. Their dashes and gaps are 2, 1 mm for pattern 1, then 3, 1; 4, 1; 5, 1, 1, 1; and 5, 1, 1, 1, 1, 1. On the screen both have a fixed number of dots.

**Layer** in `LAYR`: u32 number, u16 flags, u16 colour, name. The flags are 1 visible, 2 the active layer, 4 use the colour of the layer and not that of the pen, 80 may be changed. `LYRT` has 4 more bytes before the name.

**`LBRF`**: folder, name of the library, then a `SYRF` for each symbol: u32 number, name. If the library isn't found, version 2.5 asks whether to go on, and then leaves these symbols out. Everything in a copy has the colour of the copy's pen.

The newest layer is the first in `LYRS`, and it's on top of the others. The first object of a layer is on top of the rest. Each time that the program saves a drawing which it opened, both are the other way round.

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
| `POIN` | point | x, y, u32 shape: 1 dot, 2 cross, 4 small circle. The last two are 2 mm wide on paper, and a dot isn't printed |
| `TEXT` | text | see below |
| `MLIN`, `MARC` | line or arc of a dimension with its arrows | first as `LINE` or `CARC`, then the two places that are measured (x and y of both, or two angles), u32 arrows, u32 length of an arrow |
| `SYMB` | placed symbol | x, y, four f64 a, b, c, d, u32 number of the symbol. Its point u, v goes to x + a u + b v, y + c u + d v |
| `GRP ` | group | see below |

Start and end of a part of an ellipse are parameters t and not directions: a point is centre + (r1 cos t, r2 sin t), before the ellipse is turned.

The arrows of `MLIN` have four bits for each end, the first end lowest: 1 nothing, 2 dot, 4 arrow, 8 slash. 256 puts the arrows outside, pointing in. An arrow is filled and half as wide as it's long. A dot is a ring with a radius of 0.8 mm on paper. A slash goes from its length to the left and below to the same to the right and above.

**Text** is x, y, u32 place, f32 height, f64 width, f32 angle, f32 slant, u32 number of the font, then the letters and one more row. Place is 1 to start at the point, 2 to be centred on it and 4 to end there; the newer kind adds 8. An unknown font gives the program's own one. The row after the letters has a byte for each letter: 2 underlined, 8 raised, 16 lowered. 4 leans by the slant, and 1 is an ordinary letter. 32 is for the letters that the program worked out as the number of a dimension. Both rows end with a zero and are filled up to an even length. Without the second row the program doesn't open the file.

The text has marks inside it as well: `<` raises what follows, `>` lowers it, and `!` goes back to normal. So `33,3<+2>00!` is 33.3 with a tolerance of +2 and 00, and `R>Z!5` is an R with a small lowered Z, then 5. Two of them are the sign itself, as in `<<`. What's raised and what's lowered right after it start at the same place.

The height is that of the place of a letter. A capital of `standard.mcfont` goes from 0.05 to 0.95 of it and each place is as wide as it's high, times the width. In `stdprop.mcfont` each letter is as wide as it needs to be, with 0.12 heights between them. In `complex.mcfont` a capital is 0.72 high and stands on the text's own point. Raised and lowered letters are half as big and start 0.6 above and 0.1 below. Only the letters of ASCII and `§©°±ÄÖÜßäöüø` have a shape.

A `GRP ` has no layer or pen. It has 26 bytes, with the u32 kind at 8 and the u32 number of its members at 12, and then the blocks of its members:

| Kind | What it is |
|---|---|
| 0 | a group made by the user |
| 1 | rectangle |
| 2 | polygon or a line with corners |
| 3 | hatching, as finished lines |
| 4 | regular polygon |
| 5, 11 | made by the program. 11 has the 36 bytes of a dimension too |
| 6 | dimension of a length |
| 7 | dimension of a radius |
| 8 | dimension of an angle |
| 9 | dimension of a diameter |

After the number of members come a u32 that's 1 if the group has a fixed point, and the f32 x and y of that.

Dimensions have 36 more bytes before their members, which are usually an `MLIN` or `MARC`, the lines up to it and a `TEXT`:

| Offset | Type | What it is |
|---|---|---|
| 0 | 4 × f32 | the two points that are measured, or noughts for an angle |
| 16 | u32 | unit, as a power of ten of a thousandth of a millimetre: 3 for mm, 6 for m. An angle has 1000 |
| 20 | u32 | the last place of the number, in the same way. 1 is for 0.01 mm. An angle counts from 3 too |
| 24 | u16 | lines from the points: 1 the first, 2 the second |
| 26 | u16 | 2 leaves out noughts at the end, 4 always has all the places, 8 writes metres with raised millimetres |
| 28 | f64 | what the length is multiplied by |

### Libraries

A library has the same header and blocks. After `FONS` and `PENS` comes a `SYDF` for each symbol: its name, four f32 for the box around it, and its objects, all with layer 0.

### Version 1

It has no letters for its blocks. Numbers are i32 with the high byte first, in the same unit. Angles are in 1/2³⁰ of a turn. Names and rows end with a zero and are filled up to a multiple of four. A u32 of 2 is followed by these marks:

| Mark | What follows |
|---|---|
| `FFFFFF01` | u32 10, u32 64, x and y of the origin |
| `FFFFFF0B` | a library: folder and name. Then `FFFFFF0D` and a name for each of its symbols, which are counted from 1, and `FFFFFF0C` at the end |
| `FFFFFF0E` | a group: u32 number of the group that it's in or 0, u16 kind as above, u16 number of members. Groups are counted from 1 |
| `FFFFFF0F` | the same with a fixed point: x and y come last |
| `FFFFFF03` | a layer: name, u16 flags and u16 colour as above, then its objects |
| `FFFFFF04` | end of the layer |
| `FFFFFF02` | end of the file |

An object is u8 kind, then u8 width, pattern and colour. If 0x40 is added to the kind, the u32 number of a group follows. The members of a group are in the file from the last to the first.

| Kind | Object | What follows |
|---|---|---|
| 1 | line | x and y of both ends |
| 2 to 7 | circle, arc, ellipse, part of an ellipse, turned ellipse, part of a turned ellipse | the same numbers as in version 2 |
| 8 | freehand line | x, y, u32 number of 16-bit words, then runs of steps: an i16 n and n numbers of 16 bits, or −n words that are numbers of 32 bits. Filled up to a multiple of four |
| 9 | text | x, y, place, width and height of a letter, angle, then the two rows |
| 10 | symbol | x, y, four times an i32 in 1/2³¹ and the i32 power of two that it has, u32 number of the symbol |
| 13 | line up to the one of a dimension | as a line, then u32 1 or 2 for the point that it's from |
| 14, 15 | line or arc of a dimension | the numbers, arrows and length of an arrow as in version 2, then the u32 unit and last place |

A diameter has kind 6 here.

A library has `FFFFFF07` first. Each symbol is `FFFFFF09`, its name and the four numbers of its box, then its objects and `FFFFFF0A`. The file ends with `FFFFFF08`. An object of a symbol is u16 kind, u8 width and u8 pattern:

| Kind | Object | What follows |
|---|---|---|
| 1 | line | x and y of both ends |
| 2 | circle or ellipse | centre, two radii, the angle it's turned by, its sine and cosine |
| 3 | part of one | centre, two radii, the angle it's turned by, start and end, those two again in 1/256 of a turn, the sine and cosine, and where both ends are from the centre |

## Open questions and notes

- dexvert's notes say that 92 different files are on DiscMaster
- Not worked out: `PAGE` and `WNDW`, and the longer pens and layers of the newer kind

## Sources

- Date limit: a sample from 1992 on [DiscMaster](https://discmaster.textfiles.com/search?format=maxonCADDrawing)
- [Newsgroup messages of March 1993](https://discmaster.textfiles.com/view/29330/Peanuts-1.iso/Usenet/Usenet.tgz/Usenet.tar/news/1993/de.comp.sys.next-93/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D.gz/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D)
- [dexvert: `src/format/image/maxonCADDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/maxonCADDrawing.js)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
