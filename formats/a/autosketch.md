---
id: autosketch
name: "AutoSketch"
also_known_as: ["SKD", "SKF", "QCAD thumbnail", "Autodesk QuickCAD / SKETCH thumbnail", "QuickCAD drawing", "QuickCAD / SKETCH thumbnail"]
kinds: ["vector"]
extensions: ["skd", "skf", "cad"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Autodesk"]
first_released: "~1986"
date_basis: "estimate, with a sourced limit of <=1986"
registry_ids:
  just_solve: "AutoSketch"
  pronom: ["x-fmt/306"]
  wikidata: ["Q48803704", "Q140368155"]
  loc: []
  dexvert: ["autoSketchDrawing", "autoDeskSketchThumbnail"]
opened_by: "original software"
status: researched
needs: ["date"]
---

# AutoSketch

AutoSketch is a discontinued (2016) 2D vector graphics and CAD program from Autodesk.

It has native .skd and .skf file formats. Both are proprietary binary formats. .skt is also used as a template extension.

## How to recognise it

- `.skd`: the text `AutoSketch drawing database`, then `0D 0A 1A`
- `.skf`: `0A 00 00 00 00 0B 03`, then three digits for the version of the format

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.skd` | by October 1986 | DOS versions 1 to 3 and Windows version 2 | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AutoSketch), [x-fmt/306](https://pronom.nationalarchives.gov.uk/x-fmt/306), date of a sample on [DiscMaster](https://discmaster.textfiles.com/search?format=autoSketchDrawing) |
| `.skf` 401 | 1997 | Version 5 for Windows; a new format | samples |
| `.skf` 402 | 1998 | Version 6; the program's version and date are in the file | samples, [TrID](https://mark0.net/soft-trid-e.html) |
| `.skf` 412 | 1999 to 2001 | Versions 7 and 8 | [TrID](https://mark0.net/soft-trid-e.html) |
| `.skf` 413 | not found | Versions 9 and 10; version 10 came out on 14 November 2008 | as above, [Wikipedia](https://en.wikipedia.org/wiki/AutoSketch) |

The `.skf` files start like those of [Drafix](../d/drafix-windows-cad.md), whose versions go from 100 to 300. Autodesk [bought the company that owned Drafix](https://mergr.com/autodesk-acquires-softdesk) in 1997.

### QuickCAD, and the preview picture

QuickCAD is another simple drawing program by Autodesk for Windows. Its drawings (`.cad`) start `0A 00 00 00 00 0B 03`, like AutoSketch's `.skf` files, and have the text `Build` at offset 15 ([TrID](https://mark0.net/soft-trid-e.html)).

Drawings of both programs hold a preview picture; see below for where it is. XnView reads the preview only, by the name in its format list.

## What opens it

No open reader was found. Both `.skd` and `.skf` are worked out below.

| Program | What it does |
|---|---|
| AutoSketch 2.1fc for Windows (free from Autodesk) and AutoSketch 8 to 10 | original program: 2.1fc exists to convert old .SKD; 8 to 10 save DWG |
| XnView (closed) | the preview picture only, by the name in its format list |
| dexvert | identifies only |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

### More links

- [AutoSketch](https://en.wikipedia.org/wiki/AutoSketch)
- [Special AutoSketch Version 2.1 for converting older SKD files to version 2.1 so they can be opened with AutoSketch 5 and later.](https://web.archive.org/web/20040528172325/http://adeskftp.autodesk.com:80/prodsupp/retail/patches/sketch/sk_21fc.exe)
- [The student edition of AutoSketch version 3](https://archive.org/details/bwb_T1-AUF-196) (1991), a book on archive.org; can be searched there, not read

## Samples

- [dexvert samples: autoSketchDrawing](https://sembiance.com/fileFormatSamples/image/autoSketchDrawing/)
- [dexvert samples: autoDeskSketchThumbnail](https://sembiance.com/fileFormatSamples/image/autoDeskSketchThumbnail/)
- At least 200 `.skd` files on [DiscMaster](https://discmaster.textfiles.com/search?format=autoSketchDrawing), dated 1986 to 2001; its search stops at 200
- `.skf` files of versions 5 and 6 on [DiscMaster](https://discmaster.textfiles.com/search?extension=.skf), among files of other programs with that extension

## Original software

- [AutoSketch 10](https://archive.org/details/autosketch10) (2008), Windows, archive.org, which also has AutoSketch 9. Versions 8, 9 and 10 can save DWG.
- AutoSketch 2 demo, Windows: `SKETCH.EXE` in `Cadterns.CAB`, inside the [setup of CADTERNS 5.0.34](https://web.archive.org/web/20060529002737id_/http://www.cadterns.com/_Version_5/5_0_34.exe) (2006)
- [QuickCAD 8](https://archive.org/details/quickcad) (2001), Windows, archive.org
- [AutoSketch for DOS, three floppy disks](https://archive.org/details/autosketch-disks) with files of 1989 and 1990. The list on the page names drawings too
- [AutoSketch 3 for DOS](https://archive.org/details/autodesk-autosketch-version-3), four floppy disks
- [AutoSketch 2.0 for Windows](https://archive.org/details/auto-sketch-2.0-de), German, 1994
- [Demo of AutoSketch](https://archive.org/details/AUTOSKET) for DOS, 1989. It only shows what the program can do

## Related formats

- [AutoSketch icon library](../a/autosketch-icon-library.md)
- [DWG](../d/dwg-autocad-drawing.md) and [DXF](../d/dxf-drawing-interchange-format.md): later versions can save these, which is a way to convert drawings
- [Drafix Windows CAD](../d/drafix-windows-cad.md): the `.skf` files carry on from it

## Technical specification

No description was found.

### `.skd`

Worked out from 29 files from 1986 to 1995; the program was neither run nor taken apart. All 29 can be read to their last byte, and the check bytes of all their objects are right. Sixteen were drawn, and look right. In three files compared, the box in the header is exactly the box around the objects.

Numbers have the low byte first, y points up and angles are in radians.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 30 | the text and `0D 0A 1A` |
| 30 | 1 | 0 |
| 31 | 2 | a number that goes up with the version of the program, such as `22 49` |
| 33 | 2 | version of the format: 3, 6, 9 or 13 |
| 35 | 4 | number of objects at the top level. A group counts as one |
| 43 | 4 × 4 | from version 3 to 9: the box around the drawing, as floats: left, bottom, right, top |
| | | settings, only partly looked at |

A few files from April 1990 have 4-byte numbers in place of 2-byte ones in the header and objects. They have `00 49 00 00 00 06` at offset 31, and were not worked out.

| Version | Dates seen | First object at | Coordinates |
|---|---|---|---|
| 3 | 1986 | 360 | 4-byte float |
| 6 | 1990 to 1991 | 540 | 4-byte float |
| 9 | 1990 to 1993 | 3213. The settings include a small picture of the drawing with 4 bits for each pixel | 4-byte float |
| 13 | 1995, Windows | varies. The settings end with a table of layer names, and more | 8-byte float |

### Objects

One after the other, up to the end of the file:

| Size | Meaning |
|---|---|
| 1 | type |
| 4 numbers | box around the object: left, bottom, right, top. All 0 in type 5 |
| 4, or 14 in version 13 | layer, colour, line style and flags, one byte each. Version 13: u16 layer, u16 colour, u8 line style, 8-byte float line width, u8 flags |
| | the fields for the type |
| 2 | check |

**Check.** Start with `BEAD`. For each byte of the object, from its type on, turn the 16-bit value left by one bit and XOR the byte into its low half. This also gives the length of an object whose type is not known: go on until the next two bytes match, and what follows looks like an object.

**Flags:** 1 is set in every object but type 5; 4 is set inside a group. The bits 8 and 16 are not known.

**Colours** look like AutoCAD's: 1 red, 2 yellow, 3 green, 4 cyan, 5 blue, 6 magenta, 7 black or white.

In the table "number" is a float of the size in the first table. "Pointer" is 4 bytes with an address in the memory of the program that saved the file; ignore it.

| Type | Object | Fields |
|---|---|---|
| 1 | point | x, y |
| 2 | line | x, y of both ends |
| 4 | outline or curve | u16 kind: 1 straight lines, 2 curve, 3 not known; then, below |
| 5 | end of a group | none |
| 6 | dimension | only seen in version 9, below |
| 7 | text | below |
| 8 | circle | centre x, y, radius |
| 9 | arc | centre x, y, radius, start angle, **end angle**; anticlockwise |
| 10 | start of a group | u16 number of things in it, pointer. In version 13 there are 4 bytes more. The things follow, then an object 5. Groups can hold groups |
| 16 | area to print | not worked out |
| 17 | fill | below |

**Outline or curve (4).** In versions 3 and 6: u16 kind, float (the length of a straight outline is not certain), u16 number of points, pointer, then the points. In version 9 the number is at byte 20 of the fields and the points start at byte 48; in version 13, at bytes 28 and 92. A straight outline that is closed repeats its first point. A curve is drawn from its frame of points: a uniform cubic B-spline that is held at both ends gave good pictures.

**Text (7).** Each starts with x, y.

| Version | Fields | Text |
|---|---|---|
| 3, 6 | x, y; x, y of the other end; height, angle, width factor, slant; 10 bytes; in version 6 also 67 bytes with the name of the font | u16 length and the characters, last in the object |
| 9 | x, y; height, angle, width factor, slant; 8 bytes; u16 length plus 1; name of the font at byte 34 | from byte 131, with a zero after it |
| 13 | the same with 8-byte numbers, so the length is at byte 56 and the name of the font at byte 58 | from byte 238, with a zero after it |

Some text holds AutoCAD's codes, such as `%%O` for a line over it and `%%d` for the degree sign.

**Fill (17).** In version 6: u16 1, pointer, 4 zeros, u8 1, u8 number of points, pointer, 16 bytes, and the points from byte 32. In version 9 the edge can have several pieces:

| Byte | Meaning |
|---|---|
| 0 | u16 number of pieces |
| 2 | pointer |
| 6 | u16 number of the pattern |
| 8 | 13 bytes: name of the pattern, such as `SOLID`, `DOTS` or `CROSS`, ending in 0 |
| 25 | u16 number of points in all pieces |
| 27 | 26 bytes for each piece: pointer; u8 kind; u8 number of points; 20 bytes, which for kind 1, an arc, are five floats as in type 9. Kind 0 is a row of points |
| after the pieces | the points of all pieces of kind 0, two floats each |
| last 44 | angle and scale of the pattern as 8-byte floats, and more |

**Dimension (6), version 9.** The fields take 301 bytes: x, y of the first point measured, the second, and a point on the dimension line, u16 kind (1 is the usual kind), then the finished lines as floats: two for the first outer line, two for the second, two for the dimension line, four for the ends of the arrows; then the place, angle and height of the text. The text is at byte 124 and ends in 0. The name of its font is at byte 224.

### `.skf`

Worked out from 22 files of versions 401, 402 and 412. Numbers have the low byte first; "string" means a length in one byte and then the characters. Coordinates are doubles, angles are in radians, anticlockwise, and y goes up. Version 413 (AutoSketch 9 and 10) was not seen.

#### Header

| Bytes | Contents |
|---|---|
| `0A 00 00 00 00 0B` | start |
| string | version of the format, `401` for example |
| three strings | from version 402: version of the program, build, and date |

Then blocks of a 32-bit tag, a 32-bit length and the contents, until a tag of 0:

| Tag | Contents |
|---|---|
| 1 | six doubles: the smallest x, y, z and the largest x, y, z of the drawing |
| 2 | a preview picture, a whole Windows BMP file of 256 × 188 pixels in 16 colours |

The rest of the file is a row of tables, then four bytes. A table is a 32-bit length, its name as a string, and its contents; the length does not count itself. In version 401 the contents start with a 16-bit version of the table.

| Table | Contents |
|---|---|
| `Drawing Variables` | settings by number: 32-bit number, a type, a value |
| `Layer` | for each layer: name, description, then four 32-bit numbers: shown or not, colour, line style, line width. A zero byte ends the list |
| `Field` | the attributes that symbols can have |
| `Scene` | named views: name, 32 bits, two corners as four doubles, 32 bits |
| `Color Palette` | a 32-bit count (240), then red, green, blue, a zero byte and a name for each |
| `Light Sources` | version 412 only |
| `Symbol Definitions` | see below |
| `Entity List` | the drawing |
| `Report`, `Image` | version 412 has both |

Colour numbers 0 to 15 are fixed: black, red, blue, yellow, green, cyan, (6 was not seen), white, gray, dark red, dark blue, dark yellow, dark green, dark cyan, dark magenta, dark gray. Number 16 is the first in the palette.

#### Objects in versions 401 and 402

`Entity List` is the string `Main`, 32 bits of zero, a 32-bit count, and the objects. Each object is the name of its class as a string, a 32-bit length, and that many bytes, so unknown classes can be stepped over. In 401 a second list, `Static`, follows with the grid.

Every object starts with:

1. Eight zero bytes
2. The name of its layer
3. Colour, 32 bits signed. If it is not -1: the colour's name, then red, green, blue and a zero byte. -1 means the layer's own
4. Line style, 32 bits, its name, and its scale as a double
5. Line width and another 32-bit number
6. The kind, 32 bits: for polygons and dimensions, see below
7. A 32-bit flag; if it is 1, the name of the fill colour, then red, green, blue and a zero byte. Tables of version 3 don't have this item
8. A 32-bit count of attributes
9. The object's number, 32 bits
10. A link, as a string: the name of a file or a web address
11. 32 bits; the attributes, each a name, a type byte, a 16-bit width, 12 bytes and the value as a string; 32 bits

| Class | What follows |
|---|---|
| `SxDbLine` | two points, a direction, a double, 8 bytes |
| `SxDbCircle` | centre, radius, a direction, a double, 32 bits |
| `SxDbArc` | centre, radius, start angle, end angle, a direction, a double, 32 bits |
| `SxDbPoly` | a direction, a double, eight 32-bit numbers (the second is the kind, the third 1 if closed, the fourth the count of points), the points, and the sides if kind `20` is set |
| `SxDbText` | position, letter width, letter height, angle, two doubles, font, text, 32 bits for the alignment |
| `SxDbMarker` | position, scale in x, y and z, angle, a direction, 32 bits for the kind of marker |
| `SxDbInsert` | a placed symbol: position, scale in x, y and z, angle, a direction, name of the symbol |
| `SxDbGroup` | a 32-bit count, that many objects with class and length as above, and 5 bytes |
| `SxDbDimLin`, `SxDbDimDia` | dimensions: letter width, letter height, angle, two doubles, font, 8 bytes, seven doubles for arrows and lines, 32 bits, the text with `<>` for the measured length, the points, and one or two doubles |
| `SxDbContainer` | an embedded document from another program: position, width, height, and an OLE file after the header |

Points are x, y, z with z always 0, and the direction is always 0, 0, 1.

The kind of a polygon is made of bits: `01` filled or closed area, `20` it has sides, `0800` it has holes, `0400` not known. Each side has 32 bytes and starts at the point with the same place in the list:

| Offset | Field |
|---|---|
| 0, 8 | thickness of a wall to the left and right of the line, doubles |
| 16 | bulge, a double: the tangent of a quarter of the angle the side turns through, above zero for anticlockwise. DXF uses the same |
| 24 | 32 bits: 1 for an opening in a wall, 4 for a side that isn't drawn because it only joins the outline to a hole |
| 28 | not known, often leftovers |

A symbol in `Symbol Definitions` is its name, a 32-bit length, items 2 to 11 above, a 32-bit count, its objects, 8 bytes, and three strings: name, description and keyword. A zero byte ends the list.

#### Objects in version 412

The same objects without the parts that never change. The class is a 32-bit number instead of a name, then comes the 32-bit length. A 32-bit mask says what is there; the layer's name follows, and then:

| Bit | Item |
|---|---|
| `02` | colour, 32 bits; from 16 up its name, red, green, blue and a zero byte follow |
| `04`, `08` | line style, line width, 32 bits each |
| `40` | kind |
| `0100` | count of attributes |

An item that is left out is 0. The object's number and the attributes come next, without the link, and then the shape, with points of only x and y and no direction:

| Class | Shape |
|---|---|
| 1 | line: two points, 8 bytes |
| 2, 3 | arc and circle, as before |
| 4, 6 | polygon: seven 32-bit numbers (kind, closed, count, and four more), points, sides. 4 was seen for walls and 6 for the rest |
| 9 | text: position, angle, a double, alignment, text, letter height, a double, font, and more |
| 10, 12 | dimensions: letter width, letter height, two doubles, 2 bytes, and on from the font as before |
| 14 | placed symbol: position, three scales, angle, name |
| 15 | embedded document |

Other mask bits and classes surely exist; these are from two drawings.

#### How this was checked

All 12,718 objects in the drawings of 18 files of versions 401 and 402, and 5,268 more in their 280 symbols, end exactly on their stated length, every placed symbol has a definition, and every layer name is in the table. The drawings were laid beside the preview pictures that AutoSketch itself put in the files, and they agree, apart from embedded documents, which were not drawn. The box in the header equals the box of the lines in 8 of the 18 files, and is larger in 8, where text sticks out. In the other 2 it goes by the middle line of the walls.

The end angle of 1,333 of 2,350 arcs lands on the end of a line; read as an angle swept it would be 341. Where curved sides meet on a smooth outline the middle kink is 9 degrees when the bulge is read as in DXF, and 60 or more for other readings.

Two drawings exist in both an older version and 412. All 371 objects of the newer files read to their last byte, and the 370 that aren't embedded documents have the same coordinates, layers and attributes as the older ones.

## Open questions and notes

- `.skf`: the settings in `Drawing Variables`, the kinds of marker, reports and light sources, version 413, and QuickCAD's own drawings, which were not looked at.
- `.skd`: the settings, the 1990 files with 4-byte numbers, and dimensions outside version 9 are not worked out. Nothing was compared with the program's own screen or its DXF export.
- The author of dexvert started a converter for `.skd` and stopped because of the many versions.

## Sources

- Date: <https://en.wikipedia.org/wiki/AutoSketch>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AutoSketch), CC0
- [dexvert: `src/format/image/autoSketchDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/autoSketchDrawing.js)
- <https://archive.org/details/autosketch10>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `AutoSketch for DOS Drawing`, `AutoSketch for Windows drawing`
- [dexvert: `autoSketchDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/autoSketchDrawing.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 57
- <https://archive.org/details/quickcad>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `QuickCAD Drawing`, `AutoSketch for Windows drawing`
