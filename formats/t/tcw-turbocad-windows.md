---
id: tcw-turbocad-windows
name: "TCW (TurboCAD Windows)"
also_known_as: []
kinds: ["vector"]
extensions: ["tcw"]
mime_types: []
platforms: ["Windows"]
developers: ["IMSI"]
first_released: "~1994"
date_basis: "estimate, with a sourced limit of >=1986"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["turboCADDrawing"]
opened_by: "AI-written decoder only"
status: researched
needs: ["date", "documentation"]
---

# TCW (TurboCAD Windows)

A drawing from TurboCAD for Windows, a program for technical drawings.

## How to recognise it

| Version | Start of the file |
|---|---|
| 1 | `TurboCAD` |
| 3 | `D0 CF 11 E0 A1 B1 1A E1` (an OLE2 file) |

From TrID.

## Versions and variants

The layout changed between versions 1 and 3; see above. KeyCAD Deluxe for Windows uses the same kind of OLE2 file, with the extension `.kcw`; drawings found on its CD have the same layout inside. Versions 3 to 7 share one layout, with larger numbers from version 6 on.

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture: files in an OLE2 container only: lines, filled shapes, circles, arcs and text; older files that begin "TurboCAD" come out empty; no notes file and no accuracy figure |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

The trial edition of TurboCAD 4.0 was used for this page. It writes DXF and DWG for AutoCAD 11 and 12, and `.tcx`, which is the same list as the drawing, but as text. It stopped when it read its own `.tcx`. A template, `.tct`, has the same layout as `.tcw`.

## Documentation

None found.

## Samples

- [dexvert samples: turboCADDrawing](https://sembiance.com/fileFormatSamples/image/turboCADDrawing/)
- 200 or more on [DiscMaster](https://discmaster.textfiles.com/search?format=turboCADDrawing), most of them from a CD of symbols of 1995

## Original software

- [TurboCAD Designer 1.0](https://archive.org/details/tcw-1-designr) (1994) for Windows, on archive.org

TurboCAD is still sold. It saves drawings as DXF and DWG, [also many at a time](https://help.imsidesign.com/?p=63715).

## Related formats

None known.

## Technical specification

This is the OLE2 file of versions 3 to 7. The older files that begin `TurboCAD` were not studied. The layout was worked out from two groups of files:

- 22 found files, of layouts 0x0270 to 0x0320. In 21 of them the whole stream is read to its end. The other is a template of version 7, whose start isn't fully understood
- 71 files with known contents, made with TurboCAD 4.0, read to the end as well. They were compared with pictures of the screen and with the program's own DXF. What is said about curves, hatching, fills, text styles, dimensions, units and frames was checked in version 4 only, unless it says so

The drawing is in the stream `Contents`. Numbers have the low byte first. The u16 at 7 is the layout, and the names come from the two other streams, `SummaryInformation` and `VersionInfo`:

| u16 at 7 | Written by |
|---|---|
| 0x0270 | TurboCAD 3 |
| 0x0280 | TurboCAD, version not given, and KeyCAD |
| 0x0290 | TurboCAD 4 |
| 0x0300 | TurboCAD 5 |
| 0x0310 | TurboCAD 6 |
| 0x0320 | TurboCAD 7 |

**The u16 at 11 says how large the numbers are**: 64-bit if bit 0 is set, 32-bit if not. The layout doesn't tell, as both were found in files of 0x0270 and 0x0280, and the one file of 0x0300 has 32-bit numbers. The u32 at 15 is the next free number for an object, or higher.

### Properties

Everything is a list of properties: u8 which one, u8 type, value.

| Type | Value |
|---|---|
| 0x00 | none |
| 0x01 | u8 length, text |
| 0x05, 0x06, 0x07 | u8, u16, i32 |
| 0x03, 0x08 | f32 |
| 0x0A | a number: f32 or f64 |
| 0x0D, 0x0E | four or six f32: a frame |
| 0x10, 0x0B | a point: two numbers, f32 or f64 |
| 0x11 | three numbers of the same size |
| 0x12 | three f32 |
| 0x14 | a matrix of 16 f64, from version 5 on |
| 0x1B | u16 number, u8 length, text; only in version 7 |

0x15 and 0x16, without a type, open and close an object. 0xFF ends the drawing, and eight zeros follow. **A property stays in force until it is given again**, also for the objects after this one, so a reader has to keep all of them and copy them when an object opens. The table of layers works the same way.

| Property | Meaning |
|---|---|
| 0x0C | kind of object |
| 0x0E | flags |
| 0x17 | number of the object |
| 0x01 | layer, by name |
| 0x02 | colour: red, green, blue and 0, or a negative number: -3 by layer, -4 by block |
| 0x03 | width |
| 0x0D | what the width is measured in: 0 the drawing, 2 paper |
| 0x04 | line style, by name; `BYLAYER` and `BYBLOCK` too |
| 0x05 | scale of the dashes |
| 0x06 | colour of the fill, -5 for the same as the line |
| 0x07, 0x09 | angle of the fill in radians, scale of the fill |
| 0x08 | fill, by name |
| 0x22 | bits for the fill: 1 crossed, 4 winding rule, 16 starts from the object |
| 0x23, 0x24 | the fill is moved by x, y |
| 0x0B | the tool that made it, such as `TCW25DblLine` |
| 0x0F | text, or the name of a group |
| 0x10 | kind of the next points |
| 0x11 | bits for text: 1 italic, 2 bold, 4 struck out, 64 capitals, 256 underlined, 4096 in a box; 8 is said to hide it |
| 0x12 | name of the block, or of the view in a frame, or data of a tool |
| 0x13 | a point, inside the object |
| 0x14 | a frame around the object: left, right, bottom, top |
| 0x18 | text 0 left, 1 centred, 2 right |
| 0x19 | font |
| 0x20 | text 1 standard, 2 scalable, 3 flexible |
| 0x21 | slant of the text, in degrees |
| 0x2C | the scale of a frame on paper, as text, from version 6 on |

After property 0x12 with a text comes one more value without a number of its own, type 0x05, and after 0x2C one of type 0x06. Property 0x12 with type 0x07 holds other data: a length and that many bytes, or a number of entries when the data are AutoCAD's extended data. Each entry is 0x06, u16 code, 0x06, u16 length and the text; with length 0, one byte and four bytes of value.

The frame around an object is always f32, so it's rounded for large numbers, and it includes the width of the line. Work it out from the points.

### Sections

The stream is a list of sections. Each is u8 which, u32 number of entries, then the entries:

| Section | Holds |
|---|---|
| 0x02 | the head: layout, size of numbers, next free number |
| 0x01 | settings by name, 251 in version 4 |
| 0x05 | line styles: name, number of lengths, the lengths, negative for a gap |
| 0x11 | patterns: name, kind, then the pattern. Kind 0 is the name of a picture file, 2 a number of Windows' own hatching, 3 families of lines: angle in radians, x, y, step along, step across, dashes |
| 0x04 | layers: 2 visible, 3 locked (4), 4 frozen (2), 5 colour, 6 line style, 7 not known, and 1 the name, which comes last |
| 0x0B | views by name: left, right, bottom, top |
| 0x0E | folders of symbols, in 0x0270 and 0x0280 |
| 0x09 | blocks: name, then an object |
| 0x0C | styles for new objects: name, then an object |
| 0x0D | which style each tool uses |
| 0x0F | links: number of an object, number of the dimension that follows it |
| 0x12 | views with a matrix, from version 5 on |
| 0x0A | the drawing, or in later versions the sheet of paper |
| 0x07 | the drawing itself, from version 5 on |
| 0x08, 0x10, 0x14, 0x15 | not known, always empty |

Some useful settings of section 0x01: `$LUNAME` is the unit, `$PSCALE` the scale as text, `$LUFACTORS` paper per drawing, such as 0.02 for 1:50, and `$PAPERW` and `$PAPERH` the page in tenths of a millimetre. Positions are always in units of the real thing, also when `$GDSPACE` is 1 and the user typed paper units.

### Objects

| Kind | Object | Points |
|---|---|---|
| 1 | the whole drawing or sheet | none |
| 2 | circle, ellipse or part of one | centre, start, end, and a point a quarter turn on from the start; runs anticlockwise; whole when start and end are the same |
| 4 | frame on a sheet that shows the drawing | its corners. Later versions: the layers it shows by name; scale; the point in its middle |
| 5 | contents of a block, seen in version 6 | none, but objects inside |
| 6 | text | place, then the corners of its frame. These give the size and the direction |
| 7 | group, seen in version 6 | none, but objects inside |
| 11 | line or outline. In version 4 also a group or the contents of a block | its points |
| 14 | data of a tool | none |
| 16 | extended data from AutoCAD, in drawings read from DXF | none; data as above |
| 17 | placed block | origin, end of the x side, end of the y side, and one point with three numbers |

Objects are drawn in the order of the file. Bit 0 of the kind of a point says that a line is drawn to it from the point before; without it a new line begins, such as a hole in an area or a gap in a wall. Files that never set property 0x10 have lines between all points.

In version 4 a circle also has six f64 as its data: both radii, start and end angle, turn, and one that was always 0. The angles count from the long axis, as a parameter of the ellipse.

The two sides of a placed block needn't be at a right angle, so use all three points.

A double line, a dimension and a curve are outlines whose points are the ones the user gave. Inside come an object of kind 14 with the settings of the tool, and objects of the tool `Internal`, which are the finished lines and text. A joined wall has more of these, with the text `Gap` or `End`.

The settings of a tool are u32 length, u32 number of entries, then for each: u32 number, u32 offset, u32 type, value. Type 5 is f64, 2, 0x0B and 0x12 are two bytes, 3 and 0x13 four, 8 a text with its length.

### Curves

The tool is `TCW30CURVE`. Setting 1 is the number of steps for each piece, 20, and setting 3 the kind:

- 0: a uniform cubic B-spline with the points as its control points. An open one has an extra point at each end, `2 P0 - P1` and the same at the other end, so it starts and ends on its first and last point. A closed one goes round, and its last point repeats the first
- 1: cubic Bézier. The points of kind 0x1892 are the control points between the others

The points in the program's DXF agree with both to 0.000001.

### Hatching

A hatched area is an outline with a fill, usually with the line style `$INVISIBLE`. Holes are more outlines in the same object. Without bit 4 the fill is even-odd.

The lines start from 0,0 of the drawing. With bit 16 they start from the lower left corner of the frame around the object, moved by 0x23 and 0x24. The turn of the fill is about 0,0 and also turns this starting point. The scale changes only the distance between the lines, and not the starting point. This agrees with the DXF of five hatches to 0.000001. Where the second set of crossed lines starts wasn't found out.

### Dimensions

The number is stored as text in property 0x0F. In version 4, section 0x0F links the dimension to the objects it measures. When a line was stretched, its three dimensions followed, with new numbers.

| Setting | Meaning |
|---|---|
| 2, 3, 4 | size of the arrow, first and second kind of arrow |
| 10, 11, 12 | extension, offset, gap around the text |
| 13 | overall scale |
| 14, 24, 25 | tolerance shown, minus, plus |
| 17, 39 | leave out the first dimension line, an extension line |
| 28 | show the unit |
| 34 | step of dimensions with a common base |
| 35, 36 | the number is multiplied by this, and rounded to this |

Setting 1 of a double line is the distance between its sides.

### Frames

In version 4 a frame has only its box and the name of a view. The view is made as large as fits, so the scale is the smaller of the two ratios of width and height, and it starts at the lower left corner of the box. The rest is cut off. A frame can show another frame, one level deep.

### What the program's DXF loses

It is for release 12. Curves become short lines and hatches loose lines in blocks. A block with slanted sides is turned and stretched as near as that goes. When TurboCAD 4 read back its own DXF with a frame in it, the whole drawing came in at the size it has in the frame.

## Open questions and notes

- Not worked out: the flags in 0x0E, the kinds of points apart from bit 0, layer property 7, the rest of the head's second number, pictures and embedded documents

## Sources

- 71 drawings made for this page with the trial edition of TurboCAD 4.0, with pictures of its screen and its DXF
- Date: <https://en.wikipedia.org/wiki/TurboCAD>
- [dexvert: `bin/vibe2svg/turboCADDrawing/turboCADDrawing.py`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/turboCADDrawing/turboCADDrawing.py)
- <https://archive.org/details/tcw-1-designr>
- <https://help.imsidesign.com/?p=63715>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
