---
id: prisms-poly
name: "PRISMS polygon geometry"
also_known_as: ["PRISMS POLY", "BPOLY"]
kinds: ["3D model or scene"]
extensions: ["poly", "bpoly"]
mime_types: []
platforms: ["SGI IRIX"]
developers: ["Side Effects Software"]
first_released: "<=1995"
date_basis: "sourced limit: PRISMS 6.4 of 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "date", "reverse engineering"]
---

# PRISMS polygon geometry

Polygon models of PRISMS, the 3D program by Side Effects Software that came before Houdini.

## How to recognise it

By the endings `.poly` (text) and `.bpoly` (binary). No signature was found. Other formats use the ending `.poly` too.

## Versions and variants

| Ending | Kind |
|---|---|
| `.poly` | text |
| `.bpoly` | binary |

PRISMS had a third format of moves and draws, which Houdini also lists.

## What opens it

| Program | What it does |
|---|---|
| Houdini (closed) | reads and writes them |
| 3D Object Converter (Windows, closed) | reads them, by its list |

## Documentation

- [Geometry formats](https://www.sidefx.com/docs/houdini/io/formats/geometry_formats.html), Houdini's help
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)

## Samples

None recorded yet.

## Original software

- [PRISMS 6.4](https://archive.org/details/sideffects_prisms64_irix), for SGI IRIX, 1995. It was not opened for this page.

## Related formats

- [Houdini geometry (geo, bgeo)](../h/houdini-geometry.md): the format of the program that followed
- [Prisms PRI](../p/prisms-pri.md): pictures of the same program

## Technical specification

All of them hold only polygons. In a `.poly` file the polygons count the points from 0. More is not known.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [PRISMS 6.4](https://archive.org/details/sideffects_prisms64_irix)
- [Geometry formats](https://www.sidefx.com/docs/houdini/io/formats/geometry_formats.html)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
