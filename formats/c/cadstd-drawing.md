---
id: cadstd-drawing
name: "CadStd drawing"
also_known_as: ["CadStd"]
kinds: ["vector"]
extensions: ["cad"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~2000"
date_basis: "estimate, with a sourced limit of <=2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cadStdDrawing"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions"]
---

# CadStd drawing

Drawings from CadStd, a simple drawing program for Windows, for plans and technical drawings.

## How to recognise it

The file starts with the text `CADSTD` and the byte `1A`. The extension is `.cad`.

## Versions and variants

Files of version 3, 5 and 6 were seen, by byte 7. CadStd Lite 3.7.9 writes 6. The layout is the same in all three.

## What opens it

| Program | What it does |
|---|---|
| CadStd Lite and Pro (closed, Windows) | original program; the free Lite edition reads all drawings and writes DXF, the Pro edition also writes SVG and HPGL |

## Documentation

None found yet.

## Samples

- 22 files on [DiscMaster](https://discmaster.textfiles.com/search?format=cadStdDrawing)
- TrID's definition was made from 8 files

## Original software

- CadStd Lite 3.1a (2000); Windows 32-bit; limited free edition
- CadStd Lite, several versions, is on archive.org
- Can export DXF
- [CadStd Lite at Softpedia](https://www.softpedia.com/get/Multimedia/Graphic/Graphic-Editors/CadStd-Lite.shtml) (not checked: the site refuses automated readers)

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md): what the program exports

## Technical specification

Worked out from drawings made for the purpose in CadStd Lite 3.7.9, compared with the DXF files it writes, and then checked with a second reader on 16 of the samples on DiscMaster. All 27 files read to the last byte, and the pictures look right. The program was not taken apart.

Numbers have the low byte first. Lengths are in 0.0001 inch and in real size, y points up, and angles are in degrees, anticlockwise.

The file has a header of 1980 bytes, then records of 11 bytes to the end. There is no count or checksum. Byte 7 is the version of the file: 3, 5 or 6 in the samples.

### Records

| Byte | Meaning |
|---|---|
| 0 | not used; can hold anything |
| 1 | kind |
| 2 | for kind 04, the number of letters |
| 3 to 10 | data |

An object is one or more records with data, then one that says what they were.

| Data | Meaning |
|---|---|
| 01 | point: i32 x, y |
| 02 | f64 angle |
| 03 | f64 radius |
| 04 | up to 8 letters; longer text has more of these |

| End (hex) | Object | Data before it |
|---|---|---|
| 05 | arrow, with its head at the first point | two or more points |
| 06 | arc | centre, start angle, end angle, radius |
| 07 | line or polyline; closed when the last point is the first again | two or more points |
| 08 | dimension of a length | the two points, and the place of the number |
| 09 | text | place, angle, letters |
| 13 | circle | centre, radius |
| 15 | cubic B-spline | control points |
| 17 | dimension of a radius or diameter | centre, point on the circle, place of the number |
| 19 | dimension of an angle | four points |

One sample has a 07 without points; skip it.

| Byte of the end record | Meaning |
|---|---|
| 4 | line type, 1 to 11. For text its size, 1 to 5. For 08 the direction: 0 along the points, 1 across, 2 up |
| 5 | layer, 0 to 15 |
| 7 | u16: 1 to 4 for the last four changes, for undoing; otherwise 0 |
| 9 | i16 width of the line |

The B-splines are uniform, with the first and the last point used three times each, so the curve starts and ends on them.

**Colour belongs to the layer**, and the 16 colours are fixed: white (black on paper), yellow, cyan, green, grey, blue, magenta, red, gold, orange, teal, dark green, light grey, navy, purple, brown.

A dimension has no number in the file; it follows from the points, the unit and the accuracy in the header. Ellipses are stored as polylines of 97 points. Letters are in the Windows character set, and `1F` is the sign for a diameter.

### Header

| Offset (hex) | Type | Meaning |
|---|---|---|
| 0 | 7 bytes | `CADSTD`, `1A` |
| 0C | f64 | 0.0001, the size of a unit in inches |
| 164 | 11 × 36 bytes | line types: i32 length of the pattern, i32 width, i16 count, then i32 places where dashes end and start |
| 5C0 | 5 × i32 | the five text sizes. The menu's fourth and fifth are stored as 5 and 4 |
| 5E8 | 4 × i32 | edges of the paper: x1, y1, x2, y2 |
| 5F8 | byte | 1 for slanted text, in the whole drawing |
| 5F9 | byte | unit: 0 feet and inches, 1 inches, 2 millimetres. The program has five more that were not seen |
| 5FA | byte | accuracy of dimensions |
| 5FC | f64 | scale: size on paper divided by real size |
| 605 | byte | numbers of dimensions: 0 across, 1 along the line, 2 above the line |
| 632, 633 | bytes | kind of arrow on dimensions, and on arrows |
| 634 | 32 bytes | a bit for each layer, 1 if it is shown |
| 65E | byte | angles: 0 minutes and seconds, 1 decimal |
| 668 | byte | Windows character set |
| 7B1 | 11 bytes | `EndOfHead` in most files, with one or two bytes before it. In others something else, the same in each. Not part of the drawing |

The rest of the header holds what was chosen last, the grid, the size of the paper and saved views.

## Open questions and notes

- Byte 8 is 1 in some samples and 0 in others, and not known.
- The maker's site, [cadstd.com](https://www.cadstd.com/), was still active in December 2026.

## Sources

- Date: [CadStd Lite v3.1a](https://archive.org/details/cslte31a_zip) on archive.org gives 2000 for the program
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (CadStd drawing)
- <https://archive.org/details/cslte31a_zip>
- [CadStd](https://www.cadstd.com/)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `CadStd drawing`
