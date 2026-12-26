---
id: vectorworks-and-minicad-drawing
name: "Vectorworks and MiniCAD drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["vwx", "mcd", "sta"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Graphsoft", "Vectorworks"]
first_released: "~1985"
date_basis: "estimate, with a sourced limit of >=1985"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1136", "fmt/1137", "fmt/1138"]
  wikidata: []
  loc: []
  dexvert: ["vectorWorksDrawing"]
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# Vectorworks and MiniCAD drawing

Drawings from Vectorworks, a CAD program for architects and designers, and from MiniCAD, its older name. MiniCAD was made for the Macintosh by Graphsoft, a company that Richard Diehl founded in 1985.

## How to recognise it

In MiniCAD 6 and 7 and VectorWorks 8 files, bytes 12 to 17 are `00 20 00 00 00 41`. The first four bytes are the size of the header, high byte first, and give the version:

| First bytes | Version | PRONOM |
|---|---|---|
| `00 00 08 1C` | MiniCAD 6 | [fmt/1136](https://pronom.nationalarchives.gov.uk/fmt/1136) |
| `00 00 08 22` | MiniCAD 7 | [fmt/1137](https://pronom.nationalarchives.gov.uk/fmt/1137) |
| `00 00 09 4E` | VectorWorks 8 | [fmt/1138](https://pronom.nationalarchives.gov.uk/fmt/1138) |

BluePrint 2.1, a program for flat drawings by the same maker, writes an older form of it: it begins with `00 00 08 18`, and bytes 12 to 17 are `00 20 00 00 00 01`.

For other Vectorworks files TrID looks for the text `VectorWorks` at byte 57.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| MiniCAD | after 1985 | The first program, for the Macintosh | [Wikipedia: Vectorworks](https://en.wikipedia.org/wiki/Vectorworks) |
| MiniCAD Plus 2.0 | 1989 | Next large version | as above |
| Vectorworks | late 1990s | New name; also for Windows | as above |

## What opens it

| Program | What it does |
|---|---|
| Vectorworks | the original program |
| Vectorworks Viewer (Windows, macOS; free, closed) | the maker's own viewer; shows and prints |

This comes from the tool's own documentation. No files have been opened in it to test it.

## Documentation

- [MiniPascal manual](https://archive.org/details/mini-pascal-language-manual), archive.org: the program's own language, which is also its text format
- [Leaflet for MiniCad+ 3.0](https://archive.org/details/TNM_MiniCad_30_software_1990_20170827_0348) (1990), archive.org

## Samples

- At least 200 files on [DiscMaster](https://discmaster.textfiles.com/search?format=miniCAD), dated 1996 to 1999; its search stops at 200
- 8 drawings with BluePrint 2.1 on [a Macintosh collection](https://discmaster.textfiles.com/browse/21171)

## Original software

- Vectorworks Viewer; Windows, macOS; viewer, free; the format owner's own

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md), [PICT](../p/pict.md): MiniCad+ 3.0 imports and exports both

## Technical specification

No description of the bytes was found. This was worked out from 158 files: 1 of version 6, 88 of version 7 and 69 of version 8. The program was neither run nor taken apart. The names of the objects and their type numbers come from the [MiniPascal manual](https://archive.org/details/mini-pascal-language-manual).

What was checked in all 158 files:

- the records (102,869) fill each file to its last byte, and every container is closed
- all 2,215 placed symbols and all 15 layer links lead to a symbol or layer in the same file
- all 2,276 faces of meshes use points that are there
- the sizes of all polygons, polylines, texts, walls, meshes and 3D polygons agree with the counts inside them
- all 5,721 3D polygons fit the box stored with them exactly

58 drawings were drawn and looked at, with 3D shapes seen from above only. The shapes, symbols and texts are where they belong.

### Records

The file is a chain of records. The first one is the header, at byte 0. After the header, files saved on a Mac have the high byte first and files saved on Windows the low byte first. The header has the high byte first in both. To tell which, read the size of the second record both ways.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the record, with these bytes |
| 4 | 8 | left over from memory |
| 12 | 2 | type. In version 8 only byte 13 is the type, in both byte orders |
| 14 | 2 | number of the symbol, layer or name |
| 16 | 1 | class |
| 17 | 1 | flags. 0x40 is nearly always set. On a layer, 0x01 marks the current one |
| 18 | 1 | pen pattern: 0 none, 2 solid; 246 to 255 also seen |
| 19 | 1 | width of the line in 1/1000 inch |
| 20 | 4 | colours, one byte each: fill, fill background, pen, pen background |
| 24 | 2 | fill pattern: 0 none, 1 background colour, 2 fill colour, up to 71 |
| 26 | | the data, for most objects first a box |

Some records hold other records: groups, layers, symbols, extrusions, dimensions, walls, meshes and lists. Their contents follow directly. The end is a record of 22 bytes with type 0, and its u32 at offset 18 is the position of the record it closes, or 0 at the end of the file. Records of types 58, 61 and 76 can also be 22 bytes long, so test the type as well.

### Numbers

- Positions are i32. Divide them by the **steps per unit** from the header to get the size in the drawing's own unit. Sizes are real sizes, so the scale of the layer is not in them.
- Flat points are stored **y first, then x**. y points up. 3D points are x, y, z.
- A box is top, left, bottom, right. A 3D box is the largest x, y, z, then the smallest.
- Floats have 10 bytes (80-bit). Version 8 keeps the 10 bytes but puts an 8-byte double in the first 8, except in the header.
- A matrix is 3 × 3 i32, with 0x40000000 for 1.
- Texts use the Macintosh character set, in files saved on Windows too: `A1` is ° and `AF` is Ø. Lines end with `0D`. Names have their length in front.

### Header

| Offset | Meaning |
|---|---|
| 0x1B8 | u32 steps per unit, such as 4096 or 10,000,000 |
| 0x1BE | float: units in an inch, 25.4 for mm |
| 0x1C8 | name of the unit: `Inches`, `Feet`, `Ft & Inch`, `Dec Ft & Inch`, `Fec Ft & Inch`, `MM`, `CM`, `M` |

In version 6 these are 16 bytes further on. All the "Ft & Inch" units count in inches. The rest of the header is settings.

### Lists

| Type | What | Data |
|---|---|---|
| 31 | layer | name at 78, up to 20 characters. Float at 128: scale, 48 for 1/4 inch to the foot |
| 16 | symbol definition | its objects follow; the number at 14 leads to the name |
| 35 | classes | version 7: names of 22 bytes from 20. Version 8: u16 highest class at 18, then a u16 name number for each, `FF FF` = deleted |
| 55 | names | u16 count at 18. From 44, 24 bytes each: u16 number, name |
| 66 | hatch | its lines |
| 80 | palette | 256 colours of three u16 from 18: red, green, blue. 0 is white, 255 black |
| 94 | class | its own pen and fill |

### Flat objects

| Type | Object | Data |
|---|---|---|
| 2 | line | both ends at 26; arrows at 42 |
| 3, 4 | rectangle, oval | box |
| 13 | rounded rectangle | box; two diameters of the corners at 42 |
| 17 | locus (a point) | y, x at 26 |
| 5 | polygon | box; u16 1 = closed at 42; u16 count at 44; points from 46 |
| 21 | polyline | as the polygon, but 18 bytes for each point |
| 6 | arc | box; arrows at 42; end, start and centre at 48, 56 and 64; start angle at 72 and sweep at 76 |
| 10 | text | below |
| 11 | group | its objects follow |
| 15 | placed symbol | box; u16 number of the symbol at 44; matrix at 50; x, y, z at 86; float scale at 98 |
| 63 | dimension | the two measured points at 52 and 60; distance to the dimension line at 68; its direction at 72, as cosine and sine |
| 68 | wall | below |

**Arrows** are 4 bytes. The first is the angle: 15, 25 or 45 degrees.

**Arc angles** are 16.16 degrees. 0 is up and they go clockwise.

**Point of a polyline:** y, x; a flag byte; a byte for the kind; i32 radius; 4 bytes not known. The kinds are 0 corner, 1 control point of a Bézier curve, 2 point that a cubic curve goes through, 3 corner rounded with the radius.

**Dimensions** keep their finished lines, arrows and text as records inside them, so a reader can draw those and ignore the numbers.

**Text, version 7:** size at 42; u16 font at 46, with the Macintosh font numbers (2 New York, 3 Geneva); u8 style at 48, probably 1 bold, 2 italic, 4 underlined; line spacing at 54; u16 length at 58; u16 number of lines at 70. From 72 a u16 start for each line, then the characters. If the text has mixed styles, a record of type 75 comes next.

**Text, version 8:** anchor y, x at 42; sine and cosine of its angle at 50 and 54, as in a matrix; u16 length at 84; u16 number of lines at 90, of styles at 92 and of runs at 94. From 96 a u16 start for each line. Then 14 bytes for each style: u16 line height, u16 ascent, u16 font, u8 style, a zero, u16 colour, i32 size. Then for each run u16 start and u16 style. Then the characters, filled up to an even length.

The record of type 75 has the number of styles and runs at 18 and 20, and the same styles and runs from 26. Text sizes are in steps at real size, so text of 12 points in a layer of scale 48 is stored as 576 points, or 8 inches.

**Wall:** ends y, x of the centre line at 50 and 58; thickness at 66; top and bottom at the start and at the end from 70, all 0 for a flat wall; u16 count at 86, in version 8 at 94. Then 16 bytes each: i32 distance from the start, 4 bytes of flags, two i32. The first has distance -1 and the last 0x7FFFFFFF. In those two the i32 say how far each face runs past the centre line to meet the next wall: half its thickness at a square corner, right at all 300 such ends. The ones between are breaks for doors and windows, and their numbers are only partly known.

### 3D objects

| Type | Object | Data |
|---|---|---|
| 24 | extrusion | 3D box at 50; matrix at 74; x, y, z at 110; bottom and top at 124 and 128. The outline follows as flat objects |
| 38 | multiple extrusion | the same, with several outlines |
| 34 | sweep | 3D box, matrix and x, y, z as above. Floats at 136, 146 and 156: angle of a step, a zero, total angle. The outline follows |
| 25 | 3D polygon | u16 1 = closed at 42; u16 count at 44; 3D box at 50; points x, y, z from 74, in version 8 from 76 |
| 40 | mesh | 3D box at 50; u16 number of points at 74, in version 8 at 76. Then 14 bytes each: x, y, z, 2 bytes not known |
| 41 | face of a mesh | u16 count at 44; from 74 a u16 for each corner, counted from 1 |
| 42 | stored face of an extrusion | made from the outline, so a reader can skip it |
| 29 | layer link | a layer shown inside another: u16 number of the layer at 44; matrix at 50; x, y, z at 86 |

The zero in a sweep is probably the start angle or the pitch, which the manual also lists.

### The text form

MiniCAD can also save a whole drawing as text, in its **Text Format**. That is a program in MiniPascal which draws everything again when it is run. Its commands are in the [manual](https://archive.org/details/mini-pascal-language-manual).

### BluePrint 2.1

Worked out from the 8 drawings that come with it. Their 5,649 records fill each file to the last byte, all 647 polygons fit their boxes, and all 8 were drawn and look right. The records, types, numbers and matrices are the same as in version 7, with these differences:

- In the header, steps per unit are at 0x1C6, units in an inch at 0x1CC and the name of the unit at 0x1D6.
- Bytes 4 to 7 of most records are `05 79 2C A4`.
- A layer has its name at 54 and its scale at 104.
- A record of type 16 has the symbol's name at 52. Its picture for the menu follows.
- Text has its length at 58 and its number of lines at 70, as in version 7, but the characters come after the record and aren't in its size. They are filled up to an even length.
- An arc has only its box, the arrows at 42, the start angle at 44 and the sweep at 48.
- A placed symbol has no scale of its own. The size of the record is 98.
- The end of a container is a record of 22 bytes with type 0, but its last four bytes don't lead to the record that it closes.

Three types aren't in the tables above. Type 8 is a line drawn by hand, laid out as a polygon. Type 12 was drawn as a line; its last two bytes are 1 or 4. Type 14 is a strip of a black and white picture: its box on the picture as four i16 at 42, u16 bytes in a row at 54, the strip's own box at 56, and the rows from 66, not packed, with 1 for black. A scanned map in the samples has 81 such strips.

## Open questions and notes

- The date is a limit, the year the company was founded.
- Not known: MiniCAD files older than version 6 and files newer than version 8, how worksheets and record formats are laid out, what record types 48, 58, 60, 61, 71 and 81 to 88 hold, and most flag bits.
- Some layers have `FF FF` at offset 100. They may be hidden layers: a "3D Model" layer under a finished 2D drawing has it. In 9 files the current layer has it too, so this is not certain.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (VectorWorks Drawing (generic))
- <https://app-help.vectorworks.net/2022/eng/VW2022_Guide/UsingHelp/Vectorworks_Viewer.htm>
- [Wikipedia: Vectorworks](https://en.wikipedia.org/wiki/Vectorworks)
- [MiniPascal manual](https://archive.org/details/mini-pascal-language-manual)
- Samples on [DiscMaster](https://discmaster.textfiles.com/search?format=miniCAD)
