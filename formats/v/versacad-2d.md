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

Files start with `00 08`: a word whose top five bits are the kind of the first record, 1. The database version follows at byte 2 as a 16-bit number, low byte first: 50, 52, 54, 60, 70 or 80. The length is a multiple of 512.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 5.0 | not found | 50; one drawing on the disks of VersaCAD Design 5.3 | [WinWorld](https://winworldpc.com/product/versacad/53) |
| 5.2 | by 1988 | 52; the version of 13 of the 14 drawings that come with VersaCAD Design 5.3, so the program and the file have different numbers | [WinWorld](https://winworldpc.com/product/versacad/53), [vcadview](https://github.com/dbrant/vcadview/blob/master/docs/FORMAT.md) |
| 5.4 | by 1988 | 54; the Macintosh program used it too | [the maker's Macintosh header](https://discmaster.textfiles.com/view/21171/Eagles_Nest_Mac_Collection_Disc_2.TOAST/CAD%20%26%20Drafting/VersaCadIIb/HyperCAD%20Stacks%201%20of%202/Source/segs.h/segs.h) |
| 6.0, 7.0 | by 1995 | 60, 70; seen in samples | [DiscMaster](https://discmaster.textfiles.com/search?format=versaCAD2DDrawing) |
| 8.0 | not found | 80; library symbols can have attributes | [the maker's DOS header](https://discmaster.textfiles.com/view/29651/ibm0330-0339/ibm0336.tar/ibm0336/FSW_CAD1.ZIP/SEGS.EXE/SEGS.H) |

## What opens it

| Program | What it does |
|---|---|
| [oldcad](https://github.com/bitplane/oldcad) (Python) | reads and writes drawings of version 5.3 and its libraries, and turns them into other formats |
| vcadview (runs in a web browser, 2026) | shows and converts drawings; its author says it was written with the help of AI; tried on 3,007 drawings of versions 5.2 to 7.0 |

vcadview was not run for this page.

## Documentation

- [`SEGS.H`](https://discmaster.textfiles.com/view/29651/ibm0330-0339/ibm0336.tar/ibm0336/FSW_CAD1.ZIP/SEGS.EXE/SEGS.H), the maker's own C header for version 8.0, with every record and all the limits
- [`segs.h`](https://discmaster.textfiles.com/view/21171/Eagles_Nest_Mac_Collection_Disc_2.TOAST/CAD%20%26%20Drafting/VersaCadIIb/HyperCAD%20Stacks%201%20of%202/Source/segs.h/segs.h), the same for version 5.4 on the Macintosh. Its notice allows anyone to use and change it
- [vcadview: description of the format](https://github.com/dbrant/vcadview/blob/master/docs/FORMAT.md), worked out from files
- [Notes and readers for 2D drawings, libraries, 3D scenes, 3D objects and shaded pictures](https://github.com/bitplane/old-software-notes/tree/master/versacad), worked out from about 160 drawings made in version 5.3

## Samples

- 51 files on [DiscMaster](https://discmaster.textfiles.com/search?format=versaCAD2DDrawing), dated 1988 to 1995
- 14 drawings, two symbol libraries (`.2dl`) and 9 drawings from the 3D module (`.3d`) on the disks of [VersaCAD Design 5.3](https://winworldpc.com/product/versacad/53)

## Original software

- [VersaCAD Design 5.3](https://winworldpc.com/product/versacad/53) (DOS, 1988) at WinWorld, with the 2D, 3D and bill of materials modules
- [VersaCAD Entry Level](https://winworldpc.com/product/versacad/1985) (Tandy 2000, 1985) at WinWorld, with its manual
- [VersaCAD 2.1 and VersaCAD 3D](https://www.macintoshrepository.org/8520-versacad-2-1-3d) (Classic Mac OS, 1988, German) at Macintosh Repository

Version 5.3 runs in DOSBox-X and asks for no key. The `VPROMPT.EXE` on WinWorld's disk 1 is damaged, and the plotting and translator menus hang without it. The others were not run.

## Related formats

- `.2dl` symbol libraries start like a drawing, with `00 08` and the version. See [below](#symbol-libraries).
- `.3d`, from the 3D module, is a different format. See [below](#3d-scenes).
- `.3do` is one object from the 3D module's object editor. See [below](#3d-objects).
- `.shd` is a shaded picture from the 3D module. See [below](#shaded-pictures).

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

### Hatching, splines and dimensions

From drawings made in version 5.3:

- A hatch is saved as ordinary lines, with the number of the hatch set as a 16-bit number at offset 96. The spacing, the angle and the boundary are not saved.
- A spline becomes one Bézier curve for each span. A multiline becomes separate lines.
- A regular polygon is an ellipse record with 0x80000000 plus the number of sides at offset 112. An arc that runs clockwise has 0x40000000 there.
- A dimension is two records: the lines, then a text with the number. Nothing links them.
- A point (u, v) of a symbol lands at the symbol's x and y plus (scale x × u, scale y × v) turned by the rotation. A mirrored symbol has a negative y scale and half a turn added.

### What version 5.3 shows

Measured on its screen, with the settings that a new drawing has. The sizes are 8-byte floating-point numbers in the drawing's unit, whatever that is, so the marks grow and shrink with the window:

| Offset in the file | Size of | Usual value |
|---|---|---|
| 0x1B0 | an arrowhead | 0.15625 |
| 0x1B8 | half its angle, in radians | 0.13963 |
| 0x1C8 | one step of line width | 0.015625 |
| 0x1D8 | each arm of a cross | 0.125 |
| 0x1E0 | each half of a slash, along its slope | 0.0625 |
| 0x1E8 | the gap before an extension line, and how far it goes past the dimension line | 0.0625 |
| 0x1F0 | the line outside the extension lines | 0.25 |

- Line width 1 is a thin line, and each number after it adds a step. Width 0 floods the screen.
- Dashes are 16 dots of the screen long in all, however far the window is zoomed in. In dots, drawn and then not: style 2 is 4 4, 3 is 6 2, 4 is 13 1 1 1, 5 is 10 2 2 2, 6 is 6 2 2 2 2 2, 7 is 1 7 and 8 is 1 3. Style 9 is solid again like style 1, and so on.
- Colour 0 is black and can't be seen. 1 to 15 are white, red, green, blue, cyan, magenta, yellow, `555500`, `AA5500`, `00AA55`, `5500FF`, `AAAAAA`, `550055`, `AA0000` and `550000`, and 16 is white again.
- Fonts 1 to 3 are square letters, outlined letters and slanted ones. A letter takes up 1.5 times its width, with the gap after it. In other fonts, and for characters from 128 on, it shows question marks.
- It opens a drawing with 4,000 objects, 100 symbols and about 1,495 records inside symbols as it's installed. With more symbols it says how many its work library needs, and with many more objects it shows nothing. The setup program has those numbers.
- Opening and saving a drawing changes only byte 14, and sometimes the last digit of a window.

The Macintosh version has the same records with the high byte first and the bit fields from the other end. There, the numbers of a placed symbol start at byte 92 and not 91.

### Symbol libraries

The same 128-byte records, without the padding to 512. The first record holds 16-bit numbers at byte 8 for 4 plus the last box in use, at 10 for the record after the last object, and at 12 for the number of boxes. Box n is record 3 + n, all zero when empty, and the objects follow the boxes. A box is a symbol record: library name at 2, symbol name at 11, number at 20, first object at 22, number of objects at 24, then the width and height at 26 and the handle at 42 as 8-byte floating-point numbers. The objects are measured from the lower left corner of the symbol.

### 3D scenes

Records of 32 bytes, each starting with a 16-bit kind. The first is kind 1, with the version (50 or 53) at byte 2. An object is a run of records:

| Kind | Contents |
|---|---|
| 18 | number of points at 2, of polygons at 4, colour at 6 |
| 4 | number of points at 2, of polygons at 4 (both 0 for an object from the object editor), object name at 6, group name at 14, 8 characters each |
| 2, six times | the first 16 of 18 numbers are a 4 by 4 matrix, row by row: the object's x, y and z axes, then its position |
| 2, once for each point | x, y and z at 2, 8-byte floating-point numbers, before the matrix is applied |
| 5 | one polygon: number of lines at 2, colour at 10 |
| 6 | up to five lines, each with three 16-bit numbers: first point, second point, hole. Points count from 0 |

The view, window and settings records before the first object were not worked out.

### 3D objects

Records of 32 bytes again, with other kinds. The first has the version, 50, at byte 0, and the numbers of points, surfaces and objects at 4, 6 and 8. The points start at offset 512. Kind 16 is a point, with x, y and z at byte 4. Kind 18 is an object, with its name at 2 and group at 10. Kind 19 is a surface, with the number of corners at 4 and the colour at 8, and kind 20 after it lists the point numbers from 1. A surface with two corners is a line.

### Shaded pictures

A 16-bit height and width of the view and a 4-byte floating-point number of unknown meaning, then the polygons: 16-bit number of corners, 16-bit colour, brightness from 0 to 1, then x and y for each corner, all 4-byte floating-point numbers with y going up.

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

- WinWorld says VersaCAD first came out in 1983, from T & W Systems. The date above is older than that and has no source.
- The date is an estimate; the oldest samples are from 1988.
- vcadview's notes call class 7 an arrowhead. The maker's header calls it a point, with marks at its ends as for other objects.

## Sources

- Date: no source
- <https://github.com/bitplane/old-software-notes/tree/master/versacad>
- <https://github.com/dbrant/vcadview>
- <https://github.com/dbrant/vcadview/blob/master/docs/FORMAT.md>
- [`SEGS.H`](https://discmaster.textfiles.com/view/29651/ibm0330-0339/ibm0336.tar/ibm0336/FSW_CAD1.ZIP/SEGS.EXE/SEGS.H) and [`segs.h`](https://discmaster.textfiles.com/view/21171/Eagles_Nest_Mac_Collection_Disc_2.TOAST/CAD%20%26%20Drafting/VersaCadIIb/HyperCAD%20Stacks%201%20of%202/Source/segs.h/segs.h) by Versacad Corp.
- [WinWorld: VersaCAD](https://winworldpc.com/product/versacad/53)
- [Macintosh Repository: VersaCAD 2.1 + 3D](https://www.macintoshrepository.org/8520-versacad-2-1-3d)
- Date limit: samples dated 1988 on [DiscMaster](https://discmaster.textfiles.com/search?format=versaCAD2DDrawing)
