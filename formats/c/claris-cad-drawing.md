---
id: claris-cad-drawing
name: "Claris CAD drawing"
also_known_as: []
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Claris"]
first_released: ""
date_basis: "unknown"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# Claris CAD drawing

Technical drawings and floor plans from Claris CAD, a 2D program for the Macintosh.

## How to recognise it

- Begins with `CAD2D2`.

## Versions and variants

The samples came with version 2.0v2 of the program. Their bytes 6 to 9 are `00 01 00 03`.

## What opens it

| Program | What it does |
|---|---|
| Claris CAD (Macintosh) | makes and opens them; not tried |
| MiniCAD 5 (Macintosh) | its demo has a Claris CAD translator; not tried |

## Documentation

None found.

## Samples

- 14 tutorial drawings and a library, with Claris CAD 2.0v2 on [an Apple disc](https://discmaster.textfiles.com/browse/43150). Title blocks have dates in August 1988

## Original software

- Claris CAD 2.0v2 is on the same disc.

## Related formats

None recorded yet.

## Technical specification

Worked out from the samples. The heaps and the objects of all 14 drawings are read and drawn, and they look right, apart from tilted arcs, which are read only in part. The head and the library file were not worked out.

Numbers have the high byte first. Lengths and points are 16.16 fixed-point numbers, 72 to the inch, and y goes down. Points are given as y, x.

The file has a head of about 1,700 bytes with sizes, units, layers and settings, then two or three heaps, then the objects. Parts can begin at odd offsets. The exact places are probably in the head; here they were found by looking for a heap that adds up.

### Heaps

| Contents |
|---|
| u32 size of the table, with itself |
| the table: one u32 offset for each block, 0 for none, counted from byte 4 of the row of blocks |
| u32 size of what follows, with itself |
| the blocks: u32, u32 size with these 8 bytes, data |

A link is 4 times the place in the table, from 1. The last two heaps matter: the first of them has shapes and text settings, the second has characters.

### Objects, 32 bytes each

| Offset | Contents |
|---|---|
| 0 | box: top, left, bottom, right, with the width of the line |
| 16 | flags; 0x40 is set if there is a link at 24 |
| 17 | low five bits: kind; the rest are flags |
| 18 | layer |
| 19 | probably the line width or pen |
| 24 | link into the first heap. For a line without a link, its angle in radians, in the low 24 bits, signed |

| Kind | Object | Block |
|---|---|---|
| 1 | text | link to the characters, u32, u16 length, u16 lines, u16, then where each line starts, then the styles |
| 2 | line | none, or i32 number of points, angle, the two ends, and the points of the arrowheads |
| 3 | rectangle | none, or its four corners if it is turned |
| 5 | circle or ellipse | none |
| 6 | arc | start and sweep in degrees, clockwise from the top, its ends and the box of the whole circle. Tilted ones have 136 bytes, with a curve |
| 7, 8 | outline | a number, then the points |
| 13 | wall | centre line, thickness, and the lines of its two sides, broken where another wall joins it |
| 26, 27 | start and end of a group | at 24, the size of the group in bytes with both ends |

Points in blocks count from the top left corner of the box. A dimension is a group of lines and a text; hatching is a group with its finished lines.

Checks: 509 of 509 slanted lines without a link fit their angle, all 340 lines with one lead to a block with their points, and every group ends where its size says.

## Open questions and notes

- The head, and with it the layers' settings, the units and the scale.
- Tilted arcs, and the library file.
- In the floor plans a few rows after the last object are leftovers.

## Sources

- [DiscMaster](https://discmaster.textfiles.com/browse/43150)
