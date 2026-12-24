---
id: maxoncad
name: "MaxonCAD (Amiga)"
also_known_as: ["MaxonCAD 2"]
kinds: ["vector"]
extensions: ["mc2", "mcdraw", "mca"]
mime_types: []
platforms: ["Amiga", "NeXT", "Windows"]
developers: ["Maxon"]
first_released: "~1992"
date_basis: "estimate, with a sourced limit of <=1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["maxonCADDrawing"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "original software", "documentation"]
---

# MaxonCAD (Amiga)

Drawings from MaxonCAD 2, a CAD program for the Amiga.

## How to recognise it

Begins with `MXCDDRAW`, then a 32-bit version, 1 or `02 00 02 00`, and a 32-bit length, with `VARS` at offset 16. The extensions are `.mcdraw`, `.mca` and `.mc2`.

Names other tools give it: `MaxonCAD 2 drawing`.

## Versions and variants

Of 16 samples looked at, 14 have version 1 and two have `02 00 02 00`. The second kind adds group numbers to each object, colours to the layers, and longer pens.

The program also came out for the NeXT under the name Acadamy, sold by another company, and the two can read each other's files. A Windows version was announced for CeBIT 1993. Both are from [messages in a newsgroup](https://discmaster.textfiles.com/view/29330/Peanuts-1.iso/Usenet/Usenet.tgz/Usenet.tar/news/1993/de.comp.sys.next-93/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D.gz/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D) in March 1993.

TrID also knows files for fonts (`.mcfont`) and libraries (`.mclib`).

## What opens it

No reader was found. dexvert recognises the files but cannot convert them.

## Documentation

None found.

## Samples

- [dexvert samples: maxonCADDrawing](https://sembiance.com/fileFormatSamples/image/maxonCADDrawing/)
- 92 files on [DiscMaster](https://discmaster.textfiles.com/search?format=maxonCADDrawing), dated 1992 to 1997

## Original software

No copy was found. A search of archive.org for "maxoncad" gives six results, among them the magazine [Amiga Magazin 9/1994](https://archive.org/details/amiga-magazin-1994-09); the ones looked at are magazines and not the program.

## Related formats

None recorded yet.

## Technical specification

No description was found. This was worked out from 16 of the files on DiscMaster. All of them read to the end, the drawings look right, and each of the 417 groups has the number of members it says.

The file starts with `MXCDDRAW`, a u32 version (1 or `02 00 02 00`), and a u32 length. Numbers have the high byte first. After this 16-byte header the file is a chain of blocks: four letters, a u32 length, and the contents, which can be more blocks. A block with an odd length has one byte after it that isn't counted.

| Block | Contents |
|---|---|
| `VARS` | settings, in blocks `ORIG` (origin), `RULR` (ruler), `GRID` and `AXIS`, and `STVW`, `PAGE` and `WNDW` in some files |
| `PENS` | a block for each pen, starting with its number: `PEN ` with 10 bytes, `PENT` with 22 in version 2 |
| `LIBS` | empty in the samples |
| `FONS` | a `FONT` block for each font: a u32 number and a file name, such as `stdprop.mcfont` |
| `LYRS` | a block for each layer: u32 number, u16 flags, then the name in `LAYR`; `LYRT`, in version 2, has 4 more bytes before the name |
| `GRPS` | version 2 only: a `GROU` block for each group, like the head of a `GRP ` with the number of the group in front |
| `GO2D` | the drawing |

Every object starts with the u32 numbers of its layer and its pen. In version 2 there are eight more bytes before them, and the second four are the number of the group it belongs to, or 0. So colours and line widths belong to pens. Coordinates are f32, in thousandths of a millimetre, and y points up. Angles are f32 in radians, anticlockwise.

| Block | Object | After layer and pen |
|---|---|---|
| `LINE` | line | x and y of both ends |
| `CIRC` | circle | centre, radius |
| `CARC` | arc | centre, radius, start and end angle |
| `ELLP` | ellipse | centre, two radii |
| `EARC` | part of an ellipse | the same, start and end angle |
| `REAC` | part of a turned ellipse | the same, then the angle it is turned by |
| `POLY` | many points | a centre, a u32 length in bytes, and points counted from the centre; how they are joined was not worked out. The length of the block is 4 too small |
| `TEXT` | text | x, y, u32 font, f32 height, f64 width, f32 angle, f32 slant, u32, then the text and a zero |
| `MLIN`, `MARC` | line or arc of a dimension with its arrows | first as `LINE` or `CARC`, then the measured points |
| `GRP ` | group | see below |

A `GRP ` has no layer or pen. It has 26 bytes, with the u32 kind at 8 and the u32 number of its members at 12, and then the blocks of its members:

| Kind | What it is |
|---|---|
| 0 | a plain group |
| 1 | probably a rectangle: one seen, with 4 lines |
| 2 | not worked out: two seen, with 14 and 18 lines |
| 3 | hatching, as finished lines |
| 4 | probably a polygon: ten seen, each with 6 lines |
| 6, 9 | dimension of a length |
| 7 | dimension of a radius |
| 8 | dimension of an angle |

Dimensions have 36 more bytes before their members, starting with the two points they measure.

Text has marks inside it: `<` raises what follows, `>` lowers it, and `!` goes back to normal. So `33,3<+2>00!` is 33.3 with a tolerance of +2 and 00, and `R>Z!5` is an R with a small lowered Z, then 5.

## Open questions and notes

- dexvert's notes say that 92 different files are on DiscMaster.

## Sources

- Date limit: a sample from 1992 on [DiscMaster](https://discmaster.textfiles.com/search?format=maxonCADDrawing)
- [Newsgroup messages of March 1993](https://discmaster.textfiles.com/view/29330/Peanuts-1.iso/Usenet/Usenet.tgz/Usenet.tar/news/1993/de.comp.sys.next-93/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D.gz/MaxonCad%20fuer%20NeXT%09%5BMatthias%20Zepf%5D)
- [dexvert: `src/format/image/maxonCADDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/maxonCADDrawing.js)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
