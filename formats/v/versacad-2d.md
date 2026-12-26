---
id: versacad-2d
name: "VersaCAD 2D"
also_known_as: ["VersaCAD"]
kinds: ["vector"]
extensions: ["2d"]
mime_types: []
platforms: ["DOS", "Classic Mac OS"]
developers: ["Versacad Corp."]
first_released: "~1980"
date_basis: "estimate, with a sourced limit of <=1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["versaCAD2DDrawing"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# VersaCAD 2D

Drawings from VersaCAD, a CAD program.

## How to recognise it

Files start with `00 08`: a word whose top five bits are the kind of the first record, 1. The database version follows at byte 2 as a 16-bit number, low byte first: 52, 54, 60, 70 or 80. The length is a multiple of 512.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 5.2 | not found | version number 52 in the file | [vcadview](https://github.com/dbrant/vcadview/blob/master/docs/FORMAT.md) |
| 5.4 | by 1988 | 54; the Macintosh program used it too | [the maker's Macintosh header](https://discmaster.textfiles.com/view/21171/Eagles_Nest_Mac_Collection_Disc_2.TOAST/CAD%20%26%20Drafting/VersaCadIIb/HyperCAD%20Stacks%201%20of%202/Source/segs.h/segs.h) |
| 6.0, 7.0 | by 1995 | 60, 70; seen in samples | [DiscMaster](https://discmaster.textfiles.com/search?format=versaCAD2DDrawing) |
| 8.0 | not found | 80; library symbols can have attributes | [the maker's DOS header](https://discmaster.textfiles.com/view/29651/ibm0330-0339/ibm0336.tar/ibm0336/FSW_CAD1.ZIP/SEGS.EXE/SEGS.H) |

## What opens it

| Program | What it does |
|---|---|
| vcadview (runs in a web browser, 2026) | shows and converts drawings; its author says it was written with the help of AI; tried on 3,007 drawings of versions 5.2 to 7.0 |

vcadview was not run for this page.

## Documentation

- [`SEGS.H`](https://discmaster.textfiles.com/view/29651/ibm0330-0339/ibm0336.tar/ibm0336/FSW_CAD1.ZIP/SEGS.EXE/SEGS.H), the maker's own C header for version 8.0, with every record and all the limits
- [`segs.h`](https://discmaster.textfiles.com/view/21171/Eagles_Nest_Mac_Collection_Disc_2.TOAST/CAD%20%26%20Drafting/VersaCadIIb/HyperCAD%20Stacks%201%20of%202/Source/segs.h/segs.h), the same for version 5.4 on the Macintosh. Its notice allows anyone to use and change it
- [vcadview: description of the format](https://github.com/dbrant/vcadview/blob/master/docs/FORMAT.md), worked out from files

## Samples

- 51 files on [DiscMaster](https://discmaster.textfiles.com/search?format=versaCAD2DDrawing), dated 1988 to 1995

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From the maker's headers. The parts marked * were checked in five drawings of versions 6.0 and 7.0.

The file is a row of 128-byte records*, padded to a multiple of 512*. Numbers have the low byte first. Coordinates are 8-byte floating-point numbers in drawing units; the unit is one of the settings. The top five bits of the first word give the kind of record:

| Kind | Record |
|---|---|
| 1 to 7 | settings: version and counts, windows, grids and units, switches and levels, current properties, dimension settings, other |
| 8 | the rest of a long text |
| 9, 10 | a saved window, a plot setting |
| 11 | a symbol: library, name, first record, number of records, size and handle |
| 12 | a drawn object |
| 13 to 15 | attributes |

The first record has 16-bit numbers for the version at byte 2, the first object's record number at 4, the number of object records at 6, the number of symbols at 8 and the number of records in symbols at 10. Objects come first, then the symbol records, then the objects inside symbols*.

### Drawn objects

All objects start alike:

| Offset | Size | Contents |
|---|---|---|
| 0 | 2 | kind of record, and flags |
| 2 | 1 | level* |
| 4, 5 | 1 + 1 | line width, plotter pen* |
| 7 | 1 | line style* |
| 8 | 12 | three numbers for other makers' programs |
| 20 | 8 | top and bottom height, two 4-byte floating-point numbers |
| 28 | 16 | x and y |
| 44 | 16 | x and y of the handle |
| 60 | 8 | rotation |
| 68 | 8 | group name |
| 76 | 2 | spare |
| 78 | 2 | low four bits: the class. The other twelve: colour* |
| 80 | 48 | depends on the class |

| Class | Object | Its own data |
|---|---|---|
| 1 | line | distance to the other end; hatch line and guide line are flags |
| 2 | rectangle | width and height |
| 3 | ellipse, circle, arc or polygon | two radii, start and end angle, number of sides, direction |
| 4 | text | width and height, font number, length, up to 29 characters; more go in a record of kind 8 |
| 5 | linear dimension | the measured points, offsets, arrows |
| 6 | Bézier curve | three more points |
| 7 | point | |
| 8 | symbol | library and symbol name, scale in x and y, size, record number |
| 9 | angular dimension | the measured points, angle, arrows |
| 10 | reference drawing | a 2 by 2 matrix and a file name |

### Limits

| What | Limit |
|---|---|
| Objects | 32,004 |
| Levels | 256; level 255 is for reference drawings |
| Colours, pens | 4,095, 31 |
| Line styles, line widths | 63, 31 |
| Fonts | 255 |
| Characters in a text | 124 |
| Characters in a group, symbol or file name | 7, 8, 8 |
| Attributes of a symbol | 6 fields, with 40 characters each |

The file holds only numbers for colours, line patterns and fonts. What they look like is in the program's own files.

## Open questions and notes

- The date is an estimate; the oldest samples are from 1988.
- vcadview's notes call class 7 an arrowhead. The maker's header calls it a point, with marks at its ends as for other objects.

## Sources

- Date: no source
- <https://github.com/dbrant/vcadview>
- <https://github.com/dbrant/vcadview/blob/master/docs/FORMAT.md>
- [`SEGS.H`](https://discmaster.textfiles.com/view/29651/ibm0330-0339/ibm0336.tar/ibm0336/FSW_CAD1.ZIP/SEGS.EXE/SEGS.H) and [`segs.h`](https://discmaster.textfiles.com/view/21171/Eagles_Nest_Mac_Collection_Disc_2.TOAST/CAD%20%26%20Drafting/VersaCadIIb/HyperCAD%20Stacks%201%20of%202/Source/segs.h/segs.h) by Versacad Corp.
- Date limit: samples dated 1988 on [DiscMaster](https://discmaster.textfiles.com/search?format=versaCAD2DDrawing)
