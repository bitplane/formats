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
opened_by: "closed program only"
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
| CADKEY (closed) | the original program. Reads and writes parts, patterns and CADL. Version 7 also has DXF, DWG and IGES in its menus |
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

Worked out from the 21 samples. All were read to the last byte, and the pictures look right. The program was not run or taken apart.

Numbers are little-endian. Coordinates are f64 and angles are in radians. The unit wasn't found.

| Offset | Type | Meaning |
|---|---|---|
| 0 | 4 bytes | signature |
| 4 | u32 | offset of the first record: 542 in parts |
| 8 | 4 bytes | `0M1C` or `0M3C` |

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
| 10, 201, 204, 205 and 11, 206 and 7, 203 | settings. 10, 205 holds the 256 colours, each as a number and three bytes, probably red, green and blue |
| 2, 1 | point |
| 2, 2 | line |
| 2, 3 | arc or circle |
| 2, 4 | conic |
| 2, 5 | spline |
| 2, 6 | polygon |
| 2, 19 | hatching |
| 2, 150 | what a hatching was made from |
| 2, 193 and 2, 197 | probably a sheet of paper and its layout; one of each seen |
| 3, 15 | text |
| 4, 11 | linear dimension |
| 4, 13 | dimension of a circle |
| 4, 17 | arrow with a line |
| 10, 130 | name of a level: number of the record as u32, level as u16, 32 bytes of name |
| 11, 0 and others | attributes. 11, 0 begins with a u32 and a name |

All offsets below count from the start of the data.

### Views

Eight views are in every part, with names in the language of the program, and views made by the user follow. The first u16 at 12 is the number. At 72 is a 3 by 3 matrix of f64, one row after the other. At 144 is the length of the name as u16, and the name.

Lines, points, polygons and splines have their places in space. Arcs, conics, texts, hatchings and dimensions are flat in a view. Multiply the matrix by the place in the view, as a column, to get the place in space. In the samples the arcs meet the lines that way in views 2, 9 and 10.

### Objects

Classes 2, 3 and 4 begin with the same 64 bytes:

| Offset | Type | Meaning |
|---|---|---|
| 0 | u32 | number of the object |
| 6 | u16 | 8 in texts and some dimensions, otherwise 0 |
| 8 | u16 | group, 0 for none |
| 10 | u16 | group inside that group |
| 12 | u16 | colour |
| 14 | u16 | line type: 1 solid, 3 centre line. 0 in dimensions and hatchings. CADL also has dashed and phantom, which weren't seen here |
| 16, 18 | u16 | 1; probably width and pen |
| 24 | u16 | number of the view |
| 52 | u16 | level |

Then:

| Object | Data from 64 |
|---|---|
| point | x, y, z |
| line | x, y, z of both ends |
| arc | centre x, y, z, radius, start, sweep. A circle has the sweep 2 pi |
| polygon | 6 bytes, then points of x, y, z to the end of the record |
| spline | see below |
| conic | see below |
| text | x, y, z, height, width divided by height, angle, and a number of 0.5 to 0.65 that is probably the distance between lines. The length is a u16 at 131, with the zero at the end, and the text at 133. Lines end with `0A` |
| hatching | u16, u16 number of blocks of 32 bytes to skip, u16 number of lines, 6 bytes. After the blocks, each line has x and y of both ends and a u16 that is 1 |

Class 2, 150 follows its hatching. It has the number of the hatching (u32 at 64), the distance between the lines (f64 at 68), the number of outline objects (u32 at 76), and their numbers as u32. All 32 seen point to a hatching, and all their outline objects are in the file.

**Splines** (one seen) have both ends as six f64, then at 112 `01 01`, a u16 number of coefficients and a u16 1, and the number of pieces as u16. Each piece is 12 f64 at the end of the record: four each for x, y and z, with the highest power first, and t from 0 to 1. The pieces join, and the first and last points agree with the ends.

**Conics** (three seen, all ellipses) have 4 bytes and then 18 f64 from 68: z, start and end of t, and five sets of three numbers a, b, c for a + bu + cu². They are x, y and the divisor of the first half, and x and y of the second half. The divisor of the first half serves for both. For t from 1 to 2 use the first half with u = 2(t - 1), from 2 to 3 the second with u = 2(t - 2). A whole ellipse goes from 1 to 3. This was checked with the hatching around one.

### Dimensions

They begin like a text. 35 bytes after the end of the text comes:

| Type | Meaning |
|---|---|
| u16 | 1 |
| u16 | number of helping lines: 0 or 2 |
| u16 | number of dimension lines: 2 or 3 |
| u16 | 0 |
| 6 f64 | the two points that were measured, x, y, z each |
| 38 bytes each | helping lines: x and y of both ends, line type, 1, 1, colour, one byte for shown or not, one for its number |
| 80 bytes each | dimension lines: 38 bytes as above, then the arrow: u32 kind, x, y, angle, size, line type, 1, 1, colour, shown, number |
| 107 bytes | settings. At the end are the value and the angle as f64, and 2 bytes |

In all 51 linear dimensions the value is the distance between the two points along the angle, and the text is that value, rounded. For circles the last f64 is the value, and the text begins with `0E ED 0F`, probably the sign for a diameter in another font.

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

- The unit of the drawing
- The bytes 16, 18, 40 to 50 of an object. 48 goes from 1 to 5
- The dimension of a circle between the text and the value; it has the circle and its lines, as in linear ones
- The records 2, 193 and 2, 197, which only one file has
- Older parts

## Sources

- [`ALCADMY.DOC`](https://discmaster.textfiles.com/view/30131/13.iso/p/p069/4.img/DXF.LIF/ALCADMY.DOC)
- Date limit: files of CADKEY from July 1987 on [DiscMaster](https://discmaster.textfiles.com/view/33121/ibm0000-0009/ibm0002.tar/ibm0002/CADKEY-6.ZIP/MENUS.TXT)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Cadkey Design file`
- Layout of parts and patterns: worked out for this page from the samples on DiscMaster, December 2026
