---
id: edgewise-c3db
name: "EdgeWise point cloud (C3DB, C3PTX)"
also_known_as: ["ClearEdge3D point database"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["c3db", "c3ptx"]
mime_types: []
platforms: ["Windows"]
developers: ["ClearEdge3D"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["second reader", "samples", "specification"]
---

# EdgeWise point cloud (C3DB, C3PTX)

The working files of EdgeWise, a program for laser scans. The C3DB file is an index in text. The points lie in many small C3PTX files.

## How to recognise it

C3DB is a text with a line that has `_Tree` and two groups of three numbers in round brackets. C3PTX has no mark.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [PclIO](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/EdgeWise/EdgeWiseDocument.cs) (C#, partly AI-written) | reads both; found out from files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [EdgeWiseDocument.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/EdgeWise/EdgeWiseDocument.cs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Leica Cyclone point clouds (PTS, PTX, PTG)](../l/leica-pts-ptx.md), a plain text form of scans
- [PinPoint point cloud (SRF, SMF)](../p/pinpoint-srf-smf.md) and [Leica project file (LGS, LGSx)](../l/leica-lgs.md), read by the same library

## Technical specification

### C3DB

- The line with `_Tree` gives the box round all points: first the largest x, y, z, then the smallest.
- Each cell of the tree has a line that begins with its number and has `Count:` with the number of points and `File:` with the quoted path of a C3PTX file, seen from the C3DB file.

### C3PTX

Numbers have the low byte first. The file begins with the number of clusters in 32 bits. For each cluster:

| Size | Meaning |
|---|---|
| 12 | centre: x, y, z as 32-bit floats |
| 4 | number of points |
| 6 × n | per point three signed 16-bit numbers: distance from the centre in x, y, z |

There is no colour and no brightness.

## Open questions and notes

- The scale of the 16-bit numbers isn't in the file. The reader takes 0.128 / 32768 metres and says that this is an assumption.
- Still to find: the true scale of the points

## Sources

- Date: no source
- [PclIO: EdgeWiseDocument.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/EdgeWise/EdgeWiseDocument.cs)
