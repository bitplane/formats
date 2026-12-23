---
id: openvdb-volume-image
name: "OpenVDB volume image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["vdb"]
mime_types: []
platforms: []
developers: ["DreamWorks Animation", "Academy Software Foundation"]
first_released: "2012"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# OpenVDB volume image

Clouds, smoke and other shapes that fill a space, for films. Most of the space is empty, and the format stores only the parts that are not. It belongs to the library OpenVDB, first made at DreamWorks Animation.

## How to recognise it

The extension is `.vdb`. OpenImageIO's source checks for a fixed number at the beginning of the file, but that number is not given here because it was not looked up in OpenVDB itself.

## Versions and variants

The file has a version number of its own. The library's source calls the newest 225. A selection:

| Version | What changed | Source |
|---|---|---|
| 213 | The oldest that the list names | [OpenVDB: `version.h.in`](https://github.com/AcademySoftwareFoundation/openvdb/blob/master/openvdb/openvdb/version.h.in) |
| 220, 222 | New ways to leave out empty parts | [OpenVDB: `version.h.in`](https://github.com/AcademySoftwareFoundation/openvdb/blob/master/openvdb/openvdb/version.h.in) |
| 223 | Packing with Blosc; grids that hold points | [OpenVDB: `version.h.in`](https://github.com/AcademySoftwareFoundation/openvdb/blob/master/openvdb/openvdb/version.h.in) |
| 225 | Grids with half-size (16-bit) numbers | [OpenVDB: `version.h.in`](https://github.com/AcademySoftwareFoundation/openvdb/blob/master/openvdb/openvdb/version.h.in) |

Files with version 300 or later are refused.

## What opens it

| Program | What it does |
|---|---|
| [OpenVDB](https://www.openvdb.org/) (C++) | the owner's own library; reads and writes |
| OpenImageIO | reads the volume as tiles, if built with OpenVDB |
| Blender, Cinema 4D, Houdini, RenderMan | support it, according to Wikipedia |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenVDB documentation](https://www.openvdb.org/documentation/doxygen/)
- [Wikipedia: OpenVDB](https://en.wikipedia.org/wiki/OpenVDB)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

A file holds one or more grids. A grid is a tree: big blocks divide into smaller ones, and only the blocks with values in them are stored. The format is defined by the library's source.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/OpenVDB>
- [oiio: `src/openvdb.imageio/openvdbinput.cpp`](https://github.com/AcademySoftwareFoundation/OpenImageIO/blob/3aa2025971b79c644a14ff031d049bf1a44dbd5b/src/openvdb.imageio/openvdbinput.cpp)
- [OpenVDB: `version.h.in`](https://github.com/AcademySoftwareFoundation/openvdb/blob/master/openvdb/openvdb/version.h.in)
