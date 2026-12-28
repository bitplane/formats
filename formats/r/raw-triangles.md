---
id: raw-triangles
name: "RAW triangles (RAW)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["raw"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: []
first_released: "<=1993"
date_basis: "sourced limit: `RAW2POV.ZIP` on [Pegasus Grafik 2.0](https://archive.org/details/pegasus_grafik_2) is dated 6 October 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "developer"]
---

# RAW triangles (RAW)

A plain text list of triangles, each written out with its three corners. It served to bring models into the ray tracer POV-Ray, by way of the helper program RAW2POV.

## How to recognise it

No mark: the file is only numbers, sometimes with names between them. The ending `.raw` is used for a great many pictures without a header, so look whether the file is text.

## Versions and variants

| Kind | One triangle | Option of RAW2POV |
|---|---|---|
| plain | 9 numbers: corners A, B and C | none |
| Fractint colour | 12 numbers: red, green and blue from 0 to 1, then the corners | `-fc` |
| texture | 9 numbers and the name of a texture | `-ft` |

## What opens it

| Program | What it does |
|---|---|
| RAW2POV (DOS) | turns the triangles into a scene for POV-Ray |
| [Rhino](https://docs.mcneel.com/rhino/8/help/en-us/fileio/raw_triangles_raw_import_export.htm) (closed) | reads and writes "Raw Triangles", reading text files only |

## Documentation

- [POV-Ray RAW triangle format](https://paulbourke.net/dataformats/povraw) by Steve Anger, compiled by Paul Bourke
- [Rhino: Raw Triangles](https://docs.mcneel.com/rhino/8/help/en-us/fileio/raw_triangles_raw_import_export.htm)

## Samples

On the CD [Stars of Shareware: Raytrace & Morphing](https://archive.org/details/sos-raytrace) (1994), in the folder `PROGRAMM/SCRIPTS/RAW`:

- [`BOX_SML.RAW`](https://archive.org/download/sos-raytrace/SOS-RAYTRACE.ISO/PROGRAMM/SCRIPTS/RAW/CLAYRAW/BOX_SML.RAW) (1,362 bytes), with a cone, a sphere and three figures beside it
- [`A.RAW`](https://archive.org/download/sos-raytrace/SOS-RAYTRACE.ISO/PROGRAMM/SCRIPTS/RAW/3DFONT/A.RAW) (8,734 bytes), one of a set of letters

## Original software

- RAW2POV: `PROGRAMM/RAY_PROG/RAW2POV.ZIP` (122,127 bytes, October 1993) on the CD-ROM [Pegasus Grafik 2.0](https://archive.org/details/pegasus_grafik_2).

## Related formats

- [POV-Ray scene](../p/pov-ray-scene.md): what RAW2POV made from it
- [TRI (Paul Bourke)](../t/tri-paul-bourke.md): triangles with a shared list of corners

## Technical specification

The numbers of a triangle are Ax Ay Az Bx By Bz Cx Cy Cz. Spaces, tabs and line ends all separate them. A word that is not a number can stand between groups of triangles that belong to different objects.

## Open questions and notes

None recorded yet.

## Sources

- [POV-Ray RAW triangle format](https://paulbourke.net/dataformats/povraw)
- [Rhino: Raw Triangles](https://docs.mcneel.com/rhino/8/help/en-us/fileio/raw_triangles_raw_import_export.htm)
- [Pegasus Grafik 2.0](https://archive.org/details/pegasus_grafik_2): list of files
- [Stars of Shareware: Raytrace & Morphing](https://archive.org/details/sos-raytrace): list of files
