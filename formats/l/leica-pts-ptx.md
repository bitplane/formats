---
id: leica-pts-ptx
name: "Leica Cyclone point clouds (PTS, PTX, PTG)"
also_known_as: ["PTS", "PTX", "Cyclone PTS", "Cyclone PTX", "PTG", "Cyclone PTG"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["pts", "ptx", "ptg"]
mime_types: []
platforms: ["Windows"]
developers: ["Leica Geosystems"]
first_released: "<=2014"
date_basis: "sourced limit: description of the PTS file dated October 2014"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Leica Cyclone point clouds (PTS, PTX, PTG)

Three formats for point clouds from laser scanners. They come from Cyclone, the program for the scanners of Leica Geosystems, and many other programs use them for exchange. A PTS file is a plain list of points. A PTX file keeps the order of the scan: the points form a grid of columns and rows, as the scanner turned, and each scan has its position in space.

PTG keeps the same grid as PTX in a binary file and leaves out the places without a point.

## How to recognise it

- **PTS:** text. The first line holds one whole number, the number of points. Each line after it holds 3, 4 or 7 numbers.
- **PTX:** text. The first two lines hold one whole number each. The next four lines have three numbers each, the four after them have four numbers each. The tenth line ends with 1.
- **PTG:** the letters `PTG` and a zero byte, then the bytes C7 A3 8F 92.
- PTS and PTX have no signature. Other formats use the ending `.ptx` too, for example the textures described at [PopCap PTX texture](../p/popcap-ptx.md) and [WRC 7 texture (.ptx)](../k/kylotonn-ptx.md).

## Versions and variants

| Form | Difference |
|---|---|
| PTS | list of points without order |
| PTX | grid of points with the position of the scanner; several scans in one file |
| PTG | binary grid of points with a header of named values; one scan |
| PTG index | text file with the ending `.ptg` that lists the files of several scans |

## What opens it

| Program | What it does |
|---|---|
| [PDAL](https://pdal.io/) | reads PTS and PTX |
| [CloudCompare](https://www.cloudcompare.org/) | reads PTS and PTX |
| [PclIO](https://github.com/IOExtend/PclIO) | library for .NET, reads PTG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Page of the PTS reader](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/doc/stages/readers.pts.md) and [page of the PTX reader](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/doc/stages/readers.ptx.md) in the manual of PDAL.
- [PtsReader.cpp](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/io/PtsReader.cpp) and [PtxReader.cpp](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/io/PtxReader.cpp), the source code of these readers.
- [PTXFilter.cpp](https://github.com/CloudCompare/CloudCompare/blob/8c0c8daefdc01cadb642c11baa8e27fc7aa7b29a/plugins/core/IO/qCoreIO/src/PTXFilter.cpp), the reader of CloudCompare.
- [PTS](https://paulbourke.net/dataformats/pts/) and [PTX](https://paulbourke.net/dataformats/ptx/), descriptions by Paul Bourke.
- [PtgHeader.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/Ptg/PtgHeader.cs), [PtgScan.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/Ptg/PtgScan.cs) and [PtgDocument.cs](https://github.com/IOExtend/PclIO/blob/99248213603a7bd9142be18a091b28da5cab190f/src/PclIO/Formats/Ptg/PtgDocument.cs), the PTG reader of PclIO. The repository also holds instructions for AI coding tools, so parts of the code may have been written by one.

## Samples

None recorded yet.

## Original software

Cyclone by Leica Geosystems for Windows is a commercial program.

## Related formats

- [LAS and LAZ point cloud](../l/las-lidar.md): the usual format for point clouds from aircraft.
- [Point Cloud Data (PCD)](../p/point-cloud-data-pcd.md): another format that can keep the grid of a scan.
- [Autodesk ReCap](../a/autodesk-recap.md): takes in PTS and PTX files

## Technical specification

### PTS

Line 1 is the number of points. Then follows one line for each point, with numbers divided by spaces:

| Numbers in a line | Meaning |
|---|---|
| 3 | x, y, z |
| 4 | x, y, z, intensity |
| 7 | x, y, z, intensity, red, green, blue |

The colours run from 0 to 255. The sources disagree on the intensity: PDAL expects −2048 to 2047 and adds 2048 to it, Paul Bourke gives 0 to 255.

### PTX

A file holds one or more scans, one after another. Each starts with ten lines:

| Line | Contents |
|---|---|
| 1 | number of columns |
| 2 | number of rows |
| 3 | position of the scanner: x, y, z |
| 4 to 6 | the x, y and z axis of the scanner, one direction in each line |
| 7 to 10 | matrix of 4 × 4 numbers that carries the points into the common space, one row in each line |

The matrix is made for points written as rows: the shift stands in the last line, before the closing 1. For a point (x, y, z) the new x is x·m11 + y·m21 + z·m31 + m41, where the first digit is the line and the second the place in it. The new y and z use the second and third number of each line. PDAL reads the position and axes in lines 3 to 6 but does not use them; the matrix is enough.

Then follow columns × rows lines, one point each. All points of the first column come first, then those of the second column. The numbers in a line are x, y, z and the intensity from 0 to 1, and after them, if the scan has colours, red, green and blue from 0 to 255. Nothing in the header says whether colours are present; a reader has to count the numbers in the first line of points.

- A direction from which no light came back still has its line, with 0 0 0 as the point. This keeps the grid whole.
- Paul Bourke notes that some programs write colours as fractions from 0 to 1.
- CloudCompare also reads lines with ten numbers, where the last three are the direction of the surface. The manual of PDAL mentions this form but says that no example was found.

### PTG

Numbers are little-endian. The file starts with the 4 bytes `PTG` and zero, and the number 0x928FA3C7. Then come named values. Each has the length of its name including a zero byte (4 bytes), the name, and the value:

| Name | Value |
|---|---|
| `%%header_begin` | none |
| `%%version` | 4 bytes, 1 |
| `%%sw_name`, `%%scan_name`, `%%scanner_name`, `%%scanner_model`, `%%creation_date`, `%%creation_time` | text: length including a zero byte (4 bytes), then the letters |
| `%%cols` | 4 bytes, number of columns |
| `%%rows` | 4 bytes, number of rows |
| `%%properties` | 4 bytes, sum of 1: coordinates as floats; 2: coordinates as doubles; 4: intensity; 8: colours |
| `%%transform` | 16 doubles, the same kind of matrix as in PTX: the shift stands in the last row |
| `%%header_end` | none |

After the header stands one 8-byte number for each column: where the column begins, counted from the start of the file. A column begins with one bit for each row, starting with the highest bit of the first byte and filled up to whole bytes. A 1 means that the point exists. Only these points follow, each with:

| Part | Size |
|---|---|
| x, y, z | 12 bytes as floats or 24 as doubles |
| intensity, if the file has it | 4 bytes, float |
| red, green, blue, if the file has them | 3 bytes |

The text form, the PTG index, has one path in each line. PclIO skips empty lines, lines that begin with `PTG index`, and lines that begin with `---`, `#` or `//`.

## Open questions and notes

- The layout of PTG rests on one reader. A search on the web for a second description found none.
- Which range of the intensity Cyclone itself writes into a PTS file.

## Sources

- Date: <https://paulbourke.net/dataformats/pts/>
- [Page of the PTS reader](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/doc/stages/readers.pts.md)
- [page of the PTX reader](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/doc/stages/readers.ptx.md)
- [PtsReader.cpp](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/io/PtsReader.cpp)
- [PtxReader.cpp](https://github.com/PDAL/PDAL/blob/0f3cc5d740d8baed0fd7dbf522aa30c63c9e024a/io/PtxReader.cpp)
- [PTXFilter.cpp](https://github.com/CloudCompare/CloudCompare/blob/8c0c8daefdc01cadb642c11baa8e27fc7aa7b29a/plugins/core/IO/qCoreIO/src/PTXFilter.cpp)
- [PTS](https://paulbourke.net/dataformats/pts/)
- [PTX](https://paulbourke.net/dataformats/ptx/)
