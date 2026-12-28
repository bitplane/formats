---
id: autodesk-recap
name: "Autodesk ReCap RCS and RCP"
also_known_as: ["RCS", "RCP", "Reality Capture scan", "ReCap project"]
kinds: ["3D model or scene"]
extensions: ["rcs", "rcp"]
mime_types: []
platforms: ["Windows"]
developers: ["Autodesk"]
first_released: "<=2014"
date_basis: "sourced limit: [Navisworks 2014](https://help.autodesk.com/cloudhelp/2014/ENU/Navisworks-Manage/files/GUID-7F1C93E2-66A8-4884-85E1-15B180E0C46F.htm) reads both files"
registry_ids:
  just_solve: "ReCap"
  pronom: []
  wikidata: ["Q30119680"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Autodesk ReCap RCS and RCP

Autodesk ReCap turns laser scans and photographs into point clouds for the drawing programs of the same company. An RCS file holds the points, sorted into small boxes so that a program can load only what it needs. An RCP file is the project: it names the scans that belong together and says where each one stands.

## How to recognise it

RCS begins with the letters `ADOCT` (41 44 4F 43 54). RCP is a ZIP archive with an XML file in it.

## Versions and variants

| Ending | Content |
|---|---|
| rcs | the points of a scan, or of several scans joined |
| rcp | project file, points to RCS files |
| rcm | a mesh from ReCap; no description of its layout was found |

## What opens it

| Program | What it does |
|---|---|
| PclIO | Library for .NET; reads RCP and the points of RCS version 3.2, which it calls experimental. |
| FME | Closed program; reads and writes ReCap files on Windows. |
| Autodesk ReCap, Navisworks | Closed programs; both open the files. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Autodesk has published no description that could be found.
- PclIO reads the files without Autodesk's library: [RcsScanDocument.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/Recap/RcsScanDocument.cs), [RcpProjectDocument.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/Recap/RcpProjectDocument.cs) and its [table of formats](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/README.md). The repository also holds instructions for AI coding tools, so parts of the code may have been written by one.
- Autodesk's help tells what the two files are for: [ReCap File Reader](https://help.autodesk.com/cloudhelp/2014/ENU/Navisworks-Manage/files/GUID-7F1C93E2-66A8-4884-85E1-15B180E0C46F.htm).
- Safe Software's page on its [ReCap reader and writer](https://docs.safe.com/fme/html/FME_Desktop_Documentation/FME_ReadersWriters/recap/recap.htm).
- [ReCap](http://fileformats.archiveteam.org/wiki/ReCap) in the Just Solve wiki gives the first bytes.

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for ReCap. Autodesk's own [product page](https://www.autodesk.com/products/recap/overview) could not be looked at (not checked: the site refuses automated readers).

## Related formats

- [LAS and LAZ point cloud](../l/las-lidar.md): the open format for the same kind of data.
- [Leica Cyclone point clouds (PTS, PTX)](../l/leica-pts-ptx.md): scans as text or in a grid.
- [FARO FLS laser scan](../f/faro-fls.md): scans that ReCap imports.
- PCG, the Autodesk Indexed Point Cloud, which Revit used before RCP and RCS. It begins with `PCG`: [ArchiveTeam wiki](http://fileformats.archiveteam.org/wiki/AutoDesk_PCG), [three samples](https://github.com/thorsted/PRONOM_Research/tree/1da3769e7a1c3596b0746edbaa9e67a271b8fd28/Submissions/AutoDesk%20Indexed%20Point%20Cloud)

## Technical specification

All of this comes from one reader, PclIO, which was made by looking at files. Numbers in RCS are little-endian.

### RCS header

| Offset | Size | Meaning |
|---|---|---|
| 0 | 5 | `ADOCT` |
| 8 | 4 | major version |
| 12 | 4 | minor version |
| 16 | 24 | translation, 3 doubles |
| 40 | 24 | rotation, 3 doubles |
| 64 | 24 | scale, 3 doubles; 0 is read as 1 |
| 112 | 48 | box of the tree: smallest x, y, z, largest x, y, z, doubles |
| 160 | 48 | box of the points before the placement, same order |
| 216 | 8 | number of points |
| 224 | 1 | not 0: the points have colours |
| 225 | 1 | not 0: normals |
| 226 | 1 | not 0: intensity |
| 227 | 38 | identifier of the scan as text |
| 297 | 4 | number of sections, 1 to 64 |
| 301 | 24 each | list of sections |
| 441 | up to 32 | name of the coordinate system, ends with a zero byte |

An entry of the section list has three 64-bit numbers: type, distance from the start of the file, and length. Type 1 holds the points, type 2 the leaves of the tree.

### Leaves

The section of the leaves starts with their number (4 bytes) and 4 bytes without a name. Then come records of 368 bytes, of which the reader uses these fields.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 24 | corner of the leaf, 3 doubles |
| 100 | 4 | number of points in the leaf |
| 104 | 4 | length of the leaf's block in the section of the points |

The blocks stand one after another, in the order of the leaves, and fill the section of the points exactly.

### Points

The points stand at the end of a block, 16 bytes each. In front of them the block holds other data, at least 4 bytes for each point, whose meaning is not known.

| Size | Meaning |
|---|---|
| 8 | position: x in the lowest 18 bits, y in the next 18, z in the next 18; the unit is 0.001, added to the corner of the leaf |
| 1 | intensity, 0 to 255 |
| 1 | blue |
| 1 | green |
| 1 | red |
| 2 | direction of the normal |
| 2 | not known |

PclIO multiplies the position by the scale of the header and adds the translation. It shows the rotation but doesn't apply it.

### Normals

The code is a place on the six sides of a cube, each divided into 52 by 52 cells. A code of 0, or of 16,224 and more, means that there is no normal.

- side = code / 2704, cell = code mod 2704
- i = cell mod 52, j = cell / 52
- u = tan(π/2 · ((i + 0.5) / 52 − 0.5)), and v in the same way from j

Sides 0 and 1 are (±1, u, v), sides 2 and 3 are (u, ±1, v), and sides 4 and 5 are (u, v, ±1). The even side is the positive one. The result is then brought to length 1.

### RCP

The first file in the archive whose name ends in `.xml` is the project. PclIO takes the following from it.

| Element | Content |
|---|---|
| `ProjectId` | identifier of the project |
| `CoordinateSystem` | name of the coordinate system |
| `VoxelTreeRunTime` | one scan, with an `Id` or `ScanId` |
| `NodeName` | name of the scan, in `Value` |
| `Path` | path of the RCS file, in `Value` |
| `NumPoints` | number of points, in `Value` |
| `Translation`, `Rotation`, `Scale` | placement, as `x`, `y`, `z` |

The RCS files usually lie in a folder with the name of the project followed by ` Support`, next to the RCP file. A translation or scale in the project takes the place of the one in the scan.

## Open questions and notes

- The points of versions other than 3.2 are not described.
- The rotation's unit and order are not known.
- With six or more sections, the list would run into the name of the coordinate system at offset 441. The reader doesn't say how files deal with this.
- A search for a second reader found only programs that use Autodesk's own library.

## Sources

- [RcsScanDocument.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/Recap/RcsScanDocument.cs)
- [RcpProjectDocument.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/Recap/RcpProjectDocument.cs)
- [table of formats](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/README.md)
- [ReCap File Reader](https://help.autodesk.com/cloudhelp/2014/ENU/Navisworks-Manage/files/GUID-7F1C93E2-66A8-4884-85E1-15B180E0C46F.htm)
- [ReCap reader and writer](https://docs.safe.com/fme/html/FME_Desktop_Documentation/FME_ReadersWriters/recap/recap.htm)
- [ReCap](http://fileformats.archiveteam.org/wiki/ReCap)
