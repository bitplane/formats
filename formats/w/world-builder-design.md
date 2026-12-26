---
id: world-builder-design
name: "World Builder design"
also_known_as: ["WAGE design"]
kinds: ["raster", "vector", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Silicon Beach Software"]
first_released: "<=1986"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# World Builder design

The drawings in adventure games made with World Builder, a program for the Macintosh by William Appleton. Every scene, object and character has one. A design is a list of shapes with fill patterns, drawn in black and white, and can hold bitmaps too.

## How to recognise it

Designs are not files of their own. They are the first part of the resources `ASCN` (scenes), `AOBJ` (objects) and `ACHR` (characters) in the resource fork of a game. The game is a program with the creator code `WEDT`. The fill patterns are in a resource of the type `PAT#`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | draws the designs while a game runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [World Builder formats](https://codeplusplus.blogspot.com/2023/02/world-builder-formats.html), a post of 2023 in the blog Code++: the resources, the shapes, and how polygons and bitmaps are stored
- ScummVM: [`design.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/wage/design.cpp) and [`entities.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/wage/entities.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

All numbers are big-endian. The resource starts with two bytes: the length of the design, counting these two. If it is 2 there is no design. The shapes follow. After them comes the rectangle around the whole, as top, left, bottom and right in 2 bytes each. Shapes have no end mark: they go on until the length is used up.

Each shape starts with 4 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | fill pattern, counted from 1; `1E` means none |
| 1 | 1 | thickness of the pen, 0 for none |
| 2 | 1 | pattern of the pen; `1E` means none |
| 3 | 1 | kind of shape |

| Kind | Shape | Data |
|---|---|---|
| `04` | rectangle | top, left, bottom, right, 2 bytes each |
| `08` | rectangle with round corners | the same, then 2 bytes for the size of the corner |
| `0C` | oval | top, left, bottom, right |
| `10` | polygon | see below |
| `14` | freehand line | as a polygon |
| `18` | bitmap | see below |

**Polygon:** 2 bytes that ScummVM passes over (the blog says they tell how often to smooth the line), 2 bytes for the length, counting themselves, a rectangle of 8 bytes, then the first point, y and x in 2 bytes each. After that each point is a step in y and a step in x of one signed byte. The value −128 means that the full coordinate follows in 2 bytes.

**Bitmap:** 2 bytes for the length, counting themselves, a rectangle of 8 bytes, then the rows, one bit for each pixel, 1 for black, packed with PackBits. ScummVM fills in from the edges: white that touches the edge is clear, and white inside the picture stays white.

## Open questions and notes

- The blog gives the start of the packed rows as offset `0A` of the shape. Its own list of the fields before puts them at `0E`, and that is where ScummVM reads them.
- In World Builder the width of a bitmap is always a multiple of 8, according to the blog.

## Sources

- Date: <https://en.wikipedia.org/wiki/World_Builder> (the program came out in 1986; a game made with it in 1984)
- [World Builder formats](https://codeplusplus.blogspot.com/2023/02/world-builder-formats.html)
- [`design.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/wage/design.cpp)
- [`entities.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/wage/entities.cpp)
