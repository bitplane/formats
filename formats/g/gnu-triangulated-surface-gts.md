---
id: gnu-triangulated-surface-gts
name: "GNU Triangulated Surface (GTS)"
also_known_as: ["GTS"]
kinds: ["3D model or scene"]
extensions: ["gts"]
mime_types: []
platforms: ["Unix", "Linux"]
developers: ["Stéphane Popinet"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# GNU Triangulated Surface (GTS)

The text format of the GTS library, which is used for calculating with surfaces made of triangles. Triangles are built from edges and edges from points.

## How to recognise it

There is no mark. The first line that isn't a comment starts with three whole numbers. Often the names `GtsSurface GtsFace GtsEdge GtsVertex` follow on the same line.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GTS | the library itself |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GTS: the code that reads and writes surfaces](http://gerris.dalembert.upmc.fr/darcs/gts-stable/src/surface.c)
- [GTS: the reader of words and lines](http://gerris.dalembert.upmc.fr/darcs/gts-stable/src/misc.c)

## Samples

None recorded yet.

## Original software

- [GTS](http://gts.sourceforge.net/)

## Related formats

None known.

## Technical specification

1. A line with the numbers of points, edges and triangles, and the class names if there are any.
2. One line for each point: x, y and z.
3. One line for each edge: the numbers of its two points.
4. One line for each triangle: the numbers of its three edges.

Points and edges are counted from 1. Text after `#` or `!` is a comment. More values may stand at the end of a line; they belong to special classes of points, edges or triangles.

The library can also write the points as binary numbers of double precision.

## Open questions and notes

No second description was searched for.

## Sources

- [GTS: the code that reads and writes surfaces](http://gerris.dalembert.upmc.fr/darcs/gts-stable/src/surface.c)
- [GTS: the reader of words and lines](http://gerris.dalembert.upmc.fr/darcs/gts-stable/src/misc.c)
