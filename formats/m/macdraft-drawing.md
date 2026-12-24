---
id: macdraft-drawing
name: "MacDraft drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["mdd"]
mime_types: []
platforms: ["Mac"]
developers: ["Innovative Data Design", "Microspot"]
first_released: "1984"
date_basis: "sourced; first release of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["macDraftDrawing"]
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# MacDraft drawing

Drawings from MacDraft, a drafting program for the Macintosh. It was first made by Innovative Data Design and later taken over by Microspot.

## How to recognise it

- Version 1 files begin with `00 02 00 00 00 02 02 62 02 62`.
- Version 4 and 5 files begin with `MDDC20`.

Names other tools give it: `MacDraft drawing` (extension `.mdd`).

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| MacDraft 1 | 1984 | First release of the program | [Wikipedia](https://en.wikipedia.org/wiki/MacDraft) |
| MacDraft 4 and 5 | not found | A new layout. Libraries of shapes are kept in similar files | [libmwaw](https://github.com/deepin-community/libmwaw/blob/master/src/lib/MacDraft5Parser.cxx) |

## What opens it

| Program | What it does |
|---|---|
| [libmwaw](https://github.com/deepin-community/libmwaw) (used by LibreOffice) | reads versions 1, 4 and 5 |

This comes from the tool's own source, documentation or format list. libmwaw itself was not run, but its description of versions 4 and 5 was checked on 13 files; see below.

## Documentation

None found. libmwaw's source is the only description.

- [MacDraft on Wikipedia](https://en.wikipedia.org/wiki/MacDraft): about the program

## Samples

- 13 drawings of version 4 or 5 on [DiscMaster](https://discmaster.textfiles.com/search?format=macDraftDrawing), dated 2001 to 2005, all of them examples that came with MacDraft and PC Draft

## Original software

None recorded yet.

## Related formats

- [MacDraw](../m/macdraw.md): Apple's own drawing program of the same time

## Technical specification

This is version 4 and 5, the files that begin `MDDC20`. The layout is in the source of [libmwaw](https://github.com/deepin-community/libmwaw/blob/master/src/lib/MacDraft5Parser.cxx). It was checked with a separate reader on 13 files, 9 of them with the extension `.mdd`: all 7,820 objects in all layers were read, and all 13 drawings look right, among them floor plans, gardens and a cathedral. The angles of arcs, which way they run, and the places given below for the head were worked out from those files. Version 1 was not studied.

Numbers have the high byte first. Coordinates are i32 in 1/65,536 of a point, y before x, and y points down.

The head has 506 bytes. After it come the layers, then colours, patterns and other tables, as in a Mac's resource fork. The table marked `LAYI` holds the names of the layers, in 34 bytes each: name in 16 bytes, three u16, then u32 number of objects, u32 place in the file and u32 length.

A layer is a u32 number of objects, then the objects. Each has u16 length, not counted in itself, and:

| Offset | Meaning |
|---|---|
| 2 | u32 number of this object |
| 7 | u8 kind |
| 8 | u32 number of the group it belongs to, or 0 |
| 12 | i16 angle |
| 16 | u32 not 0 if a list of extras follows the object |
| 21 | u8 width of the line |
| 23 | u8 kind of line paint |
| 24 | u8 dashes; with 0x80 set, a thin line: 0x80 hairline, 0x90 half a point, 0xA0 three quarters |
| 25 | u8 arrows |
| 26 | u16 colour of the line |
| 28 | y, x of its origin |
| 38 | u32 not 0 if a list of names follows the object |

Closed kinds have the fill at 42: u8, u8 kind of paint, u16 colour. A point is u8, u8, y, x: 10 bytes.

| Kind | Object | Data |
|---|---|---|
| 0x01 | line | points at 44 |
| 0x03, 0x04 | polygon | u8 closed at 46, u16 number at 48, points at 50 |
| 0x09, 0x0A | rectangle | 4 points at 46 |
| 0x0B | rectangle with round corners | 4 points at 46, size of the corner |
| 0x14 | circle | centre at 50 and radius at 58, without the 2 bytes in front |
| 0x15, 0x17 | arc | centre, radius, then two angles in 1/65,536 of a degree, then three points: start, end and one between |
| 0x16 | part of an ellipse | the same with two radii, height first |
| 0x18 | ellipse | centre at 50, half height, half width |
| 0x1E, 0x1F | Bézier curves | u8 closed at 46, u16 number of curves at 48, 3 points for each and 1 more |
| 0x28 | text | box; the text follows the object |
| 0x30 | picture | box and the number of the picture |
| 0x33, 0x35 | group | list of the numbers of its objects |
| 0x51 to 0x58 | dimensions | not seen |
| 0x63 | label with the area of another object | not seen |
| 0x64 | double line | 6 points at 54: for each end, the middle, one side and the other side |
| 0x65 | double line with corners | u16 number at 58, then the middle line, one side and the other side |

The angles of an arc are measured clockwise from the top. It runs anticlockwise from the first angle to the second.

A list of extras has u16 length, 6 bytes, u16 number of extras at 8, and the extras from 30 on, 6 bytes each: u16 kind and u32 value. 501 is how solid the fill is and 502 the same for the line, from 0 to 255.

A text has two boxes of four u16, u16 length at 16, the text at 22 in Mac Roman, u16 number of style changes, and 20 bytes for each: u32 position, u16, u16 height of the line, u16 font, u8 style, u8, u16 size, and red, green and blue as u16.

## Open questions and notes

- libmwaw says nothing about versions 2 and 3.

## Sources

- Date: <https://en.wikipedia.org/wiki/MacDraft>
- [libmwaw: `MacDraftParser.cxx`](https://github.com/deepin-community/libmwaw/blob/master/src/lib/MacDraftParser.cxx)
- [libmwaw: `MacDraft5Parser.cxx`](https://github.com/deepin-community/libmwaw/blob/master/src/lib/MacDraft5Parser.cxx)
- [libmwaw: `MWAWDocument.hxx`](https://github.com/deepin-community/libmwaw/blob/master/inc/libmwaw/MWAWDocument.hxx)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
