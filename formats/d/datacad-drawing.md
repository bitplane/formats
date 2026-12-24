---
id: datacad-drawing
name: "DataCAD drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["dc5"]
mime_types: []
platforms: ["DOS and Windows"]
developers: ["Cadkey", "DATACAD LLC"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dataCADDrawing"]
opened_by: "nothing found"
status: researched
needs: []
---

# DataCAD drawing

DC5 is the drawing file of DataCAD, an architectural CAD program. The number comes from DataCAD 5 (1993). DataCAD was made by Microtecture, then Cadkey, and since 1996 by DATACAD LLC.

## How to recognise it

From TrID's definition, made from 13 files: four bytes `FF FF FF FF` at the start, then at offset 32 a byte `24` and the text `DataCAD drawing file. version `, with a `.` at offset 65.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| DC5 | October 1993 (DataCAD 5) | the format on this page; the version number is written as text in the header | [Wikipedia: DataCAD](https://en.wikipedia.org/wiki/DataCAD), TrID |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| DataCAD 5 | the original program; its menu also reads and writes DXF ([manual](https://archive.org/details/data-cad-version-5)) |

## Documentation

- [DCAL manual, chapter 3](https://www.datacad.com/ddn/manual/dcal_man3.html), by the maker: DCAL is DataCAD's macro language. The chapter lists the fields of every kind of object, which are the ones in the file, but not the bytes. [Chapter 2](https://www.datacad.com/ddn/manual/dcal_man2.html) has the constants
- [DataCAD Version 5 manuals](https://archive.org/details/data-cad-version-5) (1993): Getting Started and Tutorial describe the program, not the file

## Samples

- 38 files on [DiscMaster](https://discmaster.textfiles.com/search?format=dataCADDrawing), dated 1996 to 1999
- TrID's definition was made from 13 files

## Original software

- DataCAD Professional 5.02 (1993); DOS; full program: [archive.org](https://archive.org/details/datacad-professional-v-5.02-cadkey-1993)
- [datacad.com](https://www.datacad.com/): the current program, for Windows

## Related formats

- [DataCAD AEC](../d/datacad-aec.md): another file of the program

## Technical specification

No description of the bytes was found. This was worked out from 30 files of version 05.00; the program was neither run nor taken apart. The names of the values come from the maker's [DCAL manual](https://www.datacad.com/ddn/manual/dcal_man3.html). In all 30 files every layer has as many objects as it says (17,682 in all), every link leads to a record, and no record is used twice. 17 drawings, flat and 3D, were drawn and look right.

Numbers have the low byte first. A float has 4 bytes. **One unit is 1/32 inch**, so a foot is 384: a circle labelled `1 3/8" DIA` is 44 units wide. y and z point up, and angles are in radians, anticlockwise.

### Pages and cells

The file is a row of pages of 4096 bytes. Page 0 is the header. Each other page has 128 cells of 32 bytes, and the first cell describes the page:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | a bit for each cell, lowest bit first: 1 = in use |
| 16 | 4 | not known |
| 20 | 2 | not known |
| 22 | 2 | number of the page |
| 24 | 2 | cells in use |

An **address** is u16 page and u16 offset in that page. Page `FFFF` means none.

A record is a chain of cells. The first 4 bytes of each cell are the address of the record's next cell, so a cell holds 28 bytes of data. The cells of a record are often in reverse order in the file. Offsets below count from the start of the cell, so they begin at 4.

### Header

| Offset | Meaning |
|---|---|
| 0x20 | `$DataCAD drawing file. version 05.00`. The `$` is the length of the text |
| 0xE0, 0xE4 | addresses of the first and last layer |
| 0xE8 | u16 number of layers |
| 0xAE0, 0xAE4 | addresses of the first and last symbol |
| 0xAE8 | u16 number of symbols |
| 0xD80 | names of the 15 colours, 8 characters each |

The rest is settings, views and lists of scales. Colours are white (1), red, green, blue, cyan, magenta, brown, light grey, dark grey, light red, light green, light blue, light cyan, light magenta and yellow (15).

### Layers (5 cells)

| Cell, offset | Meaning |
|---|---|
| 0, 4 | next layer |
| 0, 8 | layer before |
| 0, 16 | u32 number of objects |
| 0, 20 | u16, 1 in 151 of 177 layers, probably "shown" |
| 0, 22 | u16 colour |
| 0, 24 | first object |
| 0, 28 | last object |
| 1, 4 | name, 8 characters |
| 3, 20 | floats: smallest x, y |
| 4, 4 | floats: largest x, y |
| 4, 20 | floats: smallest and largest z |

### Objects

The first two cells are the same for all:

| Cell, offset | Meaning |
|---|---|
| 0, 4 | next object |
| 0, 8 | object before |
| 0, 12 | u8 type |
| 0, 13 | u8 colour |
| 0, 14 | u8 line type: 1 solid; 2, 3, 4 and 24 also seen |
| 0, 15 | u8 width of the line, 1 to 3 seen |
| 0, 16 | u16 which command made it |
| 0, 20 | float: how far lines run past their ends |
| 0, 24 | float: length after which the line type repeats |
| 1, 4 | the layer; none inside a symbol |
| 1, 8 | four u16 for macros |
| 1, 20 | first attribute |
| 1, 24 | last attribute |

From cell 2 on, all are floats unless noted. Flat shapes have a base and a height, so a line can be a wall.

| Type | Object | From cell 2, offset 4 |
|---|---|---|
| 1 | line | x, y, base; x, y, height |
| 2 | circle | centre x, y; radius; base; height |
| 3 | Bézier curve | u32 number of points; base; height. Points from cell 3, three x, y in each |
| 4 | arc | centre x, y; start angle; end angle; radius; base; height |
| 5 | point | x, y, z; two u16 at offset 28, always 1, 1: the shape (1 to 4 for square, x, diamond, dot) and the size |
| 6 | ellipse | centre x, y; two radii; start angle; end angle; turn. Cell 3: base; height |
| 7 | text | below |
| 8 | 3D line | x, y of both ends, then z of both ends |
| 9 | B-spline | as 3 |
| 10 | dimension | below |
| 11 | placed symbol | cells 2 to 4: name. Cell 5: address of the symbol. Cells 6, 7: matrix |
| 13 | 3D arc | radius; start and end angle; u8 steps. Cells 3, 4: matrix |
| 14 | polygon | below |
| 16 | cylinder | radius; length; start and end angle; u8 steps. Cells 3, 4: matrix |
| 17 | cone | radius; start and end angle; x, y, z of the tip; u8 steps. Cells 3, 4: matrix |
| 18 | contour curve | u16 number of points; u16 steps; stiffness. Points from cell 3, two x, y, z in each |
| 19 | torus | two radii; both start angles; both end angles; two u8 steps. Cells 3, 4: matrix |
| 20 | dome or ball | radius; both start angles; both end angles; two u8 steps. Cells 3, 4: matrix |
| 21 | curved surface | two u8 steps. Cells 3 to 10: 4 × 4 control points of a Bézier surface, two in each |
| 22 | block | cells 2, 3: x, y, z of a corner and of its three neighbours |
| 23 | slab | below |
| 24 | cut-off cone | lower and upper radius; start and end angle; u8 steps. Cell 3: x, y, z of the upper centre. Cells 4, 5: matrix |
| 25 | polyline | addresses of the first and last corner; u16 1 = closed; at offset 16 base, height |
| 26 | surface of revolution | addresses of the first and last corner; start and end angle; two u8 steps. Cells 3, 4: matrix |

A **matrix** is 12 floats, six in each cell: x, y, z of the origin, then the directions of the three axes. "Steps" are the flat pieces of a full circle.

**Text:** x, y, angle, size, slant; u16 length at offset 24; aspect at offset 28. Cell 3: name of the font, with its length in front, at 4; base at 16; height at 20. From cell 4 the characters, **24 in each cell**, at 4.

**Polygon and slab:** in cell 2, u8 number of points (up to 36) at 8; address of the first hole at 12; address of the last hole at 28. A slab has a point x, y, z at 16: its difference from the first corner is the thickness and slant. From cell 3, two points x, y, z in each cell, and at 28 a u8 for each: 1 = draw the edge to the next point. Holes are records of type 28 with the same cells.

**Corners** of polylines and surfaces are records of one cell: next at 4, previous at 8, u16 1 = arc to the next corner at 12, bulge at 16, x, y at 20. The bulge is the tangent of a quarter of the arc's angle, as in DXF.

**Dimension** (10 cells). It has no lines of its own in the file; the program draws them, with the measured number.

| Cell, offset | Meaning |
|---|---|
| 2, 4 | x, y of both measured points |
| 3, 4 | x, y of a point on the dimension line; x, y of the text |
| 4, 4 | gaps at the start of both extension lines; how far they run past; distance between stacked dimensions; angle; measured length |
| 5, 12 | size of the text; size of the arrows relative to it; their aspect |
| 6, 4 | aspect and angle of the text |
| 7, 8 | u16 end marks: 0 arrows, 1 strokes, 2 circles |
| 7, 10 | u16: 0 horizontal, 1 vertical, 2 along the points, 3 at an angle |
| 9, 4 | name of the font, with its length in front |

### Symbols

A symbol's drawing is in the file once, and objects of type 11 place it.

| Cell, offset | Meaning |
|---|---|
| 0, 4 | next symbol |
| 0, 8 | symbol before |
| 0, 12 | first object |
| 0, 16 | last object |
| 1, 4 | u32 number of objects |
| 2, 4 | floats: smallest x, y, z; largest x, y, z |
| 3 to 5 | name, with its length in front, 24 characters in each cell. It is the path of the symbol's file |

### Attributes

Named values on an object: next at 4, previous at 8, u8 type at 12 (1 a number, 2 text), name of 12 characters at 16. A number is at 28. Text is in the next cells. Hatching has the name of its pattern in `HATCHDEF`.

## Open questions and notes

- Types 12, 15 and 27 were not seen. Types 6 and 13 were only seen inside symbols, and the ellipse, contour curve, torus, curved surface and surface of revolution once each
- About 2,700 cells are marked as in use but belong to none of the lists above. Some hold views, some are attributes of the drawing or of symbols (`Item name`, `Cost`, `PENNUM1`), and some belong to the undo command
- The manual names solid, dotted, dashed and dot-dash lines. Which number is which was not tested, apart from solid
- Eight files over 600 KB were not looked at

DataCAD's present files are called AEC files and have no page here. When they replaced DC5 was not confirmed: the DataCAD 23 manual that covers it is no longer at its address or in the Wayback Machine, and the maker's forum is behind a bot check.

## Sources

- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (DataCAD Drawing)
- <https://archive.org/details/datacad-professional-v-5.02-cadkey-1993>
- Date: DataCAD 5, October 1993, [Wikipedia: DataCAD](https://en.wikipedia.org/wiki/DataCAD); DC5 means DataCAD 5 according to [FILExt](https://filext.com/file-extension/DC5)
