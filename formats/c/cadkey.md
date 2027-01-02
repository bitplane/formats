---
id: cadkey
name: "CADKEY"
also_known_as: ["CADL"]
kinds: ["vector"]
extensions: ["prt", "ptn", "ckd", "cdl"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Cadkey"]
first_released: "~1985"
date_basis: "estimate, with a sourced limit of <=1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions"]
---

# CADKEY

The files of CADKEY, a 3D CAD program for DOS and later Windows: its own drawings, called parts (`.prt`), its patterns (`.ptn`), which are pieces of drawing to place in others, and CADL, a programming language that the program also uses for saving a drawing as text (`.cdl`).

This page has the layout of parts and patterns of CADKEY Light 7, worked out from samples.

## How to recognise it

| Bytes | File |
|---|---|
| `A5 0F F0 5A` | part (`.prt`) of version 7 |
| `21 84 48 12` | pattern (`.ptn`) of version 7 |

Bytes 8 to 11 were `0M1C` or `0M3C` in all samples. `.prt` is also used by Pro/ENGINEER, Unigraphics and others.

Later versions use `.ckd`, which TrID calls `Cadkey Design file`. None was seen. CADL is text; other programs use `.cdl` too.

## Versions and variants

The translator described below makes different CADL for versions 2.0, 2.1, 3.01, 3.02 to 3.55, and 4.0 to 5.0 ([`ALCADMY.DOC`](https://discmaster.textfiles.com/view/30131/13.iso/p/p069/4.img/DXF.LIF/ALCADMY.DOC)). The samples here come with version 7. How the parts of older versions are stored isn't known.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| CADKEY (closed) | the original program. Reads and writes parts, patterns and CADL. CADKEY Light 7 also has DXF and DWG in its menus |
| ALCADMY 5.02 (DOS, 1992, by the CADAMA Design Group) | came with CADKEY; translates between CADL and DXF ([`ALCADMY.DOC`](https://discmaster.textfiles.com/view/30131/13.iso/p/p069/4.img/DXF.LIF/ALCADMY.DOC)) |

## Documentation

- [`ALCADMY.DOC`](https://discmaster.textfiles.com/view/30131/13.iso/p/p069/4.img/DXF.LIF/ALCADMY.DOC) (1992): lists CADL's objects and says what each becomes in DXF, and the other way round
- The CADL reference came with the program as `CADLMAN.TXT`; no copy that opens was found
- Nothing was found about the layout of parts

## Samples

- 9 parts and 12 patterns in `prt` and `ptn` of [`CADKey 7.0 Lite.zip`](https://discmaster.textfiles.com/browse/43408/Applications/CADKey%207.0%20Lite.zip)

## Original software

- CADKEY Light 7 for DOS, in the same archive. Its `readme.txt` says in German that it is neither a demo nor shareware but a full version, and that it may and should be copied freely in German-speaking countries

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md) and [IGES](../i/iges.md)

## Technical specification

### Parts and patterns of version 7

Worked out from the 21 samples, and then corrected with files that were drawn in CADKEY Light 7.0.2 with known sizes, and with files made from this description, which the program opened and saved again with the same objects. The program was not taken apart.

Numbers are little-endian. Coordinates are f64 in the unit of the part, and angles are in radians.

| Offset | Type | Meaning |
|---|---|---|
| 0 | 4 bytes | signature |
| 4 | u32 | offset of the first record: 542 in parts |
| 8 | 4 bytes | `0M1C` or `0M3C` |
| 12 | 4 bytes | `0B 00 FF 00` |
| 29 | u8 | `A4` in parts. The rest of the 542 bytes is 0 |

Then come records, up to the end of the file:

| Offset | Type | Meaning |
|---|---|---|
| 0 | u8 | class |
| 1 | u8 | type |
| 2 | u8 | 0, or 15 in attributes |
| 3 | u8 | 255 |
| 4 | u32 | length, with these 8 bytes |
| 8 | | data |

| Class, type | What |
|---|---|
| 1, 200 and 7, 200 | settings of a part, of a pattern |
| 5, 129 | a view |
| 10, 201 and 10, 204 | the window |
| 10, 205 | the colours |
| 11, 206 and 7, 203 | settings |
| 2, 1 | point |
| 2, 2 | line |
| 2, 3 | arc or circle |
| 2, 4 | conic |
| 2, 5 | spline |
| 2, 6 | polygon |
| 2, 7 | polyline |
| 2, 19 | hatching |
| 2, 150 | what a hatching was made from |
| 2, 193 and 2, 197 | probably a sheet of paper and its layout; one of each seen |
| 3, 15 | text |
| 4, 11 | linear dimension |
| 4, 12 | radius |
| 4, 13 | diameter |
| 4, 14 | angle |
| 4, 16 | label |
| 4, 17 | arrow with a line |
| 4, 18 | witness line |
| 10, 130 | name of a level: number of the record as u32, level as u16, 32 bytes of name |
| 11, 0 and others | attributes. 11, 0 begins with a u32 and a name |

A new part has 1, 200, the eight views, 10, 201, 10, 204, 10, 205 and 11, 206, in this order, and then its objects. The names of levels are among the settings. Settings begin with a u32 number from `FFFFFC01` on.

All offsets below count from the start of the data.

### Settings of a part

In 1, 200:

| Offset | Type | Meaning |
|---|---|---|
| 4 | u16 | active level |
| 6 | u16 | unit: 0 inches, 1 millimetres. 2 feet, 3 centimetres, 4 yards, 5 metres |
| 10 | 32 bytes | the levels that are shown, one bit each, level 1 in the lowest bit of the first byte |
| 250 | 128 times 9 bytes | names of the groups |
| 1402 | 16 bytes | the groups that are used, one bit each |
| 1418 | 128 times 32 bytes | for each group, the groups inside it that are used |
| 5633 | u8 | the unit again |

### Window and colours

In 10, 201, the u16 at 4 is the view that's shown. At 8 are six f64: left, bottom, 0, right, top and 0 of what's shown, as counted in that view. The matrix of the view is at 88. 10, 204 has the same six numbers at 8 and at 58.

10, 205 has 256 colours from 4, each as its number, red, green and blue. Only fillings of polygons use them, and only from number 16 on. Lines and texts have one of 16 colours that are always the same:

| | | | |
|---|---|---|---|
| 0 black | 1 `00FF00` | 2 `FF0000` | 3 `A06000` |
| 4 `FFFF00` | 5 `00FFFF` | 6 `FF00FF` | 7 `606060` |
| 8 `0000FF` | 9 `A0A0FF` | 10 `A0FFA0` | 11 `A0FFFF` |
| 12 `FFA0A0` | 13 `FFA0FF` | 14 `A0A0A0` | 15 `FFFFFF` |

### Views

Eight views are in every part, with names in the language of the program, and views made by the user follow. The first u16 at 12 is the number. At 72 is a 3 by 3 matrix of f64, one row after the other. At 144 is the length of the name as u16, and the name.

Lines, points, polygons, polylines and 3D splines have their places in space. Arcs, conics, 2D splines, texts, hatchings and dimensions are flat in a view. Multiply the matrix by the place in the view, as a column, to get the place in space. In the samples the arcs meet the lines that way in views 2, 9 and 10. In parts with known circles it holds for all eight views and for one of the user's own.

### Objects

Classes 2, 3 and 4 begin with the same 64 bytes:

| Offset | Type | Meaning |
|---|---|---|
| 0 | u32 | number of the object |
| 4 | u16 | a second kind: 2 in ellipses, 1, 2, 3 in horizontal, vertical and parallel dimensions, 17 in arrows, 18 in witness lines, 0 or 1 in others |
| 6 | u16 | 8 in texts and some dimensions, otherwise 0 |
| 8 | u16 | group, 0 for none |
| 10 | u16 | group inside that group |
| 12 | u16 | colour |
| 14 | u16 | line type: 1 solid, 2 dashed, 3 centre line, 4 phantom. 0 in dimensions and hatchings. In texts it is the font: 0 BOX, 1 BOLD |
| 16 | u16 | line width: 1, 3, 5 and so on to 15 |
| 18 | u16 | pen, 1 to 8 |
| 24 | u16 | number of the view |
| 48 | u16 | level. Level 256 is stored as 0, and the program itself then loses the object. Records 2, 150 also have 0 |

Then:

| Object | Data from 64 |
|---|---|
| point | x, y, z |
| line | x, y, z of both ends |
| arc | centre x, y, z, radius, start, sweep. A circle has the sweep 2 pi |
| polygon | byte 1 if filled, byte 4, u16 0, u16 colour of the filling, then points of x, y, z to the end of the record. The program only draws 8 corners right, and crashed with 256 |
| polyline | byte 1 if closed, two bytes 0, byte 4, u32 number of points, f64 0.01, then x, y, z of each point. A closed one repeats the first point. See below for more than 10 |
| spline | see below |
| conic | see below |
| text | x, y, z, height, width divided by height, angle, and the distance between lines, 0.6 unless changed. The length is a u16 at 131, with the zero at the end, and the text at 133. Lines end with `0A` |
| hatching | u16, u16 number of blocks of 32 bytes to skip, u16 number of lines, 6 bytes. After the blocks, each line has x and y of both ends and a u16 that is 1 |

More bytes of a text:

| Offset | Meaning |
|---|---|
| 120 | 1 in dimensions |
| 124 | 1 if filled |
| 125 | 1 if underlined |
| 127 | the point x, y is at the left (0), the middle (1) or the right (2) of the text |
| 128 | and at the bottom (0), the middle (1) or the top (2) |
| 130 | slant in degrees, plus 31. More than 31 leans to the left |

The bytes `0E` and `0F` in a text switch to a font of signs and back. `0E ED 0F` is a diameter sign. The program only shows texts and dimensions of the view that it's in.

Class 2, 150 follows its hatching. It has the number of the hatching (u32 at 64), the distance between the lines (f64 at 68), the number of outline objects (u32 at 76), and their numbers as u32. All 32 seen point to a hatching, and all their outline objects are in the file.

**Polylines** have room for their points in blocks of 10. Each block after the first starts with the last point of the one before it, and the number of points doesn't count those. So 25 points are stored as 27, and the record has room for 30.

**Splines** have both ends as six f64 at 64. At 112 are a byte that is 1 if closed, a byte that is 1 if 3D, a u16 with the count of all numbers, a u16 1, and the number of pieces as u16. At 120 is the depth of a 2D spline. The pieces begin at 144. A 3D piece is 12 f64, four each for x, y and z; a 2D piece is 8, for x and y. The highest power comes first, and t runs from 0 to 1.

**Conics** (all seen were ellipses) have 4 bytes and then 18 f64 from 68: z, start and end of t, and five sets of three numbers a, b, c for au² + bu + c. They are x, y and the divisor of the first half, and x and y of the second half. The divisor of the first half serves for both. For t from 1 to 2 use the first half with u = t - 1, from 2 to 3 the second with u = t - 2. A whole ellipse goes from 1 to 3. This was checked with a whole one and two parts of known size.

### Dimensions

They begin like a text. The 35 bytes after the text begin with the decimal sign. The byte at 10 is the number of decimals; one sample leaves out zeros at the end. After the 35 bytes, a linear dimension has:

| Type | Meaning |
|---|---|
| u16 | 1 |
| u16 | number of helping lines, 0 to 2 |
| u16 | number of dimension lines: 2 or 3 |
| u16 | 0 |
| 6 f64 | the two points that were measured, x, y, z each |
| 38 bytes each | helping lines: x and y of both ends, line type, 1, 1, colour, one byte for shown or not, one for its number |
| 80 bytes each | dimension lines: 38 bytes as above, then the arrow: u32 kind (0 open, 1 filled, 2 slash, 3 dot), x, y, angle, size, line type, 1, 1, colour, shown, number |
| 107 bytes | settings. Byte 5 is the unit of the figure, as in the settings of a part; byte 6 the tolerance: 0 none, 1 plus and minus, 2 limits; f64 at 25 the factor from the length to the figure; f64 at 57 and 65 the tolerance up and down. At the end are the value and the angle as f64, and 2 bytes |

In all 51 linear dimensions the value is the distance between the two points along the angle, and the text is that value, rounded.

**Radius and diameter** have, after the 35 bytes: u16 1, u32 0, the number of dimension lines as u32, the circle as six f64 (centre x, y, z, radius, start, sweep), the dimension lines of 80 bytes, and 99 bytes that end with the value as f64. When the program saves, it leaves out dimension lines without a length, and the arrows with them.

**Angles** have five u16 after the 35 bytes: 2, 1, 0, 2, and 1 or 0. Then come five points of x, y, z, of which the first four are the ends of the two lines, and radius, start and sweep of the measured arc. If the last u16 was 1, there are 110 bytes with nothing of use. Then there are two arcs of 88 bytes: centre x, y, radius, start, sweep, 6 bytes and an arrow. The last f64 is the angle in degrees.

**Labels** have two u16 after the text, both 1, then two lines of 38 bytes and an arrow of 42. **Arrows** and **witness lines** have x and y of both ends from 64, 6 bytes, and an arrow; in witness lines it is not drawn. One with several pieces is stored as several records.

### CADL

From [`ALCADMY.DOC`](https://discmaster.textfiles.com/view/30131/13.iso/p/p069/4.img/DXF.LIF/ALCADMY.DOC), a drawing in CADL can hold:

- point, line, arc, circle, conic, polyline, polygon, spline, all in 3D
- text, dimension, label, leader, witness line and cross-hatching. These lie flat in the view they were made in, and have no depth in the file
- a level from 1 to 256, a colour, and one of four line types: solid, dashed, centre and phantom
- groups, but no blocks

The translator shows what gets lost on the way:

| From | To |
|---|---|
| CADL hatching, dimension, leader or label | a DXF block with its lines, arcs and text |
| CADL object out of the plane | short lines |
| CADL text of several lines | one DXF text for each line |
| DXF line type with an unknown name | the line type of layer 0 |
| DXF block | its objects, with the scale and turn worked in |
| DXF polyline with arcs | separate lines and arcs |
| DXF shape | dropped |

## Open questions and notes

- The u16 at 50 of an object, 0 or 1, and at 52, which goes up to 118 in the samples
- The records 2, 193 and 2, 197, which only one file has
- Older parts

## Sources

- [`ALCADMY.DOC`](https://discmaster.textfiles.com/view/30131/13.iso/p/p069/4.img/DXF.LIF/ALCADMY.DOC)
- Date limit: files of CADKEY from July 1987 on [DiscMaster](https://discmaster.textfiles.com/view/33121/ibm0000-0009/ibm0002.tar/ibm0002/CADKEY-6.ZIP/MENUS.TXT)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Cadkey Design file`
- Layout of parts and patterns: worked out for this page from the samples on DiscMaster, and from parts drawn for the purpose in CADKEY Light 7.0.2, December 2026
