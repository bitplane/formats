---
id: 3d-systems-slc
name: "3D Systems SLC"
also_known_as: ["SLC", "StereoLithography Contour"]
kinds: ["vector"]
extensions: ["slc"]
mime_types: []
platforms: []
developers: ["3D Systems"]
first_released: "~1994"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["original software", "platform"]
---

# 3D Systems SLC

A solid object cut into thin flat slices, for stereolithography machines. These build an object layer by layer, and each slice is the outline of one layer, drawn in straight lines.

## How to recognise it

The file starts with a header in plain text, with words such as `-SLCVER 2.0` and `-UNIT MM`. The header ends with the bytes `0D 0A 1A`. The rest of the file is binary.

## Versions and variants

The description is for version 2.0. No other version was found.

## What opens it

| Program | What it does |
|---|---|
| [Rhino 8](https://docs.mcneel.com/rhino/8/help/en-us/fileio/slice_slc_import_export.htm) | imports and exports |
| [B9Creator](https://github.com/B9Creations/B9Creator/blob/107599731025a9d8c90086754c1bfdc6ca9e6e02/Root/B9Creator/b9layout/SlcExporter.cpp) | writes |
| [Asiga Sleece](https://www.asiga.com/?p=1600) (free) | shows the slices, checks them, turns them into STL or PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Paul Bourke: SLC file format](https://paulbourke.net/dataformats/slc/): the full specification of version 2.0

## Samples

- [Paul Bourke: SLC file format](https://paulbourke.net/dataformats/slc/) links an example, a sliced box

## Original software

No copy was found. The format was made for the stereolithography machines of 3D Systems and the programs that came with them. One of these was Maestro, says the book [Medical Modelling](https://archive.org/details/medicalmodelling0000bibb).

## Related formats

STL, the usual format for such machines, describes the surface of the object in triangles. SLC describes it in slices.

## Technical specification

The file has four parts: the header, a reserved part of 256 bytes, a table of layer thicknesses and the slices. Numbers are little-endian; whole numbers and floats have 4 bytes.

### Header

Text of up to 2,048 bytes, ended by `0D 0A 1A`. Each entry is a word with a minus sign in front, and its value.

| Entry | Meaning |
|---|---|
| `-SLCVER` | version of the format |
| `-UNIT` | `INCH` or `MM`. B9Creator writes `-UNITS MM` instead, so a reader should accept both. |
| `-TYPE` | `PART`, `SUPPORT` or `WEB`. Outlines may be left open in `WEB` only |
| `-PACKAGE` | program that made the file, up to 32 bytes |
| `-EXTENTS` | smallest and largest x, y and z |
| `-CHORDDEV`, `-ARCRES`, `-SURFTOL` | how closely the lines follow the real curves |
| `-GAPTOL`, `-MAXGAPFOUND` | largest gap allowed in an outline, and the largest found |
| `-EXTLWC` | whether the outlines were already moved to allow for the width of the laser's line |

### Table of thicknesses

One byte gives the number of entries. Each has four floats: the height from which it counts, the thickness of the layers, the amount allowed for the width of the line, and a reserved one.

### Slices

| Size | Meaning |
|---|---|
| 4 | height of the slice, a float |
| 4 | number of outlines |
| | outlines |

An outline is the number of points (4 bytes), the number of gaps (4 bytes) and the points, each with x and y as floats. The last point is the same as the first. The outer edge of the solid runs counter-clockwise and the edge of a hole clockwise. Two equal points one after the other mark a gap.

A slice stands for the object from its own height up to the next slice. The last one is only the height of the top, with `FFFFFFFF` in place of the number of outlines.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Paul Bourke: SLC file format](https://paulbourke.net/dataformats/slc/) ("around 1994")
- [Rhino 8: Slice import and export](https://docs.mcneel.com/rhino/8/help/en-us/fileio/slice_slc_import_export.htm)
- [B9Creator: writer for SLC](https://github.com/B9Creations/B9Creator/blob/107599731025a9d8c90086754c1bfdc6ca9e6e02/Root/B9Creator/b9layout/SlcExporter.cpp)
- [Asiga: Sleece](https://www.asiga.com/?p=1600)
- [Medical Modelling](https://archive.org/details/medicalmodelling0000bibb), 2006 (lent out only; found by a text search)
