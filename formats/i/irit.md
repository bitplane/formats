---
id: irit
name: "IRIT data file"
also_known_as: ["IRIT object", "IRIT ITD"]
kinds: ["3D model or scene"]
extensions: ["itd", "dat", "irt"]
mime_types: []
platforms: ["Unix", "DOS", "OS/2", "Amiga", "Windows"]
developers: ["Gershon Elber"]
first_released: "<=1992"
date_basis: "sourced limit: the date of version 3.0 in the SimTel collection; parts of the modeller there are dated 1989 and 1990"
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

# IRIT data file

IRIT is a solid modeller by Gershon Elber. Its data files are text with nested square brackets. They hold polygons as well as curves, surfaces and solids made of splines.

## How to recognise it

The data starts with `[OBJECT`. Before the first bracket there may be free text, which counts as a comment. The endings alone say little, `.dat` least of all.

## Versions and variants

The modeller had version 3.0 by 1992, 4.0 by 1994, 5.0 by 1995 and 7.0 by 1997. Whether the files changed isn't recorded.

## What opens it

| Program | What it does |
|---|---|
| IRIT | the modeller itself |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The data files of IRIT, on Paul Bourke's site](https://paulbourke.net/dataformats/irit/)

## Samples

None recorded yet.

## Original software

- [CCT MS-DOS Collection, October 1994](https://archive.org/details/simtel_1094): IRIT 3.0 of March 1992 for DOS, in the folder `SimTel/msdos/irit`, with source code (`iritsm3s.zip`)
- [IBM Presents OS/2 Software Hits, 1994](https://archive.org/details/os2_94): IRIT 4.0 of January 1994 for OS/2 (`IRIT40E1.ZIP`, `IRIT40E2.ZIP`)
- [UNIX Applications & Utilities for DOS & OS/2](https://archive.org/details/unixapplicationsutilities): IRIT 5.0 of March 1995 for OS/2 (`irit50e1.zip`, `irit50e2.zip`)
- [IRIT 7.0 for Amiga](https://aminet.net/package/gfx/3d/irit70bin), May 1997, by Kriton Kyrimis

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Every element has the form `[KEYWORD … ]`. An object is `[OBJECT NAME … ]` and holds elements of one kind, or other objects.

| Keyword | Contents |
|---|---|
| `NUMBER` | one number |
| `POINT`, `VECTOR` | three numbers |
| `CTLPT` | a point type and its numbers |
| `STRING` | a text |
| `MATRIX` | four rows of four numbers |
| `POLYLINE` | number of points, then the points |
| `POLYGON` | the same, closed: the first point is not repeated |
| `POINTLIST` | the same, without lines |
| `INSTANCE` | the name of an object and a matrix |
| `CURVE`, `SURFACE`, `TRIVAR` | a spline with one, two or three parameters |
| `TRISRF` | a triangular surface |
| `TRIMSRF` | a surface with an edge cut out by curves |

**Attributes** stand before the count or the name of an object, as `[NAME value]`. `COLOR` takes a number of a colour, `PLANE` four numbers for the plane of a polygon, and `NORMAL` the normal of a point.

**Splines** are `BEZIER` or `BSPLINE`. After that come the number of points in each direction, the order in each direction (only for `BSPLINE`) and the point type. `E1` to `E9` are points with one to nine numbers. `P1` to `P9` have a weight in front. A `BSPLINE` has a list of knots `[KV … ]` for each direction, with as many knots as points plus order. `KVP` marks a closed direction, where the list is longer by order − 1. Points of a surface run along the first direction fastest.

**Triangular Bezier surfaces** of order n have n (n + 1) / 2 points.

**Trimmed surfaces** hold `TRIMCRV` elements, which hold `TRIMCRVSEG` elements. Each segment has a curve in the plane of the parameters, and may have the same curve in space.

**Comments** can stand between objects or directly after an object's name. They must not contain square brackets.

## Open questions and notes

- The page describes the text form only.
- IRIT's own reader was not opened for this page, and we have no second description.
- Made for: AmigaOS

## Sources

- Date: [the list of the SimTel files, October 1994](https://archive.org/download/simtel_1094/SIMIBM.txt)
- [The data files of IRIT, on Paul Bourke's site](https://paulbourke.net/dataformats/irit/)
