---
id: metalman-part
name: "MetalMan part"
also_known_as: ["MetalMan operations file"]
kinds: ["3D model or scene", "vector"]
extensions: ["mmo"]
mime_types: []
platforms: ["Windows"]
developers: ["MetalMan Corporation"]
first_released: "<=1996"
date_basis: "sourced limit: the demo of a version 2 beta"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# MetalMan part

Sheet metal parts of MetalMan, a design program for Windows 3.1 and NT. A part is a sheet and the list of what is done to it: holes punched and drilled, areas cut out, edges bent.

## How to recognise it

The first four bytes are `00 00 FC 00`, and `MetalMan` follows at byte 4. The version of the program is a text at byte 16, such as `1.0` or `2, 0, 9`.

## Versions and variants

Samples are from versions 0.11, 1.0, 1.0.5, 1.1.0 and 2.0.9. Version 2 has a longer record for the sheet, and other places for the numbers in an operation.

## What opens it

No open reader was found. MetalMan (closed) opens them and writes [DXF](../d/dxf-drawing-interchange-format.md), of the folded part or of the flat sheet with the tool positions.

## Documentation

None was found for the file. The help file and `README.WRI` explain the terms.

## Samples

- 36 parts in `DATA.Z` of [`mm2_0.exe`](https://discmaster.textfiles.com/browse/5610/ASME%27s%20Mechanical%20Engineering%20Toolkit%201997%20December.iso/cad_gen/mm2_0.exe), with four DXF files. The DXF files are not from the same state of the parts

## Original software

- A demo of a version 2 beta from 1996, for 32-bit Windows, is in the same package. It can't save or export

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md)

## Technical specification

Low byte first. Lengths are in inches, as 8-byte floating point, except where noted.

The file is a row of records: kind (16 bits), length of what follows (16 bits), data. The last two bytes of the data are a check sum: the sum of the 16-bit words before them, cut to 16 bits. Offsets below count from the start of the data.

| Kind | Holds |
|---|---|
| 0 | head: program and version |
| 10 | not worked out |
| 100 | the sheet |
| 200 | a note, as text |
| 300 | a tool |
| 400 | an operation |

A tool comes before the operations that use it.

### Sheet

| Offset | Meaning |
|---|---|
| 8 | thickness |
| 16 | size in x |
| 24 | size in y |
| 64 | material, then the alloy, as texts |

In version 2 the size can follow an operation, so that the sheet grows when a bend moves.

### Tool

| Offset | Meaning |
|---|---|
| 0 | key, 4 bytes |
| 4 | number of operations with this tool (32 bits). In the older versions it is not always right |
| 8 | sort (32 bits) |
| 48 | name |
| about 88 | size as text, such as `.281" x 1.000"` |
| 124, 128, 132 | sizes in 1/10,000 inch (32 bits). For bends 124 is twice the inside radius. For the offset bend that is at 132, and 124 is the offset plus twice the radius (one sample) |

Sorts seen: 20202 drill, 20207 tap, 20300 round punch, 20301 square, 20302 oval, 20303 rectangular, 20304 D-shaped, 20306 hexagon, 20307 connector shell, 20308 radius punch, 20400 bend, 20404 offset bend, 20405 sharp bend.

### Operation

| Offset, versions 0.11 to 1.1 | Offset, version 2 | Meaning |
|---|---|---|
| 0 | 0 | 1 single, 2 area, 4 grid (16 bits) |
| 2 | 2 | 1 along a line, 2 across a rectangle (16 bits) |
| 4 | 4 | key of the tool |
| 8 | 8 | number, from 20000 (32 bits) |
| 12 | 12 | name |
| 28 | 32 | what the start point is measured from (16 bits) |
| 32 | 36 | number of the operation it is measured from (32 bits) |
| 40 | 44 | distance from there, x, y and z |
| 64 | 68 | correction in x for distances measured from a bend, below. y follows |
| 212 | 224 | start point, x, y and z |
| 236 | 248 | end point |
| 260 | 272 | direction, x, y and z. For bends its length holds the angle |
| 284 | 296 | turn of the tool, in degrees |
| 296 | 308 | counts across and along (2 × 16 bits) |
| 300 | 312 | steps between strikes, x and y |

The start and end points are finished positions on the flat sheet, so a reader doesn't need the references. To change a part they matter, because moving one bend moves everything measured from it.

**References.** In the low byte, 1 is the left edge, 2 the right edge and 16 another operation; in the high byte 4 is the bottom and 8 the top. With 16, the point is the start, the end or the middle of the other operation. 64 in either byte may stand for the middle; this is a guess. Zero in both bytes means plain coordinates.

**Areas** (2) are cut out by many strikes of one tool. The area is the rectangle with the start and end point as corners, in the turned frame of the tool. If the two points lie along the tool, it is a slot as wide as the tool.

**Grids** (4) lie evenly around the middle between start and end point. The steps are in the turned frame of the tool. Along a line, only the first count is used, and both steps belong together.

**Bends** run from the start to the end point, which is their middle line on the flat sheet. Only z of the direction is used, at 276 or in version 2 at 288. The angle is 90° × |z|. Below 0 the bend goes up, above 0 down.

**Folding.** With the angle A in radians, the inside radius r, the thickness t and a factor K for the material:

- bend allowance = A × (r + K × t). This is the width of the strip that becomes the round part, half of it on each side of the line
- bend deduction = 2 × (r + t) × tan(A / 2) − bend allowance

K was not found in the file. The program shows 0.40 for all samples but one, and 0.31 for that one, which is stainless steel.

**Corrections.** When a distance is measured from the outside or inside of a bend and not from its middle line, the numbers at 64 and 72 (68 and 76 in version 2) make up for it in x and y. Each is a sum of up to two of these, with either sign: half the deduction, or half the allowance minus r × tan(A / 2). Which one applies when isn't known. The finished points already include them.

## Open questions and notes

- All 36 samples were read to the last byte, and the check sum is right in all 663 records. The flat sheets of 16 were drawn: holes, notches and bend lines fall in sensible places
- 230 of the 299 start points with a reference follow from it in both x and y. 53 more fit in x only, so the rule for y is not complete, above all where 64 is set
- The angle, side, allowance and deduction of all 65 bends agree with what the program shows. 20 of the bends are not 90°
- Five parts were folded by the rules above, and their outer sizes are those that the program gives. Bends that slant across the sheet were not tried
- All 23 corrections that aren't 0 are such sums
- How a hem, an angle over 90° or a K of one's own is stored. No sample has one
- In one part the steps match MetalMan's own report of the punch positions
- Record 10, the second set of references for the end point, and the rest of the head

## Sources

- `README.WRI` and the reports in the package named above
- Layout: worked out for this page from the samples on DiscMaster, December 2026. The bends were compared with what the demo shows
