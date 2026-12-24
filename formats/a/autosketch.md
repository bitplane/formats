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
opened_by: "closed program only"
status: researched
needs: ["date", "reverse engineering"]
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
| `.skf` 412 | not found | Versions 7 and 8 | [TrID](https://mark0.net/soft-trid-e.html) |
| `.skf` 413 | not found | Versions 9 and 10; version 10 came out on 14 November 2008 | as above, [Wikipedia](https://en.wikipedia.org/wiki/AutoSketch) |

The `.skf` files start like those of [Drafix](../d/drafix-windows-cad.md), whose versions go from 100 to 300. Autodesk [bought the company that owned Drafix](https://mergr.com/autodesk-acquires-softdesk) in 1997.

### QuickCAD, and the preview picture

QuickCAD is another simple drawing program by Autodesk for Windows. Its drawings (`.cad`) start `0A 00 00 00 00 0B 03`, like AutoSketch's `.skf` files, and have the text `Build` at offset 15 ([TrID](https://mark0.net/soft-trid-e.html)).

Drawings of both programs hold a preview picture; see below for where it is. XnView reads the preview only, by the name in its format list.

## What opens it

No open reader was found. `.skd` is worked out below, `.skf` is not.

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
- [QuickCAD 8](https://archive.org/details/quickcad) (2001), Windows, archive.org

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

In versions 401 and 402 the header is byte `0A`, a 32-bit zero, and byte `0B` with a string of three digits. Version 402 adds strings for the program's version, build and date. Blocks follow, each with a 32-bit tag and a 32-bit length:

| Tag | Length | Contents |
|---|---|---|
| 1 | 56 | the corners of the drawing, as 8-byte floating-point numbers |
| 2 | 24,196 | the preview: starts with a complete [BMP](../b/bmp.md) of 256 by 188 pixels in 16 colours |

What comes after those was not looked at.

## Open questions and notes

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
