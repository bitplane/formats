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
opened_by: "original software"
status: researched
needs: ["date", "versions"]
---

# CadStd drawing

Drawings from CadStd, a simple drawing program for Windows, for plans and technical drawings.

## How to recognise it

The file starts with the text `CADSTD` and the byte `1A`. The extension is `.cad`.

## Versions and variants

Files of version 3, 5 and 6 were seen, by byte 7. CadStd Lite 3.6.4 writes 5 and 3.7.9 writes 6. The layout is the same in all three. 3.6.4 shows things on layers 8 to 15 in white.

## What opens it

| Program | What it does |
|---|---|
| CadStd Lite and Pro (closed, Windows) | original program; the free Lite edition reads all drawings. Lite 3.7.9 writes DXF, HPGL and SVG |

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

Worked out from drawings made for the purpose in CadStd Lite 3.7.9, compared with the DXF files it writes, and then checked with a second reader on 16 of the samples on DiscMaster. All 27 files read to the last byte, and the pictures look right. The program was not taken apart. How things are drawn and what the program changes when it opens a file come from about 80 files that were made for it, and its HPGL of them.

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

Two samples have a 07 without points; skip it.

| Byte of the end record | Meaning |
|---|---|
| 4 | line type, 1 to 11. For text its size, 1 to 5. For 08 the direction: 0 along the points, 1 across, 2 up |
| 5 | layer, 0 to 15 |
| 7 | u16: 1 to 4 for the last four changes, for undoing; otherwise 0 |
| 9 | i16 width of the line |

The B-splines are uniform, with the first and the last point used three times each, so the curve starts and ends on them. The program draws 12 short lines for each span, and a straight one from the first point to the first of those.

A line can have any number of points, but only the first 255 are drawn. A text can have any number of letters, but only 255 are drawn. Dashes start again at each point of a polyline and at each short line of a curve, so an ellipse with short dashes looks solid.

**Colour belongs to the layer**, and the 16 colours are fixed: white (black on paper), yellow, cyan, green, grey, blue, magenta, red, gold, orange, teal, dark green, light grey, navy, purple, brown.

A dimension has no number in the file; it follows from the points, the unit and the accuracy in the header.

- The number of a length is centred on the third point, moved onto the line. If there's no room between the ends, the arrows point in from outside. Numbers always have the second text size, are rounded half up, and have no 0 before the decimal point. Units 0 and 6 have fractions of 1/32 inch: `1'-2-3/8"`, `12-1/32"`.
- In a 17, byte 6 of the end record is 1 for a diameter. In inches a radius reads `25/32" R` and otherwise `R 20.00`. If the place of the number is inside the circle, a diameter reads as an `R` too.
- In a 19 the points are the corner, one on each side, and the place of the number. The angle goes anticlockwise from the second point to the third.
 Ellipses are stored as polylines of 97 points. Letters are in the Windows character set, and `1F` is the sign for a diameter.

### Header

| Offset (hex) | Type | Meaning |
|---|---|---|
| 0 | 7 bytes | `CADSTD`, `1A` |
| 0C | f64 | 0.0001, the size of a unit in inches |
| 1C, 1D | bytes | line type and text size in use |
| 30 | 17 × 16 bytes | the window and saved views: f64 width, i32 middle x, i32 middle y with the sign turned round |
| 164 | 11 × 36 bytes | line types: i32 length of the pattern, i32 width, i16 count, then i32 places where dashes end and start |
| 2D0 | i32 | width of line type 11 |
| 5C0 | 5 × i32 | the five text sizes. The menu's fourth and fifth are stored as 5 and 4 |
| 5D4 | byte | layer in use |
| 5E8 | 4 × i32 | edges of the paper: x1, y1, x2, y2 |
| 5F8 | byte | 1 for slanted text, in the whole drawing |
| 5F9 | byte | unit: 0 feet and inches, 1 inches, 2 mm, 3 cm, 4 m, 5 km, 6 inches with fractions, 7 feet with decimals |
| 5FA | byte | accuracy of dimensions |
| 5FC | f64 | scale: size on paper divided by real size |
| 604 | byte | paper: 1 to 5 for A to E, 6 to 10 for A4 to A0, 11 for a size of its own |
| 605 | byte | numbers of dimensions: 0 across, 1 along the line, 2 above the line |
| 606 | 2 × i32 | bottom left corner of the paper |
| 60E | byte | 5A for upright paper, else 0 |
| 60F | byte | 1 for a 0 with a slash |
| 612 | 4 × f64 | grid: steps, then where it starts |
| 632, 633 | bytes | kind of arrow on dimensions, and on arrows: 0 closed, 1 filled, 2 open. Dimensions also have 3, slashes |
| 634 | 32 bytes | a bit for each layer, 1 if it is shown |
| 654 | 2 × i32 | sides of the paper: short and long, or the other way round if it's upright |
| 65C, 65D | bytes | accuracy of radii and angles |
| 65E | byte | angles: 0 minutes and seconds, 1 decimal |
| 660 | 2 × i32 | scale as two numbers, such as 10000 and 20000 for 1:2 |
| 668 | byte | Windows character set |
| 7B1 | 11 bytes | `EndOfHead` in most files, with one or two bytes before it. In four samples `F7 01 00 F2 A7 09 00 E4 00 06 00` instead. Not part of the drawing |

When it opens a file, the program works out 164, 5C0, 5E8 and 654 again from the kind of paper, the unit, the scale and the corner. So other values there have no effect. All of them are divided by the scale. At 1:1 the text sizes are:

| Paper | mm, cm, m, km | inches and feet |
|---|---|---|
| A, B, C, A4, A3, A2 | 689, 1378, 1969, 2756, 2756 | 625, 1250, 1875, 2500, 2500 |
| others | 984, 1969, 2756, 2756, 2756 | 780, 1562, 1875, 2500, 3123 |

Letters with the codes up to `1E`, and `7F`, `81`, `8D`, `8F`, `90` and `9D`, are drawn as a box.

## Open questions and notes

- Byte 8 is 1 in some samples and 0 in others, and not known.
- The maker's site, [cadstd.com](https://www.cadstd.com/), was still active in December 2026.

## Sources

- Date: [CadStd Lite v3.1a](https://archive.org/details/cslte31a_zip) on archive.org gives 2000 for the program
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (CadStd drawing)
- [CadStd](https://www.cadstd.com/)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `CadStd drawing`
